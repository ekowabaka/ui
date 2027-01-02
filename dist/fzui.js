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
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:inline-block;vertical-align:middle;box-sizing:border-box}:host([hidden]){display:none}:is(.avatar,.fz-avatar){box-sizing:border-box;--fz-avatar-pad: 0.4375rem 0.9375rem;--fz-avatar-size: 64px;--fz-avatar-cols: 64px auto;--fz-avatar-rows: 38px 26px;--fz-avatar-align: stretch;--fz-avatar-justify: start;--fz-avatar-text-align: start;--fz-avatar-row-gap: 0;--fz-avatar-max-w: none;--fz-avatar-img-row: 1 / 3;--fz-avatar-img-justify: auto;--fz-avatar-img-mb: 0;--fz-avatar-img-slotted-margin: 0;--fz-avatar-name-display: block;--fz-avatar-name-row: 1;--fz-avatar-name-col: 2;--fz-avatar-name-align: end;--fz-avatar-name-justify: auto;--fz-avatar-name-height: auto;--fz-avatar-name-font-size: 1.2em;--fz-avatar-name-lh: normal;--fz-avatar-name-margin: 10px 0 0 10px;--fz-avatar-name-slotted-display: block;--fz-avatar-name-valign: bottom;--fz-avatar-sub-display: block;--fz-avatar-sub-row: 2;--fz-avatar-sub-col: 2;--fz-avatar-sub-align: start;--fz-avatar-sub-justify: auto;--fz-avatar-sub-font-size: 0.9em;--fz-avatar-sub-margin: 0 0 0 10px;--fz-avatar-sub-lh: 24px;block-size:auto;padding:var(--fz-avatar-pad);display:inline-grid;grid-template-columns:var(--fz-avatar-cols);grid-template-rows:var(--fz-avatar-rows);align-items:var(--fz-avatar-align);justify-items:var(--fz-avatar-justify);text-align:var(--fz-avatar-text-align);row-gap:var(--fz-avatar-row-gap);inline-size:max-content;max-inline-size:var(--fz-avatar-max-w)}:is(.avatar,.fz-avatar) .avatar__image{display:block;inline-size:var(--fz-avatar-size);block-size:var(--fz-avatar-size);border-radius:50%;grid-row:var(--fz-avatar-img-row);grid-column:1;justify-self:var(--fz-avatar-img-justify);margin-block-end:var(--fz-avatar-img-mb);overflow:hidden}:is(.avatar,.fz-avatar) .avatar__image ::slotted(*){display:block;inline-size:var(--fz-avatar-size);block-size:var(--fz-avatar-size);object-fit:cover;border-radius:50%;margin:var(--fz-avatar-img-slotted-margin)}:is(.avatar,.fz-avatar) .avatar__name{display:var(--fz-avatar-name-display);align-items:center;grid-row:var(--fz-avatar-name-row);grid-column:var(--fz-avatar-name-col);align-self:var(--fz-avatar-name-align);justify-self:var(--fz-avatar-name-justify);block-size:var(--fz-avatar-name-height);font-size:var(--fz-avatar-name-font-size);font-weight:700;line-height:var(--fz-avatar-name-lh);text-align:var(--fz-avatar-text-align);color:var(--fz-text, #242424)}:is(.avatar,.fz-avatar) .avatar__name ::slotted(*){margin:var(--fz-avatar-name-margin);display:var(--fz-avatar-name-slotted-display);align-items:center;vertical-align:var(--fz-avatar-name-valign);text-align:var(--fz-avatar-text-align);line-height:normal}:is(.avatar,.fz-avatar) .avatar__subname{display:var(--fz-avatar-sub-display);grid-row:var(--fz-avatar-sub-row);grid-column:var(--fz-avatar-sub-col);align-self:var(--fz-avatar-sub-align);justify-self:var(--fz-avatar-sub-justify);font-size:var(--fz-avatar-sub-font-size);color:var(--fz-text-muted, #595959);text-align:var(--fz-avatar-text-align)}:is(.avatar,.fz-avatar) .avatar__subname ::slotted(*){display:var(--fz-avatar-sub-display);margin:var(--fz-avatar-sub-margin);line-height:var(--fz-avatar-sub-lh);text-align:var(--fz-avatar-text-align)}:is(.avatar,.fz-avatar):is(.avatar--mini,.fz-avatar--mini,.mini,[mini],[size=mini]){--fz-avatar-pad: 0.1875rem 0.375rem;--fz-avatar-size: 24px;--fz-avatar-cols: 24px auto;--fz-avatar-rows: 24px;--fz-avatar-align: center;--fz-avatar-justify: start;--fz-avatar-text-align: start;--fz-avatar-row-gap: 0;--fz-avatar-max-w: none;--fz-avatar-img-row: 1;--fz-avatar-img-justify: auto;--fz-avatar-img-mb: 0;--fz-avatar-img-slotted-margin: 0;--fz-avatar-name-display: flex;--fz-avatar-name-row: 1;--fz-avatar-name-col: 2;--fz-avatar-name-align: center;--fz-avatar-name-justify: auto;--fz-avatar-name-height: 100%;--fz-avatar-name-font-size: 0.85em;--fz-avatar-name-lh: 1;--fz-avatar-name-margin: 0 0 0 8px;--fz-avatar-name-slotted-display: inline-flex;--fz-avatar-name-valign: middle;--fz-avatar-sub-display: none}:is(.avatar,.fz-avatar):is(.avatar--small,.fz-avatar--small,.small,[small],[size=small]){--fz-avatar-pad: 0.3125rem 0.75rem;--fz-avatar-size: 40px;--fz-avatar-cols: 40px auto;--fz-avatar-rows: 40px;--fz-avatar-align: center;--fz-avatar-justify: start;--fz-avatar-text-align: start;--fz-avatar-row-gap: 0;--fz-avatar-max-w: none;--fz-avatar-img-row: 1;--fz-avatar-img-justify: auto;--fz-avatar-img-mb: 0;--fz-avatar-img-slotted-margin: 0;--fz-avatar-name-display: flex;--fz-avatar-name-row: 1;--fz-avatar-name-col: 2;--fz-avatar-name-align: center;--fz-avatar-name-justify: auto;--fz-avatar-name-height: 100%;--fz-avatar-name-font-size: 1em;--fz-avatar-name-lh: 1;--fz-avatar-name-margin: 0 0 0 10px;--fz-avatar-name-slotted-display: inline-flex;--fz-avatar-name-valign: middle;--fz-avatar-sub-display: none}:is(.avatar,.fz-avatar):is(.avatar--default,.fz-avatar--default,.default,[default],[size=default],.avatar--normal,.fz-avatar--normal,.normal,[normal],[size=normal]){--fz-avatar-pad: 0.4375rem 0.9375rem;--fz-avatar-size: 64px;--fz-avatar-cols: 64px auto;--fz-avatar-rows: 38px 26px;--fz-avatar-align: stretch;--fz-avatar-justify: start;--fz-avatar-text-align: start;--fz-avatar-row-gap: 0;--fz-avatar-max-w: none;--fz-avatar-img-row: 1 / 3;--fz-avatar-img-justify: auto;--fz-avatar-img-mb: 0;--fz-avatar-img-slotted-margin: 0;--fz-avatar-name-display: block;--fz-avatar-name-row: 1;--fz-avatar-name-col: 2;--fz-avatar-name-align: end;--fz-avatar-name-justify: auto;--fz-avatar-name-height: auto;--fz-avatar-name-font-size: 1.2em;--fz-avatar-name-lh: normal;--fz-avatar-name-margin: 10px 0 0 10px;--fz-avatar-name-slotted-display: block;--fz-avatar-name-valign: bottom;--fz-avatar-sub-display: block;--fz-avatar-sub-row: 2;--fz-avatar-sub-col: 2;--fz-avatar-sub-align: start;--fz-avatar-sub-justify: auto;--fz-avatar-sub-font-size: 0.9em;--fz-avatar-sub-margin: 0 0 0 10px;--fz-avatar-sub-lh: 24px}:is(.avatar,.fz-avatar):is(.avatar--large,.fz-avatar--large,.large,[large],[size=large]){--fz-avatar-pad: 0.625rem 1.125rem;--fz-avatar-size: 96px;--fz-avatar-cols: minmax(96px, auto);--fz-avatar-rows: auto auto auto;--fz-avatar-align: center;--fz-avatar-justify: center;--fz-avatar-text-align: center;--fz-avatar-row-gap: 4px;--fz-avatar-max-w: 100%;--fz-avatar-img-row: 1;--fz-avatar-img-justify: center;--fz-avatar-img-mb: 6px;--fz-avatar-img-slotted-margin: 0 auto;--fz-avatar-name-display: block;--fz-avatar-name-row: 2;--fz-avatar-name-col: 1;--fz-avatar-name-align: center;--fz-avatar-name-justify: center;--fz-avatar-name-height: auto;--fz-avatar-name-font-size: 1.3em;--fz-avatar-name-lh: normal;--fz-avatar-name-margin: 0;--fz-avatar-name-slotted-display: block;--fz-avatar-name-valign: baseline;--fz-avatar-sub-display: block;--fz-avatar-sub-row: 3;--fz-avatar-sub-col: 1;--fz-avatar-sub-align: center;--fz-avatar-sub-justify: center;--fz-avatar-sub-font-size: 0.95em;--fz-avatar-sub-margin: 0;--fz-avatar-sub-lh: 1.4}:is(.avatar,.fz-avatar):is(.avatar--mega,.fz-avatar--mega,.mega,[mega],[size=mega]){--fz-avatar-pad: 0.75rem 1.5rem;--fz-avatar-size: 128px;--fz-avatar-cols: minmax(128px, auto);--fz-avatar-rows: auto auto auto;--fz-avatar-align: center;--fz-avatar-justify: center;--fz-avatar-text-align: center;--fz-avatar-row-gap: 6px;--fz-avatar-max-w: 100%;--fz-avatar-img-row: 1;--fz-avatar-img-justify: center;--fz-avatar-img-mb: 8px;--fz-avatar-img-slotted-margin: 0 auto;--fz-avatar-name-display: block;--fz-avatar-name-row: 2;--fz-avatar-name-col: 1;--fz-avatar-name-align: center;--fz-avatar-name-justify: center;--fz-avatar-name-height: auto;--fz-avatar-name-font-size: 1.6em;--fz-avatar-name-lh: normal;--fz-avatar-name-margin: 0;--fz-avatar-name-slotted-display: block;--fz-avatar-name-valign: baseline;--fz-avatar-sub-display: block;--fz-avatar-sub-row: 3;--fz-avatar-sub-col: 1;--fz-avatar-sub-align: center;--fz-avatar-sub-justify: center;--fz-avatar-sub-font-size: 1.1em;--fz-avatar-sub-margin: 0;--fz-avatar-sub-lh: 1.4}:host(:is(.avatar--mini,.fz-avatar--mini,.mini,[mini],[size=mini])) .avatar{--fz-avatar-pad: 0.1875rem 0.375rem;--fz-avatar-size: 24px;--fz-avatar-cols: 24px auto;--fz-avatar-rows: 24px;--fz-avatar-align: center;--fz-avatar-justify: start;--fz-avatar-text-align: start;--fz-avatar-row-gap: 0;--fz-avatar-max-w: none;--fz-avatar-img-row: 1;--fz-avatar-img-justify: auto;--fz-avatar-img-mb: 0;--fz-avatar-img-slotted-margin: 0;--fz-avatar-name-display: flex;--fz-avatar-name-row: 1;--fz-avatar-name-col: 2;--fz-avatar-name-align: center;--fz-avatar-name-justify: auto;--fz-avatar-name-height: 100%;--fz-avatar-name-font-size: 0.85em;--fz-avatar-name-lh: 1;--fz-avatar-name-margin: 0 0 0 8px;--fz-avatar-name-slotted-display: inline-flex;--fz-avatar-name-valign: middle;--fz-avatar-sub-display: none}:host(:is(.avatar--small,.fz-avatar--small,.small,[small],[size=small])) .avatar{--fz-avatar-pad: 0.3125rem 0.75rem;--fz-avatar-size: 40px;--fz-avatar-cols: 40px auto;--fz-avatar-rows: 40px;--fz-avatar-align: center;--fz-avatar-justify: start;--fz-avatar-text-align: start;--fz-avatar-row-gap: 0;--fz-avatar-max-w: none;--fz-avatar-img-row: 1;--fz-avatar-img-justify: auto;--fz-avatar-img-mb: 0;--fz-avatar-img-slotted-margin: 0;--fz-avatar-name-display: flex;--fz-avatar-name-row: 1;--fz-avatar-name-col: 2;--fz-avatar-name-align: center;--fz-avatar-name-justify: auto;--fz-avatar-name-height: 100%;--fz-avatar-name-font-size: 1em;--fz-avatar-name-lh: 1;--fz-avatar-name-margin: 0 0 0 10px;--fz-avatar-name-slotted-display: inline-flex;--fz-avatar-name-valign: middle;--fz-avatar-sub-display: none}:host(:is(.avatar--default,.fz-avatar--default,.default,[default],[size=default],.avatar--normal,.fz-avatar--normal,.normal,[normal],[size=normal])) .avatar{--fz-avatar-pad: 0.4375rem 0.9375rem;--fz-avatar-size: 64px;--fz-avatar-cols: 64px auto;--fz-avatar-rows: 38px 26px;--fz-avatar-align: stretch;--fz-avatar-justify: start;--fz-avatar-text-align: start;--fz-avatar-row-gap: 0;--fz-avatar-max-w: none;--fz-avatar-img-row: 1 / 3;--fz-avatar-img-justify: auto;--fz-avatar-img-mb: 0;--fz-avatar-img-slotted-margin: 0;--fz-avatar-name-display: block;--fz-avatar-name-row: 1;--fz-avatar-name-col: 2;--fz-avatar-name-align: end;--fz-avatar-name-justify: auto;--fz-avatar-name-height: auto;--fz-avatar-name-font-size: 1.2em;--fz-avatar-name-lh: normal;--fz-avatar-name-margin: 10px 0 0 10px;--fz-avatar-name-slotted-display: block;--fz-avatar-name-valign: bottom;--fz-avatar-sub-display: block;--fz-avatar-sub-row: 2;--fz-avatar-sub-col: 2;--fz-avatar-sub-align: start;--fz-avatar-sub-justify: auto;--fz-avatar-sub-font-size: 0.9em;--fz-avatar-sub-margin: 0 0 0 10px;--fz-avatar-sub-lh: 24px}:host(:is(.avatar--large,.fz-avatar--large,.large,[large],[size=large])) .avatar{--fz-avatar-pad: 0.625rem 1.125rem;--fz-avatar-size: 96px;--fz-avatar-cols: minmax(96px, auto);--fz-avatar-rows: auto auto auto;--fz-avatar-align: center;--fz-avatar-justify: center;--fz-avatar-text-align: center;--fz-avatar-row-gap: 4px;--fz-avatar-max-w: 100%;--fz-avatar-img-row: 1;--fz-avatar-img-justify: center;--fz-avatar-img-mb: 6px;--fz-avatar-img-slotted-margin: 0 auto;--fz-avatar-name-display: block;--fz-avatar-name-row: 2;--fz-avatar-name-col: 1;--fz-avatar-name-align: center;--fz-avatar-name-justify: center;--fz-avatar-name-height: auto;--fz-avatar-name-font-size: 1.3em;--fz-avatar-name-lh: normal;--fz-avatar-name-margin: 0;--fz-avatar-name-slotted-display: block;--fz-avatar-name-valign: baseline;--fz-avatar-sub-display: block;--fz-avatar-sub-row: 3;--fz-avatar-sub-col: 1;--fz-avatar-sub-align: center;--fz-avatar-sub-justify: center;--fz-avatar-sub-font-size: 0.95em;--fz-avatar-sub-margin: 0;--fz-avatar-sub-lh: 1.4}:host(:is(.avatar--mega,.fz-avatar--mega,.mega,[mega],[size=mega])) .avatar{--fz-avatar-pad: 0.75rem 1.5rem;--fz-avatar-size: 128px;--fz-avatar-cols: minmax(128px, auto);--fz-avatar-rows: auto auto auto;--fz-avatar-align: center;--fz-avatar-justify: center;--fz-avatar-text-align: center;--fz-avatar-row-gap: 6px;--fz-avatar-max-w: 100%;--fz-avatar-img-row: 1;--fz-avatar-img-justify: center;--fz-avatar-img-mb: 8px;--fz-avatar-img-slotted-margin: 0 auto;--fz-avatar-name-display: block;--fz-avatar-name-row: 2;--fz-avatar-name-col: 1;--fz-avatar-name-align: center;--fz-avatar-name-justify: center;--fz-avatar-name-height: auto;--fz-avatar-name-font-size: 1.6em;--fz-avatar-name-lh: normal;--fz-avatar-name-margin: 0;--fz-avatar-name-slotted-display: block;--fz-avatar-name-valign: baseline;--fz-avatar-sub-display: block;--fz-avatar-sub-row: 3;--fz-avatar-sub-col: 1;--fz-avatar-sub-align: center;--fz-avatar-sub-justify: center;--fz-avatar-sub-font-size: 1.1em;--fz-avatar-sub-margin: 0;--fz-avatar-sub-lh: 1.4}`, ""]);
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
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:inline-flex;vertical-align:middle;box-sizing:border-box;font-family:inherit;line-height:1}:host([hidden]),:host([data-hidden]){display:none}*,*::before,*::after{box-sizing:border-box}@keyframes fz-badge-pulse{0%{box-shadow:0 0 0 0 var(--fz-badge-pulse-color, color-mix(in oklab, var(--fz-badge-bg, #21add3) 55%, transparent))}70%{box-shadow:0 0 0 6px rgba(0,0,0,0)}100%{box-shadow:0 0 0 0 rgba(0,0,0,0)}}.badge{display:inline-flex;align-items:center;justify-content:center;gap:.35em;min-inline-size:var(--fz-badge-min-width, auto);padding:var(--fz-badge-padding, 0.25em 0.65em);font-size:var(--fz-badge-font-size, 0.75rem);font-weight:var(--fz-badge-font-weight, 600);line-height:var(--fz-badge-line-height, 1.25);letter-spacing:.01em;white-space:nowrap;font-variant-numeric:tabular-nums;background-color:var(--fz-badge-bg, #21add3);color:var(--fz-badge-color, #ffffff);border:var(--fz-badge-border-width, 1px) solid var(--fz-badge-border-color, transparent);border-radius:var(--fz-badge-border-radius, 999px);box-shadow:var(--fz-badge-box-shadow, none);transition:background-color .15s ease,color .15s ease,border-color .15s ease,opacity .15s ease,transform .15s ease}.badge--numeric{min-inline-size:1.75em;padding-inline:.45em}.badge__dot{display:none;inline-size:var(--fz-badge-dot-size, 0.55em);block-size:var(--fz-badge-dot-size, 0.55em);border-radius:50%;background-color:var(--fz-badge-dot-color, currentColor);flex-shrink:0;position:relative}.badge--has-dot .badge__dot{display:inline-block}.badge--dot-only{inline-size:var(--fz-badge-standalone-dot-size, 10px);block-size:var(--fz-badge-standalone-dot-size, 10px);min-inline-size:0;padding:0;border-radius:50%;background-color:var(--fz-badge-dot-bg, var(--fz-badge-bg, #21add3));border:var(--fz-badge-dot-border, none)}.badge--dot-only .badge__dot,.badge--dot-only .badge__icon,.badge--dot-only .badge__label,.badge--dot-only .badge__close{display:none}.badge__icon{display:inline-flex;align-items:center;justify-content:center;line-height:1;flex-shrink:0}.badge__icon--empty{display:none}.badge__label{display:inline-flex;align-items:center;line-height:inherit}.badge__value{display:none;line-height:inherit}.badge__value--visible{display:inline}.badge__close{display:none;align-items:center;justify-content:center;flex-shrink:0;padding:.1em;margin-inline-end:-0.2em;border:none;background:rgba(0,0,0,0);color:currentColor;opacity:.72;border-radius:999px;cursor:pointer;line-height:1;transition:opacity .15s ease,background-color .15s ease}.badge__close:hover{opacity:1;background-color:rgba(0,0,0,.12)}.badge__close:focus-visible{opacity:1;outline:2px solid currentColor;outline-offset:1px}.badge__close svg{display:block;inline-size:1em;block-size:1em}::slotted([slot=icon]){display:inline-flex;align-items:center;font-size:1.15em;line-height:1}:host(:is([interactive],[clickable],.interactive,.clickable)) .badge{cursor:pointer;user-select:none}:host(:is([interactive],[clickable],.interactive,.clickable)) .badge:hover{filter:brightness(0.95)}:host(:is([closable],[removable],[dismissible])) .badge__close{display:inline-flex}:host(:is([pulse],.pulse,.fz-badge--pulse)) .badge--dot-only,:host(:is([pulse],.pulse,.fz-badge--pulse)) .badge--has-dot .badge__dot{animation:fz-badge-pulse 1.8s ease-out infinite}@media(prefers-reduced-motion: reduce){.badge,.badge__close,.badge--dot-only,.badge--has-dot .badge__dot{animation:none;transition:none}}@media(forced-colors: active){.badge{border:1px solid CanvasText}}`, ""]);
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
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:inline-flex;align-items:center;box-sizing:border-box;min-inline-size:0}:host([hidden]){display:none}@supports(z-index: sibling-index()){:host{position:relative;z-index:calc(sibling-count() - sibling-index())}:host(:focus-within){z-index:calc(sibling-count() + 1)}}*,*::before,*::after{box-sizing:border-box}.breadcrumb-item{display:inline-flex;align-items:center;min-width:0;color:inherit}.breadcrumb-item::before{content:none}:host(:not(:first-child)) .breadcrumb-item::before{content:var(--fz-breadcrumb-separator, "/") / "";display:inline-flex;align-items:center;align-self:center;font-size:var(--fz-breadcrumb-separator-size, 1.6em);font-weight:var(--fz-breadcrumb-separator-weight, 200);color:var(--fz-breadcrumb-separator-color, rgb(60.8235294118%, 85.5294117647%, 92.2352941176%));margin-inline:var(--fz-breadcrumb-separator-margin, 0.2rem);user-select:none;flex-shrink:0;line-height:1;transform:translateY(-0.04em)}.breadcrumb-item__link,::slotted(a){display:inline-flex;align-items:center;gap:.3em;color:var(--fz-breadcrumb-link-color, rgb(39.0588235294%, 77.4901960784%, 87.9215686275%));text-decoration:var(--fz-breadcrumb-link-decoration, none);text-underline-offset:.2em;border-radius:var(--fz-breadcrumb-item-radius, 5px);padding:var(--fz-breadcrumb-item-padding, 0.15em 0.35em);transition:color .15s ease,background-color .15s ease;white-space:nowrap;cursor:pointer}.breadcrumb-item__link:hover,::slotted(a):hover{color:var(--fz-breadcrumb-link-hover-color, rgb(6.1788813886%, 32.3923175828%, 39.5073931212%));text-decoration:underline;background-color:var(--fz-breadcrumb-link-hover-bg, rgb(84.3294117647%, 94.2117647059%, 96.8941176471%))}.breadcrumb-item__link:focus-visible,::slotted(a):focus-visible{position:relative;z-index:1;outline:2px solid var(--fz-breadcrumb-focus-color, #21add3);outline-offset:var(--fz-breadcrumb-focus-offset, 2px);text-decoration:underline}:host(:is([current],[data-auto-current])) .breadcrumb-item__link,:host(:is([current],[data-auto-current])) ::slotted(a){color:var(--fz-breadcrumb-current-color, rgb(6.1788813886%, 32.3923175828%, 39.5073931212%));font-weight:var(--fz-breadcrumb-current-weight, 600);text-decoration:none;cursor:default}:host(:is([current],[data-auto-current])) .breadcrumb-item__link:hover,:host(:is([current],[data-auto-current])) ::slotted(a):hover{color:var(--fz-breadcrumb-current-color, rgb(6.1788813886%, 32.3923175828%, 39.5073931212%));background-color:rgba(0,0,0,0);text-decoration:none}slot[name=icon]{display:inline-flex;align-items:center;justify-content:center;line-height:1}::slotted([slot=icon]){display:inline-flex;align-items:center;justify-content:center;font-size:1.15em;line-height:1}:host([data-variant=bar]) .breadcrumb-item{height:100%}:host([data-variant=bar]) .breadcrumb-item__link,:host([data-variant=bar]) ::slotted(a){padding:var(--fz-breadcrumb-bar-item-padding, 0.45em 0.85em);border-radius:0}:host([data-variant=bar]) .breadcrumb-item__link:hover,:host([data-variant=bar]) ::slotted(a):hover{background-color:var(--fz-breadcrumb-bar-hover-bg, rgba(0, 0, 0, 0.04))}:host([data-variant=bar]) .breadcrumb-item__link:focus-visible,:host([data-variant=bar]) ::slotted(a):focus-visible{outline-offset:-2px}:host([data-variant=bar]:not(:first-child)) .breadcrumb-item::before{margin-inline:0;padding-inline-start:.45rem}:host([data-variant=bar]:first-child) .breadcrumb-item__link,:host([data-variant=bar]:first-child) ::slotted(a){border-start-start-radius:var(--fz-breadcrumb-border-radius, 3px);border-end-start-radius:var(--fz-breadcrumb-border-radius, 3px)}:host([data-variant=bar]:last-child) .breadcrumb-item__link,:host([data-variant=bar]:last-child) ::slotted(a){border-start-end-radius:var(--fz-breadcrumb-border-radius, 3px);border-end-end-radius:var(--fz-breadcrumb-border-radius, 3px)}:host([data-variant=bar]:is([current],[data-auto-current])){background-color:var(--fz-breadcrumb-bar-current-bg, rgb(84.3294117647%, 94.2117647059%, 96.8941176471%))}:host([data-variant=bar]:is([current],[data-auto-current])) .breadcrumb-item__link,:host([data-variant=bar]:is([current],[data-auto-current])) ::slotted(a){background-color:var(--fz-breadcrumb-bar-current-bg, rgb(84.3294117647%, 94.2117647059%, 96.8941176471%))}:host([data-variant=bar]:is([current],[data-auto-current])) .breadcrumb-item__link:hover,:host([data-variant=bar]:is([current],[data-auto-current])) ::slotted(a):hover{background-color:var(--fz-breadcrumb-bar-current-bg, rgb(84.3294117647%, 94.2117647059%, 96.8941176471%))}@container (max-width: 420px){:host([data-variant=bar]){display:flex;width:100%}:host([data-variant=bar]) .breadcrumb-item{width:100%}:host([data-variant=bar]) .breadcrumb-item__link,:host([data-variant=bar]) ::slotted(a){flex:1 1 auto;padding:.35em .75em;border-radius:0}:host([data-variant=bar]:not(:first-child)){border-block-start:1px solid var(--fz-breadcrumb-bar-border, #dbdbdb)}:host([data-variant=bar]:not(:first-child)) .breadcrumb-item::before{display:inline-block;transform:rotate(90deg)}}:host([data-variant=pills]) .breadcrumb-item__link,:host([data-variant=pills]) ::slotted(a){padding:.25em .75em;border-radius:999px;background-color:rgba(0,0,0,0)}:host([data-variant=pills]) .breadcrumb-item__link:hover,:host([data-variant=pills]) ::slotted(a):hover{background-color:var(--fz-breadcrumb-pill-hover-bg, rgb(93.0352941176%, 97.4274509804%, 98.6196078431%));text-decoration:none}:host([data-variant=pills]:is([current],[data-auto-current])) .breadcrumb-item__link,:host([data-variant=pills]:is([current],[data-auto-current])) ::slotted(a){background-color:var(--fz-breadcrumb-pill-current-bg, rgb(84.3294117647%, 94.2117647059%, 96.8941176471%));color:var(--fz-breadcrumb-pill-current-color, rgb(6.1788813886%, 32.3923175828%, 39.5073931212%))}:host([data-variant=pills]:is([current],[data-auto-current])) .breadcrumb-item__link:hover,:host([data-variant=pills]:is([current],[data-auto-current])) ::slotted(a):hover{background-color:var(--fz-breadcrumb-pill-current-bg, rgb(84.3294117647%, 94.2117647059%, 96.8941176471%));color:var(--fz-breadcrumb-pill-current-color, rgb(6.1788813886%, 32.3923175828%, 39.5073931212%))}@media(prefers-reduced-motion: reduce){.breadcrumb-item__link,::slotted(a){transition:none}}@media(forced-colors: active){:host(:is([current],[data-auto-current])) .breadcrumb-item__link,:host(:is([current],[data-auto-current])) ::slotted(a){text-decoration:underline}:host([data-variant=pills]) .breadcrumb-item__link,:host([data-variant=pills]) ::slotted(a){border:1px solid LinkText}:host([data-variant=pills]:is([current],[data-auto-current])) .breadcrumb-item__link,:host([data-variant=pills]:is([current],[data-auto-current])) ::slotted(a){border:1px solid CanvasText}}`, ""]);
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
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:block;box-sizing:border-box;font-family:inherit;margin:var(--fz-breadcrumb-margin, 0 0 0.75rem 0);padding:var(--fz-breadcrumb-padding, 0.6rem 0)}:host([hidden]){display:none}*,*::before,*::after{box-sizing:border-box}.breadcrumb{display:block;inline-size:100%;font-size:var(--fz-breadcrumb-font-size, 1.125em);line-height:var(--fz-breadcrumb-line-height, 1.3);color:var(--fz-breadcrumb-text-color, var(--fz-text, #494949))}.breadcrumb__list{display:flex;flex-wrap:wrap;align-items:center;gap:var(--fz-breadcrumb-gap, 0.1rem);list-style:none;margin:0;margin-inline-start:calc(-1*var(--fz-breadcrumb-item-padding-inline, 0.35em));padding:0}:host(:is([bar],[variant=bar],.bar,.fz-breadcrumb--bar)){container-type:inline-size}:host(:is([bar],[variant=bar],.bar,.fz-breadcrumb--bar)) .breadcrumb{display:inline-block;max-width:100%;background-color:var(--fz-breadcrumb-bar-bg, var(--fz-surface-subtle, #f8fafc));border:1px solid var(--fz-breadcrumb-bar-border, var(--fz-border-subtle, #dbdbdb));border-radius:var(--fz-breadcrumb-border-radius, 3px);box-shadow:var(--fz-breadcrumb-box-shadow, none);overflow:clip}:host(:is([bar],[variant=bar],.bar,.fz-breadcrumb--bar)) .breadcrumb__list{flex-wrap:nowrap;gap:0;margin-inline-start:0}@container (max-width: 420px){:host(:is([bar],[variant=bar],.bar,.fz-breadcrumb--bar)) .breadcrumb{display:block;border-radius:var(--fz-breadcrumb-bar-stacked-radius, 6px)}:host(:is([bar],[variant=bar],.bar,.fz-breadcrumb--bar)) .breadcrumb__list{flex-direction:column;align-items:stretch}}:host(:is([pills],[variant=pills],.pills,.fz-breadcrumb--pills)) .breadcrumb__list{gap:var(--fz-breadcrumb-gap, 0.35rem);margin-inline-start:0}@media(forced-colors: active){:host(:is([bar],[variant=bar],.bar,.fz-breadcrumb--bar)) .breadcrumb{border:1px solid CanvasText}}`, ""]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___;


/***/ },

/***/ 801
(module, __unused_webpack_exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___ = __webpack_require__(1601);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(6314);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_NO_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:inline-flex;vertical-align:middle;box-sizing:border-box;max-width:100%}:host([hidden]){display:none}*,*::before,*::after{box-sizing:border-box}.button-group{display:inline-flex;flex-direction:row;align-items:stretch;width:100%}:host(:is([vertical],[orientation=vertical],.vertical,.button-group--vertical)) .button-group,.button-group[data-orientation=vertical]{flex-direction:column}:host(:is([full],[full-width],[block],.full,.button-group--full)){display:flex;width:100%}::slotted(:is(button,.button)){border-radius:0}::slotted(:is(.dropdown,fz-dropdown)){display:inline-flex;align-items:stretch;position:relative}:host(:is([vertical],[orientation=vertical],.vertical,.button-group--vertical)) ::slotted(:is(.dropdown,fz-dropdown)){width:100%}:host(:not([vertical]):not([orientation=vertical]):not(.vertical):not(.button-group--vertical)) ::slotted(:is(button,.button):first-child){border-start-start-radius:var(--fz-btn-group-radius, 3px);border-end-start-radius:var(--fz-btn-group-radius, 3px)}:host(:not([vertical]):not([orientation=vertical]):not(.vertical):not(.button-group--vertical)) ::slotted(:is(button,.button):last-child){border-start-end-radius:var(--fz-btn-group-radius, 3px);border-end-end-radius:var(--fz-btn-group-radius, 3px)}:host(:is([vertical],[orientation=vertical],.vertical,.button-group--vertical)) ::slotted(:is(button,.button):first-child){border-start-start-radius:var(--fz-btn-group-radius, 3px);border-start-end-radius:var(--fz-btn-group-radius, 3px)}:host(:is([vertical],[orientation=vertical],.vertical,.button-group--vertical)) ::slotted(:is(button,.button):last-child){border-end-start-radius:var(--fz-btn-group-radius, 3px);border-end-end-radius:var(--fz-btn-group-radius, 3px)}::slotted(:is(button,.button):only-child){border-radius:var(--fz-btn-group-radius, 3px)}`, ""]);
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
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:block;box-sizing:border-box;position:relative}:host([hidden]){display:none}*,*::before,*::after{box-sizing:border-box}.callout{display:flex;align-items:center;gap:.75em;padding:var(--callout-padding, 0.9em 1.2em);background-color:var(--callout-bg-color, var(--fz-surface-elevated, #ffffff));border:var(--callout-border-width, 1px) var(--callout-border-style, solid) var(--callout-border-color, var(--fz-border-subtle, #dbdbdb));border-radius:var(--callout-border-radius, 3px);box-shadow:var(--callout-box-shadow, 1.2px 1.2px 4px rgba(0, 0, 0, 0.15));color:var(--callout-body-color, var(--fz-text, #242424));box-sizing:border-box;position:relative;font-family:inherit;line-height:var(--callout-line-height, 1.5);font-size:var(--callout-font-size, 0.95rem);transition:background-color .15s ease,border-color .15s ease,color .15s ease}.callout__icon{flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;align-self:center;color:var(--callout-icon-color, var(--callout-accent-color, var(--fz-accent, #198fb0)));line-height:1}.callout__icon svg{display:block;inline-size:20px;block-size:20px}.callout__content{flex:1 1 auto;min-inline-size:0}.callout__title{display:block}.callout__title--empty{display:none}.callout__body{display:block}.callout__actions{display:flex;align-items:center;justify-content:center;align-self:center;gap:.5em;flex-shrink:0;margin-inline-start:auto}.callout__close{display:none;align-items:center;justify-content:center;align-self:center;min-inline-size:24px;min-block-size:24px;background:rgba(0,0,0,0);border:none;padding:.25em;cursor:pointer;color:var(--callout-body-color, var(--fz-text, #242424));opacity:.7;border-radius:3px;line-height:1;transition:opacity .15s ease,background-color .15s ease}.callout__close:hover{opacity:1;background-color:var(--fz-surface-hover, rgba(0, 0, 0, 0.08))}.callout__close:focus-visible{opacity:1;outline:2px solid var(--fz-focus-ring, #0d6e8a);outline-offset:2px}.callout__close svg{display:block}:host([closable]) .callout__close,:host([dismissible]) .callout__close{display:inline-flex}:host([no-icon]) .callout__icon{display:none}slot[name=title],slot:not([name]){display:block}::slotted([slot=title]){display:block;color:var(--callout-title-color, var(--fz-text, #242424));font-size:var(--callout-title-font-size, 1em);font-weight:var(--callout-title-font-weight, 700);line-height:1.3;margin-block-end:var(--callout-title-margin-bottom, 0.25em)}::slotted(:not([slot=title]):not([slot=icon]):not([slot=action])){color:var(--callout-body-color, var(--fz-text, #242424));font-size:var(--callout-body-font-size, 0.95em);line-height:1.5}::slotted([slot=icon]){display:inline-flex;align-items:center;justify-content:center;align-self:center;color:var(--callout-icon-color, var(--callout-accent-color, var(--fz-accent, #198fb0)))}@media(prefers-reduced-motion: reduce){.callout,.callout__close{transition:none}}@media(forced-colors: active){.callout{border:1px solid CanvasText}}`, ""]);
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
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:block;container-type:inline-size}:host([hidden]){display:none}.card{display:flex;flex-direction:var(--card-flex-direction, column);border:var(--card-border, 1px solid var(--fz-border-subtle, #dbdbdb));border-color:var(--card-border-color, var(--fz-border-subtle, #dbdbdb));box-shadow:var(--card-box-shadow, 2px 2px 4px rgba(0, 0, 0, 0.1));border-radius:var(--card-border-radius, 4px);background-color:var(--card-background-color, var(--fz-surface-elevated, #ffffff));color:var(--card-body-color, var(--fz-text, #242424));line-height:1.5;font-family:inherit;overflow:clip;block-size:100%;box-sizing:border-box}.card__image{display:block;inline-size:var(--card-image-width, 100%);block-size:var(--card-image-height, auto);order:var(--card-image-order, 0);padding:var(--card-image-calculated-padding, 0);box-sizing:border-box;flex-shrink:0}.card__image--empty{display:none}.card__header--empty,.card__footer--empty{display:none}.card__body{display:flex;flex-direction:column;flex:1 1 auto;padding:var(--card-body-calculated-padding, var(--card-padding, 1.25em));order:1;min-inline-size:0}.card__footer{margin-block-start:auto;padding-block-start:.75em}@container (inline-size >= 30rem){:host(:is([responsive],.fz-card--responsive)) .card:has(.card__image:not(.card__image--empty)){flex-direction:row}:host(:is([responsive],.fz-card--responsive)) .card:has(.card__image:not(.card__image--empty)) .card__image{inline-size:var(--card-image-width, 40%)}}slot[name=title],slot:not([name]){display:block}::slotted([slot=image]),::slotted(.fz-card__image){display:block;inline-size:100%;block-size:100%;object-fit:var(--card-image-object-fit, cover);border-radius:var(--card-image-border-radius, var(--card-border-radius, 4px));box-sizing:border-box}::slotted([slot=title]){display:block;color:var(--card-title-color, var(--fz-text, #1a1a1a));font-size:var(--card-title-font-size, 1em);font-weight:var(--card-title-font-weight, 700);line-height:1.2;letter-spacing:-0.01em;margin-block-end:var(--card-title-margin-bottom, 0.3em)}::slotted(:not([slot=title]):not([slot=image]):not([slot=footer])){color:var(--card-body-color, var(--fz-text, #242424));font-size:var(--card-body-font-size, 1em);font-weight:var(--card-body-font-weight, 400);line-height:1.5}@media(forced-colors: active){.card{border:1px solid CanvasText}}`, ""]);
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
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:block;inline-size:100%;box-sizing:border-box;font-family:inherit;position:relative}:host([hidden]){display:none}*,*::before,*::after{box-sizing:border-box}.combobox{position:relative;inline-size:100%}.combobox__control{display:flex;align-items:center;gap:.25rem;min-block-size:var(--fz-combobox-height, 2.125rem);padding:2px 5px;background-color:var(--fz-combobox-bg, var(--fz-surface, #ffffff));border:1px solid var(--fz-combobox-border-color, var(--fz-border, #767676));border-radius:var(--fz-combobox-border-radius, 3px);box-shadow:var(--fz-combobox-control-shadow, inset 1px 1px 3px rgba(143, 143, 143, 0.2));cursor:text;transition:border-color .15s ease}.combobox__control:focus-within{border-color:var(--fz-combobox-focus-border-color, var(--fz-focus-ring, #0d6e8a))}.combobox__control:has(.combobox__input:focus-visible){outline:2px solid var(--fz-form-focus-ring, color-mix(in oklab, var(--fz-combobox-focus-border-color, var(--fz-focus-ring, #0d6e8a)) 25%, transparent));outline-offset:1px}.combobox__control--disabled{background-color:var(--fz-surface-hover, #f3f4f6);cursor:not-allowed;opacity:.65}:host(:is([disabled],:state(disabled))) .combobox__control{background-color:var(--fz-surface-hover, #f3f4f6);cursor:not-allowed;opacity:.65}.combobox__values{display:flex;flex-wrap:wrap;align-items:center;gap:.25rem;flex:1 1 auto;min-inline-size:0}.combobox__chip{display:inline-flex;align-items:center;gap:.25rem;padding:.15em .45em;font-size:calc(var(--fz-combobox-font-size, 0.875rem)*.85);line-height:1.3;background-color:var(--fz-combobox-chip-bg, rgba(33, 173, 211, 0.14));color:var(--fz-combobox-chip-color, light-dark(#167a96, #7dd3fc));border-radius:3px;max-inline-size:100%}.combobox__chip-text{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.combobox__chip-remove{display:inline-flex;align-items:center;justify-content:center;border:none;background:rgba(0,0,0,0);color:inherit;opacity:.75;padding:0;cursor:pointer;line-height:1;border-radius:2px}.combobox__chip-remove:hover{opacity:1;background-color:var(--fz-surface-hover, rgba(0, 0, 0, 0.1))}.combobox__chip-remove:focus-visible{opacity:1;outline:2px solid var(--fz-form-focus-ring, color-mix(in oklab, var(--fz-combobox-focus-border-color, var(--fz-focus-ring, #0d6e8a)) 25%, transparent));outline-offset:1px}.combobox__input{flex:1 1 60px;min-inline-size:60px;inline-size:100%;border:none;outline:none;background:rgba(0,0,0,0);color:var(--fz-combobox-text-color, var(--fz-text, #242424));font-family:inherit;font-size:var(--fz-combobox-font-size, 0.875rem);line-height:1.4;padding:2px 3px}.combobox__input::placeholder{color:var(--fz-placeholder, #646464)}.combobox__input:disabled{cursor:not-allowed}.combobox__actions{display:inline-flex;align-items:center;gap:2px;flex-shrink:0}.combobox__clear,.combobox__caret{display:inline-flex;align-items:center;justify-content:center;inline-size:24px;block-size:24px;padding:0;border:none;background:rgba(0,0,0,0);color:var(--fz-text-muted, #595959);border-radius:3px;cursor:pointer;transition:color .15s ease,background-color .15s ease,transform .15s ease}.combobox__clear:hover:not(:disabled),.combobox__caret:hover:not(:disabled){color:var(--fz-text, #242424);background-color:var(--fz-surface-hover, rgba(0, 0, 0, 0.06))}.combobox__clear:focus-visible,.combobox__caret:focus-visible{outline:2px solid var(--fz-form-focus-ring, color-mix(in oklab, var(--fz-combobox-focus-border-color, var(--fz-focus-ring, #0d6e8a)) 25%, transparent));outline-offset:1px}.combobox__clear:disabled,.combobox__caret:disabled{cursor:not-allowed;opacity:.5}.combobox__clear{display:none}.combobox__clear--visible{display:inline-flex}.combobox--open .combobox__caret{transform:rotate(180deg)}.combobox__listbox{max-block-size:var(--fz-combobox-max-height, 240px);overflow-y:auto;overscroll-behavior:contain;margin:0;padding:4px 0;list-style:none;background-color:var(--fz-combobox-bg, var(--fz-surface-elevated, #ffffff));color:var(--fz-combobox-text-color, var(--fz-text, #242424));border:1px solid var(--fz-combobox-border-color, var(--fz-border-subtle, #dbdbdb));border-radius:var(--fz-combobox-border-radius, 3px);box-shadow:var(--fz-combobox-box-shadow, 3.6px 3.6px 12px rgba(0, 0, 0, 0.18));display:none}.combobox__listbox:not([popover]){position:absolute;inset-block-start:calc(100% + 4px);inset-inline:0;z-index:var(--fz-combobox-z-index, 1000)}.combobox--open .combobox__listbox:not([popover]){display:block}.combobox__listbox[popover]:popover-open{display:block;margin:0}@supports(position-area: block-end) and (anchor-name: --a){.combobox__control{anchor-name:--fz-combobox-anchor}.combobox__listbox[popover]{position-anchor:--fz-combobox-anchor;position-area:block-end span-inline-end;position-try-fallbacks:flip-block;inset:auto;margin-block:4px;min-inline-size:anchor-size(inline-size)}}.combobox__group-label{padding:6px 10px 3px;font-size:.72rem;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:var(--fz-text-muted, #595959);user-select:none}.combobox__option{display:flex;align-items:center;justify-content:space-between;gap:.5rem;padding:7px 10px;font-size:var(--fz-combobox-font-size, 0.875rem);color:var(--fz-combobox-text-color, var(--fz-text, #242424));cursor:pointer;transition:background-color .1s ease,color .1s ease}.combobox__option--highlighted{background-color:var(--fz-combobox-hover-bg, rgba(33, 173, 211, 0.12));color:var(--fz-combobox-hover-color, light-dark(#167a96, #7dd3fc))}.combobox__option--selected{font-weight:600;color:var(--fz-combobox-active-color, light-dark(#167a96, #7dd3fc))}.combobox__option--disabled{color:var(--fz-text-muted, #929292);opacity:.55;cursor:not-allowed;pointer-events:none}.combobox__check{display:inline-flex;align-items:center;flex-shrink:0;opacity:0;color:var(--fz-combobox-focus-color, var(--fz-accent, #198fb0))}.combobox__option--selected .combobox__check{opacity:1}.combobox__empty{padding:12px 10px;text-align:center;font-size:calc(var(--fz-combobox-font-size, 0.875rem)*.9);color:var(--fz-text-muted, #595959)}.combobox__source{display:none}@media(prefers-reduced-motion: reduce){.combobox__control,.combobox__clear,.combobox__caret,.combobox__option{transition:none}}@media(forced-colors: active){.combobox__control,.combobox__listbox{border:1px solid CanvasText}.combobox__option--highlighted{outline:1px solid Highlight}.combobox__control:has(.combobox__input:focus-visible),.combobox__chip-remove:focus-visible,.combobox__clear:focus-visible,.combobox__caret:focus-visible{outline:2px solid Highlight}}`, ""]);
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
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:contents}:host([hidden]){display:none}*,*::before,*::after{box-sizing:border-box}@keyframes fz-dialog-shake{0%,100%{transform:translateX(0)}20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}dialog.dialog{padding:0;border:none;background:rgba(0,0,0,0);color:inherit;overflow:visible;max-inline-size:calc(100dvw - 2rem);max-block-size:calc(100dvh - 2rem);inline-size:var(--fz-dialog-width, 520px);margin:auto;font-family:inherit;opacity:0;transition-property:opacity,transform,display,overlay;transition-duration:.18s;transition-timing-function:ease-out;transition-behavior:allow-discrete}dialog.dialog:focus{outline:none}dialog.dialog:modal{overscroll-behavior:contain}dialog.dialog::backdrop{background:var(--fz-dialog-backdrop, var(--fz-backdrop, rgba(15, 23, 42, 0.55)));backdrop-filter:var(--fz-dialog-backdrop-filter, blur(2px));overflow:hidden;overscroll-behavior:contain;opacity:0;transition-property:opacity,display,overlay;transition-duration:.18s;transition-timing-function:ease-out;transition-behavior:allow-discrete}:is(dialog.dialog[open]):where(:not([data-closing])){opacity:1}:is(dialog.dialog[open]):where(:not([data-closing]))::backdrop{opacity:1}@starting-style{:is(dialog.dialog[open]):where(:not([data-closing])){opacity:0}:is(dialog.dialog[open]):where(:not([data-closing]))::backdrop{opacity:0}}@media(prefers-reduced-motion: no-preference){dialog.dialog{transform:translateY(8px) scale(0.98)}:is(dialog.dialog[open]):where(:not([data-closing])){transform:translateY(0) scale(1)}@starting-style{:is(dialog.dialog[open]):where(:not([data-closing])){transform:translateY(8px) scale(0.98)}}}:host(:is([top],.top,.fz-dialog--top,[placement=top])) dialog.dialog{margin-block-start:var(--fz-dialog-top-offset, 5vh);margin-block-end:auto}:host(:is([full],[fullscreen],.full,.fullscreen,.fz-dialog--full,.fz-dialog--fullscreen,[size=full],[size=fullscreen])) dialog.dialog{inline-size:calc(100dvw - 2rem);max-inline-size:none;block-size:calc(100dvh - 2rem)}:host(:is([full],[fullscreen],.full,.fullscreen,.fz-dialog--full,.fz-dialog--fullscreen,[size=full],[size=fullscreen])) .dialog__surface{block-size:100%}.dialog__surface{display:flex;flex-direction:column;inline-size:100%;max-block-size:calc(100dvh - 2rem);overflow:hidden;background-color:var(--fz-dialog-bg, var(--fz-surface-elevated, #ffffff));color:var(--fz-dialog-body-color, var(--fz-text, #242424));border:var(--fz-dialog-border-width, 1px) solid var(--fz-dialog-border-color, var(--fz-border-subtle, #dbdbdb));border-block-start:var(--fz-dialog-accent-bar, var(--fz-dialog-border-width, 1px) solid var(--fz-dialog-border-color, var(--fz-border-subtle, #dbdbdb)));border-radius:var(--fz-dialog-border-radius, 3px);box-shadow:var(--fz-dialog-box-shadow, 10.8px 10.8px 36px rgba(0, 0, 0, 0.2));font-family:inherit;font-size:var(--fz-dialog-font-size, 0.95rem);line-height:var(--fz-dialog-line-height, 1.5)}.dialog__surface.dialog--shake{animation:fz-dialog-shake .3s ease}.dialog__header{display:flex;align-items:center;justify-content:space-between;gap:.75em;padding:var(--fz-dialog-header-padding, 1rem 1.25rem);background-color:var(--fz-dialog-header-bg, transparent);border-block-end:1px solid var(--fz-dialog-divider-color, var(--fz-divider, #e5e7eb));flex-shrink:0}.dialog__header--hidden{display:none}.dialog__header-content{display:flex;align-items:center;gap:.6em;min-inline-size:0;flex:1 1 auto}.dialog__icon{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;color:var(--fz-dialog-icon-color, var(--fz-dialog-accent-color, var(--fz-accent, #198fb0)));line-height:1}.dialog__icon svg{display:block;inline-size:20px;block-size:20px}.dialog__icon--empty{display:none}.dialog__title{font-size:var(--fz-dialog-title-font-size, 1.125rem);font-weight:var(--fz-dialog-title-font-weight, 700);color:var(--fz-dialog-title-color, var(--fz-text, #242424));line-height:1.3;min-inline-size:0}.dialog__title-fallback{display:inline}::slotted([slot=title]){margin:0;font-size:inherit;font-weight:inherit;color:inherit;line-height:inherit}::slotted([slot=icon]){display:inline-flex;align-items:center;justify-content:center;color:var(--fz-dialog-icon-color, var(--fz-dialog-accent-color, var(--fz-accent, #198fb0)))}.dialog__close{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;min-inline-size:28px;min-block-size:28px;background:rgba(0,0,0,0);border:none;padding:.35em;border-radius:3px;cursor:pointer;color:var(--fz-dialog-close-color, var(--fz-text-muted, #595959));line-height:1;transition:background-color .15s ease,color .15s ease}.dialog__close:hover{background-color:var(--fz-surface-hover, rgba(0, 0, 0, 0.06));color:var(--fz-dialog-title-color, var(--fz-text, #242424))}.dialog__close:focus-visible{outline:2px solid var(--fz-dialog-focus-color, var(--fz-focus-ring, #0d6e8a));outline-offset:2px}.dialog__close svg{display:block;inline-size:16px;block-size:16px}:host(:is([no-close],[non-closable],[closable=false])) .dialog__close{display:none}.dialog__body{padding:var(--fz-dialog-body-padding, 1.25rem);overflow-y:auto;overscroll-behavior:contain;flex:1 1 auto;min-block-size:0;line-height:var(--fz-dialog-line-height, 1.5)}.dialog__body ::slotted(*:first-child){margin-block-start:0}.dialog__body ::slotted(*:last-child){margin-block-end:0}.dialog__footer{display:flex;align-items:center;justify-content:flex-end;gap:.5rem;flex-wrap:wrap;padding:var(--fz-dialog-footer-padding, 0.85rem 1.25rem);background-color:var(--fz-dialog-footer-bg, var(--fz-surface-subtle, #f8fafc));border-block-start:1px solid var(--fz-dialog-divider-color, var(--fz-divider, #e5e7eb));flex-shrink:0}.dialog__footer--empty{display:none}::slotted([slot=footer]){margin:0}::slotted(div[slot=footer]){display:flex;align-items:center;justify-content:flex-end;gap:.5rem;flex-wrap:wrap;inline-size:100%}@media(prefers-reduced-motion: reduce){dialog.dialog,dialog.dialog::backdrop{transition-duration:.08s}.dialog__surface.dialog--shake{animation:none}.dialog__close{transition:none}}@media(forced-colors: active){.dialog__surface{border:1px solid CanvasText}}`, ""]);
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
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:contents}:host([hidden]){display:none}*,*::before,*::after{box-sizing:border-box}@keyframes fz-drawer-shake{0%,100%{transform:translateX(0)}20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}dialog.drawer{padding:0;border:none;background:rgba(0,0,0,0);color:inherit;overflow:visible;max-inline-size:100%;max-block-size:100dvh;font-family:inherit;opacity:0;transition-property:opacity,transform,display,overlay;transition-duration:.22s;transition-timing-function:ease-out;transition-behavior:allow-discrete}dialog.drawer:focus{outline:none}dialog.drawer:modal{overscroll-behavior:contain}dialog.drawer::backdrop{background:var(--fz-drawer-backdrop, var(--fz-backdrop, rgba(15, 23, 42, 0.55)));backdrop-filter:var(--fz-drawer-backdrop-filter, blur(2px));overflow:hidden;overscroll-behavior:contain;opacity:0;transition-property:opacity,display,overlay;transition-duration:.2s;transition-timing-function:ease-out;transition-behavior:allow-discrete}dialog.drawer[data-placement=right]{margin:0 0 0 auto;inline-size:var(--fz-drawer-size, 420px);block-size:100dvh}dialog.drawer[data-placement=left]{margin:0 auto 0 0;inline-size:var(--fz-drawer-size, 420px);block-size:100dvh}dialog.drawer[data-placement=top]{margin:0 0 auto 0;inline-size:100%;block-size:var(--fz-drawer-size, 340px)}dialog.drawer[data-placement=bottom]{margin:auto 0 0 0;inline-size:100%;block-size:var(--fz-drawer-size, 340px)}:is(dialog.drawer[open]):where(:not([data-closing])){opacity:1}:is(dialog.drawer[open]):where(:not([data-closing]))::backdrop{opacity:1}@starting-style{:is(dialog.drawer[open]):where(:not([data-closing])){opacity:0}:is(dialog.drawer[open]):where(:not([data-closing]))::backdrop{opacity:0}}@media(prefers-reduced-motion: no-preference){dialog.drawer[data-placement=right]{transform:translateX(100%)}dialog.drawer[data-placement=left]{transform:translateX(-100%)}dialog.drawer[data-placement=top]{transform:translateY(-100%)}dialog.drawer[data-placement=bottom]{transform:translateY(100%)}:is(dialog.drawer[open]):where(:not([data-closing])){transform:translate(0, 0)}@starting-style{:is(dialog.drawer[open]):where(:not([data-closing]))[data-placement=right]{transform:translateX(100%)}:is(dialog.drawer[open]):where(:not([data-closing]))[data-placement=left]{transform:translateX(-100%)}:is(dialog.drawer[open]):where(:not([data-closing]))[data-placement=top]{transform:translateY(-100%)}:is(dialog.drawer[open]):where(:not([data-closing]))[data-placement=bottom]{transform:translateY(100%)}}}:host(:is([full],[fullscreen],.full,.fullscreen,.fz-drawer--full,.fz-drawer--fullscreen,[size=full],[size=fullscreen])) dialog.drawer{inline-size:100%;block-size:100dvh}.drawer__surface{display:flex;flex-direction:column;inline-size:100%;block-size:100%;overflow:hidden;background-color:var(--fz-drawer-bg, var(--fz-surface-elevated, #ffffff));color:var(--fz-drawer-body-color, var(--fz-text, #242424));box-shadow:var(--fz-drawer-box-shadow, 10.8px 10.8px 36px rgba(0, 0, 0, 0.2));font-family:inherit;font-size:var(--fz-drawer-font-size, 0.95rem);line-height:var(--fz-drawer-line-height, 1.5)}.drawer__surface.drawer--shake{animation:fz-drawer-shake .3s ease}dialog.drawer[data-placement=right] .drawer__surface{border-inline-start:var(--fz-drawer-accent-bar, 1px solid var(--fz-drawer-border-color, var(--fz-border-subtle, #dbdbdb)))}dialog.drawer[data-placement=left] .drawer__surface{border-inline-end:var(--fz-drawer-accent-bar, 1px solid var(--fz-drawer-border-color, var(--fz-border-subtle, #dbdbdb)))}dialog.drawer[data-placement=top] .drawer__surface{border-block-end:var(--fz-drawer-accent-bar, 1px solid var(--fz-drawer-border-color, var(--fz-border-subtle, #dbdbdb)))}dialog.drawer[data-placement=bottom] .drawer__surface{border-block-start:var(--fz-drawer-accent-bar, 1px solid var(--fz-drawer-border-color, var(--fz-border-subtle, #dbdbdb)))}.drawer__header{display:flex;align-items:center;justify-content:space-between;gap:.75em;padding:var(--fz-drawer-header-padding, 1rem 1.25rem);background-color:var(--fz-drawer-header-bg, transparent);border-block-end:1px solid var(--fz-drawer-divider-color, var(--fz-divider, #e5e7eb));flex-shrink:0}.drawer__header--hidden{display:none}.drawer__header-content{display:flex;align-items:center;gap:.6em;min-inline-size:0;flex:1 1 auto}.drawer__icon{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;color:var(--fz-drawer-icon-color, var(--fz-drawer-accent-color, var(--fz-accent, #198fb0)));line-height:1}.drawer__icon--empty{display:none}.drawer__title{font-size:var(--fz-drawer-title-font-size, 1.125rem);font-weight:700;color:var(--fz-drawer-title-color, var(--fz-text, #242424));line-height:1.3;min-inline-size:0}::slotted([slot=title]){margin:0;font-size:inherit;font-weight:inherit;color:inherit}.drawer__close{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;min-inline-size:28px;min-block-size:28px;background:rgba(0,0,0,0);border:none;padding:.35em;border-radius:3px;cursor:pointer;color:var(--fz-drawer-close-color, var(--fz-text-muted, #595959));line-height:1;transition:background-color .15s ease,color .15s ease}.drawer__close:hover{background-color:var(--fz-surface-hover, rgba(0, 0, 0, 0.06));color:var(--fz-drawer-title-color, var(--fz-text, #242424))}.drawer__close:focus-visible{outline:2px solid var(--fz-drawer-focus-color, var(--fz-focus-ring, #0d6e8a));outline-offset:2px}:host(:is([no-close],[non-closable],[closable=false])) .drawer__close{display:none}.drawer__body{padding:var(--fz-drawer-body-padding, 1.25rem);overflow-y:auto;overscroll-behavior:contain;flex:1 1 auto;min-block-size:0}.drawer__body ::slotted(*:first-child){margin-block-start:0}.drawer__body ::slotted(*:last-child){margin-block-end:0}.drawer__footer{display:flex;align-items:center;justify-content:flex-end;gap:.5rem;flex-wrap:wrap;padding:var(--fz-drawer-footer-padding, 0.85rem 1.25rem);background-color:var(--fz-drawer-footer-bg, var(--fz-surface-subtle, #f8fafc));border-block-start:1px solid var(--fz-drawer-divider-color, var(--fz-divider, #e5e7eb));flex-shrink:0}.drawer__footer--empty{display:none}::slotted(div[slot=footer]){display:flex;align-items:center;justify-content:flex-end;gap:.5rem;flex-wrap:wrap;inline-size:100%}@media(prefers-reduced-motion: reduce){dialog.drawer,dialog.drawer::backdrop{transition-duration:.08s}.drawer__surface.drawer--shake{animation:none}.drawer__close{transition:none}}@media(forced-colors: active){.drawer__surface{border:1px solid CanvasText}}`, ""]);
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
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:inline-block;position:relative;--dropdown-arrow: "▼";--dropdown-arrow-padding: 10px;--dropdown-arrow-display: inline}:host([hidden]){display:none}:host(:is(.fz-dropdown--no-arrow,.dropdown--no-arrow,.no-arrow,.no-caret,.without-arrow,[no-arrow],[no-caret],[without-arrow],[arrow=none],[arrow=false])){--dropdown-arrow: none;--dropdown-arrow-padding: 0;--dropdown-arrow-display: none}.trigger{display:inline-flex;align-items:stretch}::slotted([slot=button]){cursor:pointer}::slotted([slot=button])::after{content:var(--dropdown-arrow, "▼")/"";padding-inline-start:var(--dropdown-arrow-padding, 10px);display:var(--dropdown-arrow-display, inline)}::slotted([slot=button]:empty)::after{padding-inline-start:0}::slotted([slot=button]:is([no-arrow],[no-caret],[without-arrow],[arrow=none],[arrow=false],.no-arrow,.no-caret,.without-arrow,.button--no-arrow))::after{content:none;display:none;padding-inline-start:0}div.contents{box-shadow:var(--dropdown-contents-box-shadow, 1.2px 1.2px 4px rgba(0, 0, 0, 0.2));background-color:var(--dropdown-contents-background-color, var(--fz-surface-elevated, #ffffff));color:var(--dropdown-contents-color, var(--fz-text, #242424));border-radius:var(--dropdown-contents-border-radius, 3px);border:var(--dropdown-contents-border, 1px solid var(--fz-border-subtle, #dbdbdb));padding:.5em;min-inline-size:140px}div.contents:not([popover]){display:none;position:absolute;inset-block-start:var(--dropdown-contents-top, 100%);inset-block-end:var(--dropdown-contents-bottom, auto);inset-inline-start:var(--dropdown-contents-left, 0);inset-inline-end:var(--dropdown-contents-right, auto);margin:var(--dropdown-contents-margin, 5px 0);z-index:1000}div.contents:not([popover]).active{display:block}div.contents[popover]{display:none;margin:0;opacity:0;transition-property:opacity,display,overlay;transition-duration:.14s;transition-timing-function:ease-out;transition-behavior:allow-discrete}div.contents[popover]:popover-open{display:block;opacity:1}@starting-style{div.contents[popover]:popover-open{opacity:0}}@supports(position-area: block-end) and (anchor-name: --a){.trigger{anchor-name:--fz-dropdown-anchor}div.contents[popover]{position-anchor:--fz-dropdown-anchor;inset:auto;margin:0;position-try-fallbacks:flip-block,flip-inline,flip-block flip-inline}div.contents[popover][data-placement=bottom-start]{position-area:block-end span-inline-end;margin-block-start:5px}div.contents[popover][data-placement=bottom-end]{position-area:block-end span-inline-start;margin-block-start:5px}div.contents[popover][data-placement=top-start]{position-area:block-start span-inline-end;margin-block-end:5px}div.contents[popover][data-placement=top-end]{position-area:block-start span-inline-start;margin-block-end:5px}}:host(:is(.fz-dropdown--right,.dropdown--right,.dropdown-right,[right])){--dropdown-contents-left: auto;--dropdown-contents-right: 0}:host(:is(.fz-dropdown--dropup,.dropdown--dropup,.fz-dropdown--up,.dropdown--up,.dropup,[dropup],[up])){--dropdown-contents-top: auto;--dropdown-contents-bottom: 100%;--dropdown-contents-margin: 0 0 5px 0}:host(:is(.fz-dropdown--sharp,.dropdown--sharp,.sharp,[sharp],[corner=sharp],[radius=sharp])){--dropdown-contents-border-radius: 0px}:host(:is(.fz-dropdown--subtle,.dropdown--subtle,.subtle,[subtle],[corner=subtle],[radius=subtle])){--dropdown-contents-border-radius: 3px}:host(:is(.fz-dropdown--curved,.dropdown--curved,.curved,[curved],[corner=curved],[radius=curved])){--dropdown-contents-border-radius: 10px}:host(:is(.fz-dropdown--circle,.dropdown--circle,.circle,[circle],[corner=circle],[radius=circle])){--dropdown-contents-border-radius: 50%}:host(:is(.fz-dropdown--layer-0,.dropdown--layer-0,.layer-0,[layer="0"],[layer-0])){--dropdown-contents-box-shadow: 0px 0px 0px rgba(0, 0, 0, 0.2)}:host(:is(.fz-dropdown--layer-1,.dropdown--layer-1,.layer-1,[layer="1"],[layer-1])){--dropdown-contents-box-shadow: 1.2px 1.2px 4px rgba(0, 0, 0, 0.2)}:host(:is(.fz-dropdown--layer-2,.dropdown--layer-2,.layer-2,[layer="2"],[layer-2])){--dropdown-contents-box-shadow: 3.6px 3.6px 12px rgba(0, 0, 0, 0.2)}:host(:is(.fz-dropdown--layer-3,.dropdown--layer-3,.layer-3,[layer="3"],[layer-3])){--dropdown-contents-box-shadow: 10.8px 10.8px 36px rgba(0, 0, 0, 0.2)}@media(prefers-reduced-motion: reduce){div.contents[popover]{transition:none}}@media(forced-colors: active){div.contents{border:1px solid CanvasText}}`, ""]);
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
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:block;inline-size:100%;box-sizing:border-box;font-family:inherit}:host([hidden]){display:none}*,*::before,*::after{box-sizing:border-box}.upload{display:flex;flex-direction:column;gap:.65rem;inline-size:100%}.upload__input{display:none}.upload__dropzone{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.4rem;padding:var(--fz-upload-padding, 1.75rem 1.25rem);text-align:center;background-color:var(--fz-upload-bg, var(--fz-surface-subtle, #f8fafc));border:2px dashed var(--fz-upload-border-color, var(--fz-border, #767676));border-radius:var(--fz-upload-border-radius, 6px);color:var(--fz-upload-color, var(--fz-text-muted, #595959));box-shadow:var(--fz-upload-box-shadow, none);cursor:pointer;transition:border-color .15s ease,background-color .15s ease}.upload__dropzone:hover:not(.upload__dropzone--disabled),.upload__dropzone--dragging{border-color:var(--fz-upload-accent, var(--fz-accent, #198fb0));background-color:var(--fz-upload-hover-bg, color-mix(in oklab, var(--fz-accent, #198fb0) 8%, transparent))}.upload__dropzone:focus-visible:not(.upload__dropzone--disabled){border-color:var(--fz-upload-accent, var(--fz-accent, #198fb0));outline:2px solid var(--fz-form-focus-ring, color-mix(in oklab, var(--fz-upload-focus-ring, var(--fz-focus-ring, #0d6e8a)) 25%, transparent));outline-offset:1px}.upload__dropzone--disabled{cursor:not-allowed;opacity:.6;background-color:var(--fz-surface-hover, #f1f5f9)}:host(:is([compact],.compact)) .upload__dropzone{flex-direction:row;justify-content:flex-start;text-align:start;gap:.85rem;padding:.75rem 1rem}.upload__icon{display:inline-flex;align-items:center;justify-content:center;color:var(--fz-upload-accent, var(--fz-accent, #198fb0));flex-shrink:0}.upload__text{display:flex;flex-direction:column;gap:.2rem;min-inline-size:0}.upload__label{font-size:var(--fz-upload-font-size, 0.95rem);font-weight:600;color:var(--fz-upload-label-color, var(--fz-text, #242424))}.upload__hint{font-size:.82rem;color:var(--fz-text-muted, #595959)}.upload__hint--empty{display:none}.upload__errors{margin:0;padding:.5rem .75rem;list-style:none;font-size:.85rem;color:light-dark(#b91c1c, #fca5a5);background-color:light-dark(#fef2f2, rgba(220, 38, 38, 0.16));border:1px solid light-dark(#fecaca, rgba(248, 113, 113, 0.45));border-radius:var(--fz-upload-border-radius, 4px)}.upload__errors--empty{display:none}.upload__errors li+li{margin-block-start:.2rem}.upload__list{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:.45rem}.upload__list--empty{display:none}.upload__item{display:flex;align-items:center;gap:.75rem;padding:.5rem .65rem;background-color:var(--fz-surface-elevated, #ffffff);border:1px solid var(--fz-border-subtle, #dbdbdb);border-radius:var(--fz-upload-border-radius, 4px)}.upload__preview{inline-size:36px;block-size:36px;border-radius:3px;flex-shrink:0;overflow:hidden;display:inline-flex;align-items:center;justify-content:center;background-color:var(--fz-surface-subtle, #f1f5f9);color:var(--fz-text-muted, #595959)}.upload__preview img{inline-size:100%;block-size:100%;object-fit:cover;display:block}.upload__meta{flex:1 1 auto;min-inline-size:0}.upload__name{font-size:.875rem;font-weight:500;color:var(--fz-text, #242424);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.upload__size{font-size:.78rem;color:var(--fz-text-muted, #595959);font-variant-numeric:tabular-nums}.upload__remove{display:inline-flex;align-items:center;justify-content:center;inline-size:26px;block-size:26px;padding:0;border:none;background:rgba(0,0,0,0);color:var(--fz-text-muted, #595959);border-radius:3px;cursor:pointer;flex-shrink:0;transition:color .15s ease,background-color .15s ease}.upload__remove:hover{color:light-dark(#b91c1c, #fca5a5);background-color:light-dark(#fee2e2, rgba(220, 38, 38, 0.2))}.upload__remove:focus-visible{outline:2px solid var(--fz-form-focus-ring, color-mix(in oklab, var(--fz-upload-focus-ring, var(--fz-focus-ring, #0d6e8a)) 25%, transparent));outline-offset:1px}@media(prefers-reduced-motion: reduce){.upload__dropzone,.upload__remove{transition:none}}@media(forced-colors: active){.upload__dropzone,.upload__item{border-color:CanvasText}.upload__dropzone:focus-visible:not(.upload__dropzone--disabled),.upload__remove:focus-visible{outline:2px solid Highlight}}`, ""]);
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
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:block;block-size:100%}:host([hidden]){display:none}#wrapper{box-sizing:border-box;inline-size:100%;block-size:100%;display:grid;grid-template-columns:var(--fz-app-frame-sidebar-width, 280px) minmax(0, 1fr);grid-template-rows:auto minmax(0, 1fr) auto;grid-template-areas:"header header" "sidebar main" "footer footer";position:relative;transition:grid-template-columns .25s ease}@media(width <= 1024px){#wrapper{grid-template-columns:var(--fz-app-frame-sidebar-collapsed-width, 64px) minmax(0, 1fr)}}@media(width <= 600px){#wrapper{grid-template-columns:minmax(0, 1fr);grid-template-areas:"header" "main" "footer"}}.menu-toggle{display:none;align-items:center;justify-content:center;min-inline-size:36px;min-block-size:36px;margin-block:5px;padding:4px;border:0;border-radius:5px;background:rgba(0,0,0,0);color:inherit;cursor:pointer}.menu-toggle:hover{background:var(--fz-surface-hover, rgba(0, 0, 0, 0.08))}.menu-toggle:focus-visible{outline:2px solid var(--fz-focus-ring, #0d6e8a);outline-offset:2px}@media(width <= 600px){.menu-toggle{display:inline-flex}}.backdrop{display:none}header{grid-area:header;box-sizing:border-box;display:flex;align-items:center;gap:5px;inline-size:100%;min-block-size:64px;padding-inline:var(--fz-app-frame-header-padding-inline, 5px);position:relative;z-index:10}header slot[name=logo]{display:inline-flex;align-items:center;block-size:100%;box-sizing:border-box;padding:8px 0}header slot[name=logo]::slotted(img){block-size:100%;max-block-size:48px;inline-size:auto;object-fit:contain;box-sizing:border-box}header slot[name=logo]::slotted(*){display:inline-flex;align-items:center;block-size:100%;max-block-size:100%;box-sizing:border-box}header slot[name=search]::slotted(*){flex-grow:1;text-align:center}header ::slotted(*){margin:5px}aside{grid-area:sidebar;box-sizing:border-box;min-inline-size:0;padding:var(--fz-app-frame-sidebar-padding, 0 0 0.625rem 4px);overflow-y:auto;overflow-x:hidden}@media(width > 600px)and (width <= 1024px){aside{padding-inline:0}}@media(width <= 600px){aside{grid-area:main;position:absolute;inset-block:0;inset-inline-start:0;z-index:2;inline-size:var(--fz-app-frame-drawer-width, 280px);max-inline-size:85%;padding:var(--fz-app-frame-sidebar-padding, 0 4px 0.625rem);background:var(--fz-app-frame-drawer-bg, var(--fz-surface-elevated, #ffffff));transform:translateX(-100%);visibility:hidden;transition:transform .25s ease,visibility 0s linear .25s,box-shadow .25s ease}}@media(width <= 600px){:host([open]) aside{transform:translateX(0);visibility:visible;box-shadow:2px 0 8px rgba(0,0,0,.25);transition:transform .25s ease,visibility 0s,box-shadow .25s ease}}@media(width <= 600px){.backdrop{display:block;grid-area:main;position:absolute;inset:0;z-index:1;background:var(--fz-backdrop, rgba(0, 0, 0, 0.35));opacity:0;pointer-events:none;transition:opacity .25s ease}:host([open]) .backdrop{opacity:1;pointer-events:auto}}@media(prefers-reduced-motion: reduce){#wrapper,aside,.backdrop{transition:none}}@media(forced-colors: active){aside{border-inline-end:1px solid CanvasText}}main{grid-area:main;box-sizing:border-box;min-inline-size:0;padding:var(--fz-app-frame-main-padding, 0 0.625rem 0.625rem 0.25rem);overflow:auto}@media(width <= 600px){main{padding:var(--fz-app-frame-main-padding, 0 0.625rem 0.625rem)}}footer{grid-area:footer}`, ""]);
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
___CSS_LOADER_EXPORT___.push([module.id, `#sidebar{inline-size:100%}:host([hidden]){display:none}`, ""]);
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
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:block;box-sizing:border-box;cursor:pointer}:host([hidden]){display:none}.sidebar-item:hover{background-color:var(--fz-sidebar-item-hover-bg, color-mix(in oklab, #21add3 8%, transparent));color:var(--fz-sidebar-item-hover-color, var(--fz-text, black));border-radius:var(--fz-sidebar-item-selected-radius, 5px)}.sidebar-item:focus-visible{outline:2px solid var(--fz-focus-ring, #0d6e8a);outline-offset:-2px;border-radius:var(--fz-sidebar-item-selected-radius, 5px)}:host([selected]) .sidebar-item{background-color:var(--fz-sidebar-item-selected-bg, color-mix(in oklab, #21add3 18%, transparent));color:var(--fz-sidebar-item-selected-color, light-dark(#167a96, #7dd3fc));border-radius:var(--fz-sidebar-item-selected-radius, 5px);font-weight:var(--fz-sidebar-item-selected-font-weight, 600)}.sidebar-item__children{display:none;padding-inline-start:var(--fz-sidebar-item-children-indent, 16px)}:host([expanded]) .sidebar-item__children{display:block}.sidebar-item__caret{display:none;margin-inline-start:auto;inline-size:0;block-size:0;border-block:4px solid rgba(0,0,0,0);border-inline-start:5px solid currentColor;transition:transform .15s ease}:host([has-children]) .sidebar-item{cursor:pointer;user-select:none}:host([has-children]) .sidebar-item__caret{display:inline-block}:host([expanded]) .sidebar-item__caret{transform:rotate(90deg)}.sidebar-item{box-sizing:border-box;display:flex;align-items:center;vertical-align:middle;gap:5px;margin:var(--fz-sidebar-item-margin, 2px 6px);padding:var(--fz-sidebar-item-padding, 0.4375rem 0.9375rem);transition:background-color .15s ease,color .15s ease}.sidebar-item slot[name=icon],.sidebar-item .sidebar-item__icon,.sidebar-item .sidebar-item-icon{display:inline-flex;align-items:center;justify-content:center;vertical-align:middle}.sidebar-item slot[name=icon]::slotted(*),.sidebar-item .sidebar-item__icon::slotted(*),.sidebar-item .sidebar-item-icon::slotted(*){display:inline-flex;align-items:center;justify-content:center;vertical-align:middle}.sidebar-item slot:not([name]),.sidebar-item .sidebar-item-label,.sidebar-item .sidebar-item__label,.sidebar-item label{display:inline-flex;align-items:center;vertical-align:middle;padding:var(--fz-sidebar-item-label-padding, 0.1875rem 0.375rem);overflow:hidden;white-space:nowrap;opacity:1;transition:opacity .15s ease}.sidebar-item slot:not([name])::slotted(*),.sidebar-item .sidebar-item-label::slotted(*),.sidebar-item .sidebar-item__label::slotted(*),.sidebar-item label::slotted(*){display:inline-flex;align-items:center;vertical-align:middle}.sidebar-item ::slotted(span:not([slot=icon])),.sidebar-item ::slotted(label),.sidebar-item ::slotted(.sidebar-item-label),.sidebar-item ::slotted(.label){display:inline-flex;align-items:center;vertical-align:middle;padding:var(--fz-sidebar-item-label-padding, 0.1875rem 0.375rem)}.sidebar-item ::slotted(fz-sidebar),.sidebar-item ::slotted(.sidebar){display:none}@media(width > 600px)and (width <= 1024px){.sidebar-item{justify-content:center;gap:0}.sidebar-item slot:not([name]){display:none;opacity:0}.sidebar-item ::slotted([slot=icon]){font-size:var(--fz-sidebar-item-compact-icon-size, 28px)}:host([has-children]) .sidebar-item__caret{display:none}.sidebar-item__children{padding-inline-start:0}}@media(prefers-reduced-motion: reduce){.sidebar-item,.sidebar-item slot:not([name]),.sidebar-item__caret{transition:none}}@media(forced-colors: active){:host([selected]) .sidebar-item{outline:2px solid Highlight;outline-offset:-2px}}`, ""]);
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
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:block;cursor:pointer}:host([hidden]){display:none}:host(:focus-visible){outline:2px solid var(--fz-focus-ring, #0d6e8a);outline-offset:-2px}.menu-item{display:flex;align-items:center;padding:var(--fz-menu-item-padding, 0.375rem 0.75rem);font-size:var(--fz-menu-item-font-size, 0.875rem);color:var(--fz-menu-item-color, var(--fz-text-muted, #6d6d6d));cursor:pointer;white-space:nowrap;user-select:none;transition:background-color .15s ease,color .15s ease}.menu-item:hover{background-color:var(--fz-menu-item-hover-bg, var(--fz-surface-hover, #f1f5f9));color:var(--fz-menu-item-hover-color, var(--fz-text, #242424))}:host(:focus-visible) .menu-item{background-color:var(--fz-menu-item-hover-bg, var(--fz-surface-hover, #f1f5f9));color:var(--fz-menu-item-hover-color, var(--fz-text, #242424))}:host([disabled]){cursor:not-allowed;pointer-events:none}:host([disabled]) .menu-item{color:var(--fz-menu-item-disabled-color, var(--fz-text-muted, #b6b6b6));opacity:.55;cursor:not-allowed;background-color:rgba(0,0,0,0);pointer-events:none}@media(prefers-reduced-motion: reduce){.menu-item{transition:none}}@media(forced-colors: active){:host(:focus-visible){outline:2px solid Highlight}:host([disabled]) .menu-item{color:GrayText;opacity:1}}`, ""]);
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
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:block;user-select:none;pointer-events:none}:host([hidden]){display:none}.menu-separator{block-size:1px;margin:var(--fz-menu-separator-margin, 4px 0);background-color:var(--fz-menu-separator-color, var(--fz-divider, #dbdbdb));border:none}@media(forced-colors: active){.menu-separator{border-block-start:1px solid CanvasText;background-color:rgba(0,0,0,0)}}`, ""]);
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
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:block}:host([hidden]){display:none}.menu{display:flex;flex-direction:column;padding:var(--fz-menu-padding, 0px);margin:0;list-style:none;background-color:var(--fz-menu-bg, transparent);min-inline-size:var(--fz-menu-min-width, 140px)}`, ""]);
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
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:block;box-sizing:border-box;font-family:inherit}:host([hidden]){display:none}*,*::before,*::after{box-sizing:border-box}.pagination{display:flex;flex-wrap:wrap;align-items:center;justify-content:var(--fz-pagination-justify, flex-start);gap:.75rem 1rem;inline-size:100%}:host(:is([centered],[align=center],.centered,.fz-pagination--centered)) .pagination{justify-content:center}:host(:is([end],[align=end],.end,.fz-pagination--end)) .pagination{justify-content:flex-end}:host(:is([between],[align=between],.between,.fz-pagination--between)) .pagination{justify-content:space-between}.pagination__summary{font-size:var(--fz-pagination-summary-size, 0.875em);color:var(--fz-pagination-muted-color, var(--fz-text-muted, #595959));white-space:nowrap}.pagination__controls{display:flex;flex-wrap:wrap;align-items:center;gap:.75rem}.pagination__list{display:inline-flex;align-items:center;gap:var(--fz-pagination-gap, 0.25rem);list-style:none;margin:0;padding:0}.pagination__item{display:inline-flex;align-items:center}.pagination__btn{display:inline-flex;align-items:center;justify-content:center;min-inline-size:var(--fz-pagination-btn-size, 2.125rem);min-block-size:var(--fz-pagination-btn-size, 2.125rem);padding:var(--fz-pagination-btn-padding, 0 0.6em);font-family:inherit;font-size:var(--fz-pagination-font-size, 0.875rem);font-weight:500;line-height:1;font-variant-numeric:tabular-nums;color:var(--fz-pagination-color, var(--fz-text, #494949));background-color:var(--fz-pagination-bg, var(--fz-surface, #ffffff));border:1px solid var(--fz-pagination-border-color, var(--fz-border-subtle, #dbdbdb));border-radius:var(--fz-pagination-border-radius, 3px);box-shadow:var(--fz-pagination-box-shadow, none);cursor:pointer;user-select:none;transition:color .15s ease,background-color .15s ease,border-color .15s ease}.pagination__btn:hover:not(:disabled):not([aria-current=page]){background-color:var(--fz-pagination-hover-bg, color-mix(in oklab, var(--fz-accent, #198fb0) 12%, transparent));color:var(--fz-pagination-hover-color, light-dark(#167a96, #7dd3fc));border-color:var(--fz-pagination-hover-border, var(--fz-accent, #198fb0));position:relative;z-index:1}.pagination__btn[aria-current=page]{background-color:var(--fz-pagination-active-bg, #21add3);color:var(--fz-pagination-active-color, #ffffff);border-color:var(--fz-pagination-active-border, #21add3);font-weight:600;cursor:default;position:relative;z-index:1}.pagination__btn:disabled{opacity:.45;cursor:not-allowed;pointer-events:none}.pagination__btn:focus-visible{outline:2px solid var(--fz-pagination-focus-color, var(--fz-focus-ring, #0d6e8a));outline-offset:1px;z-index:2;position:relative}.pagination__ellipsis{display:inline-flex;align-items:center;justify-content:center;min-inline-size:var(--fz-pagination-btn-size, 2.125rem);min-block-size:var(--fz-pagination-btn-size, 2.125rem);color:var(--fz-pagination-muted-color, var(--fz-text-muted, #595959));user-select:none;font-size:var(--fz-pagination-font-size, 0.875rem)}.pagination__compact-info{display:inline-flex;align-items:center;padding-inline:.65em;font-size:var(--fz-pagination-font-size, 0.875rem);color:var(--fz-pagination-color, var(--fz-text, #494949));font-variant-numeric:tabular-nums;white-space:nowrap}.pagination__size{display:inline-flex;align-items:center;gap:.45rem;font-size:var(--fz-pagination-summary-size, 0.875em);color:var(--fz-pagination-muted-color, var(--fz-text-muted, #595959));white-space:nowrap}.pagination__select{min-block-size:var(--fz-pagination-btn-size, 2.125rem);padding-inline:.55em;font-family:inherit;font-size:var(--fz-pagination-font-size, 0.875rem);color:var(--fz-pagination-color, var(--fz-text, #494949));background-color:var(--fz-pagination-bg, var(--fz-surface, #ffffff));border:1px solid var(--fz-pagination-border-color, var(--fz-border-subtle, #dbdbdb));border-radius:var(--fz-pagination-border-radius, 3px);cursor:pointer}.pagination__select:focus-visible{outline:2px solid var(--fz-pagination-focus-color, var(--fz-focus-ring, #0d6e8a));outline-offset:1px}.pagination__select:disabled{opacity:.45;cursor:not-allowed}:host(:is([joined],[bar],[variant=joined],[variant=bar],.joined,.bar,.fz-pagination--joined,.fz-pagination--bar)) .pagination__list{gap:0}:host(:is([joined],[bar],[variant=joined],[variant=bar],.joined,.bar,.fz-pagination--joined,.fz-pagination--bar)) .pagination__item+.pagination__item .pagination__btn,:host(:is([joined],[bar],[variant=joined],[variant=bar],.joined,.bar,.fz-pagination--joined,.fz-pagination--bar)) .pagination__item+.pagination__item .pagination__ellipsis{margin-inline-start:-1px}:host(:is([joined],[bar],[variant=joined],[variant=bar],.joined,.bar,.fz-pagination--joined,.fz-pagination--bar)) .pagination__btn{border-radius:0}:host(:is([joined],[bar],[variant=joined],[variant=bar],.joined,.bar,.fz-pagination--joined,.fz-pagination--bar)) .pagination__item:first-child .pagination__btn{border-start-start-radius:var(--fz-pagination-border-radius, 3px);border-end-start-radius:var(--fz-pagination-border-radius, 3px)}:host(:is([joined],[bar],[variant=joined],[variant=bar],.joined,.bar,.fz-pagination--joined,.fz-pagination--bar)) .pagination__item:last-child .pagination__btn{border-start-end-radius:var(--fz-pagination-border-radius, 3px);border-end-end-radius:var(--fz-pagination-border-radius, 3px)}:host(:is([pills],[variant=pills],.pills,.fz-pagination--pills)) .pagination__btn{border-radius:999px}:host(:is([minimal],[ghost],[variant=minimal],[variant=ghost],.minimal,.ghost,.fz-pagination--minimal,.fz-pagination--ghost)) .pagination__btn{background-color:rgba(0,0,0,0);border-color:rgba(0,0,0,0);box-shadow:none}:host(:is([minimal],[ghost],[variant=minimal],[variant=ghost],.minimal,.ghost,.fz-pagination--minimal,.fz-pagination--ghost)) .pagination__btn:hover:not(:disabled):not([aria-current=page]){background-color:var(--fz-pagination-hover-bg, color-mix(in oklab, var(--fz-accent, #198fb0) 12%, transparent));border-color:rgba(0,0,0,0)}:host(:is([minimal],[ghost],[variant=minimal],[variant=ghost],.minimal,.ghost,.fz-pagination--minimal,.fz-pagination--ghost)) .pagination__btn[aria-current=page]{background-color:var(--fz-pagination-active-bg, #21add3);color:var(--fz-pagination-active-color, #ffffff);border-color:rgba(0,0,0,0)}@media(prefers-reduced-motion: reduce){.pagination__btn{transition:none}}@media(forced-colors: active){.pagination__btn[aria-current=page]{outline:2px solid Highlight;outline-offset:-2px}}`, ""]);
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
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:inline-flex;position:relative;vertical-align:middle;box-sizing:border-box;font-family:inherit}:host([hidden]){display:none}*,*::before,*::after{box-sizing:border-box}.popover{position:relative;display:inline-flex;align-items:center}.popover__trigger{display:inline-flex;align-items:center}.popover__panel{width:var(--fz-popover-width, 300px);max-inline-size:calc(100dvw - 2rem);background-color:var(--fz-popover-bg, var(--fz-surface-elevated, #ffffff));color:var(--fz-popover-body-color, var(--fz-text, #242424));border:1px solid var(--fz-popover-border-color, var(--fz-border-subtle, #dbdbdb));border-block-start:var(--fz-popover-accent-bar, 1px solid var(--fz-popover-border-color, var(--fz-border-subtle, #dbdbdb)));border-radius:var(--fz-popover-border-radius, 3px);box-shadow:var(--fz-popover-box-shadow, 3.6px 3.6px 12px rgba(0, 0, 0, 0.2));padding:0;font-size:var(--fz-popover-font-size, 0.9rem);line-height:1.45;overflow:visible;opacity:0;transition-property:opacity,transform,display,overlay;transition-duration:.16s;transition-timing-function:ease-out;transition-behavior:allow-discrete}.popover__panel:not([popover]){position:absolute;z-index:var(--fz-popover-z-index, 1050);visibility:hidden;pointer-events:none}.popover--open .popover__panel:not([popover]){opacity:1;visibility:visible;pointer-events:auto}.popover__panel[popover]{display:none;margin:0;color:var(--fz-popover-body-color, var(--fz-text, #242424));background-color:var(--fz-popover-bg, var(--fz-surface-elevated, #ffffff))}.popover__panel[popover]:popover-open{display:block;opacity:1}@starting-style{.popover__panel[popover]:popover-open{opacity:0}}.popover__content{position:relative}.popover__arrow{position:absolute;inline-size:10px;block-size:10px;background-color:var(--fz-popover-bg, var(--fz-surface-elevated, #ffffff));border:1px solid var(--fz-popover-border-color, var(--fz-border-subtle, #dbdbdb));transform:rotate(45deg)}:host([no-arrow]) .popover__arrow{display:none}.popover__panel[popover] .popover__arrow{display:none}@supports(position-area: block-end) and (anchor-name: --a){.popover__trigger{anchor-name:--fz-popover-anchor}.popover__panel[popover]{position-anchor:--fz-popover-anchor;inset:auto;margin:0;position-try-fallbacks:flip-block,flip-inline,flip-block flip-inline}.popover__panel[popover][data-placement=bottom]{position-area:block-end center;margin-block-start:10px}.popover__panel[popover][data-placement=bottom-start]{position-area:block-end span-inline-end;margin-block-start:10px}.popover__panel[popover][data-placement=bottom-end]{position-area:block-end span-inline-start;margin-block-start:10px}.popover__panel[popover][data-placement=top]{position-area:block-start center;margin-block-end:10px}.popover__panel[popover][data-placement=top-start]{position-area:block-start span-inline-end;margin-block-end:10px}.popover__panel[popover][data-placement=top-end]{position-area:block-start span-inline-start;margin-block-end:10px}.popover__panel[popover][data-placement=left]{position-area:inline-start center;margin-inline-end:10px}.popover__panel[popover][data-placement=right]{position-area:inline-end center;margin-inline-start:10px}}@supports(container-type: anchored){.popover__panel[popover]{container-type:anchored}.popover__panel[popover] .popover__arrow{display:block}.popover__panel[popover][data-placement^=bottom] .popover__arrow{inset-block-start:-6px;inset-inline-start:calc(50% - 5px);border-inline-end:none;border-block-end:none}.popover__panel[popover][data-placement=bottom-start] .popover__arrow{inset-inline-start:16px}.popover__panel[popover][data-placement=bottom-end] .popover__arrow{inset-inline-start:auto;inset-inline-end:16px}.popover__panel[popover][data-placement^=top] .popover__arrow{inset-block-end:-6px;inset-inline-start:calc(50% - 5px);border-inline-start:none;border-block-start:none}.popover__panel[popover][data-placement=top-start] .popover__arrow{inset-inline-start:16px}.popover__panel[popover][data-placement=top-end] .popover__arrow{inset-inline-start:auto;inset-inline-end:16px}.popover__panel[popover][data-placement=left] .popover__arrow{inset-inline-end:-6px;inset-block-start:calc(50% - 5px);border-inline-start:none;border-block-end:none}.popover__panel[popover][data-placement=right] .popover__arrow{inset-inline-start:-6px;inset-block-start:calc(50% - 5px);border-inline-end:none;border-block-start:none}@container anchored(fallback: flip-block){.popover__panel[popover][data-placement^=bottom] .popover__arrow{inset-block-start:auto;inset-block-end:-6px;border-inline-end:1px solid var(--fz-popover-border-color, var(--fz-border-subtle, #dbdbdb));border-block-end:1px solid var(--fz-popover-border-color, var(--fz-border-subtle, #dbdbdb));border-inline-start:none;border-block-start:none}.popover__panel[popover][data-placement^=top] .popover__arrow{inset-block-end:auto;inset-block-start:-6px;border-inline-start:1px solid var(--fz-popover-border-color, var(--fz-border-subtle, #dbdbdb));border-block-start:1px solid var(--fz-popover-border-color, var(--fz-border-subtle, #dbdbdb));border-inline-end:none;border-block-end:none}}}.popover__panel:not([popover])[data-placement=bottom]{inset-block-start:calc(100% + 10px);inset-inline-start:50%;transform:translateX(-50%) translateY(-4px)}.popover__panel:not([popover])[data-placement=bottom] .popover__arrow{inset-block-start:-6px;inset-inline-start:calc(50% - 5px);border-inline-end:none;border-block-end:none}.popover--open .popover__panel:not([popover])[data-placement=bottom]{transform:translateX(-50%) translateY(0)}.popover__panel:not([popover])[data-placement=bottom-start]{inset-block-start:calc(100% + 10px);inset-inline-start:0;transform:translateY(-4px)}.popover__panel:not([popover])[data-placement=bottom-start] .popover__arrow{inset-block-start:-6px;inset-inline-start:16px;border-inline-end:none;border-block-end:none}.popover--open .popover__panel:not([popover])[data-placement=bottom-start]{transform:translateY(0)}.popover__panel:not([popover])[data-placement=bottom-end]{inset-block-start:calc(100% + 10px);inset-inline-end:0;transform:translateY(-4px)}.popover__panel:not([popover])[data-placement=bottom-end] .popover__arrow{inset-block-start:-6px;inset-inline-end:16px;border-inline-end:none;border-block-end:none}.popover--open .popover__panel:not([popover])[data-placement=bottom-end]{transform:translateY(0)}.popover__panel:not([popover])[data-placement=top]{inset-block-end:calc(100% + 10px);inset-inline-start:50%;transform:translateX(-50%) translateY(4px)}.popover__panel:not([popover])[data-placement=top] .popover__arrow{inset-block-end:-6px;inset-inline-start:calc(50% - 5px);border-inline-start:none;border-block-start:none}.popover--open .popover__panel:not([popover])[data-placement=top]{transform:translateX(-50%) translateY(0)}.popover__panel:not([popover])[data-placement=top-start]{inset-block-end:calc(100% + 10px);inset-inline-start:0;transform:translateY(4px)}.popover__panel:not([popover])[data-placement=top-start] .popover__arrow{inset-block-end:-6px;inset-inline-start:16px;border-inline-start:none;border-block-start:none}.popover--open .popover__panel:not([popover])[data-placement=top-start]{transform:translateY(0)}.popover__panel:not([popover])[data-placement=top-end]{inset-block-end:calc(100% + 10px);inset-inline-end:0;transform:translateY(4px)}.popover__panel:not([popover])[data-placement=top-end] .popover__arrow{inset-block-end:-6px;inset-inline-end:16px;border-inline-start:none;border-block-start:none}.popover--open .popover__panel:not([popover])[data-placement=top-end]{transform:translateY(0)}.popover__panel:not([popover])[data-placement=left]{inset-inline-end:calc(100% + 10px);inset-block-start:50%;transform:translateY(-50%) translateX(4px)}.popover__panel:not([popover])[data-placement=left] .popover__arrow{inset-inline-end:-6px;inset-block-start:calc(50% - 5px);border-inline-start:none;border-block-end:none}.popover--open .popover__panel:not([popover])[data-placement=left]{transform:translateY(-50%) translateX(0)}.popover__panel:not([popover])[data-placement=right]{inset-inline-start:calc(100% + 10px);inset-block-start:50%;transform:translateY(-50%) translateX(-4px)}.popover__panel:not([popover])[data-placement=right] .popover__arrow{inset-inline-start:-6px;inset-block-start:calc(50% - 5px);border-inline-end:none;border-block-start:none}.popover--open .popover__panel:not([popover])[data-placement=right]{transform:translateY(-50%) translateX(0)}.popover__header{display:flex;align-items:center;justify-content:space-between;gap:.5rem;padding:.7rem .9rem;background-color:var(--fz-popover-header-bg, transparent);border-block-end:1px solid var(--fz-popover-divider-color, var(--fz-divider, #e5e7eb))}.popover__header--hidden{display:none}.popover__title{font-weight:700;font-size:.95rem;color:var(--fz-popover-title-color, var(--fz-text, #242424));line-height:1.3;min-inline-size:0}::slotted([slot=title]){margin:0;font-size:inherit;font-weight:inherit;color:inherit}.popover__close{display:none;align-items:center;justify-content:center;flex-shrink:0;min-inline-size:24px;min-block-size:24px;background:rgba(0,0,0,0);border:none;padding:.2em;border-radius:3px;cursor:pointer;color:var(--fz-popover-close-color, var(--fz-text-muted, #595959));line-height:1;transition:background-color .15s ease,color .15s ease}.popover__close:hover{background-color:var(--fz-surface-hover, rgba(0, 0, 0, 0.06));color:var(--fz-popover-title-color, var(--fz-text, #242424))}.popover__close:focus-visible{outline:2px solid var(--fz-popover-focus-color, var(--fz-focus-ring, #0d6e8a));outline-offset:1px}:host([closable]) .popover__close{display:inline-flex}.popover__body{padding:.85rem .9rem}.popover__body ::slotted(*:first-child){margin-block-start:0}.popover__body ::slotted(*:last-child){margin-block-end:0}.popover__footer{display:flex;align-items:center;justify-content:flex-end;gap:.5rem;padding:.65rem .9rem;background-color:var(--fz-popover-footer-bg, var(--fz-surface-subtle, #f8fafc));border-block-start:1px solid var(--fz-popover-divider-color, var(--fz-divider, #e5e7eb))}.popover__footer--empty{display:none}@media(prefers-reduced-motion: reduce){.popover__panel,.popover__close{transition:none}}@media(forced-colors: active){.popover__panel{border:1px solid CanvasText}}`, ""]);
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
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:block;inline-size:100%;box-sizing:border-box;font-family:inherit}:host([hidden]){display:none}*,*::before,*::after{box-sizing:border-box}@keyframes fz-progress-indeterminate{0%{transform:translateX(-100%)}100%{transform:translateX(300%)}}@keyframes fz-progress-stripes{from{background-position:1rem 0}to{background-position:0 0}}.progress{display:block;inline-size:100%}.progress__header{display:flex;align-items:baseline;justify-content:space-between;gap:.5rem;margin-block-end:.35rem;font-size:var(--fz-progress-label-size, 0.875rem);color:var(--fz-progress-label-color, var(--fz-text, #242424));line-height:1.3}.progress__header--empty{display:none}.progress__label{font-weight:500;min-inline-size:0}.progress__value{font-variant-numeric:tabular-nums;font-weight:600;color:var(--fz-progress-value-color, var(--fz-text-muted, #494949));white-space:nowrap;margin-inline-start:auto}.progress__value--empty{display:none}.progress__track{position:relative;inline-size:100%;block-size:var(--fz-progress-height, 10px);background-color:var(--fz-progress-track-bg, var(--fz-divider, #e5e7eb));border-radius:var(--fz-progress-border-radius, 999px);overflow:hidden;box-shadow:var(--fz-progress-box-shadow, none)}.progress__buffer{position:absolute;inset:0;inline-size:100%;background-color:var(--fz-progress-buffer-bg, rgba(33, 173, 211, 0.28));border-radius:inherit;transform-origin:left center;transform:scaleX(var(--_buffer-scale, 0));transition:transform .25s ease,background-color .25s ease}.progress__bar{position:relative;block-size:100%;inline-size:100%;background-color:var(--fz-progress-bar-bg, #21add3);color:var(--fz-progress-bar-text, #ffffff);border-radius:inherit;display:flex;align-items:center;justify-content:center;font-size:var(--fz-progress-inside-font-size, 0.72rem);font-weight:600;font-variant-numeric:tabular-nums;line-height:1;white-space:nowrap;overflow:hidden;transform-origin:left center;transform:scaleX(var(--_progress-scale, 0));transition:transform .25s ease,background-color .25s ease,color .25s ease}:host(:dir(rtl)) .progress__bar,:host(:dir(rtl)) .progress__buffer{transform-origin:right center}.progress__inside-value{padding-inline:.45em}.progress__inside-value--empty{display:none}.progress--indeterminate .progress__bar{inline-size:35%;transition:none;transform:none;animation:fz-progress-indeterminate 1.4s ease-in-out infinite}:host(:is([striped],.striped,.fz-progress--striped)) .progress__bar{background-image:linear-gradient(45deg, rgba(255, 255, 255, 0.22) 25%, transparent 25%, transparent 50%, rgba(255, 255, 255, 0.22) 50%, rgba(255, 255, 255, 0.22) 75%, transparent 75%, transparent);background-size:1rem 1rem}:host(:is([animated],.animated,.fz-progress--animated)) .progress__bar{animation:fz-progress-stripes .9s linear infinite}:host(:is([animated],.animated,.fz-progress--animated)) .progress--indeterminate .progress__bar{animation:fz-progress-indeterminate 1.4s ease-in-out infinite,fz-progress-stripes .9s linear infinite}@media(prefers-reduced-motion: reduce){.progress__bar,.progress__buffer{transition:none}:host(:is([animated],.animated,.fz-progress--animated)) .progress__bar{animation:none}.progress--indeterminate .progress__bar,:host(:is([animated],.animated,.fz-progress--animated)) .progress--indeterminate .progress__bar{animation:fz-progress-indeterminate 3.6s ease-in-out infinite}}@media(forced-colors: active){.progress__track{border:1px solid CanvasText}.progress__bar{background-color:Highlight}}`, ""]);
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
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:block;box-sizing:border-box;font-family:inherit;inline-size:var(--fz-skeleton-host-width, auto)}:host([hidden]){display:none}:host(:is([circle],[avatar],[button],[variant=circle],[variant=avatar],[variant=button])){display:inline-block;vertical-align:middle}*,*::before,*::after{box-sizing:border-box}@keyframes fz-skeleton-shimmer{from{transform:translateX(-100%)}to{transform:translateX(100%)}}@keyframes fz-skeleton-pulse{0%,100%{opacity:1}50%{opacity:.45}}.skeleton{display:block;inline-size:100%}.skeleton--hidden{display:none}.skeleton__bones{display:flex;flex-direction:column;gap:var(--fz-skeleton-gap, 0.55rem);inline-size:100%}.skeleton__bone{display:block;position:relative;overflow:hidden;background-color:var(--fz-skeleton-bg, color-mix(in oklab, var(--fz-text, #242424) 12%, transparent));border-radius:var(--fz-skeleton-border-radius, 4px)}@media(prefers-reduced-motion: no-preference){.skeleton[data-effect=shimmer] .skeleton__bone::after{content:"";position:absolute;inset:0;background-image:linear-gradient(90deg, transparent 0%, var(--fz-skeleton-sheen, color-mix(in oklab, var(--fz-surface, #ffffff) 48%, transparent)) 50%, transparent 100%);animation:fz-skeleton-shimmer var(--fz-skeleton-speed, 1.6s) linear infinite;pointer-events:none}.skeleton[data-effect=pulse] .skeleton__bone{animation:fz-skeleton-pulse var(--fz-skeleton-speed, 1.5s) ease-in-out infinite}}.skeleton[data-variant=text] .skeleton__bone{inline-size:var(--fz-skeleton-width, 100%);block-size:var(--fz-skeleton-line-height, 0.9rem)}.skeleton[data-variant=text] .skeleton__bone:not(:only-child):last-child{inline-size:var(--fz-skeleton-last-line-width, 65%)}.skeleton[data-variant=rect] .skeleton__bone{inline-size:var(--fz-skeleton-width, 100%);block-size:var(--fz-skeleton-height, 120px);aspect-ratio:var(--fz-skeleton-aspect-ratio, auto)}.skeleton[data-variant=circle] .skeleton__bone{inline-size:var(--fz-skeleton-width, var(--fz-skeleton-avatar-size, 40px));block-size:var(--fz-skeleton-height, var(--fz-skeleton-avatar-size, 40px));border-radius:50%}.skeleton[data-variant=button] .skeleton__bone{inline-size:var(--fz-skeleton-width, 96px);block-size:var(--fz-skeleton-height, var(--fz-skeleton-button-height, 34px));border-radius:var(--fz-skeleton-border-radius, 3px)}.skeleton__content{display:block}.skeleton__content--hidden{display:none}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}@media(forced-colors: active){.skeleton__bone{forced-color-adjust:none;background-color:GrayText;border:1px solid GrayText}}`, ""]);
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
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:inline-flex;align-items:center;vertical-align:middle;box-sizing:border-box;font-family:inherit;line-height:1}:host([hidden]){display:none}*,*::before,*::after{box-sizing:border-box}@keyframes fz-spinner-rotate{to{transform:rotate(360deg)}}@keyframes fz-spinner-dot{0%,80%,100%{opacity:.3;transform:scale(0.75)}40%{opacity:1;transform:scale(1)}}@keyframes fz-spinner-bar{0%,40%,100%{opacity:.35;transform:scaleY(0.45)}20%{opacity:1;transform:scaleY(1)}}.spinner{display:inline-flex;align-items:center;justify-content:center;gap:var(--fz-spinner-gap, 0.5em);color:var(--fz-spinner-color, #21add3)}:host(:is([stacked],[label-position=bottom])) .spinner{flex-direction:column}.spinner__visual{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0}.spinner__ring{width:var(--fz-spinner-size, 24px);height:var(--fz-spinner-size, 24px);animation:fz-spinner-rotate var(--fz-spinner-speed, 0.75s) linear infinite}.spinner__track{opacity:.22}.spinner__arc{stroke-dasharray:44 100;stroke-linecap:round}.spinner__dots{display:none;align-items:center;justify-content:center;gap:calc(var(--fz-spinner-size, 24px)*.2);height:var(--fz-spinner-size, 24px)}.spinner__dot{width:calc(var(--fz-spinner-size, 24px)*.28);height:calc(var(--fz-spinner-size, 24px)*.28);border-radius:50%;background-color:currentColor;animation:fz-spinner-dot calc(var(--fz-spinner-speed, 0.75s)*1.6) ease-in-out infinite both}.spinner__dot:nth-child(2){animation-delay:.16s}.spinner__dot:nth-child(3){animation-delay:.32s}.spinner__bars{display:none;align-items:center;justify-content:center;gap:calc(var(--fz-spinner-size, 24px)*.16);height:var(--fz-spinner-size, 24px)}.spinner__bar{width:max(2px,var(--fz-spinner-size, 24px)*.16);height:100%;border-radius:999px;background-color:currentColor;animation:fz-spinner-bar calc(var(--fz-spinner-speed, 0.75s)*1.5) ease-in-out infinite}.spinner__bar:nth-child(2){animation-delay:.12s}.spinner__bar:nth-child(3){animation-delay:.24s}.spinner[data-variant=dots] .spinner__ring{display:none}.spinner[data-variant=dots] .spinner__dots{display:inline-flex}.spinner[data-variant=bars] .spinner__ring{display:none}.spinner[data-variant=bars] .spinner__bars{display:inline-flex}.spinner__label{font-size:var(--fz-spinner-label-size, 0.9em);color:var(--fz-spinner-label-color, var(--fz-text-muted, #494949));line-height:1.3}.spinner__label--empty{display:none}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}@media(prefers-reduced-motion: reduce){.spinner__ring{animation-duration:2s}.spinner__dot,.spinner__bar{animation-duration:2.4s}}@media(forced-colors: active){.spinner{color:CanvasText}}`, ""]);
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
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:inline-flex;align-items:center;vertical-align:middle;box-sizing:border-box;font-family:inherit}:host([hidden]){display:none}*,*::before,*::after{box-sizing:border-box}@keyframes fz-switch-spin{to{transform:rotate(360deg)}}.switch{display:inline-flex;align-items:center;gap:var(--fz-switch-gap, 0.6em);cursor:pointer;user-select:none;font-size:var(--fz-switch-font-size, 0.875rem);color:var(--fz-switch-label-color, var(--fz-text, #242424));line-height:1.4}:host(:is([label-left],[label-position=left])) .switch{flex-direction:row-reverse}:host(:is([disabled],:state(disabled))) .switch,.switch--disabled{cursor:not-allowed;opacity:.55}:host([readonly]) .switch{cursor:default}.switch__control{position:relative;display:inline-flex;align-items:center;justify-content:space-between;margin:0;padding-block:0;padding-inline:calc(var(--fz-switch-inset, 2px) + 4px);inline-size:var(--fz-switch-width, 42px);block-size:var(--fz-switch-height, 24px);border:1px solid var(--fz-switch-off-border, #94a3b8);border-radius:var(--fz-switch-radius, 999px);background-color:var(--fz-switch-off-bg, #cbd5e1);box-shadow:var(--fz-switch-box-shadow, none);cursor:inherit;flex-shrink:0;font-family:inherit;color:var(--fz-switch-off-text, #334155);transition:background-color .18s ease,border-color .18s ease,box-shadow .18s ease}.switch__control:focus-visible{outline:2px solid var(--fz-form-focus-ring, color-mix(in oklab, var(--fz-switch-focus-color, var(--fz-focus-ring, #0d6e8a)) 25%, transparent));outline-offset:1px}.switch__control[aria-checked=true]{background-color:var(--fz-switch-on-bg, #21add3);border-color:var(--fz-switch-on-bg, #21add3);color:var(--fz-switch-on-text, #ffffff)}.switch__control[aria-checked=true] .switch__thumb{transform:translateX(calc(var(--fz-switch-width, 42px) - var(--fz-switch-height, 24px)))}.switch__control[aria-checked=true] .switch__track-on{opacity:1}.switch__control[aria-checked=true] .switch__track-off{opacity:0}.switch__control:dir(rtl)[aria-checked=true] .switch__thumb{transform:translateX(calc((var(--fz-switch-width, 42px) - var(--fz-switch-height, 24px)) * -1))}.switch__track-on,.switch__track-off{font-size:.65em;font-weight:700;letter-spacing:.03em;line-height:1;text-transform:uppercase;pointer-events:none;transition:opacity .15s ease}.switch__track-on{opacity:0}.switch__track-off{opacity:1;margin-inline-start:auto}.switch__thumb{position:absolute;inset-block-start:var(--fz-switch-inset, 2px);inset-inline-start:var(--fz-switch-inset, 2px);inline-size:calc(var(--fz-switch-height, 24px) - var(--fz-switch-inset, 2px)*2 - 2px);block-size:calc(var(--fz-switch-height, 24px) - var(--fz-switch-inset, 2px)*2 - 2px);border-radius:var(--fz-switch-thumb-radius, 999px);background-color:var(--fz-switch-thumb-bg, #ffffff);box-shadow:var(--fz-switch-thumb-shadow, 0 1px 3px rgba(0, 0, 0, 0.25));display:inline-flex;align-items:center;justify-content:center;transition:transform .18s ease;pointer-events:none}.switch__spinner{display:none;inline-size:65%;block-size:65%;border-radius:50%;border:2px solid rgba(0,0,0,.15);border-block-start-color:var(--fz-switch-on-bg, #21add3);animation:fz-switch-spin .7s linear infinite}:host([loading]) .switch{cursor:wait}:host([loading]) .switch__spinner{display:block}.switch__label{display:inline-flex;align-items:center}.switch__label--empty{display:none}@media(prefers-reduced-motion: reduce){.switch__control,.switch__thumb,.switch__track-on,.switch__track-off{transition:none}.switch__spinner{animation-duration:1.5s}}@media(forced-colors: active){.switch__control{border:1px solid ButtonText}.switch__control[aria-checked=true]{background-color:Highlight;border-color:Highlight}.switch__thumb{background-color:ButtonFace;border:1px solid ButtonText}.switch__control:focus-visible{outline:2px solid Highlight}}`, ""]);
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
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:block;box-sizing:border-box;font-family:inherit;padding:0;margin:0;border:0}:host([hidden]:not([hidden=until-found])){display:none}:host(:focus-visible){outline:2px solid var(--fz-tabs-focus-color, var(--fz-focus-ring, #0d6e8a));outline-offset:2px;border-radius:3px}@keyframes fz-tab-panel-in{from{opacity:0}to{opacity:1}}:host([active]:not([hidden])){animation:fz-tab-panel-in .15s ease-out}@media(prefers-reduced-motion: reduce){:host([active]:not([hidden])){animation:none}}`, ""]);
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
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;box-sizing:border-box;cursor:pointer;user-select:none;position:relative;z-index:1;font-family:inherit;font-size:var(--fz-tabs-font-size, 0.875rem);font-weight:var(--fz-tabs-font-weight, 500);line-height:var(--fz-tabs-line-height, 1.4);color:var(--fz-tabs-tab-color, var(--fz-text-muted, #595959));background:rgba(0,0,0,0);padding:var(--fz-tabs-tab-padding, 0.6em 1em);border:1px solid rgba(0,0,0,0);border-start-start-radius:var(--fz-tabs-border-radius, 3px);border-start-end-radius:var(--fz-tabs-border-radius, 3px);white-space:nowrap;transition:color .15s ease,background-color .15s ease,border-color .15s ease}:host:focus-visible{outline:2px solid var(--fz-tabs-focus-color, var(--fz-focus-ring, #0d6e8a));outline-offset:-2px;z-index:2}:host:hover:not([disabled]):not([aria-disabled=true]){color:var(--fz-tabs-tab-hover-color, var(--fz-text, #242424));background-color:var(--fz-tabs-tab-hover-bg, color-mix(in oklab, var(--fz-accent, #198fb0) 8%, transparent))}:host([hidden]){display:none}:host(:is([disabled],[aria-disabled=true])){color:var(--fz-tabs-tab-disabled-color, var(--fz-text-muted, #929292));cursor:not-allowed;pointer-events:none;opacity:.55}:host([data-stretch]){flex:1 1 0}*,*::before,*::after{box-sizing:border-box}.tab{display:inline-flex;align-items:center;justify-content:center;gap:.45em;min-inline-size:0}.tab__icon,.tab__badge{display:inline-flex;align-items:center;justify-content:center;line-height:1}.tab__icon--empty,.tab__badge--empty{display:none}.tab__label{display:inline-flex;align-items:center;min-inline-size:0}::slotted([slot=icon]){display:inline-flex;align-items:center;font-size:1.15em;line-height:1}::slotted([slot=badge]){display:inline-flex;align-items:center;font-size:.78em;font-weight:600;padding:.1em .45em;border-radius:999px;background-color:var(--fz-tabs-badge-bg, var(--fz-surface-hover, rgba(0, 0, 0, 0.08)));color:inherit;line-height:1.3}.tab__close{display:none;align-items:center;justify-content:center;padding:.15em;margin-inline-start:.15em;border:none;background:rgba(0,0,0,0);color:inherit;opacity:.7;border-radius:3px;cursor:pointer;line-height:1;transition:opacity .15s ease,background-color .15s ease}.tab__close:hover{opacity:1;background-color:var(--fz-surface-hover, rgba(0, 0, 0, 0.08))}.tab__close:focus-visible{opacity:1;outline:2px solid var(--fz-tabs-focus-color, var(--fz-focus-ring, #0d6e8a));outline-offset:1px}.tab__close svg{display:block}:host([closable]:not([disabled]):not([aria-disabled=true])) .tab__close{display:inline-flex}:host(:is([active],[aria-selected=true])){background-color:var(--fz-tabs-panel-bg, var(--fz-surface, #ffffff));color:var(--fz-tabs-active-color, light-dark(#167a96, #7dd3fc));font-weight:var(--fz-tabs-active-weight, 600);border-color:var(--fz-tabs-border-color, var(--fz-border-subtle, #dbdbdb));border-block-end-color:var(--fz-tabs-panel-bg, var(--fz-surface, #ffffff))}:host(:is([active],[aria-selected=true]):hover:not([disabled]):not([aria-disabled=true])){background-color:var(--fz-tabs-panel-bg, var(--fz-surface, #ffffff));color:var(--fz-tabs-active-color, light-dark(#167a96, #7dd3fc))}:host([data-orientation=vertical]){justify-content:flex-start;border:1px solid rgba(0,0,0,0);border-radius:0;border-start-start-radius:var(--fz-tabs-border-radius, 3px);border-end-start-radius:var(--fz-tabs-border-radius, 3px)}:host([data-orientation=vertical]:is([active],[aria-selected=true])){background-color:var(--fz-tabs-panel-bg, var(--fz-surface, #ffffff));color:var(--fz-tabs-active-color, light-dark(#167a96, #7dd3fc));font-weight:var(--fz-tabs-active-weight, 600);border-color:var(--fz-tabs-border-color, var(--fz-border-subtle, #dbdbdb));border-inline-end-color:var(--fz-tabs-panel-bg, var(--fz-surface, #ffffff))}:host([data-orientation=vertical]:is([active],[aria-selected=true]):hover:not([disabled]):not([aria-disabled=true])){background-color:var(--fz-tabs-panel-bg, var(--fz-surface, #ffffff));color:var(--fz-tabs-active-color, light-dark(#167a96, #7dd3fc))}:host([data-variant=pills]){border:none;border-radius:var(--fz-tabs-pill-radius, 999px)}:host([data-variant=pills]:hover:not([disabled]):not([aria-disabled=true]):not([active]):not([aria-selected=true])){color:var(--fz-tabs-tab-hover-color, var(--fz-text, #242424));background-color:var(--fz-tabs-pill-hover-bg, color-mix(in oklab, var(--fz-accent, #198fb0) 14%, transparent))}:host([data-variant=pills]:is([active],[aria-selected=true])){background-color:var(--fz-tabs-pill-active-bg, #21add3);color:var(--fz-tabs-pill-active-color, #ffffff);font-weight:var(--fz-tabs-active-weight, 600)}:host([data-variant=pills]:is([active],[aria-selected=true]):hover:not([disabled]):not([aria-disabled=true])){background-color:var(--fz-tabs-pill-active-bg, #21add3);color:var(--fz-tabs-pill-active-color, #ffffff);filter:brightness(0.94)}:host([data-variant=pills][data-orientation=vertical]){justify-content:flex-start;border-radius:var(--fz-tabs-border-radius, 3px)}@container (inline-size < 32.5rem){:host([data-orientation=vertical]){justify-content:center;border:1px solid rgba(0,0,0,0);border-radius:0;border-start-start-radius:var(--fz-tabs-border-radius, 3px);border-start-end-radius:var(--fz-tabs-border-radius, 3px)}:host([data-orientation=vertical]:is([active],[aria-selected=true])){border-color:var(--fz-tabs-border-color, var(--fz-border-subtle, #dbdbdb));border-block-end-color:var(--fz-tabs-panel-bg, var(--fz-surface, #ffffff));background-color:var(--fz-tabs-panel-bg, var(--fz-surface, #ffffff))}:host([data-variant=pills][data-orientation=vertical]){border:none;border-radius:var(--fz-tabs-pill-radius, 999px)}:host([data-variant=pills][data-orientation=vertical]:is([active],[aria-selected=true])){background-color:var(--fz-tabs-pill-active-bg, #21add3);color:var(--fz-tabs-pill-active-color, #ffffff)}}@media(prefers-reduced-motion: reduce){:host,.tab__close{transition:none}}@media(forced-colors: active){:host(:is([active],[aria-selected=true])){outline:2px solid Highlight;outline-offset:-2px;border-color:Highlight}}`, ""]);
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
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:block;box-sizing:border-box;font-family:inherit;container-type:inline-size}:host([hidden]){display:none}*,*::before,*::after{box-sizing:border-box}.tabs{display:flex;flex-direction:column;inline-size:100%}.tabs__list{display:flex;flex-direction:row;align-items:flex-end;gap:var(--fz-tabs-gap, 0.25rem);position:relative;overflow-x:auto;scrollbar-width:thin}.tabs__list::after{content:"";position:absolute;inset-inline:0;inset-block-end:0;block-size:1px;background-color:var(--fz-tabs-border-color, var(--fz-border-subtle, #dbdbdb));z-index:0;pointer-events:none}.tabs__panels{display:block;flex:1 1 auto;min-inline-size:0;border:1px solid var(--fz-tabs-border-color, var(--fz-border-subtle, #dbdbdb));border-block-start:none;border-end-start-radius:var(--fz-tabs-border-radius, 3px);border-end-end-radius:var(--fz-tabs-border-radius, 3px);background-color:var(--fz-tabs-panel-bg, var(--fz-surface, #ffffff));box-shadow:var(--fz-tabs-box-shadow, none);padding:var(--fz-tabs-panel-padding, 1.25rem)}.tabs__panels--empty{display:none}:host(:is([centered],[align=center],.centered,.fz-tabs--centered)) .tabs__list{justify-content:center}:host(:is([end],[align=end],.end,.fz-tabs--end)) .tabs__list{justify-content:flex-end}:host(:is([stretch],[justified],[full-width],.stretch,.justified,.fz-tabs--stretch)) .tabs__list{gap:var(--fz-tabs-gap, 0)}:host(:is([pills],[variant=pills],.pills,.fz-tabs--pills)) .tabs__list{align-items:stretch;gap:var(--fz-tabs-gap, 0.35rem)}:host(:is([pills],[variant=pills],.pills,.fz-tabs--pills)) .tabs__list::after{display:none}:host(:is([pills],[variant=pills],.pills,.fz-tabs--pills)) .tabs__panels{border:none;border-radius:0;background-color:rgba(0,0,0,0);box-shadow:none;padding:var(--fz-tabs-pills-panel-padding, 1rem 0)}:host(:is([vertical],[orientation=vertical],.vertical,.fz-tabs--vertical)) .tabs{flex-direction:row;align-items:stretch;gap:0}:host(:is([vertical],[orientation=vertical],.vertical,.fz-tabs--vertical)) .tabs__list{flex-direction:column;align-items:stretch;flex-shrink:0;overflow-x:visible;overflow-y:auto;min-inline-size:var(--fz-tabs-vertical-list-width, 160px)}:host(:is([vertical],[orientation=vertical],.vertical,.fz-tabs--vertical)) .tabs__list::after{inset-inline-start:auto;inset-block:0;inset-inline-end:0;inline-size:1px;block-size:auto}:host(:is([vertical],[orientation=vertical],.vertical,.fz-tabs--vertical)) .tabs__panels{border:1px solid var(--fz-tabs-border-color, var(--fz-border-subtle, #dbdbdb));border-inline-start:none;border-radius:0;border-start-end-radius:var(--fz-tabs-border-radius, 3px);border-end-end-radius:var(--fz-tabs-border-radius, 3px);padding:var(--fz-tabs-panel-padding, 1.25rem)}:host(:is([vertical],[orientation=vertical],.vertical,.fz-tabs--vertical):is([pills],[variant=pills],.pills,.fz-tabs--pills)) .tabs{gap:var(--fz-tabs-vertical-gap, 1.25rem)}:host(:is([vertical],[orientation=vertical],.vertical,.fz-tabs--vertical):is([pills],[variant=pills],.pills,.fz-tabs--pills)) .tabs__list::after{display:none}:host(:is([vertical],[orientation=vertical],.vertical,.fz-tabs--vertical):is([pills],[variant=pills],.pills,.fz-tabs--pills)) .tabs__panels{border:none;border-radius:0;background-color:rgba(0,0,0,0);box-shadow:none;padding:var(--fz-tabs-vertical-panel-padding, 0.25rem 0)}@supports(position-anchor: --fz-active-tab){:host(:not([pills]):not([variant=pills]):not(.pills):not(.fz-tabs--pills):not([vertical]):not([orientation=vertical]):not(.vertical):not(.fz-tabs--vertical)) ::slotted(fz-tab[aria-selected=true]){anchor-name:--fz-active-tab}:host(:not([pills]):not([variant=pills]):not(.pills):not(.fz-tabs--pills):not([vertical]):not([orientation=vertical]):not(.vertical):not(.fz-tabs--vertical)) .tabs__list::before{content:"";position:absolute;position-anchor:--fz-active-tab;inset-block-start:anchor(self-start);inset-inline-start:anchor(self-start);inset-inline-end:anchor(self-end);block-size:2px;background-color:var(--fz-tabs-focus-color, var(--fz-accent, #198fb0));z-index:3;pointer-events:none}@media(prefers-reduced-motion: no-preference){:host(:not([pills]):not([variant=pills]):not(.pills):not(.fz-tabs--pills):not([vertical]):not([orientation=vertical]):not(.vertical):not(.fz-tabs--vertical)) .tabs__list::before{transition:inset .2s ease}}@media(forced-colors: active){:host(:not([pills]):not([variant=pills]):not(.pills):not(.fz-tabs--pills):not([vertical]):not([orientation=vertical]):not(.vertical):not(.fz-tabs--vertical)) .tabs__list::before{background-color:Highlight}}}@container (inline-size < 32.5rem){:host(:is([vertical],[orientation=vertical],.vertical,.fz-tabs--vertical)) .tabs{flex-direction:column}:host(:is([vertical],[orientation=vertical],.vertical,.fz-tabs--vertical)) .tabs__list{flex-direction:row;align-items:flex-end;overflow-x:auto;min-inline-size:0}:host(:is([vertical],[orientation=vertical],.vertical,.fz-tabs--vertical)) .tabs__list::after{inset-inline:0;inset-block-start:auto;inset-block-end:0;inline-size:auto;block-size:1px}:host(:is([vertical],[orientation=vertical],.vertical,.fz-tabs--vertical)) .tabs__panels{border-inline-start:1px solid var(--fz-tabs-border-color, var(--fz-border-subtle, #dbdbdb));border-block-start:none;border-radius:0;border-end-start-radius:var(--fz-tabs-border-radius, 3px);border-end-end-radius:var(--fz-tabs-border-radius, 3px)}:host(:is([vertical],[orientation=vertical],.vertical,.fz-tabs--vertical):is([pills],[variant=pills],.pills,.fz-tabs--pills)) .tabs{gap:0}:host(:is([vertical],[orientation=vertical],.vertical,.fz-tabs--vertical):is([pills],[variant=pills],.pills,.fz-tabs--pills)) .tabs__list{align-items:stretch}:host(:is([vertical],[orientation=vertical],.vertical,.fz-tabs--vertical):is([pills],[variant=pills],.pills,.fz-tabs--pills)) .tabs__list::after{display:none}:host(:is([vertical],[orientation=vertical],.vertical,.fz-tabs--vertical):is([pills],[variant=pills],.pills,.fz-tabs--pills)) .tabs__panels{border:none;border-radius:0;padding:var(--fz-tabs-pills-panel-padding, 1rem 0)}}@media(forced-colors: active){.tabs__panels{border-color:CanvasText}.tabs__list::after{background-color:CanvasText}}`, ""]);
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
___CSS_LOADER_EXPORT___.push([module.id, `:host{display:inline-flex;position:relative;vertical-align:middle;box-sizing:border-box;font-family:inherit}:host([hidden]){display:none}*,*::before,*::after{box-sizing:border-box}.tooltip{position:relative;display:inline-flex;align-items:center}.tooltip__trigger{display:inline-flex;align-items:center}.tooltip__bubble{pointer-events:none;opacity:0;inline-size:max-content;max-inline-size:var(--fz-tooltip-max-width, 240px);padding:var(--fz-tooltip-padding, 0.4em 0.7em);font-size:var(--fz-tooltip-font-size, 0.75rem);font-weight:var(--fz-tooltip-font-weight, 500);line-height:1.35;text-align:center;background-color:var(--fz-tooltip-bg, #1e293b);color:var(--fz-tooltip-color, #ffffff);border:1px solid var(--fz-tooltip-border-color, transparent);border-radius:var(--fz-tooltip-border-radius, 4px);box-shadow:var(--fz-tooltip-box-shadow, 3.6px 3.6px 12px rgba(0, 0, 0, 0.2));overflow:visible;transition-property:opacity,transform,display,overlay;transition-duration:.14s;transition-timing-function:ease-out;transition-behavior:allow-discrete}.tooltip__bubble:not([popover]){position:absolute;z-index:var(--fz-tooltip-z-index, 1100);visibility:hidden}.tooltip--open .tooltip__bubble:not([popover]){opacity:1;visibility:visible;pointer-events:auto}.tooltip__bubble[popover]{display:none;margin:0}.tooltip__bubble[popover]:popover-open{display:block;opacity:1;pointer-events:auto}@starting-style{.tooltip__bubble[popover]:popover-open{opacity:0}}.tooltip__arrow{position:absolute;inline-size:8px;block-size:8px;background-color:var(--fz-tooltip-bg, #1e293b);border:1px solid var(--fz-tooltip-border-color, transparent);transform:rotate(45deg)}:host([no-arrow]) .tooltip__arrow{display:none}.tooltip__bubble[popover] .tooltip__arrow{display:none}@supports(position-area: block-end) and (anchor-name: --a){.tooltip__trigger{anchor-name:--fz-tooltip-anchor}.tooltip__bubble[popover]{position-anchor:--fz-tooltip-anchor;inset:auto;margin:0;position-try-fallbacks:flip-block,flip-inline}.tooltip__bubble[popover][data-placement=top]{position-area:block-start center;margin-block-end:8px}.tooltip__bubble[popover][data-placement=bottom]{position-area:block-end center;margin-block-start:8px}.tooltip__bubble[popover][data-placement=left]{position-area:inline-start center;margin-inline-end:8px}.tooltip__bubble[popover][data-placement=right]{position-area:inline-end center;margin-inline-start:8px}}@supports(container-type: anchored){.tooltip__bubble[popover]{container-type:anchored}.tooltip__bubble[popover] .tooltip__arrow{display:block}.tooltip__bubble[popover][data-placement=top] .tooltip__arrow{inset-block-end:-5px;inset-inline-start:calc(50% - 4px);border-block-start:none;border-inline-start:none}.tooltip__bubble[popover][data-placement=bottom] .tooltip__arrow{inset-block-start:-5px;inset-inline-start:calc(50% - 4px);border-block-end:none;border-inline-end:none}.tooltip__bubble[popover][data-placement=left] .tooltip__arrow{inset-inline-end:-5px;inset-block-start:calc(50% - 4px);border-block-end:none;border-inline-start:none}.tooltip__bubble[popover][data-placement=right] .tooltip__arrow{inset-inline-start:-5px;inset-block-start:calc(50% - 4px);border-block-start:none;border-inline-end:none}}.tooltip__bubble:not([popover])[data-placement=top]{inset-block-end:calc(100% + 8px);inset-inline-start:50%;transform:translateX(-50%) translateY(4px)}.tooltip__bubble:not([popover])[data-placement=top] .tooltip__arrow{inset-block-end:-5px;inset-inline-start:calc(50% - 4px);border-block-start:none;border-inline-start:none}.tooltip--open .tooltip__bubble:not([popover])[data-placement=top]{transform:translateX(-50%) translateY(0)}.tooltip__bubble:not([popover])[data-placement=bottom]{inset-block-start:calc(100% + 8px);inset-inline-start:50%;transform:translateX(-50%) translateY(-4px)}.tooltip__bubble:not([popover])[data-placement=bottom] .tooltip__arrow{inset-block-start:-5px;inset-inline-start:calc(50% - 4px);border-block-end:none;border-inline-end:none}.tooltip--open .tooltip__bubble:not([popover])[data-placement=bottom]{transform:translateX(-50%) translateY(0)}.tooltip__bubble:not([popover])[data-placement=left]{inset-inline-end:calc(100% + 8px);inset-block-start:50%;transform:translateY(-50%) translateX(4px)}.tooltip__bubble:not([popover])[data-placement=left] .tooltip__arrow{inset-inline-end:-5px;inset-block-start:calc(50% - 4px);border-block-end:none;border-inline-start:none}.tooltip--open .tooltip__bubble:not([popover])[data-placement=left]{transform:translateY(-50%) translateX(0)}.tooltip__bubble:not([popover])[data-placement=right]{inset-inline-start:calc(100% + 8px);inset-block-start:50%;transform:translateY(-50%) translateX(-4px)}.tooltip__bubble:not([popover])[data-placement=right] .tooltip__arrow{inset-inline-start:-5px;inset-block-start:calc(50% - 4px);border-block-start:none;border-inline-end:none}.tooltip--open .tooltip__bubble:not([popover])[data-placement=right]{transform:translateY(-50%) translateX(0)}@media(prefers-reduced-motion: reduce){.tooltip__bubble{transition:none}}@media(forced-colors: active){.tooltip__bubble{border:1px solid CanvasText}}`, ""]);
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

/***/ 1845
(module, __unused_webpack_exports, __webpack_require__) {


        var result = __webpack_require__(801);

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
  ButtonGroupComponent: () => (/* reexport */ ButtonGroupComponent),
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
  enhanceFormValidation: () => (/* reexport */ enhanceFormValidation),
  initialize: () => (/* binding */ initialize),
  notify: () => (/* reexport */ notify),
  setSafeHTML: () => (/* reexport */ setSafeHTML)
});

// EXTERNAL MODULE: ./js/components/cards/cards.css
var cards = __webpack_require__(4732);
;// ./js/utils/shadow.js
let _topLayerTransitionSupported = null;
let _popoverHintSupported = null;

/**
 * Create and cache a constructable CSSStyleSheet for Shadow DOM adoption.
 * Returns null in environments that do not support constructable stylesheets.
 *
 * @param {string} cssText
 * @returns {CSSStyleSheet | null}
 */
function createStyleSheet(cssText) {
    if (
        typeof CSSStyleSheet === 'function' &&
        'replaceSync' in CSSStyleSheet.prototype &&
        typeof Document !== 'undefined' &&
        'adoptedStyleSheets' in Document.prototype
    ) {
        try {
            const sheet = new CSSStyleSheet();
            sheet.replaceSync(cssText);
            return sheet;
        } catch {
            return null;
        }
    }
    return null;
}

/**
 * Create a reusable <template> element parsed once at module scope.
 * Returns a lazy accessor compatible with SSR (where document may be absent).
 *
 * @param {string} html
 * @returns {() => HTMLTemplateElement}
 */
function createTemplate(html) {
    let cached = null;
    return () => {
        if (!cached) {
            cached = document.createElement('template');
            cached.innerHTML = html;
        }
        return cached;
    };
}

/**
 * Attach an open Shadow DOM root, adopt the shared stylesheet (or fall back
 * to a <style> element), and clone the pre-parsed template content.
 *
 * @param {HTMLElement} host
 * @param {Object} options
 * @param {HTMLTemplateElement | (() => HTMLTemplateElement)} options.template
 * @param {CSSStyleSheet | null} [options.sheet]
 * @param {string} [options.cssText]
 * @param {boolean} [options.delegatesFocus=false]
 * @returns {ShadowRoot}
 */
function attachComponentShadow(host, { template, sheet = null, cssText = '', delegatesFocus = false }) {
    const shadow = host.attachShadow({ mode: 'open', delegatesFocus });
    if (sheet && 'adoptedStyleSheets' in shadow) {
        shadow.adoptedStyleSheets = [sheet];
    } else if (cssText) {
        const styleEl = document.createElement('style');
        styleEl.textContent = cssText;
        shadow.appendChild(styleEl);
    }
    const tpl = typeof template === 'function' ? template() : template;
    shadow.appendChild(tpl.content.cloneNode(true));
    return shadow;
}

/**
 * Feature probe for native top-layer exit transitions (`overlay: auto` +
 * discrete `display` transition). Guards Firefox bug 1882408 where
 * `allow-discrete` parses cleanly without actually transitioning `display`.
 *
 * @returns {boolean}
 */
function canTransitionTopLayer() {
    if (_topLayerTransitionSupported !== null) return _topLayerTransitionSupported;
    if (typeof document === 'undefined' || typeof CSS === 'undefined' || !CSS.supports?.('overlay', 'auto')) {
        _topLayerTransitionSupported = false;
        return false;
    }
    const parent = document.body || document.documentElement;
    if (!parent) return false;

    const probe = document.createElement('div');
    probe.style.cssText = 'position:fixed;visibility:hidden;pointer-events:none;transition:display 1s allow-discrete !important;display:block;';
    parent.appendChild(probe);
    try {
        // Force style flush
        getComputedStyle(probe).display;
        probe.style.display = 'none';
        _topLayerTransitionSupported = getComputedStyle(probe).display === 'block';
    } catch {
        _topLayerTransitionSupported = false;
    } finally {
        probe.remove();
    }
    return _topLayerTransitionSupported;
}

/**
 * Whether the browser supports the native Popover API.
 *
 * @returns {boolean}
 */
function supportsPopover() {
    return typeof HTMLElement !== 'undefined' && 'showPopover' in HTMLElement.prototype;
}

/**
 * Whether the browser supports `popover="hint"`.
 *
 * @returns {boolean}
 */
function supportsPopoverHint() {
    if (_popoverHintSupported !== null) return _popoverHintSupported;
    if (!supportsPopover() || typeof document === 'undefined') {
        _popoverHintSupported = false;
        return false;
    }
    const probe = document.createElement('div');
    probe.setAttribute('popover', 'hint');
    _popoverHintSupported = probe.popover === 'hint';
    return _popoverHintSupported;
}

/**
 * Whether the browser supports CSS Anchor Positioning (`position-area` & `anchor-name`).
 *
 * @returns {boolean}
 */
function supportsAnchorPositioning() {
    return (
        typeof CSS !== 'undefined' &&
        typeof CSS.supports === 'function' &&
        CSS.supports('position-area: block-end') &&
        CSS.supports('anchor-name: --a')
    );
}

/**
 * Lightweight zero-dependency fallback positioning helper for top-layer
 * popovers when CSS Anchor Positioning is not supported.
 * Computes viewport-clamped `position: fixed` coordinates with axis flipping.
 *
 * @param {Element} triggerEl
 * @param {HTMLElement} panelEl
 * @param {string} [placement='bottom']
 * @param {number} [offset=8]
 * @param {Object} [options]
 * @param {boolean} [options.matchWidth=false]
 */
function positionFloatingFallback(triggerEl, panelEl, placement = 'bottom', offset = 8, { matchWidth = false } = {}) {
    if (!triggerEl || !panelEl || typeof window === 'undefined') return;
    const margin = 8;
    const triggerRect = triggerEl.getBoundingClientRect();
    if (matchWidth) {
        panelEl.style.minWidth = `${Math.round(triggerRect.width)}px`;
    }

    const panelRect = panelEl.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const pw = panelRect.width;
    const ph = panelRect.height;

    const isRtl = getComputedStyle(triggerEl).direction === 'rtl';
    let top = 0;
    let left = 0;

    const calcTopBottom = (side) => {
        if (side === 'top') return triggerRect.top - ph - offset;
        return triggerRect.bottom + offset;
    };

    const calcStartEnd = (align) => {
        if (align === 'start') {
            return isRtl ? triggerRect.right - pw : triggerRect.left;
        }
        if (align === 'end') {
            return isRtl ? triggerRect.left : triggerRect.right - pw;
        }
        return triggerRect.left + (triggerRect.width - pw) / 2;
    };

    if (placement.startsWith('top')) {
        const align = placement === 'top-start' ? 'start' : placement === 'top-end' ? 'end' : 'center';
        top = calcTopBottom('top');
        if (top < margin && triggerRect.bottom + offset + ph <= vh - margin) {
            top = calcTopBottom('bottom');
        }
        left = calcStartEnd(align);
    } else if (placement.startsWith('bottom')) {
        const align = placement === 'bottom-start' ? 'start' : placement === 'bottom-end' ? 'end' : 'center';
        top = calcTopBottom('bottom');
        if (top + ph > vh - margin && triggerRect.top - ph - offset >= margin) {
            top = calcTopBottom('top');
        }
        left = calcStartEnd(align);
    } else if (placement === 'left') {
        left = triggerRect.left - pw - offset;
        if (left < margin && triggerRect.right + offset + pw <= vw - margin) {
            left = triggerRect.right + offset;
        }
        top = triggerRect.top + (triggerRect.height - ph) / 2;
    } else if (placement === 'right') {
        left = triggerRect.right + offset;
        if (left + pw > vw - margin && triggerRect.left - pw - offset >= margin) {
            left = triggerRect.left - pw - offset;
        }
        top = triggerRect.top + (triggerRect.height - ph) / 2;
    } else {
        top = calcTopBottom('bottom');
        left = calcStartEnd('center');
    }

    // Clamp to viewport
    const maxLeft = Math.max(margin, vw - pw - margin);
    const maxTop = Math.max(margin, vh - ph - margin);
    left = Math.min(Math.max(margin, left), maxLeft);
    top = Math.min(Math.max(margin, top), maxTop);

    panelEl.style.position = 'fixed';
    panelEl.style.inset = 'auto';
    panelEl.style.margin = '0';
    panelEl.style.left = `${Math.round(left)}px`;
    panelEl.style.top = `${Math.round(top)}px`;
}

/**
 * Helper to clear fallback inline positioning styles so CSS Anchor Positioning
 * or normal CSS rules take over cleanly.
 *
 * @param {HTMLElement} panelEl
 */
function clearFloatingFallback(panelEl) {
    if (!panelEl) return;
    panelEl.style.position = '';
    panelEl.style.inset = '';
    panelEl.style.margin = '';
    panelEl.style.left = '';
    panelEl.style.top = '';
    panelEl.style.minWidth = '';
}

;// ./js/components/cards/cards.js



const sheet = createStyleSheet(cards);
const getTemplate = createTemplate(`
    <article class="card" part="card">
        <div class="card__image" part="image">
            <slot name="image"></slot>
        </div>
        <div class="card__body" part="body">
            <header class="card__header card__header--empty" part="header">
                <slot name="title"></slot>
            </header>
            <div class="card__content">
                <slot></slot>
            </div>
            <footer class="card__footer card__footer--empty" part="footer">
                <slot name="footer"></slot>
            </footer>
        </div>
    </article>
`);

function hasAssignedContent(slot) {
    if (!slot) return false;
    return slot.assignedNodes({ flatten: true }).some((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) return true;
        if (node.nodeType === Node.TEXT_NODE) return node.textContent.trim().length > 0;
        return false;
    });
}

class CardComponent extends HTMLElement {
    #imageWrap;
    #headerWrap;
    #footerWrap;
    #imageSlot;
    #titleSlot;
    #footerSlot;

    constructor() {
        super();
        const shadow = attachComponentShadow(this, {
            template: getTemplate,
            sheet,
            cssText: cards
        });

        this.#imageWrap = shadow.querySelector('.card__image');
        this.#headerWrap = shadow.querySelector('.card__header');
        this.#footerWrap = shadow.querySelector('.card__footer');
        this.#imageSlot = shadow.querySelector('slot[name="image"]');
        this.#titleSlot = shadow.querySelector('slot[name="title"]');
        this.#footerSlot = shadow.querySelector('slot[name="footer"]');

        this.#imageSlot.addEventListener('slotchange', () => this.#syncSlots());
        this.#titleSlot.addEventListener('slotchange', () => this.#syncSlots());
        this.#footerSlot.addEventListener('slotchange', () => this.#syncSlots());
        this.#syncSlots();
    }

    #syncSlots() {
        const hasImage = hasAssignedContent(this.#imageSlot);
        const hasTitle = hasAssignedContent(this.#titleSlot);
        const hasFooter = hasAssignedContent(this.#footerSlot);

        this.#imageWrap.classList.toggle('card__image--empty', !hasImage);
        this.#headerWrap.classList.toggle('card__header--empty', !hasTitle);
        this.#footerWrap.classList.toggle('card__footer--empty', !hasFooter);
    }
}

// EXTERNAL MODULE: ./js/components/dropdown/dropdown.scss
var dropdown = __webpack_require__(3319);
;// ./js/components/dropdown/dropdown.js



const dropdown_sheet = createStyleSheet(dropdown);
const dropdown_getTemplate = createTemplate(`
    <div class="dropdown" part="base">
        <span class="trigger" part="trigger">
            <slot name="button"></slot>
        </span>
        <div class="contents" part="contents">
            <slot></slot>
        </div>
    </div>
`);

class DropdownComponent extends HTMLElement {
    static get observedAttributes() {
        return ['no-arrow', 'arrow', 'without-arrow', 'no-caret', 'dropup', 'up', 'right'];
    }

    #triggerWrap;
    #buttonSlot;
    #contents;
    #useNativePopover = false;
    #isOpenState = false;

    #onDocumentClick = (event) => {
        if (!event.composedPath().includes(this)) {
            this.close();
        }
    };

    #onKeyDown = (event) => {
        if (event.key === 'Escape' && this.#isOpenState) {
            event.stopPropagation();
            this.close();
            const triggerEl = this.#getTriggerElement();
            triggerEl?.focus?.();
        }
    };

    #onButtonClick = () => {
        this.toggle();
    };

    #onReposition = () => {
        if (this.#useNativePopover && !supportsAnchorPositioning() && this.#isOpenState) {
            positionFloatingFallback(this.#triggerWrap, this.#contents, this.#getPlacement(), 5);
        }
    };

    #onNativeToggle = (event) => {
        const opened = event.newState === 'open';
        if (opened === this.#isOpenState) return;
        this.#isOpenState = opened;
        this.#contents.classList.toggle('active', opened);
        this.#syncTriggerExpanded(opened);
        if (opened) {
            if (!supportsAnchorPositioning()) {
                positionFloatingFallback(this.#triggerWrap, this.#contents, this.#getPlacement(), 5);
                window.addEventListener('scroll', this.#onReposition, true);
                window.addEventListener('resize', this.#onReposition);
            }
            this.dispatchEvent(new CustomEvent('open', { bubbles: true, composed: true }));
        } else {
            this.#cleanupRepositionListeners();
            clearFloatingFallback(this.#contents);
            this.dispatchEvent(new CustomEvent('close', { bubbles: true, composed: true }));
        }
    };

    get noArrow() {
        return this.hasAttribute('no-arrow') ||
            this.hasAttribute('without-arrow') ||
            this.hasAttribute('no-caret') ||
            this.getAttribute('arrow') === 'false' ||
            this.getAttribute('arrow') === 'none' ||
            this.classList.contains('no-arrow') ||
            this.classList.contains('fz-dropdown--no-arrow') ||
            this.classList.contains('dropdown--no-arrow');
    }

    set noArrow(value) {
        if (value) {
            this.setAttribute('no-arrow', '');
        } else {
            this.removeAttribute('no-arrow');
            this.removeAttribute('without-arrow');
            this.removeAttribute('no-caret');
            if (this.getAttribute('arrow') === 'false' || this.getAttribute('arrow') === 'none') {
                this.removeAttribute('arrow');
            }
        }
    }

    get arrow() {
        return !this.noArrow;
    }

    set arrow(value) {
        this.noArrow = !value || value === 'false' || value === 'none';
    }

    constructor() {
        super();
        const shadow = attachComponentShadow(this, {
            template: dropdown_getTemplate,
            sheet: dropdown_sheet,
            cssText: dropdown
        });

        this.#triggerWrap = shadow.querySelector('.trigger');
        this.#buttonSlot = shadow.querySelector('slot[name="button"]');
        this.#contents = shadow.querySelector('.contents');

        this.#useNativePopover = supportsPopover();
        if (this.#useNativePopover) {
            this.#contents.setAttribute('popover', 'auto');
            this.#contents.addEventListener('toggle', this.#onNativeToggle);
        }

        this.#buttonSlot.addEventListener('slotchange', () => {
            this.#syncTriggerExpanded(this.#isOpenState);
        });
    }

    connectedCallback() {
        this.#buttonSlot.addEventListener('click', this.#onButtonClick);
        this.addEventListener('keydown', this.#onKeyDown);
        this.#syncPlacementAttr();
        this.#syncTriggerExpanded(this.#isOpenState);
    }

    disconnectedCallback() {
        this.#buttonSlot.removeEventListener('click', this.#onButtonClick);
        this.removeEventListener('keydown', this.#onKeyDown);
        document.removeEventListener('click', this.#onDocumentClick);
        this.#cleanupRepositionListeners();
        if (this.#useNativePopover && this.#contents.matches?.(':popover-open')) {
            try { this.#contents.hidePopover(); } catch { /* ignore */ }
        }
    }

    attributeChangedCallback() {
        this.#syncPlacementAttr();
        this.#onReposition();
    }

    open() {
        this.#syncPlacementAttr();
        if (this.#useNativePopover && this.isConnected) {
            try {
                if (!this.#contents.matches?.(':popover-open')) {
                    this.#contents.showPopover();
                }
                return;
            } catch {
                // Fall back to class-based rendering
            }
        }

        this.#isOpenState = true;
        this.#contents.classList.add('active');
        this.#syncTriggerExpanded(true);
        document.addEventListener('click', this.#onDocumentClick);
    }

    close() {
        document.removeEventListener('click', this.#onDocumentClick);
        if (this.#useNativePopover && this.#contents.matches?.(':popover-open')) {
            try {
                this.#contents.hidePopover();
                return;
            } catch {
                // Fall through
            }
        }

        this.#isOpenState = false;
        this.#contents.classList.remove('active');
        this.#syncTriggerExpanded(false);
        this.#cleanupRepositionListeners();
        clearFloatingFallback(this.#contents);
    }

    toggle() {
        if (this.#isOpenState || this.#contents.classList.contains('active')) {
            this.close();
        } else {
            this.open();
        }
    }

    #getTriggerElement() {
        return this.#buttonSlot?.assignedElements?.()[0] || null;
    }

    #syncTriggerExpanded(expanded) {
        const triggerEl = this.#getTriggerElement();
        if (triggerEl) {
            triggerEl.setAttribute('aria-expanded', expanded ? 'true' : 'false');
        }
    }

    #getPlacement() {
        const isUp = this.hasAttribute('dropup') || this.hasAttribute('up') ||
            this.classList.contains('dropup') || this.classList.contains('dropdown--dropup') ||
            this.classList.contains('fz-dropdown--dropup') || this.classList.contains('dropdown--up') ||
            this.classList.contains('fz-dropdown--up');
        const isRight = this.hasAttribute('right') || this.classList.contains('dropdown-right') ||
            this.classList.contains('dropdown--right') || this.classList.contains('fz-dropdown--right');
        if (isUp) return isRight ? 'top-end' : 'top-start';
        return isRight ? 'bottom-end' : 'bottom-start';
    }

    #syncPlacementAttr() {
        if (this.#contents) {
            this.#contents.setAttribute('data-placement', this.#getPlacement());
        }
    }

    #cleanupRepositionListeners() {
        if (typeof window !== 'undefined') {
            window.removeEventListener('scroll', this.#onReposition, true);
            window.removeEventListener('resize', this.#onReposition);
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





const menuSheet = createStyleSheet(menu);
const getMenuTemplate = createTemplate(`
    <div class="menu" part="base">
        <slot></slot>
    </div>
`);

const menuItemSheet = createStyleSheet(menu_item);
const getMenuItemTemplate = createTemplate(`
    <div class="menu-item" part="item">
        <slot></slot>
    </div>
`);

const separatorSheet = createStyleSheet(menu_separator);
const getSeparatorTemplate = createTemplate(`
    <hr class="menu-separator" aria-hidden="true" part="separator" />
`);

class MenuComponent extends HTMLElement {
    #internals;

    #onKeyDown = (event) => {
        const items = this.#getEnabledItems();
        if (items.length === 0) return;

        const activeItem = event.target.closest?.('fz-menu-item');
        const idx = activeItem ? items.indexOf(activeItem) : -1;

        if (event.key === 'ArrowDown') {
            event.preventDefault();
            const next = idx === -1 ? items[0] : items[(idx + 1) % items.length];
            this.#focusItem(next, items);
        } else if (event.key === 'ArrowUp') {
            event.preventDefault();
            const prev = idx === -1 ? items[items.length - 1] : items[(idx - 1 + items.length) % items.length];
            this.#focusItem(prev, items);
        } else if (event.key === 'Home') {
            event.preventDefault();
            this.#focusItem(items[0], items);
        } else if (event.key === 'End') {
            event.preventDefault();
            this.#focusItem(items[items.length - 1], items);
        }
    };

    #onSlotChange = () => {
        this.#syncRovingTabIndex();
    };

    constructor() {
        super();
        this.#internals = typeof this.attachInternals === 'function' ? this.attachInternals() : null;
        if (this.#internals && 'role' in this.#internals) {
            this.#internals.role = 'menu';
        }
        const shadow = attachComponentShadow(this, {
            template: getMenuTemplate,
            sheet: menuSheet,
            cssText: menu
        });
        const slot = shadow.querySelector('slot');
        slot?.addEventListener('slotchange', this.#onSlotChange);
    }

    connectedCallback() {
        if ((!this.#internals || !('role' in this.#internals)) && !this.hasAttribute('role')) {
            this.setAttribute('role', 'menu');
        }
        this.addEventListener('keydown', this.#onKeyDown);
        this.#syncRovingTabIndex();
    }

    disconnectedCallback() {
        this.removeEventListener('keydown', this.#onKeyDown);
    }

    #getEnabledItems() {
        return Array.from(this.querySelectorAll('fz-menu-item')).filter(
            (el) => el.closest('fz-menu') === this && !el.hasAttribute('disabled') && !el.hasAttribute('hidden')
        );
    }

    #syncRovingTabIndex() {
        const items = this.#getEnabledItems();
        if (items.length === 0) return;
        const hasFocusable = items.some((el) => el.getAttribute('tabindex') === '0');
        items.forEach((el, i) => {
            if (!hasFocusable) {
                el.tabIndex = i === 0 ? 0 : -1;
            }
        });
    }

    #focusItem(target, items) {
        items.forEach((el) => { el.tabIndex = el === target ? 0 : -1; });
        target?.focus();
    }
}

class MenuItemComponent extends HTMLElement {
    static get observedAttributes() {
        return ['disabled'];
    }

    #internals;
    #parentMenu = null;

    #onKeyDown = (event) => {
        if (this.hasAttribute('disabled')) return;
        if (event.key === 'Enter') {
            event.preventDefault();
            this.click();
        } else if (event.key === ' ') {
            event.preventDefault();
        }
    };

    #onKeyUp = (event) => {
        if (this.hasAttribute('disabled')) return;
        if (event.key === ' ') {
            event.preventDefault();
            this.click();
        }
    };

    constructor() {
        super();
        this.#internals = typeof this.attachInternals === 'function' ? this.attachInternals() : null;
        if (this.#internals && 'role' in this.#internals) {
            this.#internals.role = 'menuitem';
        }
        attachComponentShadow(this, {
            template: getMenuItemTemplate,
            sheet: menuItemSheet,
            cssText: menu_item
        });
    }

    connectedCallback() {
        this.#parentMenu = this.closest('fz-menu');
        if (!this.#parentMenu) {
            console.warn('<fz-menu-item> should be nested inside an <fz-menu>.', this);
        }
        if ((!this.#internals || !('role' in this.#internals)) && !this.hasAttribute('role')) {
            this.setAttribute('role', 'menuitem');
        }
        this.#syncDisabled();
        this.addEventListener('keydown', this.#onKeyDown);
        this.addEventListener('keyup', this.#onKeyUp);
    }

    disconnectedCallback() {
        this.removeEventListener('keydown', this.#onKeyDown);
        this.removeEventListener('keyup', this.#onKeyUp);
    }

    attributeChangedCallback(name) {
        if (name === 'disabled') {
            this.#syncDisabled();
        }
    }

    #syncDisabled() {
        const isDisabled = this.hasAttribute('disabled');
        if (this.#internals && 'ariaDisabled' in this.#internals) {
            this.#internals.ariaDisabled = isDisabled ? 'true' : null;
        } else if (isDisabled) {
            this.setAttribute('aria-disabled', 'true');
        } else {
            this.removeAttribute('aria-disabled');
        }
        if (isDisabled) {
            this.tabIndex = -1;
        } else if (!this.hasAttribute('tabindex')) {
            this.tabIndex = -1;
        }
    }
}

class MenuSeparatorComponent extends HTMLElement {
    #internals;
    #parentMenu = null;

    constructor() {
        super();
        this.#internals = typeof this.attachInternals === 'function' ? this.attachInternals() : null;
        if (this.#internals && 'role' in this.#internals) {
            this.#internals.role = 'separator';
            this.#internals.ariaOrientation = 'horizontal';
        }
        attachComponentShadow(this, {
            template: getSeparatorTemplate,
            sheet: separatorSheet,
            cssText: menu_separator
        });
    }

    connectedCallback() {
        this.#parentMenu = this.closest('fz-menu');
        if (!this.#parentMenu) {
            console.warn('<fz-menu-separator> should be nested inside an <fz-menu>.', this);
        }
        if ((!this.#internals || !('role' in this.#internals)) && !this.hasAttribute('role')) {
            this.setAttribute('role', 'separator');
            this.setAttribute('aria-orientation', 'horizontal');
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





const appFrameSheet = createStyleSheet(appframe);
const getAppFrameTemplate = createTemplate(`
    <div id="wrapper" part="wrapper">
        <header part="header">
            <button type="button" class="menu-toggle" part="toggle" aria-label="Toggle navigation" aria-expanded="false">
                <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                    <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>
                </svg>
            </button>
            <slot name="logo"></slot>
            <slot name="search"></slot>
            <slot name="topnav"></slot>
        </header>
        <aside part="aside">
            <slot name="sidebar"></slot>
        </aside>
        <div class="backdrop" part="backdrop"></div>
        <main part="main">
            <slot></slot>
        </main>
        <footer part="footer">
            <slot name="footer"></slot>
        </footer>
    </div>
`);

const sidebarSheet = createStyleSheet(sidebar);
const getSidebarTemplate = createTemplate(`
    <nav id="sidebar" part="nav" aria-label="Sidebar">
        <slot></slot>
    </nav>
`);

const sidebarItemSheet = createStyleSheet(sidebaritem);
const getSidebarItemTemplate = createTemplate(`
    <div class="sidebar-item" part="row">
        <slot name="icon"></slot>
        <slot></slot>
        <span class="sidebar-item__caret" aria-hidden="true"></span>
    </div>
    <div class="sidebar-item__children" part="children">
        <slot name="subitems"></slot>
    </div>
`);

class AppFrameComponent extends HTMLElement {
    #toggle;
    #aside;
    #backdrop;
    #main;
    #footer;
    #mediaQuery = null;

    static get observedAttributes() {
        return ['open'];
    }

    constructor() {
        super();
        const shadow = attachComponentShadow(this, {
            template: getAppFrameTemplate,
            sheet: appFrameSheet,
            cssText: appframe
        });

        this.#toggle = shadow.querySelector('.menu-toggle');
        this.#aside = shadow.querySelector('aside');
        this.#backdrop = shadow.querySelector('.backdrop');
        this.#main = shadow.querySelector('main');
        this.#footer = shadow.querySelector('footer');

        this.#toggle.addEventListener('click', () => { this.open = !this.open; });
        this.#backdrop.addEventListener('click', () => { this.open = false; });
        this.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && this.open) {
                this.open = false;
                this.#toggle.focus();
            }
        });
    }

    get open() {
        return this.hasAttribute('open');
    }

    set open(value) {
        this.toggleAttribute('open', Boolean(value));
    }

    connectedCallback() {
        if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
            this.#mediaQuery = window.matchMedia('(max-width: 600px)');
            this.#mediaQuery.addEventListener('change', this.#onViewportChange);
        }
        this.#syncDrawerState();
    }

    disconnectedCallback() {
        this.#mediaQuery?.removeEventListener('change', this.#onViewportChange);
        this.#mediaQuery = null;
        this.#setBackgroundInert(false);
    }

    attributeChangedCallback(name) {
        if (name === 'open') {
            this.#toggle.setAttribute('aria-expanded', String(this.open));
            this.#syncDrawerState();
        }
    }

    #onViewportChange = () => {
        this.open = false;
    };

    #setBackgroundInert(isInert) {
        if (this.#main) this.#main.inert = isInert;
        if (this.#footer) this.#footer.inert = isInert;
    }

    #syncDrawerState() {
        const isNarrow = Boolean(this.#mediaQuery?.matches);
        const activeDrawer = isNarrow && this.open;
        this.#setBackgroundInert(activeDrawer);

        if (activeDrawer) {
            const firstFocusable = this.#aside?.querySelector('a[href], button:not(:disabled), [tabindex="0"]')
                || this.querySelector('[slot="sidebar"] a[href], [slot="sidebar"] button:not(:disabled), [slot="sidebar"] fz-sidebar-item');
            firstFocusable?.focus?.();
        }
    }
}

class SidebarComponent extends HTMLElement {
    static get observedAttributes() {
        return ['label', 'aria-label'];
    }

    #nav;

    constructor() {
        super();
        const shadow = attachComponentShadow(this, {
            template: getSidebarTemplate,
            sheet: sidebarSheet,
            cssText: sidebar
        });
        this.#nav = shadow.querySelector('nav');
    }

    connectedCallback() {
        this.#syncLabel();
    }

    attributeChangedCallback() {
        this.#syncLabel();
    }

    #syncLabel() {
        if (!this.#nav) return;
        const label = this.getAttribute('label') || this.getAttribute('aria-label') || 'Sidebar';
        this.#nav.setAttribute('aria-label', label);
    }
}

class SidebarItemComponent extends HTMLElement {
    #internals;
    #row;
    #defaultSlot;
    #childrenSlot;

    static get observedAttributes() {
        return ['selected', 'expanded'];
    }

    constructor() {
        super();
        this.#internals = typeof this.attachInternals === 'function' ? this.attachInternals() : null;
        const shadow = attachComponentShadow(this, {
            template: getSidebarItemTemplate,
            sheet: sidebarItemSheet,
            cssText: sidebaritem
        });

        this.#row = shadow.querySelector('.sidebar-item');
        this.#defaultSlot = shadow.querySelector('slot:not([name])');
        this.#childrenSlot = shadow.querySelector('slot[name="subitems"]');

        this.#defaultSlot.addEventListener('slotchange', () => this.#moveNestedSidebars());
        this.#childrenSlot.addEventListener('slotchange', () => this.#updateChildren());
        this.#row.addEventListener('click', () => this.#toggle());
        this.#row.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') {
                event.preventDefault();
                this.#toggle();
            } else if (event.key === ' ') {
                event.preventDefault();
            }
        });
        this.#row.addEventListener('keyup', (event) => {
            if (event.key === ' ') {
                event.preventDefault();
                this.#toggle();
            }
        });
    }

    get selected() {
        return this.hasAttribute('selected');
    }

    set selected(value) {
        this.toggleAttribute('selected', Boolean(value));
    }

    get expanded() {
        return this.hasAttribute('expanded');
    }

    set expanded(value) {
        this.toggleAttribute('expanded', Boolean(value));
    }

    get hasChildren() {
        return this.#childrenSlot.assignedElements().length > 0;
    }

    connectedCallback() {
        this.#moveNestedSidebars();
        this.#updateChildren();
        this.#updateAria();
    }

    attributeChangedCallback(name) {
        if (name === 'selected' || name === 'expanded') {
            this.#updateAria();
        }
    }

    #moveNestedSidebars() {
        for (const child of this.children) {
            if (child.matches('fz-sidebar, .sidebar') && !child.hasAttribute('slot')) {
                child.setAttribute('slot', 'subitems');
            }
        }
    }

    #updateChildren() {
        const hasChildren = this.hasChildren;
        this.toggleAttribute('has-children', hasChildren);
        if (hasChildren) {
            this.#row.setAttribute('role', 'button');
            this.#row.setAttribute('tabindex', '0');
        } else {
            this.#row.removeAttribute('role');
            this.#row.removeAttribute('tabindex');
        }
        this.#updateAria();
    }

    #toggle() {
        if (this.hasChildren) {
            this.expanded = !this.expanded;
        }
    }

    #updateAria() {
        if (this.#internals && 'ariaCurrent' in this.#internals) {
            this.#internals.ariaCurrent = this.selected ? 'page' : null;
        } else if (this.selected) {
            this.setAttribute('aria-current', 'page');
        } else {
            this.removeAttribute('aria-current');
        }

        if (this.hasChildren) {
            this.#row.setAttribute('aria-expanded', String(this.expanded));
        } else {
            this.#row.removeAttribute('aria-expanded');
        }
    }
}

// EXTERNAL MODULE: ./js/components/avatars/avatars.scss
var avatars = __webpack_require__(5947);
;// ./js/components/avatars/avatars.js



const avatars_sheet = createStyleSheet(avatars);
const avatars_getTemplate = createTemplate(`
    <div class="avatar" part="avatar">
        <span class="avatar__image" part="image">
            <slot name="image"></slot>
        </span>
        <span class="avatar__name" part="name">
            <slot name="name"></slot>
        </span>
        <span class="avatar__subname" part="subname">
            <slot name="subname"></slot>
        </span>
    </div>
`);

class AvatarComponent extends HTMLElement {
    constructor() {
        super();
        attachComponentShadow(this, {
            template: avatars_getTemplate,
            sheet: avatars_sheet,
            cssText: avatars
        });
    }
}

// EXTERNAL MODULE: ./js/components/callout/callout.scss
var callout = __webpack_require__(9495);
;// ./js/utils/sanitize.js
const HTML_ELEMENTS = [
    'p', 'b', 'i', 'strong', 'em', 'br', 'span', 'a',
    'ul', 'ol', 'li', 'code', 'small', 'sub', 'sup', 'mark', 'u', 's'
];

const HTML_ATTRIBUTES = [
    'class', 'href', 'target', 'rel', 'title', 'aria-hidden', 'aria-label'
];

const SVG_ELEMENTS = [
    'svg', 'path', 'circle', 'ellipse', 'rect', 'line', 'polyline', 'polygon', 'g'
];

const SVG_ATTRIBUTES = [
    'viewbox', 'width', 'height', 'fill', 'stroke', 'stroke-width',
    'stroke-linecap', 'stroke-linejoin', 'd', 'cx', 'cy', 'r', 'rx', 'ry',
    'x', 'y', 'x1', 'y1', 'x2', 'y2', 'points', 'aria-hidden', 'focusable'
];

const SVG_NS = 'http://www.w3.org/2000/svg';
const SVG_ATTR_CASE_MAP = new Map([
    ['viewbox', 'viewBox']
]);

function isSafeHref(raw) {
    const trimmed = String(raw || '').trim();
    if (!trimmed) return false;
    if (trimmed.startsWith('#') || trimmed.startsWith('/') || trimmed.startsWith('./') || trimmed.startsWith('../')) {
        return true;
    }
    try {
        const parsed = new URL(trimmed, typeof window !== 'undefined' ? window.location.href : 'https://example.com');
        return parsed.protocol === 'http:' || parsed.protocol === 'https:' || parsed.protocol === 'mailto:';
    } catch {
        return false;
    }
}

function cloneSafeNode(node, allowedHtml, allowedSvg, allowedHtmlAttrs, allowedSvgAttrs, inSvg = false) {
    if (node.nodeType === Node.TEXT_NODE) {
        return document.createTextNode(node.nodeValue || '');
    }
    if (node.nodeType !== Node.ELEMENT_NODE) {
        return null;
    }

    const tag = node.localName.toLowerCase();
    const isSvgTag = allowedSvg && allowedSvg.has(tag);
    const isHtmlTag = !inSvg && allowedHtml.has(tag);

    if (!isSvgTag && !isHtmlTag) {
        return null;
    }

    const nextInSvg = isSvgTag;
    const el = nextInSvg
        ? document.createElementNS(SVG_NS, tag)
        : document.createElement(tag);

    const allowedAttrs = nextInSvg ? allowedSvgAttrs : allowedHtmlAttrs;
    for (const attr of Array.from(node.attributes)) {
        const attrLower = attr.name.toLowerCase();
        if (attrLower.startsWith('on') || attrLower === 'style') continue;
        if (!allowedAttrs.has(attrLower)) continue;
        if (attrLower === 'href' && !isSafeHref(attr.value)) continue;
        const finalName = nextInSvg ? (SVG_ATTR_CASE_MAP.get(attrLower) || attrLower) : attrLower;
        el.setAttribute(finalName, attr.value);
    }

    if (tag === 'a' && el.getAttribute('target') === '_blank' && !el.hasAttribute('rel')) {
        el.setAttribute('rel', 'noopener noreferrer');
    }

    for (const child of Array.from(node.childNodes)) {
        const safeChild = cloneSafeNode(child, allowedHtml, allowedSvg, allowedHtmlAttrs, allowedSvgAttrs, nextInSvg);
        if (safeChild) {
            el.appendChild(safeChild);
        }
    }

    return el;
}

/**
 * Safely parse and insert untrusted HTML string into `target`.
 * Uses the native Sanitizer API (`Element.prototype.setHTML`) when available,
 * falling back to an inert DOMParser + strict allowlist node cloner (zero dependencies).
 *
 * @param {Element} target
 * @param {string} html
 * @param {Object} [options]
 * @param {boolean} [options.allowSvg=false]
 */
function setSafeHTML(target, html, { allowSvg = false } = {}) {
    if (!target) return;
    const raw = String(html ?? '');

    if ('setHTML' in Element.prototype && !allowSvg) {
        target.setHTML(raw, {
            sanitizer: {
                elements: HTML_ELEMENTS,
                attributes: HTML_ATTRIBUTES
            }
        });
        return;
    }

    const allowedHtml = new Set(HTML_ELEMENTS);
    const allowedSvg = allowSvg ? new Set(SVG_ELEMENTS) : null;
    const allowedHtmlAttrs = new Set(HTML_ATTRIBUTES);
    const allowedSvgAttrs = allowSvg ? new Set(SVG_ATTRIBUTES) : null;

    const parser = new DOMParser();
    const doc = parser.parseFromString(raw, 'text/html');
    const fragment = document.createDocumentFragment();

    for (const child of Array.from(doc.body.childNodes)) {
        const safeChild = cloneSafeNode(child, allowedHtml, allowedSvg, allowedHtmlAttrs, allowedSvgAttrs, false);
        if (safeChild) {
            fragment.appendChild(safeChild);
        }
    }

    target.replaceChildren(fragment);
}

;// ./js/components/callout/callout.js




const DEFAULT_ICONS = {
    notification: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`,
    info: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`,
    error: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`,
    danger: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`,
    warning: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`,
    success: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polyline points="9 11 12 14 22 4"></polyline></svg>`,
    neutral: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>`,
    default: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`
};

const callout_sheet = createStyleSheet(callout);
const callout_getTemplate = createTemplate(`
    <div class="callout" part="base">
        <div class="callout__icon" part="icon">
            <slot name="icon">
                <span class="callout__default-icon"></span>
            </slot>
        </div>
        <div class="callout__content" part="content">
            <div class="callout__title callout__title--empty" part="title">
                <slot name="title"></slot>
            </div>
            <div class="callout__body" part="body">
                <slot></slot>
            </div>
        </div>
        <div class="callout__actions" part="actions">
            <slot name="action"></slot>
            <button type="button" class="callout__close" part="close" aria-label="Dismiss">
                <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
        </div>
    </div>
`);

function callout_hasAssignedContent(slot) {
    if (!slot) return false;
    return slot.assignedNodes({ flatten: true }).some((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) return true;
        if (node.nodeType === Node.TEXT_NODE) return node.textContent.trim().length > 0;
        return false;
    });
}

function announceToast(text) {
    if (!text) return;
    if (typeof document.ariaNotify === 'function') {
        document.ariaNotify(text);
        return;
    }
    let liveEl = document.querySelector('[data-fz-toast-announcer]');
    if (!liveEl) {
        liveEl = document.createElement('div');
        liveEl.setAttribute('aria-live', 'polite');
        liveEl.setAttribute('data-fz-toast-announcer', '');
        liveEl.className = 'fz-visually-hidden';
        document.body.appendChild(liveEl);
    }
    liveEl.textContent = '';
    setTimeout(() => {
        liveEl.textContent = text;
    }, 50);
}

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

    #calloutEl;
    #titleWrap;
    #titleSlot;
    #defaultIconEl;
    #closeBtn;
    #isDismissing = false;

    constructor() {
        super();
        const shadow = attachComponentShadow(this, {
            template: callout_getTemplate,
            sheet: callout_sheet,
            cssText: callout
        });

        this.#calloutEl = shadow.querySelector('.callout');
        this.#titleWrap = shadow.querySelector('.callout__title');
        this.#titleSlot = shadow.querySelector('slot[name="title"]');
        this.#defaultIconEl = shadow.querySelector('.callout__default-icon');
        this.#closeBtn = shadow.querySelector('.callout__close');

        this.#titleSlot.addEventListener('slotchange', () => this.#syncTitle());

        this.#closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.dismiss({ restoreFocus: e.detail === 0 });
        });

        this.#updateIcon();
        this.#syncTitle();
    }

    connectedCallback() {
        this.#updateIcon();
        this.#syncTitle();
    }

    attributeChangedCallback(name) {
        if (name !== 'closable' && name !== 'dismissible') {
            this.#updateIcon();
        }
    }

    #syncTitle() {
        if (this.#titleWrap) {
            this.#titleWrap.classList.toggle('callout__title--empty', !callout_hasAssignedContent(this.#titleSlot));
        }
    }

    #updateIcon() {
        if (!this.#defaultIconEl) return;
        const cls = this.getClassification();
        const iconSvg = DEFAULT_ICONS[cls] || DEFAULT_ICONS.default;
        setSafeHTML(this.#defaultIconEl, iconSvg, { allowSvg: true });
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

    async dismiss({ restoreFocus = false } = {}) {
        if (this.#isDismissing) return;
        const event = new CustomEvent('dismiss', { bubbles: true, composed: true, cancelable: true });
        this.dispatchEvent(event);
        if (event.defaultPrevented) return;

        this.#isDismissing = true;
        const parent = this.parentElement;
        const hadFocus = this.contains(document.activeElement) || this.shadowRoot?.activeElement !== null;

        const prefersReducedMotion = typeof window !== 'undefined'
            && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

        if (!prefersReducedMotion && typeof this.animate === 'function') {
            try {
                const anim = this.animate(
                    [
                        { opacity: 1, transform: 'translateY(0)' },
                        { opacity: 0, transform: 'translateY(-4px)' }
                    ],
                    { duration: 180, easing: 'ease-out', fill: 'forwards' }
                );
                await anim.finished;
            } catch {
                // ignore aborted animation
            }
        }

        // Dispatch before removal so bubbling listeners still receive the event
        this.dispatchEvent(new CustomEvent('dismissed', { bubbles: true, composed: true }));

        if (hadFocus && restoreFocus && parent) {
            const nextToast = this.nextElementSibling || this.previousElementSibling;
            const nextClose = nextToast?.shadowRoot?.querySelector('.callout__close');
            if (nextClose) nextClose.focus();
        }

        this.remove();

        // Hide empty top-layer notification container
        if (parent?.classList.contains('fz-notification-container') && parent.children.length === 0) {
            if (supportsPopover() && parent.matches?.(':popover-open')) {
                try { parent.hidePopover(); } catch { /* ignore */ }
            }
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
        if (!this.hasAttribute('role')) {
            this.setAttribute('role', 'status');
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
            containerEl.setAttribute('role', 'region');
            containerEl.setAttribute('aria-label', 'Notifications');
            if (supportsPopover()) {
                containerEl.setAttribute('popover', 'manual');
            }
            document.body.appendChild(containerEl);
        }
        if (supportsPopover() && containerEl.hasAttribute('popover') && !containerEl.matches?.(':popover-open')) {
            try { containerEl.showPopover(); } catch { /* ignore */ }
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
            setSafeHTML(iconEl, icon, { allowSvg: true });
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
            setSafeHTML(bodyEl, message);
        } else if (message instanceof Node) {
            bodyEl.appendChild(message);
        }
        callout.appendChild(bodyEl);
    }

    targetContainer.appendChild(callout);

    // Announce visible toast text only (without control labels)
    const spoken = [title, typeof message === 'string' ? callout.textContent.replace(title, '') : callout.textContent]
        .map((s) => String(s || '').replace(/\s+/g, ' ').trim())
        .filter(Boolean)
        .join(': ');
    announceToast(spoken);

    if (duration > 0) {
        let timer = null;
        let remaining = duration;
        let startedAt = Date.now();
        let paused = false;

        const start = () => {
            if (paused || remaining <= 0) return;
            startedAt = Date.now();
            timer = setTimeout(() => {
                callout.dismiss();
            }, remaining);
        };

        const pause = () => {
            if (paused) return;
            paused = true;
            if (timer !== null) {
                clearTimeout(timer);
                timer = null;
            }
            remaining = Math.max(0, remaining - (Date.now() - startedAt));
        };

        const resume = () => {
            if (!paused) return;
            paused = false;
            start();
        };

        callout.addEventListener('mouseenter', pause);
        callout.addEventListener('mouseleave', resume);
        callout.addEventListener('focusin', pause);
        callout.addEventListener('focusout', (e) => {
            if (!callout.contains(e.relatedTarget)) resume();
        });
        callout.addEventListener('dismiss', () => {
            paused = true;
            if (timer !== null) {
                clearTimeout(timer);
                timer = null;
            }
        }, { once: true });

        start();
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

const dialog_sheet = createStyleSheet(dialog);
const dialog_getTemplate = createTemplate(`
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
`);

function dialog_hasAssignedContent(slot) {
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
        const shadow = attachComponentShadow(this, {
            template: dialog_getTemplate,
            sheet: dialog_sheet,
            cssText: dialog
        });

        this.#dialog = shadow.querySelector('dialog.dialog');
        this.#surface = shadow.querySelector('.dialog__surface');
        this.#header = shadow.querySelector('.dialog__header');
        this.#iconWrap = shadow.querySelector('.dialog__icon');
        this.#titleWrap = shadow.querySelector('.dialog__title');
        this.#titleFallback = shadow.querySelector('.dialog__title-fallback');
        this.#closeBtn = shadow.querySelector('.dialog__close');
        this.#footer = shadow.querySelector('.dialog__footer');
        this.#titleSlot = shadow.querySelector('slot[name="title"]');
        this.#iconSlot = shadow.querySelector('slot[name="icon"]');
        this.#footerSlot = shadow.querySelector('slot[name="footer"]');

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
            if (this.persistent || this.hasAttribute('no-escape')) {
                event.preventDefault();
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
            if (cancelEvent.defaultPrevented) {
                event.preventDefault();
                return;
            }
            if (!canTransitionTopLayer()) {
                event.preventDefault();
                this.close('cancel', 'escape');
            } else {
                this.#lastCloseReason = 'escape';
            }
        });

        // Progressive enhancement fallback for browsers without native <dialog closedby>
        if (typeof HTMLDialogElement !== 'undefined' && !('closedBy' in HTMLDialogElement.prototype)) {
            this.#dialog.addEventListener('pointerdown', (event) => {
                this.#pointerDownOnBackdrop = event.target === this.#dialog;
            });

            this.#dialog.addEventListener('click', (event) => {
                if (this.nonModal) {
                    this.#pointerDownOnBackdrop = false;
                    return;
                }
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
        }

        this.#dialog.addEventListener('close', () => {
            this.#clearClosingState();
            this.#isSyncingOpen = true;
            this.removeAttribute('open');
            this.#isSyncingOpen = false;

            const returnValue = this.#dialog.returnValue;
            // Reset stale returnValue so subsequent dismissals without a choice yield ''
            this.#dialog.returnValue = '';

            const reason = this.#lastCloseReason;
            this.#lastCloseReason = 'api';

            this.dispatchEvent(new CustomEvent('close', {
                bubbles: true,
                composed: true,
                detail: { returnValue, reason }
            }));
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
        if (value) this.show();
        else this.close();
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
        this.#syncClosedBy();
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
                if (this.isConnected) this.show();
            } else if (!this.hasAttribute('open') && this.#dialog.open) {
                this.close();
            }
        } else if (name === 'heading' || name === 'no-close' || name === 'non-closable' || name === 'closable') {
            this.#syncHeader();
            this.#syncAria();
        } else if (name === 'label' || name === 'aria-label' || name === 'role' || name === 'alert') {
            this.#syncAria();
        } else if (name === 'non-modal' || name === 'modal' || name === 'persistent' || name === 'static' || name === 'no-backdrop-close') {
            this.#syncClosedBy();
        }
    }

    showModal() {
        if (this.#isClosing) {
            this.#clearClosingState();
        }
        if (this.#dialog.open) return;
        if (!this.isConnected) {
            this.#isSyncingOpen = true;
            this.setAttribute('open', '');
            this.#isSyncingOpen = false;
            return;
        }
        this.#syncClosedBy();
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
        }
        if (this.#dialog.open) return;
        if (!this.isConnected) {
            this.#isSyncingOpen = true;
            this.setAttribute('open', '');
            this.#isSyncingOpen = false;
            return;
        }
        if (this.nonModal) {
            this.#syncClosedBy();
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

    async close(returnValue, reason = 'api') {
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
        const valueArg = returnValue !== undefined ? String(returnValue) : undefined;

        const prefersReducedMotion = typeof window !== 'undefined'
            && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

        if (prefersReducedMotion || canTransitionTopLayer()) {
            this.#dialog.close(valueArg);
            return;
        }

        // Fallback exit animation for browsers without discrete display + overlay transitions
        this.#isClosing = true;
        this.#dialog.setAttribute('data-closing', '');
        const animations = typeof this.#dialog.getAnimations === 'function'
            ? this.#dialog.getAnimations({ subtree: true })
            : [];
        if (animations.length > 0) {
            await Promise.race([
                Promise.allSettled(animations.map((a) => a.finished)),
                new Promise((resolve) => setTimeout(resolve, 300))
            ]);
        }
        this.#clearClosingState();
        if (this.#dialog.open) {
            this.#dialog.close(valueArg);
        }
    }

    #clearClosingState() {
        this.#isClosing = false;
        this.#dialog.removeAttribute('data-closing');
    }

    toggle() {
        if (this.open) this.close();
        else this.show();
    }

    #syncClosedBy() {
        if (!this.#dialog) return;
        if (this.nonModal) {
            this.#dialog.removeAttribute('closedby');
        } else if (this.persistent) {
            this.#dialog.setAttribute('closedby', 'none');
        } else if (this.hasAttribute('no-backdrop-close')) {
            this.#dialog.setAttribute('closedby', 'closerequest');
        } else {
            this.#dialog.setAttribute('closedby', 'any');
        }
    }

    #syncHeader() {
        const hasTitleSlot = dialog_hasAssignedContent(this.#titleSlot);
        const heading = this.getAttribute('heading') || '';
        const hasIcon = dialog_hasAssignedContent(this.#iconSlot);

        this.#titleFallback.textContent = hasTitleSlot ? '' : heading;
        this.#iconWrap.classList.toggle('dialog__icon--empty', !hasIcon);

        const hasTitle = hasTitleSlot || heading.trim().length > 0;
        const hideHeader = !hasTitle && !hasIcon && !this.closable;
        this.#header.classList.toggle('dialog__header--hidden', hideHeader);
        this.#titleWrap.style.display = hasTitle ? '' : 'none';
    }

    #syncFooter() {
        const hasFooter = dialog_hasAssignedContent(this.#footerSlot);
        this.#footer.classList.toggle('dialog__footer--empty', !hasFooter);
    }

    #syncAria() {
        const hasTitleSlot = dialog_hasAssignedContent(this.#titleSlot);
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
            setSafeHTML(iconEl, icon, { allowSvg: true });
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
            setSafeHTML(bodyEl, message);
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
};

const breadcrumbSheet = createStyleSheet(breadcrumbs);
const getBreadcrumbTemplate = createTemplate(`
    <nav class="breadcrumb" aria-label="Breadcrumbs" part="nav">
        <ol class="breadcrumb__list" part="list">
            <slot></slot>
        </ol>
    </nav>
`);

const breadcrumbItemSheet = createStyleSheet(breadcrumb_item);
const getBreadcrumbItemTemplate = createTemplate(`
    <span class="breadcrumb-item" part="base">
        <a class="breadcrumb-item__link" part="link">
            <slot name="icon"></slot>
            <slot></slot>
        </a>
    </span>
`);

class BreadcrumbComponent extends HTMLElement {
    #nav;
    #slot;

    static get observedAttributes() {
        return ['label', 'aria-label', 'separator', 'variant', 'bar', 'pills', 'chevron'];
    }

    constructor() {
        super();
        const shadow = attachComponentShadow(this, {
            template: getBreadcrumbTemplate,
            sheet: breadcrumbSheet,
            cssText: breadcrumbs
        });

        this.#nav = shadow.querySelector('nav');
        this.#slot = shadow.querySelector('slot');
        this.#slot.addEventListener('slotchange', () => this.#syncItems());
    }

    connectedCallback() {
        this.#syncNavLabel();
        this.#syncSeparator();
        this.#syncItems();
    }

    attributeChangedCallback(name) {
        if (name === 'label' || name === 'aria-label') {
            this.#syncNavLabel();
        } else if (name === 'separator' || name === 'chevron') {
            this.#syncSeparator();
        } else if (name === 'variant' || name === 'bar' || name === 'pills') {
            this.#syncItems();
        }
    }

    #syncNavLabel() {
        if (!this.#nav) return;
        const label = this.getAttribute('label') || this.getAttribute('aria-label') || 'Breadcrumbs';
        this.#nav.setAttribute('aria-label', label);
    }

    #syncSeparator() {
        const sep = this.getAttribute('separator');
        if (sep) {
            const key = sep.trim().toLowerCase();
            if (SEPARATOR_MAP[key]) {
                this.style.setProperty('--fz-breadcrumb-separator', SEPARATOR_MAP[key]);
            } else {
                const escaped = sep.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
                this.style.setProperty('--fz-breadcrumb-separator', `"${escaped}"`);
            }
        } else if (this.hasAttribute('chevron')) {
            this.style.setProperty('--fz-breadcrumb-separator', SEPARATOR_MAP.chevron);
        } else {
            this.style.removeProperty('--fz-breadcrumb-separator');
        }
    }

    #getVariant() {
        const variantAttr = this.getAttribute('variant')?.toLowerCase();
        if (variantAttr === 'bar' || this.hasAttribute('bar') || this.classList.contains('bar') || this.classList.contains('fz-breadcrumb--bar')) {
            return 'bar';
        }
        if (variantAttr === 'pills' || this.hasAttribute('pills') || this.classList.contains('pills') || this.classList.contains('fz-breadcrumb--pills')) {
            return 'pills';
        }
        return 'plain';
    }

    #syncItems() {
        const items = this.#slot.assignedElements().filter(
            (el) => el.tagName === 'FZ-BREADCRUMB-ITEM'
        );
        const variant = this.#getVariant();
        const hasExplicitCurrent = items.some((item) => item.hasAttribute('current'));

        items.forEach((item, index) => {
            if (variant !== 'plain') {
                item.setAttribute('data-variant', variant);
            } else {
                item.removeAttribute('data-variant');
            }

            const isAutoCurrent = !hasExplicitCurrent && index === items.length - 1;
            item.toggleAttribute('data-auto-current', isAutoCurrent);
            if (typeof item._syncState === 'function') {
                item._syncState();
            }
        });
    }
}

class BreadcrumbItemComponent extends HTMLElement {
    #internals;
    #container;
    #link;
    #iconSlot;
    #defaultSlot;

    static get observedAttributes() {
        return ['href', 'target', 'rel', 'current', 'data-auto-current'];
    }

    constructor() {
        super();
        this.#internals = typeof this.attachInternals === 'function' ? this.attachInternals() : null;
        if (this.#internals && 'role' in this.#internals) {
            this.#internals.role = 'listitem';
        }
        const shadow = attachComponentShadow(this, {
            template: getBreadcrumbItemTemplate,
            sheet: breadcrumbItemSheet,
            cssText: breadcrumb_item
        });

        this.#container = shadow.querySelector('.breadcrumb-item');
        this.#link = shadow.querySelector('.breadcrumb-item__link');
        this.#iconSlot = shadow.querySelector('slot[name="icon"]');
        this.#defaultSlot = shadow.querySelector('slot:not([name])');

        this.#defaultSlot.addEventListener('slotchange', () => this._syncState());
    }

    get current() {
        return this.hasAttribute('current') || this.hasAttribute('data-auto-current');
    }

    set current(value) {
        this.toggleAttribute('current', Boolean(value));
    }

    connectedCallback() {
        if ((!this.#internals || !('role' in this.#internals)) && !this.hasAttribute('role')) {
            this.setAttribute('role', 'listitem');
        }
        this._syncState();
    }

    attributeChangedCallback() {
        this._syncState();
    }

    _syncState() {
        if (!this.#container || !this.#link) return;

        const slottedAnchor = this.querySelector(':scope > a');
        const isCurrent = this.current;

        if (slottedAnchor) {
            if (this.#link.parentNode === this.#container) {
                this.#container.appendChild(this.#iconSlot);
                this.#container.appendChild(this.#defaultSlot);
                this.#link.remove();
            }
            if (isCurrent) {
                slottedAnchor.setAttribute('aria-current', 'page');
            } else {
                slottedAnchor.removeAttribute('aria-current');
            }
            return;
        }

        const href = this.getAttribute('href');
        const hasHref = href !== null;
        const desiredTag = hasHref ? 'a' : 'span';

        // Avoid turning href-less items into focusable non-functional links
        if (this.#link.localName !== desiredTag || this.#link.parentNode !== this.#container) {
            const replacement = document.createElement(desiredTag);
            replacement.className = 'breadcrumb-item__link';
            replacement.setAttribute('part', 'link');
            replacement.appendChild(this.#iconSlot);
            replacement.appendChild(this.#defaultSlot);
            if (this.#link.parentNode === this.#container) {
                this.#link.replaceWith(replacement);
            } else {
                this.#container.appendChild(replacement);
            }
            this.#link = replacement;
        }

        if (hasHref) {
            this.#link.setAttribute('href', href);
            const target = this.getAttribute('target');
            if (target) this.#link.setAttribute('target', target);
            else this.#link.removeAttribute('target');
            const rel = this.getAttribute('rel');
            if (rel) this.#link.setAttribute('rel', rel);
            else this.#link.removeAttribute('rel');
        }

        if (isCurrent) {
            this.#link.setAttribute('aria-current', 'page');
        } else {
            this.#link.removeAttribute('aria-current');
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

const tabsSheet = createStyleSheet(tabs);
const getTabsTemplate = createTemplate(`
    <div class="tabs" part="base">
        <div class="tabs__list" role="tablist" part="tablist">
            <slot name="tab"></slot>
        </div>
        <div class="tabs__panels tabs__panels--empty" part="panels">
            <slot></slot>
        </div>
    </div>
`);

const tabSheet = createStyleSheet(tab);
const getTabTemplate = createTemplate(`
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
`);

const tabPanelSheet = createStyleSheet(tab_panel);
const getTabPanelTemplate = createTemplate(`
    <div class="tab-panel__body" part="body">
        <slot></slot>
    </div>
`);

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

function hidePanel(panel) {
    if (panel.getAttribute('hidden') !== 'until-found') {
        panel.setAttribute('hidden', 'until-found');
    }
}

function showPanel(panel) {
    if (panel.hasAttribute('hidden')) {
        panel.removeAttribute('hidden');
    }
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

    #onBeforeMatch = (event) => {
        const panel = event.target.closest?.('fz-tab-panel');
        if (!panel || panel.closest('fz-tabs') !== this) return;
        const panels = this.#getPanels();
        const tabs = this.#getTabs();
        const panelIndex = panels.indexOf(panel);
        if (panelIndex === -1) return;
        const matchingTab = tabs.find((t, i) => this.#findPanelForTab(t, i, panels) === panel);
        if (matchingTab && !matchingTab.disabled) {
            this.select(matchingTab, { focus: false, emit: true });
        }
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
        const shadow = attachComponentShadow(this, {
            template: getTabsTemplate,
            sheet: tabsSheet,
            cssText: tabs
        });

        this.#tablist = shadow.querySelector('.tabs__list');
        this.#tabSlot = shadow.querySelector('slot[name="tab"]');
        this.#panelsWrap = shadow.querySelector('.tabs__panels');
        this.#panelSlot = shadow.querySelector('slot:not([name])');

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
        this.addEventListener('beforematch', this.#onBeforeMatch);
        this.addEventListener('fz-tab-close-request', this.#onTabCloseRequest);
        this.#tablist.addEventListener('keydown', this.#onTablistKeyDown);
        this.#syncAll();
    }

    disconnectedCallback() {
        this.removeEventListener('click', this.#onHostClick);
        this.removeEventListener('beforematch', this.#onBeforeMatch);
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
            if (isActivePanel) {
                showPanel(p);
            } else {
                hidePanel(p);
            }
        });

        tab.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });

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
                    if (isActivePanel) showPanel(p);
                    else hidePanel(p);
                });
                return;
            }
        }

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
                hidePanel(p);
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
        const shadow = attachComponentShadow(this, {
            template: getTabTemplate,
            sheet: tabSheet,
            cssText: tab
        });

        this.#iconWrap = shadow.querySelector('.tab__icon');
        this.#badgeWrap = shadow.querySelector('.tab__badge');
        this.#iconSlot = shadow.querySelector('slot[name="icon"]');
        this.#badgeSlot = shadow.querySelector('slot[name="badge"]');
        this.#closeBtn = shadow.querySelector('.tab__close');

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
        attachComponentShadow(this, {
            template: getTabPanelTemplate,
            sheet: tabPanelSheet,
            cssText: tab_panel
        });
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

const badge_sheet = createStyleSheet(badge);
const badge_getTemplate = createTemplate(`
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
`);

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
        const shadow = attachComponentShadow(this, {
            template: badge_getTemplate,
            sheet: badge_sheet,
            cssText: badge
        });

        this.#badge = shadow.querySelector('.badge');
        this.#iconWrap = shadow.querySelector('.badge__icon');
        this.#iconSlot = shadow.querySelector('slot[name="icon"]');
        this.#labelWrap = shadow.querySelector('.badge__label');
        this.#valueEl = shadow.querySelector('.badge__value');
        this.#defaultSlot = shadow.querySelector('slot:not([name])');
        this.#closeBtn = shadow.querySelector('.badge__close');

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

    async dismiss() {
        const event = new CustomEvent('dismiss', {
            bubbles: true,
            composed: true,
            cancelable: true
        });
        this.dispatchEvent(event);
        if (event.defaultPrevented) return;

        const reduceMotion = typeof window !== 'undefined' &&
            window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

        if (!reduceMotion && typeof this.animate === 'function') {
            try {
                const anim = this.animate(
                    [
                        { opacity: 1, transform: 'scale(1)' },
                        { opacity: 0, transform: 'scale(0.92)' }
                    ],
                    { duration: 150, easing: 'ease-out', fill: 'forwards' }
                );
                await anim.finished;
            } catch {
                // ignore aborted animation
            }
        }

        // Dispatch before removal so bubbling listeners still receive it
        this.dispatchEvent(new CustomEvent('dismissed', { bubbles: true, composed: true }));
        this.remove();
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



const pagination_sheet = createStyleSheet(pagination);
const pagination_getTemplate = createTemplate(`
    <nav class="pagination" part="base" aria-label="Pagination"></nav>
`);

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
        const shadow = attachComponentShadow(this, {
            template: pagination_getTemplate,
            sheet: pagination_sheet,
            cssText: pagination
        });
        this.#nav = shadow.querySelector('nav.pagination');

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

        // Capture focus before rebuilding DOM so keyboard users never lose focus to <body>
        const prevActive = this.shadowRoot?.activeElement;
        let focusKey = null;
        if (prevActive) {
            if (prevActive.classList?.contains('pagination__select')) {
                focusKey = { type: 'select' };
            } else if (prevActive.dataset?.action) {
                focusKey = { type: 'action', value: prevActive.dataset.action };
            } else if (prevActive.dataset?.page) {
                focusKey = { type: 'page', value: prevActive.dataset.page };
            }
        }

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

        // Restore keyboard focus after re-render
        if (focusKey) {
            let nextFocus = null;
            if (focusKey.type === 'select') {
                nextFocus = this.#nav.querySelector('.pagination__select:not(:disabled)');
            } else if (focusKey.type === 'action') {
                nextFocus = this.#nav.querySelector(`button[data-action="${focusKey.value}"]:not(:disabled)`);
            } else if (focusKey.type === 'page') {
                nextFocus = this.#nav.querySelector(`button[data-page="${focusKey.value}"]:not(:disabled)`);
            }
            if (!nextFocus) {
                nextFocus = this.#nav.querySelector('button[aria-current="page"]');
            }
            nextFocus?.focus?.();
        }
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

const switch_sheet = createStyleSheet(switch_switch);
const switch_getTemplate = createTemplate(`
    <div class="switch" part="base">
        <button type="button" role="switch" class="switch__control" part="control" aria-checked="false">
            <span class="switch__track-on" aria-hidden="true"></span>
            <span class="switch__track-off" aria-hidden="true"></span>
            <span class="switch__thumb" part="thumb">
                <span class="switch__spinner" aria-hidden="true"></span>
            </span>
        </button>
        <span class="switch__label switch__label--empty" part="label">
            <slot></slot>
        </span>
    </div>
`);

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
    #formDisabled = false;
    #labelId = `fz-switch-label-${++switch_uidCounter}`;

    constructor() {
        super();
        this.#internals = typeof this.attachInternals === 'function' ? this.attachInternals() : null;

        const shadow = attachComponentShadow(this, {
            template: switch_getTemplate,
            sheet: switch_sheet,
            cssText: switch_switch,
            delegatesFocus: true
        });

        this.#wrapper = shadow.querySelector('.switch');
        this.#control = shadow.querySelector('.switch__control');
        this.#onText = shadow.querySelector('.switch__track-on');
        this.#offText = shadow.querySelector('.switch__track-off');
        this.#labelEl = shadow.querySelector('.switch__label');
        this.#labelEl.id = this.#labelId;
        this.#labelSlot = shadow.querySelector('slot');

        this.#labelSlot.addEventListener('slotchange', () => this.#sync());

        this.#wrapper.addEventListener('click', (event) => {
            event.preventDefault();
            if (this.#isEffectivelyDisabled() || this.readonly || this.loading) return;
            this.#control.focus();
            this.toggle();
            this.dispatchEvent(new InputEvent('input', { bubbles: true, composed: true }));
            this.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
        });
    }

    get form() {
        return this.#internals?.form ?? null;
    }

    get validity() {
        return this.#internals?.validity;
    }

    get validationMessage() {
        return this.#internals?.validationMessage ?? '';
    }

    get willValidate() {
        return this.#internals?.willValidate ?? false;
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
        // Store separately so re-enabling an ancestor <fieldset> works cleanly
        this.#formDisabled = Boolean(disabled);
        this.#sync();
    }

    formStateRestoreCallback(state) {
        if (state === null || state === undefined) {
            this.checked = false;
        } else {
            this.checked = true;
        }
        this.#sync();
    }

    toggle() {
        if (this.#isEffectivelyDisabled() || this.readonly) return this.checked;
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

    #isEffectivelyDisabled() {
        return this.disabled || this.#formDisabled;
    }

    #sync() {
        if (!this.#control) return;

        const isChecked = this.checked;
        const isDisabled = this.#isEffectivelyDisabled();
        const isReadonly = this.readonly;
        const isLoading = this.loading;

        this.#control.setAttribute('aria-checked', isChecked ? 'true' : 'false');
        this.#control.disabled = isDisabled;
        this.#wrapper.classList.toggle('switch--disabled', isDisabled);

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

        if (this.#internals?.states) {
            this.#internals.states[isChecked ? 'add' : 'delete']('checked');
            this.#internals.states[isDisabled ? 'add' : 'delete']('disabled');
            this.#internals.states[isLoading ? 'add' : 'delete']('loading');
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



const spinner_sheet = createStyleSheet(spinner);
const spinner_getTemplate = createTemplate(`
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
`);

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
        const shadow = attachComponentShadow(this, {
            template: spinner_getTemplate,
            sheet: spinner_sheet,
            cssText: spinner
        });

        this.#root = shadow.querySelector('.spinner');
        this.#labelWrap = shadow.querySelector('.spinner__label');
        this.#labelSlot = shadow.querySelector('slot');
        this.#srOnly = shadow.querySelector('.sr-only');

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



const progress_sheet = createStyleSheet(progress);
const progress_getTemplate = createTemplate(`
    <div class="progress" part="base">
        <div class="progress__header progress__header--empty" part="header">
            <span class="progress__label" part="label">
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
`);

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
        const shadow = attachComponentShadow(this, {
            template: progress_getTemplate,
            sheet: progress_sheet,
            cssText: progress
        });

        this.#root = shadow.querySelector('.progress');
        this.#header = shadow.querySelector('.progress__header');
        this.#labelEl = shadow.querySelector('.progress__label');
        this.#labelEl.id = this.#labelId;
        this.#labelSlot = shadow.querySelector('slot');
        this.#labelFallback = shadow.querySelector('.progress__label-fallback');
        this.#valueEl = shadow.querySelector('.progress__value');
        this.#track = shadow.querySelector('.progress__track');
        this.#bufferEl = shadow.querySelector('.progress__buffer');
        this.#bar = shadow.querySelector('.progress__bar');
        this.#insideValueEl = shadow.querySelector('.progress__inside-value');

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
            this.#bar.style.removeProperty('--_progress-scale');
        } else {
            const pct = this.#percentOf(val, min, max);
            const clampedVal = Math.max(min, Math.min(max, val));
            this.#track.setAttribute('aria-valuenow', String(clampedVal));
            this.#bar.style.setProperty('--_progress-scale', String(pct / 100));
            displayText = this.getAttribute('value-text') || `${Math.round(pct)}%`;
        }

        const valueTextAttr = this.getAttribute('value-text');
        if (valueTextAttr) {
            this.#track.setAttribute('aria-valuetext', valueTextAttr);
        } else {
            this.#track.removeAttribute('aria-valuetext');
        }

        if (buffer !== null && !isIndeterminate) {
            this.#bufferEl.style.setProperty('--_buffer-scale', String(this.#percentOf(buffer, min, max) / 100));
            this.#bufferEl.style.display = '';
        } else {
            this.#bufferEl.style.setProperty('--_buffer-scale', '0');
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

const tooltip_sheet = createStyleSheet(tooltip);
const tooltip_getTemplate = createTemplate(`
    <span class="tooltip" part="base">
        <span class="tooltip__trigger" part="trigger">
            <slot></slot>
        </span>
        <span class="tooltip__bubble" role="tooltip" data-placement="top" part="bubble">
            <span class="tooltip__arrow" aria-hidden="true"></span>
            <slot name="content">
                <span class="tooltip__text"></span>
            </slot>
        </span>
    </span>
`);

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
    #triggerSlot;
    #bubble;
    #contentSlot;
    #textEl;
    #openTimer = null;
    #closeTimer = null;
    #isSyncing = false;
    #isOpenState = false;
    #useNativePopover = false;
    #id = `fz-tooltip-${++tooltip_uidCounter}`;

    #onMouseEnter = () => {
        if (this.#usesTrigger('hover')) this.#scheduleOpen();
    };

    #onMouseLeave = () => {
        if (this.#usesTrigger('hover')) this.#scheduleClose();
    };

    #onBubbleEnter = () => {
        // WCAG 1.4.13 Hoverable: moving pointer onto tooltip keeps it open
        if (this.#usesTrigger('hover')) this.#clearTimers();
    };

    #onBubbleLeave = () => {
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

    #onReposition = () => {
        if (this.#useNativePopover && !supportsAnchorPositioning() && this.#isOpenState) {
            positionFloatingFallback(this.#triggerEl, this.#bubble, this.placement, 8);
        }
    };

    #onNativeToggle = (event) => {
        const opened = event.newState === 'open';
        this.#isOpenState = opened;
        this.#root.classList.toggle('tooltip--open', opened);
        this.#isSyncing = true;
        this.toggleAttribute('open', opened);
        this.#isSyncing = false;
        if (opened) {
            if (!supportsAnchorPositioning()) {
                positionFloatingFallback(this.#triggerEl, this.#bubble, this.placement, 8);
                window.addEventListener('scroll', this.#onReposition, true);
                window.addEventListener('resize', this.#onReposition);
            }
        } else {
            this.#cleanupRepositionListeners();
            clearFloatingFallback(this.#bubble);
        }
    };

    constructor() {
        super();
        const shadow = attachComponentShadow(this, {
            template: tooltip_getTemplate,
            sheet: tooltip_sheet,
            cssText: tooltip
        });

        this.#root = shadow.querySelector('.tooltip');
        this.#triggerEl = shadow.querySelector('.tooltip__trigger');
        this.#triggerSlot = shadow.querySelector('slot:not([name])');
        this.#bubble = shadow.querySelector('.tooltip__bubble');
        this.#bubble.id = this.#id;
        this.#contentSlot = shadow.querySelector('slot[name="content"]');
        this.#textEl = shadow.querySelector('.tooltip__text');

        this.#useNativePopover = supportsPopover();
        if (this.#useNativePopover) {
            this.#bubble.setAttribute('popover', supportsPopoverHint() ? 'hint' : 'manual');
            this.#bubble.addEventListener('toggle', this.#onNativeToggle);
        }

        this.#contentSlot.addEventListener('slotchange', () => this.#sync());
        this.#triggerSlot.addEventListener('slotchange', () => this.#syncAriaDescription());
    }

    get open() {
        return this.#isOpenState;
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
        this.#bubble.addEventListener('mouseenter', this.#onBubbleEnter);
        this.#bubble.addEventListener('mouseleave', this.#onBubbleLeave);
        this.addEventListener('focusin', this.#onFocusIn);
        this.addEventListener('focusout', this.#onFocusOut);
        this.addEventListener('keydown', this.#onKeyDown);
        this.#triggerEl.addEventListener('click', this.#onTriggerClick);
        this.#sync();
        this.#syncAriaDescription();
        if (this.hasAttribute('open')) {
            this.show();
        }
    }

    disconnectedCallback() {
        this.#clearTimers();
        this.removeEventListener('mouseenter', this.#onMouseEnter);
        this.removeEventListener('mouseleave', this.#onMouseLeave);
        this.#bubble.removeEventListener('mouseenter', this.#onBubbleEnter);
        this.#bubble.removeEventListener('mouseleave', this.#onBubbleLeave);
        this.removeEventListener('focusin', this.#onFocusIn);
        this.removeEventListener('focusout', this.#onFocusOut);
        this.removeEventListener('keydown', this.#onKeyDown);
        this.#triggerEl.removeEventListener('click', this.#onTriggerClick);
        document.removeEventListener('click', this.#onDocumentClick);
        this.#cleanupRepositionListeners();
        if (this.#useNativePopover && this.#bubble.matches?.(':popover-open')) {
            try { this.#bubble.hidePopover(); } catch { /* ignore */ }
        }
    }

    attributeChangedCallback(name) {
        if (this.#isSyncing) return;
        if (name === 'open') {
            if (this.hasAttribute('open')) this.show();
            else this.hide();
        } else {
            this.#sync();
            this.#syncAriaDescription();
            this.#onReposition();
        }
    }

    show() {
        this.#clearTimers();
        if (this.disabled || !this.#hasContent()) return;
        this.#sync();

        if (this.#useNativePopover && this.isConnected) {
            try {
                if (!this.#bubble.matches?.(':popover-open')) {
                    this.#bubble.showPopover();
                }
                if (this.#usesTrigger('click')) {
                    document.addEventListener('click', this.#onDocumentClick);
                }
                return;
            } catch {
                // Fall back to class-based rendering
            }
        }

        this.#isOpenState = true;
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
        document.removeEventListener('click', this.#onDocumentClick);

        if (this.#useNativePopover && this.#bubble.matches?.(':popover-open')) {
            try {
                this.#bubble.hidePopover();
                return;
            } catch {
                // Fall through
            }
        }

        this.#isOpenState = false;
        this.#root.classList.remove('tooltip--open');
        this.#isSyncing = true;
        this.removeAttribute('open');
        this.#isSyncing = false;
        this.#cleanupRepositionListeners();
        clearFloatingFallback(this.#bubble);
    }

    toggle() {
        if (this.open) this.hide();
        else this.show();
    }

    #cleanupRepositionListeners() {
        if (typeof window !== 'undefined') {
            window.removeEventListener('scroll', this.#onReposition, true);
            window.removeEventListener('resize', this.#onReposition);
        }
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

    #getDescriptionText() {
        const text = (this.getAttribute('content') ?? this.getAttribute('text') ?? '').trim();
        if (text) return text;
        return this.#contentSlot
            .assignedNodes({ flatten: true })
            .map((n) => n.textContent || '')
            .join(' ')
            .replace(/\s+/g, ' ')
            .trim();
    }

    #syncAriaDescription() {
        const slottedTrigger = this.#triggerSlot?.assignedElements?.()[0];
        if (!slottedTrigger) return;
        if ('ariaDescribedByElements' in slottedTrigger) {
            slottedTrigger.ariaDescribedByElements = [this.#bubble];
        } else if (!slottedTrigger.hasAttribute('aria-describedby') && !slottedTrigger.hasAttribute('aria-description')) {
            const desc = this.#getDescriptionText();
            if (desc) {
                slottedTrigger.setAttribute('aria-description', desc);
            }
        }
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

const popover_sheet = createStyleSheet(popover);
const popover_getTemplate = createTemplate(`
    <div class="popover" part="base">
        <span class="popover__trigger" part="trigger">
            <slot name="trigger"></slot>
        </span>
        <div class="popover__panel" role="dialog" data-placement="bottom" part="panel">
            <div class="popover__content">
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
    </div>
`);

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
    #useNativePopover = false;
    #isOpenState = false;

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

    #onReposition = () => {
        if (this.#useNativePopover && !supportsAnchorPositioning() && this.#isOpenState) {
            positionFloatingFallback(this.#triggerWrap, this.#panel, this.placement, 10);
        }
    };

    #onNativeToggle = (event) => {
        const opened = event.newState === 'open';
        if (opened === this.#isOpenState) return;
        this.#isOpenState = opened;
        this.#root.classList.toggle('popover--open', opened);
        this.#isSyncing = true;
        this.toggleAttribute('open', opened);
        this.#isSyncing = false;
        this.#syncTriggerExpanded(opened);

        if (opened) {
            if (!supportsAnchorPositioning()) {
                positionFloatingFallback(this.#triggerWrap, this.#panel, this.placement, 10);
                window.addEventListener('scroll', this.#onReposition, true);
                window.addEventListener('resize', this.#onReposition);
            }
            this.dispatchEvent(new CustomEvent('open', { bubbles: true, composed: true }));
        } else {
            this.#cleanupRepositionListeners();
            clearFloatingFallback(this.#panel);
            this.dispatchEvent(new CustomEvent('close', { bubbles: true, composed: true }));
        }
    };

    constructor() {
        super();
        const shadow = attachComponentShadow(this, {
            template: popover_getTemplate,
            sheet: popover_sheet,
            cssText: popover
        });

        this.#root = shadow.querySelector('.popover');
        this.#triggerSlot = shadow.querySelector('slot[name="trigger"]');
        this.#triggerWrap = shadow.querySelector('.popover__trigger');
        this.#panel = shadow.querySelector('.popover__panel');
        this.#header = shadow.querySelector('.popover__header');
        this.#titleWrap = shadow.querySelector('.popover__title');
        this.#titleFallback = shadow.querySelector('.popover__title-fallback');
        this.#titleSlot = shadow.querySelector('slot[name="title"]');
        this.#closeBtn = shadow.querySelector('.popover__close');
        this.#footer = shadow.querySelector('.popover__footer');
        this.#footerSlot = shadow.querySelector('slot[name="footer"]');

        this.#useNativePopover = supportsPopover();
        if (this.#useNativePopover) {
            this.#syncPopoverMode();
            this.#panel.addEventListener('toggle', this.#onNativeToggle);
        }

        this.#titleSlot.addEventListener('slotchange', () => this.#sync());
        this.#footerSlot.addEventListener('slotchange', () => this.#sync());

        this.#closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.hide();
        });
    }

    get open() {
        return this.#isOpenState;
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
        this.#syncPopoverMode();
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
        this.#cleanupRepositionListeners();
        if (this.#useNativePopover && this.#panel.matches?.(':popover-open')) {
            try { this.#panel.hidePopover(); } catch { /* ignore */ }
        }
    }

    attributeChangedCallback(name) {
        if (this.#isSyncing) return;
        if (name === 'open') {
            if (this.hasAttribute('open')) this.show();
            else this.hide();
        } else {
            if (name === 'trigger') this.#syncPopoverMode();
            this.#sync();
            this.#onReposition();
        }
    }

    show() {
        if (this.disabled || this.open) return;
        this.#syncPopoverMode();
        this.#sync();

        if (this.#useNativePopover && this.isConnected) {
            try {
                if (!this.#panel.matches?.(':popover-open')) {
                    this.#panel.showPopover();
                }
                return;
            } catch {
                // Fall back to class-based rendering if showPopover throws
            }
        }

        this.#isOpenState = true;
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

        if (this.#useNativePopover && this.#panel.matches?.(':popover-open')) {
            try {
                this.#panel.hidePopover();
                return;
            } catch {
                // Fall through to manual cleanup
            }
        }

        this.#isOpenState = false;
        this.#root.classList.remove('popover--open');
        this.#isSyncing = true;
        this.removeAttribute('open');
        this.#isSyncing = false;
        this.#syncTriggerExpanded(false);
        document.removeEventListener('click', this.#onDocumentClick);
        this.#cleanupRepositionListeners();
        clearFloatingFallback(this.#panel);
        this.dispatchEvent(new CustomEvent('close', { bubbles: true, composed: true }));
    }

    close() {
        this.hide();
    }

    toggle() {
        if (this.open) this.hide();
        else this.show();
    }

    #cleanupRepositionListeners() {
        if (typeof window !== 'undefined') {
            window.removeEventListener('scroll', this.#onReposition, true);
            window.removeEventListener('resize', this.#onReposition);
        }
    }

    #syncPopoverMode() {
        if (!this.#useNativePopover || !this.#panel) return;
        const mode = this.#usesTrigger('manual') || this.#usesTrigger('hover') ? 'manual' : 'auto';
        if (this.#panel.getAttribute('popover') !== mode) {
            this.#panel.setAttribute('popover', mode);
        }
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

const combobox_sheet = createStyleSheet(combobox);
const combobox_getTemplate = createTemplate(`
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
        <ul class="combobox__listbox" role="listbox" part="listbox"></ul>
        <div class="combobox__source" aria-hidden="true"><slot></slot></div>
    </div>
`);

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
    #formDisabled = false;
    #useNativePopover = false;
    #listboxId = `fz-combobox-list-${++combobox_uidCounter}`;

    #onDocumentClick = (event) => {
        if (!event.composedPath().includes(this)) {
            this.close();
        }
    };

    #onReposition = () => {
        if (this.#useNativePopover && !supportsAnchorPositioning() && this.#isOpen) {
            positionFloatingFallback(this.#control, this.#listbox, 'bottom-start', 4, { matchWidth: true });
        }
    };

    constructor() {
        super();
        this.#internals = typeof this.attachInternals === 'function' ? this.attachInternals() : null;

        const shadow = attachComponentShadow(this, {
            template: combobox_getTemplate,
            sheet: combobox_sheet,
            cssText: combobox,
            delegatesFocus: true
        });

        this.#root = shadow.querySelector('.combobox');
        this.#control = shadow.querySelector('.combobox__control');
        this.#valuesWrap = shadow.querySelector('.combobox__values');
        this.#input = shadow.querySelector('.combobox__input');
        this.#clearBtn = shadow.querySelector('.combobox__clear');
        this.#caretBtn = shadow.querySelector('.combobox__caret');
        this.#listbox = shadow.querySelector('.combobox__listbox');

        this.#listbox.id = this.#listboxId;
        this.#input.setAttribute('aria-controls', this.#listboxId);

        this.#useNativePopover = supportsPopover();
        if (this.#useNativePopover) {
            this.#listbox.setAttribute('popover', 'manual');
        }

        this.#control.addEventListener('click', (e) => {
            if (this.#isEffectivelyDisabled() || this.readonly) return;
            if (e.target.closest('.combobox__clear') || e.target.closest('.combobox__caret') || e.target.closest('.combobox__chip-remove')) return;
            this.#input.focus();
            if (!this.#isOpen) this.open();
        });

        this.#caretBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (this.#isEffectivelyDisabled() || this.readonly) return;
            this.toggle();
            this.#input.focus();
        });

        this.#clearBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (this.#isEffectivelyDisabled() || this.readonly) return;
            this.#selected = [];
            this.#query = '';
            this.#input.value = '';
            this.#syncSelection();
            this.#emitChange();
            this.#renderList();
            this.#input.focus();
        });

        this.#input.addEventListener('input', () => {
            if (this.#isEffectivelyDisabled() || this.readonly) return;
            this.#query = this.#input.value;
            if (!this.#isOpen) this.open();
            this.#filterAndRender(true);
            this.#onReposition();
            this.dispatchEvent(new InputEvent('input', { bubbles: true, composed: true }));
        });

        this.#input.addEventListener('focus', () => {
            if (this.#isEffectivelyDisabled() || this.readonly) return;
            if (!this.multiple && this.#selected.length > 0 && !this.#isOpen) {
                this.#input.select();
            }
        });

        this.#input.addEventListener('keydown', (e) => this.#onKeyDown(e));

        this.#listbox.addEventListener('mousedown', (e) => {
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

    get validity() {
        return this.#internals?.validity;
    }

    get validationMessage() {
        return this.#internals?.validationMessage ?? '';
    }

    get willValidate() {
        return this.#internals?.willValidate ?? false;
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
        this.#cleanupRepositionListeners();
        if (this.#useNativePopover && this.#listbox.matches?.(':popover-open')) {
            try { this.#listbox.hidePopover(); } catch { /* ignore */ }
        }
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
        this.#formDisabled = Boolean(disabled);
        this.#syncState();
        this.#syncSelection();
    }

    formStateRestoreCallback(state) {
        if (state === null || state === undefined) return;
        if (state instanceof FormData) {
            this.selectedValues = state.getAll(this.name).map(String);
        } else {
            this.value = String(state);
        }
    }

    checkValidity() {
        return this.#internals ? this.#internals.checkValidity() : !(this.required && this.#selected.length === 0);
    }

    reportValidity() {
        return this.#internals ? this.#internals.reportValidity() : this.checkValidity();
    }

    open() {
        if (this.#isEffectivelyDisabled() || this.readonly || this.#isOpen) return;
        this.#isOpen = true;
        this.#root.classList.add('combobox--open');
        this.#input.setAttribute('aria-expanded', 'true');
        if (this.#internals?.states) this.#internals.states.add('open');
        this.#isSyncing = true;
        this.setAttribute('open', '');
        this.#isSyncing = false;
        this.#filterAndRender(true);

        if (this.#useNativePopover && this.isConnected) {
            try {
                if (!this.#listbox.matches?.(':popover-open')) {
                    this.#listbox.showPopover();
                }
                if (!supportsAnchorPositioning()) {
                    positionFloatingFallback(this.#control, this.#listbox, 'bottom-start', 4, { matchWidth: true });
                    window.addEventListener('scroll', this.#onReposition, true);
                    window.addEventListener('resize', this.#onReposition);
                }
            } catch {
                // Fallback to regular positioning
            }
        }

        document.addEventListener('click', this.#onDocumentClick);
        this.dispatchEvent(new CustomEvent('open', { bubbles: true, composed: true }));
    }

    close() {
        if (!this.#isOpen) return;
        this.#isOpen = false;
        this.#root.classList.remove('combobox--open');
        this.#input.setAttribute('aria-expanded', 'false');
        this.#input.removeAttribute('aria-activedescendant');
        if (this.#internals?.states) this.#internals.states.delete('open');
        this.#highlightIndex = -1;
        this.#query = '';
        this.#syncInputText();
        this.#isSyncing = true;
        this.removeAttribute('open');
        this.#isSyncing = false;

        if (this.#useNativePopover && this.#listbox.matches?.(':popover-open')) {
            try { this.#listbox.hidePopover(); } catch { /* ignore */ }
        }
        this.#cleanupRepositionListeners();
        clearFloatingFallback(this.#listbox);

        document.removeEventListener('click', this.#onDocumentClick);
        this.dispatchEvent(new CustomEvent('close', { bubbles: true, composed: true }));
    }

    toggle() {
        if (this.#isOpen) this.close();
        else this.open();
    }

    #isEffectivelyDisabled() {
        return this.disabled || this.#formDisabled;
    }

    #cleanupRepositionListeners() {
        if (typeof window !== 'undefined') {
            window.removeEventListener('scroll', this.#onReposition, true);
            window.removeEventListener('resize', this.#onReposition);
        }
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
        const isDisabled = this.#isEffectivelyDisabled();
        this.#input.disabled = isDisabled;
        this.#input.readOnly = this.readonly;
        this.#clearBtn.disabled = isDisabled;
        this.#caretBtn.disabled = isDisabled;
        this.#control.classList.toggle('combobox__control--disabled', isDisabled);

        if (this.#internals?.states) {
            this.#internals.states[isDisabled ? 'add' : 'delete']('disabled');
        }

        const placeholder = this.getAttribute('placeholder') || 'Select…';
        this.#input.placeholder = (this.multiple && this.#selected.length > 0) ? '' : placeholder;

        const ariaLabel = this.getAttribute('label') || this.getAttribute('aria-label');
        if (ariaLabel) this.#input.setAttribute('aria-label', ariaLabel);
        else this.#input.removeAttribute('aria-label');

        this.#listbox.setAttribute('aria-multiselectable', this.multiple ? 'true' : 'false');
    }

    #syncSelection() {
        if (!this.#valuesWrap) return;
        const isDisabled = this.#isEffectivelyDisabled();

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
                setSafeHTML(removeBtn, combobox_CLOSE_ICON, { allowSvg: true });
                removeBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    if (this.#isEffectivelyDisabled() || this.readonly) return;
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

        this.#clearBtn.classList.toggle('combobox__clear--visible', this.clearable && this.#selected.length > 0 && !isDisabled);

        this.#isSyncing = true;
        if (this.#selected.length > 0) {
            this.setAttribute('value', this.value);
        } else {
            this.removeAttribute('value');
        }
        this.#isSyncing = false;

        if (this.#internals) {
            if (isDisabled || this.#selected.length === 0) {
                this.#internals.setFormValue(null);
            } else if (this.multiple && this.name && typeof FormData !== 'undefined') {
                const fd = new FormData();
                for (const val of this.#selected) fd.append(this.name, val);
                this.#internals.setFormValue(fd);
            } else {
                this.#internals.setFormValue(this.#selected[0] ?? null);
            }

            const isInvalid = this.required && this.#selected.length === 0 && !isDisabled;
            if (isInvalid) {
                this.#internals.setValidity({ valueMissing: true }, 'Please select an option.', this.#input);
            } else {
                this.#internals.setValidity({});
            }
            if (this.#internals.states) {
                this.#internals.states[isInvalid ? 'add' : 'delete']('invalid');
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
            setSafeHTML(checkSpan, CHECK_ICON, { allowSvg: true });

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
            this.#onReposition();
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
        if (this.#isEffectivelyDisabled() || this.readonly) return;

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
            // IME-safe: ignore Enter confirming composition text
            if (event.isComposing) return;
            event.preventDefault();
            const item = this.#filtered[this.#highlightIndex];
            if (item && !item.disabled) this.#selectOption(item);
        } else if (event.key === 'Escape' && this.#isOpen) {
            event.preventDefault();
            event.stopPropagation();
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

const file_upload_sheet = createStyleSheet(file_upload);
const file_upload_getTemplate = createTemplate(`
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
`);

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
        if (rule.startsWith('.')) return name.endsWith(rule);
        if (rule.endsWith('/*')) return type.startsWith(rule.slice(0, -1));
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
    #formDisabled = false;

    constructor() {
        super();
        this.#internals = typeof this.attachInternals === 'function' ? this.attachInternals() : null;

        const shadow = attachComponentShadow(this, {
            template: file_upload_getTemplate,
            sheet: file_upload_sheet,
            cssText: file_upload,
            delegatesFocus: true
        });

        this.#input = shadow.querySelector('.upload__input');
        this.#dropzone = shadow.querySelector('.upload__dropzone');
        this.#labelEl = shadow.querySelector('.upload__label-fallback');
        this.#hintEl = shadow.querySelector('.upload__hint');
        this.#errorsEl = shadow.querySelector('.upload__errors');
        this.#listEl = shadow.querySelector('.upload__list');

        this.#dropzone.addEventListener('click', () => this.openPicker());
        this.#dropzone.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                this.openPicker();
            } else if (e.key === ' ') {
                e.preventDefault();
            }
        });
        this.#dropzone.addEventListener('keyup', (e) => {
            if (e.key === ' ') {
                e.preventDefault();
                this.openPicker();
            }
        });

        this.#dropzone.addEventListener('dragenter', (e) => {
            e.preventDefault();
            if (this.#isEffectivelyDisabled()) return;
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
            if (this.#isEffectivelyDisabled()) return;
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

    get validity() {
        return this.#internals?.validity;
    }

    get validationMessage() {
        return this.#internals?.validationMessage ?? '';
    }

    get willValidate() {
        return this.#internals?.willValidate ?? false;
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
        this.#formDisabled = Boolean(disabled);
        this.#sync();
    }

    formStateRestoreCallback() {
        this.#syncFormValue();
    }

    checkValidity() {
        return this.#internals ? this.#internals.checkValidity() : !(this.required && this.#files.length === 0);
    }

    reportValidity() {
        return this.#internals ? this.#internals.reportValidity() : this.checkValidity();
    }

    openPicker() {
        if (this.#isEffectivelyDisabled()) return;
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

    #isEffectivelyDisabled() {
        return this.disabled || this.#formDisabled;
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
                setSafeHTML(preview, FILE_ICON, { allowSvg: true });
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
            setSafeHTML(removeBtn, REMOVE_ICON, { allowSvg: true });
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
        const isDisabled = this.#isEffectivelyDisabled();
        if (!this.#internals) return;
        if (isDisabled || this.#files.length === 0) {
            this.#internals.setFormValue(null);
        } else if (this.multiple && this.name && typeof FormData !== 'undefined') {
            const fd = new FormData();
            for (const file of this.#files) fd.append(this.name, file);
            this.#internals.setFormValue(fd);
        } else {
            this.#internals.setFormValue(this.#files[0] ?? null);
        }

        if (this.required && this.#files.length === 0 && !isDisabled) {
            this.#internals.setValidity({ valueMissing: true }, 'Please select a file.', this.#dropzone);
        } else {
            this.#internals.setValidity({});
        }
    }

    #sync() {
        if (!this.#input) return;

        const isDisabled = this.#isEffectivelyDisabled();
        const accept = this.getAttribute('accept');
        if (accept) this.#input.setAttribute('accept', accept);
        else this.#input.removeAttribute('accept');

        this.#input.multiple = this.multiple;
        this.#input.disabled = isDisabled;

        this.#dropzone.classList.toggle('upload__dropzone--disabled', isDisabled);
        this.#dropzone.setAttribute('tabindex', isDisabled ? '-1' : '0');
        this.#dropzone.setAttribute('aria-disabled', isDisabled ? 'true' : 'false');

        if (this.#internals?.states) {
            this.#internals.states[isDisabled ? 'add' : 'delete']('disabled');
        }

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

const drawer_sheet = createStyleSheet(drawer);
const drawer_getTemplate = createTemplate(`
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
`);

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
    #isClosing = false;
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
        const shadow = attachComponentShadow(this, {
            template: drawer_getTemplate,
            sheet: drawer_sheet,
            cssText: drawer
        });

        this.#dialog = shadow.querySelector('dialog.drawer');
        this.#surface = shadow.querySelector('.drawer__surface');
        this.#header = shadow.querySelector('.drawer__header');
        this.#iconWrap = shadow.querySelector('.drawer__icon');
        this.#titleWrap = shadow.querySelector('.drawer__title');
        this.#titleFallback = shadow.querySelector('.drawer__title-fallback');
        this.#closeBtn = shadow.querySelector('.drawer__close');
        this.#footer = shadow.querySelector('.drawer__footer');
        this.#titleSlot = shadow.querySelector('slot[name="title"]');
        this.#iconSlot = shadow.querySelector('slot[name="icon"]');
        this.#footerSlot = shadow.querySelector('slot[name="footer"]');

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
            if (this.persistent || this.hasAttribute('no-escape')) {
                event.preventDefault();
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
            if (cancelEvent.defaultPrevented) {
                event.preventDefault();
                return;
            }
            if (!canTransitionTopLayer()) {
                event.preventDefault();
                this.close('cancel', 'escape');
            } else {
                this.#lastCloseReason = 'escape';
            }
        });

        // Progressive enhancement fallback for browsers without native <dialog closedby>
        if (typeof HTMLDialogElement !== 'undefined' && !('closedBy' in HTMLDialogElement.prototype)) {
            this.#dialog.addEventListener('pointerdown', (event) => {
                this.#pointerDownOnBackdrop = event.target === this.#dialog;
            });

            this.#dialog.addEventListener('click', (event) => {
                if (this.nonModal) {
                    this.#pointerDownOnBackdrop = false;
                    return;
                }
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
        }

        this.#dialog.addEventListener('close', () => {
            this.#clearClosingState();
            this.#isSyncingOpen = true;
            this.removeAttribute('open');
            this.#isSyncingOpen = false;

            const returnValue = this.#dialog.returnValue;
            this.#dialog.returnValue = '';

            const reason = this.#lastCloseReason;
            this.#lastCloseReason = 'api';

            this.dispatchEvent(new CustomEvent('close', {
                bubbles: true,
                composed: true,
                detail: { returnValue, reason }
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
        this.#syncClosedBy();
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
        this.#clearClosingState();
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
        } else if (name === 'non-modal' || name === 'modal' || name === 'persistent' || name === 'static' || name === 'no-backdrop-close') {
            this.#syncClosedBy();
        }
    }

    showModal() {
        if (this.#isClosing) this.#clearClosingState();
        if (this.#dialog.open) return;
        if (!this.isConnected) {
            this.#isSyncingOpen = true;
            this.setAttribute('open', '');
            this.#isSyncingOpen = false;
            return;
        }
        this.#syncClosedBy();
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
        if (this.#isClosing) this.#clearClosingState();
        if (this.#dialog.open) return;
        if (!this.isConnected) {
            this.#isSyncingOpen = true;
            this.setAttribute('open', '');
            this.#isSyncingOpen = false;
            return;
        }
        if (this.nonModal) {
            this.#syncClosedBy();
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

    async close(returnValue, reason = 'api') {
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
        const valueArg = returnValue !== undefined ? String(returnValue) : undefined;

        const prefersReducedMotion = typeof window !== 'undefined'
            && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

        if (prefersReducedMotion || canTransitionTopLayer()) {
            this.#dialog.close(valueArg);
            return;
        }

        this.#isClosing = true;
        this.#dialog.setAttribute('data-closing', '');
        const animations = typeof this.#dialog.getAnimations === 'function'
            ? this.#dialog.getAnimations({ subtree: true })
            : [];
        if (animations.length > 0) {
            await Promise.race([
                Promise.allSettled(animations.map((a) => a.finished)),
                new Promise((resolve) => setTimeout(resolve, 350))
            ]);
        }
        this.#clearClosingState();
        if (this.#dialog.open) {
            this.#dialog.close(valueArg);
        }
    }

    #clearClosingState() {
        this.#isClosing = false;
        this.#dialog.removeAttribute('data-closing');
    }

    toggle() {
        if (this.open) this.close();
        else this.show();
    }

    #syncClosedBy() {
        if (!this.#dialog) return;
        if (this.nonModal) {
            this.#dialog.removeAttribute('closedby');
        } else if (this.persistent) {
            this.#dialog.setAttribute('closedby', 'none');
        } else if (this.hasAttribute('no-backdrop-close')) {
            this.#dialog.setAttribute('closedby', 'closerequest');
        } else {
            this.#dialog.setAttribute('closedby', 'any');
        }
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



const skeleton_sheet = createStyleSheet(skeleton);
const skeleton_getTemplate = createTemplate(`
    <div class="skeleton" part="base" data-variant="text" data-effect="shimmer">
        <div class="skeleton__bones" part="bones" aria-hidden="true"></div>
        <span class="sr-only"></span>
    </div>
    <div class="skeleton__content skeleton__content--hidden" part="content">
        <slot></slot>
    </div>
`);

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

    #internals;
    #root;
    #bones;
    #contentWrap;
    #slot;
    #srOnly;

    constructor() {
        super();
        this.#internals = typeof this.attachInternals === 'function' ? this.attachInternals() : null;
        const shadow = attachComponentShadow(this, {
            template: skeleton_getTemplate,
            sheet: skeleton_sheet,
            cssText: skeleton
        });

        this.#root = shadow.querySelector('.skeleton');
        this.#bones = shadow.querySelector('.skeleton__bones');
        this.#contentWrap = shadow.querySelector('.skeleton__content');
        this.#slot = shadow.querySelector('slot');
        this.#srOnly = shadow.querySelector('.sr-only');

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
        const setBusy = (busy) => {
            if (this.#internals && 'ariaBusy' in this.#internals) {
                this.#internals.ariaBusy = busy ? 'true' : null;
            } else if (busy) {
                this.setAttribute('aria-busy', 'true');
            } else {
                this.removeAttribute('aria-busy');
            }
        };
        if (showSkeleton) {
            setBusy(hasSlottedContent);
            if (label) {
                this.#root.setAttribute('role', 'status');
                this.#srOnly.textContent = label;
            } else {
                this.#root.removeAttribute('role');
                this.#srOnly.textContent = '';
            }
        } else {
            setBusy(false);
            this.#root.removeAttribute('role');
            this.#srOnly.textContent = '';
        }
    }
}

// EXTERNAL MODULE: ./js/components/button-group/button-group.scss
var button_group = __webpack_require__(1845);
;// ./js/components/button-group/button-group.js



const button_group_sheet = createStyleSheet(button_group);
const button_group_getTemplate = createTemplate(`
    <div class="button-group" role="group" part="group">
        <slot></slot>
    </div>
`);

class ButtonGroupComponent extends HTMLElement {
    static get observedAttributes() {
        return ['label', 'aria-label', 'orientation', 'vertical'];
    }

    #group;

    constructor() {
        super();
        const shadow = attachComponentShadow(this, {
            template: button_group_getTemplate,
            sheet: button_group_sheet,
            cssText: button_group
        });
        this.#group = shadow.querySelector('.button-group');
    }

    get orientation() {
        if (this.hasAttribute('vertical') || this.getAttribute('orientation') === 'vertical') {
            return 'vertical';
        }
        return 'horizontal';
    }

    set orientation(value) {
        if (value === 'vertical') {
            this.setAttribute('orientation', 'vertical');
        } else {
            this.removeAttribute('vertical');
            this.setAttribute('orientation', 'horizontal');
        }
    }

    get vertical() {
        return this.orientation === 'vertical';
    }

    set vertical(value) {
        this.toggleAttribute('vertical', Boolean(value));
    }

    connectedCallback() {
        this.#syncGroup();
    }

    attributeChangedCallback() {
        this.#syncGroup();
    }

    #syncGroup() {
        if (!this.#group) return;

        const label = this.getAttribute('label') || this.getAttribute('aria-label');
        if (label) {
            this.#group.setAttribute('aria-label', label);
        } else {
            this.#group.removeAttribute('aria-label');
        }

        const orientation = this.orientation;
        this.#group.setAttribute('data-orientation', orientation);
        if (orientation === 'vertical') {
            this.#group.setAttribute('aria-orientation', 'vertical');
        } else {
            this.#group.removeAttribute('aria-orientation');
        }
    }
}

;// ./js/utils/form-validation.js
const FIELD_SELECTOR = 'input, select, textarea';

function getOrCreateAnnouncer() {
    let el = document.querySelector('[data-fz-validation-announcer]');
    if (!el) {
        el = document.createElement('div');
        el.setAttribute('aria-live', 'polite');
        el.setAttribute('data-fz-validation-announcer', '');
        el.className = 'fz-visually-hidden';
        document.body.appendChild(el);
    }
    return el;
}

function getFieldLabel(field) {
    if (field.labels && field.labels.length > 0) {
        return field.labels[0].textContent.trim();
    }
    const ariaLabel = field.getAttribute('aria-label');
    if (ariaLabel) return ariaLabel.trim();
    const labelledBy = field.getAttribute('aria-labelledby');
    if (labelledBy) {
        const labelEl = document.getElementById(labelledBy);
        if (labelEl) return labelEl.textContent.trim();
    }
    return field.name || 'Field';
}

function getSpokenErrorText(node) {
    if (!node) return '';
    const clone = node.cloneNode(true);
    clone.querySelectorAll?.('[aria-hidden="true"]').forEach((n) => n.remove());
    clone.querySelectorAll?.('[role="img"][aria-label]').forEach((n) => {
        n.replaceWith(`${n.getAttribute('aria-label')}: `);
    });
    return (clone.textContent || '').replace(/\s+/g, ' ').trim();
}

function toggleDescribedBy(field, id, add) {
    if (!id) return;
    const current = (field.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter(Boolean);
    const has = current.includes(id);
    if (add && !has) {
        current.push(id);
        field.setAttribute('aria-describedby', current.join(' '));
    } else if (!add && has) {
        const next = current.filter((token) => token !== id);
        if (next.length > 0) {
            field.setAttribute('aria-describedby', next.join(' '));
        } else {
            field.removeAttribute('aria-describedby');
        }
    }
}

/**
 * Synchronize programmatic ARIA error states (`aria-invalid`, dynamic
 * `aria-describedby` from `[data-error]`, and a single polite live region)
 * with visual `:user-invalid` feedback. Includes a lightweight WeakMap fallback
 * when `:user-invalid` is not natively supported.
 *
 * @param {ParentNode} [root=document]
 * @returns {{ destroy: () => void }}
 */
function enhanceFormValidation(root = document) {
    if (typeof document === 'undefined' || !root) {
        return { destroy() {} };
    }

    const supportsUserInvalid =
        typeof CSS !== 'undefined' &&
        typeof CSS.supports === 'function' &&
        CSS.supports('selector(:user-invalid)');
    const supportsHas =
        typeof CSS !== 'undefined' &&
        typeof CSS.supports === 'function' &&
        CSS.supports('selector(:has(a))');

    const announcer = getOrCreateAnnouncer();
    const interactionState = new WeakMap();
    const flagged = new WeakSet();
    const announced = new WeakSet();
    const timers = new WeakMap();

    const getErrorEl = (field) => {
        const errorId = field.getAttribute('data-error');
        return errorId ? document.getElementById(errorId) : null;
    };

    const isFieldUserInvalid = (field) => {
        if (supportsUserInvalid) {
            return field.matches(':user-invalid');
        }
        return field.classList.contains('user-invalid-fallback');
    };

    const syncParentHasFallback = (field) => {
        if (supportsHas) return;
        const container = field.closest?.('.form-element');
        if (!container) return;
        const hasErr = Boolean(
            container.querySelector(':is(:user-invalid, .user-invalid-fallback)')
        );
        container.classList.toggle('has-error-fallback', hasErr);
    };

    const updateFallbackClasses = (field, { forceShow = false } = {}) => {
        if (supportsUserInvalid || !('validity' in field)) return;
        let state = interactionState.get(field);
        if (!state) {
            state = { hasInteracted: false, hasBlurred: false };
            interactionState.set(field, state);
        }
        if (forceShow) {
            state.hasInteracted = true;
            state.hasBlurred = true;
        }
        const shouldShow = state.hasInteracted && state.hasBlurred;
        if (!shouldShow) {
            field.classList.remove('user-invalid-fallback', 'user-valid-fallback');
            return;
        }
        if (field.validity.valid) {
            field.classList.remove('user-invalid-fallback');
            field.classList.add('user-valid-fallback');
        } else {
            field.classList.add('user-invalid-fallback');
            field.classList.remove('user-valid-fallback');
        }
    };

    const clearTimer = (field) => {
        const id = timers.get(field);
        if (id !== undefined) {
            clearTimeout(id);
            timers.delete(field);
        }
    };

    const syncAria = (field, { announce = false } = {}) => {
        if (!field || !field.matches?.(FIELD_SELECTOR)) return;
        const errorId = field.getAttribute('data-error');
        const errorEl = getErrorEl(field);
        const invalid = isFieldUserInvalid(field);

        if (invalid) {
            field.setAttribute('aria-invalid', 'true');
            flagged.add(field);
            if (errorId) toggleDescribedBy(field, errorId, true);

            if (announce && !announced.has(field)) {
                clearTimer(field);
                const msg = getSpokenErrorText(errorEl) || field.validationMessage || 'Invalid value.';
                const label = getFieldLabel(field);
                const timerId = setTimeout(() => {
                    if (isFieldUserInvalid(field)) {
                        announcer.textContent = '';
                        announcer.textContent = `${label}: ${msg}`;
                        announced.add(field);
                    }
                    timers.delete(field);
                }, 500);
                timers.set(field, timerId);
            }
        } else if (flagged.has(field)) {
            clearTimer(field);
            field.setAttribute('aria-invalid', 'false');
            flagged.delete(field);
            announced.delete(field);
            if (errorId) toggleDescribedBy(field, errorId, false);
            announcer.textContent = '';
        }

        syncParentHasFallback(field);
    };

    // Initialize fields without overwriting server-set aria-invalid="true"
    root.querySelectorAll(FIELD_SELECTOR).forEach((field) => {
        if (!field.hasAttribute('aria-invalid')) {
            field.setAttribute('aria-invalid', 'false');
        }
    });

    const onInput = (event) => {
        const field = event.target;
        if (!field?.matches?.(FIELD_SELECTOR)) return;
        if (!supportsUserInvalid) {
            let state = interactionState.get(field);
            if (!state) {
                state = { hasInteracted: false, hasBlurred: false };
                interactionState.set(field, state);
            }
            state.hasInteracted = true;
            updateFallbackClasses(field);
        }
        syncAria(field, { announce: false });
    };

    const onChange = (event) => {
        const field = event.target;
        if (!field?.matches?.(FIELD_SELECTOR)) return;
        if (!supportsUserInvalid) {
            let state = interactionState.get(field);
            if (!state) {
                state = { hasInteracted: false, hasBlurred: false };
                interactionState.set(field, state);
            }
            state.hasInteracted = true;
            state.hasBlurred = true;
            updateFallbackClasses(field);
        }
        syncAria(field, { announce: true });
    };

    const onBlur = (event) => {
        const field = event.target;
        if (!field?.matches?.(FIELD_SELECTOR)) return;
        if (!supportsUserInvalid) {
            let state = interactionState.get(field);
            if (!state) {
                state = { hasInteracted: false, hasBlurred: false };
                interactionState.set(field, state);
            }
            state.hasBlurred = true;
            updateFallbackClasses(field);
        }
        syncAria(field, { announce: true });
    };

    const onInvalid = (event) => {
        const field = event.target;
        if (!field?.matches?.(FIELD_SELECTOR)) return;
        announced.add(field);
        if (!supportsUserInvalid) {
            updateFallbackClasses(field, { forceShow: true });
        }
        syncAria(field, { announce: false });
    };

    const onReset = (event) => {
        const form = event.target;
        if (!(form instanceof HTMLFormElement)) return;
        setTimeout(() => {
            form.querySelectorAll(FIELD_SELECTOR).forEach((field) => {
                interactionState.delete(field);
                field.classList.remove('user-invalid-fallback', 'user-valid-fallback');
                announced.delete(field);
                clearTimer(field);
                if (flagged.has(field)) {
                    field.setAttribute('aria-invalid', 'false');
                    flagged.delete(field);
                    const errorId = field.getAttribute('data-error');
                    if (errorId) toggleDescribedBy(field, errorId, false);
                }
                syncParentHasFallback(field);
            });
            announcer.textContent = '';
        }, 0);
    };

    root.addEventListener('input', onInput);
    root.addEventListener('change', onChange, true);
    root.addEventListener('blur', onBlur, true);
    root.addEventListener('invalid', onInvalid, true);
    root.addEventListener('reset', onReset, true);

    return {
        destroy() {
            root.removeEventListener('input', onInput);
            root.removeEventListener('change', onChange, true);
            root.removeEventListener('blur', onBlur, true);
            root.removeEventListener('invalid', onInvalid, true);
            root.removeEventListener('reset', onReset, true);
        }
    };
}

;// ./js/fzui.js




























function defineElement(name, constructor) {
    if (!customElements.get(name)) {
        customElements.define(name, constructor);
    }
}

function initialize() {
    defineElement('fz-callout', CalloutComponent)
    defineElement('fz-notification', NotificationComponent)
    defineElement('fz-dialog', DialogComponent)
    defineElement('fz-drawer', DrawerComponent)
    defineElement('fz-badge', BadgeComponent)
    defineElement('fz-pagination', PaginationComponent)
    defineElement('fz-switch', SwitchComponent)
    defineElement('fz-spinner', SpinnerComponent)
    defineElement('fz-progress', ProgressComponent)
    defineElement('fz-skeleton', SkeletonComponent)
    defineElement('fz-tooltip', TooltipComponent)
    defineElement('fz-popover', PopoverComponent)
    defineElement('fz-combobox', ComboboxComponent)
    defineElement('fz-file-upload', FileUploadComponent)
    defineElement('fz-card', CardComponent)
    defineElement('fz-dropdown', DropdownComponent)
    defineElement('fz-menu', MenuComponent)
    defineElement('fz-menu-item', MenuItemComponent)
    defineElement('fz-menu-separator', MenuSeparatorComponent)
    defineElement('fz-app-frame', AppFrameComponent)
    defineElement('fz-avatar', AvatarComponent)
    defineElement('fz-sidebar', SidebarComponent)
    defineElement('fz-sidebar-item', SidebarItemComponent)
    defineElement('fz-breadcrumb', BreadcrumbComponent)
    defineElement('fz-breadcrumb-item', BreadcrumbItemComponent)
    defineElement('fz-tabs', TabsComponent)
    defineElement('fz-tab', TabComponent)
    defineElement('fz-tab-panel', TabPanelComponent)
    defineElement('fz-button-group', ButtonGroupComponent)
}

})();

/******/ 	return __webpack_exports__;
/******/ })()
;
});