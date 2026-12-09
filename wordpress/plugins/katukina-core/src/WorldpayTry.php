<?php
namespace Katukina\Core;
defined( 'ABSPATH' ) || exit;

/** Worldpay Access HPP sandbox. Browser returns are never payment confirmations. */
final class WorldpayTry extends \WC_Payment_Gateway {
    public function __construct() {
        $this->id = 'katukina_worldpay_try';
        $this->method_title = 'Worldpay Hosted Payment Pages (sandbox)';
        $this->method_description = 'Requires Worldpay Access Try credentials on the server and a GBP test price list. The test gateway accepts totals up to £200.';
        $this->title = 'Card via Worldpay (sandbox)';
        $this->description = 'Use Worldpay test card details on the hosted page.';
        $this->supports = array( 'products' );
        $this->form_fields = array(
            'enabled' => array( 'type' => 'checkbox', 'title' => 'Enable Worldpay sandbox', 'default' => 'no' ),
            'entity' => array( 'type' => 'text', 'title' => 'Worldpay Try merchant entity' ),
            'narrative' => array( 'type' => 'text', 'title' => 'Statement narrative (1–24 characters)' ),
        );
        $this->init_settings();
        $this->enabled = $this->get_option( 'enabled', 'no' );
        add_action( 'woocommerce_update_options_payment_gateways_' . $this->id, array( $this, 'process_admin_options' ) );
    }

    public static function accepts( string $currency, string $total ): bool {
        if ( 'GBP' !== $currency ) { return false; }
        try { $amount = Finance::to_minor( $total, 2 ); }
        catch ( DomainError $error ) { return false; }
        return $amount > 0 && $amount <= 20000;
    }

    private function configured(): bool {
        $entity = trim( $this->get_option( 'entity', '' ) );
        $narrative = trim( $this->get_option( 'narrative', '' ) );
        return 'yes' === $this->enabled && in_array( wp_get_environment_type(), array( 'local', 'development', 'staging' ), true )
            && $entity !== '' && strlen( $entity ) <= 32 && $narrative !== '' && mb_strlen( $narrative ) <= 24
            && getenv( 'KATUKINA_WORLDPAY_TRY_USER' ) && getenv( 'KATUKINA_WORLDPAY_TRY_PASSWORD' );
    }

    public function is_available() {
        return $this->configured() && WC()->cart && self::accepts( get_woocommerce_currency(), (string) WC()->cart->get_total( 'edit' ) );
    }

    public static function hosted_url( string $url ): bool {
        $parts = wp_parse_url( $url );
        return is_array( $parts ) && 'https' === ( $parts['scheme'] ?? '' )
            && 'payments.worldpay.com' === ( $parts['host'] ?? '' ) && str_starts_with( $parts['path'] ?? '', '/app/hpp/' )
            && ! isset( $parts['user'] ) && ! isset( $parts['pass'] ) && ! isset( $parts['port'] );
    }

    public static function active_link( \WC_Order $order ): string {
        $url = (string) $order->get_meta( '_kat_worldpay_try_url' );
        if ( 'katukina_worldpay_try' !== $order->get_payment_method() || ! $order->needs_payment()
            || time() >= (int) $order->get_meta( '_kat_worldpay_try_until' ) || ! self::hosted_url( $url ) ) { return ''; }
        return $url;
    }

    public function process_payment( $order_id ) {
        $order = wc_get_order( $order_id );
        if ( ! $this->configured() || ! $order || $this->id !== $order->get_payment_method() || ! $order->needs_payment()
            || ! self::accepts( $order->get_currency(), $order->get_total() ) ) { throw new DomainError( 'Worldpay sandbox is unavailable for this order.', 409 ); }
        $request = array(
            'transactionReference' => 'kat-' . substr( hash( 'sha256', home_url() . ':' . $order->get_order_key() ), 0, 40 ),
            'merchant' => array( 'entity' => $this->get_option( 'entity' ) ),
            'narrative' => array( 'line1' => $this->get_option( 'narrative' ) ),
            'value' => array( 'currency' => 'GBP', 'amount' => Finance::to_minor( $order->get_total(), 2 ) ),
        );
        // Commit a single owner before making the remote request. On an ambiguous
        // timeout the operator must reconcile the reference before another attempt.
        $owner = wp_generate_uuid4();
        $claim = Database::command( 'worldpay.try.session', array( 'key' => 'hpp-' . $request['transactionReference'], 'request' => $request ), static fn() => array( 'id' => $order_id, 'owner' => $owner ) );
        if ( $claim['owner'] !== $owner ) {
            $order->read_meta_data( true );
            $url = self::active_link( $order );
            if ( '' === $url ) { throw new DomainError( 'Review the existing Worldpay sandbox session for this order before retrying.', 409 ); }
            return array( 'result' => 'success', 'redirect' => $url );
        }
        $order->update_meta_data( '_katukina_test_order', 'yes' );
        $order->update_meta_data( '_kat_worldpay_reference', $request['transactionReference'] );
        $order->save();
        $media = 'application/vnd.worldpay.payment_pages-v1.hal+json';
        $started = time();
        $response = wp_remote_post( 'https://try.access.worldpay.com/payment_pages', array(
            'timeout' => 12, 'redirection' => 0,
            'headers' => array( 'Authorization' => 'Basic ' . base64_encode( getenv( 'KATUKINA_WORLDPAY_TRY_USER' ) . ':' . getenv( 'KATUKINA_WORLDPAY_TRY_PASSWORD' ) ), 'Content-Type' => $media, 'Accept' => $media ),
            'body' => wp_json_encode( $request ),
        ) );
        $data = ! is_wp_error( $response ) ? json_decode( wp_remote_retrieve_body( $response ), true ) : null;
        if ( wp_remote_retrieve_response_code( $response ) < 200 || wp_remote_retrieve_response_code( $response ) >= 300 || ! self::hosted_url( (string) ( $data['url'] ?? '' ) ) ) {
            throw new DomainError( 'Worldpay did not return a valid sandbox payment link. Review the transaction reference.', 502 );
        }
        $order->update_meta_data( '_kat_worldpay_try_url', $data['url'] );
        $order->update_meta_data( '_kat_worldpay_try_until', $started + HOUR_IN_SECONDS );
        $order->save();
        return array( 'result' => 'success', 'redirect' => $data['url'] );
    }
}
