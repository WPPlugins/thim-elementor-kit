<?php

namespace Elementor;

use Elementor\Plugin;
use Elementor\Group_Control_Image_Size;
use Elementor\Utils;

class Thim_Ekit_Widget_Page_Title extends Widget_Base {

    public function __construct( $data = array(), $args = null ) {
		parent::__construct( $data, $args );
	}

    public function get_name() {
		return 'thim-ekits-page-title';
	}

    public function get_title() {
		return esc_html__( 'Page Title', 'thim-elementor-kit' );
	}

	public function get_icon() {
		return 'thim-eicon eicon-site-title';
	}

	public function get_categories() {
		return array( \Thim_EL_Kit\Elementor::CATEGORY );
	}

	public function get_keywords() {
		return [
			'thim',
			'page title',
			'title',
		];
	}

    protected function register_controls() {
        $this->start_controls_section(
			'content',
			[
				'label' => esc_html__( 'Page Title', 'thim-elementor-kit' )
			]
		);

        $this->add_control(
			'tag',
			[
				'label'   => esc_html__( 'HTML Tag', 'thim-elementor-kit' ),
				'type'    => Controls_Manager::SELECT,
				'options' => [
					'h1'   => 'H1',
					'h2'   => 'H2',
					'h3'   => 'H3',
					'h4'   => 'H4',
					'h5'   => 'H5',
					'h6'   => 'H6',
					'div'  => 'div',
					'span' => 'span',
					'p'    => 'p',
				],
				'default' => 'h2',
			]
		);

        $this->add_responsive_control(
			'text_align',
			[
				'label'   => esc_html__( 'Text Alignment', 'thim-elementor-kit' ),
				'type'    => Controls_Manager::CHOOSE,
				'options' => [
					'left'   => [
						'title' => esc_html__( 'Left', 'thim-elementor-kit' ),
						'icon'  => 'eicon-text-align-left',
					],
					'center' => [
						'title' => esc_html__( 'Center', 'thim-elementor-kit' ),
						'icon'  => 'eicon-text-align-center',
					],
					'right'  => [
						'title' => esc_html__( 'Right', 'thim-elementor-kit' ),
						'icon'  => 'eicon-text-align-right',
					]
				],
				'selectors' => [
						'{{WRAPPER}} .thim-ekit-page-title' => 'text-align: {{VALUE}};'
				],
			]
		);

        $this->end_controls_section();

        $this->start_controls_section(
			'page_title_settings',
			[
				'label' => esc_html__( 'Setting', 'thim-elementor-kit' ),
				'tab'   => Controls_Manager::TAB_STYLE,
			]
		);
 
		$this->add_group_control(
			Group_Control_Typography::get_type(),
			[
				'name'     => 'page_title_typography',
				'label'    => esc_html__( 'Typography', 'thim-elementor-kit' ),
				'selector' => '{{WRAPPER}} .thim-ekit-page-title .page-title',
			]
		);
		$this->add_control(
			'page_title_color',
			[
				'label'     => esc_html__( 'Text Color', 'thim-elementor-kit' ),
				'type'      => Controls_Manager::COLOR,
				'default'   => '',
				'selectors' => [
					'{{WRAPPER}} .thim-ekit-page-title .page-title' => 'color: {{VALUE}};'
				],
			]
		);
		$this->add_control(
			'blend_mode',
			array(
				'label'     => esc_html__( 'Blend Mode', 'thim-elementor-kit' ),
				'type'      => Controls_Manager::SELECT,
				'options'   => array(
					''            => esc_html__( 'Normal', 'thim-elementor-kit' ),
					'multiply'    => 'Multiply',
					'screen'      => 'Screen',
					'overlay'     => 'Overlay',
					'darken'      => 'Darken',
					'lighten'     => 'Lighten',
					'color-dodge' => 'Color Dodge',
					'saturation'  => 'Saturation',
					'color'       => 'Color',
					'difference'  => 'Difference',
					'exclusion'   => 'Exclusion',
					'hue'         => 'Hue',
					'luminosity'  => 'Luminosity',
				),
				'selectors' => array(
					'{{WRAPPER}} .thim-ekit-page-title .page-title' => 'mix-blend-mode: {{VALUE}}',
				),
				'separator' => 'none',
			)
		);
		$this->end_controls_section();
    }

    public function render() {

        $settings = $this->get_settings_for_display();

        ?>
        <div class="thim-ekit-page-title">
        <?php
            echo '<'.$settings['tag'].' class="page-title">'.$this->render_page_title().'</'.$settings['tag'].'>';   
        ?>
        </div>
        <?php 
    }

    private function render_page_title(){
        $heading_title = esc_html__( 'Page title', 'thim-elementor-kit' );
        if ( is_post_type_archive() ) {
            $heading_title = post_type_archive_title( '', false );
        } elseif ( get_post_type() == 'product' ) {
            $heading_title = woocommerce_page_title( false );
        } elseif ( is_category() || is_archive() || is_search() || is_404() ) {
            if ( is_category() ) {
                $heading_title = sprintf( esc_html__( '%s', 'thim-elementor-kit' ), single_cat_title( '', false ) );
            } elseif ( is_tag() ) {
                $heading_title = sprintf( esc_html__( '%s', 'thim-elementor-kit' ), single_tag_title( '', false ) );
            } elseif ( is_author() ) {
                $heading_title = sprintf( esc_html__( '%s', 'thim-elementor-kit' ), '<span class="vcard">' . get_the_author() . '</span>' );
            } elseif ( is_year() ) {
                $heading_title = sprintf( esc_html__( 'Year: %s', 'thim-elementor-kit' ), get_the_date( _x( 'Y', 'yearly archives date format', 'thim-elementor-kit' ) ) );
            } elseif ( is_month() ) {
                $heading_title = sprintf( esc_html__( 'Month: %s', 'thim-elementor-kit' ), get_the_date( _x( 'F Y', 'monthly archives date format', 'thim-elementor-kit' ) ) );
            } elseif ( is_day() ) {
                $heading_title = sprintf( esc_html__( 'Day: %s', 'thim-elementor-kit' ), get_the_date( _x( 'F j, Y', 'daily archives date format', 'thim-elementor-kit' ) ) );
            } elseif ( is_tax( 'post_format', 'post-format-aside' ) ) {
                $heading_title = _x( 'Asides', 'post format archive title', 'thim-elementor-kit' );
            } elseif ( is_tax( 'post_format', 'post-format-gallery' ) ) {
                $heading_title = _x( 'Galleries', 'post format archive title', 'thim-elementor-kit' );
            } elseif ( is_tax( 'post_format', 'post-format-image' ) ) {
                $heading_title = _x( 'Images', 'post format archive title', 'thim-elementor-kit' );
            } elseif ( is_tax( 'post_format', 'post-format-video' ) ) {
                $heading_title = _x( 'Videos', 'post format archive title', 'thim-elementor-kit' );
            } elseif ( is_tax( 'post_format', 'post-format-quote' ) ) {
                $heading_title = _x( 'Quotes', 'post format archive title', 'thim-elementor-kit' );
            } elseif ( is_tax( 'post_format', 'post-format-link' ) ) {
                $heading_title = _x( 'Links', 'post format archive title', 'thim-elementor-kit' );
            } elseif ( is_tax( 'post_format', 'post-format-status' ) ) {
                $heading_title = _x( 'Statuses', 'post format archive title', 'thim-elementor-kit' );
            } elseif ( is_tax( 'post_format', 'post-format-audio' ) ) {
                $heading_title = _x( 'Audio', 'post format archive title', 'thim-elementor-kit' );
            } elseif ( is_tax( 'post_format', 'post-format-chat' ) ) {
                $heading_title = _x( 'Chats', 'post format archive title', 'thim-elementor-kit' );
            } elseif ( is_post_type_archive() ) {
                $heading_title = sprintf( esc_html__( '%s', 'thim-elementor-kit' ), post_type_archive_title( '', false ) );
            } elseif ( is_tax() ) {
                $tax = get_taxonomy( get_queried_object()->taxonomy );
                $heading_title = sprintf( esc_html__( '%2$s', 'thim-elementor-kit' ), $tax->labels->singular_name, single_term_title( '', false ) );
            } elseif ( is_404() ) {
                $heading_title = esc_html__( '404 Page', 'thim-elementor-kit' );
            } elseif ( is_search() ) {
                $heading_title = sprintf( esc_html__( 'Search Results for: %s', 'thim-elementor-kit' ), get_search_query() );
            } else {
                $heading_title = esc_html__( 'Archives', 'thim-elementor-kit' );
            }
        } elseif ( is_page() || is_single() ) {  
            $heading_title = get_the_title();
        } elseif ( ! is_front_page() && is_home() ) {
            $heading_title = esc_html__( 'Blog', 'thim-elementor-kit' );;
        }

        return $heading_title;
    }
}