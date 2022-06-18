/******/ (function() { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/@woocommerce/components/build-module/select-control/control.js":
/*!*************************************************************************************!*\
  !*** ./node_modules/@woocommerce/components/build-module/select-control/control.js ***!
  \*************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_keycodes__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/keycodes */ "@wordpress/keycodes");
/* harmony import */ var _wordpress_keycodes__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_keycodes__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_icons__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @wordpress/icons */ "./node_modules/@woocommerce/components/node_modules/@wordpress/icons/build-module/icon/index.js");
/* harmony import */ var _wordpress_icons__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @wordpress/icons */ "./node_modules/@woocommerce/components/node_modules/@wordpress/icons/build-module/library/search.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _tags__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./tags */ "./node_modules/@woocommerce/components/build-module/select-control/tags.js");
/**
 * External dependencies
 */






/**
 * Internal dependencies
 */

/**
 * A search control to allow user input to filter the options.
 */
class Control extends _wordpress_element__WEBPACK_IMPORTED_MODULE_2__.Component {
    constructor(props) {
        super(props);
        this.state = {
            isActive: false,
        };
        this.input = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.createRef)();
        this.updateSearch = this.updateSearch.bind(this);
        this.onFocus = this.onFocus.bind(this);
        this.onBlur = this.onBlur.bind(this);
        this.onKeyDown = this.onKeyDown.bind(this);
    }
    updateSearch(onSearch) {
        return (event) => {
            onSearch(event.target.value);
        };
    }
    onFocus(onSearch) {
        const { isSearchable, setExpanded, showAllOnFocus, updateSearchOptions, } = this.props;
        return (event) => {
            this.setState({ isActive: true });
            if (isSearchable && showAllOnFocus) {
                event.target.select();
                updateSearchOptions('');
            }
            else if (isSearchable) {
                onSearch(event.target.value);
            }
            else {
                setExpanded(true);
            }
        };
    }
    onBlur() {
        const { onBlur } = this.props;
        if (typeof onBlur === 'function') {
            onBlur();
        }
        this.setState({ isActive: false });
    }
    onKeyDown(event) {
        const { decrementSelectedIndex, incrementSelectedIndex, selected, onChange, query, setExpanded, } = this.props;
        if (_wordpress_keycodes__WEBPACK_IMPORTED_MODULE_1__.BACKSPACE === event.keyCode && !query && selected.length) {
            onChange([...selected.slice(0, -1)]);
        }
        if (_wordpress_keycodes__WEBPACK_IMPORTED_MODULE_1__.DOWN === event.keyCode) {
            incrementSelectedIndex();
            setExpanded(true);
            event.preventDefault();
            event.stopPropagation();
        }
        if (_wordpress_keycodes__WEBPACK_IMPORTED_MODULE_1__.UP === event.keyCode) {
            decrementSelectedIndex();
            setExpanded(true);
            event.preventDefault();
            event.stopPropagation();
        }
    }
    renderButton() {
        const { multiple, selected } = this.props;
        if (multiple || !selected.length) {
            return null;
        }
        return ((0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.createElement)("div", { className: "woocommerce-select-control__control-value" }, selected[0].label));
    }
    renderInput() {
        const { activeId, disabled, hasTags, inlineTags, instanceId, isExpanded, isSearchable, listboxId, onSearch, placeholder, searchInputType, autoComplete, } = this.props;
        const { isActive } = this.state;
        return ((0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.createElement)("input", { autoComplete: autoComplete || 'off', className: "woocommerce-select-control__control-input", id: `woocommerce-select-control-${instanceId}__control-input`, ref: this.input, type: isSearchable ? searchInputType : 'button', value: this.getInputValue(), placeholder: isActive ? placeholder : '', onChange: this.updateSearch(onSearch), onFocus: this.onFocus(onSearch), onBlur: this.onBlur, onKeyDown: this.onKeyDown, role: "combobox", "aria-autocomplete": "list", "aria-expanded": isExpanded, "aria-haspopup": "true", "aria-owns": listboxId, "aria-controls": listboxId, "aria-activedescendant": activeId, "aria-describedby": hasTags && inlineTags
                ? `search-inline-input-${instanceId}`
                : null, disabled: disabled }));
    }
    getInputValue() {
        const { inlineTags, isFocused, isSearchable, multiple, query, selected, } = this.props;
        const selectedValue = selected.length ? selected[0].label : '';
        // Show the selected value for simple select dropdowns.
        if (!multiple && !isFocused && !inlineTags) {
            return selectedValue;
        }
        // Show the search query when focused on searchable controls.
        if (isSearchable && isFocused && query) {
            return query;
        }
        return '';
    }
    render() {
        const { className, disabled, hasTags, help, inlineTags, instanceId, isSearchable, label, query, } = this.props;
        const { isActive } = this.state;
        return (
        // Disable reason: The div below visually simulates an input field. Its
        // child input is the actual input and responds accordingly to all keyboard
        // events, but click events need to be passed onto the child input. There
        // is no appropriate aria role for describing this situation, which is only
        // for the benefit of sighted users.
        /* eslint-disable jsx-a11y/no-static-element-interactions, jsx-a11y/click-events-have-key-events */
        (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.createElement)("div", { className: classnames__WEBPACK_IMPORTED_MODULE_3___default()('components-base-control', 'woocommerce-select-control__control', className, {
                empty: !query || query.length === 0,
                'is-active': isActive,
                'has-tags': inlineTags && hasTags,
                'with-value': this.getInputValue().length,
                'has-error': !!help,
                'is-disabled': disabled,
            }), onClick: () => {
                this.input.current.focus();
            } },
            isSearchable && ((0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.createElement)(_wordpress_icons__WEBPACK_IMPORTED_MODULE_5__["default"], { className: "woocommerce-select-control__control-icon", icon: _wordpress_icons__WEBPACK_IMPORTED_MODULE_6__["default"] })),
            inlineTags && (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.createElement)(_tags__WEBPACK_IMPORTED_MODULE_7__["default"], Object.assign({}, this.props)),
            (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.createElement)("div", { className: "components-base-control__field" },
                !!label && ((0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.createElement)("label", { htmlFor: `woocommerce-select-control-${instanceId}__control-input`, className: "components-base-control__label" }, label)),
                this.renderInput(),
                inlineTags && ((0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.createElement)("span", { id: `search-inline-input-${instanceId}`, className: "screen-reader-text" }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Move backward for selected items', 'woocommerce-admin'))),
                !!help && ((0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.createElement)("p", { id: `woocommerce-select-control-${instanceId}__help`, className: "components-base-control__help" }, help))))
        /* eslint-enable jsx-a11y/no-static-element-interactions, jsx-a11y/click-events-have-key-events */
        );
    }
}
Control.propTypes = {
    /**
     * Bool to determine if tags should be rendered.
     */
    hasTags: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool),
    /**
     * Help text to be appended beneath the input.
     */
    help: prop_types__WEBPACK_IMPORTED_MODULE_4___default().oneOfType([(prop_types__WEBPACK_IMPORTED_MODULE_4___default().string), (prop_types__WEBPACK_IMPORTED_MODULE_4___default().node)]),
    /**
     * Render tags inside input, otherwise render below input.
     */
    inlineTags: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool),
    /**
     * Allow the select options to be filtered by search input.
     */
    isSearchable: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool),
    /**
     * ID of the main SelectControl instance.
     */
    instanceId: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().number),
    /**
     * A label to use for the main input.
     */
    label: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string),
    /**
     * ID used for a11y in the listbox.
     */
    listboxId: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string),
    /**
     * Function called when the input is blurred.
     */
    onBlur: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func),
    /**
     * Function called when selected results change, passed result list.
     */
    onChange: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func),
    /**
     * Function called when input field is changed or focused.
     */
    onSearch: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func),
    /**
     * A placeholder for the search input.
     */
    placeholder: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string),
    /**
     * Search query entered by user.
     */
    query: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string),
    /**
     * An array of objects describing selected values. If the label of the selected
     * value is omitted, the Tag of that value will not be rendered inside the
     * search box.
     */
    selected: prop_types__WEBPACK_IMPORTED_MODULE_4___default().arrayOf(prop_types__WEBPACK_IMPORTED_MODULE_4___default().shape({
        key: prop_types__WEBPACK_IMPORTED_MODULE_4___default().oneOfType([(prop_types__WEBPACK_IMPORTED_MODULE_4___default().number), (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string)])
            .isRequired,
        label: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string),
    })),
    /**
     * Show all options on focusing, even if a query exists.
     */
    showAllOnFocus: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool),
    /**
     * Control input autocomplete field, defaults: off.
     */
    autoComplete: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string),
};
/* harmony default export */ __webpack_exports__["default"] = (Control);


/***/ }),

/***/ "./node_modules/@woocommerce/components/build-module/select-control/index.js":
/*!***********************************************************************************!*\
  !*** ./node_modules/@woocommerce/components/build-module/select-control/index.js ***!
  \***********************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SelectControl": function() { return /* binding */ SelectControl; }
/* harmony export */ });
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _wordpress_compose__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @wordpress/compose */ "@wordpress/compose");
/* harmony import */ var _wordpress_compose__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_wordpress_compose__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var _list__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./list */ "./node_modules/@woocommerce/components/build-module/select-control/list.js");
/* harmony import */ var _tags__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./tags */ "./node_modules/@woocommerce/components/build-module/select-control/tags.js");
/* harmony import */ var _control__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./control */ "./node_modules/@woocommerce/components/build-module/select-control/control.js");
/**
 * External dependencies
 */







/**
 * Internal dependencies
 */



const initialState = { isExpanded: false, isFocused: false, query: '' };
/**
 * A search box which filters options while typing,
 * allowing a user to select from an option from a filtered list.
 */
class SelectControl extends _wordpress_element__WEBPACK_IMPORTED_MODULE_2__.Component {
    constructor(props) {
        super(props);
        const { selected, options, excludeSelectedOptions } = props;
        this.state = {
            ...initialState,
            searchOptions: [],
            selectedIndex: selected && (options === null || options === void 0 ? void 0 : options.length) && !excludeSelectedOptions
                ? options.findIndex((option) => option.key === selected)
                : null,
        };
        this.bindNode = this.bindNode.bind(this);
        this.decrementSelectedIndex = this.decrementSelectedIndex.bind(this);
        this.incrementSelectedIndex = this.incrementSelectedIndex.bind(this);
        this.onAutofillChange = this.onAutofillChange.bind(this);
        this.updateSearchOptions = (0,lodash__WEBPACK_IMPORTED_MODULE_3__.debounce)(this.updateSearchOptions.bind(this), props.searchDebounceTime);
        this.search = this.search.bind(this);
        this.selectOption = this.selectOption.bind(this);
        this.setExpanded = this.setExpanded.bind(this);
        this.setNewValue = this.setNewValue.bind(this);
    }
    bindNode(node) {
        this.node = node;
    }
    reset(selected = this.getSelected()) {
        const { multiple, excludeSelectedOptions } = this.props;
        const newState = { ...initialState };
        // Reset selectedIndex if single selection.
        if (!multiple && selected.length && selected[0].key) {
            newState.selectedIndex = !excludeSelectedOptions
                ? this.props.options.findIndex((i) => i.key === selected[0].key)
                : null;
        }
        this.setState(newState);
    }
    handleFocusOutside() {
        this.reset();
    }
    hasMultiple() {
        const { multiple, selected } = this.props;
        if (!multiple) {
            return false;
        }
        if (Array.isArray(selected)) {
            return selected.some((item) => Boolean(item.label));
        }
        return Boolean(selected);
    }
    getSelected() {
        const { multiple, options, selected } = this.props;
        // Return the passed value if an array is provided.
        if (multiple || Array.isArray(selected)) {
            return selected;
        }
        const selectedOption = options.find((option) => option.key === selected);
        return selectedOption ? [selectedOption] : [];
    }
    selectOption(option) {
        const { multiple, selected } = this.props;
        const newSelected = multiple ? [...selected, option] : [option];
        this.reset(newSelected);
        const oldSelected = Array.isArray(selected)
            ? selected
            : [{ key: selected }];
        const isSelected = oldSelected.findIndex((val) => val.key === option.key);
        if (isSelected === -1) {
            this.setNewValue(newSelected);
        }
        // After selecting option, the list will reset and we'd need to correct selectedIndex.
        const newSelectedIndex = this.props.excludeSelectedOptions
            ? // Since we're excluding the selected option, invalidate selection
                // so re-focusing wont immediately set it to the neigbouring option.
                null
            : this.getOptions().findIndex((i) => i.key === option.key);
        this.setState({
            selectedIndex: newSelectedIndex,
        });
    }
    setNewValue(newValue) {
        const { onChange, selected, multiple } = this.props;
        const { query } = this.state;
        // Trigger a change if the selected value is different and pass back
        // an array or string depending on the original value.
        if (multiple || Array.isArray(selected)) {
            onChange(newValue, query);
        }
        else {
            onChange(newValue.length > 0 ? newValue[0].key : '', query);
        }
    }
    decrementSelectedIndex() {
        const { selectedIndex } = this.state;
        const options = this.getOptions();
        const nextSelectedIndex = selectedIndex !== null
            ? (selectedIndex === 0 ? options.length : selectedIndex) - 1
            : options.length - 1;
        this.setState({ selectedIndex: nextSelectedIndex });
    }
    incrementSelectedIndex() {
        const { selectedIndex } = this.state;
        const options = this.getOptions();
        const nextSelectedIndex = selectedIndex !== null ? (selectedIndex + 1) % options.length : 0;
        this.setState({ selectedIndex: nextSelectedIndex });
    }
    announce(searchOptions) {
        const { debouncedSpeak } = this.props;
        if (!debouncedSpeak) {
            return;
        }
        if (!!searchOptions.length) {
            debouncedSpeak((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.sprintf)((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__._n)('%d result found, use up and down arrow keys to navigate.', '%d results found, use up and down arrow keys to navigate.', searchOptions.length, 'woocommerce-admin'), searchOptions.length), 'assertive');
        }
        else {
            debouncedSpeak((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('No results.', 'woocommerce-admin'), 'assertive');
        }
    }
    getOptions() {
        const { isSearchable, options, excludeSelectedOptions } = this.props;
        const { searchOptions } = this.state;
        const selectedKeys = this.getSelected().map((option) => option.key);
        const shownOptions = isSearchable ? searchOptions : options;
        if (excludeSelectedOptions) {
            return shownOptions.filter((option) => !selectedKeys.includes(option.key));
        }
        return shownOptions;
    }
    getOptionsByQuery(options, query) {
        const { getSearchExpression, maxResults, onFilter } = this.props;
        const filtered = [];
        // Create a regular expression to filter the options.
        const expression = getSearchExpression((0,lodash__WEBPACK_IMPORTED_MODULE_3__.escapeRegExp)(query ? query.trim() : ''));
        const search = expression ? new RegExp(expression, 'i') : /^$/;
        for (let i = 0; i < options.length; i++) {
            const option = options[i];
            // Merge label into keywords
            let { keywords = [] } = option;
            if (typeof option.label === 'string') {
                keywords = [...keywords, option.label];
            }
            const isMatch = keywords.some((keyword) => search.test(keyword));
            if (!isMatch) {
                continue;
            }
            filtered.push(option);
            // Abort early if max reached
            if (maxResults && filtered.length === maxResults) {
                break;
            }
        }
        return onFilter(filtered, query);
    }
    setExpanded(value) {
        this.setState({ isExpanded: value });
    }
    search(query) {
        const cacheSearchOptions = this.cacheSearchOptions || [];
        const searchOptions = query !== null && !query.length && !this.props.hideBeforeSearch
            ? cacheSearchOptions
            : this.getOptionsByQuery(cacheSearchOptions, query);
        this.setState({
            query,
            isFocused: true,
            searchOptions,
            selectedIndex: (query === null || query === void 0 ? void 0 : query.length) > 0 ? null : this.state.selectedIndex, // Only reset selectedIndex if we're actually searching.
        }, () => {
            this.setState({
                isExpanded: Boolean(this.getOptions().length),
            });
        });
        this.updateSearchOptions(query);
    }
    updateSearchOptions(query) {
        const { hideBeforeSearch, options, onSearch } = this.props;
        const promise = (this.activePromise = Promise.resolve(onSearch(options, query)).then((promiseOptions) => {
            if (promise !== this.activePromise) {
                // Another promise has become active since this one was asked to resolve, so do nothing,
                // or else we might end triggering a race condition updating the state.
                return;
            }
            this.cacheSearchOptions = promiseOptions;
            // Get all options if `hideBeforeSearch` is enabled and query is not null.
            const searchOptions = query !== null && !query.length && !hideBeforeSearch
                ? promiseOptions
                : this.getOptionsByQuery(promiseOptions, query);
            this.setState({
                searchOptions,
                selectedIndex: (query === null || query === void 0 ? void 0 : query.length) > 0 ? null : this.state.selectedIndex, // Only reset selectedIndex if we're actually searching.
            }, () => {
                this.setState({
                    isExpanded: Boolean(this.getOptions().length),
                });
                this.announce(searchOptions);
            });
        }));
    }
    onAutofillChange(event) {
        const { options } = this.props;
        const searchOptions = this.getOptionsByQuery(options, event.target.value);
        if (searchOptions.length === 1) {
            this.selectOption(searchOptions[0]);
        }
    }
    render() {
        const { autofill, children, className, disabled, controlClassName, inlineTags, instanceId, isSearchable, options, } = this.props;
        const { isExpanded, isFocused, selectedIndex } = this.state;
        const hasMultiple = this.hasMultiple();
        const { key: selectedKey = '' } = options[selectedIndex] || {};
        const listboxId = isExpanded
            ? `woocommerce-select-control__listbox-${instanceId}`
            : null;
        const activeId = isExpanded
            ? `woocommerce-select-control__option-${instanceId}-${selectedKey}`
            : null;
        return ((0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.createElement)("div", { className: classnames__WEBPACK_IMPORTED_MODULE_1___default()('woocommerce-select-control', className, {
                'has-inline-tags': hasMultiple && inlineTags,
                'is-focused': isFocused,
                'is-searchable': isSearchable,
            }), ref: this.bindNode },
            autofill && ((0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.createElement)("input", { onChange: this.onAutofillChange, name: autofill, type: "text", className: "woocommerce-select-control__autofill-input", tabIndex: "-1" })),
            children,
            (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.createElement)(_control__WEBPACK_IMPORTED_MODULE_7__["default"], Object.assign({}, this.props, this.state, { activeId: activeId, className: controlClassName, disabled: disabled, hasTags: hasMultiple, isExpanded: isExpanded, listboxId: listboxId, onSearch: this.search, selected: this.getSelected(), onChange: this.setNewValue, setExpanded: this.setExpanded, updateSearchOptions: this.updateSearchOptions, decrementSelectedIndex: this.decrementSelectedIndex, incrementSelectedIndex: this.incrementSelectedIndex })),
            !inlineTags && hasMultiple && ((0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.createElement)(_tags__WEBPACK_IMPORTED_MODULE_8__["default"], Object.assign({}, this.props, { selected: this.getSelected() }))),
            isExpanded && ((0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.createElement)(_list__WEBPACK_IMPORTED_MODULE_9__["default"], Object.assign({}, this.props, this.state, { activeId: activeId, listboxId: listboxId, node: this.node, onSelect: this.selectOption, onSearch: this.search, options: this.getOptions(), decrementSelectedIndex: this.decrementSelectedIndex, incrementSelectedIndex: this.incrementSelectedIndex, setExpanded: this.setExpanded })))));
    }
}
SelectControl.propTypes = {
    /**
     * Name to use for the autofill field, not used if no string is passed.
     */
    autofill: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string),
    /**
     * A renderable component (or string) which will be displayed before the `Control` of this component.
     */
    children: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().node),
    /**
     * Class name applied to parent div.
     */
    className: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string),
    /**
     * Class name applied to control wrapper.
     */
    controlClassName: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string),
    /**
     * Allow the select options to be disabled.
     */
    disabled: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool),
    /**
     * Exclude already selected options from the options list.
     */
    excludeSelectedOptions: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool),
    /**
     * Add or remove items to the list of options after filtering,
     * passed the array of filtered options and should return an array of options.
     */
    onFilter: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func),
    /**
     * Function to add regex expression to the filter the results, passed the search query.
     */
    getSearchExpression: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func),
    /**
     * Help text to be appended beneath the input.
     */
    help: prop_types__WEBPACK_IMPORTED_MODULE_4___default().oneOfType([(prop_types__WEBPACK_IMPORTED_MODULE_4___default().string), (prop_types__WEBPACK_IMPORTED_MODULE_4___default().node)]),
    /**
     * Render tags inside input, otherwise render below input.
     */
    inlineTags: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool),
    /**
     * Allow the select options to be filtered by search input.
     */
    isSearchable: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool),
    /**
     * A label to use for the main input.
     */
    label: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string),
    /**
     * Function called when selected results change, passed result list.
     */
    onChange: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func),
    /**
     * Function run after search query is updated, passed previousOptions and query,
     * should return a promise with an array of updated options.
     */
    onSearch: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func),
    /**
     * An array of objects for the options list.  The option along with its key, label and
     * value will be returned in the onChange event.
     */
    options: prop_types__WEBPACK_IMPORTED_MODULE_4___default().arrayOf(prop_types__WEBPACK_IMPORTED_MODULE_4___default().shape({
        isDisabled: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool),
        key: prop_types__WEBPACK_IMPORTED_MODULE_4___default().oneOfType([(prop_types__WEBPACK_IMPORTED_MODULE_4___default().number), (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string)])
            .isRequired,
        keywords: prop_types__WEBPACK_IMPORTED_MODULE_4___default().arrayOf(prop_types__WEBPACK_IMPORTED_MODULE_4___default().oneOfType([(prop_types__WEBPACK_IMPORTED_MODULE_4___default().string), (prop_types__WEBPACK_IMPORTED_MODULE_4___default().number)])),
        label: prop_types__WEBPACK_IMPORTED_MODULE_4___default().oneOfType([
            (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string),
            (prop_types__WEBPACK_IMPORTED_MODULE_4___default().object),
        ]),
        value: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().any),
    })).isRequired,
    /**
     * A placeholder for the search input.
     */
    placeholder: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string),
    /**
     * Time in milliseconds to debounce the search function after typing.
     */
    searchDebounceTime: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().number),
    /**
     * An array of objects describing selected values or optionally a string for a single value.
     * If the label of the selected value is omitted, the Tag of that value will not
     * be rendered inside the search box.
     */
    selected: prop_types__WEBPACK_IMPORTED_MODULE_4___default().oneOfType([
        (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string),
        prop_types__WEBPACK_IMPORTED_MODULE_4___default().arrayOf(prop_types__WEBPACK_IMPORTED_MODULE_4___default().shape({
            key: prop_types__WEBPACK_IMPORTED_MODULE_4___default().oneOfType([
                (prop_types__WEBPACK_IMPORTED_MODULE_4___default().number),
                (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string),
            ]).isRequired,
            label: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string),
        })),
    ]),
    /**
     * A limit for the number of results shown in the options menu.  Set to 0 for no limit.
     */
    maxResults: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().number),
    /**
     * Allow multiple option selections.
     */
    multiple: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool),
    /**
     * Render a 'Clear' button next to the input box to remove its contents.
     */
    showClearButton: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool),
    /**
     * The input type for the search box control.
     */
    searchInputType: prop_types__WEBPACK_IMPORTED_MODULE_4___default().oneOf([
        'text',
        'search',
        'number',
        'email',
        'tel',
        'url',
    ]),
    /**
     * Only show list options after typing a search query.
     */
    hideBeforeSearch: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool),
    /**
     * Show all options on focusing, even if a query exists.
     */
    showAllOnFocus: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool),
    /**
     * Render results list positioned statically instead of absolutely.
     */
    staticList: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool),
    /**
     * autocomplete prop for the Control input field.
     */
    autoComplete: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string),
};
SelectControl.defaultProps = {
    autofill: null,
    excludeSelectedOptions: true,
    getSearchExpression: lodash__WEBPACK_IMPORTED_MODULE_3__.identity,
    inlineTags: false,
    isSearchable: false,
    onChange: lodash__WEBPACK_IMPORTED_MODULE_3__.noop,
    onFilter: lodash__WEBPACK_IMPORTED_MODULE_3__.identity,
    onSearch: (options) => Promise.resolve(options),
    maxResults: 0,
    multiple: false,
    searchDebounceTime: 0,
    searchInputType: 'search',
    selected: [],
    showAllOnFocus: false,
    showClearButton: false,
    hideBeforeSearch: false,
    staticList: false,
    autoComplete: 'off',
};
/* harmony default export */ __webpack_exports__["default"] = ((0,_wordpress_compose__WEBPACK_IMPORTED_MODULE_6__.compose)([
    _wordpress_components__WEBPACK_IMPORTED_MODULE_5__.withSpokenMessages,
    _wordpress_compose__WEBPACK_IMPORTED_MODULE_6__.withInstanceId,
    _wordpress_components__WEBPACK_IMPORTED_MODULE_5__.withFocusOutside, // this MUST be the innermost HOC as it calls handleFocusOutside
])(SelectControl));


/***/ }),

/***/ "./node_modules/@woocommerce/components/build-module/select-control/list.js":
/*!**********************************************************************************!*\
  !*** ./node_modules/@woocommerce/components/build-module/select-control/list.js ***!
  \**********************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _wordpress_keycodes__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @wordpress/keycodes */ "@wordpress/keycodes");
/* harmony import */ var _wordpress_keycodes__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_wordpress_keycodes__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_5__);
/**
 * External dependencies
 */






/**
 * A list box that displays filtered options after search.
 */
class List extends _wordpress_element__WEBPACK_IMPORTED_MODULE_2__.Component {
    constructor() {
        super(...arguments);
        this.handleKeyDown = this.handleKeyDown.bind(this);
        this.select = this.select.bind(this);
        this.optionRefs = {};
        this.listbox = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.createRef)();
    }
    componentDidUpdate(prevProps) {
        const { options, selectedIndex } = this.props;
        // Remove old option refs to avoid memory leaks.
        if (!(0,lodash__WEBPACK_IMPORTED_MODULE_3__.isEqual)(options, prevProps.options)) {
            this.optionRefs = {};
        }
        if (selectedIndex !== prevProps.selectedIndex) {
            this.scrollToOption(selectedIndex);
        }
    }
    getOptionRef(index) {
        if (!this.optionRefs.hasOwnProperty(index)) {
            this.optionRefs[index] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.createRef)();
        }
        return this.optionRefs[index];
    }
    select(option) {
        const { onSelect } = this.props;
        if (option.isDisabled) {
            return;
        }
        onSelect(option);
    }
    scrollToOption(index) {
        const listbox = this.listbox.current;
        if (listbox.scrollHeight <= listbox.clientHeight) {
            return;
        }
        if (!this.optionRefs[index]) {
            return;
        }
        const option = this.optionRefs[index].current;
        const scrollBottom = listbox.clientHeight + listbox.scrollTop;
        const elementBottom = option.offsetTop + option.offsetHeight;
        if (elementBottom > scrollBottom) {
            listbox.scrollTop = elementBottom - listbox.clientHeight;
        }
        else if (option.offsetTop < listbox.scrollTop) {
            listbox.scrollTop = option.offsetTop;
        }
    }
    handleKeyDown(event) {
        const { decrementSelectedIndex, incrementSelectedIndex, options, onSearch, selectedIndex, setExpanded, } = this.props;
        if (options.length === 0) {
            return;
        }
        switch (event.keyCode) {
            case _wordpress_keycodes__WEBPACK_IMPORTED_MODULE_4__.UP:
                decrementSelectedIndex();
                event.preventDefault();
                event.stopPropagation();
                break;
            case _wordpress_keycodes__WEBPACK_IMPORTED_MODULE_4__.DOWN:
                incrementSelectedIndex();
                event.preventDefault();
                event.stopPropagation();
                break;
            case _wordpress_keycodes__WEBPACK_IMPORTED_MODULE_4__.ENTER:
                if (options[selectedIndex]) {
                    this.select(options[selectedIndex]);
                }
                event.preventDefault();
                event.stopPropagation();
                break;
            case _wordpress_keycodes__WEBPACK_IMPORTED_MODULE_4__.LEFT:
            case _wordpress_keycodes__WEBPACK_IMPORTED_MODULE_4__.RIGHT:
                setExpanded(false);
                break;
            case _wordpress_keycodes__WEBPACK_IMPORTED_MODULE_4__.ESCAPE:
                setExpanded(false);
                onSearch(null);
                return;
            case _wordpress_keycodes__WEBPACK_IMPORTED_MODULE_4__.TAB:
                if (options[selectedIndex]) {
                    this.select(options[selectedIndex]);
                }
                setExpanded(false);
                break;
            default:
        }
    }
    toggleKeyEvents(isListening) {
        const { node } = this.props;
        // This exists because we must capture ENTER key presses before RichText.
        // It seems that react fires the simulated capturing events after the
        // native browser event has already bubbled so we can't stopPropagation
        // and avoid RichText getting the event from TinyMCE, hence we must
        // register a native event handler.
        const handler = isListening
            ? 'addEventListener'
            : 'removeEventListener';
        node[handler]('keydown', this.handleKeyDown, true);
    }
    componentDidMount() {
        const { selectedIndex } = this.props;
        if (selectedIndex > -1) {
            this.scrollToOption(selectedIndex);
        }
        this.toggleKeyEvents(true);
    }
    componentWillUnmount() {
        this.toggleKeyEvents(false);
    }
    render() {
        const { instanceId, listboxId, options, selectedIndex, staticList, } = this.props;
        const listboxClasses = classnames__WEBPACK_IMPORTED_MODULE_1___default()('woocommerce-select-control__listbox', {
            'is-static': staticList,
        });
        return ((0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.createElement)("div", { ref: this.listbox, id: listboxId, role: "listbox", className: listboxClasses, tabIndex: "-1" }, options.map((option, index) => ((0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.Button, { ref: this.getOptionRef(index), key: option.key, id: `woocommerce-select-control__option-${instanceId}-${option.key}`, role: "option", "aria-selected": index === selectedIndex, disabled: option.isDisabled, className: classnames__WEBPACK_IMPORTED_MODULE_1___default()('woocommerce-select-control__option', {
                'is-selected': index === selectedIndex,
            }), onClick: () => this.select(option), tabIndex: "-1" }, option.label)))));
    }
}
List.propTypes = {
    /**
     * ID of the main SelectControl instance.
     */
    instanceId: (prop_types__WEBPACK_IMPORTED_MODULE_5___default().number),
    /**
     * ID used for a11y in the listbox.
     */
    listboxId: (prop_types__WEBPACK_IMPORTED_MODULE_5___default().string),
    /**
     * Parent node to bind keyboard events to.
     */
    // eslint-disable-next-line no-undef
    node: prop_types__WEBPACK_IMPORTED_MODULE_5___default().instanceOf(Element).isRequired,
    /**
     * Function to execute when an option is selected.
     */
    onSelect: (prop_types__WEBPACK_IMPORTED_MODULE_5___default().func),
    /**
     * Array of options to display.
     */
    options: prop_types__WEBPACK_IMPORTED_MODULE_5___default().arrayOf(prop_types__WEBPACK_IMPORTED_MODULE_5___default().shape({
        isDisabled: (prop_types__WEBPACK_IMPORTED_MODULE_5___default().bool),
        key: prop_types__WEBPACK_IMPORTED_MODULE_5___default().oneOfType([(prop_types__WEBPACK_IMPORTED_MODULE_5___default().number), (prop_types__WEBPACK_IMPORTED_MODULE_5___default().string)])
            .isRequired,
        keywords: prop_types__WEBPACK_IMPORTED_MODULE_5___default().arrayOf(prop_types__WEBPACK_IMPORTED_MODULE_5___default().oneOfType([(prop_types__WEBPACK_IMPORTED_MODULE_5___default().string), (prop_types__WEBPACK_IMPORTED_MODULE_5___default().number)])),
        label: prop_types__WEBPACK_IMPORTED_MODULE_5___default().oneOfType([
            (prop_types__WEBPACK_IMPORTED_MODULE_5___default().string),
            (prop_types__WEBPACK_IMPORTED_MODULE_5___default().object),
        ]),
        value: (prop_types__WEBPACK_IMPORTED_MODULE_5___default().any),
    })).isRequired,
    /**
     * Integer for the currently selected item.
     */
    selectedIndex: (prop_types__WEBPACK_IMPORTED_MODULE_5___default().number),
    /**
     * Bool to determine if the list should be positioned absolutely or staticly.
     */
    staticList: (prop_types__WEBPACK_IMPORTED_MODULE_5___default().bool),
};
/* harmony default export */ __webpack_exports__["default"] = (List);


/***/ }),

/***/ "./node_modules/@woocommerce/components/build-module/select-control/tags.js":
/*!**********************************************************************************!*\
  !*** ./node_modules/@woocommerce/components/build-module/select-control/tags.js ***!
  \**********************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_icons__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @wordpress/icons */ "./node_modules/@woocommerce/components/node_modules/@wordpress/icons/build-module/icon/index.js");
/* harmony import */ var _wordpress_icons__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @wordpress/icons */ "./node_modules/@woocommerce/components/node_modules/@wordpress/icons/build-module/library/cancel-circle-filled.js");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _tag__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../tag */ "./node_modules/@woocommerce/components/build-module/tag/index.js");
/**
 * External dependencies
 */






/**
 * Internal dependencies
 */

/**
 * A list of tags to display selected items.
 */
class Tags extends _wordpress_element__WEBPACK_IMPORTED_MODULE_2__.Component {
    constructor(props) {
        super(props);
        this.removeAll = this.removeAll.bind(this);
        this.removeResult = this.removeResult.bind(this);
    }
    removeAll() {
        const { onChange } = this.props;
        onChange([]);
    }
    removeResult(key) {
        return () => {
            const { selected, onChange } = this.props;
            const i = (0,lodash__WEBPACK_IMPORTED_MODULE_3__.findIndex)(selected, { key });
            onChange([
                ...selected.slice(0, i),
                ...selected.slice(i + 1),
            ]);
        };
    }
    render() {
        const { selected, showClearButton } = this.props;
        if (!selected.length) {
            return null;
        }
        return ((0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.createElement)(_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.Fragment, null,
            (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.createElement)("div", { className: "woocommerce-select-control__tags" }, selected.map((item, i) => {
                if (!item.label) {
                    return null;
                }
                const screenReaderLabel = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.sprintf)((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('%1$s (%2$s of %3$s)', 'woocommerce-admin'), item.label, i + 1, selected.length);
                return ((0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.createElement)(_tag__WEBPACK_IMPORTED_MODULE_5__["default"], { key: item.key, id: item.key, label: item.label, remove: this.removeResult, screenReaderLabel: screenReaderLabel }));
            })),
            showClearButton && ((0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Button, { className: "woocommerce-select-control__clear", isLink: true, onClick: this.removeAll },
                (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.createElement)(_wordpress_icons__WEBPACK_IMPORTED_MODULE_6__["default"], { icon: _wordpress_icons__WEBPACK_IMPORTED_MODULE_7__["default"], className: "clear-icon" }),
                (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.createElement)("span", { className: "screen-reader-text" }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Clear all', 'woocommerce-admin'))))));
    }
}
Tags.propTypes = {
    /**
     * Function called when selected results change, passed result list.
     */
    onChange: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func),
    /**
     * Function to execute when an option is selected.
     */
    onSelect: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func),
    /**
     * An array of objects describing selected values. If the label of the selected
     * value is omitted, the Tag of that value will not be rendered inside the
     * search box.
     */
    selected: prop_types__WEBPACK_IMPORTED_MODULE_4___default().arrayOf(prop_types__WEBPACK_IMPORTED_MODULE_4___default().shape({
        key: prop_types__WEBPACK_IMPORTED_MODULE_4___default().oneOfType([(prop_types__WEBPACK_IMPORTED_MODULE_4___default().number), (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string)])
            .isRequired,
        label: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string),
    })),
    /**
     * Render a 'Clear' button next to the input box to remove its contents.
     */
    showClearButton: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool),
};
/* harmony default export */ __webpack_exports__["default"] = (Tags);


/***/ }),

/***/ "./node_modules/@woocommerce/components/build-module/tag/index.js":
/*!************************************************************************!*\
  !*** ./node_modules/@woocommerce/components/build-module/tag/index.js ***!
  \************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _wordpress_icons__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @wordpress/icons */ "./node_modules/@woocommerce/components/node_modules/@wordpress/icons/build-module/icon/index.js");
/* harmony import */ var _wordpress_icons__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @wordpress/icons */ "./node_modules/@woocommerce/components/node_modules/@wordpress/icons/build-module/library/cancel-circle-filled.js");
/* harmony import */ var _wordpress_html_entities__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @wordpress/html-entities */ "@wordpress/html-entities");
/* harmony import */ var _wordpress_html_entities__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_wordpress_html_entities__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _wordpress_compose__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @wordpress/compose */ "@wordpress/compose");
/* harmony import */ var _wordpress_compose__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_wordpress_compose__WEBPACK_IMPORTED_MODULE_6__);
/**
 * External dependencies
 */








/**
 * This component can be used to show an item styled as a "tag", optionally with an `X` + "remove"
 * or with a popover that is shown on click.
 *
 * @param {Object} props
 * @param {number|string} props.id
 * @param {string}props.instanceId
 * @param {boolean} props.isVisible
 * @param {string} props.label
 * @param {Object} props.popoverContents
 * @param {Function} props.remove
 * @param {string} props.screenReaderLabel
 * @param {Function} props.setState
 * @param {string} props.className
 * @return {Object} -
 */
const Tag = ({ id, instanceId, isVisible, label, popoverContents, remove, screenReaderLabel, setState, className, }) => {
    screenReaderLabel = screenReaderLabel || label;
    if (!label) {
        // A null label probably means something went wrong
        // @todo Maybe this should be a loading indicator?
        return null;
    }
    label = (0,_wordpress_html_entities__WEBPACK_IMPORTED_MODULE_4__.decodeEntities)(label);
    const classes = classnames__WEBPACK_IMPORTED_MODULE_2___default()('woocommerce-tag', className, {
        'has-remove': !!remove,
    });
    const labelId = `woocommerce-tag__label-${instanceId}`;
    const labelTextNode = ((0,_wordpress_element__WEBPACK_IMPORTED_MODULE_1__.createElement)(_wordpress_element__WEBPACK_IMPORTED_MODULE_1__.Fragment, null,
        (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_1__.createElement)("span", { className: "screen-reader-text" }, screenReaderLabel),
        (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_1__.createElement)("span", { "aria-hidden": "true" }, label)));
    return ((0,_wordpress_element__WEBPACK_IMPORTED_MODULE_1__.createElement)("span", { className: classes },
        popoverContents ? ((0,_wordpress_element__WEBPACK_IMPORTED_MODULE_1__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.Button, { className: "woocommerce-tag__text", id: labelId, onClick: () => setState(() => ({ isVisible: true })) }, labelTextNode)) : ((0,_wordpress_element__WEBPACK_IMPORTED_MODULE_1__.createElement)("span", { className: "woocommerce-tag__text", id: labelId }, labelTextNode)),
        popoverContents && isVisible && ((0,_wordpress_element__WEBPACK_IMPORTED_MODULE_1__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.Popover, { onClose: () => setState(() => ({ isVisible: false })) }, popoverContents)),
        remove && ((0,_wordpress_element__WEBPACK_IMPORTED_MODULE_1__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.Button, { className: "woocommerce-tag__remove", onClick: remove(id), label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.sprintf)((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Remove %s', 'woocommerce-admin'), label), "aria-describedby": labelId },
            (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_1__.createElement)(_wordpress_icons__WEBPACK_IMPORTED_MODULE_7__["default"], { icon: _wordpress_icons__WEBPACK_IMPORTED_MODULE_8__["default"], size: 20, className: "clear-icon" })))));
};
Tag.propTypes = {
    /**
     * The ID for this item, used in the remove function.
     */
    id: prop_types__WEBPACK_IMPORTED_MODULE_5___default().oneOfType([(prop_types__WEBPACK_IMPORTED_MODULE_5___default().number), (prop_types__WEBPACK_IMPORTED_MODULE_5___default().string)]),
    /**
     * The name for this item, displayed as the tag's text.
     */
    label: (prop_types__WEBPACK_IMPORTED_MODULE_5___default().string.isRequired),
    /**
     * Contents to display on click in a popover
     */
    popoverContents: (prop_types__WEBPACK_IMPORTED_MODULE_5___default().node),
    /**
     * A function called when the remove X is clicked. If not used, no X icon will display.
     */
    remove: (prop_types__WEBPACK_IMPORTED_MODULE_5___default().func),
    /**
     * A more descriptive label for screen reader users. Defaults to the `name` prop.
     */
    screenReaderLabel: (prop_types__WEBPACK_IMPORTED_MODULE_5___default().string),
};
/* harmony default export */ __webpack_exports__["default"] = ((0,_wordpress_compose__WEBPACK_IMPORTED_MODULE_6__.withState)({
    isVisible: false,
})((0,_wordpress_compose__WEBPACK_IMPORTED_MODULE_6__.withInstanceId)(Tag)));


/***/ }),

/***/ "./node_modules/@woocommerce/components/node_modules/@wordpress/icons/build-module/icon/index.js":
/*!*******************************************************************************************************!*\
  !*** ./node_modules/@woocommerce/components/node_modules/@wordpress/icons/build-module/icon/index.js ***!
  \*******************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime/helpers/esm/defineProperty */ "./node_modules/@babel/runtime/helpers/esm/defineProperty.js");
/* harmony import */ var _babel_runtime_helpers_esm_objectWithoutProperties__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime/helpers/esm/objectWithoutProperties */ "./node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_2__);



function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); if (enumerableOnly) symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; }); keys.push.apply(keys, symbols); } return keys; }

function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? arguments[i] : {}; if (i % 2) { ownKeys(Object(source), true).forEach(function (key) { (0,_babel_runtime_helpers_esm_defineProperty__WEBPACK_IMPORTED_MODULE_0__["default"])(target, key, source[key]); }); } else if (Object.getOwnPropertyDescriptors) { Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)); } else { ownKeys(Object(source)).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } } return target; }

/**
 * WordPress dependencies
 */

/** @typedef {{icon: JSX.Element, size?: number} & import('@wordpress/primitives').SVGProps} IconProps */

/**
 * Return an SVG icon.
 *
 * @param {IconProps} props icon is the SVG component to render
 *                          size is a number specifiying the icon size in pixels
 *                          Other props will be passed to wrapped SVG component
 *
 * @return {JSX.Element}  Icon component
 */

function Icon(_ref) {
  var icon = _ref.icon,
      _ref$size = _ref.size,
      size = _ref$size === void 0 ? 24 : _ref$size,
      props = (0,_babel_runtime_helpers_esm_objectWithoutProperties__WEBPACK_IMPORTED_MODULE_1__["default"])(_ref, ["icon", "size"]);

  return (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.cloneElement)(icon, _objectSpread({
    width: size,
    height: size
  }, props));
}

/* harmony default export */ __webpack_exports__["default"] = (Icon);
//# sourceMappingURL=index.js.map

/***/ }),

/***/ "./node_modules/@woocommerce/components/node_modules/@wordpress/icons/build-module/library/cancel-circle-filled.js":
/*!*************************************************************************************************************************!*\
  !*** ./node_modules/@woocommerce/components/node_modules/@wordpress/icons/build-module/library/cancel-circle-filled.js ***!
  \*************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_primitives__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/primitives */ "@wordpress/primitives");
/* harmony import */ var _wordpress_primitives__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_primitives__WEBPACK_IMPORTED_MODULE_1__);


/**
 * WordPress dependencies
 */

var cancelCircleFilled = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_primitives__WEBPACK_IMPORTED_MODULE_1__.SVG, {
  viewBox: "0 0 24 24",
  xmlns: "http://www.w3.org/2000/svg"
}, (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_primitives__WEBPACK_IMPORTED_MODULE_1__.Path, {
  d: "M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21ZM15.5303 8.46967C15.8232 8.76256 15.8232 9.23744 15.5303 9.53033L13.0607 12L15.5303 14.4697C15.8232 14.7626 15.8232 15.2374 15.5303 15.5303C15.2374 15.8232 14.7626 15.8232 14.4697 15.5303L12 13.0607L9.53033 15.5303C9.23744 15.8232 8.76256 15.8232 8.46967 15.5303C8.17678 15.2374 8.17678 14.7626 8.46967 14.4697L10.9393 12L8.46967 9.53033C8.17678 9.23744 8.17678 8.76256 8.46967 8.46967C8.76256 8.17678 9.23744 8.17678 9.53033 8.46967L12 10.9393L14.4697 8.46967C14.7626 8.17678 15.2374 8.17678 15.5303 8.46967Z"
}));
/* harmony default export */ __webpack_exports__["default"] = (cancelCircleFilled);
//# sourceMappingURL=cancel-circle-filled.js.map

/***/ }),

/***/ "./node_modules/@woocommerce/components/node_modules/@wordpress/icons/build-module/library/search.js":
/*!***********************************************************************************************************!*\
  !*** ./node_modules/@woocommerce/components/node_modules/@wordpress/icons/build-module/library/search.js ***!
  \***********************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_primitives__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/primitives */ "@wordpress/primitives");
/* harmony import */ var _wordpress_primitives__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_primitives__WEBPACK_IMPORTED_MODULE_1__);


/**
 * WordPress dependencies
 */

var search = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_primitives__WEBPACK_IMPORTED_MODULE_1__.SVG, {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24"
}, (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_primitives__WEBPACK_IMPORTED_MODULE_1__.Path, {
  d: "M13.5 6C10.5 6 8 8.5 8 11.5c0 1.1.3 2.1.9 3l-3.4 3 1 1.1 3.4-2.9c1 .9 2.2 1.4 3.6 1.4 3 0 5.5-2.5 5.5-5.5C19 8.5 16.5 6 13.5 6zm0 9.5c-2.2 0-4-1.8-4-4s1.8-4 4-4 4 1.8 4 4-1.8 4-4 4z"
}));
/* harmony default export */ __webpack_exports__["default"] = (search);
//# sourceMappingURL=search.js.map

/***/ }),

/***/ "./src/components/AddNewTemplateModal.js":
/*!***********************************************!*\
  !*** ./src/components/AddNewTemplateModal.js ***!
  \***********************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ AddNewModal; }
/* harmony export */ });
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_url__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/url */ "@wordpress/url");
/* harmony import */ var _wordpress_url__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_url__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _woocommerce_components__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @woocommerce/components */ "./node_modules/@woocommerce/components/build-module/select-control/index.js");
/* harmony import */ var _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @wordpress/api-fetch */ "@wordpress/api-fetch");
/* harmony import */ var _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_4__);







const TYPES = typeof thimEKit !== 'undefined' ? thimEKit.types : [];
TYPES.unshift({
  value: '',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Default', 'thim-elementor-kit')
});
const CONDITIONS = typeof thimEKit !== 'undefined' ? thimEKit.conditions : [];
const CONDITION_POST_TYPE = typeof thimEKit !== 'undefined' ? thimEKit.condition.post_type : [];
function AddNewModal(_ref) {
  let {
    open,
    setOpen,
    modalType,
    postID,
    templateType
  } = _ref;
  const [type, setType] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [name, setName] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [conditions, setConditions] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)([]);
  const [archiveCondition, setArchiveCondition] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)([]);
  const [singularCondition, setSingularCondition] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)([]);
  const [pageCondition, setPageCondition] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)([]);
  const [sticky, setSticky] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [listPage, setListPage] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)([]);
  const [editListPage, setEditListPage] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)([]);
  const [loading, setLoading] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [dataLoading, setDataLoading] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(true);
  const [notice, setNotice] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)({
    status: '',
    message: ''
  });

  async function createAPI() {
    setLoading(true);

    try {
      const condition = getCondition();
      const response = await _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_4___default()({
        path: 'thim-ekit/create-template',
        method: 'POST',
        data: {
          name,
          type,
          condition,
          sticky
        }
      });
      setNotice({
        status: response.status,
        message: response.message || ''
      });
      setLoading(false);

      if (response?.data?.redirect) {
        window.location.href = response.data.redirect;
      }
    } catch (e) {
      setNotice({
        status: 'error',
        message: e.message || ''
      });
      setLoading(false);
    }
  }

  async function updateAPI() {
    setLoading(true);

    try {
      const response = await _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_4___default()({
        path: 'thim-ekit/update-template',
        method: 'POST',
        data: {
          id: postID,
          name,
          condition: getCondition(),
          templateType,
          sticky
        }
      });
      setNotice({
        status: response.status,
        message: response.message || ''
      });
      setLoading(false);

      if (response?.data?.redirect) {
        window.location.href = response.data.redirect;
      }
    } catch (e) {
      setNotice({
        status: 'error',
        message: e.message || ''
      });
      setLoading(false);
    }
  }

  function getCondition() {
    const conditionsVal = conditions.map(ele => ele.value);
    const condition = {};

    if ((type === 'header' || type === 'footer' || modalType === 'edit_header_footer') && conditionsVal) {
      if (conditionsVal.includes('entire')) {
        condition.entire = true;
      } else {
        if (conditionsVal.includes('archive')) {
          condition.archive = true;
          const archiveL = archiveCondition.map(ele => ele.value);
          condition.archiveList = archiveL.length > 0 ? archiveL : [];
        }

        if (conditionsVal.includes('singular')) {
          condition.singular = true;
          const singularL = singularCondition.map(ele => ele.value);
          condition.singularList = singularL.length > 0 ? singularL : [];
        }

        if (conditionsVal.includes('page')) {
          condition.page = true;
          const pageL = pageCondition.map(ele => ele.value);
          condition.pageList = pageL.length > 0 ? pageL : [];
        }

        if (conditionsVal.includes('404')) {
          condition['404'] = true;
        }
      }
    }

    return condition;
  }

  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    function getValueURL() {
      const url = new URL(location.href);
      const type = url.searchParams.get('thim_elementor_type');
      type && setType(type);
    }

    async function getPage() {
      try {
        const response = await _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_4___default()({
          method: 'GET',
          path: (0,_wordpress_url__WEBPACK_IMPORTED_MODULE_2__.addQueryArgs)('wp/v2/pages', {
            per_page: 100
          })
        });
        const listPages = response.map(page => ({
          key: page.slug,
          value: page.slug,
          label: page.title.rendered || 'No title'
        }));
        listPages && setListPage(listPages);
      } catch (e) {}
    }

    getPage();
    getValueURL();
  }, []);
  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    async function getDataTemplate() {
      if (modalType === 'edit_header_footer' && postID) {
        try {
          const response = await _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_4___default()({
            method: 'GET',
            path: (0,_wordpress_url__WEBPACK_IMPORTED_MODULE_2__.addQueryArgs)('thim-ekit/get-template', {
              id: postID,
              nocache: Date.now(),
              templateType
            })
          });

          if (response.status === 'success') {
            setName(response?.data?.title || '');
            setSticky(response?.data?.sticky || false);
            const restConditions = response?.data?.conditions;
            const listCondi = [];

            if (restConditions && restConditions?.entire) {
              const entireCondi = CONDITIONS.find(c => c.value === 'entire');
              entireCondi && listCondi.push(entireCondi);
            } else {
              if (restConditions && restConditions?.archive) {
                const archiveCondi = CONDITIONS.find(c => c.value === 'archive');
                archiveCondi && listCondi.push(archiveCondi);
              }

              if (restConditions && restConditions?.singular) {
                const singularCondi = CONDITIONS.find(c => c.value === 'singular');
                singularCondi && listCondi.push(singularCondi);
              }

              if (restConditions && restConditions?.page) {
                const pageCondi = CONDITIONS.find(c => c.value === 'page');
                pageCondi && listCondi.push(pageCondi);
              }

              if (restConditions && restConditions?.['404']) {
                const condi404 = CONDITIONS.find(c => c.value === '404');
                condi404 && listCondi.push(condi404);
              }

              if (restConditions && restConditions?.archive && restConditions?.archiveList) {
                const archiveListsCond = [];
                restConditions.archiveList.map(ele => {
                  const archiveListCond = CONDITION_POST_TYPE.find(c => c.value === ele);
                  return archiveListCond && archiveListsCond.push(archiveListCond);
                });
                setArchiveCondition(archiveListsCond);
              }

              if (restConditions && restConditions?.singular && restConditions?.singularList) {
                const singularListsCond = [];
                restConditions.singularList.map(ele => {
                  const singularListCond = CONDITION_POST_TYPE.find(c => c.value === ele);
                  return singularListCond && singularListsCond.push(singularListCond);
                });
                setSingularCondition(singularListsCond);
              }

              if (restConditions && restConditions?.page && restConditions?.pageList) {
                setEditListPage(restConditions.pageList);
              }
            }

            setConditions(listCondi);
          }

          setDataLoading(false);
        } catch (e) {
          setNotice({
            status: 'error',
            message: e.message || ''
          });
          setDataLoading(false);
        }
      }
    }

    getDataTemplate();
  }, []);
  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (editListPage.length > 0 && listPage.length > 0) {
      const pageListsCond = [];
      editListPage.map(ele => {
        const pageListCond = listPage && listPage.find(c => c.value === ele);
        return pageListCond && pageListsCond.push(pageListCond);
      });
      setPageCondition(pageListsCond);
    }
  }, [editListPage, listPage]);
  return (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.Modal, {
    className: "thim-ekit__modal",
    focusOnMount: true,
    shouldCloseOnEsc: true,
    shouldCloseOnClickOutside: true,
    title: modalType === 'edit_header_footer' ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Edit template', 'thim-elementor-kit') : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Add new template', 'thim-elementor-kit'),
    onRequestClose: () => setOpen(false)
  }, dataLoading && modalType === 'edit_header_footer' ? (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.Spinner, null) : (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.createElement)("form", {
    onSubmit: e => {
      e.preventDefault();

      if (modalType === 'edit_header_footer') {
        updateAPI();
      } else {
        createAPI();
      }
    }
  }, !modalType && (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.SelectControl, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Select the type', 'thim-elementor-kit'),
    value: type,
    onChange: value => setType(value),
    options: TYPES
  }), (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.TextControl, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Template name', 'thim-elementor-kit'),
    placeholder: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Enter template name…', 'thim-elementor-kit'),
    value: name,
    onChange: value => setName(value)
  }), type === 'header' && (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.CheckboxControl, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Enable sticky', 'thim-elementor-kit'),
    checked: sticky,
    onChange: setSticky
  }), (type === 'header' || type === 'footer' || modalType === 'edit_header_footer') && (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.createElement)(_woocommerce_components__WEBPACK_IMPORTED_MODULE_5__["default"], {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Select Conditions', 'thim-elementor-kit'),
    selected: conditions,
    multiple: true,
    onChange: value => setConditions(value),
    options: CONDITIONS
  }), conditions.find(ele => ele.value === 'archive') && (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.createElement)(_woocommerce_components__WEBPACK_IMPORTED_MODULE_5__["default"], {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Select Archive Post Type', 'thim-elementor-kit'),
    selected: archiveCondition,
    multiple: true,
    onChange: value => setArchiveCondition(value),
    options: CONDITION_POST_TYPE
  }), conditions.find(ele => ele.value === 'singular') && (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.createElement)(_woocommerce_components__WEBPACK_IMPORTED_MODULE_5__["default"], {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Select Singular Post Type', 'thim-elementor-kit'),
    selected: singularCondition,
    multiple: true,
    onChange: value => setSingularCondition(value),
    options: CONDITION_POST_TYPE
  }), conditions.find(ele => ele.value === 'page') && listPage.length > 0 && (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.createElement)(_woocommerce_components__WEBPACK_IMPORTED_MODULE_5__["default"], {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Select Page', 'thim-elementor-kit'),
    selected: pageCondition,
    multiple: true,
    options: listPage,
    onChange: value => setPageCondition(value),
    placeholder: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Start typing to search page…', 'thim-elementor-kit'),
    help: "Empty to select all pages",
    __experimentalExpandOnFocus: true,
    isSearchable: true,
    hideBeforeSearch: true
  }), (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.Button, {
    isPrimary: true,
    variant: "primary",
    type: "submit",
    style: {
      marginTop: 10
    },
    icon: loading ? (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.Spinner, null) : ''
  }, modalType === 'edit_header_footer' ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Update template', 'thim-elementor-kit') : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Create template', 'thim-elementor-kit'))), notice.status && (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.Notice, {
    status: notice.status,
    isDismissible: false
  }, (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", null, notice?.message || (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('No data available', 'thim-elementor-kit')))));
}

/***/ }),

/***/ "./node_modules/classnames/index.js":
/*!******************************************!*\
  !*** ./node_modules/classnames/index.js ***!
  \******************************************/
/***/ (function(module, exports) {

var __WEBPACK_AMD_DEFINE_ARRAY__, __WEBPACK_AMD_DEFINE_RESULT__;/*!
  Copyright (c) 2018 Jed Watson.
  Licensed under the MIT License (MIT), see
  http://jedwatson.github.io/classnames
*/
/* global define */

(function () {
	'use strict';

	var hasOwn = {}.hasOwnProperty;

	function classNames() {
		var classes = [];

		for (var i = 0; i < arguments.length; i++) {
			var arg = arguments[i];
			if (!arg) continue;

			var argType = typeof arg;

			if (argType === 'string' || argType === 'number') {
				classes.push(arg);
			} else if (Array.isArray(arg)) {
				if (arg.length) {
					var inner = classNames.apply(null, arg);
					if (inner) {
						classes.push(inner);
					}
				}
			} else if (argType === 'object') {
				if (arg.toString === Object.prototype.toString) {
					for (var key in arg) {
						if (hasOwn.call(arg, key) && arg[key]) {
							classes.push(key);
						}
					}
				} else {
					classes.push(arg.toString());
				}
			}
		}

		return classes.join(' ');
	}

	if ( true && module.exports) {
		classNames.default = classNames;
		module.exports = classNames;
	} else if (true) {
		// register as 'classnames', consistent with npm package name
		!(__WEBPACK_AMD_DEFINE_ARRAY__ = [], __WEBPACK_AMD_DEFINE_RESULT__ = (function () {
			return classNames;
		}).apply(exports, __WEBPACK_AMD_DEFINE_ARRAY__),
		__WEBPACK_AMD_DEFINE_RESULT__ !== undefined && (module.exports = __WEBPACK_AMD_DEFINE_RESULT__));
	} else {}
}());


/***/ }),

/***/ "./src/admin.scss":
/*!************************!*\
  !*** ./src/admin.scss ***!
  \************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "./node_modules/object-assign/index.js":
/*!*********************************************!*\
  !*** ./node_modules/object-assign/index.js ***!
  \*********************************************/
/***/ (function(module) {

"use strict";
/*
object-assign
(c) Sindre Sorhus
@license MIT
*/


/* eslint-disable no-unused-vars */
var getOwnPropertySymbols = Object.getOwnPropertySymbols;
var hasOwnProperty = Object.prototype.hasOwnProperty;
var propIsEnumerable = Object.prototype.propertyIsEnumerable;

function toObject(val) {
	if (val === null || val === undefined) {
		throw new TypeError('Object.assign cannot be called with null or undefined');
	}

	return Object(val);
}

function shouldUseNative() {
	try {
		if (!Object.assign) {
			return false;
		}

		// Detect buggy property enumeration order in older V8 versions.

		// https://bugs.chromium.org/p/v8/issues/detail?id=4118
		var test1 = new String('abc');  // eslint-disable-line no-new-wrappers
		test1[5] = 'de';
		if (Object.getOwnPropertyNames(test1)[0] === '5') {
			return false;
		}

		// https://bugs.chromium.org/p/v8/issues/detail?id=3056
		var test2 = {};
		for (var i = 0; i < 10; i++) {
			test2['_' + String.fromCharCode(i)] = i;
		}
		var order2 = Object.getOwnPropertyNames(test2).map(function (n) {
			return test2[n];
		});
		if (order2.join('') !== '0123456789') {
			return false;
		}

		// https://bugs.chromium.org/p/v8/issues/detail?id=3056
		var test3 = {};
		'abcdefghijklmnopqrst'.split('').forEach(function (letter) {
			test3[letter] = letter;
		});
		if (Object.keys(Object.assign({}, test3)).join('') !==
				'abcdefghijklmnopqrst') {
			return false;
		}

		return true;
	} catch (err) {
		// We don't expect any of the above to throw, but better to be safe.
		return false;
	}
}

module.exports = shouldUseNative() ? Object.assign : function (target, source) {
	var from;
	var to = toObject(target);
	var symbols;

	for (var s = 1; s < arguments.length; s++) {
		from = Object(arguments[s]);

		for (var key in from) {
			if (hasOwnProperty.call(from, key)) {
				to[key] = from[key];
			}
		}

		if (getOwnPropertySymbols) {
			symbols = getOwnPropertySymbols(from);
			for (var i = 0; i < symbols.length; i++) {
				if (propIsEnumerable.call(from, symbols[i])) {
					to[symbols[i]] = from[symbols[i]];
				}
			}
		}
	}

	return to;
};


/***/ }),

/***/ "./node_modules/prop-types/checkPropTypes.js":
/*!***************************************************!*\
  !*** ./node_modules/prop-types/checkPropTypes.js ***!
  \***************************************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

"use strict";
/**
 * Copyright (c) 2013-present, Facebook, Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */



var printWarning = function() {};

if (true) {
  var ReactPropTypesSecret = __webpack_require__(/*! ./lib/ReactPropTypesSecret */ "./node_modules/prop-types/lib/ReactPropTypesSecret.js");
  var loggedTypeFailures = {};
  var has = Function.call.bind(Object.prototype.hasOwnProperty);

  printWarning = function(text) {
    var message = 'Warning: ' + text;
    if (typeof console !== 'undefined') {
      console.error(message);
    }
    try {
      // --- Welcome to debugging React ---
      // This error was thrown as a convenience so that you can use this stack
      // to find the callsite that caused this warning to fire.
      throw new Error(message);
    } catch (x) {}
  };
}

/**
 * Assert that the values match with the type specs.
 * Error messages are memorized and will only be shown once.
 *
 * @param {object} typeSpecs Map of name to a ReactPropType
 * @param {object} values Runtime values that need to be type-checked
 * @param {string} location e.g. "prop", "context", "child context"
 * @param {string} componentName Name of the component for error messages.
 * @param {?Function} getStack Returns the component stack.
 * @private
 */
function checkPropTypes(typeSpecs, values, location, componentName, getStack) {
  if (true) {
    for (var typeSpecName in typeSpecs) {
      if (has(typeSpecs, typeSpecName)) {
        var error;
        // Prop type validation may throw. In case they do, we don't want to
        // fail the render phase where it didn't fail before. So we log it.
        // After these have been cleaned up, we'll let them throw.
        try {
          // This is intentionally an invariant that gets caught. It's the same
          // behavior as without this statement except with a better message.
          if (typeof typeSpecs[typeSpecName] !== 'function') {
            var err = Error(
              (componentName || 'React class') + ': ' + location + ' type `' + typeSpecName + '` is invalid; ' +
              'it must be a function, usually from the `prop-types` package, but received `' + typeof typeSpecs[typeSpecName] + '`.'
            );
            err.name = 'Invariant Violation';
            throw err;
          }
          error = typeSpecs[typeSpecName](values, typeSpecName, componentName, location, null, ReactPropTypesSecret);
        } catch (ex) {
          error = ex;
        }
        if (error && !(error instanceof Error)) {
          printWarning(
            (componentName || 'React class') + ': type specification of ' +
            location + ' `' + typeSpecName + '` is invalid; the type checker ' +
            'function must return `null` or an `Error` but returned a ' + typeof error + '. ' +
            'You may have forgotten to pass an argument to the type checker ' +
            'creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and ' +
            'shape all require an argument).'
          );
        }
        if (error instanceof Error && !(error.message in loggedTypeFailures)) {
          // Only monitor this failure once because there tends to be a lot of the
          // same error.
          loggedTypeFailures[error.message] = true;

          var stack = getStack ? getStack() : '';

          printWarning(
            'Failed ' + location + ' type: ' + error.message + (stack != null ? stack : '')
          );
        }
      }
    }
  }
}

/**
 * Resets warning cache when testing.
 *
 * @private
 */
checkPropTypes.resetWarningCache = function() {
  if (true) {
    loggedTypeFailures = {};
  }
}

module.exports = checkPropTypes;


/***/ }),

/***/ "./node_modules/prop-types/factoryWithTypeCheckers.js":
/*!************************************************************!*\
  !*** ./node_modules/prop-types/factoryWithTypeCheckers.js ***!
  \************************************************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

"use strict";
/**
 * Copyright (c) 2013-present, Facebook, Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */



var ReactIs = __webpack_require__(/*! react-is */ "./node_modules/prop-types/node_modules/react-is/index.js");
var assign = __webpack_require__(/*! object-assign */ "./node_modules/object-assign/index.js");

var ReactPropTypesSecret = __webpack_require__(/*! ./lib/ReactPropTypesSecret */ "./node_modules/prop-types/lib/ReactPropTypesSecret.js");
var checkPropTypes = __webpack_require__(/*! ./checkPropTypes */ "./node_modules/prop-types/checkPropTypes.js");

var has = Function.call.bind(Object.prototype.hasOwnProperty);
var printWarning = function() {};

if (true) {
  printWarning = function(text) {
    var message = 'Warning: ' + text;
    if (typeof console !== 'undefined') {
      console.error(message);
    }
    try {
      // --- Welcome to debugging React ---
      // This error was thrown as a convenience so that you can use this stack
      // to find the callsite that caused this warning to fire.
      throw new Error(message);
    } catch (x) {}
  };
}

function emptyFunctionThatReturnsNull() {
  return null;
}

module.exports = function(isValidElement, throwOnDirectAccess) {
  /* global Symbol */
  var ITERATOR_SYMBOL = typeof Symbol === 'function' && Symbol.iterator;
  var FAUX_ITERATOR_SYMBOL = '@@iterator'; // Before Symbol spec.

  /**
   * Returns the iterator method function contained on the iterable object.
   *
   * Be sure to invoke the function with the iterable as context:
   *
   *     var iteratorFn = getIteratorFn(myIterable);
   *     if (iteratorFn) {
   *       var iterator = iteratorFn.call(myIterable);
   *       ...
   *     }
   *
   * @param {?object} maybeIterable
   * @return {?function}
   */
  function getIteratorFn(maybeIterable) {
    var iteratorFn = maybeIterable && (ITERATOR_SYMBOL && maybeIterable[ITERATOR_SYMBOL] || maybeIterable[FAUX_ITERATOR_SYMBOL]);
    if (typeof iteratorFn === 'function') {
      return iteratorFn;
    }
  }

  /**
   * Collection of methods that allow declaration and validation of props that are
   * supplied to React components. Example usage:
   *
   *   var Props = require('ReactPropTypes');
   *   var MyArticle = React.createClass({
   *     propTypes: {
   *       // An optional string prop named "description".
   *       description: Props.string,
   *
   *       // A required enum prop named "category".
   *       category: Props.oneOf(['News','Photos']).isRequired,
   *
   *       // A prop named "dialog" that requires an instance of Dialog.
   *       dialog: Props.instanceOf(Dialog).isRequired
   *     },
   *     render: function() { ... }
   *   });
   *
   * A more formal specification of how these methods are used:
   *
   *   type := array|bool|func|object|number|string|oneOf([...])|instanceOf(...)
   *   decl := ReactPropTypes.{type}(.isRequired)?
   *
   * Each and every declaration produces a function with the same signature. This
   * allows the creation of custom validation functions. For example:
   *
   *  var MyLink = React.createClass({
   *    propTypes: {
   *      // An optional string or URI prop named "href".
   *      href: function(props, propName, componentName) {
   *        var propValue = props[propName];
   *        if (propValue != null && typeof propValue !== 'string' &&
   *            !(propValue instanceof URI)) {
   *          return new Error(
   *            'Expected a string or an URI for ' + propName + ' in ' +
   *            componentName
   *          );
   *        }
   *      }
   *    },
   *    render: function() {...}
   *  });
   *
   * @internal
   */

  var ANONYMOUS = '<<anonymous>>';

  // Important!
  // Keep this list in sync with production version in `./factoryWithThrowingShims.js`.
  var ReactPropTypes = {
    array: createPrimitiveTypeChecker('array'),
    bool: createPrimitiveTypeChecker('boolean'),
    func: createPrimitiveTypeChecker('function'),
    number: createPrimitiveTypeChecker('number'),
    object: createPrimitiveTypeChecker('object'),
    string: createPrimitiveTypeChecker('string'),
    symbol: createPrimitiveTypeChecker('symbol'),

    any: createAnyTypeChecker(),
    arrayOf: createArrayOfTypeChecker,
    element: createElementTypeChecker(),
    elementType: createElementTypeTypeChecker(),
    instanceOf: createInstanceTypeChecker,
    node: createNodeChecker(),
    objectOf: createObjectOfTypeChecker,
    oneOf: createEnumTypeChecker,
    oneOfType: createUnionTypeChecker,
    shape: createShapeTypeChecker,
    exact: createStrictShapeTypeChecker,
  };

  /**
   * inlined Object.is polyfill to avoid requiring consumers ship their own
   * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/is
   */
  /*eslint-disable no-self-compare*/
  function is(x, y) {
    // SameValue algorithm
    if (x === y) {
      // Steps 1-5, 7-10
      // Steps 6.b-6.e: +0 != -0
      return x !== 0 || 1 / x === 1 / y;
    } else {
      // Step 6.a: NaN == NaN
      return x !== x && y !== y;
    }
  }
  /*eslint-enable no-self-compare*/

  /**
   * We use an Error-like object for backward compatibility as people may call
   * PropTypes directly and inspect their output. However, we don't use real
   * Errors anymore. We don't inspect their stack anyway, and creating them
   * is prohibitively expensive if they are created too often, such as what
   * happens in oneOfType() for any type before the one that matched.
   */
  function PropTypeError(message) {
    this.message = message;
    this.stack = '';
  }
  // Make `instanceof Error` still work for returned errors.
  PropTypeError.prototype = Error.prototype;

  function createChainableTypeChecker(validate) {
    if (true) {
      var manualPropTypeCallCache = {};
      var manualPropTypeWarningCount = 0;
    }
    function checkType(isRequired, props, propName, componentName, location, propFullName, secret) {
      componentName = componentName || ANONYMOUS;
      propFullName = propFullName || propName;

      if (secret !== ReactPropTypesSecret) {
        if (throwOnDirectAccess) {
          // New behavior only for users of `prop-types` package
          var err = new Error(
            'Calling PropTypes validators directly is not supported by the `prop-types` package. ' +
            'Use `PropTypes.checkPropTypes()` to call them. ' +
            'Read more at http://fb.me/use-check-prop-types'
          );
          err.name = 'Invariant Violation';
          throw err;
        } else if ( true && typeof console !== 'undefined') {
          // Old behavior for people using React.PropTypes
          var cacheKey = componentName + ':' + propName;
          if (
            !manualPropTypeCallCache[cacheKey] &&
            // Avoid spamming the console because they are often not actionable except for lib authors
            manualPropTypeWarningCount < 3
          ) {
            printWarning(
              'You are manually calling a React.PropTypes validation ' +
              'function for the `' + propFullName + '` prop on `' + componentName  + '`. This is deprecated ' +
              'and will throw in the standalone `prop-types` package. ' +
              'You may be seeing this warning due to a third-party PropTypes ' +
              'library. See https://fb.me/react-warning-dont-call-proptypes ' + 'for details.'
            );
            manualPropTypeCallCache[cacheKey] = true;
            manualPropTypeWarningCount++;
          }
        }
      }
      if (props[propName] == null) {
        if (isRequired) {
          if (props[propName] === null) {
            return new PropTypeError('The ' + location + ' `' + propFullName + '` is marked as required ' + ('in `' + componentName + '`, but its value is `null`.'));
          }
          return new PropTypeError('The ' + location + ' `' + propFullName + '` is marked as required in ' + ('`' + componentName + '`, but its value is `undefined`.'));
        }
        return null;
      } else {
        return validate(props, propName, componentName, location, propFullName);
      }
    }

    var chainedCheckType = checkType.bind(null, false);
    chainedCheckType.isRequired = checkType.bind(null, true);

    return chainedCheckType;
  }

  function createPrimitiveTypeChecker(expectedType) {
    function validate(props, propName, componentName, location, propFullName, secret) {
      var propValue = props[propName];
      var propType = getPropType(propValue);
      if (propType !== expectedType) {
        // `propValue` being instance of, say, date/regexp, pass the 'object'
        // check, but we can offer a more precise error message here rather than
        // 'of type `object`'.
        var preciseType = getPreciseType(propValue);

        return new PropTypeError('Invalid ' + location + ' `' + propFullName + '` of type ' + ('`' + preciseType + '` supplied to `' + componentName + '`, expected ') + ('`' + expectedType + '`.'));
      }
      return null;
    }
    return createChainableTypeChecker(validate);
  }

  function createAnyTypeChecker() {
    return createChainableTypeChecker(emptyFunctionThatReturnsNull);
  }

  function createArrayOfTypeChecker(typeChecker) {
    function validate(props, propName, componentName, location, propFullName) {
      if (typeof typeChecker !== 'function') {
        return new PropTypeError('Property `' + propFullName + '` of component `' + componentName + '` has invalid PropType notation inside arrayOf.');
      }
      var propValue = props[propName];
      if (!Array.isArray(propValue)) {
        var propType = getPropType(propValue);
        return new PropTypeError('Invalid ' + location + ' `' + propFullName + '` of type ' + ('`' + propType + '` supplied to `' + componentName + '`, expected an array.'));
      }
      for (var i = 0; i < propValue.length; i++) {
        var error = typeChecker(propValue, i, componentName, location, propFullName + '[' + i + ']', ReactPropTypesSecret);
        if (error instanceof Error) {
          return error;
        }
      }
      return null;
    }
    return createChainableTypeChecker(validate);
  }

  function createElementTypeChecker() {
    function validate(props, propName, componentName, location, propFullName) {
      var propValue = props[propName];
      if (!isValidElement(propValue)) {
        var propType = getPropType(propValue);
        return new PropTypeError('Invalid ' + location + ' `' + propFullName + '` of type ' + ('`' + propType + '` supplied to `' + componentName + '`, expected a single ReactElement.'));
      }
      return null;
    }
    return createChainableTypeChecker(validate);
  }

  function createElementTypeTypeChecker() {
    function validate(props, propName, componentName, location, propFullName) {
      var propValue = props[propName];
      if (!ReactIs.isValidElementType(propValue)) {
        var propType = getPropType(propValue);
        return new PropTypeError('Invalid ' + location + ' `' + propFullName + '` of type ' + ('`' + propType + '` supplied to `' + componentName + '`, expected a single ReactElement type.'));
      }
      return null;
    }
    return createChainableTypeChecker(validate);
  }

  function createInstanceTypeChecker(expectedClass) {
    function validate(props, propName, componentName, location, propFullName) {
      if (!(props[propName] instanceof expectedClass)) {
        var expectedClassName = expectedClass.name || ANONYMOUS;
        var actualClassName = getClassName(props[propName]);
        return new PropTypeError('Invalid ' + location + ' `' + propFullName + '` of type ' + ('`' + actualClassName + '` supplied to `' + componentName + '`, expected ') + ('instance of `' + expectedClassName + '`.'));
      }
      return null;
    }
    return createChainableTypeChecker(validate);
  }

  function createEnumTypeChecker(expectedValues) {
    if (!Array.isArray(expectedValues)) {
      if (true) {
        if (arguments.length > 1) {
          printWarning(
            'Invalid arguments supplied to oneOf, expected an array, got ' + arguments.length + ' arguments. ' +
            'A common mistake is to write oneOf(x, y, z) instead of oneOf([x, y, z]).'
          );
        } else {
          printWarning('Invalid argument supplied to oneOf, expected an array.');
        }
      }
      return emptyFunctionThatReturnsNull;
    }

    function validate(props, propName, componentName, location, propFullName) {
      var propValue = props[propName];
      for (var i = 0; i < expectedValues.length; i++) {
        if (is(propValue, expectedValues[i])) {
          return null;
        }
      }

      var valuesString = JSON.stringify(expectedValues, function replacer(key, value) {
        var type = getPreciseType(value);
        if (type === 'symbol') {
          return String(value);
        }
        return value;
      });
      return new PropTypeError('Invalid ' + location + ' `' + propFullName + '` of value `' + String(propValue) + '` ' + ('supplied to `' + componentName + '`, expected one of ' + valuesString + '.'));
    }
    return createChainableTypeChecker(validate);
  }

  function createObjectOfTypeChecker(typeChecker) {
    function validate(props, propName, componentName, location, propFullName) {
      if (typeof typeChecker !== 'function') {
        return new PropTypeError('Property `' + propFullName + '` of component `' + componentName + '` has invalid PropType notation inside objectOf.');
      }
      var propValue = props[propName];
      var propType = getPropType(propValue);
      if (propType !== 'object') {
        return new PropTypeError('Invalid ' + location + ' `' + propFullName + '` of type ' + ('`' + propType + '` supplied to `' + componentName + '`, expected an object.'));
      }
      for (var key in propValue) {
        if (has(propValue, key)) {
          var error = typeChecker(propValue, key, componentName, location, propFullName + '.' + key, ReactPropTypesSecret);
          if (error instanceof Error) {
            return error;
          }
        }
      }
      return null;
    }
    return createChainableTypeChecker(validate);
  }

  function createUnionTypeChecker(arrayOfTypeCheckers) {
    if (!Array.isArray(arrayOfTypeCheckers)) {
       true ? printWarning('Invalid argument supplied to oneOfType, expected an instance of array.') : 0;
      return emptyFunctionThatReturnsNull;
    }

    for (var i = 0; i < arrayOfTypeCheckers.length; i++) {
      var checker = arrayOfTypeCheckers[i];
      if (typeof checker !== 'function') {
        printWarning(
          'Invalid argument supplied to oneOfType. Expected an array of check functions, but ' +
          'received ' + getPostfixForTypeWarning(checker) + ' at index ' + i + '.'
        );
        return emptyFunctionThatReturnsNull;
      }
    }

    function validate(props, propName, componentName, location, propFullName) {
      for (var i = 0; i < arrayOfTypeCheckers.length; i++) {
        var checker = arrayOfTypeCheckers[i];
        if (checker(props, propName, componentName, location, propFullName, ReactPropTypesSecret) == null) {
          return null;
        }
      }

      return new PropTypeError('Invalid ' + location + ' `' + propFullName + '` supplied to ' + ('`' + componentName + '`.'));
    }
    return createChainableTypeChecker(validate);
  }

  function createNodeChecker() {
    function validate(props, propName, componentName, location, propFullName) {
      if (!isNode(props[propName])) {
        return new PropTypeError('Invalid ' + location + ' `' + propFullName + '` supplied to ' + ('`' + componentName + '`, expected a ReactNode.'));
      }
      return null;
    }
    return createChainableTypeChecker(validate);
  }

  function createShapeTypeChecker(shapeTypes) {
    function validate(props, propName, componentName, location, propFullName) {
      var propValue = props[propName];
      var propType = getPropType(propValue);
      if (propType !== 'object') {
        return new PropTypeError('Invalid ' + location + ' `' + propFullName + '` of type `' + propType + '` ' + ('supplied to `' + componentName + '`, expected `object`.'));
      }
      for (var key in shapeTypes) {
        var checker = shapeTypes[key];
        if (!checker) {
          continue;
        }
        var error = checker(propValue, key, componentName, location, propFullName + '.' + key, ReactPropTypesSecret);
        if (error) {
          return error;
        }
      }
      return null;
    }
    return createChainableTypeChecker(validate);
  }

  function createStrictShapeTypeChecker(shapeTypes) {
    function validate(props, propName, componentName, location, propFullName) {
      var propValue = props[propName];
      var propType = getPropType(propValue);
      if (propType !== 'object') {
        return new PropTypeError('Invalid ' + location + ' `' + propFullName + '` of type `' + propType + '` ' + ('supplied to `' + componentName + '`, expected `object`.'));
      }
      // We need to check all keys in case some are required but missing from
      // props.
      var allKeys = assign({}, props[propName], shapeTypes);
      for (var key in allKeys) {
        var checker = shapeTypes[key];
        if (!checker) {
          return new PropTypeError(
            'Invalid ' + location + ' `' + propFullName + '` key `' + key + '` supplied to `' + componentName + '`.' +
            '\nBad object: ' + JSON.stringify(props[propName], null, '  ') +
            '\nValid keys: ' +  JSON.stringify(Object.keys(shapeTypes), null, '  ')
          );
        }
        var error = checker(propValue, key, componentName, location, propFullName + '.' + key, ReactPropTypesSecret);
        if (error) {
          return error;
        }
      }
      return null;
    }

    return createChainableTypeChecker(validate);
  }

  function isNode(propValue) {
    switch (typeof propValue) {
      case 'number':
      case 'string':
      case 'undefined':
        return true;
      case 'boolean':
        return !propValue;
      case 'object':
        if (Array.isArray(propValue)) {
          return propValue.every(isNode);
        }
        if (propValue === null || isValidElement(propValue)) {
          return true;
        }

        var iteratorFn = getIteratorFn(propValue);
        if (iteratorFn) {
          var iterator = iteratorFn.call(propValue);
          var step;
          if (iteratorFn !== propValue.entries) {
            while (!(step = iterator.next()).done) {
              if (!isNode(step.value)) {
                return false;
              }
            }
          } else {
            // Iterator will provide entry [k,v] tuples rather than values.
            while (!(step = iterator.next()).done) {
              var entry = step.value;
              if (entry) {
                if (!isNode(entry[1])) {
                  return false;
                }
              }
            }
          }
        } else {
          return false;
        }

        return true;
      default:
        return false;
    }
  }

  function isSymbol(propType, propValue) {
    // Native Symbol.
    if (propType === 'symbol') {
      return true;
    }

    // falsy value can't be a Symbol
    if (!propValue) {
      return false;
    }

    // 19.4.3.5 Symbol.prototype[@@toStringTag] === 'Symbol'
    if (propValue['@@toStringTag'] === 'Symbol') {
      return true;
    }

    // Fallback for non-spec compliant Symbols which are polyfilled.
    if (typeof Symbol === 'function' && propValue instanceof Symbol) {
      return true;
    }

    return false;
  }

  // Equivalent of `typeof` but with special handling for array and regexp.
  function getPropType(propValue) {
    var propType = typeof propValue;
    if (Array.isArray(propValue)) {
      return 'array';
    }
    if (propValue instanceof RegExp) {
      // Old webkits (at least until Android 4.0) return 'function' rather than
      // 'object' for typeof a RegExp. We'll normalize this here so that /bla/
      // passes PropTypes.object.
      return 'object';
    }
    if (isSymbol(propType, propValue)) {
      return 'symbol';
    }
    return propType;
  }

  // This handles more types than `getPropType`. Only used for error messages.
  // See `createPrimitiveTypeChecker`.
  function getPreciseType(propValue) {
    if (typeof propValue === 'undefined' || propValue === null) {
      return '' + propValue;
    }
    var propType = getPropType(propValue);
    if (propType === 'object') {
      if (propValue instanceof Date) {
        return 'date';
      } else if (propValue instanceof RegExp) {
        return 'regexp';
      }
    }
    return propType;
  }

  // Returns a string that is postfixed to a warning about an invalid type.
  // For example, "undefined" or "of type array"
  function getPostfixForTypeWarning(value) {
    var type = getPreciseType(value);
    switch (type) {
      case 'array':
      case 'object':
        return 'an ' + type;
      case 'boolean':
      case 'date':
      case 'regexp':
        return 'a ' + type;
      default:
        return type;
    }
  }

  // Returns class name of the object, if any.
  function getClassName(propValue) {
    if (!propValue.constructor || !propValue.constructor.name) {
      return ANONYMOUS;
    }
    return propValue.constructor.name;
  }

  ReactPropTypes.checkPropTypes = checkPropTypes;
  ReactPropTypes.resetWarningCache = checkPropTypes.resetWarningCache;
  ReactPropTypes.PropTypes = ReactPropTypes;

  return ReactPropTypes;
};


/***/ }),

/***/ "./node_modules/prop-types/index.js":
/*!******************************************!*\
  !*** ./node_modules/prop-types/index.js ***!
  \******************************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

/**
 * Copyright (c) 2013-present, Facebook, Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

if (true) {
  var ReactIs = __webpack_require__(/*! react-is */ "./node_modules/prop-types/node_modules/react-is/index.js");

  // By explicitly using `prop-types` you are opting into new development behavior.
  // http://fb.me/prop-types-in-prod
  var throwOnDirectAccess = true;
  module.exports = __webpack_require__(/*! ./factoryWithTypeCheckers */ "./node_modules/prop-types/factoryWithTypeCheckers.js")(ReactIs.isElement, throwOnDirectAccess);
} else {}


/***/ }),

/***/ "./node_modules/prop-types/lib/ReactPropTypesSecret.js":
/*!*************************************************************!*\
  !*** ./node_modules/prop-types/lib/ReactPropTypesSecret.js ***!
  \*************************************************************/
/***/ (function(module) {

"use strict";
/**
 * Copyright (c) 2013-present, Facebook, Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */



var ReactPropTypesSecret = 'SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED';

module.exports = ReactPropTypesSecret;


/***/ }),

/***/ "./node_modules/prop-types/node_modules/react-is/cjs/react-is.development.js":
/*!***********************************************************************************!*\
  !*** ./node_modules/prop-types/node_modules/react-is/cjs/react-is.development.js ***!
  \***********************************************************************************/
/***/ (function(__unused_webpack_module, exports) {

"use strict";
/** @license React v16.13.1
 * react-is.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */





if (true) {
  (function() {
'use strict';

// The Symbol used to tag the ReactElement-like types. If there is no native Symbol
// nor polyfill, then a plain number is used for performance.
var hasSymbol = typeof Symbol === 'function' && Symbol.for;
var REACT_ELEMENT_TYPE = hasSymbol ? Symbol.for('react.element') : 0xeac7;
var REACT_PORTAL_TYPE = hasSymbol ? Symbol.for('react.portal') : 0xeaca;
var REACT_FRAGMENT_TYPE = hasSymbol ? Symbol.for('react.fragment') : 0xeacb;
var REACT_STRICT_MODE_TYPE = hasSymbol ? Symbol.for('react.strict_mode') : 0xeacc;
var REACT_PROFILER_TYPE = hasSymbol ? Symbol.for('react.profiler') : 0xead2;
var REACT_PROVIDER_TYPE = hasSymbol ? Symbol.for('react.provider') : 0xeacd;
var REACT_CONTEXT_TYPE = hasSymbol ? Symbol.for('react.context') : 0xeace; // TODO: We don't use AsyncMode or ConcurrentMode anymore. They were temporary
// (unstable) APIs that have been removed. Can we remove the symbols?

var REACT_ASYNC_MODE_TYPE = hasSymbol ? Symbol.for('react.async_mode') : 0xeacf;
var REACT_CONCURRENT_MODE_TYPE = hasSymbol ? Symbol.for('react.concurrent_mode') : 0xeacf;
var REACT_FORWARD_REF_TYPE = hasSymbol ? Symbol.for('react.forward_ref') : 0xead0;
var REACT_SUSPENSE_TYPE = hasSymbol ? Symbol.for('react.suspense') : 0xead1;
var REACT_SUSPENSE_LIST_TYPE = hasSymbol ? Symbol.for('react.suspense_list') : 0xead8;
var REACT_MEMO_TYPE = hasSymbol ? Symbol.for('react.memo') : 0xead3;
var REACT_LAZY_TYPE = hasSymbol ? Symbol.for('react.lazy') : 0xead4;
var REACT_BLOCK_TYPE = hasSymbol ? Symbol.for('react.block') : 0xead9;
var REACT_FUNDAMENTAL_TYPE = hasSymbol ? Symbol.for('react.fundamental') : 0xead5;
var REACT_RESPONDER_TYPE = hasSymbol ? Symbol.for('react.responder') : 0xead6;
var REACT_SCOPE_TYPE = hasSymbol ? Symbol.for('react.scope') : 0xead7;

function isValidElementType(type) {
  return typeof type === 'string' || typeof type === 'function' || // Note: its typeof might be other than 'symbol' or 'number' if it's a polyfill.
  type === REACT_FRAGMENT_TYPE || type === REACT_CONCURRENT_MODE_TYPE || type === REACT_PROFILER_TYPE || type === REACT_STRICT_MODE_TYPE || type === REACT_SUSPENSE_TYPE || type === REACT_SUSPENSE_LIST_TYPE || typeof type === 'object' && type !== null && (type.$$typeof === REACT_LAZY_TYPE || type.$$typeof === REACT_MEMO_TYPE || type.$$typeof === REACT_PROVIDER_TYPE || type.$$typeof === REACT_CONTEXT_TYPE || type.$$typeof === REACT_FORWARD_REF_TYPE || type.$$typeof === REACT_FUNDAMENTAL_TYPE || type.$$typeof === REACT_RESPONDER_TYPE || type.$$typeof === REACT_SCOPE_TYPE || type.$$typeof === REACT_BLOCK_TYPE);
}

function typeOf(object) {
  if (typeof object === 'object' && object !== null) {
    var $$typeof = object.$$typeof;

    switch ($$typeof) {
      case REACT_ELEMENT_TYPE:
        var type = object.type;

        switch (type) {
          case REACT_ASYNC_MODE_TYPE:
          case REACT_CONCURRENT_MODE_TYPE:
          case REACT_FRAGMENT_TYPE:
          case REACT_PROFILER_TYPE:
          case REACT_STRICT_MODE_TYPE:
          case REACT_SUSPENSE_TYPE:
            return type;

          default:
            var $$typeofType = type && type.$$typeof;

            switch ($$typeofType) {
              case REACT_CONTEXT_TYPE:
              case REACT_FORWARD_REF_TYPE:
              case REACT_LAZY_TYPE:
              case REACT_MEMO_TYPE:
              case REACT_PROVIDER_TYPE:
                return $$typeofType;

              default:
                return $$typeof;
            }

        }

      case REACT_PORTAL_TYPE:
        return $$typeof;
    }
  }

  return undefined;
} // AsyncMode is deprecated along with isAsyncMode

var AsyncMode = REACT_ASYNC_MODE_TYPE;
var ConcurrentMode = REACT_CONCURRENT_MODE_TYPE;
var ContextConsumer = REACT_CONTEXT_TYPE;
var ContextProvider = REACT_PROVIDER_TYPE;
var Element = REACT_ELEMENT_TYPE;
var ForwardRef = REACT_FORWARD_REF_TYPE;
var Fragment = REACT_FRAGMENT_TYPE;
var Lazy = REACT_LAZY_TYPE;
var Memo = REACT_MEMO_TYPE;
var Portal = REACT_PORTAL_TYPE;
var Profiler = REACT_PROFILER_TYPE;
var StrictMode = REACT_STRICT_MODE_TYPE;
var Suspense = REACT_SUSPENSE_TYPE;
var hasWarnedAboutDeprecatedIsAsyncMode = false; // AsyncMode should be deprecated

function isAsyncMode(object) {
  {
    if (!hasWarnedAboutDeprecatedIsAsyncMode) {
      hasWarnedAboutDeprecatedIsAsyncMode = true; // Using console['warn'] to evade Babel and ESLint

      console['warn']('The ReactIs.isAsyncMode() alias has been deprecated, ' + 'and will be removed in React 17+. Update your code to use ' + 'ReactIs.isConcurrentMode() instead. It has the exact same API.');
    }
  }

  return isConcurrentMode(object) || typeOf(object) === REACT_ASYNC_MODE_TYPE;
}
function isConcurrentMode(object) {
  return typeOf(object) === REACT_CONCURRENT_MODE_TYPE;
}
function isContextConsumer(object) {
  return typeOf(object) === REACT_CONTEXT_TYPE;
}
function isContextProvider(object) {
  return typeOf(object) === REACT_PROVIDER_TYPE;
}
function isElement(object) {
  return typeof object === 'object' && object !== null && object.$$typeof === REACT_ELEMENT_TYPE;
}
function isForwardRef(object) {
  return typeOf(object) === REACT_FORWARD_REF_TYPE;
}
function isFragment(object) {
  return typeOf(object) === REACT_FRAGMENT_TYPE;
}
function isLazy(object) {
  return typeOf(object) === REACT_LAZY_TYPE;
}
function isMemo(object) {
  return typeOf(object) === REACT_MEMO_TYPE;
}
function isPortal(object) {
  return typeOf(object) === REACT_PORTAL_TYPE;
}
function isProfiler(object) {
  return typeOf(object) === REACT_PROFILER_TYPE;
}
function isStrictMode(object) {
  return typeOf(object) === REACT_STRICT_MODE_TYPE;
}
function isSuspense(object) {
  return typeOf(object) === REACT_SUSPENSE_TYPE;
}

exports.AsyncMode = AsyncMode;
exports.ConcurrentMode = ConcurrentMode;
exports.ContextConsumer = ContextConsumer;
exports.ContextProvider = ContextProvider;
exports.Element = Element;
exports.ForwardRef = ForwardRef;
exports.Fragment = Fragment;
exports.Lazy = Lazy;
exports.Memo = Memo;
exports.Portal = Portal;
exports.Profiler = Profiler;
exports.StrictMode = StrictMode;
exports.Suspense = Suspense;
exports.isAsyncMode = isAsyncMode;
exports.isConcurrentMode = isConcurrentMode;
exports.isContextConsumer = isContextConsumer;
exports.isContextProvider = isContextProvider;
exports.isElement = isElement;
exports.isForwardRef = isForwardRef;
exports.isFragment = isFragment;
exports.isLazy = isLazy;
exports.isMemo = isMemo;
exports.isPortal = isPortal;
exports.isProfiler = isProfiler;
exports.isStrictMode = isStrictMode;
exports.isSuspense = isSuspense;
exports.isValidElementType = isValidElementType;
exports.typeOf = typeOf;
  })();
}


/***/ }),

/***/ "./node_modules/prop-types/node_modules/react-is/index.js":
/*!****************************************************************!*\
  !*** ./node_modules/prop-types/node_modules/react-is/index.js ***!
  \****************************************************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

"use strict";


if (false) {} else {
  module.exports = __webpack_require__(/*! ./cjs/react-is.development.js */ "./node_modules/prop-types/node_modules/react-is/cjs/react-is.development.js");
}


/***/ }),

/***/ "lodash":
/*!*************************!*\
  !*** external "lodash" ***!
  \*************************/
/***/ (function(module) {

"use strict";
module.exports = window["lodash"];

/***/ }),

/***/ "@wordpress/api-fetch":
/*!**********************************!*\
  !*** external ["wp","apiFetch"] ***!
  \**********************************/
/***/ (function(module) {

"use strict";
module.exports = window["wp"]["apiFetch"];

/***/ }),

/***/ "@wordpress/components":
/*!************************************!*\
  !*** external ["wp","components"] ***!
  \************************************/
/***/ (function(module) {

"use strict";
module.exports = window["wp"]["components"];

/***/ }),

/***/ "@wordpress/compose":
/*!*********************************!*\
  !*** external ["wp","compose"] ***!
  \*********************************/
/***/ (function(module) {

"use strict";
module.exports = window["wp"]["compose"];

/***/ }),

/***/ "@wordpress/element":
/*!*********************************!*\
  !*** external ["wp","element"] ***!
  \*********************************/
/***/ (function(module) {

"use strict";
module.exports = window["wp"]["element"];

/***/ }),

/***/ "@wordpress/html-entities":
/*!**************************************!*\
  !*** external ["wp","htmlEntities"] ***!
  \**************************************/
/***/ (function(module) {

"use strict";
module.exports = window["wp"]["htmlEntities"];

/***/ }),

/***/ "@wordpress/i18n":
/*!******************************!*\
  !*** external ["wp","i18n"] ***!
  \******************************/
/***/ (function(module) {

"use strict";
module.exports = window["wp"]["i18n"];

/***/ }),

/***/ "@wordpress/keycodes":
/*!**********************************!*\
  !*** external ["wp","keycodes"] ***!
  \**********************************/
/***/ (function(module) {

"use strict";
module.exports = window["wp"]["keycodes"];

/***/ }),

/***/ "@wordpress/primitives":
/*!************************************!*\
  !*** external ["wp","primitives"] ***!
  \************************************/
/***/ (function(module) {

"use strict";
module.exports = window["wp"]["primitives"];

/***/ }),

/***/ "@wordpress/url":
/*!*****************************!*\
  !*** external ["wp","url"] ***!
  \*****************************/
/***/ (function(module) {

"use strict";
module.exports = window["wp"]["url"];

/***/ }),

/***/ "./node_modules/@babel/runtime/helpers/esm/defineProperty.js":
/*!*******************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/esm/defineProperty.js ***!
  \*******************************************************************/
/***/ (function(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ _defineProperty; }
/* harmony export */ });
function _defineProperty(obj, key, value) {
  if (key in obj) {
    Object.defineProperty(obj, key, {
      value: value,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    obj[key] = value;
  }

  return obj;
}

/***/ }),

/***/ "./node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js":
/*!****************************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js ***!
  \****************************************************************************/
/***/ (function(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ _objectWithoutProperties; }
/* harmony export */ });
/* harmony import */ var _objectWithoutPropertiesLoose_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./objectWithoutPropertiesLoose.js */ "./node_modules/@babel/runtime/helpers/esm/objectWithoutPropertiesLoose.js");

function _objectWithoutProperties(source, excluded) {
  if (source == null) return {};
  var target = (0,_objectWithoutPropertiesLoose_js__WEBPACK_IMPORTED_MODULE_0__["default"])(source, excluded);
  var key, i;

  if (Object.getOwnPropertySymbols) {
    var sourceSymbolKeys = Object.getOwnPropertySymbols(source);

    for (i = 0; i < sourceSymbolKeys.length; i++) {
      key = sourceSymbolKeys[i];
      if (excluded.indexOf(key) >= 0) continue;
      if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue;
      target[key] = source[key];
    }
  }

  return target;
}

/***/ }),

/***/ "./node_modules/@babel/runtime/helpers/esm/objectWithoutPropertiesLoose.js":
/*!*********************************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/esm/objectWithoutPropertiesLoose.js ***!
  \*********************************************************************************/
/***/ (function(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ _objectWithoutPropertiesLoose; }
/* harmony export */ });
function _objectWithoutPropertiesLoose(source, excluded) {
  if (source == null) return {};
  var target = {};
  var sourceKeys = Object.keys(source);
  var key, i;

  for (i = 0; i < sourceKeys.length; i++) {
    key = sourceKeys[i];
    if (excluded.indexOf(key) >= 0) continue;
    target[key] = source[key];
  }

  return target;
}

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
// This entry need to be wrapped in an IIFE because it need to be in strict mode.
!function() {
"use strict";
/*!**********************!*\
  !*** ./src/admin.js ***!
  \**********************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _admin_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./admin.scss */ "./src/admin.scss");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _components_AddNewTemplateModal__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./components/AddNewTemplateModal */ "./src/components/AddNewTemplateModal.js");






const url = new URL(location.href);
const ID = url.searchParams.get('thim_post_id');
const TYPE = url.searchParams.get('thim_elementor_type');

function Index() {
  const [open, setOpen] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [modalType, setModalType] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const removeAddnew = document.querySelector('.page-title-action');
    const wpHeading = document.querySelector('.wp-heading-inline');
    removeAddnew && removeAddnew.remove();
    wpHeading && wpHeading.remove();

    function showModalHasChange() {
      if (location.hash === '#add_new') {
        setOpen(true);
        location.hash = '';
      }

      if (location.hash === '#edit_header_footer') {
        setModalType('edit_header_footer');
        setOpen(true);
        location.hash = '';
      }
    }

    showModalHasChange();
    window.addEventListener('hashchange', () => {
      showModalHasChange();
    }, false);
    return () => {
      window.removeEventListener('hashchange', () => {
        showModalHasChange();
      }, false);
    };
  }, []);
  return (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "thim-ekit"
  }, (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "thim-ekit__inner"
  }, (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.createElement)("h1", {
    className: "thim-ekit__heading"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Thim Elementor Templates', 'thim-elementor-kit')), (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.Button, {
    isPrimary: true,
    variant: "primary",
    onClick: () => {
      setModalType('');
      setOpen(!open);
    }
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Add new', 'thim-elementor-kit'))), (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", null, (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
    href: "https://thimpress.com/contact-us/",
    className: "thim-ekit__contact"
  }, (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    stroke: "currentColor"
  }, (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 2,
    d: "M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z"
  })), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Contact us', 'thim-elementor-kit')))), open && (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.createElement)(_components_AddNewTemplateModal__WEBPACK_IMPORTED_MODULE_4__["default"], {
    open: open,
    setOpen: setOpen,
    modalType: modalType,
    postID: ID || '',
    templateType: TYPE || ''
  }));
}

wp.element.render((0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.createElement)(Index, null), document.getElementById('thim-elementor-header'));
}();
/******/ })()
;
//# sourceMappingURL=admin.js.map