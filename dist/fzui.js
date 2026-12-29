(function webpackUniversalModuleDefinition(root, factory) {
	if(typeof exports === 'object' && typeof module === 'object')
		module.exports = factory();
	else if(typeof define === 'function' && define.amd)
		define([], factory);
	else if(typeof exports === 'object')
		exports["fzui"] = factory();
	else
		root["fzui"] = factory();
})(Object(typeof self !== "undefined" ? self : this), () => {
return /******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ 5703
(module, __unused_webpack_exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___ = __webpack_require__(1601);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(6314);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:inline-block;vertical-align:middle;box-sizing:border-box}:is(.avatar,.fz-avatar){box-sizing:border-box;--fz-avatar-pad: 7px 15px;--fz-avatar-size: 64px;--fz-avatar-cols: 64px auto;--fz-avatar-rows: 38px 26px;--fz-avatar-align: stretch;--fz-avatar-justify: start;--fz-avatar-text-align: left;--fz-avatar-row-gap: 0;--fz-avatar-max-w: none;--fz-avatar-img-row: 1 / 3;--fz-avatar-img-justify: auto;--fz-avatar-img-mb: 0;--fz-avatar-img-slotted-margin: 0;--fz-avatar-name-display: block;--fz-avatar-name-row: 1;--fz-avatar-name-col: 2;--fz-avatar-name-align: end;--fz-avatar-name-justify: auto;--fz-avatar-name-height: auto;--fz-avatar-name-font-size: 1.2em;--fz-avatar-name-lh: normal;--fz-avatar-name-margin: 10px 0 0 10px;--fz-avatar-name-slotted-display: block;--fz-avatar-name-valign: bottom;--fz-avatar-sub-display: block;--fz-avatar-sub-row: 2;--fz-avatar-sub-col: 2;--fz-avatar-sub-align: start;--fz-avatar-sub-justify: auto;--fz-avatar-sub-font-size: 0.9em;--fz-avatar-sub-margin: 0 0 0 10px;--fz-avatar-sub-lh: 24px;height:auto;padding:var(--fz-avatar-pad);display:inline-grid;grid-template-columns:var(--fz-avatar-cols);grid-template-rows:var(--fz-avatar-rows);align-items:var(--fz-avatar-align);justify-items:var(--fz-avatar-justify);text-align:var(--fz-avatar-text-align);row-gap:var(--fz-avatar-row-gap);width:max-content;max-width:var(--fz-avatar-max-w)}:is(.avatar,.fz-avatar) :is(slot[name=image],.avatar__image){display:block;width:var(--fz-avatar-size);height:var(--fz-avatar-size);min-width:var(--fz-avatar-size);max-width:var(--fz-avatar-size);min-height:var(--fz-avatar-size);max-height:var(--fz-avatar-size);border-radius:50%;grid-row:var(--fz-avatar-img-row);grid-column:1;justify-self:var(--fz-avatar-img-justify);margin-bottom:var(--fz-avatar-img-mb);overflow:hidden}:is(.avatar,.fz-avatar) :is(slot[name=image],.avatar__image)::slotted(*){display:block;width:var(--fz-avatar-size) !important;height:var(--fz-avatar-size) !important;min-width:var(--fz-avatar-size) !important;max-width:var(--fz-avatar-size) !important;min-height:var(--fz-avatar-size) !important;max-height:var(--fz-avatar-size) !important;object-fit:cover;border-radius:50%;grid-row:var(--fz-avatar-img-row);grid-column:1;margin:var(--fz-avatar-img-slotted-margin)}:is(.avatar,.fz-avatar) :is(slot[name=name],.avatar__name){display:var(--fz-avatar-name-display);align-items:center;grid-row:var(--fz-avatar-name-row);grid-column:var(--fz-avatar-name-col);align-self:var(--fz-avatar-name-align);justify-self:var(--fz-avatar-name-justify);height:var(--fz-avatar-name-height);font-size:var(--fz-avatar-name-font-size);font-weight:bold;line-height:var(--fz-avatar-name-lh);text-align:var(--fz-avatar-text-align)}:is(.avatar,.fz-avatar) :is(slot[name=name],.avatar__name)::slotted(*){margin:var(--fz-avatar-name-margin);display:var(--fz-avatar-name-slotted-display);align-items:center;vertical-align:var(--fz-avatar-name-valign);text-align:var(--fz-avatar-text-align);line-height:normal}:is(.avatar,.fz-avatar) :is(slot[name=subname],.avatar__subname){display:var(--fz-avatar-sub-display) !important;grid-row:var(--fz-avatar-sub-row);grid-column:var(--fz-avatar-sub-col);align-self:var(--fz-avatar-sub-align);justify-self:var(--fz-avatar-sub-justify);font-size:var(--fz-avatar-sub-font-size);color:#666;text-align:var(--fz-avatar-text-align)}:is(.avatar,.fz-avatar) :is(slot[name=subname],.avatar__subname)::slotted(*){display:var(--fz-avatar-sub-display) !important;margin:var(--fz-avatar-sub-margin);line-height:var(--fz-avatar-sub-lh);text-align:var(--fz-avatar-text-align)}:is(.avatar,.fz-avatar):is(.avatar--mini,.fz-avatar--mini,.mini,[mini],[size=mini]){--fz-avatar-pad: 3px 6px;--fz-avatar-size: 24px;--fz-avatar-cols: 24px auto;--fz-avatar-rows: 24px;--fz-avatar-align: center;--fz-avatar-justify: start;--fz-avatar-text-align: left;--fz-avatar-row-gap: 0;--fz-avatar-max-w: none;--fz-avatar-img-row: 1;--fz-avatar-img-justify: auto;--fz-avatar-img-mb: 0;--fz-avatar-img-slotted-margin: 0;--fz-avatar-name-display: flex;--fz-avatar-name-row: 1;--fz-avatar-name-col: 2;--fz-avatar-name-align: center;--fz-avatar-name-justify: auto;--fz-avatar-name-height: 100%;--fz-avatar-name-font-size: 0.85em;--fz-avatar-name-lh: 1;--fz-avatar-name-margin: 0 0 0 8px;--fz-avatar-name-slotted-display: inline-flex;--fz-avatar-name-valign: middle;--fz-avatar-sub-display: none}:is(.avatar,.fz-avatar):is(.avatar--small,.fz-avatar--small,.small,[small],[size=small]){--fz-avatar-pad: 5px 12px;--fz-avatar-size: 40px;--fz-avatar-cols: 40px auto;--fz-avatar-rows: 40px;--fz-avatar-align: center;--fz-avatar-justify: start;--fz-avatar-text-align: left;--fz-avatar-row-gap: 0;--fz-avatar-max-w: none;--fz-avatar-img-row: 1;--fz-avatar-img-justify: auto;--fz-avatar-img-mb: 0;--fz-avatar-img-slotted-margin: 0;--fz-avatar-name-display: flex;--fz-avatar-name-row: 1;--fz-avatar-name-col: 2;--fz-avatar-name-align: center;--fz-avatar-name-justify: auto;--fz-avatar-name-height: 100%;--fz-avatar-name-font-size: 1em;--fz-avatar-name-lh: 1;--fz-avatar-name-margin: 0 0 0 10px;--fz-avatar-name-slotted-display: inline-flex;--fz-avatar-name-valign: middle;--fz-avatar-sub-display: none}:is(.avatar,.fz-avatar):is(.avatar--default,.fz-avatar--default,.default,[default],[size=default],.avatar--normal,.fz-avatar--normal,.normal,[normal],[size=normal]){--fz-avatar-pad: 7px 15px;--fz-avatar-size: 64px;--fz-avatar-cols: 64px auto;--fz-avatar-rows: 38px 26px;--fz-avatar-align: stretch;--fz-avatar-justify: start;--fz-avatar-text-align: left;--fz-avatar-row-gap: 0;--fz-avatar-max-w: none;--fz-avatar-img-row: 1 / 3;--fz-avatar-img-justify: auto;--fz-avatar-img-mb: 0;--fz-avatar-img-slotted-margin: 0;--fz-avatar-name-display: block;--fz-avatar-name-row: 1;--fz-avatar-name-col: 2;--fz-avatar-name-align: end;--fz-avatar-name-justify: auto;--fz-avatar-name-height: auto;--fz-avatar-name-font-size: 1.2em;--fz-avatar-name-lh: normal;--fz-avatar-name-margin: 10px 0 0 10px;--fz-avatar-name-slotted-display: block;--fz-avatar-name-valign: bottom;--fz-avatar-sub-display: block;--fz-avatar-sub-row: 2;--fz-avatar-sub-col: 2;--fz-avatar-sub-align: start;--fz-avatar-sub-justify: auto;--fz-avatar-sub-font-size: 0.9em;--fz-avatar-sub-margin: 0 0 0 10px;--fz-avatar-sub-lh: 24px}:is(.avatar,.fz-avatar):is(.avatar--large,.fz-avatar--large,.large,[large],[size=large]){--fz-avatar-pad: 10px 18px;--fz-avatar-size: 96px;--fz-avatar-cols: minmax(96px, auto);--fz-avatar-rows: auto auto auto;--fz-avatar-align: center;--fz-avatar-justify: center;--fz-avatar-text-align: center;--fz-avatar-row-gap: 4px;--fz-avatar-max-w: 100%;--fz-avatar-img-row: 1;--fz-avatar-img-justify: center;--fz-avatar-img-mb: 6px;--fz-avatar-img-slotted-margin: 0 auto;--fz-avatar-name-display: block;--fz-avatar-name-row: 2;--fz-avatar-name-col: 1;--fz-avatar-name-align: center;--fz-avatar-name-justify: center;--fz-avatar-name-height: auto;--fz-avatar-name-font-size: 1.3em;--fz-avatar-name-lh: normal;--fz-avatar-name-margin: 0;--fz-avatar-name-slotted-display: block;--fz-avatar-name-valign: baseline;--fz-avatar-sub-display: block;--fz-avatar-sub-row: 3;--fz-avatar-sub-col: 1;--fz-avatar-sub-align: center;--fz-avatar-sub-justify: center;--fz-avatar-sub-font-size: 0.95em;--fz-avatar-sub-margin: 0;--fz-avatar-sub-lh: 1.4}:is(.avatar,.fz-avatar):is(.avatar--mega,.fz-avatar--mega,.mega,[mega],[size=mega]){--fz-avatar-pad: 12px 24px;--fz-avatar-size: 128px;--fz-avatar-cols: minmax(128px, auto);--fz-avatar-rows: auto auto auto;--fz-avatar-align: center;--fz-avatar-justify: center;--fz-avatar-text-align: center;--fz-avatar-row-gap: 6px;--fz-avatar-max-w: 100%;--fz-avatar-img-row: 1;--fz-avatar-img-justify: center;--fz-avatar-img-mb: 8px;--fz-avatar-img-slotted-margin: 0 auto;--fz-avatar-name-display: block;--fz-avatar-name-row: 2;--fz-avatar-name-col: 1;--fz-avatar-name-align: center;--fz-avatar-name-justify: center;--fz-avatar-name-height: auto;--fz-avatar-name-font-size: 1.6em;--fz-avatar-name-lh: normal;--fz-avatar-name-margin: 0;--fz-avatar-name-slotted-display: block;--fz-avatar-name-valign: baseline;--fz-avatar-sub-display: block;--fz-avatar-sub-row: 3;--fz-avatar-sub-col: 1;--fz-avatar-sub-align: center;--fz-avatar-sub-justify: center;--fz-avatar-sub-font-size: 1.1em;--fz-avatar-sub-margin: 0;--fz-avatar-sub-lh: 1.4}:host(.avatar--mini) .avatar,:host(.fz-avatar--mini) .avatar,:host(.mini) .avatar,:host([mini]) .avatar,:host([size=mini]) .avatar{--fz-avatar-pad: 3px 6px;--fz-avatar-size: 24px;--fz-avatar-cols: 24px auto;--fz-avatar-rows: 24px;--fz-avatar-align: center;--fz-avatar-justify: start;--fz-avatar-text-align: left;--fz-avatar-row-gap: 0;--fz-avatar-max-w: none;--fz-avatar-img-row: 1;--fz-avatar-img-justify: auto;--fz-avatar-img-mb: 0;--fz-avatar-img-slotted-margin: 0;--fz-avatar-name-display: flex;--fz-avatar-name-row: 1;--fz-avatar-name-col: 2;--fz-avatar-name-align: center;--fz-avatar-name-justify: auto;--fz-avatar-name-height: 100%;--fz-avatar-name-font-size: 0.85em;--fz-avatar-name-lh: 1;--fz-avatar-name-margin: 0 0 0 8px;--fz-avatar-name-slotted-display: inline-flex;--fz-avatar-name-valign: middle;--fz-avatar-sub-display: none}:host(.avatar--small) .avatar,:host(.fz-avatar--small) .avatar,:host(.small) .avatar,:host([small]) .avatar,:host([size=small]) .avatar{--fz-avatar-pad: 5px 12px;--fz-avatar-size: 40px;--fz-avatar-cols: 40px auto;--fz-avatar-rows: 40px;--fz-avatar-align: center;--fz-avatar-justify: start;--fz-avatar-text-align: left;--fz-avatar-row-gap: 0;--fz-avatar-max-w: none;--fz-avatar-img-row: 1;--fz-avatar-img-justify: auto;--fz-avatar-img-mb: 0;--fz-avatar-img-slotted-margin: 0;--fz-avatar-name-display: flex;--fz-avatar-name-row: 1;--fz-avatar-name-col: 2;--fz-avatar-name-align: center;--fz-avatar-name-justify: auto;--fz-avatar-name-height: 100%;--fz-avatar-name-font-size: 1em;--fz-avatar-name-lh: 1;--fz-avatar-name-margin: 0 0 0 10px;--fz-avatar-name-slotted-display: inline-flex;--fz-avatar-name-valign: middle;--fz-avatar-sub-display: none}:host(.avatar--default) .avatar,:host(.fz-avatar--default) .avatar,:host(.default) .avatar,:host([default]) .avatar,:host([size=default]) .avatar,:host(.avatar--normal) .avatar,:host(.fz-avatar--normal) .avatar,:host(.normal) .avatar,:host([normal]) .avatar,:host([size=normal]) .avatar{--fz-avatar-pad: 7px 15px;--fz-avatar-size: 64px;--fz-avatar-cols: 64px auto;--fz-avatar-rows: 38px 26px;--fz-avatar-align: stretch;--fz-avatar-justify: start;--fz-avatar-text-align: left;--fz-avatar-row-gap: 0;--fz-avatar-max-w: none;--fz-avatar-img-row: 1 / 3;--fz-avatar-img-justify: auto;--fz-avatar-img-mb: 0;--fz-avatar-img-slotted-margin: 0;--fz-avatar-name-display: block;--fz-avatar-name-row: 1;--fz-avatar-name-col: 2;--fz-avatar-name-align: end;--fz-avatar-name-justify: auto;--fz-avatar-name-height: auto;--fz-avatar-name-font-size: 1.2em;--fz-avatar-name-lh: normal;--fz-avatar-name-margin: 10px 0 0 10px;--fz-avatar-name-slotted-display: block;--fz-avatar-name-valign: bottom;--fz-avatar-sub-display: block;--fz-avatar-sub-row: 2;--fz-avatar-sub-col: 2;--fz-avatar-sub-align: start;--fz-avatar-sub-justify: auto;--fz-avatar-sub-font-size: 0.9em;--fz-avatar-sub-margin: 0 0 0 10px;--fz-avatar-sub-lh: 24px}:host(.avatar--large) .avatar,:host(.fz-avatar--large) .avatar,:host(.large) .avatar,:host([large]) .avatar,:host([size=large]) .avatar{--fz-avatar-pad: 10px 18px;--fz-avatar-size: 96px;--fz-avatar-cols: minmax(96px, auto);--fz-avatar-rows: auto auto auto;--fz-avatar-align: center;--fz-avatar-justify: center;--fz-avatar-text-align: center;--fz-avatar-row-gap: 4px;--fz-avatar-max-w: 100%;--fz-avatar-img-row: 1;--fz-avatar-img-justify: center;--fz-avatar-img-mb: 6px;--fz-avatar-img-slotted-margin: 0 auto;--fz-avatar-name-display: block;--fz-avatar-name-row: 2;--fz-avatar-name-col: 1;--fz-avatar-name-align: center;--fz-avatar-name-justify: center;--fz-avatar-name-height: auto;--fz-avatar-name-font-size: 1.3em;--fz-avatar-name-lh: normal;--fz-avatar-name-margin: 0;--fz-avatar-name-slotted-display: block;--fz-avatar-name-valign: baseline;--fz-avatar-sub-display: block;--fz-avatar-sub-row: 3;--fz-avatar-sub-col: 1;--fz-avatar-sub-align: center;--fz-avatar-sub-justify: center;--fz-avatar-sub-font-size: 0.95em;--fz-avatar-sub-margin: 0;--fz-avatar-sub-lh: 1.4}:host(.avatar--mega) .avatar,:host(.fz-avatar--mega) .avatar,:host(.mega) .avatar,:host([mega]) .avatar,:host([size=mega]) .avatar{--fz-avatar-pad: 12px 24px;--fz-avatar-size: 128px;--fz-avatar-cols: minmax(128px, auto);--fz-avatar-rows: auto auto auto;--fz-avatar-align: center;--fz-avatar-justify: center;--fz-avatar-text-align: center;--fz-avatar-row-gap: 6px;--fz-avatar-max-w: 100%;--fz-avatar-img-row: 1;--fz-avatar-img-justify: center;--fz-avatar-img-mb: 8px;--fz-avatar-img-slotted-margin: 0 auto;--fz-avatar-name-display: block;--fz-avatar-name-row: 2;--fz-avatar-name-col: 1;--fz-avatar-name-align: center;--fz-avatar-name-justify: center;--fz-avatar-name-height: auto;--fz-avatar-name-font-size: 1.6em;--fz-avatar-name-lh: normal;--fz-avatar-name-margin: 0;--fz-avatar-name-slotted-display: block;--fz-avatar-name-valign: baseline;--fz-avatar-sub-display: block;--fz-avatar-sub-row: 3;--fz-avatar-sub-col: 1;--fz-avatar-sub-align: center;--fz-avatar-sub-justify: center;--fz-avatar-sub-font-size: 1.1em;--fz-avatar-sub-margin: 0;--fz-avatar-sub-lh: 1.4}`, ""]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___;


/***/ },

/***/ 4747
(module, __unused_webpack_exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___ = __webpack_require__(1601);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(6314);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:inline-flex;vertical-align:middle;box-sizing:border-box;font-family:inherit;line-height:1}:host([hidden]),:host([data-hidden]){display:none}*,*::before,*::after{box-sizing:border-box}@keyframes fz-badge-pulse{0%{box-shadow:0 0 0 0 var(--fz-badge-pulse-color, rgba(33, 173, 211, 0.55))}70%{box-shadow:0 0 0 6px rgba(33,173,211,0)}100%{box-shadow:0 0 0 0 rgba(33,173,211,0)}}.badge{display:inline-flex;align-items:center;justify-content:center;gap:.35em;min-width:var(--fz-badge-min-width, auto);padding:var(--fz-badge-padding, 0.25em 0.65em);font-size:var(--fz-badge-font-size, 12px);font-weight:var(--fz-badge-font-weight, 600);line-height:var(--fz-badge-line-height, 1.25);letter-spacing:.01em;white-space:nowrap;font-variant-numeric:tabular-nums;background-color:var(--fz-badge-bg, #21add3);color:var(--fz-badge-color, #ffffff);border:var(--fz-badge-border-width, 1px) solid var(--fz-badge-border-color, transparent);border-radius:var(--fz-badge-border-radius, 999px);box-shadow:var(--fz-badge-box-shadow, none);transition:background-color .15s ease,color .15s ease,border-color .15s ease,opacity .15s ease,transform .15s ease}.badge--numeric{min-width:1.75em;padding-inline:.45em}.badge__dot{display:none;width:var(--fz-badge-dot-size, 0.55em);height:var(--fz-badge-dot-size, 0.55em);border-radius:50%;background-color:var(--fz-badge-dot-color, currentColor);flex-shrink:0;position:relative}.badge--has-dot .badge__dot{display:inline-block}.badge--dot-only{width:var(--fz-badge-standalone-dot-size, 10px);height:var(--fz-badge-standalone-dot-size, 10px);min-width:0;padding:0;border-radius:50%;background-color:var(--fz-badge-dot-bg, var(--fz-badge-bg, #21add3));border:var(--fz-badge-dot-border, none)}.badge--dot-only .badge__dot,.badge--dot-only .badge__icon,.badge--dot-only .badge__label,.badge--dot-only .badge__close{display:none !important}.badge__icon{display:inline-flex;align-items:center;justify-content:center;line-height:1;flex-shrink:0}.badge__icon--empty{display:none}.badge__label{display:inline-flex;align-items:center;line-height:inherit}.badge__value{display:none;line-height:inherit}.badge__value--visible{display:inline}.badge__close{display:none;align-items:center;justify-content:center;flex-shrink:0;padding:.1em;margin-inline-end:-0.2em;border:none;background:rgba(0,0,0,0);color:currentColor;opacity:.72;border-radius:999px;cursor:pointer;line-height:1;transition:opacity .15s ease,background-color .15s ease}.badge__close:hover{opacity:1;background-color:rgba(0,0,0,.12)}.badge__close:focus-visible{outline:2px solid currentColor;outline-offset:1px}.badge__close svg{display:block;width:1em;height:1em}::slotted([slot=icon]){display:inline-flex;align-items:center;font-size:1.15em;line-height:1}:host(:is([interactive],[clickable],.interactive,.clickable)) .badge{cursor:pointer;user-select:none}:host(:is([interactive],[clickable],.interactive,.clickable)) .badge:hover{filter:brightness(0.95)}:host(:is([closable],[removable],[dismissible])) .badge__close{display:inline-flex}:host(:is([pulse],.pulse,.fz-badge--pulse)) .badge--dot-only,:host(:is([pulse],.pulse,.fz-badge--pulse)) .badge--has-dot .badge__dot{animation:fz-badge-pulse 1.8s ease-out infinite}@media(prefers-reduced-motion: reduce){.badge,.badge__close,.badge--dot-only,.badge--has-dot .badge__dot{animation:none !important;transition:none !important}}@media(forced-colors: active){.badge{border:1px solid CanvasText}}`, ""]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___;


/***/ },

/***/ 7706
(module, __unused_webpack_exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___ = __webpack_require__(1601);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(6314);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:inline-flex;align-items:center;box-sizing:border-box;min-width:0}*,*::before,*::after{box-sizing:border-box}.breadcrumb-item{display:inline-flex;align-items:center;min-width:0;color:inherit}.breadcrumb-item::before{content:none}:host(:not(:first-child)) .breadcrumb-item::before{content:var(--fz-breadcrumb-separator, "/") / "";display:inline-flex;align-items:center;align-self:center;font-size:var(--fz-breadcrumb-separator-size, 1.6em);font-weight:var(--fz-breadcrumb-separator-weight, 200);color:var(--fz-breadcrumb-separator-color, rgb(60.8235294118%, 85.5294117647%, 92.2352941176%));margin-inline:var(--fz-breadcrumb-separator-margin, 0.2rem);user-select:none;flex-shrink:0;line-height:1;transform:translateY(-0.04em)}.breadcrumb-item__link,::slotted(a){display:inline-flex;align-items:center;gap:.3em;color:var(--fz-breadcrumb-link-color, rgb(39.0588235294%, 77.4901960784%, 87.9215686275%));text-decoration:var(--fz-breadcrumb-link-decoration, none);text-underline-offset:.2em;border-radius:var(--fz-breadcrumb-item-radius, 5px);padding:var(--fz-breadcrumb-item-padding, 0.15em 0.35em);transition:color .15s ease,background-color .15s ease;white-space:nowrap;cursor:pointer}.breadcrumb-item__link:hover,::slotted(a):hover{color:var(--fz-breadcrumb-link-hover-color, rgb(6.1788813886%, 32.3923175828%, 39.5073931212%));text-decoration:underline;background-color:var(--fz-breadcrumb-link-hover-bg, rgb(84.3294117647%, 94.2117647059%, 96.8941176471%))}.breadcrumb-item__link:focus-visible,::slotted(a):focus-visible{position:relative;z-index:1;outline:2px solid var(--fz-breadcrumb-focus-color, #21add3);outline-offset:var(--fz-breadcrumb-focus-offset, 2px);text-decoration:underline}:host(:is([current],[data-auto-current])) .breadcrumb-item__link,:host(:is([current],[data-auto-current])) ::slotted(a){color:var(--fz-breadcrumb-current-color, rgb(6.1788813886%, 32.3923175828%, 39.5073931212%));font-weight:var(--fz-breadcrumb-current-weight, 600);text-decoration:none;cursor:default}:host(:is([current],[data-auto-current])) .breadcrumb-item__link:hover,:host(:is([current],[data-auto-current])) ::slotted(a):hover{color:var(--fz-breadcrumb-current-color, rgb(6.1788813886%, 32.3923175828%, 39.5073931212%));background-color:rgba(0,0,0,0);text-decoration:none}slot[name=icon]{display:inline-flex;align-items:center;justify-content:center;line-height:1}::slotted([slot=icon]){display:inline-flex;align-items:center;justify-content:center;font-size:1.15em;line-height:1}:host([data-variant=bar]) .breadcrumb-item{height:100%}:host([data-variant=bar]) .breadcrumb-item__link,:host([data-variant=bar]) ::slotted(a){padding:var(--fz-breadcrumb-bar-item-padding, 0.45em 0.85em);border-radius:0}:host([data-variant=bar]) .breadcrumb-item__link:hover,:host([data-variant=bar]) ::slotted(a):hover{background-color:var(--fz-breadcrumb-bar-hover-bg, rgba(0, 0, 0, 0.04))}:host([data-variant=bar]) .breadcrumb-item__link:focus-visible,:host([data-variant=bar]) ::slotted(a):focus-visible{outline-offset:-2px}:host([data-variant=bar]:not(:first-child)) .breadcrumb-item::before{margin-inline:0;padding-inline-start:.45rem}:host([data-variant=bar]:first-child) .breadcrumb-item__link,:host([data-variant=bar]:first-child) ::slotted(a){border-start-start-radius:var(--fz-breadcrumb-border-radius, 3px);border-end-start-radius:var(--fz-breadcrumb-border-radius, 3px)}:host([data-variant=bar]:last-child) .breadcrumb-item__link,:host([data-variant=bar]:last-child) ::slotted(a){border-start-end-radius:var(--fz-breadcrumb-border-radius, 3px);border-end-end-radius:var(--fz-breadcrumb-border-radius, 3px)}:host([data-variant=bar]:is([current],[data-auto-current])){background-color:var(--fz-breadcrumb-bar-current-bg, rgb(84.3294117647%, 94.2117647059%, 96.8941176471%))}:host([data-variant=bar]:is([current],[data-auto-current])) .breadcrumb-item__link,:host([data-variant=bar]:is([current],[data-auto-current])) ::slotted(a){background-color:var(--fz-breadcrumb-bar-current-bg, rgb(84.3294117647%, 94.2117647059%, 96.8941176471%))}:host([data-variant=bar]:is([current],[data-auto-current])) .breadcrumb-item__link:hover,:host([data-variant=bar]:is([current],[data-auto-current])) ::slotted(a):hover{background-color:var(--fz-breadcrumb-bar-current-bg, rgb(84.3294117647%, 94.2117647059%, 96.8941176471%))}@container (max-width: 420px){:host([data-variant=bar]){display:flex;width:100%}:host([data-variant=bar]) .breadcrumb-item{width:100%}:host([data-variant=bar]) .breadcrumb-item__link,:host([data-variant=bar]) ::slotted(a){flex:1 1 auto;padding:.35em .75em;border-radius:0}:host([data-variant=bar]:not(:first-child)){border-block-start:1px solid var(--fz-breadcrumb-bar-border, #dbdbdb)}:host([data-variant=bar]:not(:first-child)) .breadcrumb-item::before{display:inline-block;transform:rotate(90deg)}}:host([data-variant=pills]) .breadcrumb-item__link,:host([data-variant=pills]) ::slotted(a){padding:.25em .75em;border-radius:999px;background-color:rgba(0,0,0,0)}:host([data-variant=pills]) .breadcrumb-item__link:hover,:host([data-variant=pills]) ::slotted(a):hover{background-color:var(--fz-breadcrumb-pill-hover-bg, rgb(93.0352941176%, 97.4274509804%, 98.6196078431%));text-decoration:none}:host([data-variant=pills]:is([current],[data-auto-current])) .breadcrumb-item__link,:host([data-variant=pills]:is([current],[data-auto-current])) ::slotted(a){background-color:var(--fz-breadcrumb-pill-current-bg, rgb(84.3294117647%, 94.2117647059%, 96.8941176471%));color:var(--fz-breadcrumb-pill-current-color, rgb(6.1788813886%, 32.3923175828%, 39.5073931212%))}:host([data-variant=pills]:is([current],[data-auto-current])) .breadcrumb-item__link:hover,:host([data-variant=pills]:is([current],[data-auto-current])) ::slotted(a):hover{background-color:var(--fz-breadcrumb-pill-current-bg, rgb(84.3294117647%, 94.2117647059%, 96.8941176471%));color:var(--fz-breadcrumb-pill-current-color, rgb(6.1788813886%, 32.3923175828%, 39.5073931212%))}@media(forced-colors: active){:host(:is([current],[data-auto-current])) .breadcrumb-item__link,:host(:is([current],[data-auto-current])) ::slotted(a){text-decoration:underline}:host([data-variant=pills]) .breadcrumb-item__link,:host([data-variant=pills]) ::slotted(a){border:1px solid LinkText}:host([data-variant=pills]:is([current],[data-auto-current])) .breadcrumb-item__link,:host([data-variant=pills]:is([current],[data-auto-current])) ::slotted(a){border:1px solid CanvasText}}`, ""]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___;


/***/ },

/***/ 9827
(module, __unused_webpack_exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___ = __webpack_require__(1601);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(6314);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:block;box-sizing:border-box;font-family:inherit}*,*::before,*::after{box-sizing:border-box}.breadcrumb{display:block;width:100%;font-size:var(--fz-breadcrumb-font-size, 1.35em);line-height:var(--fz-breadcrumb-line-height, 1.3);color:var(--fz-breadcrumb-text-color, #494949)}.breadcrumb__list{display:flex;flex-wrap:wrap;align-items:center;gap:var(--fz-breadcrumb-gap, 0.1rem);list-style:none;margin:0;padding:0}:host(:is([bar],[variant=bar],.bar,.fz-breadcrumb--bar)){container-type:inline-size}:host(:is([bar],[variant=bar],.bar,.fz-breadcrumb--bar)) .breadcrumb{display:inline-block;max-width:100%;background-color:var(--fz-breadcrumb-bar-bg, #f8fafc);border:1px solid var(--fz-breadcrumb-bar-border, #dbdbdb);border-radius:var(--fz-breadcrumb-border-radius, 3px);box-shadow:var(--fz-breadcrumb-box-shadow, none);overflow:clip}:host(:is([bar],[variant=bar],.bar,.fz-breadcrumb--bar)) .breadcrumb__list{flex-wrap:nowrap;gap:0}@container (max-width: 420px){:host(:is([bar],[variant=bar],.bar,.fz-breadcrumb--bar)) .breadcrumb{display:block;border-radius:var(--fz-breadcrumb-bar-stacked-radius, 6px)}:host(:is([bar],[variant=bar],.bar,.fz-breadcrumb--bar)) .breadcrumb__list{flex-direction:column;align-items:stretch}}:host(:is([pills],[variant=pills],.pills,.fz-breadcrumb--pills)) .breadcrumb__list{gap:var(--fz-breadcrumb-gap, 0.35rem)}@media(forced-colors: active){:host(:is([bar],[variant=bar],.bar,.fz-breadcrumb--bar)) .breadcrumb{border:1px solid CanvasText}}`, ""]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___;


/***/ },

/***/ 3779
(module, __unused_webpack_exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___ = __webpack_require__(1601);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(6314);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:block;box-sizing:border-box;position:relative;z-index:var(--callout-z-index, 1000)}*,*::before,*::after{box-sizing:border-box}.callout{display:flex;align-items:center;gap:.75em;padding:var(--callout-padding, 0.9em 1.2em);background-color:var(--callout-bg-color, #ffffff);border:var(--callout-border-width, 1px) var(--callout-border-style, solid) var(--callout-border-color, #e2e8f0);border-radius:var(--callout-border-radius, 3px);box-shadow:var(--callout-box-shadow, 1.2px 1.2px 4px rgba(0, 0, 0, 0.15));color:var(--callout-body-color, #1e293b);box-sizing:border-box;position:relative;z-index:var(--callout-z-index, 1000);font-family:inherit;line-height:var(--callout-line-height, 1.5);font-size:var(--callout-font-size, 0.95rem);transition:background-color .15s ease,border-color .15s ease,color .15s ease}.callout__icon{flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;align-self:center;color:var(--callout-icon-color, var(--callout-accent-color, #21add3));line-height:1;margin-top:0}.callout__icon svg{display:block;width:20px;height:20px}.callout__content{flex:1 1 auto;min-width:0}.callout__title{display:block}.callout__body{display:block}.callout__actions{display:flex;align-items:center;justify-content:center;align-self:center;gap:.5em;flex-shrink:0;margin-left:auto}.callout__close{display:none;align-items:center;justify-content:center;align-self:center;background:rgba(0,0,0,0);border:none;padding:.25em;cursor:pointer;color:var(--callout-body-color, #1e293b);opacity:.6;border-radius:3px;line-height:1;transition:opacity .15s ease,background-color .15s ease}.callout__close:hover{opacity:1;background-color:rgba(0,0,0,.08)}.callout__close svg{display:block}:host([closable]) .callout__close,:host([dismissible]) .callout__close{display:inline-flex}:host([no-icon]) .callout__icon{display:none}slot[name=title]{display:block}slot:not([name]){display:block}[slot=title]:empty{display:none}::slotted([slot=title]){display:block;color:var(--callout-title-color, #1a1a1a);font-size:var(--callout-title-font-size, 1em);font-weight:var(--callout-title-font-weight, 700);line-height:1.3;margin-bottom:var(--callout-title-margin-bottom, 0.25em)}::slotted(:not([slot=title]):not([slot=icon]):not([slot=action])){color:var(--callout-body-color, #1e293b);font-size:var(--callout-body-font-size, 0.95em);line-height:1.5}::slotted([slot=icon]){display:inline-flex;align-items:center;justify-content:center;align-self:center;color:var(--callout-icon-color, var(--callout-accent-color, #21add3))}`, ""]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___;


/***/ },

/***/ 9568
(module, __unused_webpack_exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___ = __webpack_require__(1601);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(6314);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:block}.card{display:flex;flex-direction:var(--card-flex-direction, column);border:var(--card-border, 1px solid #ccc);border-color:var(--card-border-color, #ccc);box-shadow:var(--card-box-shadow, 2px 2px 4px rgba(0, 0, 0, 0.1));border-radius:var(--card-border-radius, 4px);background-color:var(--card-background-color, #fff);color:var(--card-body-color, #4a4a4a);line-height:1.1em;font-family:inherit;overflow:hidden;height:100%;slot[name=image]{display:block;width:var(--card-image-width, 100%);height:var(--card-image-height, auto);order:var(--card-image-order, 0);padding:var(--card-image-calculated-padding, 0);box-sizing:border-box;flex-shrink:0}slot[name=title]{display:block}slot:not([name]){display:block}[slot=title]:empty{display:none}.card__body{display:flex;flex-direction:column;flex:1 1 auto;padding:var(--card-body-calculated-padding, var(--card-padding, 1.25em));order:1}}::slotted([slot=image]),::slotted(.fz-card__image){display:block;width:100%;height:100%;object-fit:var(--card-image-object-fit, cover);border-radius:var(--card-image-border-radius, var(--card-border-radius, 4px));box-sizing:border-box}::slotted([slot=title]){display:block;color:var(--card-title-color, #1a1a1a);font-size:var(--card-title-font-size, 1em);font-weight:var(--card-title-font-weight, 700);letter-spacing:-0.01em;margin-bottom:var(--card-title-margin-bottom, 0.3em)}::slotted(:not([slot=title]):not([slot=image])){color:var(--card-body-color, #4a4a4a);font-size:var(--card-body-font-size, 1em);font-weight:var(--card-body-font-weight, 400);line-height:1.5}`, ""]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___;


/***/ },

/***/ 2467
(module, __unused_webpack_exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___ = __webpack_require__(1601);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(6314);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:block;width:100%;box-sizing:border-box;font-family:inherit;position:relative}*,*::before,*::after{box-sizing:border-box}.combobox{position:relative;width:100%}.combobox__control{display:flex;align-items:center;gap:.25rem;min-height:var(--fz-combobox-height, 34px);padding:2px 5px;background-color:var(--fz-combobox-bg, #ffffff);border:1px solid var(--fz-combobox-border-color, #dbdbdb);border-radius:var(--fz-combobox-border-radius, 3px);box-shadow:var(--fz-combobox-control-shadow, inset 1px 1px 3px rgba(143, 143, 143, 0.2));cursor:text;transition:border-color .15s ease}.combobox__control:focus-within{border-color:var(--fz-combobox-focus-border-color, #6cd0ec)}:host([disabled]) .combobox__control{background-color:#f3f4f6;cursor:not-allowed;opacity:.65}.combobox__values{display:flex;flex-wrap:wrap;align-items:center;gap:.25rem;flex:1 1 auto;min-width:0}.combobox__chip{display:inline-flex;align-items:center;gap:.25rem;padding:.15em .45em;font-size:calc(var(--fz-combobox-font-size, 14px)*.85);line-height:1.3;background-color:var(--fz-combobox-chip-bg, rgba(33, 173, 211, 0.14));color:var(--fz-combobox-chip-color, #167a96);border-radius:3px;max-width:100%}.combobox__chip-text{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.combobox__chip-remove{display:inline-flex;align-items:center;justify-content:center;border:none;background:rgba(0,0,0,0);color:inherit;opacity:.7;padding:0;cursor:pointer;line-height:1;border-radius:2px}.combobox__chip-remove:hover{opacity:1;background-color:rgba(0,0,0,.1)}.combobox__input{flex:1 1 60px;min-width:60px;width:100%;border:none;outline:none;background:rgba(0,0,0,0);color:var(--fz-combobox-text-color, #242424);font-family:inherit;font-size:var(--fz-combobox-font-size, 14px);line-height:1.4;padding:2px 3px}.combobox__input::placeholder{color:#a0a0a0}.combobox__input:disabled{cursor:not-allowed}.combobox__actions{display:inline-flex;align-items:center;gap:2px;flex-shrink:0}.combobox__clear,.combobox__caret{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;padding:0;border:none;background:rgba(0,0,0,0);color:#6d6d6d;border-radius:3px;cursor:pointer;transition:color .15s ease,background-color .15s ease,transform .15s ease}.combobox__clear:hover:not(:disabled),.combobox__caret:hover:not(:disabled){color:#242424;background-color:rgba(0,0,0,.06)}.combobox__clear:disabled,.combobox__caret:disabled{cursor:not-allowed;opacity:.5}.combobox__clear{display:none}.combobox__clear--visible{display:inline-flex}.combobox--open .combobox__caret{transform:rotate(180deg)}.combobox__listbox{position:absolute;top:calc(100% + 4px);left:0;right:0;z-index:var(--fz-combobox-z-index, 1000);max-height:var(--fz-combobox-max-height, 240px);overflow-y:auto;margin:0;padding:4px 0;list-style:none;background-color:var(--fz-combobox-bg, #ffffff);border:1px solid var(--fz-combobox-border-color, #dbdbdb);border-radius:var(--fz-combobox-border-radius, 3px);box-shadow:var(--fz-combobox-box-shadow, 3.6px 3.6px 12px rgba(0, 0, 0, 0.18));display:none}.combobox--open .combobox__listbox{display:block}.combobox__group-label{padding:6px 10px 3px;font-size:.72rem;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:#6d6d6d;user-select:none}.combobox__option{display:flex;align-items:center;justify-content:space-between;gap:.5rem;padding:7px 10px;font-size:var(--fz-combobox-font-size, 14px);color:var(--fz-combobox-text-color, #242424);cursor:pointer;transition:background-color .1s ease,color .1s ease}.combobox__option--highlighted{background-color:var(--fz-combobox-hover-bg, rgba(33, 173, 211, 0.12));color:var(--fz-combobox-hover-color, #167a96)}.combobox__option--selected{font-weight:600;color:var(--fz-combobox-active-color, #167a96)}.combobox__option--disabled{color:#b6b6b6;cursor:not-allowed;pointer-events:none}.combobox__check{display:inline-flex;align-items:center;flex-shrink:0;opacity:0;color:var(--fz-combobox-focus-color, #21add3)}.combobox__option--selected .combobox__check{opacity:1}.combobox__empty{padding:12px 10px;text-align:center;font-size:calc(var(--fz-combobox-font-size, 14px)*.9);color:#6d6d6d}.combobox__source{display:none}@media(forced-colors: active){.combobox__control,.combobox__listbox{border:1px solid CanvasText}.combobox__option--highlighted{outline:1px solid Highlight}}`, ""]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___;


/***/ },

/***/ 9009
(module, __unused_webpack_exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___ = __webpack_require__(1601);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(6314);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:contents}*,*::before,*::after{box-sizing:border-box}@keyframes fz-dialog-in{from{opacity:0;transform:translateY(8px) scale(0.98)}to{opacity:1;transform:translateY(0) scale(1)}}@keyframes fz-dialog-out{from{opacity:1;transform:translateY(0) scale(1)}to{opacity:0;transform:translateY(8px) scale(0.98)}}@keyframes fz-backdrop-in{from{opacity:0}to{opacity:1}}@keyframes fz-backdrop-out{from{opacity:1}to{opacity:0}}@keyframes fz-dialog-shake{0%,100%{transform:translateX(0)}20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}dialog.dialog{padding:0;border:none;background:rgba(0,0,0,0);color:inherit;overflow:visible;max-width:calc(100vw - 2rem);max-height:calc(100dvh - 2rem);width:var(--fz-dialog-width, 520px);margin:auto;font-family:inherit}dialog.dialog:focus{outline:none}dialog.dialog[open]{animation:fz-dialog-in .18s ease-out}dialog.dialog[open]::backdrop{animation:fz-backdrop-in .18s ease-out}dialog.dialog.dialog--closing{animation:fz-dialog-out .16s ease-in forwards;pointer-events:none}dialog.dialog.dialog--closing::backdrop{animation:fz-backdrop-out .16s ease-in forwards}dialog.dialog::backdrop{background:var(--fz-dialog-backdrop, rgba(15, 23, 42, 0.55));backdrop-filter:var(--fz-dialog-backdrop-filter, blur(2px))}:host(:is([top],.top,.fz-dialog--top,[placement=top])) dialog.dialog{margin-top:var(--fz-dialog-top-offset, 5vh);margin-bottom:auto}:host(:is([full],[fullscreen],.full,.fullscreen,.fz-dialog--full,.fz-dialog--fullscreen,[size=full],[size=fullscreen])) dialog.dialog{width:calc(100vw - 2rem);max-width:none;height:calc(100dvh - 2rem)}:host(:is([full],[fullscreen],.full,.fullscreen,.fz-dialog--full,.fz-dialog--fullscreen,[size=full],[size=fullscreen])) .dialog__surface{height:100%}.dialog__surface{display:flex;flex-direction:column;width:100%;max-height:calc(100dvh - 2rem);overflow:hidden;background-color:var(--fz-dialog-bg, #ffffff);color:var(--fz-dialog-body-color, #1e293b);border:var(--fz-dialog-border-width, 1px) solid var(--fz-dialog-border-color, #dbdbdb);border-top:var(--fz-dialog-accent-bar, var(--fz-dialog-border-width, 1px) solid var(--fz-dialog-border-color, #dbdbdb));border-radius:var(--fz-dialog-border-radius, 3px);box-shadow:var(--fz-dialog-box-shadow, 10.8px 10.8px 36px rgba(0, 0, 0, 0.2));font-family:inherit;font-size:var(--fz-dialog-font-size, 0.95rem);line-height:var(--fz-dialog-line-height, 1.5)}.dialog__surface.dialog--shake{animation:fz-dialog-shake .3s ease}.dialog__header{display:flex;align-items:center;justify-content:space-between;gap:.75em;padding:var(--fz-dialog-header-padding, 1rem 1.25rem);background-color:var(--fz-dialog-header-bg, transparent);border-bottom:1px solid var(--fz-dialog-divider-color, #e5e7eb);flex-shrink:0}.dialog__header--hidden{display:none}.dialog__header-content{display:flex;align-items:center;gap:.6em;min-width:0;flex:1 1 auto}.dialog__icon{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;color:var(--fz-dialog-icon-color, var(--fz-dialog-accent-color, #21add3));line-height:1}.dialog__icon svg{display:block;width:20px;height:20px}.dialog__icon--empty{display:none}.dialog__title{font-size:var(--fz-dialog-title-font-size, 1.125rem);font-weight:var(--fz-dialog-title-font-weight, 700);color:var(--fz-dialog-title-color, #1a1a1a);line-height:1.3;min-width:0}.dialog__title-fallback{display:inline}::slotted([slot=title]){margin:0;font-size:inherit;font-weight:inherit;color:inherit;line-height:inherit}::slotted([slot=icon]){display:inline-flex;align-items:center;justify-content:center;color:var(--fz-dialog-icon-color, var(--fz-dialog-accent-color, #21add3))}.dialog__close{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;background:rgba(0,0,0,0);border:none;padding:.35em;border-radius:3px;cursor:pointer;color:var(--fz-dialog-close-color, #6d6d6d);line-height:1;transition:background-color .15s ease,color .15s ease}.dialog__close:hover{background-color:rgba(0,0,0,.06);color:var(--fz-dialog-title-color, #1a1a1a)}.dialog__close:focus-visible{outline:2px solid var(--fz-dialog-focus-color, #21add3);outline-offset:2px}.dialog__close svg{display:block;width:16px;height:16px}:host(:is([no-close],[non-closable],[closable=false])) .dialog__close{display:none}.dialog__body{padding:var(--fz-dialog-body-padding, 1.25rem);overflow-y:auto;flex:1 1 auto;min-height:0;line-height:var(--fz-dialog-line-height, 1.5)}.dialog__body ::slotted(*:first-child){margin-top:0}.dialog__body ::slotted(*:last-child){margin-bottom:0}.dialog__footer{display:flex;align-items:center;justify-content:flex-end;gap:.5rem;flex-wrap:wrap;padding:var(--fz-dialog-footer-padding, 0.85rem 1.25rem);background-color:var(--fz-dialog-footer-bg, #f8fafc);border-top:1px solid var(--fz-dialog-divider-color, #e5e7eb);flex-shrink:0}.dialog__footer--empty{display:none}::slotted([slot=footer]){margin:0}::slotted(div[slot=footer]){display:flex;align-items:center;justify-content:flex-end;gap:.5rem;flex-wrap:wrap;width:100%}@media(prefers-reduced-motion: reduce){dialog.dialog[open],dialog.dialog[open]::backdrop,dialog.dialog.dialog--closing,dialog.dialog.dialog--closing::backdrop,.dialog__surface.dialog--shake{animation:none}.dialog__close{transition:none}}@media(forced-colors: active){.dialog__surface{border:1px solid CanvasText}}`, ""]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___;


/***/ },

/***/ 1435
(module, __unused_webpack_exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___ = __webpack_require__(1601);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(6314);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:contents}*,*::before,*::after{box-sizing:border-box}@keyframes fz-drawer-in-right{from{transform:translateX(100%)}to{transform:translateX(0)}}@keyframes fz-drawer-in-left{from{transform:translateX(-100%)}to{transform:translateX(0)}}@keyframes fz-drawer-in-top{from{transform:translateY(-100%)}to{transform:translateY(0)}}@keyframes fz-drawer-in-bottom{from{transform:translateY(100%)}to{transform:translateY(0)}}@keyframes fz-drawer-backdrop-in{from{opacity:0}to{opacity:1}}@keyframes fz-drawer-shake{0%,100%{transform:translateX(0)}20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}dialog.drawer{padding:0;border:none;background:rgba(0,0,0,0);color:inherit;overflow:visible;max-width:100vw;max-height:100dvh;font-family:inherit}dialog.drawer:focus{outline:none}dialog.drawer::backdrop{background:var(--fz-drawer-backdrop, rgba(15, 23, 42, 0.55));backdrop-filter:var(--fz-drawer-backdrop-filter, blur(2px))}dialog.drawer[open]::backdrop{animation:fz-drawer-backdrop-in .2s ease-out}dialog.drawer[data-placement=right]{margin:0 0 0 auto;width:var(--fz-drawer-size, 420px);height:100dvh}dialog.drawer[data-placement=right][open]{animation:fz-drawer-in-right .22s ease-out}dialog.drawer[data-placement=left]{margin:0 auto 0 0;width:var(--fz-drawer-size, 420px);height:100dvh}dialog.drawer[data-placement=left][open]{animation:fz-drawer-in-left .22s ease-out}dialog.drawer[data-placement=top]{margin:0 0 auto 0;width:100vw;height:var(--fz-drawer-size, 340px)}dialog.drawer[data-placement=top][open]{animation:fz-drawer-in-top .22s ease-out}dialog.drawer[data-placement=bottom]{margin:auto 0 0 0;width:100vw;height:var(--fz-drawer-size, 340px)}dialog.drawer[data-placement=bottom][open]{animation:fz-drawer-in-bottom .22s ease-out}:host(:is([full],[fullscreen],.full,.fullscreen,.fz-drawer--full,.fz-drawer--fullscreen,[size=full],[size=fullscreen])) dialog.drawer{width:100vw;height:100dvh}.drawer__surface{display:flex;flex-direction:column;width:100%;height:100%;overflow:hidden;background-color:var(--fz-drawer-bg, #ffffff);color:var(--fz-drawer-body-color, #1e293b);box-shadow:var(--fz-drawer-box-shadow, 10.8px 10.8px 36px rgba(0, 0, 0, 0.2));font-family:inherit;font-size:var(--fz-drawer-font-size, 0.95rem);line-height:var(--fz-drawer-line-height, 1.5)}.drawer__surface.drawer--shake{animation:fz-drawer-shake .3s ease}dialog.drawer[data-placement=right] .drawer__surface{border-left:var(--fz-drawer-accent-bar, 1px solid var(--fz-drawer-border-color, #dbdbdb))}dialog.drawer[data-placement=left] .drawer__surface{border-right:var(--fz-drawer-accent-bar, 1px solid var(--fz-drawer-border-color, #dbdbdb))}dialog.drawer[data-placement=top] .drawer__surface{border-bottom:var(--fz-drawer-accent-bar, 1px solid var(--fz-drawer-border-color, #dbdbdb))}dialog.drawer[data-placement=bottom] .drawer__surface{border-top:var(--fz-drawer-accent-bar, 1px solid var(--fz-drawer-border-color, #dbdbdb))}.drawer__header{display:flex;align-items:center;justify-content:space-between;gap:.75em;padding:var(--fz-drawer-header-padding, 1rem 1.25rem);background-color:var(--fz-drawer-header-bg, transparent);border-bottom:1px solid var(--fz-drawer-divider-color, #e5e7eb);flex-shrink:0}.drawer__header--hidden{display:none}.drawer__header-content{display:flex;align-items:center;gap:.6em;min-width:0;flex:1 1 auto}.drawer__icon{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;color:var(--fz-drawer-icon-color, var(--fz-drawer-accent-color, #21add3));line-height:1}.drawer__icon--empty{display:none}.drawer__title{font-size:var(--fz-drawer-title-font-size, 1.125rem);font-weight:700;color:var(--fz-drawer-title-color, #1a1a1a);line-height:1.3;min-width:0}::slotted([slot=title]){margin:0;font-size:inherit;font-weight:inherit;color:inherit}.drawer__close{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;background:rgba(0,0,0,0);border:none;padding:.35em;border-radius:3px;cursor:pointer;color:var(--fz-drawer-close-color, #6d6d6d);line-height:1;transition:background-color .15s ease,color .15s ease}.drawer__close:hover{background-color:rgba(0,0,0,.06);color:var(--fz-drawer-title-color, #1a1a1a)}.drawer__close:focus-visible{outline:2px solid var(--fz-drawer-focus-color, #21add3);outline-offset:2px}:host(:is([no-close],[non-closable],[closable=false])) .drawer__close{display:none}.drawer__body{padding:var(--fz-drawer-body-padding, 1.25rem);overflow-y:auto;flex:1 1 auto;min-height:0}.drawer__body ::slotted(*:first-child){margin-top:0}.drawer__body ::slotted(*:last-child){margin-bottom:0}.drawer__footer{display:flex;align-items:center;justify-content:flex-end;gap:.5rem;flex-wrap:wrap;padding:var(--fz-drawer-footer-padding, 0.85rem 1.25rem);background-color:var(--fz-drawer-footer-bg, #f8fafc);border-top:1px solid var(--fz-drawer-divider-color, #e5e7eb);flex-shrink:0}.drawer__footer--empty{display:none}::slotted(div[slot=footer]){display:flex;align-items:center;justify-content:flex-end;gap:.5rem;flex-wrap:wrap;width:100%}@media(prefers-reduced-motion: reduce){dialog.drawer[open],dialog.drawer[open]::backdrop,.drawer__surface.drawer--shake{animation:none !important}}@media(forced-colors: active){.drawer__surface{border:1px solid CanvasText}}`, ""]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___;


/***/ },

/***/ 7299
(module, __unused_webpack_exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___ = __webpack_require__(1601);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(6314);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:inline-block;position:relative;--dropdown-arrow: "▼";--dropdown-arrow-padding: 10px;--dropdown-arrow-display: inline}:host(.fz-dropdown--no-arrow),:host(.dropdown--no-arrow),:host(.no-arrow),:host(.no-caret),:host(.without-arrow),:host([no-arrow]),:host([no-caret]),:host([without-arrow]),:host([arrow=none]),:host([arrow=false]){--dropdown-arrow: "";--dropdown-arrow-padding: 0;--dropdown-arrow-display: none}::slotted([slot=button]){cursor:pointer}::slotted([slot=button]):after{content:var(--dropdown-arrow, "▼");padding-left:var(--dropdown-arrow-padding, 10px);display:var(--dropdown-arrow-display, inline)}:host(.fz-dropdown--no-arrow) ::slotted([slot=button]):after,:host(.dropdown--no-arrow) ::slotted([slot=button]):after,:host(.no-arrow) ::slotted([slot=button]):after,:host(.no-caret) ::slotted([slot=button]):after,:host(.without-arrow) ::slotted([slot=button]):after,:host([no-arrow]) ::slotted([slot=button]):after,:host([no-caret]) ::slotted([slot=button]):after,:host([without-arrow]) ::slotted([slot=button]):after,:host([arrow=none]) ::slotted([slot=button]):after,:host([arrow=false]) ::slotted([slot=button]):after,::slotted([slot=button][no-arrow]):after,::slotted([slot=button][no-caret]):after,::slotted([slot=button][without-arrow]):after,::slotted([slot=button][arrow=none]):after,::slotted([slot=button][arrow=false]):after,::slotted([slot=button].no-arrow):after,::slotted([slot=button].no-caret):after,::slotted([slot=button].without-arrow):after,::slotted([slot=button].button--no-arrow):after,::slotted([no-arrow]):after,::slotted([no-caret]):after,::slotted([without-arrow]):after,::slotted(.no-arrow):after,::slotted(.no-caret):after,::slotted(.without-arrow):after,::slotted(.button--no-arrow):after{content:none !important;display:none !important;padding-left:0 !important}div.contents{display:none;position:absolute;top:var(--dropdown-contents-top, 100%);bottom:var(--dropdown-contents-bottom, auto);left:var(--dropdown-contents-left, 0);right:var(--dropdown-contents-right, auto);box-shadow:var(--dropdown-contents-box-shadow, 1.2px 1.2px 4px rgba(0, 0, 0, 0.2));margin:var(--dropdown-contents-margin, 5px 0);background-color:var(--dropdown-contents-background-color, #ffffff);color:var(--dropdown-contents-color, #494949);border-radius:var(--dropdown-contents-border-radius, 3px);border:var(--dropdown-contents-border, 1px solid #dbdbdb);z-index:1000;padding:.5em}div.contents.active{display:block}:host(.fz-dropdown--right),:host(.dropdown--right),:host(.dropdown-right),:host([right]){--dropdown-contents-left: auto;--dropdown-contents-right: 0}:host(.fz-dropdown--dropup),:host(.dropdown--dropup),:host(.fz-dropdown--up),:host(.dropdown--up),:host(.dropup),:host([dropup]),:host([up]){--dropdown-contents-top: auto;--dropdown-contents-bottom: 100%;--dropdown-contents-margin: 0 0 5px 0}:host(.fz-dropdown--sharp),:host(.dropdown--sharp),:host(.sharp),:host([sharp]),:host([corner=sharp]),:host([radius=sharp]){--dropdown-contents-border-radius: 0px}:host(.fz-dropdown--subtle),:host(.dropdown--subtle),:host(.subtle),:host([subtle]),:host([corner=subtle]),:host([radius=subtle]){--dropdown-contents-border-radius: 3px}:host(.fz-dropdown--curved),:host(.dropdown--curved),:host(.curved),:host([curved]),:host([corner=curved]),:host([radius=curved]){--dropdown-contents-border-radius: 10px}:host(.fz-dropdown--circle),:host(.dropdown--circle),:host(.circle),:host([circle]),:host([corner=circle]),:host([radius=circle]){--dropdown-contents-border-radius: 50%}:host(.fz-dropdown--layer-0),:host(.dropdown--layer-0),:host(.layer-0),:host([layer="0"]),:host([layer-0]){--dropdown-contents-box-shadow: 0px 0px 0px rgba(0, 0, 0, 0.2)}:host(.fz-dropdown--layer-1),:host(.dropdown--layer-1),:host(.layer-1),:host([layer="1"]),:host([layer-1]){--dropdown-contents-box-shadow: 1.2px 1.2px 4px rgba(0, 0, 0, 0.2)}:host(.fz-dropdown--layer-2),:host(.dropdown--layer-2),:host(.layer-2),:host([layer="2"]),:host([layer-2]){--dropdown-contents-box-shadow: 3.6px 3.6px 12px rgba(0, 0, 0, 0.2)}:host(.fz-dropdown--layer-3),:host(.dropdown--layer-3),:host(.layer-3),:host([layer="3"]),:host([layer-3]){--dropdown-contents-box-shadow: 10.8px 10.8px 36px rgba(0, 0, 0, 0.2)}`, ""]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___;


/***/ },

/***/ 2819
(module, __unused_webpack_exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___ = __webpack_require__(1601);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(6314);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:block;width:100%;box-sizing:border-box;font-family:inherit}*,*::before,*::after{box-sizing:border-box}.upload{display:flex;flex-direction:column;gap:.65rem;width:100%}.upload__input{display:none}.upload__dropzone{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.4rem;padding:var(--fz-upload-padding, 1.75rem 1.25rem);text-align:center;background-color:var(--fz-upload-bg, #f8fafc);border:2px dashed var(--fz-upload-border-color, #cbd5e1);border-radius:var(--fz-upload-border-radius, 6px);color:var(--fz-upload-color, #494949);box-shadow:var(--fz-upload-box-shadow, none);cursor:pointer;transition:border-color .15s ease,background-color .15s ease}.upload__dropzone:hover:not(.upload__dropzone--disabled),.upload__dropzone:focus-visible:not(.upload__dropzone--disabled),.upload__dropzone--dragging{border-color:var(--fz-upload-accent, #21add3);background-color:var(--fz-upload-hover-bg, rgba(33, 173, 211, 0.06));outline:none}.upload__dropzone:focus-visible:not(.upload__dropzone--disabled){box-shadow:0 0 0 2px var(--fz-upload-focus-ring, rgba(33, 173, 211, 0.2))}.upload__dropzone--disabled{cursor:not-allowed;opacity:.6;background-color:#f3f4f6}:host(:is([compact],.compact)) .upload__dropzone{flex-direction:row;justify-content:flex-start;text-align:left;gap:.85rem;padding:.75rem 1rem}.upload__icon{display:inline-flex;align-items:center;justify-content:center;color:var(--fz-upload-accent, #21add3);flex-shrink:0}.upload__text{display:flex;flex-direction:column;gap:.2rem;min-width:0}.upload__label{font-size:var(--fz-upload-font-size, 0.95rem);font-weight:600;color:var(--fz-upload-label-color, #1e293b)}.upload__hint{font-size:.82rem;color:#6d6d6d}.upload__hint--empty{display:none}.upload__errors{margin:0;padding:.5rem .75rem;list-style:none;font-size:.85rem;color:#b91c1c;background-color:#fef2f2;border:1px solid #fecaca;border-radius:var(--fz-upload-border-radius, 4px)}.upload__errors--empty{display:none}.upload__errors li+li{margin-top:.2rem}.upload__list{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:.45rem}.upload__list--empty{display:none}.upload__item{display:flex;align-items:center;gap:.75rem;padding:.5rem .65rem;background-color:#fff;border:1px solid #e5e7eb;border-radius:var(--fz-upload-border-radius, 4px)}.upload__preview{width:36px;height:36px;border-radius:3px;flex-shrink:0;overflow:hidden;display:inline-flex;align-items:center;justify-content:center;background-color:#f1f5f9;color:#64748b}.upload__preview img{width:100%;height:100%;object-fit:cover;display:block}.upload__meta{flex:1 1 auto;min-width:0}.upload__name{font-size:.875rem;font-weight:500;color:#1e293b;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.upload__size{font-size:.78rem;color:#6d6d6d;font-variant-numeric:tabular-nums}.upload__remove{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;padding:0;border:none;background:rgba(0,0,0,0);color:#6d6d6d;border-radius:3px;cursor:pointer;flex-shrink:0;transition:color .15s ease,background-color .15s ease}.upload__remove:hover{color:#dc2626;background-color:#fee2e2}@media(prefers-reduced-motion: reduce){.upload__dropzone,.upload__remove{transition:none}}@media(forced-colors: active){.upload__dropzone,.upload__item{border-color:CanvasText}}`, ""]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___;


/***/ },

/***/ 8356
(module, __unused_webpack_exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___ = __webpack_require__(1601);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(6314);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:block;height:100%}#wrapper{box-sizing:border-box;width:100%;height:100%;display:grid;grid-template-columns:var(--fz-app-frame-sidebar-width, 280px) minmax(0, 1fr);grid-template-rows:auto minmax(0, 1fr) auto;grid-template-areas:"header header" "sidebar main" "footer footer";position:relative;transition:grid-template-columns .25s ease}@media(max-width: 1024px){#wrapper{grid-template-columns:var(--fz-app-frame-sidebar-collapsed-width, 64px) minmax(0, 1fr)}}@media(max-width: 600px){#wrapper{grid-template-columns:minmax(0, 1fr);grid-template-areas:"header" "main" "footer"}}.menu-toggle{display:none;align-items:center;justify-content:center;margin:5px 0;padding:4px;border:0;border-radius:5px;background:rgba(0,0,0,0);color:inherit;cursor:pointer}.menu-toggle:hover{background:rgba(0,0,0,.08)}@media(max-width: 600px){.menu-toggle{display:inline-flex}}.backdrop{display:none}header{grid-area:header;box-sizing:border-box;display:flex;align-items:center;gap:5px;width:100%;height:64px;padding-left:10px;padding-right:10px;position:relative;z-index:10}header slot[name=logo]{display:inline-flex;align-items:center;height:100%;box-sizing:border-box;padding:8px 5px}header slot[name=logo]::slotted(img){height:100%;width:auto;object-fit:contain;box-sizing:border-box}header slot[name=logo]::slotted(*){display:inline-flex;align-items:center;height:100%;max-height:100%;box-sizing:border-box}header slot[name=search]::slotted(*){flex-grow:1;text-align:center}header ::slotted(*){margin:5px}aside{grid-area:sidebar;min-width:0;overflow-y:auto;overflow-x:hidden}@media(max-width: 600px){aside{grid-area:main;position:absolute;top:0;bottom:0;left:0;z-index:2;width:var(--fz-app-frame-drawer-width, 280px);max-width:85%;background:var(--fz-app-frame-drawer-bg, #fff);transform:translateX(-100%);visibility:hidden;transition:transform .25s ease,visibility 0s linear .25s,box-shadow .25s ease}}@media(max-width: 600px){:host([open]) aside{transform:translateX(0);visibility:visible;box-shadow:2px 0 8px rgba(0,0,0,.25);transition:transform .25s ease,visibility 0s,box-shadow .25s ease}}@media(max-width: 600px){.backdrop{display:block;grid-area:main;position:absolute;inset:0;z-index:1;background:rgba(0,0,0,.35);opacity:0;pointer-events:none;transition:opacity .25s ease}:host([open]) .backdrop{opacity:1;pointer-events:auto}}@media(prefers-reduced-motion: reduce){#wrapper,aside,.backdrop{transition:none !important}}main{grid-area:main;min-width:0;overflow:auto}footer{grid-area:footer}`, ""]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___;


/***/ },

/***/ 7224
(module, __unused_webpack_exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___ = __webpack_require__(1601);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(6314);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `#sidebar{width:100%}`, ""]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___;


/***/ },

/***/ 9680
(module, __unused_webpack_exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___ = __webpack_require__(1601);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(6314);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:block;box-sizing:border-box;cursor:pointer}.sidebar-item:hover{background-color:var(--fz-sidebar-item-hover-bg, rgb(93.0352941176%, 97.4274509804%, 98.6196078431%));color:var(--fz-sidebar-item-hover-color, black);border-radius:var(--fz-sidebar-item-selected-radius, 5px)}:host([selected]) .sidebar-item{background-color:var(--fz-sidebar-item-selected-bg, rgb(84.3294117647%, 94.2117647059%, 96.8941176471%));color:var(--fz-sidebar-item-selected-color, rgb(6.1788813886%, 32.3923175828%, 39.5073931212%));border-radius:var(--fz-sidebar-item-selected-radius, 5px);font-weight:var(--fz-sidebar-item-selected-font-weight, 600)}.sidebar-item__children{display:none;padding-left:var(--fz-sidebar-item-children-indent, 16px)}:host([expanded]) .sidebar-item__children{display:block}.sidebar-item__caret{display:none;margin-left:auto;width:0;height:0;border-top:4px solid rgba(0,0,0,0);border-bottom:4px solid rgba(0,0,0,0);border-left:5px solid currentColor;transition:transform .15s ease}:host([has-children]) .sidebar-item{cursor:pointer;user-select:none}:host([has-children]) .sidebar-item__caret{display:inline-block}:host([expanded]) .sidebar-item__caret{transform:rotate(90deg)}.sidebar-item{box-sizing:border-box;display:flex;align-items:center;vertical-align:middle;gap:5px;margin:var(--fz-sidebar-item-margin, 2px 6px);padding:var(--fz-sidebar-item-padding, 7px 15px)}.sidebar-item slot[name=icon],.sidebar-item .sidebar-item__icon,.sidebar-item .sidebar-item-icon{display:inline-flex;align-items:center;justify-content:center;vertical-align:middle}.sidebar-item slot[name=icon]::slotted(*),.sidebar-item .sidebar-item__icon::slotted(*),.sidebar-item .sidebar-item-icon::slotted(*){display:inline-flex;align-items:center;justify-content:center;vertical-align:middle}.sidebar-item slot:not([name]),.sidebar-item .sidebar-item-label,.sidebar-item .sidebar-item__label,.sidebar-item label{display:inline-flex;align-items:center;vertical-align:middle;padding:var(--fz-sidebar-item-label-padding, 3px 6px)}.sidebar-item slot:not([name])::slotted(*),.sidebar-item .sidebar-item-label::slotted(*),.sidebar-item .sidebar-item__label::slotted(*),.sidebar-item label::slotted(*){display:inline-flex;align-items:center;vertical-align:middle}.sidebar-item ::slotted(span:not([slot=icon])),.sidebar-item ::slotted(label),.sidebar-item ::slotted(.sidebar-item-label),.sidebar-item ::slotted(.label){display:inline-flex;align-items:center;vertical-align:middle;padding:var(--fz-sidebar-item-label-padding, 3px 6px)}.sidebar-item ::slotted(fz-sidebar),.sidebar-item ::slotted(.sidebar){display:none !important}.sidebar-item{transition:gap .25s ease,padding .25s ease,background-color .15s ease,color .15s ease}.sidebar-item slot:not([name]){max-width:240px;overflow:hidden;white-space:nowrap;opacity:1;transition:max-width .25s ease,opacity .15s ease,padding .25s ease}.sidebar-item ::slotted([slot=icon]){transition:font-size .25s ease}@media(min-width: 601px)and (max-width: 1024px){.sidebar-item{justify-content:center;gap:0}.sidebar-item slot:not([name]){max-width:0;opacity:0;padding-left:0;padding-right:0}.sidebar-item ::slotted([slot=icon]){font-size:var(--fz-sidebar-item-compact-icon-size, 28px) !important}:host([has-children]) .sidebar-item__caret{display:none}.sidebar-item__children{padding-left:0}}@media(prefers-reduced-motion: reduce){.sidebar-item,.sidebar-item slot:not([name]),.sidebar-item ::slotted([slot=icon]){transition:none}}`, ""]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___;


/***/ },

/***/ 4489
(module, __unused_webpack_exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___ = __webpack_require__(1601);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(6314);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:block;cursor:pointer}:host([hidden]){display:none}.menu-item{display:flex;align-items:center;padding:var(--fz-menu-item-padding, 6px 12px);font-size:var(--fz-menu-item-font-size, 14px);color:var(--fz-menu-item-color, #6d6d6d);cursor:pointer;white-space:nowrap;user-select:none;transition:background-color .15s ease,color .15s ease}.menu-item:hover{background-color:var(--fz-menu-item-hover-bg, rgb(93.8823529412%, 93.8823529412%, 93.8823529412%));color:var(--fz-menu-item-hover-color, #242424)}:host([disabled]) .menu-item{color:var(--fz-menu-item-disabled-color, #b6b6b6);cursor:not-allowed;background-color:rgba(0,0,0,0);pointer-events:none}`, ""]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___;


/***/ },

/***/ 9305
(module, __unused_webpack_exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___ = __webpack_require__(1601);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(6314);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:block;user-select:none;pointer-events:none}.menu-separator{height:1px;margin:var(--fz-menu-separator-margin, 4px 0);background-color:var(--fz-menu-separator-color, #dbdbdb);border:none}`, ""]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___;


/***/ },

/***/ 4531
(module, __unused_webpack_exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___ = __webpack_require__(1601);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(6314);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:block}.menu{display:flex;flex-direction:column;padding:var(--fz-menu-padding, 0px);margin:0;list-style:none;background-color:var(--fz-menu-bg, transparent);min-width:var(--fz-menu-min-width, 140px)}`, ""]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___;


/***/ },

/***/ 8881
(module, __unused_webpack_exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___ = __webpack_require__(1601);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(6314);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:block;box-sizing:border-box;font-family:inherit}*,*::before,*::after{box-sizing:border-box}.pagination{display:flex;flex-wrap:wrap;align-items:center;justify-content:var(--fz-pagination-justify, flex-start);gap:.75rem 1rem;width:100%}:host(:is([centered],[align=center],.centered,.fz-pagination--centered)) .pagination{justify-content:center}:host(:is([end],[align=end],.end,.fz-pagination--end)) .pagination{justify-content:flex-end}:host(:is([between],[align=between],.between,.fz-pagination--between)) .pagination{justify-content:space-between}.pagination__summary{font-size:var(--fz-pagination-summary-size, 0.875em);color:var(--fz-pagination-muted-color, #6d6d6d);white-space:nowrap}.pagination__controls{display:flex;flex-wrap:wrap;align-items:center;gap:.75rem}.pagination__list{display:inline-flex;align-items:center;gap:var(--fz-pagination-gap, 0.25rem);list-style:none;margin:0;padding:0}.pagination__item{display:inline-flex;align-items:center}.pagination__btn{display:inline-flex;align-items:center;justify-content:center;min-width:var(--fz-pagination-btn-size, 34px);height:var(--fz-pagination-btn-size, 34px);padding:var(--fz-pagination-btn-padding, 0 0.6em);font-family:inherit;font-size:var(--fz-pagination-font-size, 14px);font-weight:500;line-height:1;font-variant-numeric:tabular-nums;color:var(--fz-pagination-color, #494949);background-color:var(--fz-pagination-bg, #ffffff);border:1px solid var(--fz-pagination-border-color, #dbdbdb);border-radius:var(--fz-pagination-border-radius, 3px);box-shadow:var(--fz-pagination-box-shadow, none);cursor:pointer;user-select:none;transition:color .15s ease,background-color .15s ease,border-color .15s ease}.pagination__btn:hover:not(:disabled):not([aria-current=page]){background-color:var(--fz-pagination-hover-bg, rgba(33, 173, 211, 0.1));color:var(--fz-pagination-hover-color, #167a96);border-color:var(--fz-pagination-hover-border, #21add3);position:relative;z-index:1}.pagination__btn[aria-current=page]{background-color:var(--fz-pagination-active-bg, #21add3);color:var(--fz-pagination-active-color, #ffffff);border-color:var(--fz-pagination-active-border, #21add3);font-weight:600;cursor:default;position:relative;z-index:1}.pagination__btn:disabled{opacity:.45;cursor:not-allowed;pointer-events:none}.pagination__btn:focus-visible{outline:2px solid var(--fz-pagination-focus-color, #21add3);outline-offset:1px;z-index:2;position:relative}.pagination__ellipsis{display:inline-flex;align-items:center;justify-content:center;min-width:var(--fz-pagination-btn-size, 34px);height:var(--fz-pagination-btn-size, 34px);color:var(--fz-pagination-muted-color, #6d6d6d);user-select:none;font-size:var(--fz-pagination-font-size, 14px)}.pagination__compact-info{display:inline-flex;align-items:center;padding:0 .65em;font-size:var(--fz-pagination-font-size, 14px);color:var(--fz-pagination-color, #494949);font-variant-numeric:tabular-nums;white-space:nowrap}.pagination__size{display:inline-flex;align-items:center;gap:.45rem;font-size:var(--fz-pagination-summary-size, 0.875em);color:var(--fz-pagination-muted-color, #6d6d6d);white-space:nowrap}.pagination__select{height:var(--fz-pagination-btn-size, 34px);padding:0 .55em;font-family:inherit;font-size:var(--fz-pagination-font-size, 14px);color:var(--fz-pagination-color, #494949);background-color:var(--fz-pagination-bg, #ffffff);border:1px solid var(--fz-pagination-border-color, #dbdbdb);border-radius:var(--fz-pagination-border-radius, 3px);cursor:pointer}.pagination__select:focus-visible{outline:2px solid var(--fz-pagination-focus-color, #21add3);outline-offset:1px}.pagination__select:disabled{opacity:.45;cursor:not-allowed}:host(:is([joined],[bar],[variant=joined],[variant=bar],.joined,.bar,.fz-pagination--joined,.fz-pagination--bar)) .pagination__list{gap:0}:host(:is([joined],[bar],[variant=joined],[variant=bar],.joined,.bar,.fz-pagination--joined,.fz-pagination--bar)) .pagination__item+.pagination__item .pagination__btn,:host(:is([joined],[bar],[variant=joined],[variant=bar],.joined,.bar,.fz-pagination--joined,.fz-pagination--bar)) .pagination__item+.pagination__item .pagination__ellipsis{margin-left:-1px}:host(:is([joined],[bar],[variant=joined],[variant=bar],.joined,.bar,.fz-pagination--joined,.fz-pagination--bar)) .pagination__btn{border-radius:0}:host(:is([joined],[bar],[variant=joined],[variant=bar],.joined,.bar,.fz-pagination--joined,.fz-pagination--bar)) .pagination__item:first-child .pagination__btn{border-start-start-radius:var(--fz-pagination-border-radius, 3px);border-end-start-radius:var(--fz-pagination-border-radius, 3px)}:host(:is([joined],[bar],[variant=joined],[variant=bar],.joined,.bar,.fz-pagination--joined,.fz-pagination--bar)) .pagination__item:last-child .pagination__btn{border-start-end-radius:var(--fz-pagination-border-radius, 3px);border-end-end-radius:var(--fz-pagination-border-radius, 3px)}:host(:is([pills],[variant=pills],.pills,.fz-pagination--pills)) .pagination__btn{border-radius:999px}:host(:is([minimal],[ghost],[variant=minimal],[variant=ghost],.minimal,.ghost,.fz-pagination--minimal,.fz-pagination--ghost)) .pagination__btn{background-color:rgba(0,0,0,0);border-color:rgba(0,0,0,0);box-shadow:none}:host(:is([minimal],[ghost],[variant=minimal],[variant=ghost],.minimal,.ghost,.fz-pagination--minimal,.fz-pagination--ghost)) .pagination__btn:hover:not(:disabled):not([aria-current=page]){background-color:var(--fz-pagination-hover-bg, rgba(33, 173, 211, 0.1));border-color:rgba(0,0,0,0)}:host(:is([minimal],[ghost],[variant=minimal],[variant=ghost],.minimal,.ghost,.fz-pagination--minimal,.fz-pagination--ghost)) .pagination__btn[aria-current=page]{background-color:var(--fz-pagination-active-bg, #21add3);color:var(--fz-pagination-active-color, #ffffff);border-color:rgba(0,0,0,0)}@media(forced-colors: active){.pagination__btn[aria-current=page]{outline:2px solid Highlight;outline-offset:-2px}}`, ""]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___;


/***/ },

/***/ 6699
(module, __unused_webpack_exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___ = __webpack_require__(1601);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(6314);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:inline-flex;position:relative;vertical-align:middle;box-sizing:border-box;font-family:inherit}*,*::before,*::after{box-sizing:border-box}.popover{position:relative;display:inline-flex;align-items:center}.popover__trigger{display:inline-flex;align-items:center}.popover__panel{position:absolute;z-index:var(--fz-popover-z-index, 1050);width:var(--fz-popover-width, 300px);max-width:calc(100vw - 2rem);background-color:var(--fz-popover-bg, #ffffff);color:var(--fz-popover-body-color, #1e293b);border:1px solid var(--fz-popover-border-color, #dbdbdb);border-top:var(--fz-popover-accent-bar, 1px solid var(--fz-popover-border-color, #dbdbdb));border-radius:var(--fz-popover-border-radius, 3px);box-shadow:var(--fz-popover-box-shadow, 3.6px 3.6px 12px rgba(0, 0, 0, 0.2));opacity:0;visibility:hidden;pointer-events:none;transition:opacity .16s ease,transform .16s ease,visibility .16s ease;font-size:var(--fz-popover-font-size, 0.9rem);line-height:1.45}.popover--open .popover__panel{opacity:1;visibility:visible;pointer-events:auto}.popover__arrow{position:absolute;width:10px;height:10px;background-color:var(--fz-popover-bg, #ffffff);border:1px solid var(--fz-popover-border-color, #dbdbdb);transform:rotate(45deg)}:host([no-arrow]) .popover__arrow{display:none}.popover__panel[data-placement=bottom]{top:calc(100% + 10px);left:50%;transform:translateX(-50%) translateY(-4px)}.popover__panel[data-placement=bottom] .popover__arrow{top:-6px;left:calc(50% - 5px);border-right:none;border-bottom:none}.popover--open .popover__panel[data-placement=bottom]{transform:translateX(-50%) translateY(0)}.popover__panel[data-placement=bottom-start]{top:calc(100% + 10px);left:0;transform:translateY(-4px)}.popover__panel[data-placement=bottom-start] .popover__arrow{top:-6px;left:16px;border-right:none;border-bottom:none}.popover--open .popover__panel[data-placement=bottom-start]{transform:translateY(0)}.popover__panel[data-placement=bottom-end]{top:calc(100% + 10px);right:0;transform:translateY(-4px)}.popover__panel[data-placement=bottom-end] .popover__arrow{top:-6px;right:16px;border-right:none;border-bottom:none}.popover--open .popover__panel[data-placement=bottom-end]{transform:translateY(0)}.popover__panel[data-placement=top]{bottom:calc(100% + 10px);left:50%;transform:translateX(-50%) translateY(4px)}.popover__panel[data-placement=top] .popover__arrow{bottom:-6px;left:calc(50% - 5px);border-left:none;border-top:none}.popover--open .popover__panel[data-placement=top]{transform:translateX(-50%) translateY(0)}.popover__panel[data-placement=top-start]{bottom:calc(100% + 10px);left:0;transform:translateY(4px)}.popover__panel[data-placement=top-start] .popover__arrow{bottom:-6px;left:16px;border-left:none;border-top:none}.popover--open .popover__panel[data-placement=top-start]{transform:translateY(0)}.popover__panel[data-placement=top-end]{bottom:calc(100% + 10px);right:0;transform:translateY(4px)}.popover__panel[data-placement=top-end] .popover__arrow{bottom:-6px;right:16px;border-left:none;border-top:none}.popover--open .popover__panel[data-placement=top-end]{transform:translateY(0)}.popover__panel[data-placement=left]{right:calc(100% + 10px);top:50%;transform:translateY(-50%) translateX(4px)}.popover__panel[data-placement=left] .popover__arrow{right:-6px;top:calc(50% - 5px);border-left:none;border-bottom:none}.popover--open .popover__panel[data-placement=left]{transform:translateY(-50%) translateX(0)}.popover__panel[data-placement=right]{left:calc(100% + 10px);top:50%;transform:translateY(-50%) translateX(-4px)}.popover__panel[data-placement=right] .popover__arrow{left:-6px;top:calc(50% - 5px);border-right:none;border-top:none}.popover--open .popover__panel[data-placement=right]{transform:translateY(-50%) translateX(0)}.popover__header{display:flex;align-items:center;justify-content:space-between;gap:.5rem;padding:.7rem .9rem;background-color:var(--fz-popover-header-bg, transparent);border-bottom:1px solid var(--fz-popover-divider-color, #e5e7eb)}.popover__header--hidden{display:none}.popover__title{font-weight:700;font-size:.95rem;color:var(--fz-popover-title-color, #1a1a1a);line-height:1.3;min-width:0}::slotted([slot=title]){margin:0;font-size:inherit;font-weight:inherit;color:inherit}.popover__close{display:none;align-items:center;justify-content:center;flex-shrink:0;background:rgba(0,0,0,0);border:none;padding:.2em;border-radius:3px;cursor:pointer;color:var(--fz-popover-close-color, #6d6d6d);line-height:1;transition:background-color .15s ease,color .15s ease}.popover__close:hover{background-color:rgba(0,0,0,.06);color:var(--fz-popover-title-color, #1a1a1a)}.popover__close:focus-visible{outline:2px solid var(--fz-popover-focus-color, #21add3);outline-offset:1px}:host([closable]) .popover__close{display:inline-flex}.popover__body{padding:.85rem .9rem}.popover__body ::slotted(*:first-child){margin-top:0}.popover__body ::slotted(*:last-child){margin-bottom:0}.popover__footer{display:flex;align-items:center;justify-content:flex-end;gap:.5rem;padding:.65rem .9rem;background-color:var(--fz-popover-footer-bg, #f8fafc);border-top:1px solid var(--fz-popover-divider-color, #e5e7eb)}.popover__footer--empty{display:none}@media(prefers-reduced-motion: reduce){.popover__panel,.popover__close{transition:none}}@media(forced-colors: active){.popover__panel{border:1px solid CanvasText}}`, ""]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___;


/***/ },

/***/ 7099
(module, __unused_webpack_exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___ = __webpack_require__(1601);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(6314);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:block;width:100%;box-sizing:border-box;font-family:inherit}*,*::before,*::after{box-sizing:border-box}@keyframes fz-progress-indeterminate{0%{transform:translateX(-100%)}100%{transform:translateX(300%)}}@keyframes fz-progress-stripes{from{background-position:1rem 0}to{background-position:0 0}}.progress{display:block;width:100%}.progress__header{display:flex;align-items:baseline;justify-content:space-between;gap:.5rem;margin-bottom:.35rem;font-size:var(--fz-progress-label-size, 0.875rem);color:var(--fz-progress-label-color, #242424);line-height:1.3}.progress__header--empty{display:none}.progress__label{font-weight:500;min-width:0}.progress__value{font-variant-numeric:tabular-nums;font-weight:600;color:var(--fz-progress-value-color, #494949);white-space:nowrap;margin-left:auto}.progress__value--empty{display:none}.progress__track{position:relative;width:100%;height:var(--fz-progress-height, 10px);background-color:var(--fz-progress-track-bg, #e5e7eb);border-radius:var(--fz-progress-border-radius, 999px);overflow:hidden;box-shadow:var(--fz-progress-box-shadow, none)}.progress__buffer{position:absolute;inset:0 auto 0 0;width:0%;background-color:var(--fz-progress-buffer-bg, rgba(33, 173, 211, 0.28));border-radius:inherit;transition:width .25s ease,background-color .25s ease}.progress__bar{position:relative;height:100%;width:0%;background-color:var(--fz-progress-bar-bg, #21add3);color:var(--fz-progress-bar-text, #ffffff);border-radius:inherit;display:flex;align-items:center;justify-content:center;font-size:var(--fz-progress-inside-font-size, 0.72rem);font-weight:600;font-variant-numeric:tabular-nums;line-height:1;white-space:nowrap;overflow:hidden;transition:width .25s ease,background-color .25s ease,color .25s ease}.progress__inside-value{padding:0 .45em}.progress__inside-value--empty{display:none}.progress--indeterminate .progress__bar{width:35% !important;transition:none;animation:fz-progress-indeterminate 1.4s ease-in-out infinite}:host(:is([striped],.striped,.fz-progress--striped)) .progress__bar{background-image:linear-gradient(45deg, rgba(255, 255, 255, 0.22) 25%, transparent 25%, transparent 50%, rgba(255, 255, 255, 0.22) 50%, rgba(255, 255, 255, 0.22) 75%, transparent 75%, transparent);background-size:1rem 1rem}:host(:is([animated],.animated,.fz-progress--animated)) .progress__bar{animation:fz-progress-stripes .9s linear infinite}:host(:is([animated],.animated,.fz-progress--animated)) .progress--indeterminate .progress__bar{animation:fz-progress-indeterminate 1.4s ease-in-out infinite,fz-progress-stripes .9s linear infinite}@media(prefers-reduced-motion: reduce){.progress__bar,.progress__buffer{transition:none}:host(:is([animated],.animated,.fz-progress--animated)) .progress__bar{animation:none}.progress--indeterminate .progress__bar{animation-duration:2.8s}}@media(forced-colors: active){.progress__track{border:1px solid CanvasText}.progress__bar{background-color:Highlight}}`, ""]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___;


/***/ },

/***/ 9947
(module, __unused_webpack_exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___ = __webpack_require__(1601);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(6314);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:block;box-sizing:border-box;font-family:inherit;width:var(--fz-skeleton-host-width, auto)}:host(:is([circle],[avatar],[button],[variant=circle],[variant=avatar],[variant=button])){display:inline-block;vertical-align:middle}*,*::before,*::after{box-sizing:border-box}@keyframes fz-skeleton-shimmer{from{background-position:200% 0}to{background-position:-200% 0}}@keyframes fz-skeleton-pulse{0%,100%{opacity:1}50%{opacity:.45}}.skeleton{display:block;width:100%}.skeleton--hidden{display:none}.skeleton__bones{display:flex;flex-direction:column;gap:var(--fz-skeleton-gap, 0.55rem);width:100%}.skeleton__bone{display:block;position:relative;overflow:hidden;background-color:var(--fz-skeleton-bg, #e5e7eb);border-radius:var(--fz-skeleton-border-radius, 4px)}.skeleton[data-effect=shimmer] .skeleton__bone{background-image:linear-gradient(90deg, var(--fz-skeleton-bg, #e5e7eb) 25%, var(--fz-skeleton-sheen, #f3f4f6) 50%, var(--fz-skeleton-bg, #e5e7eb) 75%);background-size:200% 100%;animation:fz-skeleton-shimmer var(--fz-skeleton-speed, 1.6s) linear infinite}.skeleton[data-effect=pulse] .skeleton__bone{animation:fz-skeleton-pulse var(--fz-skeleton-speed, 1.5s) ease-in-out infinite}.skeleton[data-variant=text] .skeleton__bone{width:var(--fz-skeleton-width, 100%);height:var(--fz-skeleton-line-height, 0.9rem)}.skeleton[data-variant=text] .skeleton__bone:not(:only-child):last-child{width:var(--fz-skeleton-last-line-width, 65%)}.skeleton[data-variant=rect] .skeleton__bone{width:var(--fz-skeleton-width, 100%);height:var(--fz-skeleton-height, 120px);aspect-ratio:var(--fz-skeleton-aspect-ratio, auto)}.skeleton[data-variant=circle] .skeleton__bone{width:var(--fz-skeleton-width, var(--fz-skeleton-avatar-size, 40px));height:var(--fz-skeleton-height, var(--fz-skeleton-avatar-size, 40px));border-radius:50%}.skeleton[data-variant=button] .skeleton__bone{width:var(--fz-skeleton-width, 96px);height:var(--fz-skeleton-height, var(--fz-skeleton-button-height, 34px));border-radius:var(--fz-skeleton-border-radius, 3px)}.skeleton__content{display:block}.skeleton__content--hidden{display:none}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0, 0, 0, 0);white-space:nowrap;border:0}@media(prefers-reduced-motion: reduce){.skeleton[data-effect=shimmer] .skeleton__bone,.skeleton[data-effect=pulse] .skeleton__bone{animation:none;background-image:none}}@media(forced-colors: active){.skeleton__bone{border:1px solid GrayText}}`, ""]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___;


/***/ },

/***/ 7875
(module, __unused_webpack_exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___ = __webpack_require__(1601);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(6314);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:inline-flex;align-items:center;vertical-align:middle;box-sizing:border-box;font-family:inherit;line-height:1}*,*::before,*::after{box-sizing:border-box}@keyframes fz-spinner-rotate{to{transform:rotate(360deg)}}@keyframes fz-spinner-dot{0%,80%,100%{opacity:.3;transform:scale(0.75)}40%{opacity:1;transform:scale(1)}}@keyframes fz-spinner-bar{0%,40%,100%{opacity:.35;transform:scaleY(0.45)}20%{opacity:1;transform:scaleY(1)}}.spinner{display:inline-flex;align-items:center;justify-content:center;gap:var(--fz-spinner-gap, 0.5em);color:var(--fz-spinner-color, #21add3)}:host(:is([stacked],[label-position=bottom])) .spinner{flex-direction:column}.spinner__visual{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0}.spinner__ring{width:var(--fz-spinner-size, 24px);height:var(--fz-spinner-size, 24px);animation:fz-spinner-rotate var(--fz-spinner-speed, 0.75s) linear infinite}.spinner__track{opacity:.22}.spinner__arc{stroke-dasharray:44 100;stroke-linecap:round}.spinner__dots{display:none;align-items:center;justify-content:center;gap:calc(var(--fz-spinner-size, 24px)*.2);height:var(--fz-spinner-size, 24px)}.spinner__dot{width:calc(var(--fz-spinner-size, 24px)*.28);height:calc(var(--fz-spinner-size, 24px)*.28);border-radius:50%;background-color:currentColor;animation:fz-spinner-dot calc(var(--fz-spinner-speed, 0.75s)*1.6) ease-in-out infinite both}.spinner__dot:nth-child(2){animation-delay:.16s}.spinner__dot:nth-child(3){animation-delay:.32s}.spinner__bars{display:none;align-items:center;justify-content:center;gap:calc(var(--fz-spinner-size, 24px)*.16);height:var(--fz-spinner-size, 24px)}.spinner__bar{width:max(2px,var(--fz-spinner-size, 24px)*.16);height:100%;border-radius:999px;background-color:currentColor;animation:fz-spinner-bar calc(var(--fz-spinner-speed, 0.75s)*1.5) ease-in-out infinite}.spinner__bar:nth-child(2){animation-delay:.12s}.spinner__bar:nth-child(3){animation-delay:.24s}.spinner[data-variant=dots] .spinner__ring{display:none}.spinner[data-variant=dots] .spinner__dots{display:inline-flex}.spinner[data-variant=bars] .spinner__ring{display:none}.spinner[data-variant=bars] .spinner__bars{display:inline-flex}.spinner__label{font-size:var(--fz-spinner-label-size, 0.9em);color:var(--fz-spinner-label-color, #494949);line-height:1.3}.spinner__label--empty{display:none}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0, 0, 0, 0);white-space:nowrap;border:0}@media(prefers-reduced-motion: reduce){.spinner__ring{animation-duration:2s}.spinner__dot,.spinner__bar{animation-duration:2.4s}}`, ""]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___;


/***/ },

/***/ 1077
(module, __unused_webpack_exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___ = __webpack_require__(1601);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(6314);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:inline-flex;align-items:center;vertical-align:middle;box-sizing:border-box;font-family:inherit}*,*::before,*::after{box-sizing:border-box}@keyframes fz-switch-spin{to{transform:rotate(360deg)}}.switch{display:inline-flex;align-items:center;gap:var(--fz-switch-gap, 0.6em);cursor:pointer;user-select:none;font-size:var(--fz-switch-font-size, 14px);color:var(--fz-switch-label-color, #242424);line-height:1.4}:host(:is([label-left],[label-position=left])) .switch{flex-direction:row-reverse}:host([disabled]) .switch{cursor:not-allowed;opacity:.55}:host([readonly]) .switch{cursor:default}.switch__control{position:relative;display:inline-flex;align-items:center;justify-content:space-between;margin:0;padding:0 calc(var(--fz-switch-inset, 2px) + 4px);width:var(--fz-switch-width, 42px);height:var(--fz-switch-height, 24px);border:1px solid var(--fz-switch-off-border, #cbd5e1);border-radius:var(--fz-switch-radius, 999px);background-color:var(--fz-switch-off-bg, #cbd5e1);box-shadow:var(--fz-switch-box-shadow, none);cursor:inherit;flex-shrink:0;font-family:inherit;color:var(--fz-switch-off-text, #475569);transition:background-color .18s ease,border-color .18s ease,box-shadow .18s ease}.switch__control:focus-visible{outline:2px solid var(--fz-switch-focus-color, #21add3);outline-offset:2px}.switch__control[aria-checked=true]{background-color:var(--fz-switch-on-bg, #21add3);border-color:var(--fz-switch-on-bg, #21add3);color:var(--fz-switch-on-text, #ffffff)}.switch__control[aria-checked=true] .switch__thumb{transform:translateX(calc(var(--fz-switch-width, 42px) - var(--fz-switch-height, 24px)))}.switch__control[aria-checked=true] .switch__track-on{opacity:1}.switch__control[aria-checked=true] .switch__track-off{opacity:0}.switch__track-on,.switch__track-off{font-size:.65em;font-weight:700;letter-spacing:.03em;line-height:1;text-transform:uppercase;pointer-events:none;transition:opacity .15s ease}.switch__track-on{opacity:0}.switch__track-off{opacity:1;margin-left:auto}.switch__thumb{position:absolute;top:var(--fz-switch-inset, 2px);left:var(--fz-switch-inset, 2px);width:calc(var(--fz-switch-height, 24px) - var(--fz-switch-inset, 2px)*2 - 2px);height:calc(var(--fz-switch-height, 24px) - var(--fz-switch-inset, 2px)*2 - 2px);border-radius:var(--fz-switch-thumb-radius, 999px);background-color:var(--fz-switch-thumb-bg, #ffffff);box-shadow:var(--fz-switch-thumb-shadow, 0 1px 3px rgba(0, 0, 0, 0.25));display:inline-flex;align-items:center;justify-content:center;transition:transform .18s ease;pointer-events:none}.switch__spinner{display:none;width:65%;height:65%;border-radius:50%;border:2px solid rgba(0,0,0,.15);border-top-color:var(--fz-switch-on-bg, #21add3);animation:fz-switch-spin .7s linear infinite}:host([loading]) .switch{cursor:wait}:host([loading]) .switch__spinner{display:block}.switch__label{display:inline-flex;align-items:center}.switch__label--empty{display:none}@media(prefers-reduced-motion: reduce){.switch__control,.switch__thumb,.switch__track-on,.switch__track-off{transition:none}.switch__spinner{animation-duration:1.5s}}@media(forced-colors: active){.switch__control{border:1px solid ButtonText}.switch__control[aria-checked=true]{background-color:Highlight;border-color:Highlight}.switch__thumb{background-color:ButtonFace;border:1px solid ButtonText}}`, ""]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___;


/***/ },

/***/ 4023
(module, __unused_webpack_exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___ = __webpack_require__(1601);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(6314);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:block;box-sizing:border-box;font-family:inherit}:host([hidden]){display:none}:host(:focus-visible){outline:2px solid var(--fz-tabs-focus-color, #21add3);outline-offset:2px;border-radius:3px}@keyframes fz-tab-panel-in{from{opacity:0}to{opacity:1}}:host([active]:not([hidden])){animation:fz-tab-panel-in .15s ease-out}@media(prefers-reduced-motion: reduce){:host([active]:not([hidden])){animation:none}}`, ""]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___;


/***/ },

/***/ 3232
(module, __unused_webpack_exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___ = __webpack_require__(1601);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(6314);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;box-sizing:border-box;cursor:pointer;user-select:none;position:relative;z-index:1;font-family:inherit;font-size:var(--fz-tabs-font-size, 14px);font-weight:var(--fz-tabs-font-weight, 500);line-height:var(--fz-tabs-line-height, 1.4);color:var(--fz-tabs-tab-color, #6d6d6d);background:rgba(0,0,0,0);padding:var(--fz-tabs-tab-padding, 0.6em 1em);border:1px solid rgba(0,0,0,0);border-radius:var(--fz-tabs-border-radius, 3px) var(--fz-tabs-border-radius, 3px) 0 0;white-space:nowrap;transition:color .15s ease,background-color .15s ease,border-color .15s ease}:host:focus-visible{outline:2px solid var(--fz-tabs-focus-color, #21add3);outline-offset:-2px;z-index:2}:host:hover:not([disabled]):not([aria-disabled=true]){color:var(--fz-tabs-tab-hover-color, #242424);background-color:var(--fz-tabs-tab-hover-bg, rgba(33, 173, 211, 0.08))}:host(:is([disabled],[aria-disabled=true])){color:var(--fz-tabs-tab-disabled-color, #b6b6b6);cursor:not-allowed;pointer-events:none;opacity:.65}:host([data-stretch]){flex:1 1 0}*,*::before,*::after{box-sizing:border-box}.tab{display:inline-flex;align-items:center;justify-content:center;gap:.45em;min-width:0}.tab__icon,.tab__badge{display:inline-flex;align-items:center;justify-content:center;line-height:1}.tab__icon--empty,.tab__badge--empty{display:none}.tab__label{display:inline-flex;align-items:center;min-width:0}::slotted([slot=icon]){display:inline-flex;align-items:center;font-size:1.15em;line-height:1}::slotted([slot=badge]){display:inline-flex;align-items:center;font-size:.78em;font-weight:600;padding:.1em .45em;border-radius:999px;background-color:var(--fz-tabs-badge-bg, rgba(0, 0, 0, 0.08));color:inherit;line-height:1.3}.tab__close{display:none;align-items:center;justify-content:center;padding:.15em;margin-inline-start:.15em;border:none;background:rgba(0,0,0,0);color:inherit;opacity:.65;border-radius:3px;cursor:pointer;line-height:1;transition:opacity .15s ease,background-color .15s ease}.tab__close:hover{opacity:1;background-color:rgba(0,0,0,.08)}.tab__close svg{display:block}:host([closable]:not([disabled]):not([aria-disabled=true])) .tab__close{display:inline-flex}:host(:is([active],[aria-selected=true])){background-color:var(--fz-tabs-panel-bg, #ffffff);color:var(--fz-tabs-active-color, #167a96);font-weight:var(--fz-tabs-active-weight, 600);border-color:var(--fz-tabs-border-color, #dbdbdb);border-bottom-color:var(--fz-tabs-panel-bg, #ffffff)}:host(:is([active],[aria-selected=true]):hover:not([disabled]):not([aria-disabled=true])){background-color:var(--fz-tabs-panel-bg, #ffffff);color:var(--fz-tabs-active-color, #167a96)}:host([data-orientation=vertical]){justify-content:flex-start;border:1px solid rgba(0,0,0,0);border-radius:var(--fz-tabs-border-radius, 3px) 0 0 var(--fz-tabs-border-radius, 3px)}:host([data-orientation=vertical]:is([active],[aria-selected=true])){background-color:var(--fz-tabs-panel-bg, #ffffff);color:var(--fz-tabs-active-color, #167a96);font-weight:var(--fz-tabs-active-weight, 600);border-color:var(--fz-tabs-border-color, #dbdbdb);border-right-color:var(--fz-tabs-panel-bg, #ffffff)}:host([data-orientation=vertical]:is([active],[aria-selected=true]):hover:not([disabled]):not([aria-disabled=true])){background-color:var(--fz-tabs-panel-bg, #ffffff);color:var(--fz-tabs-active-color, #167a96)}:host([data-variant=pills]){border:none;border-radius:var(--fz-tabs-pill-radius, 999px)}:host([data-variant=pills]:hover:not([disabled]):not([aria-disabled=true]):not([active]):not([aria-selected=true])){color:var(--fz-tabs-tab-hover-color, #242424);background-color:var(--fz-tabs-pill-hover-bg, rgba(33, 173, 211, 0.14))}:host([data-variant=pills]:is([active],[aria-selected=true])){background-color:var(--fz-tabs-pill-active-bg, #21add3);color:var(--fz-tabs-pill-active-color, #ffffff);font-weight:var(--fz-tabs-active-weight, 600)}:host([data-variant=pills]:is([active],[aria-selected=true]):hover:not([disabled]):not([aria-disabled=true])){background-color:var(--fz-tabs-pill-active-bg, #21add3);color:var(--fz-tabs-pill-active-color, #ffffff);filter:brightness(0.94)}:host([data-variant=pills][data-orientation=vertical]){justify-content:flex-start;border-radius:var(--fz-tabs-border-radius, 3px)}@container (max-width: 520px){:host([data-orientation=vertical]){justify-content:center;border:1px solid rgba(0,0,0,0);border-radius:var(--fz-tabs-border-radius, 3px) var(--fz-tabs-border-radius, 3px) 0 0}:host([data-orientation=vertical]:is([active],[aria-selected=true])){border-color:var(--fz-tabs-border-color, #dbdbdb);border-bottom-color:var(--fz-tabs-panel-bg, #ffffff);background-color:var(--fz-tabs-panel-bg, #ffffff)}:host([data-variant=pills][data-orientation=vertical]){border:none;border-radius:var(--fz-tabs-pill-radius, 999px)}:host([data-variant=pills][data-orientation=vertical]:is([active],[aria-selected=true])){background-color:var(--fz-tabs-pill-active-bg, #21add3);color:var(--fz-tabs-pill-active-color, #ffffff)}}@media(prefers-reduced-motion: reduce){:host,.tab__close{transition:none}}@media(forced-colors: active){:host(:is([active],[aria-selected=true])){outline:2px solid Highlight;outline-offset:-2px;border-color:Highlight}}`, ""]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___;


/***/ },

/***/ 7489
(module, __unused_webpack_exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___ = __webpack_require__(1601);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(6314);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:block;box-sizing:border-box;font-family:inherit;container-type:inline-size}*,*::before,*::after{box-sizing:border-box}.tabs{display:flex;flex-direction:column;width:100%}.tabs__list{display:flex;flex-direction:row;align-items:flex-end;gap:var(--fz-tabs-gap, 0.25rem);position:relative;overflow-x:auto;scrollbar-width:thin}.tabs__list::after{content:"";position:absolute;left:0;right:0;bottom:0;height:1px;background-color:var(--fz-tabs-border-color, #dbdbdb);z-index:0;pointer-events:none}.tabs__panels{display:block;flex:1 1 auto;min-width:0;border:1px solid var(--fz-tabs-border-color, #dbdbdb);border-top:none;border-radius:0 0 var(--fz-tabs-border-radius, 3px) var(--fz-tabs-border-radius, 3px);background-color:var(--fz-tabs-panel-bg, #ffffff);box-shadow:var(--fz-tabs-box-shadow, none);padding:var(--fz-tabs-panel-padding, 1.25rem)}.tabs__panels--empty{display:none}:host(:is([centered],[align=center],.centered,.fz-tabs--centered)) .tabs__list{justify-content:center}:host(:is([end],[align=end],.end,.fz-tabs--end)) .tabs__list{justify-content:flex-end}:host(:is([stretch],[justified],[full-width],.stretch,.justified,.fz-tabs--stretch)) .tabs__list{gap:var(--fz-tabs-gap, 0)}:host(:is([pills],[variant=pills],.pills,.fz-tabs--pills)) .tabs__list{align-items:stretch;gap:var(--fz-tabs-gap, 0.35rem)}:host(:is([pills],[variant=pills],.pills,.fz-tabs--pills)) .tabs__list::after{display:none}:host(:is([pills],[variant=pills],.pills,.fz-tabs--pills)) .tabs__panels{border:none;border-radius:0;background-color:rgba(0,0,0,0);box-shadow:none;padding:var(--fz-tabs-pills-panel-padding, 1rem 0)}:host(:is([vertical],[orientation=vertical],.vertical,.fz-tabs--vertical)) .tabs{flex-direction:row;align-items:stretch;gap:0}:host(:is([vertical],[orientation=vertical],.vertical,.fz-tabs--vertical)) .tabs__list{flex-direction:column;align-items:stretch;flex-shrink:0;overflow-x:visible;overflow-y:auto;min-width:var(--fz-tabs-vertical-list-width, 160px)}:host(:is([vertical],[orientation=vertical],.vertical,.fz-tabs--vertical)) .tabs__list::after{left:auto;top:0;right:0;bottom:0;width:1px;height:auto}:host(:is([vertical],[orientation=vertical],.vertical,.fz-tabs--vertical)) .tabs__panels{border:1px solid var(--fz-tabs-border-color, #dbdbdb);border-left:none;border-radius:0 var(--fz-tabs-border-radius, 3px) var(--fz-tabs-border-radius, 3px) 0;padding:var(--fz-tabs-panel-padding, 1.25rem)}:host(:is([vertical],[orientation=vertical],.vertical,.fz-tabs--vertical):is([pills],[variant=pills],.pills,.fz-tabs--pills)) .tabs{gap:var(--fz-tabs-vertical-gap, 1.25rem)}:host(:is([vertical],[orientation=vertical],.vertical,.fz-tabs--vertical):is([pills],[variant=pills],.pills,.fz-tabs--pills)) .tabs__list::after{display:none}:host(:is([vertical],[orientation=vertical],.vertical,.fz-tabs--vertical):is([pills],[variant=pills],.pills,.fz-tabs--pills)) .tabs__panels{border:none;border-radius:0;background-color:rgba(0,0,0,0);box-shadow:none;padding:var(--fz-tabs-vertical-panel-padding, 0.25rem 0)}@container (max-width: 520px){:host(:is([vertical],[orientation=vertical],.vertical,.fz-tabs--vertical)) .tabs{flex-direction:column}:host(:is([vertical],[orientation=vertical],.vertical,.fz-tabs--vertical)) .tabs__list{flex-direction:row;align-items:flex-end;overflow-x:auto;min-width:0}:host(:is([vertical],[orientation=vertical],.vertical,.fz-tabs--vertical)) .tabs__list::after{left:0;right:0;top:auto;bottom:0;width:auto;height:1px}:host(:is([vertical],[orientation=vertical],.vertical,.fz-tabs--vertical)) .tabs__panels{border-left:1px solid var(--fz-tabs-border-color, #dbdbdb);border-top:none;border-radius:0 0 var(--fz-tabs-border-radius, 3px) var(--fz-tabs-border-radius, 3px)}:host(:is([vertical],[orientation=vertical],.vertical,.fz-tabs--vertical):is([pills],[variant=pills],.pills,.fz-tabs--pills)) .tabs{gap:0}:host(:is([vertical],[orientation=vertical],.vertical,.fz-tabs--vertical):is([pills],[variant=pills],.pills,.fz-tabs--pills)) .tabs__list{align-items:stretch}:host(:is([vertical],[orientation=vertical],.vertical,.fz-tabs--vertical):is([pills],[variant=pills],.pills,.fz-tabs--pills)) .tabs__list::after{display:none}:host(:is([vertical],[orientation=vertical],.vertical,.fz-tabs--vertical):is([pills],[variant=pills],.pills,.fz-tabs--pills)) .tabs__panels{border:none;border-radius:0;padding:var(--fz-tabs-pills-panel-padding, 1rem 0)}}@media(forced-colors: active){.tabs__panels{border-color:CanvasText}.tabs__list::after{background-color:CanvasText}}`, ""]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___;


/***/ },

/***/ 5035
(module, __unused_webpack_exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___ = __webpack_require__(1601);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(6314);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:inline-flex;position:relative;vertical-align:middle;box-sizing:border-box;font-family:inherit}*,*::before,*::after{box-sizing:border-box}.tooltip{position:relative;display:inline-flex;align-items:center}.tooltip__trigger{display:inline-flex;align-items:center}.tooltip__bubble{position:absolute;z-index:var(--fz-tooltip-z-index, 1100);pointer-events:none;opacity:0;visibility:hidden;width:max-content;max-width:var(--fz-tooltip-max-width, 240px);padding:var(--fz-tooltip-padding, 0.4em 0.7em);font-size:var(--fz-tooltip-font-size, 12px);font-weight:var(--fz-tooltip-font-weight, 500);line-height:1.35;text-align:center;background-color:var(--fz-tooltip-bg, #1e293b);color:var(--fz-tooltip-color, #ffffff);border:1px solid var(--fz-tooltip-border-color, transparent);border-radius:var(--fz-tooltip-border-radius, 4px);box-shadow:var(--fz-tooltip-box-shadow, 3.6px 3.6px 12px rgba(0, 0, 0, 0.2));transition:opacity .14s ease,transform .14s ease,visibility .14s ease}.tooltip__arrow{position:absolute;width:8px;height:8px;background-color:var(--fz-tooltip-bg, #1e293b);border:1px solid var(--fz-tooltip-border-color, transparent);transform:rotate(45deg)}:host([no-arrow]) .tooltip__arrow{display:none}.tooltip__bubble[data-placement=top]{bottom:calc(100% + 8px);left:50%;transform:translateX(-50%) translateY(4px)}.tooltip__bubble[data-placement=top] .tooltip__arrow{bottom:-5px;left:calc(50% - 4px);border-top:none;border-left:none}.tooltip--open .tooltip__bubble[data-placement=top]{transform:translateX(-50%) translateY(0)}.tooltip__bubble[data-placement=bottom]{top:calc(100% + 8px);left:50%;transform:translateX(-50%) translateY(-4px)}.tooltip__bubble[data-placement=bottom] .tooltip__arrow{top:-5px;left:calc(50% - 4px);border-bottom:none;border-right:none}.tooltip--open .tooltip__bubble[data-placement=bottom]{transform:translateX(-50%) translateY(0)}.tooltip__bubble[data-placement=left]{right:calc(100% + 8px);top:50%;transform:translateY(-50%) translateX(4px)}.tooltip__bubble[data-placement=left] .tooltip__arrow{right:-5px;top:calc(50% - 4px);border-bottom:none;border-left:none}.tooltip--open .tooltip__bubble[data-placement=left]{transform:translateY(-50%) translateX(0)}.tooltip__bubble[data-placement=right]{left:calc(100% + 8px);top:50%;transform:translateY(-50%) translateX(-4px)}.tooltip__bubble[data-placement=right] .tooltip__arrow{left:-5px;top:calc(50% - 4px);border-top:none;border-right:none}.tooltip--open .tooltip__bubble[data-placement=right]{transform:translateY(-50%) translateX(0)}.tooltip--open .tooltip__bubble{opacity:1;visibility:visible}@media(prefers-reduced-motion: reduce){.tooltip__bubble{transition:none}}@media(forced-colors: active){.tooltip__bubble{border:1px solid CanvasText}}`, ""]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___;


/***/ },

/***/ 6314
(module) {

"use strict";


/*
  MIT License http://www.opensource.org/licenses/mit-license.php
  Author Tobias Koppers @sokra
*/
module.exports = function (cssWithMappingToString) {
  var list = [];

  // return the list of modules as css string
  list.toString = function toString() {
    return this.map(function (item) {
      var content = "";
      var needLayer = typeof item[5] !== "undefined";
      if (item[4]) {
        content += "@supports (".concat(item[4], ") {");
      }
      if (item[2]) {
        content += "@media ".concat(item[2], " {");
      }
      if (needLayer) {
        content += "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {");
      }
      content += cssWithMappingToString(item);
      if (needLayer) {
        content += "}";
      }
      if (item[2]) {
        content += "}";
      }
      if (item[4]) {
        content += "}";
      }
      return content;
    }).join("");
  };

  // import a list of modules into the list
  list.i = function i(modules, media, dedupe, supports, layer) {
    if (typeof modules === "string") {
      modules = [[null, modules, undefined]];
    }
    var alreadyImportedModules = {};
    if (dedupe) {
      for (var k = 0; k < this.length; k++) {
        var id = this[k][0];
        if (id != null) {
          alreadyImportedModules[id] = true;
        }
      }
    }
    for (var _k = 0; _k < modules.length; _k++) {
      var item = [].concat(modules[_k]);
      if (dedupe && alreadyImportedModules[item[0]]) {
        continue;
      }
      if (typeof layer !== "undefined") {
        if (typeof item[5] === "undefined") {
          item[5] = layer;
        } else {
          item[1] = "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {").concat(item[1], "}");
          item[5] = layer;
        }
      }
      if (media) {
        if (!item[2]) {
          item[2] = media;
        } else {
          item[1] = "@media ".concat(item[2], " {").concat(item[1], "}");
          item[2] = media;
        }
      }
      if (supports) {
        if (!item[4]) {
          item[4] = "".concat(supports);
        } else {
          item[1] = "@supports (".concat(item[4], ") {").concat(item[1], "}");
          item[4] = supports;
        }
      }
      list.push(item);
    }
  };
  return list;
};

/***/ },

/***/ 1601
(module) {

"use strict";


module.exports = function (i) {
  return i[1];
};

/***/ },

/***/ 5947
(module, __unused_webpack_exports, __webpack_require__) {


        var result = __webpack_require__(5703);

        if (result && result.__esModule) {
            result = result.default;
        }

        if (typeof result === "string") {
            module.exports = result;
        } else {
            module.exports = result.toString();
        }
    

/***/ },

/***/ 7663
(module, __unused_webpack_exports, __webpack_require__) {


        var result = __webpack_require__(4747);

        if (result && result.__esModule) {
            result = result.default;
        }

        if (typeof result === "string") {
            module.exports = result;
        } else {
            module.exports = result.toString();
        }
    

/***/ },

/***/ 4302
(module, __unused_webpack_exports, __webpack_require__) {


        var result = __webpack_require__(7706);

        if (result && result.__esModule) {
            result = result.default;
        }

        if (typeof result === "string") {
            module.exports = result;
        } else {
            module.exports = result.toString();
        }
    

/***/ },

/***/ 9191
(module, __unused_webpack_exports, __webpack_require__) {


        var result = __webpack_require__(9827);

        if (result && result.__esModule) {
            result = result.default;
        }

        if (typeof result === "string") {
            module.exports = result;
        } else {
            module.exports = result.toString();
        }
    

/***/ },

/***/ 9495
(module, __unused_webpack_exports, __webpack_require__) {


        var result = __webpack_require__(3779);

        if (result && result.__esModule) {
            result = result.default;
        }

        if (typeof result === "string") {
            module.exports = result;
        } else {
            module.exports = result.toString();
        }
    

/***/ },

/***/ 4732
(module, __unused_webpack_exports, __webpack_require__) {


        var result = __webpack_require__(9568);

        if (result && result.__esModule) {
            result = result.default;
        }

        if (typeof result === "string") {
            module.exports = result;
        } else {
            module.exports = result.toString();
        }
    

/***/ },

/***/ 343
(module, __unused_webpack_exports, __webpack_require__) {


        var result = __webpack_require__(2467);

        if (result && result.__esModule) {
            result = result.default;
        }

        if (typeof result === "string") {
            module.exports = result;
        } else {
            module.exports = result.toString();
        }
    

/***/ },

/***/ 6981
(module, __unused_webpack_exports, __webpack_require__) {


        var result = __webpack_require__(9009);

        if (result && result.__esModule) {
            result = result.default;
        }

        if (typeof result === "string") {
            module.exports = result;
        } else {
            module.exports = result.toString();
        }
    

/***/ },

/***/ 4863
(module, __unused_webpack_exports, __webpack_require__) {


        var result = __webpack_require__(1435);

        if (result && result.__esModule) {
            result = result.default;
        }

        if (typeof result === "string") {
            module.exports = result;
        } else {
            module.exports = result.toString();
        }
    

/***/ },

/***/ 3319
(module, __unused_webpack_exports, __webpack_require__) {


        var result = __webpack_require__(7299);

        if (result && result.__esModule) {
            result = result.default;
        }

        if (typeof result === "string") {
            module.exports = result;
        } else {
            module.exports = result.toString();
        }
    

/***/ },

/***/ 9815
(module, __unused_webpack_exports, __webpack_require__) {


        var result = __webpack_require__(2819);

        if (result && result.__esModule) {
            result = result.default;
        }

        if (typeof result === "string") {
            module.exports = result;
        } else {
            module.exports = result.toString();
        }
    

/***/ },

/***/ 3368
(module, __unused_webpack_exports, __webpack_require__) {


        var result = __webpack_require__(8356);

        if (result && result.__esModule) {
            result = result.default;
        }

        if (typeof result === "string") {
            module.exports = result;
        } else {
            module.exports = result.toString();
        }
    

/***/ },

/***/ 2780
(module, __unused_webpack_exports, __webpack_require__) {


        var result = __webpack_require__(7224);

        if (result && result.__esModule) {
            result = result.default;
        }

        if (typeof result === "string") {
            module.exports = result;
        } else {
            module.exports = result.toString();
        }
    

/***/ },

/***/ 1743
(module, __unused_webpack_exports, __webpack_require__) {


        var result = __webpack_require__(9680);

        if (result && result.__esModule) {
            result = result.default;
        }

        if (typeof result === "string") {
            module.exports = result;
        } else {
            module.exports = result.toString();
        }
    

/***/ },

/***/ 3253
(module, __unused_webpack_exports, __webpack_require__) {


        var result = __webpack_require__(4489);

        if (result && result.__esModule) {
            result = result.default;
        }

        if (typeof result === "string") {
            module.exports = result;
        } else {
            module.exports = result.toString();
        }
    

/***/ },

/***/ 2797
(module, __unused_webpack_exports, __webpack_require__) {


        var result = __webpack_require__(9305);

        if (result && result.__esModule) {
            result = result.default;
        }

        if (typeof result === "string") {
            module.exports = result;
        } else {
            module.exports = result.toString();
        }
    

/***/ },

/***/ 327
(module, __unused_webpack_exports, __webpack_require__) {


        var result = __webpack_require__(4531);

        if (result && result.__esModule) {
            result = result.default;
        }

        if (typeof result === "string") {
            module.exports = result;
        } else {
            module.exports = result.toString();
        }
    

/***/ },

/***/ 5141
(module, __unused_webpack_exports, __webpack_require__) {


        var result = __webpack_require__(8881);

        if (result && result.__esModule) {
            result = result.default;
        }

        if (typeof result === "string") {
            module.exports = result;
        } else {
            module.exports = result.toString();
        }
    

/***/ },

/***/ 2831
(module, __unused_webpack_exports, __webpack_require__) {


        var result = __webpack_require__(6699);

        if (result && result.__esModule) {
            result = result.default;
        }

        if (typeof result === "string") {
            module.exports = result;
        } else {
            module.exports = result.toString();
        }
    

/***/ },

/***/ 2063
(module, __unused_webpack_exports, __webpack_require__) {


        var result = __webpack_require__(7099);

        if (result && result.__esModule) {
            result = result.default;
        }

        if (typeof result === "string") {
            module.exports = result;
        } else {
            module.exports = result.toString();
        }
    

/***/ },

/***/ 8175
(module, __unused_webpack_exports, __webpack_require__) {


        var result = __webpack_require__(9947);

        if (result && result.__esModule) {
            result = result.default;
        }

        if (typeof result === "string") {
            module.exports = result;
        } else {
            module.exports = result.toString();
        }
    

/***/ },

/***/ 4615
(module, __unused_webpack_exports, __webpack_require__) {


        var result = __webpack_require__(7875);

        if (result && result.__esModule) {
            result = result.default;
        }

        if (typeof result === "string") {
            module.exports = result;
        } else {
            module.exports = result.toString();
        }
    

/***/ },

/***/ 6937
(module, __unused_webpack_exports, __webpack_require__) {


        var result = __webpack_require__(1077);

        if (result && result.__esModule) {
            result = result.default;
        }

        if (typeof result === "string") {
            module.exports = result;
        } else {
            module.exports = result.toString();
        }
    

/***/ },

/***/ 9955
(module, __unused_webpack_exports, __webpack_require__) {


        var result = __webpack_require__(4023);

        if (result && result.__esModule) {
            result = result.default;
        }

        if (typeof result === "string") {
            module.exports = result;
        } else {
            module.exports = result.toString();
        }
    

/***/ },

/***/ 7452
(module, __unused_webpack_exports, __webpack_require__) {


        var result = __webpack_require__(3232);

        if (result && result.__esModule) {
            result = result.default;
        }

        if (typeof result === "string") {
            module.exports = result;
        } else {
            module.exports = result.toString();
        }
    

/***/ },

/***/ 6997
(module, __unused_webpack_exports, __webpack_require__) {


        var result = __webpack_require__(7489);

        if (result && result.__esModule) {
            result = result.default;
        }

        if (typeof result === "string") {
            module.exports = result;
        } else {
            module.exports = result.toString();
        }
    

/***/ },

/***/ 8639
(module, __unused_webpack_exports, __webpack_require__) {


        var result = __webpack_require__(5035);

        if (result && result.__esModule) {
            result = result.default;
        }

        if (typeof result === "string") {
            module.exports = result;
        } else {
            module.exports = result.toString();
        }
    

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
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
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/ 	
/************************************************************************/
let __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be in strict mode.
(() => {
"use strict";
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  BadgeComponent: () => (/* reexport */ BadgeComponent),
  BreadcrumbComponent: () => (/* reexport */ BreadcrumbComponent),
  BreadcrumbItemComponent: () => (/* reexport */ BreadcrumbItemComponent),
  CalloutComponent: () => (/* reexport */ CalloutComponent),
  ComboboxComponent: () => (/* reexport */ ComboboxComponent),
  DialogComponent: () => (/* reexport */ DialogComponent),
  DrawerComponent: () => (/* reexport */ DrawerComponent),
  FileUploadComponent: () => (/* reexport */ FileUploadComponent),
  NotificationComponent: () => (/* reexport */ NotificationComponent),
  PaginationComponent: () => (/* reexport */ PaginationComponent),
  PopoverComponent: () => (/* reexport */ PopoverComponent),
  ProgressComponent: () => (/* reexport */ ProgressComponent),
  SkeletonComponent: () => (/* reexport */ SkeletonComponent),
  SpinnerComponent: () => (/* reexport */ SpinnerComponent),
  SwitchComponent: () => (/* reexport */ SwitchComponent),
  TabComponent: () => (/* reexport */ TabComponent),
  TabPanelComponent: () => (/* reexport */ TabPanelComponent),
  TabsComponent: () => (/* reexport */ TabsComponent),
  TooltipComponent: () => (/* reexport */ TooltipComponent),
  dialog: () => (/* reexport */ dialog_dialog),
  initialize: () => (/* binding */ initialize),
  notify: () => (/* reexport */ notify)
});

// EXTERNAL MODULE: ./js/components/cards/cards.css
var cards = __webpack_require__(4732);
;// ./js/components/cards/cards.js


class CardComponent extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({mode: 'open'}).innerHTML = 
            `<style>
                ${cards}
            </style>
            <div class="card">
                <slot name="image"></slot>
                <div class="card__body">
                    <slot name="title"></slot>
                    <slot></slot>
                </div>
            </div>`
    }
}

// EXTERNAL MODULE: ./js/components/dropdown/dropdown.scss
var dropdown = __webpack_require__(3319);
;// ./js/components/dropdown/dropdown.js


class DropdownComponent extends HTMLElement {
    static get observedAttributes() {
        return ['no-arrow', 'arrow', 'without-arrow', 'no-caret']
    }

    #button
    #contents

    #onDocumentClick = (event) => {
        if (!event.composedPath().includes(this)) {
            this.close()
        }
    }

    get noArrow() {
        return this.hasAttribute('no-arrow') ||
            this.hasAttribute('without-arrow') ||
            this.hasAttribute('no-caret') ||
            this.getAttribute('arrow') === 'false' ||
            this.getAttribute('arrow') === 'none' ||
            this.classList.contains('no-arrow') ||
            this.classList.contains('fz-dropdown--no-arrow') ||
            this.classList.contains('dropdown--no-arrow')
    }

    set noArrow(value) {
        if (value) {
            this.setAttribute('no-arrow', '')
        } else {
            this.removeAttribute('no-arrow')
            this.removeAttribute('without-arrow')
            this.removeAttribute('no-caret')
            if (this.getAttribute('arrow') === 'false' || this.getAttribute('arrow') === 'none') {
                this.removeAttribute('arrow')
            }
        }
    }

    get arrow() {
        return !this.noArrow
    }

    set arrow(value) {
        if (!value || value === 'false' || value === 'none') {
            this.noArrow = true
        } else {
            this.noArrow = false
        }
    }

    constructor() {
        super()
        this.attachShadow({mode: 'open'}).innerHTML =
            `<style>
                ${dropdown}
            </style>
            <div class="dropdown">
                <slot name="button"></slot>
                <div class="contents">
                    <slot></slot>
                </div>
            </div>`

        this.#button = this.shadowRoot.querySelector('slot[name="button"]')
        this.#contents = this.shadowRoot.querySelector('.contents')
    }

    connectedCallback() {
        this.#button.addEventListener('click', this.#onButtonClick)
    }

    disconnectedCallback() {
        this.#button.removeEventListener('click', this.#onButtonClick)
        this.close()
    }

    #onButtonClick = () => {
        this.toggle()
    }

    open() {
        this.#contents.classList.add('active')
        document.addEventListener('click', this.#onDocumentClick)
    }

    close() {
        this.#contents.classList.remove('active')
        document.removeEventListener('click', this.#onDocumentClick)
    }

    toggle() {
        if (this.#contents.classList.contains('active')) {
            this.close()
        } else {
            this.open()
        }
    }
}

// EXTERNAL MODULE: ./js/components/menu/menu.scss
var menu = __webpack_require__(327);
// EXTERNAL MODULE: ./js/components/menu/menu-item.scss
var menu_item = __webpack_require__(3253);
// EXTERNAL MODULE: ./js/components/menu/menu-separator.scss
var menu_separator = __webpack_require__(2797);
;// ./js/components/menu/menu.js




class MenuComponent extends HTMLElement {
    constructor() {
        super()
        this.attachShadow({ mode: 'open' }).innerHTML =
            `<style>
                ${menu}
            </style>
            <div class="menu" role="menu">
                <slot></slot>
            </div>`
    }
}

class MenuItemComponent extends HTMLElement {
    #parentMenu = null

    constructor() {
        super()
        this.attachShadow({ mode: 'open' }).innerHTML =
            `<style>
                ${menu_item}
            </style>
            <div class="menu-item" role="menuitem">
                <slot></slot>
            </div>`
    }

    connectedCallback() {
        this.#parentMenu = this.closest('fz-menu')
        if (!this.#parentMenu) {
            console.warn('<fz-menu-item> should be nested inside an <fz-menu>.', this)
        }

        if (this.hasAttribute('disabled')) {
            this.setAttribute('aria-disabled', 'true')
        }
    }
}

class MenuSeparatorComponent extends HTMLElement {
    #parentMenu = null

    constructor() {
        super()
        this.attachShadow({ mode: 'open' }).innerHTML =
            `<style>
                ${menu_separator}
            </style>
            <hr class="menu-separator" role="separator" aria-orientation="horizontal" />`
    }

    connectedCallback() {
        this.#parentMenu = this.closest('fz-menu')
        if (!this.#parentMenu) {
            console.warn('<fz-menu-separator> should be nested inside an <fz-menu>.', this)
        }
    }
}

// EXTERNAL MODULE: ./js/components/layouts/appframe.scss
var appframe = __webpack_require__(3368);
// EXTERNAL MODULE: ./js/components/layouts/sidebar.scss
var sidebar = __webpack_require__(2780);
// EXTERNAL MODULE: ./js/components/layouts/sidebaritem.scss
var sidebaritem = __webpack_require__(1743);
;// ./js/components/layouts/layouts.js




class AppFrameComponent extends HTMLElement {
    #toggle
    #backdrop
    #mediaQuery = window.matchMedia('(max-width: 600px)')

    static get observedAttributes() {
        return ['open']
    }

    constructor() {
        super()
        this.attachShadow({ mode: 'open' }).innerHTML =
            `<style>${appframe}</style>
            <div id="wrapper">
                <header>
                    <button type="button" class="menu-toggle" aria-label="Toggle navigation" aria-expanded="false">
                        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                            <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>
                        </svg>
                    </button>
                    <slot name="logo"></slot>
                    <slot name="search"></slot>
                    <slot name="topnav"></slot>
                </header>
                <aside>
                    <slot name="sidebar"></slot>
                </aside>
                <div class="backdrop"></div>
                <main>
                    <slot></slot>
                </main>
                <footer>
                    <slot name="footer"></slot>
                </footer>
            </div>`

        this.#toggle = this.shadowRoot.querySelector('.menu-toggle')
        this.#backdrop = this.shadowRoot.querySelector('.backdrop')

        const logoSlot = this.shadowRoot.querySelector('slot[name="logo"]')
        if (logoSlot) {
            logoSlot.addEventListener('slotchange', () => this.#styleLogoSlot(logoSlot))
            this.#styleLogoSlot(logoSlot)
        }

        this.#toggle.addEventListener('click', () => { this.open = !this.open })
        this.#backdrop.addEventListener('click', () => { this.open = false })
        this.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && this.open) {
                this.open = false
                this.#toggle.focus()
            }
        })
    }

    // Whether the off-canvas sidebar is open (only meaningful on narrow viewports).
    get open() {
        return this.hasAttribute('open')
    }

    set open(value) {
        this.toggleAttribute('open', Boolean(value))
    }

    connectedCallback() {
        this.#mediaQuery.addEventListener('change', this.#onViewportChange)
    }

    disconnectedCallback() {
        this.#mediaQuery.removeEventListener('change', this.#onViewportChange)
    }

    attributeChangedCallback(name) {
        if (name === 'open') {
            this.#toggle.setAttribute('aria-expanded', String(this.open))
        }
    }

    // Leaving the narrow layout always resets the drawer to closed.
    #onViewportChange = () => {
        this.open = false
    }

    #styleLogoSlot(slot) {
        const assigned = slot.assignedElements({ flatten: true })
        for (const el of assigned) {
            const images = el.matches('img') ? [el] : Array.from(el.querySelectorAll('img'))
            for (const img of images) {
                img.style.height = '100%'
                img.style.width = 'auto'
                img.style.objectFit = 'contain'
                img.style.boxSizing = 'border-box'
            }
        }
    }
}

class SidebarComponent extends HTMLElement {
    constructor() {
        super()
        this.attachShadow({ mode: 'open' }).innerHTML =
            `<style>${sidebar}</style>
            <div id="sidebar">
                <slot></slot>
            </div>`
    }
}

class SidebarItemComponent extends HTMLElement {
    #row
    #defaultSlot
    #childrenSlot

    static get observedAttributes() {
        return ['selected', 'expanded']
    }

    constructor() {
        super()
        this.attachShadow({ mode: 'open' }).innerHTML =
            `<style>${sidebaritem}</style>
            <div class="sidebar-item">
                <slot name="icon"></slot>
                <slot></slot>
                <span class="sidebar-item__caret" aria-hidden="true"></span>
            </div>
            <div class="sidebar-item__children">
                <slot name="subitems"></slot>
            </div>`

        this.#row = this.shadowRoot.querySelector('.sidebar-item')
        this.#defaultSlot = this.shadowRoot.querySelector('slot:not([name])')
        this.#childrenSlot = this.shadowRoot.querySelector('slot[name="subitems"]')

        this.#defaultSlot.addEventListener('slotchange', () => this.#moveNestedSidebars())
        this.#childrenSlot.addEventListener('slotchange', () => this.#updateChildren())
        this.#row.addEventListener('click', () => this.#toggle())
        this.#row.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                this.#toggle()
            }
        })
    }

    get selected() {
        return this.hasAttribute('selected')
    }

    set selected(value) {
        this.toggleAttribute('selected', Boolean(value))
    }

    get expanded() {
        return this.hasAttribute('expanded')
    }

    set expanded(value) {
        this.toggleAttribute('expanded', Boolean(value))
    }

    get hasChildren() {
        return this.#childrenSlot.assignedElements().length > 0
    }

    connectedCallback() {
        this.#moveNestedSidebars()
        this.#updateChildren()
        this.#updateAria()
    }

    attributeChangedCallback(name) {
        if (name === 'selected' || name === 'expanded') {
            this.#updateAria()
        }
    }

    // A nested <fz-sidebar> written as a plain child is reassigned to the
    // "subitems" slot so it renders below the row instead of inline.
    #moveNestedSidebars() {
        for (const child of this.children) {
            if (child.matches('fz-sidebar, .sidebar') && !child.hasAttribute('slot')) {
                child.setAttribute('slot', 'subitems')
            }
        }
    }

    #updateChildren() {
        const hasChildren = this.hasChildren
        this.toggleAttribute('has-children', hasChildren)
        if (hasChildren) {
            this.#row.setAttribute('role', 'button')
            this.#row.setAttribute('tabindex', '0')
        } else {
            this.#row.removeAttribute('role')
            this.#row.removeAttribute('tabindex')
        }
        this.#updateAria()
    }

    #toggle() {
        if (this.hasChildren) {
            this.expanded = !this.expanded
        }
    }

    #updateAria() {
        if (this.selected) {
            this.setAttribute('aria-current', 'page')
        } else {
            this.removeAttribute('aria-current')
        }

        if (this.hasChildren) {
            this.#row.setAttribute('aria-expanded', String(this.expanded))
        } else {
            this.#row.removeAttribute('aria-expanded')
        }
    }
}



// EXTERNAL MODULE: ./js/components/avatars/avatars.scss
var avatars = __webpack_require__(5947);
;// ./js/components/avatars/avatars.js


class AvatarComponent extends HTMLElement {
    constructor() {
        super()
        this.attachShadow({ mode: 'open' }).innerHTML =
            `<style>
                ${avatars}
            </style>
            <div class="avatar">
                <slot name="image"></slot>
                <slot name="name"></slot>
                <slot name="subname"></slot>
            </div>`
    }
}
// EXTERNAL MODULE: ./js/components/callout/callout.scss
var callout = __webpack_require__(9495);
;// ./js/components/callout/callout.js


const DEFAULT_ICONS = {
    notification: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`,
    info: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`,
    error: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`,
    danger: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`,
    warning: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`,
    success: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="9 11 12 14 22 4"></polyline></svg>`,
    neutral: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>`,
    default: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`
};

class CalloutComponent extends HTMLElement {
    static get observedAttributes() {
        return [
            'classification',
            'type',
            'notification',
            'info',
            'error',
            'danger',
            'warning',
            'success',
            'neutral',
            'closable',
            'dismissible'
        ];
    }

    #defaultIconEl;
    #closeBtn;

    constructor() {
        super();
        this.attachShadow({ mode: 'open' }).innerHTML = `
            <style>${callout}</style>
            <div class="callout" role="status" aria-live="polite">
                <div class="callout__icon">
                    <slot name="icon">
                        <span class="callout__default-icon"></span>
                    </slot>
                </div>
                <div class="callout__content">
                    <div class="callout__title">
                        <slot name="title"></slot>
                    </div>
                    <div class="callout__body">
                        <slot></slot>
                    </div>
                </div>
                <div class="callout__actions">
                    <slot name="action"></slot>
                    <button type="button" class="callout__close" aria-label="Dismiss">
                        <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>
                </div>
            </div>
        `;

        this.#defaultIconEl = this.shadowRoot.querySelector('.callout__default-icon');
        this.#closeBtn = this.shadowRoot.querySelector('.callout__close');

        this.#closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.dismiss();
        });

        this.#updateIcon();
    }

    connectedCallback() {
        this.#updateIcon();
    }

    attributeChangedCallback(name) {
        if (name !== 'closable' && name !== 'dismissible') {
            this.#updateIcon();
        }
    }

    #updateIcon() {
        if (!this.#defaultIconEl) return;
        const cls = this.getClassification();
        const iconSvg = DEFAULT_ICONS[cls] || DEFAULT_ICONS.default;
        this.#defaultIconEl.innerHTML = iconSvg;
    }

    getClassification() {
        const attr = this.getAttribute('classification') || this.getAttribute('type');
        if (attr) return attr.toLowerCase();
        for (const name of ['notification', 'info', 'error', 'danger', 'warning', 'success', 'neutral']) {
            if (this.hasAttribute(name) || this.classList.contains(name) || this.classList.contains(`fz-callout--${name}`)) {
                return name;
            }
        }
        return 'notification';
    }

    dismiss() {
        const event = new CustomEvent('dismiss', { bubbles: true, composed: true, cancelable: true });
        this.dispatchEvent(event);
        if (!event.defaultPrevented) {
            this.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
            this.style.opacity = '0';
            this.style.transform = 'translateY(-4px)';
            setTimeout(() => {
                this.remove();
                this.dispatchEvent(new CustomEvent('dismissed', { bubbles: true, composed: true }));
            }, 200);
        }
    }

    close() {
        this.dismiss();
    }
}

class NotificationComponent extends CalloutComponent {
    connectedCallback() {
        super.connectedCallback?.();
        if (!this.hasAttribute('classification') && !this.hasAttribute('type')) {
            this.setAttribute('classification', 'notification');
        }
    }
}

/**
 * Display a notification using the callout component.
 *
 * @param {string|Object} optionsOrMessage
 * @param {Object} [maybeOptions]
 * @returns {CalloutComponent} The created callout element.
 */
function notify(optionsOrMessage, maybeOptions = {}) {
    const options = typeof optionsOrMessage === 'string'
        ? { message: optionsOrMessage, ...maybeOptions }
        : { ...optionsOrMessage };

    const {
        message = '',
        title = '',
        classification = 'notification',
        layer = '2',
        corner = 'subtle',
        duration = 4500,
        closable = true,
        icon = null,
        position = 'top-right',
        container = null
    } = options;

    let targetContainer = container;
    if (!targetContainer) {
        let containerEl = document.querySelector(`.fz-notification-container.fz-notification-container--${position}`);
        if (!containerEl) {
            containerEl = document.createElement('div');
            containerEl.className = `fz-notification-container fz-notification-container--${position}`;
            document.body.appendChild(containerEl);
        }
        targetContainer = containerEl;
    }

    const callout = document.createElement('fz-callout');
    callout.setAttribute('classification', classification);
    callout.setAttribute('layer', String(layer));
    if (corner) callout.setAttribute('corner', corner);
    if (closable) callout.setAttribute('closable', '');

    if (icon) {
        const iconEl = document.createElement('span');
        iconEl.slot = 'icon';
        if (typeof icon === 'string') {
            iconEl.innerHTML = icon;
        } else if (icon instanceof Node) {
            iconEl.appendChild(icon);
        }
        callout.appendChild(iconEl);
    }

    if (title) {
        const titleEl = document.createElement('span');
        titleEl.slot = 'title';
        titleEl.textContent = title;
        callout.appendChild(titleEl);
    }

    if (message) {
        const bodyEl = document.createElement('div');
        if (typeof message === 'string') {
            bodyEl.innerHTML = message;
        } else if (message instanceof Node) {
            bodyEl.appendChild(message);
        }
        callout.appendChild(bodyEl);
    }

    targetContainer.appendChild(callout);

    if (duration > 0) {
        const timer = setTimeout(() => {
            callout.dismiss();
        }, duration);
        callout.addEventListener('dismiss', () => clearTimeout(timer), { once: true });
    }

    return callout;
}

notify.notification = (msg, opts) => notify(msg, { ...opts, classification: 'notification' });
notify.info = (msg, opts) => notify(msg, { ...opts, classification: 'info' });
notify.error = (msg, opts) => notify(msg, { ...opts, classification: 'error' });
notify.warning = (msg, opts) => notify(msg, { ...opts, classification: 'warning' });
notify.success = (msg, opts) => notify(msg, { ...opts, classification: 'success' });

// EXTERNAL MODULE: ./js/components/dialog/dialog.scss
var dialog = __webpack_require__(6981);
;// ./js/components/dialog/dialog.js


const CLOSE_ICON = `<svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;

function hasAssignedContent(slot) {
    if (!slot) return false;
    return slot.assignedNodes({ flatten: true }).some((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) return true;
        if (node.nodeType === Node.TEXT_NODE) return node.textContent.trim().length > 0;
        return false;
    });
}

class DialogComponent extends HTMLElement {
    static get observedAttributes() {
        return [
            'open',
            'heading',
            'label',
            'aria-label',
            'role',
            'alert',
            'non-modal',
            'modal',
            'persistent',
            'static',
            'no-close',
            'non-closable',
            'closable',
            'no-backdrop-close',
            'no-escape'
        ];
    }

    #dialog;
    #surface;
    #header;
    #iconWrap;
    #titleWrap;
    #titleFallback;
    #closeBtn;
    #footer;
    #titleSlot;
    #iconSlot;
    #footerSlot;
    #isSyncingOpen = false;
    #isClosing = false;
    #closeTimer = null;
    #pendingCloseReturnValue = undefined;
    #pointerDownOnBackdrop = false;
    #lastCloseReason = 'api';

    #onHostClick = (event) => {
        const trigger = event.target.closest?.('[data-dialog-close], [dialog-close]');
        if (!trigger || trigger.closest('fz-dialog') !== this) return;
        const rawValue = trigger.hasAttribute('data-dialog-close')
            ? trigger.getAttribute('data-dialog-close')
            : trigger.getAttribute('dialog-close');
        this.close(rawValue || 'close', 'trigger');
    };

    #onHostSubmit = (event) => {
        const form = event.target;
        if (
            form instanceof HTMLFormElement &&
            form.getAttribute('method')?.toLowerCase() === 'dialog' &&
            form.closest('fz-dialog') === this
        ) {
            event.preventDefault();
            this.close(event.submitter?.value ?? '', 'form');
        }
    };

    constructor() {
        super();
        this.attachShadow({ mode: 'open' }).innerHTML = `
            <style>${dialog}</style>
            <dialog class="dialog" part="dialog">
                <div class="dialog__surface" part="surface">
                    <header class="dialog__header" part="header">
                        <div class="dialog__header-content">
                            <span class="dialog__icon dialog__icon--empty" part="icon">
                                <slot name="icon"></slot>
                            </span>
                            <div class="dialog__title" id="dialog-title" part="title">
                                <slot name="title">
                                    <span class="dialog__title-fallback"></span>
                                </slot>
                            </div>
                        </div>
                        <button type="button" class="dialog__close" part="close" aria-label="Close dialog">
                            ${CLOSE_ICON}
                        </button>
                    </header>
                    <div class="dialog__body" part="body">
                        <slot></slot>
                    </div>
                    <footer class="dialog__footer dialog__footer--empty" part="footer">
                        <slot name="footer"></slot>
                    </footer>
                </div>
            </dialog>
        `;

        this.#dialog = this.shadowRoot.querySelector('dialog.dialog');
        this.#surface = this.shadowRoot.querySelector('.dialog__surface');
        this.#header = this.shadowRoot.querySelector('.dialog__header');
        this.#iconWrap = this.shadowRoot.querySelector('.dialog__icon');
        this.#titleWrap = this.shadowRoot.querySelector('.dialog__title');
        this.#titleFallback = this.shadowRoot.querySelector('.dialog__title-fallback');
        this.#closeBtn = this.shadowRoot.querySelector('.dialog__close');
        this.#footer = this.shadowRoot.querySelector('.dialog__footer');
        this.#titleSlot = this.shadowRoot.querySelector('slot[name="title"]');
        this.#iconSlot = this.shadowRoot.querySelector('slot[name="icon"]');
        this.#footerSlot = this.shadowRoot.querySelector('slot[name="footer"]');

        this.#titleSlot.addEventListener('slotchange', () => {
            this.#syncHeader();
            this.#syncAria();
        });
        this.#iconSlot.addEventListener('slotchange', () => this.#syncHeader());
        this.#footerSlot.addEventListener('slotchange', () => this.#syncFooter());

        this.#closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.close('close', 'close-button');
        });

        this.#dialog.addEventListener('cancel', (event) => {
            event.preventDefault();
            if (this.persistent || this.hasAttribute('no-escape')) {
                this.#triggerShake();
                return;
            }
            const cancelEvent = new CustomEvent('cancel', {
                bubbles: true,
                composed: true,
                cancelable: true,
                detail: { reason: 'escape' }
            });
            this.dispatchEvent(cancelEvent);
            if (!cancelEvent.defaultPrevented) {
                this.close('cancel', 'escape');
            }
        });

        this.#dialog.addEventListener('pointerdown', (event) => {
            this.#pointerDownOnBackdrop = event.target === this.#dialog;
        });

        this.#dialog.addEventListener('click', (event) => {
            if (event.target === this.#dialog && this.#pointerDownOnBackdrop) {
                this.#pointerDownOnBackdrop = false;
                if (this.persistent || this.hasAttribute('no-backdrop-close')) {
                    this.#triggerShake();
                    return;
                }
                const cancelEvent = new CustomEvent('cancel', {
                    bubbles: true,
                    composed: true,
                    cancelable: true,
                    detail: { reason: 'backdrop' }
                });
                this.dispatchEvent(cancelEvent);
                if (!cancelEvent.defaultPrevented) {
                    this.close('cancel', 'backdrop');
                }
            } else {
                this.#pointerDownOnBackdrop = false;
            }
        });

        this.#dialog.addEventListener('close', () => {
            this.#clearClosingState();
            this.#isSyncingOpen = true;
            this.removeAttribute('open');
            this.#isSyncingOpen = false;

            const reason = this.#lastCloseReason;
            this.#lastCloseReason = 'api';

            this.dispatchEvent(new CustomEvent('close', {
                bubbles: true,
                composed: true,
                detail: {
                    returnValue: this.#dialog.returnValue,
                    reason
                }
            }));
        });

        this.#dialog.addEventListener('animationend', (event) => {
            if (event.target === this.#dialog && event.animationName === 'fz-dialog-out' && this.#isClosing) {
                this.#finishClose();
            }
        });

        this.#surface.addEventListener('animationend', (event) => {
            if (event.animationName === 'fz-dialog-shake') {
                this.#surface.classList.remove('dialog--shake');
            }
        });
    }

    get open() {
        return this.#dialog.open;
    }

    set open(value) {
        if (value) {
            this.show();
        } else {
            this.close();
        }
    }

    get returnValue() {
        return this.#dialog.returnValue;
    }

    set returnValue(value) {
        this.#dialog.returnValue = value == null ? '' : String(value);
    }

    get persistent() {
        return this.hasAttribute('persistent') || this.hasAttribute('static');
    }

    set persistent(value) {
        this.toggleAttribute('persistent', Boolean(value));
    }

    get closable() {
        return !(
            this.hasAttribute('no-close') ||
            this.hasAttribute('non-closable') ||
            this.getAttribute('closable') === 'false'
        );
    }

    set closable(value) {
        if (value) {
            this.removeAttribute('no-close');
            this.removeAttribute('non-closable');
            if (this.getAttribute('closable') === 'false') {
                this.removeAttribute('closable');
            }
        } else {
            this.setAttribute('no-close', '');
        }
    }

    get nonModal() {
        return this.hasAttribute('non-modal') || this.getAttribute('modal') === 'false';
    }

    set nonModal(value) {
        this.toggleAttribute('non-modal', Boolean(value));
    }

    connectedCallback() {
        this.addEventListener('click', this.#onHostClick);
        this.addEventListener('submit', this.#onHostSubmit);
        this.#syncHeader();
        this.#syncFooter();
        this.#syncAria();

        if (this.hasAttribute('open') && !this.#dialog.open) {
            this.show();
        }
    }

    disconnectedCallback() {
        this.removeEventListener('click', this.#onHostClick);
        this.removeEventListener('submit', this.#onHostSubmit);
        this.#clearClosingState();
        if (this.#dialog.open) {
            this.#dialog.close();
        }
    }

    attributeChangedCallback(name) {
        if (name === 'open') {
            if (this.#isSyncingOpen) return;
            if (this.hasAttribute('open') && !this.#dialog.open) {
                if (this.isConnected) {
                    this.show();
                }
            } else if (!this.hasAttribute('open') && this.#dialog.open) {
                this.close();
            }
        } else if (name === 'heading' || name === 'no-close' || name === 'non-closable' || name === 'closable') {
            this.#syncHeader();
            this.#syncAria();
        } else if (name === 'label' || name === 'aria-label' || name === 'role' || name === 'alert') {
            this.#syncAria();
        }
    }

    showModal() {
        if (this.#isClosing) {
            this.#clearClosingState();
            return;
        }
        if (this.#dialog.open) return;
        if (!this.isConnected) {
            this.#isSyncingOpen = true;
            this.setAttribute('open', '');
            this.#isSyncingOpen = false;
            return;
        }
        this.#syncHeader();
        this.#syncFooter();
        this.#syncAria();
        this.#dialog.showModal();
        this.#isSyncingOpen = true;
        this.setAttribute('open', '');
        this.#isSyncingOpen = false;
        this.dispatchEvent(new CustomEvent('open', { bubbles: true, composed: true }));
    }

    show() {
        if (this.#isClosing) {
            this.#clearClosingState();
            return;
        }
        if (this.#dialog.open) return;
        if (!this.isConnected) {
            this.#isSyncingOpen = true;
            this.setAttribute('open', '');
            this.#isSyncingOpen = false;
            return;
        }
        if (this.nonModal) {
            this.#syncHeader();
            this.#syncFooter();
            this.#syncAria();
            this.#dialog.show();
            this.#isSyncingOpen = true;
            this.setAttribute('open', '');
            this.#isSyncingOpen = false;
            this.dispatchEvent(new CustomEvent('open', { bubbles: true, composed: true }));
        } else {
            this.showModal();
        }
    }

    close(returnValue, reason = 'api') {
        if (!this.#dialog.open || this.#isClosing) return;
        const resolvedValue = returnValue !== undefined ? returnValue : this.#dialog.returnValue;
        const beforeCloseEvent = new CustomEvent('before-close', {
            bubbles: true,
            composed: true,
            cancelable: true,
            detail: { returnValue: resolvedValue, reason }
        });
        this.dispatchEvent(beforeCloseEvent);
        if (beforeCloseEvent.defaultPrevented) return;

        this.#lastCloseReason = reason;
        this.#pendingCloseReturnValue = returnValue !== undefined ? String(returnValue) : undefined;

        const prefersReducedMotion = typeof window !== 'undefined'
            && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion) {
            this.#finishClose();
            return;
        }

        this.#isClosing = true;
        this.#dialog.classList.add('dialog--closing');
        this.#closeTimer = setTimeout(() => {
            if (this.#isClosing) {
                this.#finishClose();
            }
        }, 220);
    }

    #finishClose() {
        const value = this.#pendingCloseReturnValue;
        this.#clearClosingState();
        if (this.#dialog.open) {
            this.#dialog.close(value);
        }
    }

    #clearClosingState() {
        if (this.#closeTimer !== null) {
            clearTimeout(this.#closeTimer);
            this.#closeTimer = null;
        }
        this.#isClosing = false;
        this.#pendingCloseReturnValue = undefined;
        this.#dialog.classList.remove('dialog--closing');
    }

    toggle() {
        if (this.open) {
            this.close();
        } else {
            this.show();
        }
    }

    #syncHeader() {
        const hasTitleSlot = hasAssignedContent(this.#titleSlot);
        const heading = this.getAttribute('heading') || '';
        const hasIcon = hasAssignedContent(this.#iconSlot);

        this.#titleFallback.textContent = hasTitleSlot ? '' : heading;
        this.#iconWrap.classList.toggle('dialog__icon--empty', !hasIcon);

        const hasTitle = hasTitleSlot || heading.trim().length > 0;
        const hideHeader = !hasTitle && !hasIcon && !this.closable;
        this.#header.classList.toggle('dialog__header--hidden', hideHeader);
        this.#titleWrap.style.display = hasTitle ? '' : 'none';
    }

    #syncFooter() {
        const hasFooter = hasAssignedContent(this.#footerSlot);
        this.#footer.classList.toggle('dialog__footer--empty', !hasFooter);
    }

    #syncAria() {
        const hasTitleSlot = hasAssignedContent(this.#titleSlot);
        const heading = this.getAttribute('heading') || '';
        const hasTitle = hasTitleSlot || heading.trim().length > 0;

        if (hasTitle) {
            this.#dialog.setAttribute('aria-labelledby', 'dialog-title');
            this.#dialog.removeAttribute('aria-label');
        } else {
            this.#dialog.removeAttribute('aria-labelledby');
            this.#dialog.setAttribute(
                'aria-label',
                this.getAttribute('label') || this.getAttribute('aria-label') || 'Dialog'
            );
        }

        if (this.getAttribute('role') === 'alertdialog' || this.hasAttribute('alert')) {
            this.#dialog.setAttribute('role', 'alertdialog');
        } else {
            this.#dialog.removeAttribute('role');
        }
    }

    #triggerShake() {
        this.#surface.classList.remove('dialog--shake');
        void this.#surface.offsetWidth;
        this.#surface.classList.add('dialog--shake');
    }
}

const CLASSIFICATION_COLOR = {
    info: 'blue',
    error: 'red',
    danger: 'red',
    warning: 'yellow',
    success: 'green'
};

/**
 * Open a programmatic dialog using <fz-dialog>.
 *
 * @param {string|Object} optionsOrMessage
 * @param {Object} [maybeOptions]
 * @returns {Promise<string>} Resolves with the dialog returnValue when closed.
 */
function dialog_dialog(optionsOrMessage, maybeOptions = {}) {
    if (!customElements.get('fz-dialog')) {
        customElements.define('fz-dialog', DialogComponent);
    }

    const options = typeof optionsOrMessage === 'string'
        ? { message: optionsOrMessage, ...maybeOptions }
        : { ...optionsOrMessage };

    const {
        title = '',
        message = '',
        size = '',
        corner = 'subtle',
        layer = '3',
        color = '',
        classification = '',
        icon = null,
        persistent = false,
        closable = true,
        role = '',
        actions = []
    } = options;

    const el = document.createElement('fz-dialog');
    if (size) el.setAttribute('size', size);
    if (corner) el.setAttribute('corner', corner);
    if (layer !== undefined && layer !== null && layer !== '') el.setAttribute('layer', String(layer));
    if (color) el.setAttribute('color', color);
    if (classification) el.setAttribute('classification', classification);
    if (persistent) el.setAttribute('persistent', '');
    if (!closable) el.setAttribute('no-close', '');
    if (role) el.setAttribute('role', role);

    if (icon) {
        const iconEl = document.createElement('span');
        iconEl.slot = 'icon';
        if (typeof icon === 'string') {
            iconEl.innerHTML = icon;
        } else if (icon instanceof Node) {
            iconEl.appendChild(icon);
        }
        el.appendChild(iconEl);
    }

    if (title) {
        const titleEl = document.createElement('span');
        titleEl.slot = 'title';
        titleEl.textContent = title;
        el.appendChild(titleEl);
    }

    if (message) {
        const bodyEl = document.createElement('div');
        if (typeof message === 'string') {
            bodyEl.innerHTML = message;
        } else if (message instanceof Node) {
            bodyEl.appendChild(message);
        }
        el.appendChild(bodyEl);
    }

    if (Array.isArray(actions) && actions.length > 0) {
        const footer = document.createElement('div');
        footer.slot = 'footer';
        for (const action of actions) {
            const btn = document.createElement('button');
            btn.type = 'button';
            const classes = ['button'];
            if (action.color) classes.push(action.color);
            if (action.className) classes.push(action.className);
            btn.className = classes.join(' ');
            btn.textContent = action.label;
            btn.setAttribute('data-dialog-close', action.value ?? '');
            if (action.autofocus) btn.setAttribute('autofocus', '');
            footer.appendChild(btn);
        }
        el.appendChild(footer);
    }

    document.body.appendChild(el);

    return new Promise((resolve) => {
        el.addEventListener('close', (event) => {
            const returnValue = event.detail?.returnValue ?? '';
            el.remove();
            resolve(returnValue);
        }, { once: true });

        el.showModal();
    });
}

dialog_dialog.alert = (messageOrOptions, maybeOptions = {}) => {
    const options = typeof messageOrOptions === 'string'
        ? { message: messageOrOptions, ...maybeOptions }
        : { ...messageOrOptions };

    const {
        title = 'Notice',
        okText = 'OK',
        classification = '',
        okColor = CLASSIFICATION_COLOR[classification] || 'blue',
        size = 'small',
        role = 'alertdialog',
        ...rest
    } = options;

    return dialog_dialog({
        title,
        size,
        role,
        classification,
        actions: [{ label: okText, value: 'ok', color: okColor, autofocus: true }],
        ...rest
    }).then(() => undefined);
};

dialog_dialog.confirm = (messageOrOptions, maybeOptions = {}) => {
    const options = typeof messageOrOptions === 'string'
        ? { message: messageOrOptions, ...maybeOptions }
        : { ...messageOrOptions };

    const {
        title = 'Confirm',
        confirmText = 'Confirm',
        cancelText = 'Cancel',
        classification = '',
        confirmColor = CLASSIFICATION_COLOR[classification] || 'blue',
        size = 'small',
        role = 'alertdialog',
        ...rest
    } = options;

    const isDestructive = classification === 'error' || classification === 'danger' || confirmColor === 'red';

    return dialog_dialog({
        title,
        size,
        role,
        classification,
        actions: [
            { label: cancelText, value: 'cancel', autofocus: isDestructive },
            { label: confirmText, value: 'confirm', color: confirmColor, autofocus: !isDestructive }
        ],
        ...rest
    }).then((result) => result === 'confirm');
};

// EXTERNAL MODULE: ./js/components/breadcrumbs/breadcrumbs.scss
var breadcrumbs = __webpack_require__(9191);
// EXTERNAL MODULE: ./js/components/breadcrumbs/breadcrumb-item.scss
var breadcrumb_item = __webpack_require__(4302);
;// ./js/components/breadcrumbs/breadcrumbs.js



const SEPARATOR_MAP = {
    slash: '"/"',
    chevron: '"›"',
    gt: '">"',
    arrow: '"→"',
    dot: '"·"',
}

class BreadcrumbComponent extends HTMLElement {
    #nav
    #slot

    static get observedAttributes() {
        return ['label', 'aria-label', 'separator', 'variant', 'bar', 'pills', 'chevron']
    }

    constructor() {
        super()
        this.attachShadow({ mode: 'open' }).innerHTML = `
            <style>${breadcrumbs}</style>
            <nav class="breadcrumb" aria-label="Breadcrumbs">
                <ol class="breadcrumb__list">
                    <slot></slot>
                </ol>
            </nav>
        `

        this.#nav = this.shadowRoot.querySelector('nav')
        this.#slot = this.shadowRoot.querySelector('slot')
        this.#slot.addEventListener('slotchange', () => this.#syncItems())
    }

    connectedCallback() {
        this.#syncNavLabel()
        this.#syncSeparator()
        this.#syncItems()
    }

    attributeChangedCallback(name) {
        if (name === 'label' || name === 'aria-label') {
            this.#syncNavLabel()
        } else if (name === 'separator' || name === 'chevron') {
            this.#syncSeparator()
        } else if (name === 'variant' || name === 'bar' || name === 'pills') {
            this.#syncItems()
        }
    }

    #syncNavLabel() {
        if (!this.#nav) return
        const label = this.getAttribute('label') || this.getAttribute('aria-label') || 'Breadcrumbs'
        this.#nav.setAttribute('aria-label', label)
    }

    #syncSeparator() {
        const sep = this.getAttribute('separator')
        if (sep) {
            const key = sep.trim().toLowerCase()
            if (SEPARATOR_MAP[key]) {
                this.style.setProperty('--fz-breadcrumb-separator', SEPARATOR_MAP[key])
            } else {
                const escaped = sep.replace(/\\/g, '\\\\').replace(/"/g, '\\"')
                this.style.setProperty('--fz-breadcrumb-separator', `"${escaped}"`)
            }
        } else if (this.hasAttribute('chevron')) {
            this.style.setProperty('--fz-breadcrumb-separator', SEPARATOR_MAP.chevron)
        } else {
            this.style.removeProperty('--fz-breadcrumb-separator')
        }
    }

    #getVariant() {
        const variantAttr = this.getAttribute('variant')?.toLowerCase()
        if (variantAttr === 'bar' || this.hasAttribute('bar') || this.classList.contains('bar') || this.classList.contains('fz-breadcrumb--bar')) {
            return 'bar'
        }
        if (variantAttr === 'pills' || this.hasAttribute('pills') || this.classList.contains('pills') || this.classList.contains('fz-breadcrumb--pills')) {
            return 'pills'
        }
        return 'plain'
    }

    #syncItems() {
        const items = this.#slot.assignedElements().filter(
            (el) => el.tagName === 'FZ-BREADCRUMB-ITEM'
        )
        const variant = this.#getVariant()
        const hasExplicitCurrent = items.some((item) => item.hasAttribute('current'))

        items.forEach((item, index) => {
            if (!item.hasAttribute('role')) {
                item.setAttribute('role', 'listitem')
            }

            if (variant !== 'plain') {
                item.setAttribute('data-variant', variant)
            } else {
                item.removeAttribute('data-variant')
            }

            const isAutoCurrent = !hasExplicitCurrent && index === items.length - 1
            item.toggleAttribute('data-auto-current', isAutoCurrent)
            if (typeof item._syncState === 'function') {
                item._syncState()
            }
        })
    }
}

class BreadcrumbItemComponent extends HTMLElement {
    #container
    #link
    #iconSlot
    #defaultSlot

    static get observedAttributes() {
        return ['href', 'target', 'rel', 'current', 'data-auto-current']
    }

    constructor() {
        super()
        this.attachShadow({ mode: 'open' }).innerHTML = `
            <style>${breadcrumb_item}</style>
            <span class="breadcrumb-item">
                <a class="breadcrumb-item__link" part="link">
                    <slot name="icon"></slot>
                    <slot></slot>
                </a>
            </span>
        `

        this.#container = this.shadowRoot.querySelector('.breadcrumb-item')
        this.#link = this.shadowRoot.querySelector('.breadcrumb-item__link')
        this.#iconSlot = this.shadowRoot.querySelector('slot[name="icon"]')
        this.#defaultSlot = this.shadowRoot.querySelector('slot:not([name])')

        this.#defaultSlot.addEventListener('slotchange', () => this._syncState())
    }

    get current() {
        return this.hasAttribute('current') || this.hasAttribute('data-auto-current')
    }

    set current(value) {
        this.toggleAttribute('current', Boolean(value))
    }

    connectedCallback() {
        if (!this.hasAttribute('role')) {
            this.setAttribute('role', 'listitem')
        }
        this._syncState()
    }

    attributeChangedCallback() {
        this._syncState()
    }

    _syncState() {
        if (!this.#container || !this.#link) return

        const slottedAnchor = this.querySelector(':scope > a')
        const isCurrent = this.current

        if (slottedAnchor) {
            // Avoid nested <a> when the consumer provides their own <a> child
            if (this.#link.parentNode === this.#container) {
                this.#container.appendChild(this.#iconSlot)
                this.#container.appendChild(this.#defaultSlot)
                this.#link.remove()
            }
            if (isCurrent) {
                slottedAnchor.setAttribute('aria-current', 'page')
            } else {
                slottedAnchor.removeAttribute('aria-current')
            }
            return
        }

        if (this.#link.parentNode !== this.#container) {
            this.#container.appendChild(this.#link)
            this.#link.appendChild(this.#iconSlot)
            this.#link.appendChild(this.#defaultSlot)
        }

        const href = this.getAttribute('href')
        if (href !== null) {
            this.#link.setAttribute('href', href)
            this.#link.removeAttribute('role')
            this.#link.removeAttribute('tabindex')
        } else {
            this.#link.removeAttribute('href')
            this.#link.setAttribute('role', 'link')
            this.#link.setAttribute('tabindex', '0')
        }

        const target = this.getAttribute('target')
        if (target) {
            this.#link.setAttribute('target', target)
        } else {
            this.#link.removeAttribute('target')
        }

        const rel = this.getAttribute('rel')
        if (rel) {
            this.#link.setAttribute('rel', rel)
        } else {
            this.#link.removeAttribute('rel')
        }

        if (isCurrent) {
            this.#link.setAttribute('aria-current', 'page')
        } else {
            this.#link.removeAttribute('aria-current')
        }
    }
}

// EXTERNAL MODULE: ./js/components/tabs/tabs.scss
var tabs = __webpack_require__(6997);
// EXTERNAL MODULE: ./js/components/tabs/tab.scss
var tab = __webpack_require__(7452);
// EXTERNAL MODULE: ./js/components/tabs/tab-panel.scss
var tab_panel = __webpack_require__(9955);
;// ./js/components/tabs/tabs.js




const tabs_CLOSE_ICON = `<svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;

let uidCounter = 0;
function nextId(prefix) {
    return `${prefix}-${++uidCounter}`;
}

function tabs_hasAssignedContent(slot) {
    if (!slot) return false;
    return slot.assignedNodes({ flatten: true }).some((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) return true;
        if (node.nodeType === Node.TEXT_NODE) return node.textContent.trim().length > 0;
        return false;
    });
}

class TabsComponent extends HTMLElement {
    static get observedAttributes() {
        return [
            'active',
            'variant',
            'pills',
            'boxed',
            'orientation',
            'vertical',
            'activation',
            'manual',
            'stretch',
            'justified',
            'full-width',
            'label',
            'aria-label'
        ];
    }

    #tablist;
    #tabSlot;
    #panelsWrap;
    #panelSlot;
    #isSyncing = false;
    #activeName = '';
    #activeIndex = -1;

    #onHostClick = (event) => {
        const tab = event.target.closest?.('fz-tab');
        if (!tab || tab.closest('fz-tabs') !== this || tab.disabled) return;
        this.select(tab, { focus: false, emit: true });
    };

    #onTablistKeyDown = (event) => {
        const tabs = this.#getTabs();
        const enabledTabs = tabs.filter((t) => !t.disabled);
        if (enabledTabs.length === 0) return;

        const targetTab = event.target.closest?.('fz-tab');
        if (!targetTab || targetTab.closest('fz-tabs') !== this) return;

        const currentEnabledIndex = enabledTabs.indexOf(targetTab);
        if (currentEnabledIndex === -1) return;

        const isVertical = this.orientation === 'vertical';
        const isRtl = !isVertical && getComputedStyle(this).direction === 'rtl';
        const nextKey = isVertical ? 'ArrowDown' : (isRtl ? 'ArrowLeft' : 'ArrowRight');
        const prevKey = isVertical ? 'ArrowUp' : (isRtl ? 'ArrowRight' : 'ArrowLeft');

        let nextTab = null;
        if (event.key === nextKey) {
            nextTab = enabledTabs[(currentEnabledIndex + 1) % enabledTabs.length];
        } else if (event.key === prevKey) {
            nextTab = enabledTabs[(currentEnabledIndex - 1 + enabledTabs.length) % enabledTabs.length];
        } else if (event.key === 'Home') {
            nextTab = enabledTabs[0];
        } else if (event.key === 'End') {
            nextTab = enabledTabs[enabledTabs.length - 1];
        } else if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            this.select(targetTab, { focus: true, emit: true });
            return;
        }

        if (!nextTab) return;

        event.preventDefault();
        if (this.activation === 'manual') {
            tabs.forEach((t) => t.setAttribute('tabindex', t === nextTab ? '0' : '-1'));
            nextTab.focus();
        } else {
            this.select(nextTab, { focus: true, emit: true });
        }
    };

    #onTabCloseRequest = (event) => {
        const tab = event.target;
        if (!tab || tab.tagName !== 'FZ-TAB' || tab.closest('fz-tabs') !== this) return;

        event.stopPropagation();

        const tabs = this.#getTabs();
        const panels = this.#getPanels();
        const index = tabs.indexOf(tab);
        if (index === -1) return;

        const name = this.#getTabName(tab, index);
        const panel = this.#findPanelForTab(tab, index, panels);

        const closeEvent = new CustomEvent('tab-close', {
            bubbles: true,
            composed: true,
            cancelable: true,
            detail: { name, index, tab, panel }
        });
        this.dispatchEvent(closeEvent);
        if (closeEvent.defaultPrevented) return;

        const wasActive = index === this.#activeIndex;
        let fallbackTab = null;
        if (wasActive) {
            const remaining = tabs.filter((t) => t !== tab && !t.disabled);
            if (remaining.length > 0) {
                fallbackTab = remaining.find((t) => tabs.indexOf(t) > index) || remaining[remaining.length - 1];
            }
        }

        if (panel) panel.remove();
        tab.remove();

        if (wasActive) {
            this.#activeIndex = -1;
            this.#activeName = '';
            if (fallbackTab) {
                this.select(fallbackTab, { focus: false, emit: true });
            } else {
                this.#isSyncing = true;
                this.removeAttribute('active');
                this.#isSyncing = false;
            }
        }
    };

    constructor() {
        super();
        this.attachShadow({ mode: 'open' }).innerHTML = `
            <style>${tabs}</style>
            <div class="tabs" part="base">
                <div class="tabs__list" role="tablist" part="tablist">
                    <slot name="tab"></slot>
                </div>
                <div class="tabs__panels tabs__panels--empty" part="panels">
                    <slot></slot>
                </div>
            </div>
        `;

        this.#tablist = this.shadowRoot.querySelector('.tabs__list');
        this.#tabSlot = this.shadowRoot.querySelector('slot[name="tab"]');
        this.#panelsWrap = this.shadowRoot.querySelector('.tabs__panels');
        this.#panelSlot = this.shadowRoot.querySelector('slot:not([name])');

        this.#tabSlot.addEventListener('slotchange', () => this.#syncAll());
        this.#panelSlot.addEventListener('slotchange', () => this.#syncAll());
    }

    get active() {
        return this.#activeName;
    }

    set active(value) {
        if (value === null || value === undefined || value === '') return;
        this.select(value);
    }

    get orientation() {
        if (
            this.getAttribute('orientation')?.toLowerCase() === 'vertical' ||
            this.hasAttribute('vertical') ||
            this.classList.contains('vertical') ||
            this.classList.contains('fz-tabs--vertical')
        ) {
            return 'vertical';
        }
        return 'horizontal';
    }

    get activation() {
        if (this.getAttribute('activation')?.toLowerCase() === 'manual' || this.hasAttribute('manual')) {
            return 'manual';
        }
        return 'automatic';
    }

    get variant() {
        const attr = this.getAttribute('variant')?.toLowerCase();
        if (attr === 'pills' || this.hasAttribute('pills') || this.classList.contains('pills') || this.classList.contains('fz-tabs--pills')) {
            return 'pills';
        }
        return 'boxed';
    }

    get stretch() {
        return (
            this.hasAttribute('stretch') ||
            this.hasAttribute('justified') ||
            this.hasAttribute('full-width') ||
            this.classList.contains('stretch') ||
            this.classList.contains('justified') ||
            this.classList.contains('fz-tabs--stretch')
        );
    }

    connectedCallback() {
        this.addEventListener('click', this.#onHostClick);
        this.addEventListener('fz-tab-close-request', this.#onTabCloseRequest);
        this.#tablist.addEventListener('keydown', this.#onTablistKeyDown);
        this.#syncAll();
    }

    disconnectedCallback() {
        this.removeEventListener('click', this.#onHostClick);
        this.removeEventListener('fz-tab-close-request', this.#onTabCloseRequest);
        this.#tablist.removeEventListener('keydown', this.#onTablistKeyDown);
    }

    attributeChangedCallback(name, oldValue, newValue) {
        if (this.#isSyncing || oldValue === newValue) return;
        if (name === 'active') {
            if (this.isConnected && newValue !== null) {
                this.select(newValue, { focus: false, emit: false });
            }
        } else {
            this.#syncAll();
        }
    }

    #getTabs() {
        return this.#tabSlot.assignedElements().filter((el) => el.tagName === 'FZ-TAB');
    }

    #getPanels() {
        return this.#panelSlot.assignedElements().filter((el) => el.tagName === 'FZ-TAB-PANEL');
    }

    #getExplicitTabName(tab) {
        return tab.getAttribute('panel') || tab.getAttribute('name') || tab.getAttribute('for') || '';
    }

    #getTabName(tab, index) {
        return this.#getExplicitTabName(tab) || String(index);
    }

    #findPanelForTab(tab, index, panels) {
        const explicitName = this.#getExplicitTabName(tab);
        if (explicitName) {
            return panels.find((p) => p.getAttribute('name') === explicitName || p.id === explicitName) || null;
        }
        return panels[index] || null;
    }

    #resolveTarget(nameOrIndexOrTab, tabs) {
        if (nameOrIndexOrTab instanceof HTMLElement) {
            const idx = tabs.indexOf(nameOrIndexOrTab);
            return idx !== -1 ? { tab: nameOrIndexOrTab, index: idx } : null;
        }
        if (typeof nameOrIndexOrTab === 'number') {
            const tab = tabs[nameOrIndexOrTab];
            return tab ? { tab, index: nameOrIndexOrTab } : null;
        }
        const key = String(nameOrIndexOrTab);
        for (let i = 0; i < tabs.length; i++) {
            const tab = tabs[i];
            if (this.#getTabName(tab, i) === key || tab.id === key) {
                return { tab, index: i };
            }
        }
        if (/^\d+$/.test(key)) {
            const idx = Number(key);
            if (tabs[idx]) return { tab: tabs[idx], index: idx };
        }
        return null;
    }

    select(nameOrIndexOrTab, { focus = false, emit = true } = {}) {
        const tabs = this.#getTabs();
        const panels = this.#getPanels();
        const resolved = this.#resolveTarget(nameOrIndexOrTab, tabs);
        if (!resolved) return false;

        const { tab, index } = resolved;
        if (tab.disabled) return false;

        const name = this.#getTabName(tab, index);
        const panel = this.#findPanelForTab(tab, index, panels);
        const previousName = this.#activeName;
        const previousIndex = this.#activeIndex;

        if (index === previousIndex && name === previousName) {
            if (focus) tab.focus();
            return true;
        }

        if (emit && previousIndex !== -1) {
            const beforeEvent = new CustomEvent('before-tab-change', {
                bubbles: true,
                composed: true,
                cancelable: true,
                detail: { name, index, tab, panel, previousName, previousIndex }
            });
            this.dispatchEvent(beforeEvent);
            if (beforeEvent.defaultPrevented) return false;
        }

        this.#activeName = name;
        this.#activeIndex = index;

        this.#isSyncing = true;
        this.setAttribute('active', name);
        this.#isSyncing = false;

        tabs.forEach((t) => {
            const isSelected = t === tab;
            const selectedStr = isSelected ? 'true' : 'false';
            const tabindexStr = isSelected ? '0' : '-1';
            if (t.hasAttribute('active') !== isSelected) {
                t.toggleAttribute('active', isSelected);
            }
            if (t.getAttribute('aria-selected') !== selectedStr) {
                t.setAttribute('aria-selected', selectedStr);
            }
            if (t.getAttribute('tabindex') !== tabindexStr) {
                t.setAttribute('tabindex', tabindexStr);
            }
        });

        panels.forEach((p) => {
            const isActivePanel = p === panel;
            if (p.hasAttribute('active') !== isActivePanel) {
                p.toggleAttribute('active', isActivePanel);
            }
            if (p.hidden !== !isActivePanel) {
                p.hidden = !isActivePanel;
            }
        });

        if (focus) {
            tab.focus();
        }

        if (emit) {
            this.dispatchEvent(new CustomEvent('tab-change', {
                bubbles: true,
                composed: true,
                detail: { name, index, tab, panel, previousName, previousIndex }
            }));
        }

        return true;
    }

    next({ focus = true } = {}) {
        const tabs = this.#getTabs();
        const enabled = tabs.filter((t) => !t.disabled);
        if (enabled.length === 0) return false;
        const activeTab = tabs[this.#activeIndex];
        const pos = enabled.indexOf(activeTab);
        const target = enabled[(pos + 1) % enabled.length];
        return this.select(target, { focus, emit: true });
    }

    prev({ focus = true } = {}) {
        const tabs = this.#getTabs();
        const enabled = tabs.filter((t) => !t.disabled);
        if (enabled.length === 0) return false;
        const activeTab = tabs[this.#activeIndex];
        const pos = enabled.indexOf(activeTab);
        const target = enabled[(pos - 1 + enabled.length) % enabled.length];
        return this.select(target, { focus, emit: true });
    }

    #syncAll() {
        const tabs = this.#getTabs();
        const panels = this.#getPanels();
        const variant = this.variant;
        const orientation = this.orientation;
        const stretch = this.stretch;

        this.#tablist.setAttribute('aria-orientation', orientation);
        const label = this.getAttribute('label') || this.getAttribute('aria-label');
        if (label) {
            this.#tablist.setAttribute('aria-label', label);
        } else {
            this.#tablist.removeAttribute('aria-label');
        }

        this.#panelsWrap.classList.toggle('tabs__panels--empty', panels.length === 0);

        tabs.forEach((tab, index) => {
            if (!tab.id) tab.id = nextId('fz-tab');
            if (!tab.hasAttribute('role')) tab.setAttribute('role', 'tab');

            if (variant === 'pills') {
                tab.setAttribute('data-variant', 'pills');
            } else {
                tab.removeAttribute('data-variant');
            }

            tab.setAttribute('data-orientation', orientation);
            tab.toggleAttribute('data-stretch', stretch);

            const panel = this.#findPanelForTab(tab, index, panels);
            if (panel) {
                if (!panel.id) panel.id = nextId('fz-tab-panel');
                if (!panel.hasAttribute('role')) panel.setAttribute('role', 'tabpanel');
                tab.setAttribute('aria-controls', panel.id);
                panel.setAttribute('aria-labelledby', tab.id);
            } else {
                tab.removeAttribute('aria-controls');
            }
        });

        panels.forEach((panel) => {
            if (!panel.id) panel.id = nextId('fz-tab-panel');
            if (!panel.hasAttribute('role')) panel.setAttribute('role', 'tabpanel');
        });

        if (tabs.length === 0) {
            this.#activeIndex = -1;
            this.#activeName = '';
            return;
        }

        // Preserve valid active selection if already tracked
        if (this.#activeIndex !== -1) {
            const currentResolved = this.#resolveTarget(this.#activeName, tabs);
            if (currentResolved && !currentResolved.tab.disabled) {
                const { tab, index } = currentResolved;
                const activePanel = this.#findPanelForTab(tab, index, panels);
                this.#activeIndex = index;
                tabs.forEach((t) => {
                    const isSelected = t === tab;
                    const selectedStr = isSelected ? 'true' : 'false';
                    const tabindexStr = isSelected ? '0' : '-1';
                    if (t.hasAttribute('active') !== isSelected) {
                        t.toggleAttribute('active', isSelected);
                    }
                    if (t.getAttribute('aria-selected') !== selectedStr) {
                        t.setAttribute('aria-selected', selectedStr);
                    }
                    if (t.getAttribute('tabindex') !== tabindexStr) {
                        t.setAttribute('tabindex', tabindexStr);
                    }
                });
                panels.forEach((p) => {
                    const isActivePanel = p === activePanel;
                    if (p.hasAttribute('active') !== isActivePanel) {
                        p.toggleAttribute('active', isActivePanel);
                    }
                    if (p.hidden !== !isActivePanel) {
                        p.hidden = !isActivePanel;
                    }
                });
                return;
            }
        }

        // Determine initial active tab:
        // 1. active attribute on <fz-tabs>
        // 2. first enabled <fz-tab active>
        // 3. first enabled <fz-tab>
        let initial = null;
        const activeAttr = this.getAttribute('active');
        if (activeAttr !== null && activeAttr !== '') {
            const resolved = this.#resolveTarget(activeAttr, tabs);
            if (resolved && !resolved.tab.disabled) {
                initial = resolved.tab;
            }
        }
        if (!initial) {
            initial = tabs.find((t) => t.hasAttribute('active') && !t.disabled) || null;
        }
        if (!initial) {
            initial = tabs.find((t) => !t.disabled) || null;
        }

        if (initial) {
            this.select(initial, { focus: false, emit: false });
        } else {
            tabs.forEach((t) => {
                t.removeAttribute('active');
                t.setAttribute('aria-selected', 'false');
                t.setAttribute('tabindex', '-1');
            });
            panels.forEach((p) => {
                p.removeAttribute('active');
                p.hidden = true;
            });
        }
    }
}

class TabComponent extends HTMLElement {
    static get observedAttributes() {
        return ['active', 'disabled', 'closable', 'panel', 'name'];
    }

    #iconWrap;
    #badgeWrap;
    #iconSlot;
    #badgeSlot;
    #closeBtn;

    constructor() {
        super();
        this.attachShadow({ mode: 'open' }).innerHTML = `
            <style>${tab}</style>
            <span class="tab" part="tab">
                <span class="tab__icon tab__icon--empty" part="icon">
                    <slot name="icon"></slot>
                </span>
                <span class="tab__label" part="label">
                    <slot></slot>
                </span>
                <span class="tab__badge tab__badge--empty" part="badge">
                    <slot name="badge"></slot>
                </span>
                <button type="button" class="tab__close" part="close" tabindex="-1" aria-label="Close tab">
                    ${tabs_CLOSE_ICON}
                </button>
            </span>
        `;

        this.#iconWrap = this.shadowRoot.querySelector('.tab__icon');
        this.#badgeWrap = this.shadowRoot.querySelector('.tab__badge');
        this.#iconSlot = this.shadowRoot.querySelector('slot[name="icon"]');
        this.#badgeSlot = this.shadowRoot.querySelector('slot[name="badge"]');
        this.#closeBtn = this.shadowRoot.querySelector('.tab__close');

        this.#iconSlot.addEventListener('slotchange', () => this.#syncSlots());
        this.#badgeSlot.addEventListener('slotchange', () => this.#syncSlots());

        this.#closeBtn.addEventListener('click', (event) => {
            event.stopPropagation();
            if (this.disabled) return;
            this.dispatchEvent(new CustomEvent('fz-tab-close-request', {
                bubbles: true,
                composed: true
            }));
        });
    }

    get active() {
        return this.hasAttribute('active');
    }

    set active(value) {
        this.toggleAttribute('active', Boolean(value));
    }

    get disabled() {
        return this.hasAttribute('disabled');
    }

    set disabled(value) {
        this.toggleAttribute('disabled', Boolean(value));
    }

    get closable() {
        return this.hasAttribute('closable');
    }

    set closable(value) {
        this.toggleAttribute('closable', Boolean(value));
    }

    get panel() {
        return this.getAttribute('panel') || '';
    }

    set panel(value) {
        if (value === null || value === undefined || value === '') {
            this.removeAttribute('panel');
        } else {
            this.setAttribute('panel', String(value));
        }
    }

    connectedCallback() {
        if (!this.hasAttribute('slot') && this.parentElement?.tagName === 'FZ-TABS') {
            this.setAttribute('slot', 'tab');
        }
        if (!this.hasAttribute('role')) {
            this.setAttribute('role', 'tab');
        }
        this.#syncDisabled();
        this.#syncSlots();
    }

    attributeChangedCallback(name) {
        if (name === 'disabled') {
            this.#syncDisabled();
        }
    }

    #syncDisabled() {
        if (this.disabled) {
            this.setAttribute('aria-disabled', 'true');
            this.setAttribute('tabindex', '-1');
        } else {
            this.removeAttribute('aria-disabled');
        }
    }

    #syncSlots() {
        this.#iconWrap.classList.toggle('tab__icon--empty', !tabs_hasAssignedContent(this.#iconSlot));
        this.#badgeWrap.classList.toggle('tab__badge--empty', !tabs_hasAssignedContent(this.#badgeSlot));
    }
}

class TabPanelComponent extends HTMLElement {
    static get observedAttributes() {
        return ['active', 'name'];
    }

    constructor() {
        super();
        this.attachShadow({ mode: 'open' }).innerHTML = `
            <style>${tab_panel}</style>
            <slot></slot>
        `;
    }

    get active() {
        return this.hasAttribute('active');
    }

    set active(value) {
        this.toggleAttribute('active', Boolean(value));
    }

    get name() {
        return this.getAttribute('name') || '';
    }

    set name(value) {
        if (value === null || value === undefined || value === '') {
            this.removeAttribute('name');
        } else {
            this.setAttribute('name', String(value));
        }
    }

    connectedCallback() {
        if (!this.hasAttribute('role')) {
            this.setAttribute('role', 'tabpanel');
        }
    }
}

// EXTERNAL MODULE: ./js/components/badge/badge.scss
var badge = __webpack_require__(7663);
;// ./js/components/badge/badge.js


const badge_CLOSE_ICON = `<svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;

function badge_hasAssignedContent(slot) {
    if (!slot) return false;
    return slot.assignedNodes({ flatten: true }).some((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) return true;
        if (node.nodeType === Node.TEXT_NODE) return node.textContent.trim().length > 0;
        return false;
    });
}

class BadgeComponent extends HTMLElement {
    static get observedAttributes() {
        return [
            'value',
            'count',
            'max',
            'dot',
            'hide-zero',
            'show-zero',
            'closable',
            'removable',
            'dismissible',
            'label',
            'aria-label'
        ];
    }

    #badge;
    #iconWrap;
    #iconSlot;
    #labelWrap;
    #valueEl;
    #defaultSlot;
    #closeBtn;

    constructor() {
        super();
        this.attachShadow({ mode: 'open' }).innerHTML = `
            <style>${badge}</style>
            <span class="badge" part="badge">
                <span class="badge__dot" part="dot" aria-hidden="true"></span>
                <span class="badge__icon badge__icon--empty" part="icon">
                    <slot name="icon"></slot>
                </span>
                <span class="badge__label" part="label">
                    <span class="badge__value" part="value"></span>
                    <slot></slot>
                </span>
                <button type="button" class="badge__close" part="close" aria-label="Remove">
                    ${badge_CLOSE_ICON}
                </button>
            </span>
        `;

        this.#badge = this.shadowRoot.querySelector('.badge');
        this.#iconWrap = this.shadowRoot.querySelector('.badge__icon');
        this.#iconSlot = this.shadowRoot.querySelector('slot[name="icon"]');
        this.#labelWrap = this.shadowRoot.querySelector('.badge__label');
        this.#valueEl = this.shadowRoot.querySelector('.badge__value');
        this.#defaultSlot = this.shadowRoot.querySelector('slot:not([name])');
        this.#closeBtn = this.shadowRoot.querySelector('.badge__close');

        this.#iconSlot.addEventListener('slotchange', () => this.#sync());
        this.#defaultSlot.addEventListener('slotchange', () => this.#sync());

        this.#closeBtn.addEventListener('click', (event) => {
            event.stopPropagation();
            this.dismiss();
        });
    }

    get value() {
        return this.getAttribute('value') ?? '';
    }

    set value(val) {
        if (val === null || val === undefined || val === '') {
            this.removeAttribute('value');
        } else {
            this.setAttribute('value', String(val));
        }
    }

    get max() {
        return this.getAttribute('max') ?? '';
    }

    set max(val) {
        if (val === null || val === undefined || val === '') {
            this.removeAttribute('max');
        } else {
            this.setAttribute('max', String(val));
        }
    }

    get dot() {
        return this.hasAttribute('dot');
    }

    set dot(val) {
        this.toggleAttribute('dot', Boolean(val));
    }

    get closable() {
        return (
            this.hasAttribute('closable') ||
            this.hasAttribute('removable') ||
            this.hasAttribute('dismissible')
        );
    }

    set closable(val) {
        if (val) {
            this.setAttribute('closable', '');
        } else {
            this.removeAttribute('closable');
            this.removeAttribute('removable');
            this.removeAttribute('dismissible');
        }
    }

    connectedCallback() {
        this.#sync();
    }

    attributeChangedCallback() {
        this.#sync();
    }

    dismiss() {
        const event = new CustomEvent('dismiss', {
            bubbles: true,
            composed: true,
            cancelable: true
        });
        this.dispatchEvent(event);
        if (event.defaultPrevented) return;

        const reduceMotion = typeof window !== 'undefined' &&
            window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

        if (reduceMotion) {
            this.remove();
            this.dispatchEvent(new CustomEvent('dismissed', { bubbles: true, composed: true }));
            return;
        }

        this.style.transition = 'opacity 0.15s ease, transform 0.15s ease';
        this.style.opacity = '0';
        this.style.transform = 'scale(0.92)';
        setTimeout(() => {
            this.remove();
            this.dispatchEvent(new CustomEvent('dismissed', { bubbles: true, composed: true }));
        }, 150);
    }

    close() {
        this.dismiss();
    }

    #sync() {
        const rawValue = this.getAttribute('value') ?? this.getAttribute('count');
        const hasRawValue = rawValue !== null && rawValue !== '';
        const hasSlottedText = badge_hasAssignedContent(this.#defaultSlot);
        const hasIcon = badge_hasAssignedContent(this.#iconSlot);
        const hasDotAttr = this.hasAttribute('dot');
        const hideZero = this.hasAttribute('hide-zero') || this.getAttribute('show-zero') === 'false';

        let isNumeric = false;

        if (hasRawValue) {
            const num = Number(rawValue);
            const maxAttr = this.getAttribute('max');
            const max = maxAttr !== null && maxAttr !== '' ? Number(maxAttr) : NaN;
            const formatted = (!Number.isNaN(num) && !Number.isNaN(max) && num > max)
                ? `${max}+`
                : rawValue;

            if (hideZero && !Number.isNaN(num) && num <= 0) {
                this.setAttribute('data-hidden', '');
            } else {
                this.removeAttribute('data-hidden');
            }

            this.#valueEl.textContent = formatted;
            this.#valueEl.classList.add('badge__value--visible');
            this.#defaultSlot.style.display = 'none';

            isNumeric = !Number.isNaN(num) && !hasIcon && !hasDotAttr && !this.closable;
        } else {
            this.#valueEl.textContent = '';
            this.#valueEl.classList.remove('badge__value--visible');
            this.#defaultSlot.style.display = '';

            const slottedText = hasSlottedText ? this.textContent.trim() : '';
            if (hideZero && slottedText === '0') {
                this.setAttribute('data-hidden', '');
            } else {
                this.removeAttribute('data-hidden');
            }

            isNumeric = /^\d+\+?$/.test(slottedText) && !hasIcon && !hasDotAttr && !this.closable;
        }

        const hasContent = hasRawValue || hasSlottedText || hasIcon;
        const isDotOnly = hasDotAttr && !hasContent;

        this.#badge.classList.toggle('badge--numeric', isNumeric);
        this.#badge.classList.toggle('badge--dot-only', isDotOnly);
        this.#badge.classList.toggle('badge--has-dot', hasDotAttr && hasContent);
        this.#iconWrap.classList.toggle('badge__icon--empty', !hasIcon);
        this.#labelWrap.style.display = (hasRawValue || hasSlottedText) ? '' : 'none';

        const ariaLabel = this.getAttribute('label') || this.getAttribute('aria-label');
        if (isDotOnly) {
            if (ariaLabel) {
                this.#badge.setAttribute('role', 'status');
                this.#badge.setAttribute('aria-label', ariaLabel);
                this.#badge.removeAttribute('aria-hidden');
            } else {
                this.#badge.setAttribute('aria-hidden', 'true');
                this.#badge.removeAttribute('role');
                this.#badge.removeAttribute('aria-label');
            }
        } else {
            this.#badge.removeAttribute('aria-hidden');
            this.#badge.removeAttribute('role');
            if (ariaLabel) {
                this.#badge.setAttribute('aria-label', ariaLabel);
            } else {
                this.#badge.removeAttribute('aria-label');
            }
        }
    }
}

// EXTERNAL MODULE: ./js/components/pagination/pagination.scss
var pagination = __webpack_require__(5141);
;// ./js/components/pagination/pagination.js


function buildPageRange(current, total, siblings = 1, boundaries = 1) {
    if (total <= 0) return [];
    const totalNumbers = siblings * 2 + 3 + boundaries * 2;
    if (total <= totalNumbers) {
        return Array.from({ length: total }, (_, i) => i + 1);
    }

    const range = [];
    const startPagesEnd = Math.min(boundaries, total);
    const endPagesStart = Math.max(total - boundaries + 1, startPagesEnd + 1);

    let siblingStart = Math.max(current - siblings, startPagesEnd + 1);
    let siblingEnd = Math.min(current + siblings, endPagesStart - 1);

    // Push boundary start pages
    for (let i = 1; i <= startPagesEnd; i++) {
        range.push(i);
    }

    // Left gap
    if (siblingStart > startPagesEnd + 2) {
        range.push('ellipsis-start');
    } else if (siblingStart === startPagesEnd + 2) {
        range.push(startPagesEnd + 1);
    }

    // Sibling window
    for (let i = siblingStart; i <= siblingEnd; i++) {
        if (i > startPagesEnd && i < endPagesStart) {
            range.push(i);
        }
    }

    // Right gap
    if (siblingEnd < endPagesStart - 2) {
        range.push('ellipsis-end');
    } else if (siblingEnd === endPagesStart - 2) {
        range.push(endPagesStart - 1);
    }

    // Push boundary end pages
    for (let i = endPagesStart; i <= total; i++) {
        range.push(i);
    }

    return range;
}

class PaginationComponent extends HTMLElement {
    static get observedAttributes() {
        return [
            'page',
            'total',
            'total-pages',
            'total-items',
            'page-size',
            'page-sizes',
            'siblings',
            'boundaries',
            'show-edges',
            'edges',
            'compact',
            'simple',
            'show-summary',
            'summary',
            'disabled',
            'label',
            'aria-label'
        ];
    }

    #nav;
    #isSyncing = false;

    constructor() {
        super();
        this.attachShadow({ mode: 'open' }).innerHTML = `
            <style>${pagination}</style>
            <nav class="pagination" part="base" aria-label="Pagination"></nav>
        `;
        this.#nav = this.shadowRoot.querySelector('nav.pagination');

        this.#nav.addEventListener('click', (event) => {
            const btn = event.target.closest?.('button[data-action], button[data-page]');
            if (!btn || btn.disabled || this.disabled) return;

            const action = btn.dataset.action;
            if (action === 'first') this.first();
            else if (action === 'prev') this.prev();
            else if (action === 'next') this.next();
            else if (action === 'last') this.last();
            else if (btn.dataset.page) this.goTo(Number(btn.dataset.page));
        });

        this.#nav.addEventListener('change', (event) => {
            const select = event.target;
            if (!(select instanceof HTMLSelectElement) || !select.classList.contains('pagination__select')) return;
            const nextSize = Number(select.value);
            if (!Number.isFinite(nextSize) || nextSize < 1) return;

            const previousPage = this.page;
            const previousPageSize = this.pageSize;
            this.pageSize = nextSize;
            const clampedPage = this.page;

            this.#isSyncing = true;
            this.setAttribute('page', String(clampedPage));
            this.#isSyncing = false;

            this.#render();

            this.dispatchEvent(new CustomEvent('page-size-change', {
                bubbles: true,
                composed: true,
                detail: {
                    pageSize: nextSize,
                    previousPageSize,
                    page: clampedPage,
                    totalPages: this.totalPages
                }
            }));

            this.#emitPageChange(clampedPage, previousPage);
        });
    }

    get pageSize() {
        const raw = Number(this.getAttribute('page-size'));
        return Number.isFinite(raw) && raw >= 1 ? Math.floor(raw) : 10;
    }

    set pageSize(value) {
        const num = Math.max(1, Math.floor(Number(value) || 10));
        this.setAttribute('page-size', String(num));
    }

    get totalItems() {
        const attr = this.getAttribute('total-items');
        if (attr === null || attr === '') return null;
        const raw = Number(attr);
        return Number.isFinite(raw) && raw >= 0 ? Math.floor(raw) : null;
    }

    set totalItems(value) {
        if (value === null || value === undefined || value === '') {
            this.removeAttribute('total-items');
        } else {
            this.setAttribute('total-items', String(Math.max(0, Math.floor(Number(value) || 0))));
        }
    }

    get totalPages() {
        const items = this.totalItems;
        if (items !== null) {
            return Math.max(1, Math.ceil(items / this.pageSize));
        }
        const attr = this.getAttribute('total-pages') ?? this.getAttribute('total');
        const raw = Number(attr);
        return Number.isFinite(raw) && raw >= 1 ? Math.floor(raw) : 1;
    }

    set totalPages(value) {
        const num = Math.max(1, Math.floor(Number(value) || 1));
        this.setAttribute('total-pages', String(num));
    }

    get page() {
        const raw = Number(this.getAttribute('page'));
        const p = Number.isFinite(raw) && raw >= 1 ? Math.floor(raw) : 1;
        return Math.min(p, this.totalPages);
    }

    set page(value) {
        this.goTo(value, { emit: false });
    }

    get siblings() {
        const attr = this.getAttribute('siblings');
        if (attr === null || attr === '') return 1;
        const raw = Number(attr);
        return Number.isFinite(raw) && raw >= 0 ? Math.floor(raw) : 1;
    }

    set siblings(value) {
        this.setAttribute('siblings', String(Math.max(0, Math.floor(Number(value) || 0))));
    }

    get boundaries() {
        const attr = this.getAttribute('boundaries');
        if (attr === null || attr === '') return 1;
        const raw = Number(attr);
        return Number.isFinite(raw) && raw >= 1 ? Math.floor(raw) : 1;
    }

    set boundaries(value) {
        this.setAttribute('boundaries', String(Math.max(1, Math.floor(Number(value) || 1))));
    }

    get disabled() {
        return this.hasAttribute('disabled');
    }

    set disabled(value) {
        this.toggleAttribute('disabled', Boolean(value));
    }

    connectedCallback() {
        this.#render();
    }

    attributeChangedCallback() {
        if (this.#isSyncing) return;
        this.#render();
    }

    goTo(targetPage, { emit = true } = {}) {
        if (this.disabled) return false;
        const total = this.totalPages;
        const previousPage = this.page;
        const parsed = Math.floor(Number(targetPage));
        if (!Number.isFinite(parsed)) return false;

        const nextPage = Math.max(1, Math.min(total, parsed));
        if (nextPage === previousPage) return false;

        if (emit) {
            const beforeEvent = new CustomEvent('before-page-change', {
                bubbles: true,
                composed: true,
                cancelable: true,
                detail: {
                    page: nextPage,
                    previousPage,
                    totalPages: total,
                    pageSize: this.pageSize
                }
            });
            this.dispatchEvent(beforeEvent);
            if (beforeEvent.defaultPrevented) return false;
        }

        this.#isSyncing = true;
        this.setAttribute('page', String(nextPage));
        this.#isSyncing = false;
        this.#render();

        if (emit) {
            this.#emitPageChange(nextPage, previousPage);
        }
        return true;
    }

    next() {
        return this.goTo(this.page + 1);
    }

    prev() {
        return this.goTo(this.page - 1);
    }

    first() {
        return this.goTo(1);
    }

    last() {
        return this.goTo(this.totalPages);
    }

    #emitPageChange(page, previousPage) {
        const pageSize = this.pageSize;
        const totalPages = this.totalPages;
        const totalItems = this.totalItems;
        const offset = (page - 1) * pageSize;
        const startItem = totalItems === 0 ? 0 : offset + 1;
        const endItem = totalItems !== null ? Math.min(totalItems, page * pageSize) : page * pageSize;

        this.dispatchEvent(new CustomEvent('page-change', {
            bubbles: true,
            composed: true,
            detail: { page, previousPage, totalPages, pageSize, offset, startItem, endItem }
        }));
    }

    #getPageSizes() {
        const attr = this.getAttribute('page-sizes');
        if (!attr) return [];
        return attr
            .split(',')
            .map((s) => Math.floor(Number(s.trim())))
            .filter((n) => Number.isFinite(n) && n >= 1);
    }

    #render() {
        if (!this.#nav) return;

        const label = this.getAttribute('label') || this.getAttribute('aria-label') || 'Pagination';
        this.#nav.setAttribute('aria-label', label);

        const current = this.page;
        const total = this.totalPages;
        const pageSize = this.pageSize;
        const totalItems = this.totalItems;
        const isDisabled = this.disabled;
        const showEdges = this.hasAttribute('show-edges') || this.hasAttribute('edges');
        const isCompact = this.hasAttribute('compact') || this.hasAttribute('simple');
        const showSummary = this.hasAttribute('show-summary') || this.hasAttribute('summary');
        const pageSizes = this.#getPageSizes();

        this.#nav.replaceChildren();

        if (showSummary) {
            const summary = document.createElement('span');
            summary.className = 'pagination__summary';
            summary.setAttribute('part', 'summary');
            if (totalItems !== null) {
                if (totalItems === 0) {
                    summary.textContent = 'Showing 0 of 0';
                } else {
                    const start = (current - 1) * pageSize + 1;
                    const end = Math.min(totalItems, current * pageSize);
                    summary.textContent = `Showing ${start}–${end} of ${totalItems}`;
                }
            } else {
                summary.textContent = `Page ${current} of ${total}`;
            }
            this.#nav.appendChild(summary);
        }

        const controls = document.createElement('div');
        controls.className = 'pagination__controls';

        const list = document.createElement('ul');
        list.className = 'pagination__list';
        list.setAttribute('part', 'list');

        const addBtn = ({ text, ariaLabel, action, page, disabled, active }) => {
            const li = document.createElement('li');
            li.className = 'pagination__item';
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'pagination__btn';
            btn.setAttribute('part', 'button');
            btn.textContent = text;
            if (ariaLabel) btn.setAttribute('aria-label', ariaLabel);
            if (action) btn.dataset.action = action;
            if (page !== undefined) btn.dataset.page = String(page);
            if (disabled) btn.disabled = true;
            if (active) {
                btn.setAttribute('aria-current', 'page');
                btn.setAttribute('part', 'button active');
            }
            li.appendChild(btn);
            list.appendChild(li);
        };

        if (showEdges) {
            addBtn({
                text: '«',
                ariaLabel: 'First page',
                action: 'first',
                disabled: isDisabled || current <= 1
            });
        }

        addBtn({
            text: '‹',
            ariaLabel: 'Previous page',
            action: 'prev',
            disabled: isDisabled || current <= 1
        });

        if (isCompact) {
            const li = document.createElement('li');
            li.className = 'pagination__item';
            const info = document.createElement('span');
            info.className = 'pagination__compact-info';
            info.textContent = `Page ${current} of ${total}`;
            li.appendChild(info);
            list.appendChild(li);
        } else {
            const tokens = buildPageRange(current, total, this.siblings, this.boundaries);
            for (const token of tokens) {
                if (typeof token === 'string') {
                    const li = document.createElement('li');
                    li.className = 'pagination__item';
                    const span = document.createElement('span');
                    span.className = 'pagination__ellipsis';
                    span.setAttribute('aria-hidden', 'true');
                    span.textContent = '…';
                    li.appendChild(span);
                    list.appendChild(li);
                } else {
                    addBtn({
                        text: String(token),
                        ariaLabel: `Page ${token}`,
                        page: token,
                        disabled: isDisabled,
                        active: token === current
                    });
                }
            }
        }

        addBtn({
            text: '›',
            ariaLabel: 'Next page',
            action: 'next',
            disabled: isDisabled || current >= total
        });

        if (showEdges) {
            addBtn({
                text: '»',
                ariaLabel: 'Last page',
                action: 'last',
                disabled: isDisabled || current >= total
            });
        }

        controls.appendChild(list);

        if (pageSizes.length > 0) {
            const sizeWrap = document.createElement('label');
            sizeWrap.className = 'pagination__size';
            const text = document.createElement('span');
            text.textContent = 'Per page';
            const select = document.createElement('select');
            select.className = 'pagination__select';
            select.setAttribute('part', 'select');
            select.setAttribute('aria-label', 'Items per page');
            select.disabled = isDisabled;

            const sizes = pageSizes.includes(pageSize) ? pageSizes : [...pageSizes, pageSize].sort((a, b) => a - b);
            for (const s of sizes) {
                const option = document.createElement('option');
                option.value = String(s);
                option.textContent = String(s);
                option.selected = s === pageSize;
                select.appendChild(option);
            }
            sizeWrap.appendChild(text);
            sizeWrap.appendChild(select);
            controls.appendChild(sizeWrap);
        }

        this.#nav.appendChild(controls);
    }
}

// EXTERNAL MODULE: ./js/components/switch/switch.scss
var switch_switch = __webpack_require__(6937);
;// ./js/components/switch/switch.js


function switch_hasAssignedContent(slot) {
    if (!slot) return false;
    return slot.assignedNodes({ flatten: true }).some((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) return true;
        if (node.nodeType === Node.TEXT_NODE) return node.textContent.trim().length > 0;
        return false;
    });
}

let switch_uidCounter = 0;

class SwitchComponent extends HTMLElement {
    static formAssociated = true;

    static get observedAttributes() {
        return [
            'checked',
            'disabled',
            'readonly',
            'required',
            'name',
            'value',
            'loading',
            'on-label',
            'off-label',
            'label',
            'aria-label'
        ];
    }

    #internals;
    #wrapper;
    #control;
    #onText;
    #offText;
    #labelEl;
    #labelSlot;
    #defaultChecked = false;
    #hasInitialized = false;
    #labelId = `fz-switch-label-${++switch_uidCounter}`;

    constructor() {
        super();
        this.#internals = typeof this.attachInternals === 'function' ? this.attachInternals() : null;

        this.attachShadow({ mode: 'open' }).innerHTML = `
            <style>${switch_switch}</style>
            <div class="switch" part="base">
                <button type="button" role="switch" class="switch__control" part="control" aria-checked="false">
                    <span class="switch__track-on" aria-hidden="true"></span>
                    <span class="switch__track-off" aria-hidden="true"></span>
                    <span class="switch__thumb" part="thumb">
                        <span class="switch__spinner" aria-hidden="true"></span>
                    </span>
                </button>
                <span class="switch__label switch__label--empty" id="${this.#labelId}" part="label">
                    <slot></slot>
                </span>
            </div>
        `;

        this.#wrapper = this.shadowRoot.querySelector('.switch');
        this.#control = this.shadowRoot.querySelector('.switch__control');
        this.#onText = this.shadowRoot.querySelector('.switch__track-on');
        this.#offText = this.shadowRoot.querySelector('.switch__track-off');
        this.#labelEl = this.shadowRoot.querySelector('.switch__label');
        this.#labelSlot = this.shadowRoot.querySelector('slot');

        this.#labelSlot.addEventListener('slotchange', () => this.#sync());

        this.#wrapper.addEventListener('click', (event) => {
            event.preventDefault();
            if (this.disabled || this.readonly || this.loading) return;
            this.#control.focus();
            this.toggle();
            this.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
            this.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
        });
    }

    get form() {
        return this.#internals?.form ?? null;
    }

    get checked() {
        return this.hasAttribute('checked');
    }

    set checked(value) {
        this.toggleAttribute('checked', Boolean(value));
    }

    get disabled() {
        return this.hasAttribute('disabled');
    }

    set disabled(value) {
        this.toggleAttribute('disabled', Boolean(value));
    }

    get readonly() {
        return this.hasAttribute('readonly');
    }

    set readonly(value) {
        this.toggleAttribute('readonly', Boolean(value));
    }

    get required() {
        return this.hasAttribute('required');
    }

    set required(value) {
        this.toggleAttribute('required', Boolean(value));
    }

    get loading() {
        return this.hasAttribute('loading');
    }

    set loading(value) {
        this.toggleAttribute('loading', Boolean(value));
    }

    get name() {
        return this.getAttribute('name') || '';
    }

    set name(value) {
        if (value === null || value === undefined || value === '') {
            this.removeAttribute('name');
        } else {
            this.setAttribute('name', String(value));
        }
    }

    get value() {
        return this.getAttribute('value') ?? 'on';
    }

    set value(val) {
        if (val === null || val === undefined) {
            this.removeAttribute('value');
        } else {
            this.setAttribute('value', String(val));
        }
    }

    connectedCallback() {
        if (!this.#hasInitialized) {
            this.#defaultChecked = this.checked;
            this.#hasInitialized = true;
        }
        this.#sync();
    }

    attributeChangedCallback() {
        this.#sync();
    }

    formResetCallback() {
        this.checked = this.#defaultChecked;
        this.#sync();
    }

    formDisabledCallback(disabled) {
        this.disabled = disabled;
    }

    toggle() {
        if (this.disabled || this.readonly) return this.checked;
        this.checked = !this.checked;
        return this.checked;
    }

    focus(options) {
        this.#control?.focus(options);
    }

    checkValidity() {
        return this.#internals ? this.#internals.checkValidity() : !(this.required && !this.checked);
    }

    reportValidity() {
        return this.#internals ? this.#internals.reportValidity() : this.checkValidity();
    }

    #sync() {
        if (!this.#control) return;

        const isChecked = this.checked;
        const isDisabled = this.disabled;
        const isReadonly = this.readonly;
        const isLoading = this.loading;

        this.#control.setAttribute('aria-checked', isChecked ? 'true' : 'false');
        this.#control.disabled = isDisabled;

        if (isDisabled) {
            this.#control.setAttribute('aria-disabled', 'true');
        } else {
            this.#control.removeAttribute('aria-disabled');
        }

        if (isReadonly) {
            this.#control.setAttribute('aria-readonly', 'true');
        } else {
            this.#control.removeAttribute('aria-readonly');
        }

        if (isLoading) {
            this.#control.setAttribute('aria-busy', 'true');
        } else {
            this.#control.removeAttribute('aria-busy');
        }

        const onLabel = this.getAttribute('on-label') || '';
        const offLabel = this.getAttribute('off-label') || '';
        this.#onText.textContent = onLabel;
        this.#offText.textContent = offLabel;

        const hasSlotLabel = switch_hasAssignedContent(this.#labelSlot);
        this.#labelEl.classList.toggle('switch__label--empty', !hasSlotLabel);

        const attrLabel = this.getAttribute('label') || this.getAttribute('aria-label');
        if (hasSlotLabel) {
            this.#control.setAttribute('aria-labelledby', this.#labelId);
            this.#control.removeAttribute('aria-label');
        } else if (attrLabel) {
            this.#control.removeAttribute('aria-labelledby');
            this.#control.setAttribute('aria-label', attrLabel);
        } else {
            this.#control.removeAttribute('aria-labelledby');
            this.#control.removeAttribute('aria-label');
        }

        if (this.#internals) {
            this.#internals.setFormValue(isChecked && !isDisabled ? this.value : null);
            if (this.required && !isChecked && !isDisabled) {
                this.#internals.setValidity(
                    { valueMissing: true },
                    'Please toggle this switch on to continue.',
                    this.#control
                );
            } else {
                this.#internals.setValidity({});
            }
        }
    }
}

// EXTERNAL MODULE: ./js/components/spinner/spinner.scss
var spinner = __webpack_require__(4615);
;// ./js/components/spinner/spinner.js


function spinner_hasAssignedContent(slot) {
    if (!slot) return false;
    return slot.assignedNodes({ flatten: true }).some((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) return true;
        if (node.nodeType === Node.TEXT_NODE) return node.textContent.trim().length > 0;
        return false;
    });
}

class SpinnerComponent extends HTMLElement {
    static get observedAttributes() {
        return ['variant', 'dots', 'bars', 'label', 'aria-label', 'speed'];
    }

    #root;
    #labelWrap;
    #labelSlot;
    #srOnly;

    constructor() {
        super();
        this.attachShadow({ mode: 'open' }).innerHTML = `
            <style>${spinner}</style>
            <span class="spinner" role="status" part="base" data-variant="ring">
                <span class="spinner__visual" part="visual" aria-hidden="true">
                    <svg class="spinner__ring" viewBox="0 0 24 24" fill="none">
                        <circle class="spinner__track" cx="12" cy="12" r="9.5" stroke="currentColor" stroke-width="3"></circle>
                        <circle class="spinner__arc" cx="12" cy="12" r="9.5" stroke="currentColor" stroke-width="3"></circle>
                    </svg>
                    <span class="spinner__dots">
                        <span class="spinner__dot"></span>
                        <span class="spinner__dot"></span>
                        <span class="spinner__dot"></span>
                    </span>
                    <span class="spinner__bars">
                        <span class="spinner__bar"></span>
                        <span class="spinner__bar"></span>
                        <span class="spinner__bar"></span>
                    </span>
                </span>
                <span class="spinner__label spinner__label--empty" part="label">
                    <slot></slot>
                </span>
                <span class="sr-only">Loading</span>
            </span>
        `;

        this.#root = this.shadowRoot.querySelector('.spinner');
        this.#labelWrap = this.shadowRoot.querySelector('.spinner__label');
        this.#labelSlot = this.shadowRoot.querySelector('slot');
        this.#srOnly = this.shadowRoot.querySelector('.sr-only');

        this.#labelSlot.addEventListener('slotchange', () => this.#sync());
    }

    get variant() {
        const attr = this.getAttribute('variant')?.toLowerCase();
        if (attr === 'dots' || this.hasAttribute('dots')) return 'dots';
        if (attr === 'bars' || this.hasAttribute('bars')) return 'bars';
        return 'ring';
    }

    set variant(value) {
        if (!value || value === 'ring') {
            this.removeAttribute('variant');
            this.removeAttribute('dots');
            this.removeAttribute('bars');
        } else {
            this.setAttribute('variant', String(value));
        }
    }

    connectedCallback() {
        this.#sync();
    }

    attributeChangedCallback() {
        this.#sync();
    }

    #sync() {
        if (!this.#root) return;

        this.#root.setAttribute('data-variant', this.variant);

        const hasVisibleLabel = spinner_hasAssignedContent(this.#labelSlot);
        this.#labelWrap.classList.toggle('spinner__label--empty', !hasVisibleLabel);

        if (hasVisibleLabel) {
            this.#srOnly.textContent = '';
        } else {
            this.#srOnly.textContent = this.getAttribute('label') || this.getAttribute('aria-label') || 'Loading';
        }
    }
}

// EXTERNAL MODULE: ./js/components/progress/progress.scss
var progress = __webpack_require__(2063);
;// ./js/components/progress/progress.js


function progress_hasAssignedContent(slot) {
    if (!slot) return false;
    return slot.assignedNodes({ flatten: true }).some((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) return true;
        if (node.nodeType === Node.TEXT_NODE) return node.textContent.trim().length > 0;
        return false;
    });
}

let progress_uidCounter = 0;

class ProgressComponent extends HTMLElement {
    static get observedAttributes() {
        return [
            'value',
            'min',
            'max',
            'buffer',
            'indeterminate',
            'label',
            'aria-label',
            'show-value',
            'value-position',
            'value-text',
            'striped',
            'animated'
        ];
    }

    #root;
    #header;
    #labelEl;
    #labelSlot;
    #labelFallback;
    #valueEl;
    #track;
    #bufferEl;
    #bar;
    #insideValueEl;
    #labelId = `fz-progress-label-${++progress_uidCounter}`;

    constructor() {
        super();
        this.attachShadow({ mode: 'open' }).innerHTML = `
            <style>${progress}</style>
            <div class="progress" part="base">
                <div class="progress__header progress__header--empty" part="header">
                    <span class="progress__label" id="${this.#labelId}" part="label">
                        <slot><span class="progress__label-fallback"></span></slot>
                    </span>
                    <span class="progress__value progress__value--empty" part="value"></span>
                </div>
                <div class="progress__track" role="progressbar" part="track">
                    <div class="progress__buffer" part="buffer"></div>
                    <div class="progress__bar" part="bar">
                        <span class="progress__inside-value progress__inside-value--empty"></span>
                    </div>
                </div>
            </div>
        `;

        this.#root = this.shadowRoot.querySelector('.progress');
        this.#header = this.shadowRoot.querySelector('.progress__header');
        this.#labelEl = this.shadowRoot.querySelector('.progress__label');
        this.#labelSlot = this.shadowRoot.querySelector('slot');
        this.#labelFallback = this.shadowRoot.querySelector('.progress__label-fallback');
        this.#valueEl = this.shadowRoot.querySelector('.progress__value');
        this.#track = this.shadowRoot.querySelector('.progress__track');
        this.#bufferEl = this.shadowRoot.querySelector('.progress__buffer');
        this.#bar = this.shadowRoot.querySelector('.progress__bar');
        this.#insideValueEl = this.shadowRoot.querySelector('.progress__inside-value');

        this.#labelSlot.addEventListener('slotchange', () => this.#sync());
    }

    get min() {
        const raw = Number(this.getAttribute('min'));
        return Number.isFinite(raw) ? raw : 0;
    }

    set min(val) {
        this.setAttribute('min', String(val));
    }

    get max() {
        const attr = this.getAttribute('max');
        if (attr === null || attr === '') return 100;
        const raw = Number(attr);
        return Number.isFinite(raw) ? raw : 100;
    }

    set max(val) {
        this.setAttribute('max', String(val));
    }

    get value() {
        const attr = this.getAttribute('value');
        if (attr === null || attr === '') return null;
        const raw = Number(attr);
        return Number.isFinite(raw) ? raw : null;
    }

    set value(val) {
        if (val === null || val === undefined || val === '') {
            this.removeAttribute('value');
        } else {
            this.setAttribute('value', String(val));
        }
    }

    get buffer() {
        const attr = this.getAttribute('buffer');
        if (attr === null || attr === '') return null;
        const raw = Number(attr);
        return Number.isFinite(raw) ? raw : null;
    }

    set buffer(val) {
        if (val === null || val === undefined || val === '') {
            this.removeAttribute('buffer');
        } else {
            this.setAttribute('buffer', String(val));
        }
    }

    get indeterminate() {
        return this.hasAttribute('indeterminate') || this.value === null;
    }

    set indeterminate(val) {
        this.toggleAttribute('indeterminate', Boolean(val));
    }

    connectedCallback() {
        this.#sync();
    }

    attributeChangedCallback() {
        this.#sync();
    }

    #percentOf(num, min, max) {
        if (max <= min) return 0;
        return Math.max(0, Math.min(100, ((num - min) / (max - min)) * 100));
    }

    #sync() {
        if (!this.#track) return;

        const min = this.min;
        const max = this.max;
        const val = this.value;
        const buffer = this.buffer;
        const isIndeterminate = this.indeterminate;

        this.#root.classList.toggle('progress--indeterminate', isIndeterminate);

        this.#track.setAttribute('aria-valuemin', String(min));
        this.#track.setAttribute('aria-valuemax', String(max));

        let displayText = '';
        if (isIndeterminate) {
            this.#track.removeAttribute('aria-valuenow');
            this.#bar.style.width = '';
        } else {
            const pct = this.#percentOf(val, min, max);
            const clampedVal = Math.max(min, Math.min(max, val));
            this.#track.setAttribute('aria-valuenow', String(clampedVal));
            this.#bar.style.width = `${pct}%`;
            displayText = this.getAttribute('value-text') || `${Math.round(pct)}%`;
        }

        const valueTextAttr = this.getAttribute('value-text');
        if (valueTextAttr) {
            this.#track.setAttribute('aria-valuetext', valueTextAttr);
        } else {
            this.#track.removeAttribute('aria-valuetext');
        }

        if (buffer !== null && !isIndeterminate) {
            this.#bufferEl.style.width = `${this.#percentOf(buffer, min, max)}%`;
            this.#bufferEl.style.display = '';
        } else {
            this.#bufferEl.style.width = '0%';
            this.#bufferEl.style.display = 'none';
        }

        // Label handling
        const hasSlotLabel = progress_hasAssignedContent(this.#labelSlot);
        const attrLabel = this.getAttribute('label') || '';
        this.#labelFallback.textContent = hasSlotLabel ? '' : attrLabel;
        const hasVisibleLabel = hasSlotLabel || attrLabel.trim().length > 0;
        this.#labelEl.style.display = hasVisibleLabel ? '' : 'none';

        if (hasVisibleLabel) {
            this.#track.setAttribute('aria-labelledby', this.#labelId);
            this.#track.removeAttribute('aria-label');
        } else {
            this.#track.removeAttribute('aria-labelledby');
            this.#track.setAttribute('aria-label', this.getAttribute('aria-label') || 'Progress');
        }

        // Value text placement
        const showValue = this.hasAttribute('show-value');
        const position = (this.getAttribute('value-position') || 'header').toLowerCase();
        const showInHeader = showValue && position !== 'inside' && !isIndeterminate;
        const showInside = showValue && position === 'inside' && !isIndeterminate;

        this.#valueEl.textContent = showInHeader ? displayText : '';
        this.#valueEl.classList.toggle('progress__value--empty', !showInHeader);

        this.#insideValueEl.textContent = showInside ? displayText : '';
        this.#insideValueEl.classList.toggle('progress__inside-value--empty', !showInside);

        this.#header.classList.toggle('progress__header--empty', !hasVisibleLabel && !showInHeader);
    }
}

// EXTERNAL MODULE: ./js/components/tooltip/tooltip.scss
var tooltip = __webpack_require__(8639);
;// ./js/components/tooltip/tooltip.js


let tooltip_uidCounter = 0;

function tooltip_hasAssignedContent(slot) {
    if (!slot) return false;
    return slot.assignedNodes({ flatten: true }).some((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) return true;
        if (node.nodeType === Node.TEXT_NODE) return node.textContent.trim().length > 0;
        return false;
    });
}

class TooltipComponent extends HTMLElement {
    static get observedAttributes() {
        return [
            'content',
            'text',
            'placement',
            'top',
            'bottom',
            'left',
            'right',
            'trigger',
            'open',
            'disabled',
            'open-delay',
            'close-delay',
            'no-arrow'
        ];
    }

    #root;
    #triggerEl;
    #bubble;
    #contentSlot;
    #textEl;
    #openTimer = null;
    #closeTimer = null;
    #isSyncing = false;
    #id = `fz-tooltip-${++tooltip_uidCounter}`;

    #onMouseEnter = () => {
        if (this.#usesTrigger('hover')) this.#scheduleOpen();
    };

    #onMouseLeave = () => {
        if (this.#usesTrigger('hover')) this.#scheduleClose();
    };

    #onFocusIn = () => {
        if (this.#usesTrigger('focus')) this.#scheduleOpen();
    };

    #onFocusOut = (event) => {
        if (this.#usesTrigger('focus') && !this.contains(event.relatedTarget)) {
            this.#scheduleClose();
        }
    };

    #onTriggerClick = () => {
        if (this.#usesTrigger('click')) {
            this.toggle();
        }
    };

    #onKeyDown = (event) => {
        if (event.key === 'Escape' && this.open) {
            this.hide();
        }
    };

    #onDocumentClick = (event) => {
        if (this.#usesTrigger('click') && !event.composedPath().includes(this)) {
            this.hide();
        }
    };

    constructor() {
        super();
        this.attachShadow({ mode: 'open' }).innerHTML = `
            <style>${tooltip}</style>
            <span class="tooltip" part="base">
                <span class="tooltip__trigger" aria-describedby="${this.#id}" part="trigger">
                    <slot></slot>
                </span>
                <span class="tooltip__bubble" id="${this.#id}" role="tooltip" data-placement="top" part="bubble">
                    <span class="tooltip__arrow" aria-hidden="true"></span>
                    <slot name="content">
                        <span class="tooltip__text"></span>
                    </slot>
                </span>
            </span>
        `;

        this.#root = this.shadowRoot.querySelector('.tooltip');
        this.#triggerEl = this.shadowRoot.querySelector('.tooltip__trigger');
        this.#bubble = this.shadowRoot.querySelector('.tooltip__bubble');
        this.#contentSlot = this.shadowRoot.querySelector('slot[name="content"]');
        this.#textEl = this.shadowRoot.querySelector('.tooltip__text');

        this.#contentSlot.addEventListener('slotchange', () => this.#sync());
    }

    get open() {
        return this.#root.classList.contains('tooltip--open');
    }

    set open(value) {
        if (value) this.show();
        else this.hide();
    }

    get disabled() {
        return this.hasAttribute('disabled');
    }

    set disabled(value) {
        this.toggleAttribute('disabled', Boolean(value));
    }

    get placement() {
        const attr = this.getAttribute('placement')?.toLowerCase();
        if (['top', 'bottom', 'left', 'right'].includes(attr)) return attr;
        if (this.hasAttribute('bottom')) return 'bottom';
        if (this.hasAttribute('left')) return 'left';
        if (this.hasAttribute('right')) return 'right';
        return 'top';
    }

    set placement(value) {
        if (!value) this.removeAttribute('placement');
        else this.setAttribute('placement', String(value));
    }

    connectedCallback() {
        this.addEventListener('mouseenter', this.#onMouseEnter);
        this.addEventListener('mouseleave', this.#onMouseLeave);
        this.addEventListener('focusin', this.#onFocusIn);
        this.addEventListener('focusout', this.#onFocusOut);
        this.addEventListener('keydown', this.#onKeyDown);
        this.#triggerEl.addEventListener('click', this.#onTriggerClick);
        this.#sync();
        if (this.hasAttribute('open')) {
            this.show();
        }
    }

    disconnectedCallback() {
        this.#clearTimers();
        this.removeEventListener('mouseenter', this.#onMouseEnter);
        this.removeEventListener('mouseleave', this.#onMouseLeave);
        this.removeEventListener('focusin', this.#onFocusIn);
        this.removeEventListener('focusout', this.#onFocusOut);
        this.removeEventListener('keydown', this.#onKeyDown);
        this.#triggerEl.removeEventListener('click', this.#onTriggerClick);
        document.removeEventListener('click', this.#onDocumentClick);
    }

    attributeChangedCallback(name) {
        if (this.#isSyncing) return;
        if (name === 'open') {
            if (this.hasAttribute('open')) this.show();
            else this.hide();
        } else {
            this.#sync();
        }
    }

    show() {
        this.#clearTimers();
        if (this.disabled || !this.#hasContent()) return;
        this.#sync();
        this.#root.classList.add('tooltip--open');
        this.#isSyncing = true;
        this.setAttribute('open', '');
        this.#isSyncing = false;
        if (this.#usesTrigger('click')) {
            document.addEventListener('click', this.#onDocumentClick);
        }
    }

    hide() {
        this.#clearTimers();
        this.#root.classList.remove('tooltip--open');
        this.#isSyncing = true;
        this.removeAttribute('open');
        this.#isSyncing = false;
        document.removeEventListener('click', this.#onDocumentClick);
    }

    toggle() {
        if (this.open) this.hide();
        else this.show();
    }

    #usesTrigger(mode) {
        const raw = this.getAttribute('trigger');
        if (raw === null) return mode === 'hover' || mode === 'focus';
        const modes = raw.toLowerCase().split(/\s+/);
        if (modes.includes('manual')) return false;
        return modes.includes(mode);
    }

    #delay(attr, fallback) {
        const raw = Number(this.getAttribute(attr));
        return Number.isFinite(raw) && raw >= 0 ? raw : fallback;
    }

    #scheduleOpen() {
        this.#clearTimers();
        const delay = this.#delay('open-delay', 120);
        if (delay === 0) this.show();
        else this.#openTimer = setTimeout(() => this.show(), delay);
    }

    #scheduleClose() {
        this.#clearTimers();
        const delay = this.#delay('close-delay', 80);
        if (delay === 0) this.hide();
        else this.#closeTimer = setTimeout(() => this.hide(), delay);
    }

    #clearTimers() {
        if (this.#openTimer !== null) {
            clearTimeout(this.#openTimer);
            this.#openTimer = null;
        }
        if (this.#closeTimer !== null) {
            clearTimeout(this.#closeTimer);
            this.#closeTimer = null;
        }
    }

    #hasContent() {
        const text = this.getAttribute('content') ?? this.getAttribute('text') ?? '';
        return text.trim().length > 0 || tooltip_hasAssignedContent(this.#contentSlot);
    }

    #sync() {
        if (!this.#bubble) return;
        this.#bubble.setAttribute('data-placement', this.placement);
        const text = this.getAttribute('content') ?? this.getAttribute('text') ?? '';
        const hasSlot = tooltip_hasAssignedContent(this.#contentSlot);
        this.#textEl.textContent = hasSlot ? '' : text;
    }
}

// EXTERNAL MODULE: ./js/components/popover/popover.scss
var popover = __webpack_require__(2831);
;// ./js/components/popover/popover.js


const popover_CLOSE_ICON = `<svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;

const VALID_PLACEMENTS = new Set([
    'bottom', 'bottom-start', 'bottom-end',
    'top', 'top-start', 'top-end',
    'left', 'right'
]);

function popover_hasAssignedContent(slot) {
    if (!slot) return false;
    return slot.assignedNodes({ flatten: true }).some((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) return true;
        if (node.nodeType === Node.TEXT_NODE) return node.textContent.trim().length > 0;
        return false;
    });
}

class PopoverComponent extends HTMLElement {
    static get observedAttributes() {
        return ['open', 'placement', 'trigger', 'heading', 'closable', 'no-arrow', 'disabled', 'label', 'aria-label'];
    }

    #root;
    #triggerSlot;
    #triggerWrap;
    #panel;
    #header;
    #titleWrap;
    #titleFallback;
    #titleSlot;
    #closeBtn;
    #footer;
    #footerSlot;
    #isSyncing = false;

    #onTriggerClick = () => {
        if (this.disabled) return;
        if (this.#usesTrigger('click')) this.toggle();
    };

    #onMouseEnter = () => {
        if (this.#usesTrigger('hover')) this.show();
    };

    #onMouseLeave = () => {
        if (this.#usesTrigger('hover')) this.hide();
    };

    #onFocusIn = () => {
        if (this.#usesTrigger('focus')) this.show();
    };

    #onFocusOut = (event) => {
        if (this.#usesTrigger('focus') && !this.contains(event.relatedTarget)) {
            this.hide();
        }
    };

    #onDocumentClick = (event) => {
        if (!event.composedPath().includes(this)) {
            this.hide();
        }
    };

    #onKeyDown = (event) => {
        if (event.key === 'Escape' && this.open) {
            event.stopPropagation();
            this.hide();
            const firstTrigger = this.#triggerSlot.assignedElements()[0];
            firstTrigger?.focus?.();
        }
    };

    #onHostClick = (event) => {
        const closer = event.target.closest?.('[data-popover-close], [popover-close]');
        if (closer && closer.closest('fz-popover') === this) {
            this.hide();
        }
    };

    constructor() {
        super();
        this.attachShadow({ mode: 'open' }).innerHTML = `
            <style>${popover}</style>
            <div class="popover" part="base">
                <span class="popover__trigger" part="trigger">
                    <slot name="trigger"></slot>
                </span>
                <div class="popover__panel" role="dialog" data-placement="bottom" part="panel">
                    <span class="popover__arrow" aria-hidden="true"></span>
                    <header class="popover__header popover__header--hidden" part="header">
                        <div class="popover__title" part="title">
                            <slot name="title">
                                <span class="popover__title-fallback"></span>
                            </slot>
                        </div>
                        <button type="button" class="popover__close" part="close" aria-label="Close">
                            ${popover_CLOSE_ICON}
                        </button>
                    </header>
                    <div class="popover__body" part="body">
                        <slot></slot>
                    </div>
                    <footer class="popover__footer popover__footer--empty" part="footer">
                        <slot name="footer"></slot>
                    </footer>
                </div>
            </div>
        `;

        this.#root = this.shadowRoot.querySelector('.popover');
        this.#triggerSlot = this.shadowRoot.querySelector('slot[name="trigger"]');
        this.#triggerWrap = this.shadowRoot.querySelector('.popover__trigger');
        this.#panel = this.shadowRoot.querySelector('.popover__panel');
        this.#header = this.shadowRoot.querySelector('.popover__header');
        this.#titleWrap = this.shadowRoot.querySelector('.popover__title');
        this.#titleFallback = this.shadowRoot.querySelector('.popover__title-fallback');
        this.#titleSlot = this.shadowRoot.querySelector('slot[name="title"]');
        this.#closeBtn = this.shadowRoot.querySelector('.popover__close');
        this.#footer = this.shadowRoot.querySelector('.popover__footer');
        this.#footerSlot = this.shadowRoot.querySelector('slot[name="footer"]');

        this.#titleSlot.addEventListener('slotchange', () => this.#sync());
        this.#footerSlot.addEventListener('slotchange', () => this.#sync());

        this.#closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.hide();
        });
    }

    get open() {
        return this.#root.classList.contains('popover--open');
    }

    set open(value) {
        if (value) this.show();
        else this.hide();
    }

    get disabled() {
        return this.hasAttribute('disabled');
    }

    set disabled(value) {
        this.toggleAttribute('disabled', Boolean(value));
    }

    get placement() {
        const attr = this.getAttribute('placement')?.toLowerCase();
        return VALID_PLACEMENTS.has(attr) ? attr : 'bottom';
    }

    set placement(value) {
        if (!value) this.removeAttribute('placement');
        else this.setAttribute('placement', String(value));
    }

    connectedCallback() {
        this.#triggerWrap.addEventListener('click', this.#onTriggerClick);
        this.addEventListener('mouseenter', this.#onMouseEnter);
        this.addEventListener('mouseleave', this.#onMouseLeave);
        this.addEventListener('focusin', this.#onFocusIn);
        this.addEventListener('focusout', this.#onFocusOut);
        this.addEventListener('keydown', this.#onKeyDown);
        this.addEventListener('click', this.#onHostClick);
        this.#sync();
        if (this.hasAttribute('open')) {
            this.show();
        }
    }

    disconnectedCallback() {
        this.#triggerWrap.removeEventListener('click', this.#onTriggerClick);
        this.removeEventListener('mouseenter', this.#onMouseEnter);
        this.removeEventListener('mouseleave', this.#onMouseLeave);
        this.removeEventListener('focusin', this.#onFocusIn);
        this.removeEventListener('focusout', this.#onFocusOut);
        this.removeEventListener('keydown', this.#onKeyDown);
        this.removeEventListener('click', this.#onHostClick);
        document.removeEventListener('click', this.#onDocumentClick);
    }

    attributeChangedCallback(name) {
        if (this.#isSyncing) return;
        if (name === 'open') {
            if (this.hasAttribute('open')) this.show();
            else this.hide();
        } else {
            this.#sync();
        }
    }

    show() {
        if (this.disabled || this.open) return;
        this.#sync();
        this.#root.classList.add('popover--open');
        this.#isSyncing = true;
        this.setAttribute('open', '');
        this.#isSyncing = false;
        this.#syncTriggerExpanded(true);
        if (!this.#usesTrigger('manual')) {
            document.addEventListener('click', this.#onDocumentClick);
        }
        this.dispatchEvent(new CustomEvent('open', { bubbles: true, composed: true }));
    }

    hide() {
        if (!this.open && !this.hasAttribute('open')) return;
        this.#root.classList.remove('popover--open');
        this.#isSyncing = true;
        this.removeAttribute('open');
        this.#isSyncing = false;
        this.#syncTriggerExpanded(false);
        document.removeEventListener('click', this.#onDocumentClick);
        this.dispatchEvent(new CustomEvent('close', { bubbles: true, composed: true }));
    }

    close() {
        this.hide();
    }

    toggle() {
        if (this.open) this.hide();
        else this.show();
    }

    #usesTrigger(mode) {
        const raw = this.getAttribute('trigger');
        if (raw === null) return mode === 'click';
        const modes = raw.toLowerCase().split(/\s+/);
        if (modes.includes('manual')) return mode === 'manual';
        return modes.includes(mode);
    }

    #syncTriggerExpanded(expanded) {
        const el = this.#triggerSlot.assignedElements()[0];
        if (el) {
            el.setAttribute('aria-expanded', expanded ? 'true' : 'false');
        }
    }

    #sync() {
        if (!this.#panel) return;
        this.#panel.setAttribute('data-placement', this.placement);

        const hasTitleSlot = popover_hasAssignedContent(this.#titleSlot);
        const heading = this.getAttribute('heading') || '';
        this.#titleFallback.textContent = hasTitleSlot ? '' : heading;

        const hasTitle = hasTitleSlot || heading.trim().length > 0;
        const hideHeader = !hasTitle && !this.hasAttribute('closable');
        this.#header.classList.toggle('popover__header--hidden', hideHeader);
        this.#titleWrap.style.display = hasTitle ? '' : 'none';

        const hasFooter = popover_hasAssignedContent(this.#footerSlot);
        this.#footer.classList.toggle('popover__footer--empty', !hasFooter);

        const ariaLabel = this.getAttribute('label') || this.getAttribute('aria-label') || heading;
        if (ariaLabel) {
            this.#panel.setAttribute('aria-label', ariaLabel);
        } else {
            this.#panel.removeAttribute('aria-label');
        }
    }
}

// EXTERNAL MODULE: ./js/components/combobox/combobox.scss
var combobox = __webpack_require__(343);
;// ./js/components/combobox/combobox.js


const CHEVRON_ICON = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>`;
const combobox_CLOSE_ICON = `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;
const CHECK_ICON = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`;

let combobox_uidCounter = 0;

class ComboboxComponent extends HTMLElement {
    static formAssociated = true;

    static get observedAttributes() {
        return [
            'value',
            'name',
            'placeholder',
            'multiple',
            'clearable',
            'disabled',
            'readonly',
            'required',
            'open',
            'no-results-text',
            'label',
            'aria-label'
        ];
    }

    #internals;
    #root;
    #control;
    #valuesWrap;
    #input;
    #clearBtn;
    #caretBtn;
    #listbox;
    #items = [];
    #filtered = [];
    #selected = [];
    #defaultSelected = [];
    #highlightIndex = -1;
    #query = '';
    #isOpen = false;
    #isSyncing = false;
    #observer = null;
    #hasInitialized = false;
    #listboxId = `fz-combobox-list-${++combobox_uidCounter}`;

    #onDocumentClick = (event) => {
        if (!event.composedPath().includes(this)) {
            this.close();
        }
    };

    constructor() {
        super();
        this.#internals = typeof this.attachInternals === 'function' ? this.attachInternals() : null;

        this.attachShadow({ mode: 'open' }).innerHTML = `
            <style>${combobox}</style>
            <div class="combobox" part="base">
                <div class="combobox__control" part="control">
                    <div class="combobox__values" part="values">
                        <input
                            type="text"
                            class="combobox__input"
                            part="input"
                            role="combobox"
                            autocomplete="off"
                            aria-autocomplete="list"
                            aria-expanded="false"
                            aria-controls="${this.#listboxId}"
                        />
                    </div>
                    <span class="combobox__actions">
                        <button type="button" class="combobox__clear" part="clear" tabindex="-1" aria-label="Clear selection">
                            ${combobox_CLOSE_ICON}
                        </button>
                        <button type="button" class="combobox__caret" part="caret" tabindex="-1" aria-label="Toggle options">
                            ${CHEVRON_ICON}
                        </button>
                    </span>
                </div>
                <ul class="combobox__listbox" id="${this.#listboxId}" role="listbox" part="listbox"></ul>
                <div class="combobox__source" aria-hidden="true"><slot></slot></div>
            </div>
        `;

        this.#root = this.shadowRoot.querySelector('.combobox');
        this.#control = this.shadowRoot.querySelector('.combobox__control');
        this.#valuesWrap = this.shadowRoot.querySelector('.combobox__values');
        this.#input = this.shadowRoot.querySelector('.combobox__input');
        this.#clearBtn = this.shadowRoot.querySelector('.combobox__clear');
        this.#caretBtn = this.shadowRoot.querySelector('.combobox__caret');
        this.#listbox = this.shadowRoot.querySelector('.combobox__listbox');

        this.#control.addEventListener('click', (e) => {
            if (this.disabled || this.readonly) return;
            if (e.target.closest('.combobox__clear') || e.target.closest('.combobox__caret') || e.target.closest('.combobox__chip-remove')) return;
            this.#input.focus();
            if (!this.#isOpen) this.open();
        });

        this.#caretBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (this.disabled || this.readonly) return;
            this.toggle();
            this.#input.focus();
        });

        this.#clearBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (this.disabled || this.readonly) return;
            this.#selected = [];
            this.#query = '';
            this.#input.value = '';
            this.#syncSelection();
            this.#emitChange();
            this.#renderList();
            this.#input.focus();
        });

        this.#input.addEventListener('input', () => {
            if (this.disabled || this.readonly) return;
            this.#query = this.#input.value;
            if (!this.#isOpen) this.open();
            this.#filterAndRender(true);
            this.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
        });

        this.#input.addEventListener('focus', () => {
            if (this.disabled || this.readonly) return;
            if (!this.multiple && this.#selected.length > 0 && !this.#isOpen) {
                this.#input.select();
            }
        });

        this.#input.addEventListener('keydown', (e) => this.#onKeyDown(e));

        this.#listbox.addEventListener('mousedown', (e) => {
            // Keep focus inside input
            e.preventDefault();
        });

        this.#listbox.addEventListener('click', (e) => {
            const optionEl = e.target.closest?.('.combobox__option');
            if (!optionEl || optionEl.classList.contains('combobox__option--disabled')) return;
            const idx = Number(optionEl.dataset.index);
            const item = this.#filtered[idx];
            if (item) this.#selectOption(item);
        });
    }

    get form() {
        return this.#internals?.form ?? null;
    }

    get multiple() {
        return this.hasAttribute('multiple');
    }

    set multiple(val) {
        this.toggleAttribute('multiple', Boolean(val));
    }

    get clearable() {
        return this.hasAttribute('clearable');
    }

    set clearable(val) {
        this.toggleAttribute('clearable', Boolean(val));
    }

    get disabled() {
        return this.hasAttribute('disabled');
    }

    set disabled(val) {
        this.toggleAttribute('disabled', Boolean(val));
    }

    get readonly() {
        return this.hasAttribute('readonly');
    }

    set readonly(val) {
        this.toggleAttribute('readonly', Boolean(val));
    }

    get required() {
        return this.hasAttribute('required');
    }

    set required(val) {
        this.toggleAttribute('required', Boolean(val));
    }

    get name() {
        return this.getAttribute('name') || '';
    }

    set name(val) {
        if (val === null || val === undefined || val === '') this.removeAttribute('name');
        else this.setAttribute('name', String(val));
    }

    get value() {
        return this.multiple ? this.#selected.join(',') : (this.#selected[0] ?? '');
    }

    set value(val) {
        if (Array.isArray(val)) {
            this.#selected = val.map(String);
        } else if (val === null || val === undefined || val === '') {
            this.#selected = [];
        } else if (this.multiple) {
            this.#selected = String(val).split(',').map((s) => s.trim()).filter(Boolean);
        } else {
            this.#selected = [String(val)];
        }
        this.#syncSelection();
        if (this.#isOpen) this.#renderList();
    }

    get selectedValues() {
        return [...this.#selected];
    }

    set selectedValues(arr) {
        this.#selected = Array.isArray(arr) ? arr.map(String) : [];
        this.#syncSelection();
        if (this.#isOpen) this.#renderList();
    }

    get options() {
        return this.#items.map((o) => ({ ...o }));
    }

    set options(list) {
        if (!Array.isArray(list)) return;
        this.#items = list.map((item) => {
            if (typeof item === 'string') {
                return { value: item, label: item, group: '', disabled: false };
            }
            return {
                value: String(item.value ?? item.label ?? ''),
                label: String(item.label ?? item.value ?? ''),
                group: item.group ? String(item.group) : '',
                disabled: Boolean(item.disabled)
            };
        });
        this.#syncSelection();
        this.#filterAndRender(false);
    }

    connectedCallback() {
        if (this.#items.length === 0) {
            this.#readLightDomOptions();
        }
        if (!this.#hasInitialized) {
            const valueAttr = this.getAttribute('value');
            if (valueAttr !== null && valueAttr !== '') {
                this.value = valueAttr;
            } else if (!this.multiple) {
                const preselected = this.#items.find((o) => o.selected);
                if (preselected) this.#selected = [preselected.value];
            } else {
                this.#selected = this.#items.filter((o) => o.selected).map((o) => o.value);
            }
            this.#defaultSelected = [...this.#selected];
            this.#hasInitialized = true;
        }
        this.#syncState();
        this.#syncSelection();

        if (typeof MutationObserver !== 'undefined') {
            this.#observer = new MutationObserver(() => {
                this.#readLightDomOptions();
                this.#syncSelection();
                if (this.#isOpen) this.#filterAndRender(false);
            });
            this.#observer.observe(this, { childList: true, subtree: true, attributes: true, attributeFilter: ['value', 'label', 'disabled', 'selected'] });
        }

        if (this.hasAttribute('open')) {
            this.open();
        }
    }

    disconnectedCallback() {
        this.#observer?.disconnect();
        this.#observer = null;
        document.removeEventListener('click', this.#onDocumentClick);
    }

    attributeChangedCallback(name, oldValue, newValue) {
        if (this.#isSyncing || oldValue === newValue) return;
        if (name === 'value') {
            this.value = newValue ?? '';
        } else if (name === 'open') {
            if (this.hasAttribute('open')) this.open();
            else this.close();
        } else {
            this.#syncState();
            this.#syncSelection();
        }
    }

    formResetCallback() {
        this.#selected = [...this.#defaultSelected];
        this.#query = '';
        this.#syncSelection();
    }

    formDisabledCallback(disabled) {
        this.disabled = disabled;
    }

    checkValidity() {
        return this.#internals ? this.#internals.checkValidity() : !(this.required && this.#selected.length === 0);
    }

    reportValidity() {
        return this.#internals ? this.#internals.reportValidity() : this.checkValidity();
    }

    open() {
        if (this.disabled || this.readonly || this.#isOpen) return;
        this.#isOpen = true;
        this.#root.classList.add('combobox--open');
        this.#input.setAttribute('aria-expanded', 'true');
        this.#isSyncing = true;
        this.setAttribute('open', '');
        this.#isSyncing = false;
        this.#filterAndRender(true);
        document.addEventListener('click', this.#onDocumentClick);
        this.dispatchEvent(new CustomEvent('open', { bubbles: true, composed: true }));
    }

    close() {
        if (!this.#isOpen) return;
        this.#isOpen = false;
        this.#root.classList.remove('combobox--open');
        this.#input.setAttribute('aria-expanded', 'false');
        this.#input.removeAttribute('aria-activedescendant');
        this.#highlightIndex = -1;
        this.#query = '';
        this.#syncInputText();
        this.#isSyncing = true;
        this.removeAttribute('open');
        this.#isSyncing = false;
        document.removeEventListener('click', this.#onDocumentClick);
        this.dispatchEvent(new CustomEvent('close', { bubbles: true, composed: true }));
    }

    toggle() {
        if (this.#isOpen) this.close();
        else this.open();
    }

    #readLightDomOptions() {
        const parsed = [];
        for (const child of Array.from(this.children)) {
            if (child.tagName === 'OPTGROUP') {
                const group = child.getAttribute('label') || '';
                const groupDisabled = child.hasAttribute('disabled');
                for (const opt of Array.from(child.querySelectorAll('option'))) {
                    parsed.push({
                        value: opt.hasAttribute('value') ? opt.getAttribute('value') : opt.textContent.trim(),
                        label: opt.getAttribute('label') || opt.textContent.trim(),
                        group,
                        disabled: groupDisabled || opt.hasAttribute('disabled'),
                        selected: opt.hasAttribute('selected')
                    });
                }
            } else if (child.tagName === 'OPTION') {
                parsed.push({
                    value: child.hasAttribute('value') ? child.getAttribute('value') : child.textContent.trim(),
                    label: child.getAttribute('label') || child.textContent.trim(),
                    group: '',
                    disabled: child.hasAttribute('disabled'),
                    selected: child.hasAttribute('selected')
                });
            }
        }
        this.#items = parsed;
    }

    #syncState() {
        if (!this.#input) return;
        this.#input.disabled = this.disabled;
        this.#input.readOnly = this.readonly;
        this.#clearBtn.disabled = this.disabled;
        this.#caretBtn.disabled = this.disabled;

        const placeholder = this.getAttribute('placeholder') || 'Select…';
        this.#input.placeholder = (this.multiple && this.#selected.length > 0) ? '' : placeholder;

        const ariaLabel = this.getAttribute('label') || this.getAttribute('aria-label');
        if (ariaLabel) this.#input.setAttribute('aria-label', ariaLabel);
        else this.#input.removeAttribute('aria-label');

        this.#listbox.setAttribute('aria-multiselectable', this.multiple ? 'true' : 'false');
    }

    #syncSelection() {
        if (!this.#valuesWrap) return;

        // Render chips for multiple mode
        this.#valuesWrap.querySelectorAll('.combobox__chip').forEach((el) => el.remove());
        if (this.multiple) {
            for (const val of this.#selected) {
                const item = this.#items.find((o) => o.value === val);
                const chip = document.createElement('span');
                chip.className = 'combobox__chip';
                const text = document.createElement('span');
                text.className = 'combobox__chip-text';
                text.textContent = item ? item.label : val;
                const removeBtn = document.createElement('button');
                removeBtn.type = 'button';
                removeBtn.className = 'combobox__chip-remove';
                removeBtn.setAttribute('aria-label', `Remove ${text.textContent}`);
                removeBtn.innerHTML = combobox_CLOSE_ICON;
                removeBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    if (this.disabled || this.readonly) return;
                    this.#selected = this.#selected.filter((v) => v !== val);
                    this.#syncSelection();
                    this.#emitChange();
                    if (this.#isOpen) this.#renderList();
                    this.#input.focus();
                });
                chip.appendChild(text);
                chip.appendChild(removeBtn);
                this.#valuesWrap.insertBefore(chip, this.#input);
            }
        }

        const placeholder = this.getAttribute('placeholder') || 'Select…';
        this.#input.placeholder = (this.multiple && this.#selected.length > 0) ? '' : placeholder;

        if (!this.#isOpen) {
            this.#syncInputText();
        }

        this.#clearBtn.classList.toggle('combobox__clear--visible', this.clearable && this.#selected.length > 0 && !this.disabled);

        this.#isSyncing = true;
        if (this.#selected.length > 0) {
            this.setAttribute('value', this.value);
        } else {
            this.removeAttribute('value');
        }
        this.#isSyncing = false;

        if (this.#internals) {
            if (this.disabled || this.#selected.length === 0) {
                this.#internals.setFormValue(null);
            } else if (this.multiple && this.name && typeof FormData !== 'undefined') {
                const fd = new FormData();
                for (const val of this.#selected) fd.append(this.name, val);
                this.#internals.setFormValue(fd);
            } else {
                this.#internals.setFormValue(this.#selected[0] ?? null);
            }

            if (this.required && this.#selected.length === 0 && !this.disabled) {
                this.#internals.setValidity({ valueMissing: true }, 'Please select an option.', this.#input);
            } else {
                this.#internals.setValidity({});
            }
        }
    }

    #syncInputText() {
        if (this.multiple) {
            this.#input.value = '';
        } else {
            const selectedVal = this.#selected[0];
            const item = selectedVal !== undefined ? this.#items.find((o) => o.value === selectedVal) : null;
            this.#input.value = item ? item.label : (selectedVal ?? '');
        }
    }

    #filterAndRender(resetHighlight) {
        const needle = this.#query.trim().toLowerCase();
        this.#filtered = needle
            ? this.#items.filter((o) => o.label.toLowerCase().includes(needle) || o.value.toLowerCase().includes(needle))
            : [...this.#items];

        if (resetHighlight) {
            this.#highlightIndex = this.#filtered.findIndex((o) => !o.disabled);
        } else if (this.#highlightIndex >= this.#filtered.length) {
            this.#highlightIndex = this.#filtered.length - 1;
        }
        this.#renderList();
    }

    #renderList() {
        this.#listbox.replaceChildren();

        if (this.#filtered.length === 0) {
            const empty = document.createElement('li');
            empty.className = 'combobox__empty';
            empty.textContent = this.getAttribute('no-results-text') || 'No matching options';
            this.#listbox.appendChild(empty);
            this.#input.removeAttribute('aria-activedescendant');
            return;
        }

        let lastGroup = null;
        this.#filtered.forEach((item, index) => {
            if (item.group && item.group !== lastGroup) {
                const groupEl = document.createElement('li');
                groupEl.className = 'combobox__group-label';
                groupEl.setAttribute('role', 'presentation');
                groupEl.textContent = item.group;
                this.#listbox.appendChild(groupEl);
                lastGroup = item.group;
            }

            const isSelected = this.#selected.includes(item.value);
            const isHighlighted = index === this.#highlightIndex;

            const li = document.createElement('li');
            li.id = `${this.#listboxId}-opt-${index}`;
            li.className = 'combobox__option';
            li.setAttribute('role', 'option');
            li.setAttribute('aria-selected', isSelected ? 'true' : 'false');
            li.dataset.index = String(index);

            if (isSelected) li.classList.add('combobox__option--selected');
            if (isHighlighted) {
                li.classList.add('combobox__option--highlighted');
                this.#input.setAttribute('aria-activedescendant', li.id);
            }
            if (item.disabled) {
                li.classList.add('combobox__option--disabled');
                li.setAttribute('aria-disabled', 'true');
            }

            const labelSpan = document.createElement('span');
            labelSpan.textContent = item.label;

            const checkSpan = document.createElement('span');
            checkSpan.className = 'combobox__check';
            checkSpan.innerHTML = CHECK_ICON;

            li.appendChild(labelSpan);
            li.appendChild(checkSpan);
            this.#listbox.appendChild(li);
        });

        const highlightedEl = this.#listbox.querySelector('.combobox__option--highlighted');
        highlightedEl?.scrollIntoView?.({ block: 'nearest' });
    }

    #selectOption(item) {
        if (item.disabled) return;

        if (this.multiple) {
            if (this.#selected.includes(item.value)) {
                this.#selected = this.#selected.filter((v) => v !== item.value);
            } else {
                this.#selected = [...this.#selected, item.value];
            }
            this.#query = '';
            this.#input.value = '';
            this.#syncSelection();
            this.#emitChange();
            this.#filterAndRender(false);
        } else {
            const changed = this.#selected[0] !== item.value;
            this.#selected = [item.value];
            this.#syncSelection();
            this.close();
            if (changed) this.#emitChange();
        }
    }

    #emitChange() {
        this.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
    }

    #moveHighlight(delta) {
        if (this.#filtered.length === 0) return;
        const len = this.#filtered.length;
        let idx = this.#highlightIndex;
        for (let step = 0; step < len; step++) {
            idx = (idx + delta + len) % len;
            if (!this.#filtered[idx].disabled) {
                this.#highlightIndex = idx;
                this.#renderList();
                return;
            }
        }
    }

    #onKeyDown(event) {
        if (this.disabled || this.readonly) return;

        if (event.key === 'ArrowDown') {
            event.preventDefault();
            if (!this.#isOpen) this.open();
            else this.#moveHighlight(1);
        } else if (event.key === 'ArrowUp') {
            event.preventDefault();
            if (!this.#isOpen) this.open();
            else this.#moveHighlight(-1);
        } else if (event.key === 'Home' && this.#isOpen) {
            event.preventDefault();
            this.#highlightIndex = this.#filtered.findIndex((o) => !o.disabled);
            this.#renderList();
        } else if (event.key === 'End' && this.#isOpen) {
            event.preventDefault();
            for (let i = this.#filtered.length - 1; i >= 0; i--) {
                if (!this.#filtered[i].disabled) {
                    this.#highlightIndex = i;
                    break;
                }
            }
            this.#renderList();
        } else if (event.key === 'Enter' && this.#isOpen) {
            event.preventDefault();
            const item = this.#filtered[this.#highlightIndex];
            if (item && !item.disabled) this.#selectOption(item);
        } else if (event.key === 'Escape' && this.#isOpen) {
            event.preventDefault();
            this.close();
        } else if (event.key === 'Tab' && this.#isOpen) {
            this.close();
        } else if (event.key === 'Backspace' && this.multiple && this.#input.value === '' && this.#selected.length > 0) {
            this.#selected = this.#selected.slice(0, -1);
            this.#syncSelection();
            this.#emitChange();
            if (this.#isOpen) this.#renderList();
        }
    }
}

// EXTERNAL MODULE: ./js/components/file-upload/file-upload.scss
var file_upload = __webpack_require__(9815);
;// ./js/components/file-upload/file-upload.js


const UPLOAD_ICON = `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>`;
const FILE_ICON = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>`;
const REMOVE_ICON = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;

function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes < 0) return '0 B';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

function matchesAccept(file, acceptAttr) {
    if (!acceptAttr) return true;
    const rules = acceptAttr.split(',').map((r) => r.trim().toLowerCase()).filter(Boolean);
    if (rules.length === 0) return true;

    const name = (file.name || '').toLowerCase();
    const type = (file.type || '').toLowerCase();

    return rules.some((rule) => {
        if (rule.startsWith('.')) {
            return name.endsWith(rule);
        }
        if (rule.endsWith('/*')) {
            return type.startsWith(rule.slice(0, -1));
        }
        return type === rule;
    });
}

class FileUploadComponent extends HTMLElement {
    static formAssociated = true;

    static get observedAttributes() {
        return ['name', 'accept', 'multiple', 'disabled', 'required', 'max-size', 'max-files', 'label', 'hint', 'compact'];
    }

    #internals;
    #input;
    #dropzone;
    #labelEl;
    #hintEl;
    #errorsEl;
    #listEl;
    #files = [];
    #objectUrls = new Map();
    #dragDepth = 0;

    constructor() {
        super();
        this.#internals = typeof this.attachInternals === 'function' ? this.attachInternals() : null;

        this.attachShadow({ mode: 'open' }).innerHTML = `
            <style>${file_upload}</style>
            <div class="upload" part="base">
                <input type="file" class="upload__input" tabindex="-1" aria-hidden="true" />
                <div class="upload__dropzone" role="button" tabindex="0" part="dropzone">
                    <span class="upload__icon" part="icon">
                        <slot name="icon">${UPLOAD_ICON}</slot>
                    </span>
                    <div class="upload__text">
                        <span class="upload__label" part="label">
                            <slot><span class="upload__label-fallback"></span></slot>
                        </span>
                        <span class="upload__hint upload__hint--empty" part="hint"></span>
                    </div>
                </div>
                <ul class="upload__errors upload__errors--empty" role="alert" part="errors"></ul>
                <ul class="upload__list upload__list--empty" part="list"></ul>
            </div>
        `;

        this.#input = this.shadowRoot.querySelector('.upload__input');
        this.#dropzone = this.shadowRoot.querySelector('.upload__dropzone');
        this.#labelEl = this.shadowRoot.querySelector('.upload__label-fallback');
        this.#hintEl = this.shadowRoot.querySelector('.upload__hint');
        this.#errorsEl = this.shadowRoot.querySelector('.upload__errors');
        this.#listEl = this.shadowRoot.querySelector('.upload__list');

        this.#dropzone.addEventListener('click', () => this.openPicker());
        this.#dropzone.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.openPicker();
            }
        });

        this.#dropzone.addEventListener('dragenter', (e) => {
            e.preventDefault();
            if (this.disabled) return;
            this.#dragDepth += 1;
            this.#dropzone.classList.add('upload__dropzone--dragging');
        });

        this.#dropzone.addEventListener('dragover', (e) => {
            e.preventDefault();
        });

        this.#dropzone.addEventListener('dragleave', (e) => {
            e.preventDefault();
            this.#dragDepth = Math.max(0, this.#dragDepth - 1);
            if (this.#dragDepth === 0) {
                this.#dropzone.classList.remove('upload__dropzone--dragging');
            }
        });

        this.#dropzone.addEventListener('drop', (e) => {
            e.preventDefault();
            this.#dragDepth = 0;
            this.#dropzone.classList.remove('upload__dropzone--dragging');
            if (this.disabled) return;
            const dropped = Array.from(e.dataTransfer?.files || []);
            if (dropped.length > 0) this.#addFiles(dropped);
        });

        this.#input.addEventListener('change', () => {
            const picked = Array.from(this.#input.files || []);
            this.#input.value = '';
            if (picked.length > 0) this.#addFiles(picked);
        });
    }

    get form() {
        return this.#internals?.form ?? null;
    }

    get files() {
        return [...this.#files];
    }

    get disabled() {
        return this.hasAttribute('disabled');
    }

    set disabled(val) {
        this.toggleAttribute('disabled', Boolean(val));
    }

    get multiple() {
        return this.hasAttribute('multiple');
    }

    set multiple(val) {
        this.toggleAttribute('multiple', Boolean(val));
    }

    get required() {
        return this.hasAttribute('required');
    }

    set required(val) {
        this.toggleAttribute('required', Boolean(val));
    }

    get name() {
        return this.getAttribute('name') || '';
    }

    set name(val) {
        if (val === null || val === undefined || val === '') this.removeAttribute('name');
        else this.setAttribute('name', String(val));
    }

    connectedCallback() {
        this.#sync();
    }

    disconnectedCallback() {
        this.#revokeAllUrls();
    }

    attributeChangedCallback() {
        this.#sync();
    }

    formResetCallback() {
        this.clear();
    }

    formDisabledCallback(disabled) {
        this.disabled = disabled;
    }

    openPicker() {
        if (this.disabled) return;
        this.#input?.click();
    }

    clear() {
        this.#revokeAllUrls();
        this.#files = [];
        this.#setErrors([]);
        this.#renderList();
        this.#syncFormValue();
        this.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
    }

    removeFile(index) {
        if (index < 0 || index >= this.#files.length) return;
        const [removed] = this.#files.splice(index, 1);
        if (removed && this.#objectUrls.has(removed)) {
            if (typeof URL !== 'undefined' && URL.revokeObjectURL) {
                URL.revokeObjectURL(this.#objectUrls.get(removed));
            }
            this.#objectUrls.delete(removed);
        }
        this.#renderList();
        this.#syncFormValue();
        this.dispatchEvent(new CustomEvent('file-remove', {
            bubbles: true,
            composed: true,
            detail: { file: removed, files: this.files }
        }));
        this.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
    }

    #revokeAllUrls() {
        if (typeof URL !== 'undefined' && URL.revokeObjectURL) {
            for (const url of this.#objectUrls.values()) {
                URL.revokeObjectURL(url);
            }
        }
        this.#objectUrls.clear();
    }

    #addFiles(incoming) {
        const accept = this.getAttribute('accept') || '';
        const maxSizeRaw = this.getAttribute('max-size');
        const maxSize = maxSizeRaw !== null && maxSizeRaw !== '' ? Number(maxSizeRaw) : NaN;
        const maxFilesRaw = this.getAttribute('max-files');
        const maxFiles = maxFilesRaw !== null && maxFilesRaw !== '' ? Math.floor(Number(maxFilesRaw)) : NaN;

        const baseList = this.multiple ? [...this.#files] : [];
        if (!this.multiple) {
            this.#revokeAllUrls();
        }

        const accepted = [];
        const errors = [];

        for (const file of incoming) {
            if (!matchesAccept(file, accept)) {
                errors.push(`${file.name}: file type not accepted.`);
                continue;
            }
            if (!Number.isNaN(maxSize) && file.size > maxSize) {
                errors.push(`${file.name}: exceeds maximum size of ${formatBytes(maxSize)}.`);
                continue;
            }
            if (!this.multiple && accepted.length >= 1) {
                break;
            }
            if (this.multiple && !Number.isNaN(maxFiles) && baseList.length + accepted.length >= maxFiles) {
                errors.push(`Maximum of ${maxFiles} file${maxFiles === 1 ? '' : 's'} allowed.`);
                break;
            }
            accepted.push(file);
        }

        this.#files = [...baseList, ...accepted];
        this.#setErrors(errors);
        this.#renderList();
        this.#syncFormValue();

        if (errors.length > 0) {
            this.dispatchEvent(new CustomEvent('file-error', {
                bubbles: true,
                composed: true,
                detail: { errors }
            }));
        }

        if (accepted.length > 0) {
            this.dispatchEvent(new CustomEvent('file-add', {
                bubbles: true,
                composed: true,
                detail: { added: accepted, files: this.files }
            }));
            this.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
        }
    }

    #setErrors(errors) {
        this.#errorsEl.replaceChildren();
        this.#errorsEl.classList.toggle('upload__errors--empty', errors.length === 0);
        for (const msg of errors) {
            const li = document.createElement('li');
            li.textContent = msg;
            this.#errorsEl.appendChild(li);
        }
    }

    #renderList() {
        this.#listEl.replaceChildren();
        this.#listEl.classList.toggle('upload__list--empty', this.#files.length === 0);

        this.#files.forEach((file, index) => {
            const li = document.createElement('li');
            li.className = 'upload__item';

            const preview = document.createElement('span');
            preview.className = 'upload__preview';
            if (file.type?.startsWith('image/') && typeof URL !== 'undefined' && URL.createObjectURL) {
                let url = this.#objectUrls.get(file);
                if (!url) {
                    url = URL.createObjectURL(file);
                    this.#objectUrls.set(file, url);
                }
                const img = document.createElement('img');
                img.src = url;
                img.alt = '';
                preview.appendChild(img);
            } else {
                preview.innerHTML = FILE_ICON;
            }

            const meta = document.createElement('div');
            meta.className = 'upload__meta';
            const nameEl = document.createElement('div');
            nameEl.className = 'upload__name';
            nameEl.textContent = file.name;
            const sizeEl = document.createElement('div');
            sizeEl.className = 'upload__size';
            sizeEl.textContent = formatBytes(file.size);
            meta.appendChild(nameEl);
            meta.appendChild(sizeEl);

            const removeBtn = document.createElement('button');
            removeBtn.type = 'button';
            removeBtn.className = 'upload__remove';
            removeBtn.setAttribute('aria-label', `Remove ${file.name}`);
            removeBtn.innerHTML = REMOVE_ICON;
            removeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.removeFile(index);
            });

            li.appendChild(preview);
            li.appendChild(meta);
            li.appendChild(removeBtn);
            this.#listEl.appendChild(li);
        });
    }

    #syncFormValue() {
        if (!this.#internals) return;
        if (this.disabled || this.#files.length === 0) {
            this.#internals.setFormValue(null);
        } else if (this.multiple && this.name && typeof FormData !== 'undefined') {
            const fd = new FormData();
            for (const file of this.#files) fd.append(this.name, file);
            this.#internals.setFormValue(fd);
        } else {
            this.#internals.setFormValue(this.#files[0] ?? null);
        }

        if (this.required && this.#files.length === 0 && !this.disabled) {
            this.#internals.setValidity({ valueMissing: true }, 'Please select a file.', this.#dropzone);
        } else {
            this.#internals.setValidity({});
        }
    }

    #sync() {
        if (!this.#input) return;

        const accept = this.getAttribute('accept');
        if (accept) this.#input.setAttribute('accept', accept);
        else this.#input.removeAttribute('accept');

        this.#input.multiple = this.multiple;
        this.#input.disabled = this.disabled;

        this.#dropzone.classList.toggle('upload__dropzone--disabled', this.disabled);
        this.#dropzone.setAttribute('tabindex', this.disabled ? '-1' : '0');
        this.#dropzone.setAttribute('aria-disabled', this.disabled ? 'true' : 'false');

        const labelText = this.getAttribute('label') || 'Click to upload or drag and drop';
        this.#labelEl.textContent = labelText;

        const hint = this.getAttribute('hint') || '';
        this.#hintEl.textContent = hint;
        this.#hintEl.classList.toggle('upload__hint--empty', hint.trim().length === 0);

        this.#syncFormValue();
    }
}

// EXTERNAL MODULE: ./js/components/drawer/drawer.scss
var drawer = __webpack_require__(4863);
;// ./js/components/drawer/drawer.js


const drawer_CLOSE_ICON = `<svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;

function drawer_hasAssignedContent(slot) {
    if (!slot) return false;
    return slot.assignedNodes({ flatten: true }).some((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) return true;
        if (node.nodeType === Node.TEXT_NODE) return node.textContent.trim().length > 0;
        return false;
    });
}

class DrawerComponent extends HTMLElement {
    static get observedAttributes() {
        return [
            'open',
            'placement',
            'right',
            'left',
            'top',
            'bottom',
            'heading',
            'label',
            'aria-label',
            'role',
            'non-modal',
            'modal',
            'persistent',
            'static',
            'no-close',
            'non-closable',
            'closable',
            'no-backdrop-close',
            'no-escape'
        ];
    }

    #dialog;
    #surface;
    #header;
    #iconWrap;
    #titleWrap;
    #titleFallback;
    #closeBtn;
    #footer;
    #titleSlot;
    #iconSlot;
    #footerSlot;
    #isSyncingOpen = false;
    #pointerDownOnBackdrop = false;
    #lastCloseReason = 'api';

    #onHostClick = (event) => {
        const trigger = event.target.closest?.('[data-drawer-close], [drawer-close], [data-dialog-close]');
        if (!trigger || trigger.closest('fz-drawer') !== this) return;
        const val = trigger.getAttribute('data-drawer-close')
            ?? trigger.getAttribute('drawer-close')
            ?? trigger.getAttribute('data-dialog-close')
            ?? '';
        this.close(val || 'close', 'trigger');
    };

    #onHostSubmit = (event) => {
        const form = event.target;
        if (
            form instanceof HTMLFormElement &&
            form.getAttribute('method')?.toLowerCase() === 'dialog' &&
            form.closest('fz-drawer') === this
        ) {
            event.preventDefault();
            this.close(event.submitter?.value ?? '', 'form');
        }
    };

    constructor() {
        super();
        this.attachShadow({ mode: 'open' }).innerHTML = `
            <style>${drawer}</style>
            <dialog class="drawer" data-placement="right" part="dialog">
                <div class="drawer__surface" part="surface">
                    <header class="drawer__header" part="header">
                        <div class="drawer__header-content">
                            <span class="drawer__icon drawer__icon--empty" part="icon">
                                <slot name="icon"></slot>
                            </span>
                            <div class="drawer__title" id="drawer-title" part="title">
                                <slot name="title">
                                    <span class="drawer__title-fallback"></span>
                                </slot>
                            </div>
                        </div>
                        <button type="button" class="drawer__close" part="close" aria-label="Close drawer">
                            ${drawer_CLOSE_ICON}
                        </button>
                    </header>
                    <div class="drawer__body" part="body">
                        <slot></slot>
                    </div>
                    <footer class="drawer__footer drawer__footer--empty" part="footer">
                        <slot name="footer"></slot>
                    </footer>
                </div>
            </dialog>
        `;

        this.#dialog = this.shadowRoot.querySelector('dialog.drawer');
        this.#surface = this.shadowRoot.querySelector('.drawer__surface');
        this.#header = this.shadowRoot.querySelector('.drawer__header');
        this.#iconWrap = this.shadowRoot.querySelector('.drawer__icon');
        this.#titleWrap = this.shadowRoot.querySelector('.drawer__title');
        this.#titleFallback = this.shadowRoot.querySelector('.drawer__title-fallback');
        this.#closeBtn = this.shadowRoot.querySelector('.drawer__close');
        this.#footer = this.shadowRoot.querySelector('.drawer__footer');
        this.#titleSlot = this.shadowRoot.querySelector('slot[name="title"]');
        this.#iconSlot = this.shadowRoot.querySelector('slot[name="icon"]');
        this.#footerSlot = this.shadowRoot.querySelector('slot[name="footer"]');

        this.#titleSlot.addEventListener('slotchange', () => {
            this.#syncHeader();
            this.#syncAria();
        });
        this.#iconSlot.addEventListener('slotchange', () => this.#syncHeader());
        this.#footerSlot.addEventListener('slotchange', () => this.#syncFooter());

        this.#closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.close('close', 'close-button');
        });

        this.#dialog.addEventListener('cancel', (event) => {
            event.preventDefault();
            if (this.persistent || this.hasAttribute('no-escape')) {
                this.#triggerShake();
                return;
            }
            const cancelEvent = new CustomEvent('cancel', {
                bubbles: true,
                composed: true,
                cancelable: true,
                detail: { reason: 'escape' }
            });
            this.dispatchEvent(cancelEvent);
            if (!cancelEvent.defaultPrevented) {
                this.close('cancel', 'escape');
            }
        });

        this.#dialog.addEventListener('pointerdown', (event) => {
            this.#pointerDownOnBackdrop = event.target === this.#dialog;
        });

        this.#dialog.addEventListener('click', (event) => {
            if (event.target === this.#dialog && this.#pointerDownOnBackdrop) {
                this.#pointerDownOnBackdrop = false;
                if (this.persistent || this.hasAttribute('no-backdrop-close')) {
                    this.#triggerShake();
                    return;
                }
                const cancelEvent = new CustomEvent('cancel', {
                    bubbles: true,
                    composed: true,
                    cancelable: true,
                    detail: { reason: 'backdrop' }
                });
                this.dispatchEvent(cancelEvent);
                if (!cancelEvent.defaultPrevented) {
                    this.close('cancel', 'backdrop');
                }
            } else {
                this.#pointerDownOnBackdrop = false;
            }
        });

        this.#dialog.addEventListener('close', () => {
            this.#isSyncingOpen = true;
            this.removeAttribute('open');
            this.#isSyncingOpen = false;

            const reason = this.#lastCloseReason;
            this.#lastCloseReason = 'api';

            this.dispatchEvent(new CustomEvent('close', {
                bubbles: true,
                composed: true,
                detail: { returnValue: this.#dialog.returnValue, reason }
            }));
        });

        this.#surface.addEventListener('animationend', (event) => {
            if (event.animationName === 'fz-drawer-shake') {
                this.#surface.classList.remove('drawer--shake');
            }
        });
    }

    get open() {
        return this.#dialog.open;
    }

    set open(value) {
        if (value) this.show();
        else this.close();
    }

    get returnValue() {
        return this.#dialog.returnValue;
    }

    set returnValue(value) {
        this.#dialog.returnValue = value == null ? '' : String(value);
    }

    get placement() {
        const attr = this.getAttribute('placement')?.toLowerCase();
        if (['right', 'left', 'top', 'bottom'].includes(attr)) return attr;
        if (this.hasAttribute('left')) return 'left';
        if (this.hasAttribute('top')) return 'top';
        if (this.hasAttribute('bottom')) return 'bottom';
        return 'right';
    }

    set placement(value) {
        if (!value) this.removeAttribute('placement');
        else this.setAttribute('placement', String(value));
    }

    get persistent() {
        return this.hasAttribute('persistent') || this.hasAttribute('static');
    }

    set persistent(value) {
        this.toggleAttribute('persistent', Boolean(value));
    }

    get closable() {
        return !(
            this.hasAttribute('no-close') ||
            this.hasAttribute('non-closable') ||
            this.getAttribute('closable') === 'false'
        );
    }

    set closable(value) {
        if (value) {
            this.removeAttribute('no-close');
            this.removeAttribute('non-closable');
            if (this.getAttribute('closable') === 'false') {
                this.removeAttribute('closable');
            }
        } else {
            this.setAttribute('no-close', '');
        }
    }

    get nonModal() {
        return this.hasAttribute('non-modal') || this.getAttribute('modal') === 'false';
    }

    set nonModal(value) {
        this.toggleAttribute('non-modal', Boolean(value));
    }

    connectedCallback() {
        this.addEventListener('click', this.#onHostClick);
        this.addEventListener('submit', this.#onHostSubmit);
        this.#syncPlacement();
        this.#syncHeader();
        this.#syncFooter();
        this.#syncAria();

        if (this.hasAttribute('open') && !this.#dialog.open) {
            this.show();
        }
    }

    disconnectedCallback() {
        this.removeEventListener('click', this.#onHostClick);
        this.removeEventListener('submit', this.#onHostSubmit);
        if (this.#dialog.open) {
            this.#dialog.close();
        }
    }

    attributeChangedCallback(name) {
        if (name === 'open') {
            if (this.#isSyncingOpen) return;
            if (this.hasAttribute('open') && !this.#dialog.open) {
                if (this.isConnected) this.show();
            } else if (!this.hasAttribute('open') && this.#dialog.open) {
                this.close();
            }
        } else if (['placement', 'right', 'left', 'top', 'bottom'].includes(name)) {
            this.#syncPlacement();
        } else if (name === 'heading' || name === 'no-close' || name === 'non-closable' || name === 'closable') {
            this.#syncHeader();
            this.#syncAria();
        } else if (name === 'label' || name === 'aria-label' || name === 'role') {
            this.#syncAria();
        }
    }

    showModal() {
        if (this.#dialog.open) return;
        if (!this.isConnected) {
            this.#isSyncingOpen = true;
            this.setAttribute('open', '');
            this.#isSyncingOpen = false;
            return;
        }
        this.#syncPlacement();
        this.#syncHeader();
        this.#syncFooter();
        this.#syncAria();
        this.#dialog.showModal();
        this.#isSyncingOpen = true;
        this.setAttribute('open', '');
        this.#isSyncingOpen = false;
        this.dispatchEvent(new CustomEvent('open', { bubbles: true, composed: true }));
    }

    show() {
        if (this.#dialog.open) return;
        if (!this.isConnected) {
            this.#isSyncingOpen = true;
            this.setAttribute('open', '');
            this.#isSyncingOpen = false;
            return;
        }
        if (this.nonModal) {
            this.#syncPlacement();
            this.#syncHeader();
            this.#syncFooter();
            this.#syncAria();
            this.#dialog.show();
            this.#isSyncingOpen = true;
            this.setAttribute('open', '');
            this.#isSyncingOpen = false;
            this.dispatchEvent(new CustomEvent('open', { bubbles: true, composed: true }));
        } else {
            this.showModal();
        }
    }

    close(returnValue, reason = 'api') {
        if (!this.#dialog.open) return;
        const resolvedValue = returnValue !== undefined ? returnValue : this.#dialog.returnValue;
        const beforeCloseEvent = new CustomEvent('before-close', {
            bubbles: true,
            composed: true,
            cancelable: true,
            detail: { returnValue: resolvedValue, reason }
        });
        this.dispatchEvent(beforeCloseEvent);
        if (beforeCloseEvent.defaultPrevented) return;

        this.#lastCloseReason = reason;
        this.#dialog.close(returnValue !== undefined ? String(returnValue) : undefined);
    }

    toggle() {
        if (this.open) this.close();
        else this.show();
    }

    #syncPlacement() {
        this.#dialog.setAttribute('data-placement', this.placement);
    }

    #syncHeader() {
        const hasTitleSlot = drawer_hasAssignedContent(this.#titleSlot);
        const heading = this.getAttribute('heading') || '';
        const hasIcon = drawer_hasAssignedContent(this.#iconSlot);

        this.#titleFallback.textContent = hasTitleSlot ? '' : heading;
        this.#iconWrap.classList.toggle('drawer__icon--empty', !hasIcon);

        const hasTitle = hasTitleSlot || heading.trim().length > 0;
        const hideHeader = !hasTitle && !hasIcon && !this.closable;
        this.#header.classList.toggle('drawer__header--hidden', hideHeader);
        this.#titleWrap.style.display = hasTitle ? '' : 'none';
    }

    #syncFooter() {
        this.#footer.classList.toggle('drawer__footer--empty', !drawer_hasAssignedContent(this.#footerSlot));
    }

    #syncAria() {
        const hasTitleSlot = drawer_hasAssignedContent(this.#titleSlot);
        const heading = this.getAttribute('heading') || '';
        const hasTitle = hasTitleSlot || heading.trim().length > 0;

        if (hasTitle) {
            this.#dialog.setAttribute('aria-labelledby', 'drawer-title');
            this.#dialog.removeAttribute('aria-label');
        } else {
            this.#dialog.removeAttribute('aria-labelledby');
            this.#dialog.setAttribute(
                'aria-label',
                this.getAttribute('label') || this.getAttribute('aria-label') || 'Drawer'
            );
        }

        if (this.getAttribute('role') === 'alertdialog') {
            this.#dialog.setAttribute('role', 'alertdialog');
        } else {
            this.#dialog.removeAttribute('role');
        }
    }

    #triggerShake() {
        this.#surface.classList.remove('drawer--shake');
        void this.#surface.offsetWidth;
        this.#surface.classList.add('drawer--shake');
    }
}

// EXTERNAL MODULE: ./js/components/skeleton/skeleton.scss
var skeleton = __webpack_require__(8175);
;// ./js/components/skeleton/skeleton.js


function skeleton_hasAssignedContent(slot) {
    if (!slot) return false;
    return slot.assignedNodes({ flatten: true }).some((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) return true;
        if (node.nodeType === Node.TEXT_NODE) return node.textContent.trim().length > 0;
        return false;
    });
}

const SIZE_VAR_MAP = [
    ['width', '--fz-skeleton-width'],
    ['height', '--fz-skeleton-height'],
    ['gap', '--fz-skeleton-gap'],
    ['last-line-width', '--fz-skeleton-last-line-width'],
    ['aspect-ratio', '--fz-skeleton-aspect-ratio']
];

class SkeletonComponent extends HTMLElement {
    static get observedAttributes() {
        return [
            'variant',
            'text',
            'rect',
            'block',
            'circle',
            'avatar',
            'button',
            'lines',
            'width',
            'height',
            'gap',
            'last-line-width',
            'aspect-ratio',
            'effect',
            'shimmer',
            'pulse',
            'static',
            'no-animation',
            'loading',
            'label',
            'aria-label'
        ];
    }

    #root;
    #bones;
    #contentWrap;
    #slot;
    #srOnly;

    constructor() {
        super();
        this.attachShadow({ mode: 'open' }).innerHTML = `
            <style>${skeleton}</style>
            <div class="skeleton" part="base" data-variant="text" data-effect="shimmer">
                <div class="skeleton__bones" part="bones" aria-hidden="true"></div>
                <span class="sr-only"></span>
            </div>
            <div class="skeleton__content skeleton__content--hidden" part="content">
                <slot></slot>
            </div>
        `;

        this.#root = this.shadowRoot.querySelector('.skeleton');
        this.#bones = this.shadowRoot.querySelector('.skeleton__bones');
        this.#contentWrap = this.shadowRoot.querySelector('.skeleton__content');
        this.#slot = this.shadowRoot.querySelector('slot');
        this.#srOnly = this.shadowRoot.querySelector('.sr-only');

        this.#slot.addEventListener('slotchange', () => this.#sync());
    }

    get loading() {
        return this.hasAttribute('loading');
    }

    set loading(value) {
        this.toggleAttribute('loading', Boolean(value));
    }

    get variant() {
        const attr = this.getAttribute('variant')?.toLowerCase();
        if (attr === 'rect' || attr === 'block' || this.hasAttribute('rect') || this.hasAttribute('block')) {
            return 'rect';
        }
        if (attr === 'circle' || attr === 'avatar' || this.hasAttribute('circle') || this.hasAttribute('avatar')) {
            return 'circle';
        }
        if (attr === 'button' || this.hasAttribute('button')) {
            return 'button';
        }
        return 'text';
    }

    set variant(value) {
        if (!value || value === 'text') {
            this.removeAttribute('variant');
        } else {
            this.setAttribute('variant', String(value));
        }
    }

    get effect() {
        const attr = this.getAttribute('effect')?.toLowerCase();
        if (attr === 'none' || attr === 'static' || this.hasAttribute('static') || this.hasAttribute('no-animation')) {
            return 'none';
        }
        if (attr === 'pulse' || this.hasAttribute('pulse')) {
            return 'pulse';
        }
        return 'shimmer';
    }

    set effect(value) {
        if (!value || value === 'shimmer') {
            this.removeAttribute('effect');
        } else {
            this.setAttribute('effect', String(value));
        }
    }

    get lines() {
        const attr = this.getAttribute('lines');
        if (attr === null || attr === '') return 1;
        const parsed = Math.floor(Number(attr));
        if (!Number.isFinite(parsed)) return 1;
        return Math.max(1, Math.min(50, parsed));
    }

    set lines(value) {
        const parsed = Math.max(1, Math.min(50, Math.floor(Number(value) || 1)));
        this.setAttribute('lines', String(parsed));
    }

    connectedCallback() {
        this.#sync();
    }

    attributeChangedCallback() {
        this.#sync();
    }

    #sync() {
        if (!this.#root) return;

        for (const [attr, cssVar] of SIZE_VAR_MAP) {
            const val = this.getAttribute(attr);
            if (val !== null && val.trim() !== '') {
                this.style.setProperty(cssVar, val);
            } else {
                this.style.removeProperty(cssVar);
            }
        }

        const hasSlottedContent = skeleton_hasAssignedContent(this.#slot);
        const showSkeleton = !hasSlottedContent || this.loading;

        this.#root.classList.toggle('skeleton--hidden', !showSkeleton);
        this.#contentWrap.classList.toggle('skeleton__content--hidden', !hasSlottedContent || showSkeleton);

        const variant = this.variant;
        this.#root.setAttribute('data-variant', variant);
        this.#root.setAttribute('data-effect', this.effect);

        const boneCount = variant === 'text' ? this.lines : 1;
        if (this.#bones.childElementCount !== boneCount) {
            this.#bones.replaceChildren();
            for (let i = 0; i < boneCount; i++) {
                const bone = document.createElement('span');
                bone.className = 'skeleton__bone';
                bone.setAttribute('part', 'bone');
                this.#bones.appendChild(bone);
            }
        }

        const label = this.getAttribute('label') || this.getAttribute('aria-label') || '';
        if (showSkeleton) {
            if (hasSlottedContent) {
                this.setAttribute('aria-busy', 'true');
            } else {
                this.removeAttribute('aria-busy');
            }
            if (label) {
                this.#root.setAttribute('role', 'status');
                this.#srOnly.textContent = label;
            } else {
                this.#root.removeAttribute('role');
                this.#srOnly.textContent = '';
            }
        } else {
            this.removeAttribute('aria-busy');
            this.#root.removeAttribute('role');
            this.#srOnly.textContent = '';
        }
    }
}

;// ./js/fzui.js

























function initialize() {
    customElements.define('fz-callout', CalloutComponent)
    customElements.define('fz-notification', NotificationComponent)
    customElements.define('fz-dialog', DialogComponent)
    customElements.define('fz-drawer', DrawerComponent)
    customElements.define('fz-badge', BadgeComponent)
    customElements.define('fz-pagination', PaginationComponent)
    customElements.define('fz-switch', SwitchComponent)
    customElements.define('fz-spinner', SpinnerComponent)
    customElements.define('fz-progress', ProgressComponent)
    customElements.define('fz-skeleton', SkeletonComponent)
    customElements.define('fz-tooltip', TooltipComponent)
    customElements.define('fz-popover', PopoverComponent)
    customElements.define('fz-combobox', ComboboxComponent)
    customElements.define('fz-file-upload', FileUploadComponent)
    customElements.define('fz-card', CardComponent)
    customElements.define('fz-dropdown', DropdownComponent)
    customElements.define('fz-menu', MenuComponent)
    customElements.define('fz-menu-item', MenuItemComponent)
    customElements.define('fz-menu-separator', MenuSeparatorComponent)
    customElements.define('fz-app-frame', AppFrameComponent)
    customElements.define('fz-avatar', AvatarComponent)
    customElements.define('fz-sidebar', SidebarComponent)
    customElements.define('fz-sidebar-item', SidebarItemComponent)
    customElements.define('fz-breadcrumb', BreadcrumbComponent)
    customElements.define('fz-breadcrumb-item', BreadcrumbItemComponent)
    customElements.define('fz-tabs', TabsComponent)
    customElements.define('fz-tab', TabComponent)
    customElements.define('fz-tab-panel', TabPanelComponent)
}

})();

/******/ 	return __webpack_exports__;
/******/ })()
;
});