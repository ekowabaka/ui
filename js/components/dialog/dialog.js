import style from './dialog.scss';
import { attachComponentShadow, canTransitionTopLayer, createStyleSheet, createTemplate } from '../../utils/shadow.js';
import { setSafeHTML } from '../../utils/sanitize.js';

const CLOSE_ICON = `<svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;

const sheet = createStyleSheet(style);
const getTemplate = createTemplate(`
    <dialog class="dialog" part="dialog">
        <div class="dialog__surface" part="surface">
            <header class="dialog__header" part="header">
                <div class="dialog__header-content">
                    <span class="dialog__icon dialog__icon--empty" part="icon">
                        <slot name="icon"></slot>
                    </span>
                    <div class="dialog__title" id="dialog-title" part="title">
                        <slot name="title">
                            <span class="dialog__title-fallback"></span>
                        </slot>
                    </div>
                </div>
                <button type="button" class="dialog__close" part="close" aria-label="Close dialog">
                    ${CLOSE_ICON}
                </button>
            </header>
            <div class="dialog__body" part="body">
                <slot></slot>
            </div>
            <footer class="dialog__footer dialog__footer--empty" part="footer">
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

export class DialogComponent extends HTMLElement {
    static get observedAttributes() {
        return [
            'open',
            'heading',
            'label',
            'aria-label',
            'role',
            'alert',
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
        const trigger = event.target.closest?.('[data-dialog-close], [dialog-close]');
        if (!trigger || trigger.closest('fz-dialog') !== this) return;
        const rawValue = trigger.hasAttribute('data-dialog-close')
            ? trigger.getAttribute('data-dialog-close')
            : trigger.getAttribute('dialog-close');
        this.close(rawValue || 'close', 'trigger');
    };

    #onHostSubmit = (event) => {
        const form = event.target;
        if (
            form instanceof HTMLFormElement &&
            form.getAttribute('method')?.toLowerCase() === 'dialog' &&
            form.closest('fz-dialog') === this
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

        this.#dialog = shadow.querySelector('dialog.dialog');
        this.#surface = shadow.querySelector('.dialog__surface');
        this.#header = shadow.querySelector('.dialog__header');
        this.#iconWrap = shadow.querySelector('.dialog__icon');
        this.#titleWrap = shadow.querySelector('.dialog__title');
        this.#titleFallback = shadow.querySelector('.dialog__title-fallback');
        this.#closeBtn = shadow.querySelector('.dialog__close');
        this.#footer = shadow.querySelector('.dialog__footer');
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
            // Reset stale returnValue so subsequent dismissals without a choice yield ''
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
            if (event.animationName === 'fz-dialog-shake') {
                this.#surface.classList.remove('dialog--shake');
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
        } else if (name === 'heading' || name === 'no-close' || name === 'non-closable' || name === 'closable') {
            this.#syncHeader();
            this.#syncAria();
        } else if (name === 'label' || name === 'aria-label' || name === 'role' || name === 'alert') {
            this.#syncAria();
        } else if (name === 'non-modal' || name === 'modal' || name === 'persistent' || name === 'static' || name === 'no-backdrop-close') {
            this.#syncClosedBy();
        }
    }

    showModal() {
        if (this.#isClosing) {
            this.#clearClosingState();
        }
        if (this.#dialog.open) return;
        if (!this.isConnected) {
            this.#isSyncingOpen = true;
            this.setAttribute('open', '');
            this.#isSyncingOpen = false;
            return;
        }
        this.#syncClosedBy();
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
        if (this.#isClosing) {
            this.#clearClosingState();
        }
        if (this.#dialog.open) return;
        if (!this.isConnected) {
            this.#isSyncingOpen = true;
            this.setAttribute('open', '');
            this.#isSyncingOpen = false;
            return;
        }
        if (this.nonModal) {
            this.#syncClosedBy();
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

        // Fallback exit animation for browsers without discrete display + overlay transitions
        this.#isClosing = true;
        this.#dialog.setAttribute('data-closing', '');
        const animations = typeof this.#dialog.getAnimations === 'function'
            ? this.#dialog.getAnimations({ subtree: true })
            : [];
        if (animations.length > 0) {
            await Promise.race([
                Promise.allSettled(animations.map((a) => a.finished)),
                new Promise((resolve) => setTimeout(resolve, 300))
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

    #syncHeader() {
        const hasTitleSlot = hasAssignedContent(this.#titleSlot);
        const heading = this.getAttribute('heading') || '';
        const hasIcon = hasAssignedContent(this.#iconSlot);

        this.#titleFallback.textContent = hasTitleSlot ? '' : heading;
        this.#iconWrap.classList.toggle('dialog__icon--empty', !hasIcon);

        const hasTitle = hasTitleSlot || heading.trim().length > 0;
        const hideHeader = !hasTitle && !hasIcon && !this.closable;
        this.#header.classList.toggle('dialog__header--hidden', hideHeader);
        this.#titleWrap.style.display = hasTitle ? '' : 'none';
    }

    #syncFooter() {
        const hasFooter = hasAssignedContent(this.#footerSlot);
        this.#footer.classList.toggle('dialog__footer--empty', !hasFooter);
    }

    #syncAria() {
        const hasTitleSlot = hasAssignedContent(this.#titleSlot);
        const heading = this.getAttribute('heading') || '';
        const hasTitle = hasTitleSlot || heading.trim().length > 0;

        if (hasTitle) {
            this.#dialog.setAttribute('aria-labelledby', 'dialog-title');
            this.#dialog.removeAttribute('aria-label');
        } else {
            this.#dialog.removeAttribute('aria-labelledby');
            this.#dialog.setAttribute(
                'aria-label',
                this.getAttribute('label') || this.getAttribute('aria-label') || 'Dialog'
            );
        }

        if (this.getAttribute('role') === 'alertdialog' || this.hasAttribute('alert')) {
            this.#dialog.setAttribute('role', 'alertdialog');
        } else {
            this.#dialog.removeAttribute('role');
        }
    }

    #triggerShake() {
        this.#surface.classList.remove('dialog--shake');
        void this.#surface.offsetWidth;
        this.#surface.classList.add('dialog--shake');
    }
}

const CLASSIFICATION_COLOR = {
    info: 'blue',
    error: 'red',
    danger: 'red',
    warning: 'yellow',
    success: 'green'
};

/**
 * Open a programmatic dialog using <fz-dialog>.
 *
 * @param {string|Object} optionsOrMessage
 * @param {Object} [maybeOptions]
 * @returns {Promise<string>} Resolves with the dialog returnValue when closed.
 */
export function dialog(optionsOrMessage, maybeOptions = {}) {
    if (!customElements.get('fz-dialog')) {
        customElements.define('fz-dialog', DialogComponent);
    }

    const options = typeof optionsOrMessage === 'string'
        ? { message: optionsOrMessage, ...maybeOptions }
        : { ...optionsOrMessage };

    const {
        title = '',
        message = '',
        size = '',
        corner = 'subtle',
        layer = '3',
        color = '',
        classification = '',
        icon = null,
        persistent = false,
        closable = true,
        role = '',
        actions = []
    } = options;

    const el = document.createElement('fz-dialog');
    if (size) el.setAttribute('size', size);
    if (corner) el.setAttribute('corner', corner);
    if (layer !== undefined && layer !== null && layer !== '') el.setAttribute('layer', String(layer));
    if (color) el.setAttribute('color', color);
    if (classification) el.setAttribute('classification', classification);
    if (persistent) el.setAttribute('persistent', '');
    if (!closable) el.setAttribute('no-close', '');
    if (role) el.setAttribute('role', role);

    if (icon) {
        const iconEl = document.createElement('span');
        iconEl.slot = 'icon';
        if (typeof icon === 'string') {
            setSafeHTML(iconEl, icon, { allowSvg: true });
        } else if (icon instanceof Node) {
            iconEl.appendChild(icon);
        }
        el.appendChild(iconEl);
    }

    if (title) {
        const titleEl = document.createElement('span');
        titleEl.slot = 'title';
        titleEl.textContent = title;
        el.appendChild(titleEl);
    }

    if (message) {
        const bodyEl = document.createElement('div');
        if (typeof message === 'string') {
            setSafeHTML(bodyEl, message);
        } else if (message instanceof Node) {
            bodyEl.appendChild(message);
        }
        el.appendChild(bodyEl);
    }

    if (Array.isArray(actions) && actions.length > 0) {
        const footer = document.createElement('div');
        footer.slot = 'footer';
        for (const action of actions) {
            const btn = document.createElement('button');
            btn.type = 'button';
            const classes = ['button'];
            if (action.color) classes.push(action.color);
            if (action.className) classes.push(action.className);
            btn.className = classes.join(' ');
            btn.textContent = action.label;
            btn.setAttribute('data-dialog-close', action.value ?? '');
            if (action.autofocus) btn.setAttribute('autofocus', '');
            footer.appendChild(btn);
        }
        el.appendChild(footer);
    }

    document.body.appendChild(el);

    return new Promise((resolve) => {
        el.addEventListener('close', (event) => {
            const returnValue = event.detail?.returnValue ?? '';
            el.remove();
            resolve(returnValue);
        }, { once: true });

        el.showModal();
    });
}

dialog.alert = (messageOrOptions, maybeOptions = {}) => {
    const options = typeof messageOrOptions === 'string'
        ? { message: messageOrOptions, ...maybeOptions }
        : { ...messageOrOptions };

    const {
        title = 'Notice',
        okText = 'OK',
        classification = '',
        okColor = CLASSIFICATION_COLOR[classification] || 'blue',
        size = 'small',
        role = 'alertdialog',
        ...rest
    } = options;

    return dialog({
        title,
        size,
        role,
        classification,
        actions: [{ label: okText, value: 'ok', color: okColor, autofocus: true }],
        ...rest
    }).then(() => undefined);
};

dialog.confirm = (messageOrOptions, maybeOptions = {}) => {
    const options = typeof messageOrOptions === 'string'
        ? { message: messageOrOptions, ...maybeOptions }
        : { ...messageOrOptions };

    const {
        title = 'Confirm',
        confirmText = 'Confirm',
        cancelText = 'Cancel',
        classification = '',
        confirmColor = CLASSIFICATION_COLOR[classification] || 'blue',
        size = 'small',
        role = 'alertdialog',
        ...rest
    } = options;

    const isDestructive = classification === 'error' || classification === 'danger' || confirmColor === 'red';

    return dialog({
        title,
        size,
        role,
        classification,
        actions: [
            { label: cancelText, value: 'cancel', autofocus: isDestructive },
            { label: confirmText, value: 'confirm', color: confirmColor, autofocus: !isDestructive }
        ],
        ...rest
    }).then((result) => result === 'confirm');
};
