<?php
namespace Katukina\Core;
defined( 'ABSPATH' ) || exit;

/** Offline transfer. A finance operator confirms receipt in the native order. */
final class WiseTransfer extends \WC_Payment_Gateway {
    public function __construct() {
        $this->id = 'katukina_wise';
        $this->method_title = 'Wise transfer';
        $this->method_description = 'Hold the order until the transfer is reconciled. Instructions are included in the customer order email.';
        $this->title = 'Wise transfer';
        $this->description = 'Transfer instructions are provided after checkout.';
        $this->has_fields = false;
        $this->supports = array( 'products' );
        $this->form_fields = array(
            'enabled' => array( 'type' => 'checkbox', 'title' => 'Enable Wise transfers', 'default' => 'no' ),
            'currencies' => array( 'type' => 'multiselect', 'title' => 'Verified receiving currencies', 'options' => get_woocommerce_currencies() ),
            'instructions' => array( 'type' => 'textarea', 'title' => 'Customer transfer instructions', 'description' => 'Use instructions valid for all selected currencies.' ),
        );
        $this->init_settings();
        $this->enabled = $this->get_option( 'enabled', 'no' );
        add_action( 'woocommerce_update_options_payment_gateways_' . $this->id, array( $this, 'process_admin_options' ) );
        add_action( 'woocommerce_email_before_order_table', array( $this, 'email_instructions' ), 10, 4 );
    }

    public function supports_currency( string $currency ): bool {
        return in_array( $currency, (array) $this->get_option( 'currencies', array() ), true );
    }

    public function is_available() {
        return parent::is_available() && ! Commerce::local_enabled() && $this->supports_currency( get_woocommerce_currency() )
            && '' !== trim( (string) $this->get_option( 'instructions' ) );
    }

    public function process_payment( $order_id ) {
        $order = wc_get_order( $order_id );
        if ( ! $order || $order->get_payment_method() !== $this->id || ! $this->is_available() || ! $this->supports_currency( $order->get_currency() ) ) {
            throw new DomainError( 'Wise transfer is unavailable for this order.', 409 );
        }
        if ( ! $order->has_status( array( 'pending', 'checkout-draft', 'on-hold' ) ) || $order->is_paid() ) {
            throw new DomainError( 'This order cannot start a transfer.', 409 );
        }
        if ( ! $order->has_status( 'on-hold' ) ) {
            $order->update_meta_data( '_kat_wise_instructions', sanitize_textarea_field( $this->get_option( 'instructions' ) ) );
            $order->update_status( 'on-hold', 'Awaiting Wise transfer.' );
        }
        if ( WC()->cart ) { WC()->cart->empty_cart(); }
        return array( 'result' => 'success', 'redirect' => $this->get_return_url( $order ) );
    }

    public function email_instructions( $order, $to_admin, $plain_text, $email ): void {
        if ( $to_admin || 'customer_on_hold_order' !== $email->id || $this->id !== $order->get_payment_method() ) { return; }
        $instructions = $order->get_meta( '_kat_wise_instructions' );
        if ( $plain_text ) { echo "\n" . wp_strip_all_tags( $instructions ) . "\n"; }
        else { echo wpautop( esc_html( $instructions ) ); }
    }
}
