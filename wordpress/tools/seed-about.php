<?php
// Seed only a missing page so subsequent setup preserves editorial changes.
if ( 'local' !== wp_get_environment_type() ) { WP_CLI::error( 'Local setup only.' ); }
if ( get_page_by_path( 'about', OBJECT, 'page' ) ) { return; }
$page = json_decode( file_get_contents( __DIR__ . '/fixtures/about.json' ), true, 512, JSON_THROW_ON_ERROR );
$id = wp_insert_post( wp_slash( array(
    'post_type' => 'page', 'post_status' => 'publish', 'post_name' => 'about',
    'post_title' => $page['title'], 'post_content' => wp_kses_post( $page['content'] ),
    'meta_input' => array( '_katukina_article_source' => $page['source'] ),
) ), true );
if ( is_wp_error( $id ) ) { WP_CLI::error( $id->get_error_message() ); }
WP_CLI::success( 'Created About Us page.' );
