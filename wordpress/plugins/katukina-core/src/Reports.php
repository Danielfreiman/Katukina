<?php
namespace Katukina\Core;
defined( 'ABSPATH' ) || exit;

final class Reports {
    public static function register(): void {
        add_action( 'admin_menu', static function () { add_submenu_page( 'woocommerce', 'Accounting exports', 'Accounting exports', 'katukina_finance', 'katukina-accounting', array( self::class, 'page' ) ); } );
        add_action( 'admin_menu', static function () {
            add_submenu_page( 'woocommerce', 'Order volume', 'Order volume', 'katukina_reports', 'katukina-order-volume', array( self::class, 'volume_page' ) );
        } );
        add_action( 'admin_post_katukina_accounting', array( self::class, 'download' ) );
    }
    private const EXPORT_COLUMNS = array( 'order_id', 'created_utc', 'channel_id', 'status', 'currency', 'total', 'tax', 'shipping', 'discount', 'refunded', 'net_after_refunds', 'gateway', 'transaction_id', 'test_order' );

    private static function date_range( string $from, string $to ): string {
        foreach ( array( $from, $to ) as $date ) {
            $parsed = \DateTimeImmutable::createFromFormat( '!Y-m-d', $date, new \DateTimeZone( 'UTC' ) );
            if ( ! $parsed || $parsed->format( 'Y-m-d' ) !== $date ) { throw new DomainError( 'Enter valid start and end dates.' ); }
        }
        if ( $from > $to ) { throw new DomainError( 'End date precedes start date.' ); }
        return strtotime( $from . ' UTC' ) . '...' . ( strtotime( $to . ' UTC' ) + DAY_IN_SECONDS - 1 );
    }

    private static function accounting_filters( array $input ): array {
        $from = sanitize_text_field( $input['from'] ?? gmdate( 'Y-m-01' ) );
        $to = sanitize_text_field( $input['to'] ?? gmdate( 'Y-m-d' ) );
        $currency = strtoupper( sanitize_key( $input['currency'] ?? '' ) );
        if ( '' !== $currency && ! isset( get_woocommerce_currencies()[ $currency ] ) ) { throw new DomainError( 'Choose a valid currency.' ); }
        return array( 'from' => $from, 'to' => $to, 'range' => self::date_range( $from, $to ), 'channel_id' => absint( $input['channel_id'] ?? 0 ), 'currency' => $currency, 'include_tests' => empty( $input['include_tests'] ) ? 0 : 1 );
    }

    private static function accounting_rows( array $filters ): \Generator {
        $args = array( 'type' => 'shop_order', 'date_created' => $filters['range'], 'orderby' => 'ID', 'order' => 'DESC', 'limit' => 100, 'paginate' => true );
        if ( $filters['currency'] ) { $args['currency'] = $filters['currency']; }
        $page = 1;
        do {
            $result = wc_get_orders( $args + array( 'page' => $page++ ) );
            foreach ( $result->orders as $order ) {
                if ( ! $filters['include_tests'] && 'yes' === $order->get_meta( '_katukina_test_order' ) ) { continue; }
                $row = self::accounting_row( $order );
                if ( $filters['channel_id'] && $filters['channel_id'] !== $row['channel_id'] ) { continue; }
                yield $row;
            }
        } while ( $page <= $result->max_num_pages );
    }

    public static function page(): void {
        if ( ! current_user_can( 'katukina_finance' ) ) { wp_die( 'Finance permission required.', '', array( 'response' => 403 ) ); }
        echo '<div class="wrap"><h1>Accounting exports</h1>';
        try { $filters = self::accounting_filters( wp_unslash( $_GET ) ); }
        catch ( DomainError $error ) {
            echo '<p>' . esc_html( $error->getMessage() ) . ' <a href="' . esc_url( admin_url( 'admin.php?page=katukina-accounting' ) ) . '">Reset filters</a></p></div>'; return;
        }
        echo '<form method="get"><input type="hidden" name="page" value="katukina-accounting"><p><label>From (UTC) <input required type="date" name="from" value="' . esc_attr( $filters['from'] ) . '"></label> <label>Until (UTC) <input required type="date" name="to" value="' . esc_attr( $filters['to'] ) . '"></label> ';
        echo '<label>Channel <select name="channel_id"><option value="0">All channels</option>';
        $channels = array();
        foreach ( Registry::all( 'channel' ) as $channel ) {
            $channels[ $channel['id'] ] = $channel['data']['name'];
            echo '<option value="' . (int) $channel['id'] . '" ' . selected( $filters['channel_id'], (int) $channel['id'], false ) . '>' . esc_html( $channel['data']['name'] ) . '</option>';
        }
        echo '</select></label> <label>Currency <select name="currency"><option value="">All currencies</option>';
        foreach ( array_keys( get_woocommerce_currencies() ) as $currency ) { echo '<option ' . selected( $filters['currency'], $currency, false ) . '>' . esc_html( $currency ) . '</option>'; }
        echo '</select></label> <label><input type="checkbox" name="include_tests" value="1" ' . checked( $filters['include_tests'], 1, false ) . '> Include test orders</label> <button class="button">Filter</button></p></form>';
        echo '<form method="post" action="' . esc_url( admin_url( 'admin-post.php' ) ) . '"><input type="hidden" name="action" value="katukina_accounting">';
        wp_nonce_field( 'katukina_accounting' );
        foreach ( array( 'from', 'to', 'currency', 'channel_id', 'include_tests' ) as $key ) { echo '<input type="hidden" name="' . esc_attr( $key ) . '" value="' . esc_attr( $filters[ $key ] ) . '">'; }
        submit_button( 'Download filtered CSV', 'secondary' ); echo '</form>';
        $page = max( 1, absint( $_GET['paged'] ?? 1 ) ); $skip = ( $page - 1 ) * 25; $shown = 0; $more = false;
        echo '<table class="widefat striped"><thead><tr><th>Order</th><th>Created (UTC)</th><th>Channel</th><th>Status</th><th>Currency</th><th>Total</th><th>Tax</th><th>Refunded</th><th>Net after refunds</th></tr></thead><tbody>';
        foreach ( self::accounting_rows( $filters ) as $row ) {
            if ( $skip > 0 ) { --$skip; continue; }
            if ( 25 === $shown ) { $more = true; break; }
            ++$shown;
            echo '<tr><td>' . (int) $row['order_id'] . '</td>';
            foreach ( array( $row['created_utc'], $channels[ $row['channel_id'] ] ?? 'Unassigned', wc_get_order_status_name( $row['status'] ), $row['currency'], $row['total'], $row['tax'], $row['refunded'], $row['net_after_refunds'] ) as $value ) { echo '<td>' . esc_html( $value ) . '</td>'; }
            echo '</tr>';
        }
        if ( ! $shown ) { echo '<tr><td colspan="9">No orders match these filters.</td></tr>'; }
        echo '</tbody></table>';
        if ( $page > 1 ) { echo '<a href="' . esc_url( add_query_arg( 'paged', $page - 1 ) ) . '">Previous</a> '; }
        if ( $more ) { echo '<a href="' . esc_url( add_query_arg( 'paged', $page + 1 ) ) . '">Next</a>'; }
        echo '</div>';
    }
    public static function volume( int $page, string $from = '', string $to = '', int $channel_filter = 0, bool $include_tests = true ): array {
        $query = array( 'limit' => 100, 'paginate' => true, 'type' => 'shop_order', 'orderby' => 'ID', 'order' => 'ASC' );
        if ( $from || $to ) { $query['date_created'] = self::date_range( $from, $to ); }
        $groups = array(); $batch = 1;
        do {
            $query['page'] = $batch++;
            $result = wc_get_orders( $query );
            foreach ( $result->orders as $order ) {
                $test = 'yes' === $order->get_meta( '_katukina_test_order' );
                if ( $test && ! $include_tests ) { continue; }
                $channel = (int) $order->get_meta( '_katukina_channel_id' );
                try { $channel = (int) Workflow::get( $order->get_id() )['channel_id']; } catch ( DomainError $error ) {}
                if ( $channel_filter && $channel !== $channel_filter ) { continue; }
                $created = $order->get_date_created();
                $month = $created ? gmdate( 'Y-m', $created->getTimestamp() ) : '';
                $key = implode( ':', array( $month, $channel, $order->get_currency(), $order->get_status(), (int) $test ) );
                $groups[ $key ] ??= array( 'month' => $month, 'channel_id' => $channel, 'currency' => $order->get_currency(), 'status' => $order->get_status(), 'test_orders' => $test, 'count' => 0 );
                ++$groups[ $key ]['count'];
            }
        } while ( $batch <= $result->max_num_pages );
        krsort( $groups );
        return array( 'rows' => array_slice( array_values( $groups ), ( max( 1, $page ) - 1 ) * 100, 100 ), 'total' => count( $groups ) );
    }

    public static function volume_page(): void {
        if ( ! current_user_can( 'katukina_reports' ) ) { wp_die( 'Report access required.', '', array( 'response' => 403 ) ); }
        $from = sanitize_text_field( $_GET['from'] ?? gmdate( 'Y-m-01' ) );
        $to = sanitize_text_field( $_GET['to'] ?? gmdate( 'Y-m-d' ) );
        $channel = absint( $_GET['channel_id'] ?? 0 ); $tests = ! empty( $_GET['include_tests'] ); $page = max( 1, absint( $_GET['paged'] ?? 1 ) );
        echo '<div class="wrap"><h1>Order volume</h1><form method="get"><input type="hidden" name="page" value="katukina-order-volume">';
        echo '<label>From (UTC) <input required type="date" name="from" value="' . esc_attr( $from ) . '"></label> <label>Until (UTC) <input required type="date" name="to" value="' . esc_attr( $to ) . '"></label> ';
        echo '<label>Channel <select name="channel_id"><option value="0">All channels</option>';
        $names = array();
        foreach ( Registry::all( 'channel' ) as $row ) {
            $names[ $row['id'] ] = $row['data']['name'];
            echo '<option value="' . (int) $row['id'] . '" ' . selected( $channel, (int) $row['id'], false ) . '>' . esc_html( $row['data']['name'] ) . '</option>';
        }
        echo '</select></label> <label><input type="checkbox" name="include_tests" value="1" ' . checked( $tests, true, false ) . '> Include test orders</label> <button class="button">Filter</button></form>';
        try { $result = self::volume( $page, $from, $to, $channel, $tests ); }
        catch ( DomainError $error ) { echo '<p>' . esc_html( $error->getMessage() ) . '</p></div>'; return; }
        echo '<table class="widefat striped"><thead><tr><th>Month (UTC)</th><th>Channel</th><th>Currency</th><th>Status</th><th>Test orders</th><th>Orders</th></tr></thead><tbody>';
        foreach ( $result['rows'] as $row ) {
            echo '<tr>';
            foreach ( array( $row['month'], $names[ $row['channel_id'] ] ?? 'Unassigned', $row['currency'], wc_get_order_status_name( $row['status'] ), $row['test_orders'] ? 'Yes' : 'No', $row['count'] ) as $cell ) { echo '<td>' . esc_html( $cell ) . '</td>'; }
            echo '</tr>';
        }
        if ( ! $result['rows'] ) { echo '<tr><td colspan="6">No orders in this period for the selected channel.</td></tr>'; }
        echo '</tbody></table>';
        if ( $page > 1 ) { echo '<a href="' . esc_url( add_query_arg( 'paged', $page - 1 ) ) . '">Previous</a> '; }
        if ( $page * 100 < $result['total'] ) { echo '<a href="' . esc_url( add_query_arg( 'paged', $page + 1 ) ) . '">Next</a>'; }
        echo '</div>';
    }

    public static function cell( mixed $value ): string {
        $value = (string) $value;
        return preg_match( '/^[\s]*[=+@\-]/u', $value ) ? "'" . $value : $value;
    }
    public static function accounting_row( \WC_Order $order ): array {
        $precision = Finance::precision( $order ); $channel = (int) $order->get_meta( '_katukina_channel_id' );
        try { $channel = (int) Workflow::get( $order->get_id() )['channel_id']; } catch ( DomainError $error ) {}
        $total = Finance::to_minor( $order->get_total(), $precision ); $refund = Finance::to_minor( (string) $order->get_total_refunded(), $precision );
        $created = $order->get_date_created();
        if ( $created ) { $created = clone $created; $created->setTimezone( new \DateTimeZone( 'UTC' ) ); }
        return array( 'order_id' => $order->get_id(), 'created_utc' => $created?->format( 'Y-m-d H:i:s' ), 'channel_id' => $channel, 'status' => $order->get_status(), 'currency' => $order->get_currency(), 'total' => $order->get_total(), 'tax' => $order->get_total_tax(), 'shipping' => $order->get_shipping_total(), 'discount' => $order->get_discount_total(), 'refunded' => Finance::from_minor( $refund, $precision ), 'net_after_refunds' => Finance::from_minor( $total - $refund, $precision ), 'gateway' => $order->get_payment_method(), 'transaction_id' => $order->get_transaction_id(), 'test_order' => $order->get_meta( '_katukina_test_order' ) === 'yes' ? 'yes' : 'no' );
    }
    public static function download(): void {
        if ( ! current_user_can( 'katukina_finance' ) ) { wp_die( 'Finance permission required.', '', array( 'response' => 403 ) ); } check_admin_referer( 'katukina_accounting' );
        try { $filters = self::accounting_filters( wp_unslash( $_POST ) ); }
        catch ( DomainError $error ) { wp_die( esc_html( $error->getMessage() ), '', array( 'response' => 400 ) ); }
        nocache_headers(); header( 'Content-Type: text/csv; charset=utf-8' ); header( 'Content-Disposition: attachment; filename="katukina-orders-' . $filters['from'] . '-' . $filters['to'] . '.csv"' );
        $stream = fopen( 'php://output', 'w' );
        fputcsv( $stream, self::EXPORT_COLUMNS, ',', '"', '' );
        foreach ( self::accounting_rows( $filters ) as $row ) {
            $values = array();
            foreach ( self::EXPORT_COLUMNS as $key ) { $values[] = self::cell( $row[ $key ] ); }
            fputcsv( $stream, $values, ',', '"', '' );
        }
        fclose( $stream ); exit;
    }
}
