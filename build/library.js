/******/ (function() { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/library.scss":
/*!**************************!*\
  !*** ./src/library.scss ***!
  \**************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "@wordpress/api-fetch":
/*!**********************************!*\
  !*** external ["wp","apiFetch"] ***!
  \**********************************/
/***/ (function(module) {

module.exports = window["wp"]["apiFetch"];

/***/ }),

/***/ "@wordpress/i18n":
/*!******************************!*\
  !*** external ["wp","i18n"] ***!
  \******************************/
/***/ (function(module) {

module.exports = window["wp"]["i18n"];

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	!function() {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = function(module) {
/******/ 			var getter = module && module.__esModule ?
/******/ 				function() { return module['default']; } :
/******/ 				function() { return module; };
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	!function() {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = function(exports, definition) {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	!function() {
/******/ 		__webpack_require__.o = function(obj, prop) { return Object.prototype.hasOwnProperty.call(obj, prop); }
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	!function() {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = function(exports) {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	}();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry need to be wrapped in an IIFE because it need to be isolated against other modules in the chunk.
!function() {
/*!************************!*\
  !*** ./src/library.js ***!
  \************************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _library_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./library.scss */ "./src/library.scss");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/api-fetch */ "@wordpress/api-fetch");
/* harmony import */ var _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_2__);



document.addEventListener('DOMContentLoaded', function () {
  if (elementorCommon) {
    const sectionTmp = document.querySelector('#tmpl-elementor-add-section');

    if (sectionTmp) {
      const actionForAddSection = sectionTmp.innerHTML;

      if (actionForAddSection) {
        sectionTmp.innerHTML = actionForAddSection.replace('<div class="elementor-add-section-drag-title', `<div class="elementor-add-section-area-button thim-ekits-library-btn" style="background: #fff; margin-left: 5px; position: relative; border: 1px solid #93003c;" title="Thim Elementor Kit"><img style="width: 12px" src="${ThimElementorLibrary.logo}" alt=""></div><div class="elementor-add-section-drag-title`);
      }
    }

    elementor.on('preview:loaded', function () {
      const editor = elementor.$previewContents[0].body;
      editor.addEventListener('click', async function (e) {
        const thimBtn = editor.querySelector('.thim-ekits-library-btn');

        if (thimBtn.contains(e.target)) {
          const elementorModal = await elementorCommon.dialogsManager.createWidget('lightbox', {
            className: 'thim-library-modal',
            closeButton: false,
            draggable: false,
            hide: {
              onOutsideClick: false,
              onEscKeyPress: false
            }
          });
          const widgetContent = elementorModal.getElements('widgetContent');
          const headerHTML = `
					<div class="elementor-templates-modal__header">
						<div class="elementor-templates-modal__header__logo-area">
							<div class="elementor-templates-modal__header__logo">
								<img class="thim-library-modal__header__logo" src="${ThimElementorLibrary.logo}" alt="Thim Library">
								<span class="elementor-templates-modal__header__logo__title">
									Thim Library
								</span>
							</div>
						</div>

						<div class="elementor-templates-modal__header__menu-area">
							<div id="elementor-template-library-header-menu">
								<div class="elementor-component-tab elementor-template-library-menu-item elementor-active" data-tab="pages">Pages</div>
								<div class="elementor-component-tab elementor-template-library-menu-item" data-tab="blocks">Blocks</div>
							</div>
						</div>
						<div class="elementor-templates-modal__header__items-area">
							<div class="elementor-templates-modal__header__close elementor-templates-modal__header__close--normal elementor-templates-modal__header__item">
								<i class="eicon-close" aria-hidden="true" title="Close"></i>
								<span class="elementor-screen-only">Close</span>
							</div>
						</div>
					</div>`;
          await widgetContent.find('.dialog-header').html(headerHTML);
          await widgetContent.find('.dialog-message').html(`<div class="thim-library-modal__content">
							<div class="thim-library-modal__content__templates">
								<div class="thim-library-modal__content__container"></div>
							</div>
						</div>
						<div class="dialog-loading dialog-lightbox-loading">
							<div id="elementor-template-library-loading">
								<div class="elementor-loader-wrapper">
									<div class="elementor-loader">
										<div class="elementor-loader-boxes">
											<div class="elementor-loader-box"></div>
											<div class="elementor-loader-box"></div>
											<div class="elementor-loader-box"></div>
											<div class="elementor-loader-box"></div>
										</div>
									</div>
									<div class="elementor-loading-title">Loading</div>
								</div>
							</div>
						</div>`);
          await elementorModal.show();
          const eleLoading = widgetContent.find('.dialog-lightbox-loading');
          const getTemplates = await _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_2___default()({
            path: 'thim-ekit/get-templates'
          });
          await eleLoading.hide();

          const CloseBtn = () => {
            // Click close button popup
            widgetContent.find('.elementor-templates-modal__header__close').on('click', function () {
              elementorModal.hide();
            });
          }; // Click Tab button


          const MenuTabs = () => {
            widgetContent.find('.elementor-template-library-menu-item').on('click', function () {
              widgetContent.find('.elementor-template-library-menu-item').removeClass('elementor-active');
              jQuery(this).addClass('elementor-active');
              renderTab(jQuery(this).data('tab'));
            });
          };

          const Filter = () => {
            widgetContent.find('.thim-library-modal__content__filter__item').on('click', function () {
              const tab = jQuery(this).data('tab');
              const filter = jQuery(this).data('filter');
              widgetContent.find('.thim-library-modal__content__filter__item').removeClass('thim-library-modal__content__filter__item--active');
              widgetContent.find(`.thim-library-modal__content__filter__item[data-tab="${filter}"]`).addClass('thim-library-modal__content__filter__item--active');
              renderTab(tab, filter);
            });
          };

          let modalContentTemplates = '';

          const renderTab = function (tab) {
            let filter = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 'all';
            let html = '';
            const datas = [];
            let dataContent = {};
            widgetContent.find('.thim-library-modal__content__filter').remove();

            if (tab === 'pages') {
              dataContent = {
                free: getTemplates?.free?.page,
                pro: getTemplates?.theme?.page
              };
              widgetContent.find('.thim-library-modal__content__templates').prepend(`<div class="thim-library-modal__content__filter">
									<div class="thim-library-modal__content__filter__item ${filter === 'all' ? 'thim-library-modal__content__filter__item--active' : ''}" data-tab="${tab}" data-filter="all">ALL</div>
									<div class="thim-library-modal__content__filter__item ${filter === 'free' ? 'thim-library-modal__content__filter__item--active' : ''}" data-tab="${tab}" data-filter="free">FREE</div>
									<div class="thim-library-modal__content__filter__item ${filter === 'pro' ? 'thim-library-modal__content__filter__item--active' : ''}" data-tab="${tab}" data-filter="pro">PRO</div>
								</div>`);
            } else if (tab === 'blocks') {
              dataContent = {
                free: getTemplates?.free?.sections,
                pro: getTemplates?.theme?.sections
              };
            }

            let freeTemp = [];
            let proTemp = [];

            if (dataContent?.free) {
              Object.entries(dataContent.free).forEach(_ref => {
                let [key, value] = _ref;
                freeTemp = [...freeTemp, { ...value,
                  id: key,
                  src: `https://raw.githubusercontent.com/ThimPressWP/demo-data/master/${ThimElementorLibrary.theme}/thim-kit/${tab === 'pages' ? 'page' : 'templates'}/${key}.jpg`
                }];
              });
            }

            if (dataContent?.pro) {
              Object.entries(dataContent.pro).forEach(_ref2 => {
                let [key, value] = _ref2;
                proTemp = [...proTemp, { ...value,
                  id: key,
                  isPro: true,
                  src: `https://raw.githubusercontent.com/ThimPressWP/demo-data/master/${ThimElementorLibrary.theme}/thim-kit/${tab === 'pages' ? 'page' : 'templates'}/${key}.jpg`
                }];
              });
            }

            let renderTemp = '';

            if (filter === 'pro') {
              renderTemp = proTemp;
            } else if (filter === 'free') {
              renderTemp = freeTemp;
            } else {
              renderTemp = [...freeTemp, ...proTemp];
            }

            renderTemp.length > 0 && renderTemp.forEach(page => {
              html += `
								<div class="thim-library-modal__content__item">
									<div class="thim-library-modal__content__body">
										${page?.isPro ? '<div class="thim-library-modal__content__pro">PRO</div>' : ''}
										<div class="thim-library-modal__content__body__bg" style="background-image: url(${page?.src || `https://raw.githubusercontent.com/ThimPressWP/demo-data/master/thim-kit-free/${tab === 'pages' ? 'page' : 'templates'}/${page.id}.jpg`});"></div>
										<div class="thim-library-modal__content__preview" data-template-type="${tab}" data-id="${page.id}" data-url="${page?.url || ''}" data-thumbnail="${page?.thumbnail || ''}">
											<i class="eicon-zoom-in-bold" aria-hidden="true"></i>
										</div>
									</div>
									<div class="thim-library-modal__content__footer">
										<a class="thim-library-modal__content__insert" data-pro="${page?.isPro ? 1 : 0}" data-template-type="${tab}" data-id="${page.id}">
											<i class="eicon-file-download"></i>
											INSERT
										</a>
										<div class="thim-library-modal__content__name">${page?.title || ''}</div>
									</div>
								</div>
							`;
            });
            widgetContent.find('.thim-library-modal__content__container').html(html);

            const insertTemplate = () => {
              widgetContent.find('.thim-library-modal__content__insert').on('click', function (e) {
                e.preventDefault();
                const templateType = jQuery(this).data('template-type');
                const id = jQuery(this).data('id');
                const isPro = jQuery(this).data('pro');
                const templateModel = new Backbone.Model({
                  getTitle() {
                    return data.title;
                  }

                });
                let index = 0;
                const addSection = jQuery(editor).find('.thim-ekits-library-btn').closest('.elementor-add-section');

                if (addSection.hasClass('elementor-add-section-inline')) {
                  index = addSection.prevAll().length;
                } else {
                  index = addSection.prev().children().length;
                }

                eleLoading.show();
                _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_2___default()({
                  path: 'thim-ekit/import',
                  method: 'POST',
                  data: {
                    type: templateType,
                    id,
                    postID: parseInt(ThimElementorLibrary?.postID) || 0,
                    theme: isPro ? ThimElementorLibrary.theme : ''
                  }
                }).then(function (data) {
                  if (data?.success) {
                    const importData = () => {
                      elementor.channels.data.trigger('template:before:insert', templateModel);
                      elementor.getPreviewView().addChildModel(data.data, {
                        at: index
                      } || {});
                      elementor.channels.data.trigger('template:after:insert', {});

                      if (undefined != $e && 'undefined' != typeof $e.internal) {
                        $e.internal('document/save/set-is-modified', {
                          status: true
                        });
                      } else {
                        elementor.saver.setFlagEditorChange(true);
                      }
                    };

                    if (templateType === 'pages') {
                      const confirm = elementorCommon.dialogsManager.createWidget('confirm', {
                        id: 'elementor-clear-page-dialog',
                        headerMessage: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Delete All Content', 'thim-elementor-kit'),
                        message: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Attention: We are going to DELETE ALL CONTENT from this page. Are you sure you want to do that?', 'thim-elementor-kit'),
                        position: {
                          my: 'center center',
                          at: 'center center'
                        },
                        strings: {
                          confirm: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Delete', 'thim-elementor-kit'),
                          cancel: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Cancel', 'thim-elementor-kit')
                        },
                        onConfirm: () => {
                          $e.run('document/elements/empty', {
                            force: true
                          });
                          importData();
                          eleLoading.hide();
                          elementorModal.hide();
                        },
                        onCancel: () => {
                          importData();
                          eleLoading.hide();
                          elementorModal.hide();
                        }
                      });
                      confirm.show();
                    } else {
                      importData();
                      eleLoading.hide();
                      elementorModal.hide();
                    }
                  } else {
                    elementorCommon.dialogsManager.createWidget('confirm', {
                      id: 'elementor-clear-page-dialog',
                      headerMessage: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Import Thim Library', 'thim-elementor-kit'),
                      message: data?.message || (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Something went wrong. Please try again.', 'thim-elementor-kit'),
                      position: {
                        my: 'center center',
                        at: 'center center'
                      },
                      strings: {
                        confirm: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('OK', 'thim-elementor-kit'),
                        cancel: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Cancel', 'thim-elementor-kit')
                      },
                      onConfirm: () => {
                        eleLoading.hide();
                      },
                      onCancel: () => {
                        eleLoading.hide();
                      }
                    }).show();
                  }
                });
              });
            };

            insertTemplate();

            const BacktoLibrary = () => {
              widgetContent.find('.thim-library-modal__back_library').on('click', function () {
                widgetContent.find('.dialog-header').html(headerHTML);
                widgetContent.find('.thim-library-modal__content').html(modalContentTemplates);
                widgetContent.find('.dialog-message').removeClass('thim-library-modal__is_iframe');
                widgetContent.find('.elementor-template-library-menu-item').removeClass('elementor-active');
                widgetContent.find(`.elementor-template-library-menu-item[data-tab="${tab}"]`).addClass('elementor-active');
                insertTemplate();
                CloseBtn();
                MenuTabs();
                Preview();
                Filter();
              });
            };

            const Preview = () => {
              widgetContent.find('.thim-library-modal__content__preview').on('click', function () {
                const url = jQuery(this).attr('data-url');
                const thumbnail = jQuery(this).attr('data-thumbnail');
                const tab = jQuery(this).data('template-type');
                const id = jQuery(this).data('id');
                modalContentTemplates = widgetContent.find('.thim-library-modal__content').html();

                if (url || thumbnail) {
                  widgetContent.find('.dialog-message').addClass('thim-library-modal__is_iframe');
                  widgetContent.find('.elementor-templates-modal__header__logo-area').html(`<a class="thim-library-modal__back_library"><i class="eicon-chevron-left"></i>Back to Library</a>`);
                  widgetContent.find('#elementor-template-library-header-menu').html('');
                  widgetContent.find('.elementor-templates-modal__header__items-area').append(`<a class="thim-library-modal__content__insert" data-template-type="${tab}" data-id="${id}" style="display: block; margin-right: 10px; font-size: 12px;"><i class="eicon-file-download"></i>INSERT</a>`);
                }

                if (url) {
                  widgetContent.find('.thim-library-modal__content').html(`<iframe src="${url}"></iframe>`);
                } else if (thumbnail) {
                  widgetContent.find('.thim-library-modal__content').html(`<img src="${thumbnail}">`);
                }

                insertTemplate();
                BacktoLibrary();
                CloseBtn();
                MenuTabs();
              });
            };

            Preview();
            Filter();
          };

          renderTab('pages');
          CloseBtn();
          MenuTabs();
          Filter();
        }
      });
    });
  }
});
}();
/******/ })()
;
//# sourceMappingURL=library.js.map