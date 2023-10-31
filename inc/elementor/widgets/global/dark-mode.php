<?php

namespace Elementor;

// If this file is called directly, abort.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use Elementor\Controls_Manager;

class Thim_Ekit_Widget_Dark_Mode extends Widget_Base {

	public function get_name() {
		return 'thim-ekits-dark-mode';
	}

	public function get_title() {
		return esc_html__( 'Dark Mode', 'thim-elementor-kit' );
	}


	public function get_icon() {
		return 'thim-eicon eicon-darkmode';
	}

	public function get_categories() {
		return array( \Thim_EL_Kit\Elementor::CATEGORY );
	}

	protected function register_controls() {

		$this->start_controls_section(
			'content_section',
			[
				'label' => esc_html__( 'Dark Mode', 'thim-elementor-kit' ),
				'tab'   => Controls_Manager::TAB_CONTENT,
			]
		);

		$this->add_control(
			'icon_style', [
				'type'    => Controls_Manager::SELECT,
				'label'   => esc_html__( 'Style', 'thim-elementor-kit' ),
				'default' => 'default',
				'options' => [
					'default'    => esc_html__( 'Default', 'thim-elementor-kit' ),
					'light-bulb' => esc_html__( 'Lightbulb', 'thim-elementor-kit' ),
					'horizon' => esc_html__( 'Horizon', 'thim-elementor-kit' ),
					'dark-side' => esc_html__( 'Dark Side', 'thim-elementor-kit' ),
 				],
			]
		);

		$this->end_controls_section();

		/*global color start*/
		$this->start_controls_section(
			'content_global_color_option',
			[
				'label' => esc_html__( 'Global Color', 'thim-elementor-kit' ),
				'tab'   => Controls_Manager::TAB_CONTENT,
			]
		);
		$repeater = new \Elementor\Repeater();
		$repeater->add_control(
			'loop_label',
			[
				'label'   => esc_html__( 'Label', 'thim-elementor-kit' ),
				'type'    => Controls_Manager::TEXT,
				'default' => esc_html__( 'Label', 'thim-elementor-kit' ),
			]
		);
		$repeater->add_control(
			'loop_color',
			[
				'label' => esc_html__( 'Color', 'thim-elementor-kit' ),
				'type'  => Controls_Manager::COLOR,
			]
		);
		$this->add_control(
			'loop_content',
			[
				'label'       => esc_html__( 'Global Color', 'thim-elementor-kit' ),
				'type'        => Controls_Manager::REPEATER,
				'default'     => [
					[
						'loop_label' => 'primary',
					],
					[
						'loop_label' => 'secondary',
					],
					[
						'loop_label' => 'text',
					],
					[
						'loop_label' => 'accent',
					],
				],
				'separator'   => 'before',
				'fields'      => $repeater->get_controls(),
				'title_field' => '{{{ loop_label }}}',
			]
		);

	 	$this->add_control(
			'custom_var_color',
			array(
				'type'        => Controls_Manager::CODE,
				'label'       => esc_html__( 'Variables color', 'thim-elementor-kit' ),
				'language'    => 'scss',
				'render_type' => 'ui',
				'show_label'  => true,
				'separator'   => 'none',
				'rows'=> 15,
				'description' => esc_html__( 'Add Variables for color: ex: --thim-body-primary-color: #ff0000;', 'thim-elementor-kit' ),
			)
		);
		$this->end_controls_section();
		/*global color end*/

		/*extra option start*/
		$this->start_controls_section(
			'content_extra_option',
			[
				'label' => esc_html__( 'Extra Option', 'thim-elementor-kit' ),
				'tab'   => Controls_Manager::TAB_CONTENT,
			]
		);
		$this->add_control(
			'save_in_cookies',
			[
				'label'       => esc_html__( 'Save in Cookies', 'thim-elementor-kit' ),
				'type'        => Controls_Manager::SWITCHER,
				'default'     => 'no',
				'description' => esc_html__( 'If enabled, It will remember choice of user and load accordingly on next website visit.', 'thim-elementor-kit' ),
				'separator'   => 'before',
			]
		);
		$this->add_control(
			'auto_match_os_theme',
			[
				'label'       => esc_html__( 'Auto Match OS Theme', 'thim-elementor-kit' ),
				'type'        => Controls_Manager::SWITCHER,
				'default'     => 'yes',
				'description' => esc_html__( 'If enabled, It will automatically apply based on Mode of Visitor device settings.', 'thim-elementor-kit' ),
				'separator'   => 'before',
			]
		);

		$this->end_controls_section();
		/*extra option end*/
		/*
		 * style icon
		 */
		$this->register_style_icon();

	}

	protected function register_style_icon() {
		$this->start_controls_section(
			'icon_settings',
			array(
				'label' => esc_html__( 'Icon Style', 'thim-elementor-kit' ),
				'tab'   => Controls_Manager::TAB_STYLE,
			)
		);
		$this->add_control(
			'icon_size',
			array(
				'label'      => esc_html__( 'Icon Size', 'elementor' ),
				'type'       => Controls_Manager::SLIDER,
				'size_units' => array( 'px', 'em' ),
				'range'      => array(
					'px' => array(
						'max' => 500,
					),
				),
 				'selectors'  => array(
					'{{WRAPPER}} .dark-mode-toggle > svg' => 'width: {{SIZE}}{{UNIT}};height: {{SIZE}}{{UNIT}};',
				),
			)
		);
		$this->start_controls_tabs( 'tabs_icon_style' );
		$this->start_controls_tab(
			'tab_icon_light',
			[
				'label' => esc_html__( 'Light', 'tpebl' ),
			]
		);
		$this->add_control(
			'icon_color',
			array(
				'label'     => esc_html__( 'Color', 'thim-elementor-kit' ),
				'type'      => Controls_Manager::COLOR,
				'default'   => '#333',
				'selectors' => array(
					'{{WRAPPER}} .dark-mode-toggle  > svg' => 'color: {{VALUE}};',
				),
			)
		);
		$this->add_control(
			'icon_color_hover',
			array(
				'label'     => esc_html__( 'Color Hover', 'thim-elementor-kit' ),
				'type'      => Controls_Manager::COLOR,
				'default'   => '',
				'selectors' => array(
					'{{WRAPPER}} .dark-mode-toggle:hover > svg' => 'color: {{VALUE}};',
				),
			)
		);
		$this->end_controls_tab();
		$this->start_controls_tab(
			'tab_icon_dark',
			[
				'label' => esc_html__( 'Dark', 'tpebl' ),
			]
		);
		$this->add_control(
			'icon_dark_color',
			array(
				'label'     => esc_html__( 'Color', 'thim-elementor-kit' ),
				'type'      => Controls_Manager::COLOR,
				'default'   => '#ccc',
				'selectors' => array(
					'.darkmode--activated  {{WRAPPER}} .dark-mode-toggle > svg' => 'color: {{VALUE}};',
				),
			)
		);
		$this->add_control(
			'icon_dark_color_hover',
			array(
				'label'     => esc_html__( 'Color Hover', 'thim-elementor-kit' ),
				'type'      => Controls_Manager::COLOR,
				'default'   => '',
				'selectors' => array(
					'.darkmode--activated  {{WRAPPER}} .dark-mode-toggle:hover > svg' => 'color: {{VALUE}};',
				),
			)
		);
		$this->end_controls_tab();
		$this->end_controls_tabs();


		$this->end_controls_section();

	}

	protected function render() {
		$settings     = $this->get_settings_for_display();
		$loop_content = $settings["loop_content"];
		$kit          = \Elementor\Plugin::$instance->kits_manager->get_active_kit_for_frontend();
		$kitid        = $kit->get_id();

		if ( ! empty( intval( $kitid ) ) ) {
			$system_items = $kit->get_settings_for_display( 'system_colors' );
			$custom_items = $kit->get_settings_for_display( 'custom_colors' );
			if ( ! $system_items ) {
				$system_items = [];
			}

			if ( ! $custom_items ) {
				$custom_items = [];
			}

			$items     = array_merge( $system_items, $custom_items );
			$itemsname = $itemscolor = [];
			foreach ( $items as $item ) {
				$itemsname[] = $item['_id'];
			}

			foreach ( $loop_content as $item_content ) {
				if ( ! empty( $item_content['loop_color'] ) ) {
					$itemscolor[] = $item_content['loop_color'];
				}
			}

			$firstarray  = array_values( $itemsname );
			$secondarray = array_values( $itemscolor );
			if ( isset( $firstarray ) && ! empty( $firstarray ) && isset( $secondarray ) && ! empty( $secondarray ) || $settings['custom_var_color'] ) {
				echo '<style>.elementor-kit-' . intval( $kitid ) . '.darkmode--activated{';
				foreach ( $firstarray as $index => $item ) {
					if ( ! empty( $item ) && isset( $secondarray[$index] ) && ! empty( $secondarray[$index] ) ) {
						echo '--e-global-color-' . $item . ' : ' . $secondarray[$index] . ';';
					}
				}
				echo $settings['custom_var_color'];
				echo '}</style>';
			}
		}

		$save_in_cookies     = ( $settings['save_in_cookies'] ) ? 'true' : 'false';
		$auto_match_os_theme = ( $settings['auto_match_os_theme'] ) ? 'true' : 'false';

		echo '<div class="thim-dark-mode-wrapper" data-save-cookies="' . esc_attr( $save_in_cookies ) . '" data-auto-match-os-theme="' . esc_attr( $auto_match_os_theme ) . '">';
		echo '<div class="dark-mode-toggle">' . $this->render_icon_style( $settings ) . '</div>';
		echo '</div>';
	}

	protected function render_icon_style( $settings ) {
		if ( $settings['icon_style'] == 'default' ) {
			return '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" fill="currentColor" stroke-linecap="round" class="dark-mode-toggle__classic" viewBox="0 0 32 32" >
						<clipPath id="dark-mode-toggle__classic__cutout">
						  <path d="M0-5h30a1 1 0 0 0 9 13v24H0Z" />
						</clipPath>
						<g clip-path="url(#dark-mode-toggle__classic__cutout)">
						  <circle cx="16" cy="16" r="9.34" />
						  <g stroke="currentColor" stroke-width="1.5">
							<path d="M16 5.5v-4" />
							<path d="M16 30.5v-4" />
							<path d="M1.5 16h4" />
							<path d="M26.5 16h4" />
							<path d="m23.4 8.6 2.8-2.8" />
							<path d="m5.7 26.3 2.9-2.9" />
							<path d="m5.8 5.8 2.8 2.8" />
							<path d="m23.4 23.4 2.9 2.9" />
						  </g>
						</g>
					  </svg>';
		} elseif ( $settings['icon_style'] == 'light-bulb' ) {
			return '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="dark-mode-toggle__lightbulb" stroke-width="0.7" stroke="currentColor" fill="currentColor" stroke-linecap="round" viewBox="0 0 32 32">
						<path  stroke-width="0"  d="M9.4 9.9c1.8-1.8 4.1-2.7 6.6-2.7 5.1 0 9.3 4.2 9.3 9.3 0 2.3-.8 4.4-2.3 6.1-.7.8-2 2.8-2.5 4.4 0 .2-.2.4-.5.4-.2 0-.4-.2-.4-.5v-.1c.5-1.8 2-3.9 2.7-4.8 1.4-1.5 2.1-3.5 2.1-5.6 0-4.7-3.7-8.5-8.4-8.5-2.3 0-4.4.9-5.9 2.5-1.6 1.6-2.5 3.7-2.5 6 0 2.1.7 4 2.1 5.6.8.9 2.2 2.9 2.7 4.9 0 .2-.1.5-.4.5h-.1c-.2 0-.4-.1-.4-.4-.5-1.7-1.8-3.7-2.5-4.5-1.5-1.7-2.3-3.9-2.3-6.1 0-2.3 1-4.7 2.7-6.5z"/>
						<path d="M19.8 28.3h-7.6" />
						<path d="M19.8 29.5h-7.6" />
						<path d="M19.8 30.7h-7.6" />
						<path pathLength="1" class="dark-mode-toggle__lightbulb__coil" fill="none"  d="M14.6 27.1c0-3.4 0-6.8-.1-10.2-.2-1-1.1-1.7-2-1.7-1.2-.1-2.3 1-2.2 2.3.1 1 .9 1.9 2.1 2h7.2c1.1-.1 2-1 2.1-2 .1-1.2-1-2.3-2.2-2.3-.9 0-1.7.7-2 1.7 0 3.4 0 6.8-.1 10.2"/>
						<g class="dark-mode-toggle__lightbulb__rays">
						  <path pathLength="1" d="M16 6.4V1.3" />
						  <path pathLength="1" d="M26.3 15.8h5.1" />
						  <path pathLength="1" d="m22.6 9 3.7-3.6" />
						  <path pathLength="1" d="M9.4 9 5.7 5.4" />
						  <path pathLength="1" d="M5.7 15.8H.6" />
						</g>
					  </svg>';
		} elseif ( $settings['icon_style'] == 'horizon' ) {
			return '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" fill="currentColor" class="dark-mode-toggle__horizon" viewBox="0 0 32 32">
				<clipPath id="dark-mode-toggle__horizon__mask"><path d="M0 0h32v29h-32z" /></clipPath>
				<path d="M30.7 29.9H1.3c-.7 0-1.3.5-1.3 1.1 0 .6.6 1 1.3 1h29.3c.7 0 1.3-.5 1.3-1.1.1-.5-.5-1-1.2-1z" />
				<g clip-path="url(#dark-mode-toggle__horizon__mask)">
				  <path d="M16 8.8c-3.4 0-6.1 2.8-6.1 6.1s2.7 6.3 6.1 6.3 6.1-2.8 6.1-6.1-2.7-6.3-6.1-6.3zm13.3 11L26 15l3.3-4.8c.3-.5.1-1.1-.5-1.2l-5.7-1-1-5.7c-.1-.6-.8-.8-1.2-.5L16 5.1l-4.8-3.3c-.5-.4-1.2-.1-1.3.4L8.9 8 3.2 9c-.6.1-.8.8-.5 1.2L6 15l-3.3 4.8c-.3.5-.1 1.1.5 1.2l5.7 1 1 5.7c.1.6.8.8 1.2.5L16 25l4.8 3.3c.5.3 1.1.1 1.2-.5l1-5.7 5.7-1c.7-.1.9-.8.6-1.3zM16 22.5A7.6 7.6 0 0 1 8.3 15c0-4.2 3.5-7.5 7.7-7.5s7.7 3.4 7.7 7.5c0 4.2-3.4 7.5-7.7 7.5z" />
				</g>
			  </svg>';
		} elseif ( $settings['icon_style'] == 'dark-side' ) {
			return '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="dark-mode-toggle__dark-side"  fill="currentColor" viewBox="0 0 32 32">
    			<path d="M16 .5C7.4.5.5 7.4.5 16S7.4 31.5 16 31.5 31.5 24.6 31.5 16 24.6.5 16 .5zm0 28.1V3.4C23 3.4 28.6 9 28.6 16S23 28.6 16 28.6z" />
  			</svg>';
		}
	}

	protected function content_template() {

	}
}
