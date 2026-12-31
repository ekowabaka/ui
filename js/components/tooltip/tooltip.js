import style from './tooltip.scss';
import {
    attachComponentShadow,
    clearFloatingFallback,
    createStyleSheet,
    createTemplate,
    positionFloatingFallback,
    supportsAnchorPositioning,
    supportsPopover,
    supportsPopoverHint
} from '../../utils/shadow.js';

let uidCounter = 0;

const sheet = createStyleSheet(style);
const getTemplate = createTemplate(`
    <span class="tooltip" part="base">
        <span class="tooltip__trigger" part="trigger">
            <slot></slot>
        </span>
        <span class="tooltip__bubble" role="tooltip" data-placement="top" part="bubble">
            <span class="tooltip__arrow" aria-hidden="true"></span>
            <slot name="content">
                <span class="tooltip__text"></span>
            </slot>
        </span>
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
    #triggerSlot;
    #bubble;
    #contentSlot;
    #textEl;
    #openTimer = null;
    #closeTimer = null;
    #isSyncing = false;
    #isOpenState = false;
    #useNativePopover = false;
    #id = `fz-tooltip-${++uidCounter}`;

    #onMouseEnter = () => {
        if (this.#usesTrigger('hover')) this.#scheduleOpen();
    };

    #onMouseLeave = () => {
        if (this.#usesTrigger('hover')) this.#scheduleClose();
    };

    #onBubbleEnter = () => {
        // WCAG 1.4.13 Hoverable: moving pointer onto tooltip keeps it open
        if (this.#usesTrigger('hover')) this.#clearTimers();
    };

    #onBubbleLeave = () => {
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

    #onReposition = () => {
        if (this.#useNativePopover && !supportsAnchorPositioning() && this.#isOpenState) {
            positionFloatingFallback(this.#triggerEl, this.#bubble, this.placement, 8);
        }
    };

    #onNativeToggle = (event) => {
        const opened = event.newState === 'open';
        this.#isOpenState = opened;
        this.#root.classList.toggle('tooltip--open', opened);
        this.#isSyncing = true;
        this.toggleAttribute('open', opened);
        this.#isSyncing = false;
        if (opened) {
            if (!supportsAnchorPositioning()) {
                positionFloatingFallback(this.#triggerEl, this.#bubble, this.placement, 8);
                window.addEventListener('scroll', this.#onReposition, true);
                window.addEventListener('resize', this.#onReposition);
            }
        } else {
            this.#cleanupRepositionListeners();
            clearFloatingFallback(this.#bubble);
        }
    };

    constructor() {
        super();
        const shadow = attachComponentShadow(this, {
            template: getTemplate,
            sheet,
            cssText: style
        });

        this.#root = shadow.querySelector('.tooltip');
        this.#triggerEl = shadow.querySelector('.tooltip__trigger');
        this.#triggerSlot = shadow.querySelector('slot:not([name])');
        this.#bubble = shadow.querySelector('.tooltip__bubble');
        this.#bubble.id = this.#id;
        this.#contentSlot = shadow.querySelector('slot[name="content"]');
        this.#textEl = shadow.querySelector('.tooltip__text');

        this.#useNativePopover = supportsPopover();
        if (this.#useNativePopover) {
            this.#bubble.setAttribute('popover', supportsPopoverHint() ? 'hint' : 'manual');
            this.#bubble.addEventListener('toggle', this.#onNativeToggle);
        }

        this.#contentSlot.addEventListener('slotchange', () => this.#sync());
        this.#triggerSlot.addEventListener('slotchange', () => this.#syncAriaDescription());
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
        this.#bubble.addEventListener('mouseenter', this.#onBubbleEnter);
        this.#bubble.addEventListener('mouseleave', this.#onBubbleLeave);
        this.addEventListener('focusin', this.#onFocusIn);
        this.addEventListener('focusout', this.#onFocusOut);
        this.addEventListener('keydown', this.#onKeyDown);
        this.#triggerEl.addEventListener('click', this.#onTriggerClick);
        this.#sync();
        this.#syncAriaDescription();
        if (this.hasAttribute('open')) {
            this.show();
        }
    }

    disconnectedCallback() {
        this.#clearTimers();
        this.removeEventListener('mouseenter', this.#onMouseEnter);
        this.removeEventListener('mouseleave', this.#onMouseLeave);
        this.#bubble.removeEventListener('mouseenter', this.#onBubbleEnter);
        this.#bubble.removeEventListener('mouseleave', this.#onBubbleLeave);
        this.removeEventListener('focusin', this.#onFocusIn);
        this.removeEventListener('focusout', this.#onFocusOut);
        this.removeEventListener('keydown', this.#onKeyDown);
        this.#triggerEl.removeEventListener('click', this.#onTriggerClick);
        document.removeEventListener('click', this.#onDocumentClick);
        this.#cleanupRepositionListeners();
        if (this.#useNativePopover && this.#bubble.matches?.(':popover-open')) {
            try { this.#bubble.hidePopover(); } catch { /* ignore */ }
        }
    }

    attributeChangedCallback(name) {
        if (this.#isSyncing) return;
        if (name === 'open') {
            if (this.hasAttribute('open')) this.show();
            else this.hide();
        } else {
            this.#sync();
            this.#syncAriaDescription();
            this.#onReposition();
        }
    }

    show() {
        this.#clearTimers();
        if (this.disabled || !this.#hasContent()) return;
        this.#sync();

        if (this.#useNativePopover && this.isConnected) {
            try {
                if (!this.#bubble.matches?.(':popover-open')) {
                    this.#bubble.showPopover();
                }
                if (this.#usesTrigger('click')) {
                    document.addEventListener('click', this.#onDocumentClick);
                }
                return;
            } catch {
                // Fall back to class-based rendering
            }
        }

        this.#isOpenState = true;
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
        document.removeEventListener('click', this.#onDocumentClick);

        if (this.#useNativePopover && this.#bubble.matches?.(':popover-open')) {
            try {
                this.#bubble.hidePopover();
                return;
            } catch {
                // Fall through
            }
        }

        this.#isOpenState = false;
        this.#root.classList.remove('tooltip--open');
        this.#isSyncing = true;
        this.removeAttribute('open');
        this.#isSyncing = false;
        this.#cleanupRepositionListeners();
        clearFloatingFallback(this.#bubble);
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

    #getDescriptionText() {
        const text = (this.getAttribute('content') ?? this.getAttribute('text') ?? '').trim();
        if (text) return text;
        return this.#contentSlot
            .assignedNodes({ flatten: true })
            .map((n) => n.textContent || '')
            .join(' ')
            .replace(/\s+/g, ' ')
            .trim();
    }

    #syncAriaDescription() {
        const slottedTrigger = this.#triggerSlot?.assignedElements?.()[0];
        if (!slottedTrigger) return;
        if ('ariaDescribedByElements' in slottedTrigger) {
            slottedTrigger.ariaDescribedByElements = [this.#bubble];
        } else if (!slottedTrigger.hasAttribute('aria-describedby') && !slottedTrigger.hasAttribute('aria-description')) {
            const desc = this.#getDescriptionText();
            if (desc) {
                slottedTrigger.setAttribute('aria-description', desc);
            }
        }
    }

    #sync() {
        if (!this.#bubble) return;
        this.#bubble.setAttribute('data-placement', this.placement);
        const text = this.getAttribute('content') ?? this.getAttribute('text') ?? '';
        const hasSlot = hasAssignedContent(this.#contentSlot);
        this.#textEl.textContent = hasSlot ? '' : text;
    }
}
