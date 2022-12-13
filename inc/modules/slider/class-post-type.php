<?php

namespace Thim_EL_Kit\Modules\Slider;

use Thim_EL_Kit\SingletonTrait;

class Post_Type {

	use SingletonTrait;

	const CPT = 'thim_ekits_slide';

	const TAXONOMY = 'thim_ekits_slider';

	public function __construct() {
		add_action( 'init', array( $this, 'register_post_type' ) );
	}

	public function register_post_type() {
		$labels = array(
			'name'               => esc_html__( 'All Items', 'thim-elementor-kit' ),
			'singular_name'      => esc_html__( 'All Item', 'thim-elementor-kit' ),
			'add_new'            => esc_html__( 'Add New', 'thim-elementor-kit' ),
			'add_new_item'       => esc_html__( 'Add New Item', 'thim-elementor-kit' ),
			'edit_item'          => esc_html__( 'Edit Item', 'thim-elementor-kit' ),
			'new_item'           => esc_html__( 'New Item', 'thim-elementor-kit' ),
			'all_items'          => esc_html__( 'All Items', 'thim-elementor-kit' ),
			'view_item'          => esc_html__( 'View Item', 'thim-elementor-kit' ),
			'search_items'       => esc_html__( 'Search Item', 'thim-elementor-kit' ),
			'not_found'          => esc_html__( 'No Item found', 'thim-elementor-kit' ),
			'not_found_in_trash' => esc_html__( 'No Item found in Trash', 'thim-elementor-kit' ),
			'parent_item_colon'  => '',
			'menu_name'          => esc_html__( 'Thim Sliders', 'thim-elementor-kit' ),
		);

		$args = array(
			'labels'              => $labels,
			'public'              => true,
			'publicly_queryable'  => true,
			'show_ui'             => true,
			'show_in_menu'        => true,
			'show_in_nav_menus'   => false,
			'query_var'           => true,
			'rewrite'             => array( 'slug' => 'thim_ekits_slide' ),
			'can_export'          => true,
			'has_archive'         => false,
			'capability_type'     => 'page',
			'menu_position'       => 58,
			'exclude_from_search' => true,
			'menu_icon'           => 'dashicons-images-alt2',
			'hierarchical'        => false,
			'supports'            => array( 'title', 'editor', 'elementor' ),
		);

		register_post_type( self::CPT, $args );

		$labels = array(
			'name'                  => esc_html__( 'Sliders', 'thim-elementor-kit' ),
			'singular_name'         => esc_html__( 'Slider', 'thim-elementor-kit' ),
			'search_items'          => esc_html__( 'Search Sliders', 'thim-elementor-kit' ),
			'popular_items'         => esc_html__( 'Popular Sliders', 'thim-elementor-kit' ),
			'all_items'             => esc_html__( 'All Sliders', 'thim-elementor-kit' ),
			'parent_item'           => esc_html__( 'Parent Slider', 'thim-elementor-kit' ),
			'parent_item_colon'     => esc_html__( 'Parent Slider', 'thim-elementor-kit' ),
			'edit_item'             => esc_html__( 'Edit Slider', 'thim-elementor-kit' ),
			'update_item'           => esc_html__( 'Update Slider', 'thim-elementor-kit' ),
			'add_new_item'          => esc_html__( 'Add New Slider', 'thim-elementor-kit' ),
			'new_item_name'         => esc_html__( 'New Slide', 'thim-elementor-kit' ),
			'add_or_remove_items'   => esc_html__( 'Add or remove Sliders', 'thim-elementor-kit' ),
			'choose_from_most_used' => esc_html__( 'Choose from most used sliders', 'thim-elementor-kit' ),
			'menu_name'             => esc_html__( 'Sliders', 'thim-elementor-kit' ),
			'not_found'             => esc_html__( 'No Sliders found', 'thim-elementor-kit' ),
		);

		$args = array(
			'labels'            => $labels,
			'public'            => true,
			'show_in_nav_menus' => true,
			'show_admin_column' => false,
			'hierarchical'      => true,
			'show_tagcloud'     => false,
			'show_ui'           => true,
			'query_var'         => false,
			'rewrite'           => array( 'slug' => 'thim_ekits_slider' ),
			'capabilities'      => array(),
		);

		register_taxonomy( self::TAXONOMY, array( self::CPT ), $args );
	}

}

Post_Type::instance();
