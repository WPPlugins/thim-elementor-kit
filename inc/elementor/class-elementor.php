<?php
namespace Thim_EL_Kit;

use Elementor\Controls_Manager;
use Thim_EL_Kit\Modules\SinglePost\Init as SinglePost;
use Thim_EL_Kit\Modules\ArchivePost\Init as ArchivePost;
use Thim_EL_Kit\Modules\ArchiveProduct\Init as ArchiveProduct;
use Thim_EL_Kit\Modules\SingleProduct\Init as SingleProduct;
use Thim_EL_Kit\Modules\ArchiveCourse\Init as ArchiveCourse;
use Thim_EL_Kit\Modules\SingleCourse\Init as SingleCourse;
use Thim_EL_Kit\Modules\SingleCourseItem\Init as SingleCourseItem;
use Thim_EL_Kit\Elementor\Controls\Controls_Manager as Thim_Controls_Manager;
use Thim_EL_Kit\LoginRegisterTrait;
use Thim_EL_Kit\Ajax_Handler;

class Elementor {
	use SingletonTrait;
	use LoginRegisterTrait;
	use Ajax_Handler;

	const CATEGORY = 'thim_ekit';
	const CATEGORY_ARCHIVE_POST = 'thim_ekit_archive_post';
	const CATEGORY_SINGLE_POST = 'thim_ekit_single_post';
	const CATEGORY_ARCHIVE_PRODUCT = 'thim_ekit_archive_product';
	const CATEGORY_SINGLE_PRODUCT = 'thim_ekit_single_product';
	const CATEGORY_ARCHIVE_COURSE = 'thim_ekit_archive_course';
	const CATEGORY_SINGLE_COURSE  = 'thim_ekit_single_course';
	const CATEGORY_SINGLE_COURSE_ITEM = 'thim_ekit_single_course_items';

	const WIDGETS = array(
		'global'          => array(
			'nav-menu',
			'site-logo',
			'product-base',
			'course-base',
			'header-info',
			'social',
			'social-share',
			'minicart',
			'blog-base',
			'list-blog',
			'list-course',
// 			'list-product',
			'team',
			'testimonial',
			'back-to-top',
			'contact-form-7',
			'breadcrumb',
			'search-form',
			'categories',
			'image-accordion',
			'heading',
			'button',
			'tab',
			'accordion',
			'slider',
			'icon-box',
			'login-popup',
			'login-form',
			'instagram',
			'video',
			'page-title'
		),
		'archive-post'    => array( 'archive-post' ),
		'single-post'     => array( 'post-title', 'post-content', 'post-image', 'author-box', 'post-comment', 'post-navigation', 'post-info' ),
		'archive-product' => array( 'archive-product' ),
		'single-product'  => array(
			'product-title',
			'product-image',
			'product-price',
			'product-add-to-cart',
			'product-rating',
			'product-stock',
			'product-meta',
			'product-short-description',
			'product-content',
			'product-tabs',
			'product-additional-information',
			'product-related',
			'product-upsell',
		),
		'archive-course' => array( 'archive-course' ),
		'single-course'  => array(
			'course-title',
			'course-instructor',
			'course-meta',
			'course-category',
			'course-tags',
			'course-image',
			'course-price',
			'course-graduation',
			'course-user-time',
			'course-user-progress',
			'course-tabs',
			'course-extra',
			'course-buttons',
			'course-related',
			'course-rating',
			'course-description',
			'course-offer-end',
		),
		'single-course-item' => array(
			'course-item-section',
			'course-title',
			'course-item-progress',
			'course-item-search-form',
			'course-item-data',
			'course-curriculum',
			'course-item-nav',
		),
	);

	public function __construct() {
		$this->include_controls();

		// Widget register | Login form
		$this->addHook_login_register_from();
 		$this->init_ajax_hooks();
 		// Register Controls
		add_action( 'elementor/controls/register', array( $this, 'register_controls' ), 11 );

		add_action( 'elementor/documents/register_controls', array( $this, 'register_documents' ) );
		add_action( 'elementor/elements/categories_registered', array( $this, 'register_category' ) );
		add_action( 'elementor/widgets/register', array( $this, 'register_widgets' ), 10, 1 );
		add_action( 'wp_enqueue_scripts', array( $this, 'enqueue_learnpress_scripts' ) );
	}

	public function addHook_login_register_from() {
		// end
		// redirect after login success
		add_filter( 'login_redirect', array( $this, 'login_success_redirect' ), 99999, 3 );

		// redirect if login false
		add_filter( 'authenticate', array( $this, 'login_authenticate' ), 99999, 2 );
		/*** End login user */

		/*** Register user */
		// Check extra register if set auto login when register
		add_action( 'register_post', array( $this, 'check_extra_register_fields' ), 10, 3 );

		// Update password if set auto login when register
		add_action( 'user_register', array( $this, 'register_update_pass_and_login' ), 99999 );

		// redirect if register false
		add_action( 'registration_errors', array( $this, 'register_failed' ), 99999, 3 );

		// redirect if register success if not set auto login when register
		add_action( 'register_new_user', array( $this, 'register_verify_mail_success_redirect' ), 999999 );

		add_filter( 'wp_new_user_notification_email', array( $this, 'message_set_password_when_not_auto_login' ), 999999, 2 );
		/*** End register user */

		/*** Reset password */
		add_action( 'lostpassword_post', array( $this, 'check_field_to_reset_password' ), 99999, 1 );
		add_filter( 'login_form_rp', array( $this, 'validate_password_reset' ), 99999 );
		add_filter( 'login_form_resetpass', array( $this, 'validate_password_reset' ), 99999 );

		/*** Override message send mail with case auto-login */
 		add_filter( 'password_change_email', array( $this, 'message_when_user_register_auto_login' ), 999999, 1 );
	}
	public function widgets() {
		// Include Elementor widget in here.
		$widgets = self::WIDGETS;

		global $post;

		// Only register archive-post, post-title in Elementor Editor only template.
		if ( $post && \Elementor\Plugin::$instance->editor->is_edit_mode() ) {
			$type = get_post_meta( $post->ID, Custom_Post_Type::TYPE, true );

			foreach ( $widgets as $key => $widget ) {
				if ( $key === 'archive-post' && $type !== ArchivePost::instance()->tab ) {
					unset( $widgets['archive-post'] );
				}

				if ( $key === 'single-post' && $type !== SinglePost::instance()->tab ) {
					unset( $widgets['single-post'] );
				}

				if ( $key === 'archive-product' && ( ! class_exists( 'WooCommerce' ) || $type !== ArchiveProduct::instance()->tab ) ) {
					unset( $widgets['archive-product'] );
				}

				if ( $key === 'single-product' && ( ! class_exists( 'WooCommerce' ) || $type !== SingleProduct::instance()->tab ) ) {
					unset( $widgets['single-product'] );
				}

				if ( $key === 'archive-course' && ( ! class_exists( 'LearnPress' ) || $type !== ArchiveCourse::instance()->tab ) ) {
					unset( $widgets['archive-course'] );
				}

				if ( $key === 'single-course' && ( ! class_exists( 'LearnPress' ) || $type !== SingleCourse::instance()->tab ) ) {
					unset( $widgets['single-course'] );
				}

				if ( $key === 'single-course-item' && ( ! class_exists( 'LearnPress' ) || $type !== SingleCourseItem::instance()->tab ) ) {
					unset( $widgets['single-course-item'] );
				}
			}
		}

		if ( ! class_exists( 'WooCommerce' ) ) {
			unset( $widgets['archive-product'] );
			unset( $widgets['single-product'] );
			unset( $widgets['global'][array_search( 'minicart', $widgets['global'] )] );
//			unset( $widgets['global'][array_search( 'list-product', $widgets['global'] )] );
		}

		if ( ! class_exists( 'LearnPress' ) ) {
			unset( $widgets['archive-course'] );
			unset( $widgets['single-course'] );
			unset( $widgets['single-course-item'] );

			unset( $widgets['global'][array_search( 'list-course', $widgets['global'] )] );
		}
		if ( ! class_exists( 'LP_Addon_Course_Review_Preload' ) ) {
			unset( $widgets['course-rating'] );
		}
		if ( ! class_exists( 'WPCF7' ) ) {
			unset( $widgets['global'][array_search( 'contact-form-7', $widgets['global'] )] );
		}

		$widgets = apply_filters( 'thim_ekit/elementor/widgets/list', $widgets );

		return $widgets;
	}

	public function register_documents( $document ) {
		if ( get_the_ID() ) {
			$type = get_post_meta( get_the_ID(), Custom_Post_Type::TYPE, true );

			$post_type = '';

			if ( $type === 'single-post' ) {
				$post_type = 'post';
			}

			if ( class_exists( 'WooCommerce' ) && $type === 'single-product' ) {
				$post_type = 'product';
			}

			if ( class_exists( 'LearnPress' ) && in_array( $type, array( 'single-course', 'single-course-item' ) ) ) {
				$post_type = 'lp_course';
			}

			$post_type = apply_filters( 'thim_ekit/elementor/documents/preview_item', $post_type, $type );

			if ( ! empty( $post_type ) ) {
				$document->start_controls_section(
					'preview_settings',
					array(
						'label' => esc_html__( 'Preview Settings', 'thim-elementor-kit' ),
						'tab'   => Controls_Manager::TAB_SETTINGS,
					)
				);

				$document->add_control(
					'thim_ekits_preview_id',
					array(
						'label'       => esc_html__( 'Search & Select', 'thim-elementor-kit' ),
						'type'        => Thim_Controls_Manager::AUTOCOMPLETE,
						'rest_action' => 'get-posts?post_type=' . $post_type,
						'label_block' => true,
					)
				);

				$document->add_control(
					'thim_ekits_apply_preview',
					array(
						'type'      => Controls_Manager::BUTTON,
						'label'     => '',
						'text'      => esc_html__( 'Save & Preview', 'thim-elementor-kit' ),
						'separator' => 'none',
						'event'     => 'thimELKitsPreview',
					)
				);

				$document->end_controls_section();
			}
		}
	}

	public function register_category( \Elementor\Elements_Manager $elements_manager ) {
		$categories = apply_filters(
			'thim_ekit_elementor_category',
			array(
				self::CATEGORY_ARCHIVE_POST    => array(
					'title' => esc_html__( 'Thim Archive Post', 'thim-elementor-kit' ),
					'icon'  => 'fa fa-plug',
				),
				self::CATEGORY_SINGLE_POST     => array(
					'title' => esc_html__( 'Thim Single Post', 'thim-elementor-kit' ),
					'icon'  => 'fa fa-plug',
				),
				self::CATEGORY_ARCHIVE_PRODUCT => array(
					'title' => esc_html__( 'Thim Archive Product', 'thim-elementor-kit' ),
					'icon'  => 'fa fa-plug',
				),
				self::CATEGORY_SINGLE_PRODUCT  => array(
					'title' => esc_html__( 'Thim Single Product', 'thim-elementor-kit' ),
					'icon'  => 'fa fa-plug',
				),
				self::CATEGORY_ARCHIVE_COURSE => array(
					'title' => esc_html__( 'Thim Archive Course', 'thim-elementor-kit' ),
					'icon'  => 'fa fa-plug',
				),
				self::CATEGORY_SINGLE_COURSE  => array(
					'title' => esc_html__( 'Thim Single Course', 'thim-elementor-kit' ),
					'icon'  => 'fa fa-plug',
				),
				self::CATEGORY_SINGLE_COURSE_ITEM  => array(
					'title' => esc_html__( 'Thim Single Course Item', 'thim-elementor-kit' ),
					'icon'  => 'fa fa-plug',
				),
				self::CATEGORY                 => array(
					'title' => esc_html__( 'Thim Basic', 'thim-elementor-kit' ),
					'icon'  => 'fa fa-plug',
				),
			)
		);

		$old_categories = $elements_manager->get_categories();
		$categories     = array_merge( $categories, $old_categories );

		$set_categories = function ( $categories ) {
			$this->categories = $categories;
		};

		$set_categories->call( $elements_manager, $categories );
	}

	public function include_controls() {
		include_once THIM_EKIT_PLUGIN_PATH . 'inc/elementor/controls/control-manager.php';
		include_once THIM_EKIT_PLUGIN_PATH . 'inc/elementor/controls/autocomplete.php';
		include_once THIM_EKIT_PLUGIN_PATH . 'inc/elementor/controls/image-select.php';
		include_once THIM_EKIT_PLUGIN_PATH . 'inc/elementor/controls/select2.php';

		// Custom Css Control
		include_once THIM_EKIT_PLUGIN_PATH . 'inc/elementor/custom-css/class-custom-css.php';

		// Library
		include_once THIM_EKIT_PLUGIN_PATH . 'inc/elementor/library/class-init.php';
	}

	public function register_controls( $controls_manager ) {
		$controls_manager->unregister( 'select2' );
		$controls_manager->register( new \Thim_EL_Kit\Elementor\Controls\Autocomplete() );
		$controls_manager->register( new \Thim_EL_Kit\Elementor\Controls\Image_Select() );
		$controls_manager->register( new \Thim_EL_Kit\Elementor\Controls\Select2() );
	}

	public function register_widget_class( $base, $widget ) {
		$class = ucwords( str_replace( '-', ' ', $widget ) );
		$class = str_replace( ' ', '_', $class );
		$class = sprintf( '\Elementor\Thim_Ekit_Widget_%s', $class );

		if ( ! class_exists( $class ) ) {
			$file_url = $widget . '/' . $widget . '.php';

			$file       = apply_filters( 'thim_ekit/elementor/widget/file_path', THIM_EKIT_PLUGIN_PATH . 'inc/elementor/widgets/' . $base . '/' . $file_url, $widget );
			$file_theme = locate_template( 'thim-elementor-kit/' . $file_url );

			if ( file_exists( $file_theme ) ) {
				$file = $file_theme;
			}

			if ( file_exists( $file ) ) {
				require_once $file;
			}
		}

		return $class;
	}

	public function register_widgets( $widgets_manager ) {
		$widgets_all = $this->widgets();

		if ( ! empty( $widgets_all ) ) {
			foreach ( $widgets_all as $base => $widgets ) {
				if ( ! empty( $widgets ) ) {
					foreach ( $widgets as $widget ) {
						$class = $this->register_widget_class( $base, $widget );
						$class = apply_filters( 'thim_ekit/elementor/widget/register_widget_class', $class, $widget );
 						if ( class_exists( $class ) && ! Settings::instance()->disable_widgets_settings( $widget ) ) {
							$widgets_manager->register( new $class() );
						}
					}
				}
			}
		}
	}

	public static function get_cat_taxonomy( $taxomony = 'category', $cats = false, $id = true) {
		if ( ! $cats ) {
			$cats = array();
		}
		$terms = new \WP_Term_Query(
			array(
				'taxonomy'     => $taxomony,
				'pad_counts'   => 1,
				'hierarchical' => 1,
				'hide_empty'   => 1,
				'orderby'      => 'name',
				'menu_order'   => true,
			)
		);

		if ( is_wp_error( $terms ) ) {
		} else {
			if ( empty( $terms->terms ) ) {
			} else {
				foreach ( $terms->terms as $term ) {
					$prefix = '';
					if ( $term->parent > 0 ) {
						$prefix = '--';
					}
					if($id){
						$cats[$term->term_id] = $prefix . $term->name;
					}else{
						$cats[$term->slug] = $prefix . $term->name;
					}

				}
			}
		}

		return $cats;
	}

	public static function register_options_courses_meta_data() {
		$opt                  = array();
		$opt['duration']      = esc_html__( 'Duration', 'thim-elementor-kit' );
		$opt['level']         = esc_html__( 'Level', 'thim-elementor-kit' );
		$opt['count_lesson']  = esc_html__( 'Count Lesson', 'thim-elementor-kit' );
		$opt['count_quiz']    = esc_html__( 'Count Quiz', 'thim-elementor-kit' );
		$opt['count_student'] = esc_html__( 'Count Student', 'thim-elementor-kit' );
		$opt['instructor']    = esc_html__( 'Instructor', 'thim-elementor-kit' );
		$opt['category']      = esc_html__( 'Category', 'thim-elementor-kit' );
		$opt['tag']           = esc_html__( 'Tag', 'thim-elementor-kit' );
		$opt['price']         = esc_html__( 'Price', 'thim-elementor-kit' );

		return apply_filters( 'learn-thim-kits-lp-meta-data', $opt );
	}

	public function get_tab_options() {
		$tab_options = array(
			'overview'   => esc_html__( 'Overview', 'thim-elementor-kit' ),
			'curriculum' => esc_html__( 'Curriculum', 'thim-elementor-kit' ),
			'faqs'       => esc_html__( 'FAQs', 'thim-elementor-kit' ),
			'instructor' => esc_html__( 'Instructor', 'thim-elementor-kit' ),
		);

		if ( class_exists( '\LP_Addon_Announcements' ) ) {
			$tab_options['announcements'] = esc_html__( 'Announcements', 'thim-elementor-kit' );
		}

		if ( class_exists( '\LP_Addon_Course_Review' ) ) {
			$tab_options['reviews'] = esc_html__( 'Reviews', 'thim-elementor-kit' );
		}

		if ( class_exists( '\LP_Addon_Students_List' ) ) {
			$tab_options['students-list'] = esc_html__( 'Students List', 'thim-elementor-kit' );
		}

		return apply_filters( 'thim_ekits_learnpress_tab_options', $tab_options );
	}

	public function enqueue_learnpress_scripts() {
		if ( class_exists( 'LearnPress' ) && ! in_array( \LP_Page_Controller::page_current(), array( LP_PAGE_COURSES, LP_PAGE_SINGLE_COURSE_CURRICULUM ) ) ) {
			if ( ! wp_script_is( 'lp-global' ) ) {
				wp_enqueue_script( 'lp-global', LP_PLUGIN_URL . 'assets/src/js/global.js', array( 'jquery', 'underscore', 'utils' ) );
			}
			if ( ! wp_script_is( 'lp-utils' ) ) {
				wp_enqueue_script( 'lp-utils', LP_PLUGIN_URL . 'assets/js/dist/utils.js', array( 'jquery' ) );
			}
			if ( ! wp_script_is( 'lp-single-course' ) ) {
				wp_enqueue_script(
					'lp-single-course',
					LP_PLUGIN_URL . 'assets/js/dist/frontend/single-course.js',
					array(
						'jquery',
						'wp-element',
						'wp-compose',
						'wp-data',
						'wp-hooks',
						'wp-api-fetch',
						'lodash',
						'lp-global',
						'lp-utils',
					),
					false,
					true
				);
			}
		}
	}
}

Elementor::instance();
