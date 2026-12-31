import breadcrumbStyles from './breadcrumbs.scss';
import breadcrumbItemStyles from './breadcrumb-item.scss';
import { attachComponentShadow, createStyleSheet, createTemplate } from '../../utils/shadow.js';

const SEPARATOR_MAP = {
    slash: '"/"',
    chevron: '"›"',
    gt: '">"',
    arrow: '"→"',
    dot: '"·"',
};

const breadcrumbSheet = createStyleSheet(breadcrumbStyles);
const getBreadcrumbTemplate = createTemplate(`
    <nav class="breadcrumb" aria-label="Breadcrumbs" part="nav">
        <ol class="breadcrumb__list" part="list">
            <slot></slot>
        </ol>
    </nav>
`);

const breadcrumbItemSheet = createStyleSheet(breadcrumbItemStyles);
const getBreadcrumbItemTemplate = createTemplate(`
    <span class="breadcrumb-item" part="base">
        <a class="breadcrumb-item__link" part="link">
            <slot name="icon"></slot>
            <slot></slot>
        </a>
    </span>
`);

export class BreadcrumbComponent extends HTMLElement {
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
            cssText: breadcrumbStyles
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

export class BreadcrumbItemComponent extends HTMLElement {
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
            cssText: breadcrumbItemStyles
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
