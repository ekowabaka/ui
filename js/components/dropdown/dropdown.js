import styles from './dropdown.scss';
import {
    attachComponentShadow,
    clearFloatingFallback,
    createStyleSheet,
    createTemplate,
    positionFloatingFallback,
    supportsAnchorPositioning,
    supportsPopover
} from '../../utils/shadow.js';

const sheet = createStyleSheet(styles);
const getTemplate = createTemplate(`
    <div class="dropdown" part="base">
        <span class="trigger" part="trigger">
            <slot name="button"></slot>
        </span>
        <div class="contents" part="contents">
            <slot></slot>
        </div>
    </div>
`);

export class DropdownComponent extends HTMLElement {
    static get observedAttributes() {
        return ['no-arrow', 'arrow', 'without-arrow', 'no-caret', 'dropup', 'up', 'right'];
    }

    #triggerWrap;
    #buttonSlot;
    #contents;
    #useNativePopover = false;
    #isOpenState = false;

    #onDocumentClick = (event) => {
        if (!event.composedPath().includes(this)) {
            this.close();
        }
    };

    #onKeyDown = (event) => {
        if (event.key === 'Escape' && this.#isOpenState) {
            event.stopPropagation();
            this.close();
            const triggerEl = this.#getTriggerElement();
            triggerEl?.focus?.();
        }
    };

    #onButtonClick = () => {
        this.toggle();
    };

    #onReposition = () => {
        if (this.#useNativePopover && !supportsAnchorPositioning() && this.#isOpenState) {
            positionFloatingFallback(this.#triggerWrap, this.#contents, this.#getPlacement(), 5);
        }
    };

    #onNativeToggle = (event) => {
        const opened = event.newState === 'open';
        if (opened === this.#isOpenState) return;
        this.#isOpenState = opened;
        this.#contents.classList.toggle('active', opened);
        this.#syncTriggerExpanded(opened);
        if (opened) {
            if (!supportsAnchorPositioning()) {
                positionFloatingFallback(this.#triggerWrap, this.#contents, this.#getPlacement(), 5);
                window.addEventListener('scroll', this.#onReposition, true);
                window.addEventListener('resize', this.#onReposition);
            }
            this.dispatchEvent(new CustomEvent('open', { bubbles: true, composed: true }));
        } else {
            this.#cleanupRepositionListeners();
            clearFloatingFallback(this.#contents);
            this.dispatchEvent(new CustomEvent('close', { bubbles: true, composed: true }));
        }
    };

    get noArrow() {
        return this.hasAttribute('no-arrow') ||
            this.hasAttribute('without-arrow') ||
            this.hasAttribute('no-caret') ||
            this.getAttribute('arrow') === 'false' ||
            this.getAttribute('arrow') === 'none' ||
            this.classList.contains('no-arrow') ||
            this.classList.contains('fz-dropdown--no-arrow') ||
            this.classList.contains('dropdown--no-arrow');
    }

    set noArrow(value) {
        if (value) {
            this.setAttribute('no-arrow', '');
        } else {
            this.removeAttribute('no-arrow');
            this.removeAttribute('without-arrow');
            this.removeAttribute('no-caret');
            if (this.getAttribute('arrow') === 'false' || this.getAttribute('arrow') === 'none') {
                this.removeAttribute('arrow');
            }
        }
    }

    get arrow() {
        return !this.noArrow;
    }

    set arrow(value) {
        this.noArrow = !value || value === 'false' || value === 'none';
    }

    constructor() {
        super();
        const shadow = attachComponentShadow(this, {
            template: getTemplate,
            sheet,
            cssText: styles
        });

        this.#triggerWrap = shadow.querySelector('.trigger');
        this.#buttonSlot = shadow.querySelector('slot[name="button"]');
        this.#contents = shadow.querySelector('.contents');

        this.#useNativePopover = supportsPopover();
        if (this.#useNativePopover) {
            this.#contents.setAttribute('popover', 'auto');
            this.#contents.addEventListener('toggle', this.#onNativeToggle);
        }

        this.#buttonSlot.addEventListener('slotchange', () => {
            this.#syncTriggerExpanded(this.#isOpenState);
        });
    }

    connectedCallback() {
        this.#buttonSlot.addEventListener('click', this.#onButtonClick);
        this.addEventListener('keydown', this.#onKeyDown);
        this.#syncPlacementAttr();
        this.#syncTriggerExpanded(this.#isOpenState);
    }

    disconnectedCallback() {
        this.#buttonSlot.removeEventListener('click', this.#onButtonClick);
        this.removeEventListener('keydown', this.#onKeyDown);
        document.removeEventListener('click', this.#onDocumentClick);
        this.#cleanupRepositionListeners();
        if (this.#useNativePopover && this.#contents.matches?.(':popover-open')) {
            try { this.#contents.hidePopover(); } catch { /* ignore */ }
        }
    }

    attributeChangedCallback() {
        this.#syncPlacementAttr();
        this.#onReposition();
    }

    open() {
        this.#syncPlacementAttr();
        if (this.#useNativePopover && this.isConnected) {
            try {
                if (!this.#contents.matches?.(':popover-open')) {
                    this.#contents.showPopover();
                }
                return;
            } catch {
                // Fall back to class-based rendering
            }
        }

        this.#isOpenState = true;
        this.#contents.classList.add('active');
        this.#syncTriggerExpanded(true);
        document.addEventListener('click', this.#onDocumentClick);
    }

    close() {
        document.removeEventListener('click', this.#onDocumentClick);
        if (this.#useNativePopover && this.#contents.matches?.(':popover-open')) {
            try {
                this.#contents.hidePopover();
                return;
            } catch {
                // Fall through
            }
        }

        this.#isOpenState = false;
        this.#contents.classList.remove('active');
        this.#syncTriggerExpanded(false);
        this.#cleanupRepositionListeners();
        clearFloatingFallback(this.#contents);
    }

    toggle() {
        if (this.#isOpenState || this.#contents.classList.contains('active')) {
            this.close();
        } else {
            this.open();
        }
    }

    #getTriggerElement() {
        return this.#buttonSlot?.assignedElements?.()[0] || null;
    }

    #syncTriggerExpanded(expanded) {
        const triggerEl = this.#getTriggerElement();
        if (triggerEl) {
            triggerEl.setAttribute('aria-expanded', expanded ? 'true' : 'false');
        }
    }

    #getPlacement() {
        const isUp = this.hasAttribute('dropup') || this.hasAttribute('up') ||
            this.classList.contains('dropup') || this.classList.contains('dropdown--dropup') ||
            this.classList.contains('fz-dropdown--dropup') || this.classList.contains('dropdown--up') ||
            this.classList.contains('fz-dropdown--up');
        const isRight = this.hasAttribute('right') || this.classList.contains('dropdown-right') ||
            this.classList.contains('dropdown--right') || this.classList.contains('fz-dropdown--right');
        if (isUp) return isRight ? 'top-end' : 'top-start';
        return isRight ? 'bottom-end' : 'bottom-start';
    }

    #syncPlacementAttr() {
        if (this.#contents) {
            this.#contents.setAttribute('data-placement', this.#getPlacement());
        }
    }

    #cleanupRepositionListeners() {
        if (typeof window !== 'undefined') {
            window.removeEventListener('scroll', this.#onReposition, true);
            window.removeEventListener('resize', this.#onReposition);
        }
    }
}
