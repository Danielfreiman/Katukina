<?php
// Local WP-CLI import. Preserve existing editorial changes on repeat runs.
if ( ! defined( 'WP_CLI' ) || ! WP_CLI ) { exit; }
$xml = simplexml_load_file( __DIR__ . '/.imports/sacred-incense-uk/blogs.xml', 'SimpleXMLElement', LIBXML_NONET | LIBXML_NOCDATA );
if ( ! $xml ) { WP_CLI::error( 'Cannot read journal export.' ); }
foreach ( $xml->channel->item as $item ) {
    $wp = $item->children( 'wp', true );
    $slug = (string) $wp->post_name;
    if ( 'post' !== (string) $wp->post_type || ! in_array( (string) $wp->status, array( 'publish', 'draft' ), true ) ) { continue; }
    if ( get_page_by_path( $slug, OBJECT, 'post' ) ) { WP_CLI::log( "Already present: $slug" ); continue; }
    $categories = array();
    foreach ( $item->category as $category ) {
        if ( 'category' !== (string) $category['domain'] ) { continue; }
        $term = get_term_by( 'slug', (string) $category['nicename'], 'category' );
        if ( $term ) { $categories[] = $term->term_id; continue; }
        $result = wp_insert_term( (string) $category, 'category', array( 'slug' => (string) $category['nicename'] ) );
        if ( is_wp_error( $result ) ) { WP_CLI::error( $result->get_error_message() ); }
        $categories[] = $result['term_id'];
    }
    $id = wp_insert_post( wp_slash( array(
        'post_name' => $slug, 'post_title' => (string) $item->title,
        'post_status' => (string) $wp->status, 'post_date' => (string) $wp->post_date,
        'post_date_gmt' => (string) $wp->post_date_gmt, 'post_category' => $categories,
        'post_content' => wp_kses_post( (string) $item->children( 'content', true )->encoded ),
        'post_excerpt' => (string) $item->children( 'excerpt', true )->encoded,
    ) ), true );
    if ( is_wp_error( $id ) ) { WP_CLI::error( $id->get_error_message() ); }
    foreach ( $wp->postmeta as $meta ) {
        if ( '_katukina_article_source' === (string) $meta->meta_key ) { update_post_meta( $id, '_katukina_article_source', (string) $meta->meta_value ); }
    }
    WP_CLI::log( "Imported $slug" );
}
