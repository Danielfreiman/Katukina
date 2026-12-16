<?php
namespace Katukina\Core;
defined( 'ABSPATH' ) || exit;

final class StorefrontDiscovery {
    public static function register(): void {
        add_action( 'woocommerce_before_product_object_save', static function ( $product ) {
            $changes = $product->get_changes();
            if ( ( $changes['stock_status'] ?? '' ) !== 'instock' || ! $product->get_id() ) { return; }
            if ( 'outofstock' !== get_post_meta( $product->get_id(), '_stock_status', true ) ) { return; }
            $parent = $product->get_parent_id() ?: $product->get_id();
            if ( $product->get_parent_id() && 'outofstock' !== get_post_meta( $parent, '_stock_status', true ) ) { return; }
            if ( ! has_term( 'kambo-stock', 'product_cat', $parent ) ) {
                update_post_meta( $parent, '_kat_last_return_to_stock', time() );
            }
        } );
        add_action( 'rest_api_init', static function () {
            register_rest_route( 'katukina/v1', '/storefront/contact', array( 'methods' => 'POST', 'permission_callback' => '__return_true', 'callback' => array( self::class, 'contact' ) ) );
            register_rest_route( 'katukina/v1', '/storefront/selection/(?P<selection>best-sellers|back-in-stock|new-arrivals)', array(
                'methods' => 'GET', 'permission_callback' => '__return_true', 'callback' => array( self::class, 'selection' ),
            ) );
            register_rest_route( 'katukina/v1', '/storefront/sku/(?P<sku>[0-9-]{1,40})', array(
                'methods' => 'GET', 'permission_callback' => '__return_true', 'callback' => array( self::class, 'sku' ),
            ) );
        } );
    }

    public static function contact( $request ) {
        return OperationsApi::response( static function () use ( $request ) {
            $name = sanitize_text_field( $request['name'] ?? '' );
            $email = sanitize_email( $request['email'] ?? '' );
            $body = sanitize_textarea_field( $request['message'] ?? '' );
            $key = $request['key'] ?? '';
            if ( ! wp_is_uuid( $key ) || ! is_email( $email ) || ! $name || ! $body || strlen( $name ) > 480 || strlen( $body ) > 16000 ) { throw new DomainError( 'Invalid message.', 400 ); }
            $bucket = 'kat_contact_' . hash_hmac( 'sha256', $email, wp_salt() );
            $hash = hash( 'sha256', 'site-contact:' . $key );
            return Database::command( 'contact.receive', array( 'key' => 'contact-' . $hash, 'digest' => hash( 'sha256', $name . $email . $body ) ), static function () use ( $bucket, $email, $name, $body, $hash ) {
                $count = (int) get_transient( $bucket );
                if ( $count >= 5 ) { throw new DomainError( 'Please try again later.', 429 ); }
                $channel = Channels::current();
                $mailbox_id = 0;
                foreach ( Registry::all( 'mailbox' ) as $mailbox ) {
                    if ( $channel && $mailbox['data']['active'] && (int) $mailbox['data']['channel_id'] === (int) $channel['id'] ) { $mailbox_id = (int) $mailbox['id']; break; }
                }
                Database::insert( 'inbox', array( 'mailbox_id' => $mailbox_id, 'external_key' => $hash, 'sender' => $email, 'subject' => 'Website contact: ' . $name, 'body' => $body, 'received_at' => current_time( 'mysql', true ) ) );
                set_transient( $bucket, $count + 1, HOUR_IN_SECONDS );
                return array( 'received' => true );
            } );
        } );
    }

    private static function listed( int $id ): bool {
        $product = wc_get_product( $id );
        $channel = Channels::current();
        return $channel && $product && 'publish' === $product->get_status()
            && Channels::listed( $product, (int) $channel['id'] )
            && Channels::destination_allowed( $product, Channels::destination() );
    }

    public static function sku( $request ): array {
        global $wpdb;
        $sku = $request['sku'];
        $id = wc_get_product_id_by_sku( $sku );
        if ( ! $id && ctype_digit( $sku ) ) {
            $ids = $wpdb->get_col( $wpdb->prepare( "SELECT product_id FROM {$wpdb->wc_product_meta_lookup} WHERE sku LIKE %s LIMIT 2", '%-' . $wpdb->esc_like( $sku ) ) );
            if ( count( $ids ) === 1 ) { $id = (int) $ids[0]; }
        }
        if ( ! $id || ! self::listed( $id ) ) { return array(); }
        $product = wc_get_product( $id );
        $parent = $product->get_parent_id();
        if ( $parent && ! self::listed( $parent ) ) { return array(); }
        return array( 'id' => $parent ?: $id, 'variation' => $parent ? $id : 0 );
    }

    public static function selection( $request ): array {
        $selection = $request['selection'];
        if ( 'best-sellers' === $selection ) {
            $channel = Channels::current();
            if ( ! $channel ) { return array(); }
            $cache = 'kat_retail_sales_' . (int) $channel['id'];
            $ids = get_transient( $cache );
            if ( false === $ids ) {
                $totals = array();
                $page = 1;
                do {
                    $batch = wc_get_orders( array( 'type' => 'shop_order', 'status' => 'completed', 'limit' => 100, 'paged' => $page, 'paginate' => true, 'orderby' => 'ID', 'order' => 'ASC' ) );
                    foreach ( $batch->orders as $order ) {
                        if ( (int) $order->get_meta( '_katukina_channel_id' ) !== (int) $channel['id'] || 'store-api' !== $order->get_created_via() || 'katukina_local_test' === $order->get_payment_method() ) { continue; }
                        foreach ( $order->get_items() as $line_id => $line ) {
                            $product = $line->get_product();
                            if ( ! $product || '1610-5642' === $product->get_sku() ) { continue; }
                            $id = $line->get_product_id();
                            $qty = $line->get_quantity() + $order->get_qty_refunded_for_item( $line_id );
                            $totals[$id] = ( $totals[$id] ?? 0 ) + max( 0, $qty );
                        }
                    }
                    ++$page;
                } while ( $page <= $batch->max_num_pages );
                arsort( $totals, SORT_NUMERIC );
                $ids = array_keys( array_filter( $totals ) );
                set_transient( $cache, $ids, 5 * MINUTE_IN_SECONDS );
            }
        } elseif ( 'new-arrivals' === $selection ) {
            // A native product tag records a verified launch, including a historical import.
            $ids = get_posts( array( 'post_type' => 'product', 'post_status' => 'publish', 'fields' => 'ids', 'numberposts' => -1, 'product_tag' => 'new-arrival', 'orderby' => 'date ID', 'order' => 'DESC' ) );
        } else {
            $ids = get_posts( array( 'post_type' => 'product', 'post_status' => 'publish', 'fields' => 'ids', 'numberposts' => -1, 'meta_key' => '_kat_last_return_to_stock', 'orderby' => 'meta_value_num', 'order' => 'DESC' ) );
            $ids = array_filter( $ids, static fn( $id ) => ! has_term( 'kambo-stock', 'product_cat', $id ) && 'instock' === wc_get_product( $id )->get_stock_status() );
        }
        return array_values( array_filter( $ids, array( self::class, 'listed' ) ) );
    }
}
