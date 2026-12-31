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
export function setSafeHTML(target, html, { allowSvg = false } = {}) {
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
