import style from './progress.scss';
import { attachComponentShadow, createStyleSheet, createTemplate } from '../../utils/shadow.js';

const sheet = createStyleSheet(style);
const getTemplate = createTemplate(`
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

function hasAssignedContent(slot) {
    if (!slot) return false;
    return slot.assignedNodes({ flatten: true }).some((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) return true;
        if (node.nodeType === Node.TEXT_NODE) return node.textContent.trim().length > 0;
        return false;
    });
}

let uidCounter = 0;

export class ProgressComponent extends HTMLElement {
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
    #labelId = `fz-progress-label-${++uidCounter}`;

    constructor() {
        super();
        const shadow = attachComponentShadow(this, {
            template: getTemplate,
            sheet,
            cssText: style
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
        const hasSlotLabel = hasAssignedContent(this.#labelSlot);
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
