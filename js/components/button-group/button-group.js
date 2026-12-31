import style from './button-group.scss';
import { attachComponentShadow, createStyleSheet, createTemplate } from '../../utils/shadow.js';

const sheet = createStyleSheet(style);
const getTemplate = createTemplate(`
    <div class="button-group" role="group" part="group">
        <slot></slot>
    </div>
`);

export class ButtonGroupComponent extends HTMLElement {
    static get observedAttributes() {
        return ['label', 'aria-label', 'orientation', 'vertical'];
    }

    #group;

    constructor() {
        super();
        const shadow = attachComponentShadow(this, {
            template: getTemplate,
            sheet,
            cssText: style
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
