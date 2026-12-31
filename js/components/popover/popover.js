import style from './popover.scss';
import {
    attachComponentShadow,
    clearFloatingFallback,
    createStyleSheet,
    createTemplate,
    positionFloatingFallback,
    supportsAnchorPositioning,
    supportsPopover
} from '../../utils/shadow.js';

const CLOSE_ICON = `<svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;

const VALID_PLACEMENTS = new Set([
    'bottom', 'bottom-start', 'bottom-end',
    'top', 'top-start', 'top-end',
    'left', 'right'
]);

const sheet = createStyleSheet(style);
const getTemplate = createTemplate(`
    <div class="popover" part="base">
        <span class="popover__trigger" part="trigger">
            <slot name="trigger"></slot>
        </span>
        <div class="popover__panel" role="dialog" data-placement="bottom" part="panel">
            <div class="popover__content">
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
    #useNativePopover = false;
    #isOpenState = false;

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

    #onReposition = () => {
        if (this.#useNativePopover && !supportsAnchorPositioning() && this.#isOpenState) {
            positionFloatingFallback(this.#triggerWrap, this.#panel, this.placement, 10);
        }
    };

    #onNativeToggle = (event) => {
        const opened = event.newState === 'open';
        if (opened === this.#isOpenState) return;
        this.#isOpenState = opened;
        this.#root.classList.toggle('popover--open', opened);
        this.#isSyncing = true;
        this.toggleAttribute('open', opened);
        this.#isSyncing = false;
        this.#syncTriggerExpanded(opened);

        if (opened) {
            if (!supportsAnchorPositioning()) {
                positionFloatingFallback(this.#triggerWrap, this.#panel, this.placement, 10);
                window.addEventListener('scroll', this.#onReposition, true);
                window.addEventListener('resize', this.#onReposition);
            }
            this.dispatchEvent(new CustomEvent('open', { bubbles: true, composed: true }));
        } else {
            this.#cleanupRepositionListeners();
            clearFloatingFallback(this.#panel);
            this.dispatchEvent(new CustomEvent('close', { bubbles: true, composed: true }));
        }
    };

    constructor() {
        super();
        const shadow = attachComponentShadow(this, {
            template: getTemplate,
            sheet,
            cssText: style
        });

        this.#root = shadow.querySelector('.popover');
        this.#triggerSlot = shadow.querySelector('slot[name="trigger"]');
        this.#triggerWrap = shadow.querySelector('.popover__trigger');
        this.#panel = shadow.querySelector('.popover__panel');
        this.#header = shadow.querySelector('.popover__header');
        this.#titleWrap = shadow.querySelector('.popover__title');
        this.#titleFallback = shadow.querySelector('.popover__title-fallback');
        this.#titleSlot = shadow.querySelector('slot[name="title"]');
        this.#closeBtn = shadow.querySelector('.popover__close');
        this.#footer = shadow.querySelector('.popover__footer');
        this.#footerSlot = shadow.querySelector('slot[name="footer"]');

        this.#useNativePopover = supportsPopover();
        if (this.#useNativePopover) {
            this.#syncPopoverMode();
            this.#panel.addEventListener('toggle', this.#onNativeToggle);
        }

        this.#titleSlot.addEventListener('slotchange', () => this.#sync());
        this.#footerSlot.addEventListener('slotchange', () => this.#sync());

        this.#closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.hide();
        });
    }

    get open() {
        return this.#isOpenState;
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
        this.#syncPopoverMode();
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
        this.#cleanupRepositionListeners();
        if (this.#useNativePopover && this.#panel.matches?.(':popover-open')) {
            try { this.#panel.hidePopover(); } catch { /* ignore */ }
        }
    }

    attributeChangedCallback(name) {
        if (this.#isSyncing) return;
        if (name === 'open') {
            if (this.hasAttribute('open')) this.show();
            else this.hide();
        } else {
            if (name === 'trigger') this.#syncPopoverMode();
            this.#sync();
            this.#onReposition();
        }
    }

    show() {
        if (this.disabled || this.open) return;
        this.#syncPopoverMode();
        this.#sync();

        if (this.#useNativePopover && this.isConnected) {
            try {
                if (!this.#panel.matches?.(':popover-open')) {
                    this.#panel.showPopover();
                }
                return;
            } catch {
                // Fall back to class-based rendering if showPopover throws
            }
        }

        this.#isOpenState = true;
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

        if (this.#useNativePopover && this.#panel.matches?.(':popover-open')) {
            try {
                this.#panel.hidePopover();
                return;
            } catch {
                // Fall through to manual cleanup
            }
        }

        this.#isOpenState = false;
        this.#root.classList.remove('popover--open');
        this.#isSyncing = true;
        this.removeAttribute('open');
        this.#isSyncing = false;
        this.#syncTriggerExpanded(false);
        document.removeEventListener('click', this.#onDocumentClick);
        this.#cleanupRepositionListeners();
        clearFloatingFallback(this.#panel);
        this.dispatchEvent(new CustomEvent('close', { bubbles: true, composed: true }));
    }

    close() {
        this.hide();
    }

    toggle() {
        if (this.open) this.hide();
        else this.show();
    }

    #cleanupRepositionListeners() {
        if (typeof window !== 'undefined') {
            window.removeEventListener('scroll', this.#onReposition, true);
            window.removeEventListener('resize', this.#onReposition);
        }
    }

    #syncPopoverMode() {
        if (!this.#useNativePopover || !this.#panel) return;
        const mode = this.#usesTrigger('manual') || this.#usesTrigger('hover') ? 'manual' : 'auto';
        if (this.#panel.getAttribute('popover') !== mode) {
            this.#panel.setAttribute('popover', mode);
        }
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
