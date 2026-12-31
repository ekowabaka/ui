import style from './spinner.scss';
import { attachComponentShadow, createStyleSheet, createTemplate } from '../../utils/shadow.js';

const sheet = createStyleSheet(style);
const getTemplate = createTemplate(`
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

function hasAssignedContent(slot) {
    if (!slot) return false;
    return slot.assignedNodes({ flatten: true }).some((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) return true;
        if (node.nodeType === Node.TEXT_NODE) return node.textContent.trim().length > 0;
        return false;
    });
}

export class SpinnerComponent extends HTMLElement {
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
            template: getTemplate,
            sheet,
            cssText: style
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

        const hasVisibleLabel = hasAssignedContent(this.#labelSlot);
        this.#labelWrap.classList.toggle('spinner__label--empty', !hasVisibleLabel);

        if (hasVisibleLabel) {
            this.#srOnly.textContent = '';
        } else {
            this.#srOnly.textContent = this.getAttribute('label') || this.getAttribute('aria-label') || 'Loading';
        }
    }
}
