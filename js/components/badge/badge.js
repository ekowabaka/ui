import style from './badge.scss';
import { attachComponentShadow, createStyleSheet, createTemplate } from '../../utils/shadow.js';

const CLOSE_ICON = `<svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;

const sheet = createStyleSheet(style);
const getTemplate = createTemplate(`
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
            ${CLOSE_ICON}
        </button>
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

export class BadgeComponent extends HTMLElement {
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
            template: getTemplate,
            sheet,
            cssText: style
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
        const hasSlottedText = hasAssignedContent(this.#defaultSlot);
        const hasIcon = hasAssignedContent(this.#iconSlot);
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
