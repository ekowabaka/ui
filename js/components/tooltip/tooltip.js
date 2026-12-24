import style from './tooltip.scss';

let uidCounter = 0;

function hasAssignedContent(slot) {
    if (!slot) return false;
    return slot.assignedNodes({ flatten: true }).some((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) return true;
        if (node.nodeType === Node.TEXT_NODE) return node.textContent.trim().length > 0;
        return false;
    });
}

export class TooltipComponent extends HTMLElement {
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
    #id = `fz-tooltip-${++uidCounter}`;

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
            <style>${style}</style>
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
        return text.trim().length > 0 || hasAssignedContent(this.#contentSlot);
    }

    #sync() {
        if (!this.#bubble) return;
        this.#bubble.setAttribute('data-placement', this.placement);
        const text = this.getAttribute('content') ?? this.getAttribute('text') ?? '';
        const hasSlot = hasAssignedContent(this.#contentSlot);
        this.#textEl.textContent = hasSlot ? '' : text;
    }
}
