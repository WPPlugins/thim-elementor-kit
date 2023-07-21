<?php
namespace Elementor;

use Elementor\Plugin;
use Elementor\Group_Control_Image_Size;
use Elementor\Utils;

class Thim_Ekit_Widget_Course_Curriculum extends Widget_Base {

	public function __construct( $data = array(), $args = null ) {
		parent::__construct( $data, $args );
	}

	public function get_name() {
		return 'thim-ekits-course-curricilum';
	}

	public function get_title() {
		return esc_html__( 'Course Curriculum', 'thim-elementor-kit' );
	}

	public function get_icon() {
		return 'thim-eicon eicon-t-letter';
	}

	public function get_categories() {
		return array( \Thim_EL_Kit\Elementor::CATEGORY_SINGLE_COURSE_ITEM );
	}

	public function get_help_url() {
		return '';
	}

	protected function register_controls() {

		$this->start_controls_section(
			'section_title_style',
			array(
				'label' => esc_html__( 'Title', 'thim-elementor-kit' ),
				'tab'   => Controls_Manager::TAB_STYLE,
			)
		);

		$this->add_control(
			'title_color',
			array(
				'label'     => esc_html__( 'Text Color', 'thim-elementor-kit' ),
				'type'      => Controls_Manager::COLOR,
				'selectors' => array(
					'{{WRAPPER}} .section-content .section-item-link .item-name' => 'color: {{VALUE}};',
				),
			)
		);

		$this->add_group_control(
			Group_Control_Typography::get_type(),
			array(
				'name'     => 'typography',
				'selector' => '{{WRAPPER}} .section-content .section-item-link .item-name',
			)
		);

		$this->end_controls_section();
	}

	public function render() {
		do_action( 'thim-ekit/modules/single-course-item/before-preview-query' );

		$settings = $this->get_settings_for_display();

		$item = \LP_Global::course_item();

		if ( ! $item ) {
			return;
		}

		$item_id   = $item->get_id();
		$course_id = get_the_ID();

		$filters                    = new \LP_Section_Filter();
		$filters->section_course_id = $course_id;
		$filters->limit             = -1;
		$filters->page              = 1;
		$filters->order             = 'ASC';

		if ( ! class_exists( '\LP_Model_User_Can_View_Course_Item' ) ) {
			require_once LP_PLUGIN_PATH . 'inc/course/class-model-user-can-view-course-item.php';
		}

		if ( ! class_exists( '\LP_REST_Lazy_Load_Controller' ) ) {
			require_once LP_PLUGIN_PATH . 'inc/rest-api/v1/frontend/class-lp-rest-lazy-load-controller.php';
		}

		$section_id = \LP_Section_DB::getInstance()->get_section_id_by_item_id( absint( $item_id ) );
		$sections = \LP_Section_DB::getInstance()->get_sections_by_course_id( $filters );
		?>

		<div class="thim-ekit-single-item__curriculum">
			<?php if ( \Elementor\Plugin::$instance->editor->is_edit_mode() ) : ?>
				<?php learn_press_get_template( 'single-course/tabs/curriculum-v2', compact( 'sections', 'course_id', 'filters' ) ); ?>
			<?php else : ?>
				<div class="learnpress-course-curriculum" data-section="<?php echo esc_attr( $section_id ?? '' ); ?>" data-id="<?php echo esc_attr( $item_id ?? '' ); ?>">
					<ul class="lp-skeleton-animation">
						<li style="width: 100%; height: 50px"></li>
						<li style="width: 100%; height: 20px"></li>
						<li style="width: 100%; height: 20px"></li>
						<li style="width: 100%; height: 20px"></li>

						<li style="width: 100%; height: 50px; margin-top: 40px;"></li>
						<li style="width: 100%; height: 20px"></li>
						<li style="width: 100%; height: 20px"></li>
						<li style="width: 100%; height: 20px"></li>
					</ul>
				</div>
			<?php endif; ?>
		</div>

		<?php
		do_action( 'thim-ekit/modules/single-course-item/after-preview-query' );
	}
}
