<?php
/**
 * Plugin Name: My Block
 * Plugin URI: 
 * Description: Gutenberg Block
 * Author: Natasha Stan
 * Author URI:
 */

function stan_myblock_init(){
    register_block_type_from_metadata( __DIR__ );
}

add_action('init', 'stan_myblock_init');