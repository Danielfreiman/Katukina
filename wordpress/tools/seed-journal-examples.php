<?php
// Local Journal examples. Existing posts with the same slug keep their edits.
$stories = [
    ['Choosing an incense for your space', 'Incense', '/images/editorial/incense-selection.webp', 'A closer look at the shapes and textures on the incense shelf.', 'Start with the format. A slender stick, a curl of wood and a piece of resin each need a different holder. Check the label before choosing a burner, and leave space around it on a steady, heat-resistant surface.'],
    ['Objects made to be kept', 'Craft', '/images/editorial/objects-with-meaning.webp', 'The small details that make a handmade piece feel personal.', 'Look along the rim of a bowl or follow the grain of a carved handle. Slight changes in colour and texture give each piece its character. When choosing a gift, these are often the details worth pointing out.'],
    ['Inside the herbal tea cupboard', 'Herbal teas', '/images/home/promotion-cards/03-herbal-teas.webp', 'Leaves, blossoms and the simple pleasure of opening a fresh tin.', 'Pour a little loose tea onto a pale saucer before you brew. You can see where a leaf curls, where a stem breaks and how a dried blossom holds its shape. Follow the preparation directions for the blend, then close the tin to keep the remaining leaves dry.'],
    ['A walk beneath the canopy', 'Field notes', '/images/forest.jpg', 'A field notebook begins with a change in light on the forest floor.', 'Pause where the path moves from sun into shade. Note one sound nearby and one farther away. A few precise observations can bring a place back to mind long after a photograph has been put away.'],
    ['Getting to know aromatic resins', 'Aromatics', '/images/collections/banners/desktop/aromatics.webp', 'Amber tones, uneven edges and the character of natural resins.', 'Spread a few pieces on a light surface to see their differences. Some are cloudy, others translucent. Keep each variety in a labelled container so you can compare their appearance and aroma over time.'],
];
foreach (array_reverse($stories) as [$title, $category, $image, $excerpt, $body]) {
    $slug = sanitize_title($title);
    if (get_page_by_path($slug, OBJECT, 'post')) continue;
    $term = term_exists($category, 'category') ?: wp_insert_term($category, 'category');
    if (is_wp_error($term)) WP_CLI::error($term->get_error_message());
    $id = wp_insert_post([
        'post_title' => $title, 'post_name' => $slug, 'post_status' => 'publish',
        'post_excerpt' => $excerpt, 'post_category' => [(int) $term['term_id']],
        'post_content' => '<p><img src="' . esc_url($image) . '" alt="" /></p><p>' . esc_html($body) . '</p>',
    ], true);
    if (is_wp_error($id)) WP_CLI::error($id->get_error_message());
}
