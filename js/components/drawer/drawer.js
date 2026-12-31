import style from './drawer.scss';
import { attachComponentShadow, canTransitionTopLayer, createStyleSheet, createTemplate } from '../../utils/shadow.js';

const CLOSE_ICON = `<svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;

const sheet = createStyleSheet(style);
const getTemplate = createTemplate(`
    <dialog class="drawer" data-placement="right" part="dialog">
        <div class="drawer__surface" part="surface">
            <header class="drawer__header" part="header">
                <div class="drawer__header-content">
                    <span class="drawer__icon drawer__icon--empty" part="icon">
                        <slot name="icon"></slot>
                    </span>
                    <div class="drawer__title" id="drawer-title" part="title">
                        <slot name="title">
                            <span class="drawer__title-fallback"></span>
                        </slot>
                    </div>
                </div>
                <button type="button" class="drawer__close" part="close" aria-label="Close drawer">
                    ${CLOSE_ICON}
                </button>
            </header>
            <div class="drawer__body" part="body">
                <slot></slot>
            </div>
            <footer class="drawer__footer drawer__footer--empty" part="footer">
                <slot name="footer"></slot>
            </footer>
        </div>
    </dialog>
`);

function hasAssignedContent(slot) {
    if (!slot) return false;
    return slot.assignedNodes({ flatten: true }).some((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) return true;
        if (node.nodeType === Node.TEXT_NODE) return node.textContent.trim().length > 0;
        return false;
    });
}

export class DrawerComponent extends HTMLElement {
    static get observedAttributes() {
        return [
            'open',
            'placement',
            'right',
            'left',
            'top',
            'bottom',
            'heading',
            'label',
            'aria-label',
            'role',
            'non-modal',
            'modal',
            'persistent',
            'static',
            'no-close',
            'non-closable',
            'closable',
            'no-backdrop-close',
            'no-escape'
        ];
    }

    #dialog;
    #surface;
    #header;
    #iconWrap;
    #titleWrap;
    #titleFallback;
    #closeBtn;
    #footer;
    #titleSlot;
    #iconSlot;
    #footerSlot;
    #isSyncingOpen = false;
    #isClosing = false;
    #pointerDownOnBackdrop = false;
    #lastCloseReason = 'api';

    #onHostClick = (event) => {
        const trigger = event.target.closest?.('[data-drawer-close], [drawer-close], [data-dialog-close]');
        if (!trigger || trigger.closest('fz-drawer') !== this) return;
        const val = trigger.getAttribute('data-drawer-close')
            ?? trigger.getAttribute('drawer-close')
            ?? trigger.getAttribute('data-dialog-close')
            ?? '';
        this.close(val || 'close', 'trigger');
    };

    #onHostSubmit = (event) => {
        const form = event.target;
        if (
            form instanceof HTMLFormElement &&
            form.getAttribute('method')?.toLowerCase() === 'dialog' &&
            form.closest('fz-drawer') === this
        ) {
            event.preventDefault();
            this.close(event.submitter?.value ?? '', 'form');
        }
    };

    constructor() {
        super();
        const shadow = attachComponentShadow(this, {
            template: getTemplate,
            sheet,
            cssText: style
        });

        this.#dialog = shadow.querySelector('dialog.drawer');
        this.#surface = shadow.querySelector('.drawer__surface');
        this.#header = shadow.querySelector('.drawer__header');
        this.#iconWrap = shadow.querySelector('.drawer__icon');
        this.#titleWrap = shadow.querySelector('.drawer__title');
        this.#titleFallback = shadow.querySelector('.drawer__title-fallback');
        this.#closeBtn = shadow.querySelector('.drawer__close');
        this.#footer = shadow.querySelector('.drawer__footer');
        this.#titleSlot = shadow.querySelector('slot[name="title"]');
        this.#iconSlot = shadow.querySelector('slot[name="icon"]');
        this.#footerSlot = shadow.querySelector('slot[name="footer"]');

        this.#titleSlot.addEventListener('slotchange', () => {
            this.#syncHeader();
            this.#syncAria();
        });
        this.#iconSlot.addEventListener('slotchange', () => this.#syncHeader());
        this.#footerSlot.addEventListener('slotchange', () => this.#syncFooter());

        this.#closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.close('close', 'close-button');
        });

        this.#dialog.addEventListener('cancel', (event) => {
            if (this.persistent || this.hasAttribute('no-escape')) {
                event.preventDefault();
                this.#triggerShake();
                return;
            }
            const cancelEvent = new CustomEvent('cancel', {
                bubbles: true,
                composed: true,
                cancelable: true,
                detail: { reason: 'escape' }
            });
            this.dispatchEvent(cancelEvent);
            if (cancelEvent.defaultPrevented) {
                event.preventDefault();
                return;
            }
            if (!canTransitionTopLayer()) {
                event.preventDefault();
                this.close('cancel', 'escape');
            } else {
                this.#lastCloseReason = 'escape';
            }
        });

        // Progressive enhancement fallback for browsers without native <dialog closedby>
        if (typeof HTMLDialogElement !== 'undefined' && !('closedBy' in HTMLDialogElement.prototype)) {
            this.#dialog.addEventListener('pointerdown', (event) => {
                this.#pointerDownOnBackdrop = event.target === this.#dialog;
            });

            this.#dialog.addEventListener('click', (event) => {
                if (this.nonModal) {
                    this.#pointerDownOnBackdrop = false;
                    return;
                }
                if (event.target === this.#dialog && this.#pointerDownOnBackdrop) {
                    this.#pointerDownOnBackdrop = false;
                    if (this.persistent || this.hasAttribute('no-backdrop-close')) {
                        this.#triggerShake();
                        return;
                    }
                    const cancelEvent = new CustomEvent('cancel', {
                        bubbles: true,
                        composed: true,
                        cancelable: true,
                        detail: { reason: 'backdrop' }
                    });
                    this.dispatchEvent(cancelEvent);
                    if (!cancelEvent.defaultPrevented) {
                        this.close('cancel', 'backdrop');
                    }
                } else {
                    this.#pointerDownOnBackdrop = false;
                }
            });
        }

        this.#dialog.addEventListener('close', () => {
            this.#clearClosingState();
            this.#isSyncingOpen = true;
            this.removeAttribute('open');
            this.#isSyncingOpen = false;

            const returnValue = this.#dialog.returnValue;
            this.#dialog.returnValue = '';

            const reason = this.#lastCloseReason;
            this.#lastCloseReason = 'api';

            this.dispatchEvent(new CustomEvent('close', {
                bubbles: true,
                composed: true,
                detail: { returnValue, reason }
            }));
        });

        this.#surface.addEventListener('animationend', (event) => {
            if (event.animationName === 'fz-drawer-shake') {
                this.#surface.classList.remove('drawer--shake');
            }
        });
    }

    get open() {
        return this.#dialog.open;
    }

    set open(value) {
        if (value) this.show();
        else this.close();
    }

    get returnValue() {
        return this.#dialog.returnValue;
    }

    set returnValue(value) {
        this.#dialog.returnValue = value == null ? '' : String(value);
    }

    get placement() {
        const attr = this.getAttribute('placement')?.toLowerCase();
        if (['right', 'left', 'top', 'bottom'].includes(attr)) return attr;
        if (this.hasAttribute('left')) return 'left';
        if (this.hasAttribute('top')) return 'top';
        if (this.hasAttribute('bottom')) return 'bottom';
        return 'right';
    }

    set placement(value) {
        if (!value) this.removeAttribute('placement');
        else this.setAttribute('placement', String(value));
    }

    get persistent() {
        return this.hasAttribute('persistent') || this.hasAttribute('static');
    }

    set persistent(value) {
        this.toggleAttribute('persistent', Boolean(value));
    }

    get closable() {
        return !(
            this.hasAttribute('no-close') ||
            this.hasAttribute('non-closable') ||
            this.getAttribute('closable') === 'false'
        );
    }

    set closable(value) {
        if (value) {
            this.removeAttribute('no-close');
            this.removeAttribute('non-closable');
            if (this.getAttribute('closable') === 'false') {
                this.removeAttribute('closable');
            }
        } else {
            this.setAttribute('no-close', '');
        }
    }

    get nonModal() {
        return this.hasAttribute('non-modal') || this.getAttribute('modal') === 'false';
    }

    set nonModal(value) {
        this.toggleAttribute('non-modal', Boolean(value));
    }

    connectedCallback() {
        this.addEventListener('click', this.#onHostClick);
        this.addEventListener('submit', this.#onHostSubmit);
        this.#syncClosedBy();
        this.#syncPlacement();
        this.#syncHeader();
        this.#syncFooter();
        this.#syncAria();

        if (this.hasAttribute('open') && !this.#dialog.open) {
            this.show();
        }
    }

    disconnectedCallback() {
        this.removeEventListener('click', this.#onHostClick);
        this.removeEventListener('submit', this.#onHostSubmit);
        this.#clearClosingState();
        if (this.#dialog.open) {
            this.#dialog.close();
        }
    }

    attributeChangedCallback(name) {
        if (name === 'open') {
            if (this.#isSyncingOpen) return;
            if (this.hasAttribute('open') && !this.#dialog.open) {
                if (this.isConnected) this.show();
            } else if (!this.hasAttribute('open') && this.#dialog.open) {
                this.close();
            }
        } else if (['placement', 'right', 'left', 'top', 'bottom'].includes(name)) {
            this.#syncPlacement();
        } else if (name === 'heading' || name === 'no-close' || name === 'non-closable' || name === 'closable') {
            this.#syncHeader();
            this.#syncAria();
        } else if (name === 'label' || name === 'aria-label' || name === 'role') {
            this.#syncAria();
        } else if (name === 'non-modal' || name === 'modal' || name === 'persistent' || name === 'static' || name === 'no-backdrop-close') {
            this.#syncClosedBy();
        }
    }

    showModal() {
        if (this.#isClosing) this.#clearClosingState();
        if (this.#dialog.open) return;
        if (!this.isConnected) {
            this.#isSyncingOpen = true;
            this.setAttribute('open', '');
            this.#isSyncingOpen = false;
            return;
        }
        this.#syncClosedBy();
        this.#syncPlacement();
        this.#syncHeader();
        this.#syncFooter();
        this.#syncAria();
        this.#dialog.showModal();
        this.#isSyncingOpen = true;
        this.setAttribute('open', '');
        this.#isSyncingOpen = false;
        this.dispatchEvent(new CustomEvent('open', { bubbles: true, composed: true }));
    }

    show() {
        if (this.#isClosing) this.#clearClosingState();
        if (this.#dialog.open) return;
        if (!this.isConnected) {
            this.#isSyncingOpen = true;
            this.setAttribute('open', '');
            this.#isSyncingOpen = false;
            return;
        }
        if (this.nonModal) {
            this.#syncClosedBy();
            this.#syncPlacement();
            this.#syncHeader();
            this.#syncFooter();
            this.#syncAria();
            this.#dialog.show();
            this.#isSyncingOpen = true;
            this.setAttribute('open', '');
            this.#isSyncingOpen = false;
            this.dispatchEvent(new CustomEvent('open', { bubbles: true, composed: true }));
        } else {
            this.showModal();
        }
    }

    async close(returnValue, reason = 'api') {
        if (!this.#dialog.open || this.#isClosing) return;
        const resolvedValue = returnValue !== undefined ? returnValue : this.#dialog.returnValue;
        const beforeCloseEvent = new CustomEvent('before-close', {
            bubbles: true,
            composed: true,
            cancelable: true,
            detail: { returnValue: resolvedValue, reason }
        });
        this.dispatchEvent(beforeCloseEvent);
        if (beforeCloseEvent.defaultPrevented) return;

        this.#lastCloseReason = reason;
        const valueArg = returnValue !== undefined ? String(returnValue) : undefined;

        const prefersReducedMotion = typeof window !== 'undefined'
            && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

        if (prefersReducedMotion || canTransitionTopLayer()) {
            this.#dialog.close(valueArg);
            return;
        }

        this.#isClosing = true;
        this.#dialog.setAttribute('data-closing', '');
        const animations = typeof this.#dialog.getAnimations === 'function'
            ? this.#dialog.getAnimations({ subtree: true })
            : [];
        if (animations.length > 0) {
            await Promise.race([
                Promise.allSettled(animations.map((a) => a.finished)),
                new Promise((resolve) => setTimeout(resolve, 350))
            ]);
        }
        this.#clearClosingState();
        if (this.#dialog.open) {
            this.#dialog.close(valueArg);
        }
    }

    #clearClosingState() {
        this.#isClosing = false;
        this.#dialog.removeAttribute('data-closing');
    }

    toggle() {
        if (this.open) this.close();
        else this.show();
    }

    #syncClosedBy() {
        if (!this.#dialog) return;
        if (this.nonModal) {
            this.#dialog.removeAttribute('closedby');
        } else if (this.persistent) {
            this.#dialog.setAttribute('closedby', 'none');
        } else if (this.hasAttribute('no-backdrop-close')) {
            this.#dialog.setAttribute('closedby', 'closerequest');
        } else {
            this.#dialog.setAttribute('closedby', 'any');
        }
    }

    #syncPlacement() {
        this.#dialog.setAttribute('data-placement', this.placement);
    }

    #syncHeader() {
        const hasTitleSlot = hasAssignedContent(this.#titleSlot);
        const heading = this.getAttribute('heading') || '';
        const hasIcon = hasAssignedContent(this.#iconSlot);

        this.#titleFallback.textContent = hasTitleSlot ? '' : heading;
        this.#iconWrap.classList.toggle('drawer__icon--empty', !hasIcon);

        const hasTitle = hasTitleSlot || heading.trim().length > 0;
        const hideHeader = !hasTitle && !hasIcon && !this.closable;
        this.#header.classList.toggle('drawer__header--hidden', hideHeader);
        this.#titleWrap.style.display = hasTitle ? '' : 'none';
    }

    #syncFooter() {
        this.#footer.classList.toggle('drawer__footer--empty', !hasAssignedContent(this.#footerSlot));
    }

    #syncAria() {
        const hasTitleSlot = hasAssignedContent(this.#titleSlot);
        const heading = this.getAttribute('heading') || '';
        const hasTitle = hasTitleSlot || heading.trim().length > 0;

        if (hasTitle) {
            this.#dialog.setAttribute('aria-labelledby', 'drawer-title');
            this.#dialog.removeAttribute('aria-label');
        } else {
            this.#dialog.removeAttribute('aria-labelledby');
            this.#dialog.setAttribute(
                'aria-label',
                this.getAttribute('label') || this.getAttribute('aria-label') || 'Drawer'
            );
        }

        if (this.getAttribute('role') === 'alertdialog') {
            this.#dialog.setAttribute('role', 'alertdialog');
        } else {
            this.#dialog.removeAttribute('role');
        }
    }

    #triggerShake() {
        this.#surface.classList.remove('drawer--shake');
        void this.#surface.offsetWidth;
        this.#surface.classList.add('drawer--shake');
    }
}
