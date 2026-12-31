import styles from './cards.css';
import { attachComponentShadow, createStyleSheet, createTemplate } from '../../utils/shadow.js';

const sheet = createStyleSheet(styles);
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

export class CardComponent extends HTMLElement {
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
            cssText: styles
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
