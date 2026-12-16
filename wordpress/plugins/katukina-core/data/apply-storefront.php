<?php
// Run using wp eval-file against this project's local WordPress.
if ( ! defined( 'WP_CLI' ) || ! WP_CLI || ! in_array( wp_parse_url( home_url(), PHP_URL_HOST ), array( 'localhost', '127.0.0.1' ), true ) ) {
    return;
}
$taxonomy = json_decode( file_get_contents( WP_PLUGIN_DIR . '/katukina-core/data/departments.json' ), true, 512, JSON_THROW_ON_ERROR );
$members = json_decode( file_get_contents( WP_PLUGIN_DIR . '/katukina-core/data/collection-members.json' ), true, 512, JSON_THROW_ON_ERROR );
$terms = array();
$ensure = static function ( $item, $parent = 0 ) use ( &$terms ) {
    $existing = get_term_by( 'slug', $item['slug'], 'product_cat' );
    $args = array( 'slug' => $item['slug'], 'parent' => $parent );
    if ( $existing && (int) $existing->parent === $parent && html_entity_decode( $existing->name, ENT_QUOTES | ENT_HTML5, 'UTF-8' ) === $item['name'] ) {
        return $terms[$item['slug']] = (int) $existing->term_id;
    }
    $result = $existing ? wp_update_term( $existing->term_id, 'product_cat', array_merge( $args, array( 'name' => $item['name'] ) ) ) : wp_insert_term( $item['name'], 'product_cat', $args );
    if ( is_wp_error( $result ) ) { WP_CLI::error( $result->get_error_message() ); }
    return $terms[$item['slug']] = (int) $result['term_id'];
};
foreach ( $taxonomy['groups'] as $group ) {
    $parent = $ensure( $group );
    foreach ( $group['subcategories'] as $item ) { $ensure( $item, $parent ); }
}
foreach ( $taxonomy['producers'] as $item ) { $ensure( $item, $terms['rape'] ); }
$updated = 0;
foreach ( $members as $slug => $skus ) {
    foreach ( $skus as $sku ) {
        $id = wc_get_product_id_by_sku( $sku );
        if ( $id && ! has_term( $terms[$slug], 'product_cat', $id ) ) {
            $result = wp_set_object_terms( $id, array( $terms[$slug] ), 'product_cat', true );
            if ( is_wp_error( $result ) ) { WP_CLI::error( $result->get_error_message() ); }
            ++$updated;
        }
    }
}
$sticker = wc_get_product( wc_get_product_id_by_sku( '1610-5642' ) );
if ( $sticker && $sticker->is_type( 'variation' ) && '1610' === wc_get_product( $sticker->get_parent_id() )->get_sku() && 'private' !== $sticker->get_status() ) {
    $sticker->set_status( 'private' );
    $sticker->save();
    WC_Product_Variable::sync( $sticker->get_parent_id() );
    wc_delete_product_transients( $sticker->get_parent_id() );
}
WP_CLI::success( sprintf( '%d native categories verified, %d new product associations.', count( $terms ), $updated ) );

foreach ( array( 'faq' => 'Frequently Asked Questions', 'terms' => 'Terms & Conditions' ) as $slug => $title ) {
    if ( get_page_by_path( $slug, OBJECT, 'page' ) ) { continue; }
    $content = file_get_contents( WP_PLUGIN_DIR . '/katukina-core/data/editorial/' . $slug . '.html' );
    $id = wp_insert_post( wp_slash( array( 'post_type' => 'page', 'post_status' => 'publish', 'post_name' => $slug, 'post_title' => $title, 'post_content' => wp_kses_post( $content ) ) ), true );
    if ( is_wp_error( $id ) ) { WP_CLI::error( $id->get_error_message() ); }
}

// Verified against the original New Arrivals list on 2026-12-16, including all imported presentations.
$tag = get_term_by( 'slug', 'new-arrival', 'product_tag' );
$tag_id = $tag ? $tag->term_id : wp_insert_term( 'New Arrival', 'product_tag', array( 'slug' => 'new-arrival' ) );
if ( is_wp_error( $tag_id ) ) { WP_CLI::error( $tag_id->get_error_message() ); }
$tag_id = is_array( $tag_id ) ? $tag_id['term_id'] : $tag_id;
foreach ( array( '2385', '2332', '2227', '1612', '2393', '2407', '2388', '2376', '2360', '2477', '2476', '1690', '2361', '2359', '2358', '2392', '2391', '2387', '2389', '2396', '2284', '2382', '2386', '1520', '2183' ) as $sku ) {
    $id = wc_get_product_id_by_sku( $sku );
    if ( ! $id || get_post_meta( $id, '_kat_initial_arrival_reviewed', true ) ) { continue; }
    $result = wp_set_object_terms( $id, array( (int) $tag_id ), 'product_tag', true );
    if ( is_wp_error( $result ) ) { WP_CLI::error( $result->get_error_message() ); }
    update_post_meta( $id, '_kat_initial_arrival_reviewed', '1' );
}

$copied = 0;
foreach ( glob( WP_CONTENT_DIR . '/katukina-tools/.imports/storefront-copy/*.json' ) ?: array() as $file ) {
    $entry = json_decode( file_get_contents( $file ), true );
    if ( empty( $entry['sku'] ) || empty( $entry['html'] ) ) { continue; }
    $product = wc_get_product( wc_get_product_id_by_sku( $entry['sku'] ) );
    if ( ! $product || $product->get_description( 'edit' ) ) { continue; }
    $product->set_description( wp_kses_post( $entry['html'] ) );
    $product->save();
    ++$copied;
}
WP_CLI::success( sprintf( '%d empty product descriptions populated from verified originals.', $copied ) );

$catalog_ids = get_posts( array( 'post_type' => 'product', 'post_status' => 'publish', 'numberposts' => -1, 'fields' => 'ids' ) );
foreach ( $catalog_ids as $product_id ) {
    $product = wc_get_product( $product_id );
    if ( ! $product ) { continue; }
    $term_ids = wp_get_object_terms( $product_id, 'product_cat', array( 'fields' => 'ids' ) );
    if ( is_wp_error( $term_ids ) ) { continue; }
    $tree = $term_ids;
    foreach ( $term_ids as $term_id ) { $tree = array_merge( $tree, get_ancestors( $term_id, 'product_cat', 'taxonomy' ) ); }
    if ( ! array_intersect( $tree, array( $terms['botanicals'], $terms['sacred-arts'], $terms['mapacho'] ) ) ) { continue; }
    $values = array();
    $countries = WC()->countries->get_countries();
    $children = $product->is_type( 'variable' ) ? $product->get_children() : array( $product_id );
    foreach ( $children as $child_id ) {
        $origin = get_post_meta( $child_id, '_kat_origin_country', true );
        if ( isset( $countries[$origin] ) ) { $values['Origin'][] = $countries[$origin]; }
        if ( in_array( $terms['mapacho'], $tree, true ) ) {
            $child = wc_get_product( $child_id );
            if ( $child && 'publish' === $child->get_status() && $child->is_type( 'variation' ) ) {
                foreach ( $child->get_variation_attributes() as $label ) {
                    preg_match_all( '/\b\d+(?:[.,]\d+)?\s*(?:ml|gr|kg|g)\b/i', $label, $measures );
                    foreach ( $measures[0] as $measure ) { $values['Weight / Volume'][] = preg_replace( '/gr$/i', 'g', $measure ); }
                }
            }
        }
    }
    $name = $product->get_name();
    if ( in_array( $terms['botanicals'], $tree, true ) ) {
        foreach ( array( 'Powder'=>'powder', 'Liquid'=>'liquid|tincture', 'Capsule'=>'capsules?', 'Cream'=>'creme|cream', 'Balm'=>'balm' ) as $form => $word ) {
            if ( preg_match( '/\b(?:' . $word . ')\b/iu', $name ) ) { $values['Product Form'][]=$form; }
        }
    }
    if ( in_array( $terms['sacred-arts'], $tree, true ) ) {
        // Native artist and material values verified in the original product descriptions.
        if ( in_array( $product->get_sku(), array( '2363', '2364', '2252' ), true ) ) {
            $values['Tribe / Artist'][] = 'Shipibo';
        }
        if ( '2252' === $product->get_sku() ) { $values['Material'][] = 'Textile'; }
        foreach ( array( 'Wood'=>'wood|wooden', 'Textile'=>'textile', 'Silver'=>'sterling silver', 'Stone'=>'gemstone|raw stone', 'Seeds'=>'seeds?', 'Feathers'=>'feathers?' ) as $material => $word ) {
            if ( preg_match( '/\b(?:' . $word . ')\b/iu', $name ) ) { $values['Material'][]=$material; }
        }
    }
    $attributes = $product->get_attributes(); $changed = false;
    foreach ( $values as $label => $options ) {
        $key = sanitize_title( $label );
        if ( isset( $attributes[$key] ) ) { continue; }
        $attribute = new WC_Product_Attribute();
        $attribute->set_name( $label ); $attribute->set_options( array_values( array_unique( $options ) ) );
        $attribute->set_visible( true ); $attribute->set_variation( false );
        $attributes[$key]=$attribute; $changed=true;
    }
    if ( $changed ) { $product->set_attributes( $attributes ); $product->save(); }
}
