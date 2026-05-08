<?php
/**
 * Plugin Name: Advanced Gutenberg Blocks Showcase
 * Description: Portfolio plugin demonstrating custom Gutenberg blocks with accessible, responsive frontend markup.
 * Version: 1.0.0
 * Author: Open Source Portfolio
 * License: GPL-2.0-or-later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain: advanced-gutenberg-blocks-showcase
 * Requires at least: 6.0
 * Requires PHP: 7.4
 *
 * @package Advanced_Gutenberg_Blocks_Showcase
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'AGB_SHOWCASE_VERSION', '1.0.0' );
define( 'AGB_SHOWCASE_PLUGIN_DIR', plugin_dir_path( __FILE__ ) );

require_once AGB_SHOWCASE_PLUGIN_DIR . 'includes/register-blocks.php';

add_action( 'init', 'agb_showcase_register_blocks' );
