import style from './popover.scss';

const CLOSE_ICON = `<svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;

const VALID_PLACEMENTS = new Set([
    'bottom', 'bottom-start', 'bottom-end',
    'top', 'top-start', 'top-end',
    'left', 'right'
]);

function hasAssignedContent(slot) {
    if (!slot) return false;
    return slot.assignedNodes({ flatten: true }).some((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) return true;
        if (node.nodeType === Node.TEXT_NODE) return node.textContent.trim().length > 0;
        return false;
    });
}

export class PopoverComponent extends HTMLElement {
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

    constructor() {
        super();
        this.attachShadow({ mode: 'open' }).innerHTML = `
            <style>${style}</style>
            <div class="popover" part="base">
                <span class="popover__trigger" part="trigger">
                    <slot name="trigger"></slot>
                </span>
                <div class="popover__panel" role="dialog" data-placement="bottom" part="panel">
                    <span class="popover__arrow" aria-hidden="true"></span>
                    <header class="popover__header popover__header--hidden" part="header">
                        <div class="popover__title" part="title">
                            <slot name="title">
                                <span class="popover__title-fallback"></span>
                            </slot>
                        </div>
                        <button type="button" class="popover__close" part="close" aria-label="Close">
                            ${CLOSE_ICON}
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
        `;

        this.#root = this.shadowRoot.querySelector('.popover');
        this.#triggerSlot = this.shadowRoot.querySelector('slot[name="trigger"]');
        this.#triggerWrap = this.shadowRoot.querySelector('.popover__trigger');
        this.#panel = this.shadowRoot.querySelector('.popover__panel');
        this.#header = this.shadowRoot.querySelector('.popover__header');
        this.#titleWrap = this.shadowRoot.querySelector('.popover__title');
        this.#titleFallback = this.shadowRoot.querySelector('.popover__title-fallback');
        this.#titleSlot = this.shadowRoot.querySelector('slot[name="title"]');
        this.#closeBtn = this.shadowRoot.querySelector('.popover__close');
        this.#footer = this.shadowRoot.querySelector('.popover__footer');
        this.#footerSlot = this.shadowRoot.querySelector('slot[name="footer"]');

        this.#titleSlot.addEventListener('slotchange', () => this.#sync());
        this.#footerSlot.addEventListener('slotchange', () => this.#sync());

        this.#closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.hide();
        });
    }

    get open() {
        return this.#root.classList.contains('popover--open');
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
        if (this.disabled || this.open) return;
        this.#sync();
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
        this.#root.classList.remove('popover--open');
        this.#isSyncing = true;
        this.removeAttribute('open');
        this.#isSyncing = false;
        this.#syncTriggerExpanded(false);
        document.removeEventListener('click', this.#onDocumentClick);
        this.dispatchEvent(new CustomEvent('close', { bubbles: true, composed: true }));
    }

    close() {
        this.hide();
    }

    toggle() {
        if (this.open) this.hide();
        else this.show();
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

        const hasTitleSlot = hasAssignedContent(this.#titleSlot);
        const heading = this.getAttribute('heading') || '';
        this.#titleFallback.textContent = hasTitleSlot ? '' : heading;

        const hasTitle = hasTitleSlot || heading.trim().length > 0;
        const hideHeader = !hasTitle && !this.hasAttribute('closable');
        this.#header.classList.toggle('popover__header--hidden', hideHeader);
        this.#titleWrap.style.display = hasTitle ? '' : 'none';

        const hasFooter = hasAssignedContent(this.#footerSlot);
        this.#footer.classList.toggle('popover__footer--empty', !hasFooter);

        const ariaLabel = this.getAttribute('label') || this.getAttribute('aria-label') || heading;
        if (ariaLabel) {
            this.#panel.setAttribute('aria-label', ariaLabel);
        } else {
            this.#panel.removeAttribute('aria-label');
        }
    }
}
