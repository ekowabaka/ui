let _topLayerTransitionSupported = null;
let _popoverHintSupported = null;

/**
 * Create and cache a constructable CSSStyleSheet for Shadow DOM adoption.
 * Returns null in environments that do not support constructable stylesheets.
 *
 * @param {string} cssText
 * @returns {CSSStyleSheet | null}
 */
export function createStyleSheet(cssText) {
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
export function createTemplate(html) {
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
export function attachComponentShadow(host, { template, sheet = null, cssText = '', delegatesFocus = false }) {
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
export function canTransitionTopLayer() {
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
export function supportsPopover() {
    return typeof HTMLElement !== 'undefined' && 'showPopover' in HTMLElement.prototype;
}

/**
 * Whether the browser supports `popover="hint"`.
 *
 * @returns {boolean}
 */
export function supportsPopoverHint() {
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
export function supportsAnchorPositioning() {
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
export function positionFloatingFallback(triggerEl, panelEl, placement = 'bottom', offset = 8, { matchWidth = false } = {}) {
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
export function clearFloatingFallback(panelEl) {
    if (!panelEl) return;
    panelEl.style.position = '';
    panelEl.style.inset = '';
    panelEl.style.margin = '';
    panelEl.style.left = '';
    panelEl.style.top = '';
    panelEl.style.minWidth = '';
}
