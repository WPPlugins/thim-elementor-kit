<?php
namespace Elementor;

use Elementor\Controls_Manager;
use Elementor\Icons_Manager;
use Elementor\Modules\NestedElements\Base\Widget_Nested_Base;
use Elementor\Modules\NestedElements\Controls\Control_Nested_Repeater;
use Elementor\Repeater;

class Thim_Ekit_Widget_Course_Item_Section extends Widget_Nested_Base {

	public function get_name() {
		return 'thim-ekits-course-item-section';
	}

	public function get_title() {
		return esc_html__( 'Course Section', 'thim-elementor-kit' );
	}

	public function get_icon() {
		return 'thim-eicon eicon-tabs';
	}

	public function get_categories() {
		return array( \Thim_EL_Kit\Elementor::CATEGORY_SINGLE_COURSE_ITEM );
	}

	public function get_keywords() {
		return [ 'section', 'row', 'column', 'course' ];
	}

	protected function get_default_children_elements() {
		return [
			[
				'elType' => 'container',
				'settings' => [
					'_title' => __( 'Field #1', 'thim-elementor-kit' ),
				],
			],
			[
				'elType' => 'container',
				'settings' => [
					'_title' => __( 'Field #2', 'thim-elementor-kit' ),
				],
			],
			[
				'elType' => 'container',
				'settings' => [
					'_title' => __( 'Field #3', 'thim-elementor-kit' ),
				],
			],
			[
				'elType' => 'container',
				'settings' => [
					'_title' => __( 'Field #4', 'thim-elementor-kit' ),
				],
			],
		];
	}

	protected function get_default_repeater_title_setting_key() {
		return 'popup_type';
	}

	protected function get_default_children_title() {
		return esc_html__( 'Field #%d', 'thim-elementor-kit' );
	}

	protected function get_default_children_placeholder_selector() {
		return '.thim-ekit-course-items__inner';
	}

	protected function get_html_wrapper_class() {
		return 'thim-ekit-course-item-section';
	}

	protected function register_controls() {
		$this->start_controls_section(
			'item_options',
			[
				'label' => esc_html__( 'Options', 'thim-elementor-kit' ),
			]
		);

		$repeater = new Repeater();

		$repeater->add_control(
			'popup_type',
			[
				'label' => esc_html__( 'Type', 'thim-elementor-kit' ),
				'type' => Controls_Manager::HIDDEN,
				'default' => 'sidebar',
			]
		);

		$this->add_control(
			'popup_items',
			[
				'label' => esc_html__( 'Popup', 'thim-elementor-kit' ),
				'type' => Control_Nested_Repeater::CONTROL_TYPE,
				'fields' => $repeater->get_controls(),
				'item_actions' => [
					'add'       => false,
					'duplicate' => false,
					'remove'    => false,
					'sort'      => false,
				],
				'default' => [
					[
						'popup_type' => 'header',
					],
					[
						'popup_type' => 'sidebar',
					],
					[
						'popup_type' => 'content',
					],
					[
						'popup_type' => 'footer',
					],
				],
				'frontend_available' => true,
				'title_field' => '<span style="text-transform: capitalize;">{{{ popup_type.replace("_", " ") }}}</span>',
			]
		);

		$this->end_controls_section();
	}

	protected function render() {
		$settings = $this->get_settings_for_display();
		$popup_items = $settings['popup_items'];

		$this->add_render_attribute( [
			'popup-outside-wrapper' => [
				'class' => 'thim-ekit-course-items',
			],
			'popup-inside-wrapper' => [
				'class' => 'thim-ekit-course-items-wrapper'
			],
		] );
		?>
		<div <?php $this->print_render_attribute_string( 'popup-outside-wrapper' ); ?>>
			<div <?php $this->print_render_attribute_string( 'popup-inside-wrapper' ); ?>>
				<div id="popup-course" class="course-summary thim-ekit-course-items__inner">
					<input type="checkbox" id="sidebar-toggle" title="Show/Hide curriculum" />
					<?php
					foreach ( $popup_items as $index => $item ) {
						$id = '';
						$item_setting_key = $this->get_repeater_setting_key( 'thim-ekit-course-items-wrapper', 'slide', $index );

						if ( $item['popup_type'] === 'sidebar' ) {
							$id = 'popup-sidebar';
						} else if ( $item['popup_type'] === 'header' ) {
							$id = 'popup-header';
						} else if ( $item['popup_type'] === 'content' ) {
							$id = 'popup-content';
						} else if ( $item['popup_type'] === 'footer' ) {
							$id = 'popup-footer';
						}

						$this->add_render_attribute( $item_setting_key, [
							'id' => $id,
						] );
						?>
							<div <?php $this->print_render_attribute_string( $item_setting_key ); ?>>
								<?php $this->print_child( $index ); ?>
							</div>
						<?php
					}
					?>
				</div>
			</div>
		</div>

		<?php
	}

	protected function content_template() {
		?>
			<# if ( settings['popup_items'] ) {
			const elementUid = view.getIDInt().toString().substr( 0, 3 ),
				popupOutsideWrapperKey = 'thim-ekit-course-items-' + elementUid,
				popupInsideWrapperKey = 'thim-ekit-course-items-inside-' + elementUid;

			view.addRenderAttribute( popupOutsideWrapperKey, {
				'class': ['thim-ekit-course-items'],
			} );

			view.addRenderAttribute( popupInsideWrapperKey, {
				'class': 'thim-ekit-course-items-wrapper',
			} );
			#>
				<div {{{ view.getRenderAttributeString( popupOutsideWrapperKey ) }}}>
					<div {{{ view.getRenderAttributeString( popupInsideWrapperKey ) }}}>
						<div id="popup-course" class="course-summary thim-ekit-course-items__inner">
							<input type="checkbox" id="sidebar-toggle" title="Show/Hide curriculum" />
							<# _.each( settings['popup_items'], function( popup, index ) {
								let ID = '';
								const popupWrapperKey = elementUid + '-popup-' + index;

								if ( popup['popup_type'] === 'sidebar' ) {
									ID = 'popup-sidebar';
								} else if ( popup['popup_type'] === 'header' ) {
									ID = 'popup-header';
								} else if ( popup['popup_type'] === 'content' ) {
									ID = 'popup-content';
								} else if ( popup['popup_type'] === 'footer' ) {
									ID = 'popup-footer';
								}

								view.addRenderAttribute( popupWrapperKey, {
									'id': ID,
								} );
							#>
							<div {{{ view.getRenderAttributeString( popupWrapperKey ) }}}></div>
						<# } ); #>
						</div>
					</div>
				</div>
			<# } #>
		<?php
	}
}
