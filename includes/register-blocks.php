<?php
/**
 * Block registration for Advanced Gutenberg Blocks Showcase.
 *
 * @package Advanced_Gutenberg_Blocks_Showcase
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Register showcase block types from build metadata.
 *
 * @return void
 */
function agb_showcase_register_blocks() {
	$blocks = array(
		'cta-block',
		'faq-block',
		'card-grid-block',
	);

	foreach ( $blocks as $block ) {
		$block_json = AGB_SHOWCASE_PLUGIN_DIR . 'build/blocks/' . $block . '/block.json';

		if ( is_readable( $block_json ) ) {
			register_block_type( dirname( $block_json ) );
		}
	}
}
