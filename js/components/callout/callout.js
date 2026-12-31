import style from './callout.scss';
import { attachComponentShadow, createStyleSheet, createTemplate, supportsPopover } from '../../utils/shadow.js';
import { setSafeHTML } from '../../utils/sanitize.js';

const DEFAULT_ICONS = {
    notification: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`,
    info: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`,
    error: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`,
    danger: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`,
    warning: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`,
    success: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polyline points="9 11 12 14 22 4"></polyline></svg>`,
    neutral: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>`,
    default: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`
};

const sheet = createStyleSheet(style);
const getTemplate = createTemplate(`
    <div class="callout" part="base">
        <div class="callout__icon" part="icon">
            <slot name="icon">
                <span class="callout__default-icon"></span>
            </slot>
        </div>
        <div class="callout__content" part="content">
            <div class="callout__title callout__title--empty" part="title">
                <slot name="title"></slot>
            </div>
            <div class="callout__body" part="body">
                <slot></slot>
            </div>
        </div>
        <div class="callout__actions" part="actions">
            <slot name="action"></slot>
            <button type="button" class="callout__close" part="close" aria-label="Dismiss">
                <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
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

function announceToast(text) {
    if (!text) return;
    if (typeof document.ariaNotify === 'function') {
        document.ariaNotify(text);
        return;
    }
    let liveEl = document.querySelector('[data-fz-toast-announcer]');
    if (!liveEl) {
        liveEl = document.createElement('div');
        liveEl.setAttribute('aria-live', 'polite');
        liveEl.setAttribute('data-fz-toast-announcer', '');
        liveEl.className = 'fz-visually-hidden';
        document.body.appendChild(liveEl);
    }
    liveEl.textContent = '';
    setTimeout(() => {
        liveEl.textContent = text;
    }, 50);
}

export class CalloutComponent extends HTMLElement {
    static get observedAttributes() {
        return [
            'classification',
            'type',
            'notification',
            'info',
            'error',
            'danger',
            'warning',
            'success',
            'neutral',
            'closable',
            'dismissible'
        ];
    }

    #calloutEl;
    #titleWrap;
    #titleSlot;
    #defaultIconEl;
    #closeBtn;
    #isDismissing = false;

    constructor() {
        super();
        const shadow = attachComponentShadow(this, {
            template: getTemplate,
            sheet,
            cssText: style
        });

        this.#calloutEl = shadow.querySelector('.callout');
        this.#titleWrap = shadow.querySelector('.callout__title');
        this.#titleSlot = shadow.querySelector('slot[name="title"]');
        this.#defaultIconEl = shadow.querySelector('.callout__default-icon');
        this.#closeBtn = shadow.querySelector('.callout__close');

        this.#titleSlot.addEventListener('slotchange', () => this.#syncTitle());

        this.#closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.dismiss({ restoreFocus: e.detail === 0 });
        });

        this.#updateIcon();
        this.#syncTitle();
    }

    connectedCallback() {
        this.#updateIcon();
        this.#syncTitle();
    }

    attributeChangedCallback(name) {
        if (name !== 'closable' && name !== 'dismissible') {
            this.#updateIcon();
        }
    }

    #syncTitle() {
        if (this.#titleWrap) {
            this.#titleWrap.classList.toggle('callout__title--empty', !hasAssignedContent(this.#titleSlot));
        }
    }

    #updateIcon() {
        if (!this.#defaultIconEl) return;
        const cls = this.getClassification();
        const iconSvg = DEFAULT_ICONS[cls] || DEFAULT_ICONS.default;
        setSafeHTML(this.#defaultIconEl, iconSvg, { allowSvg: true });
    }

    getClassification() {
        const attr = this.getAttribute('classification') || this.getAttribute('type');
        if (attr) return attr.toLowerCase();
        for (const name of ['notification', 'info', 'error', 'danger', 'warning', 'success', 'neutral']) {
            if (this.hasAttribute(name) || this.classList.contains(name) || this.classList.contains(`fz-callout--${name}`)) {
                return name;
            }
        }
        return 'notification';
    }

    async dismiss({ restoreFocus = false } = {}) {
        if (this.#isDismissing) return;
        const event = new CustomEvent('dismiss', { bubbles: true, composed: true, cancelable: true });
        this.dispatchEvent(event);
        if (event.defaultPrevented) return;

        this.#isDismissing = true;
        const parent = this.parentElement;
        const hadFocus = this.contains(document.activeElement) || this.shadowRoot?.activeElement !== null;

        const prefersReducedMotion = typeof window !== 'undefined'
            && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

        if (!prefersReducedMotion && typeof this.animate === 'function') {
            try {
                const anim = this.animate(
                    [
                        { opacity: 1, transform: 'translateY(0)' },
                        { opacity: 0, transform: 'translateY(-4px)' }
                    ],
                    { duration: 180, easing: 'ease-out', fill: 'forwards' }
                );
                await anim.finished;
            } catch {
                // ignore aborted animation
            }
        }

        // Dispatch before removal so bubbling listeners still receive the event
        this.dispatchEvent(new CustomEvent('dismissed', { bubbles: true, composed: true }));

        if (hadFocus && restoreFocus && parent) {
            const nextToast = this.nextElementSibling || this.previousElementSibling;
            const nextClose = nextToast?.shadowRoot?.querySelector('.callout__close');
            if (nextClose) nextClose.focus();
        }

        this.remove();

        // Hide empty top-layer notification container
        if (parent?.classList.contains('fz-notification-container') && parent.children.length === 0) {
            if (supportsPopover() && parent.matches?.(':popover-open')) {
                try { parent.hidePopover(); } catch { /* ignore */ }
            }
        }
    }

    close() {
        this.dismiss();
    }
}

export class NotificationComponent extends CalloutComponent {
    connectedCallback() {
        super.connectedCallback?.();
        if (!this.hasAttribute('classification') && !this.hasAttribute('type')) {
            this.setAttribute('classification', 'notification');
        }
        if (!this.hasAttribute('role')) {
            this.setAttribute('role', 'status');
        }
    }
}

/**
 * Display a notification using the callout component.
 *
 * @param {string|Object} optionsOrMessage
 * @param {Object} [maybeOptions]
 * @returns {CalloutComponent} The created callout element.
 */
export function notify(optionsOrMessage, maybeOptions = {}) {
    const options = typeof optionsOrMessage === 'string'
        ? { message: optionsOrMessage, ...maybeOptions }
        : { ...optionsOrMessage };

    const {
        message = '',
        title = '',
        classification = 'notification',
        layer = '2',
        corner = 'subtle',
        duration = 4500,
        closable = true,
        icon = null,
        position = 'top-right',
        container = null
    } = options;

    let targetContainer = container;
    if (!targetContainer) {
        let containerEl = document.querySelector(`.fz-notification-container.fz-notification-container--${position}`);
        if (!containerEl) {
            containerEl = document.createElement('div');
            containerEl.className = `fz-notification-container fz-notification-container--${position}`;
            containerEl.setAttribute('role', 'region');
            containerEl.setAttribute('aria-label', 'Notifications');
            if (supportsPopover()) {
                containerEl.setAttribute('popover', 'manual');
            }
            document.body.appendChild(containerEl);
        }
        if (supportsPopover() && containerEl.hasAttribute('popover') && !containerEl.matches?.(':popover-open')) {
            try { containerEl.showPopover(); } catch { /* ignore */ }
        }
        targetContainer = containerEl;
    }

    const callout = document.createElement('fz-callout');
    callout.setAttribute('classification', classification);
    callout.setAttribute('layer', String(layer));
    if (corner) callout.setAttribute('corner', corner);
    if (closable) callout.setAttribute('closable', '');

    if (icon) {
        const iconEl = document.createElement('span');
        iconEl.slot = 'icon';
        if (typeof icon === 'string') {
            setSafeHTML(iconEl, icon, { allowSvg: true });
        } else if (icon instanceof Node) {
            iconEl.appendChild(icon);
        }
        callout.appendChild(iconEl);
    }

    if (title) {
        const titleEl = document.createElement('span');
        titleEl.slot = 'title';
        titleEl.textContent = title;
        callout.appendChild(titleEl);
    }

    if (message) {
        const bodyEl = document.createElement('div');
        if (typeof message === 'string') {
            setSafeHTML(bodyEl, message);
        } else if (message instanceof Node) {
            bodyEl.appendChild(message);
        }
        callout.appendChild(bodyEl);
    }

    targetContainer.appendChild(callout);

    // Announce visible toast text only (without control labels)
    const spoken = [title, typeof message === 'string' ? callout.textContent.replace(title, '') : callout.textContent]
        .map((s) => String(s || '').replace(/\s+/g, ' ').trim())
        .filter(Boolean)
        .join(': ');
    announceToast(spoken);

    if (duration > 0) {
        let timer = null;
        let remaining = duration;
        let startedAt = Date.now();
        let paused = false;

        const start = () => {
            if (paused || remaining <= 0) return;
            startedAt = Date.now();
            timer = setTimeout(() => {
                callout.dismiss();
            }, remaining);
        };

        const pause = () => {
            if (paused) return;
            paused = true;
            if (timer !== null) {
                clearTimeout(timer);
                timer = null;
            }
            remaining = Math.max(0, remaining - (Date.now() - startedAt));
        };

        const resume = () => {
            if (!paused) return;
            paused = false;
            start();
        };

        callout.addEventListener('mouseenter', pause);
        callout.addEventListener('mouseleave', resume);
        callout.addEventListener('focusin', pause);
        callout.addEventListener('focusout', (e) => {
            if (!callout.contains(e.relatedTarget)) resume();
        });
        callout.addEventListener('dismiss', () => {
            paused = true;
            if (timer !== null) {
                clearTimeout(timer);
                timer = null;
            }
        }, { once: true });

        start();
    }

    return callout;
}

notify.notification = (msg, opts) => notify(msg, { ...opts, classification: 'notification' });
notify.info = (msg, opts) => notify(msg, { ...opts, classification: 'info' });
notify.error = (msg, opts) => notify(msg, { ...opts, classification: 'error' });
notify.warning = (msg, opts) => notify(msg, { ...opts, classification: 'warning' });
notify.success = (msg, opts) => notify(msg, { ...opts, classification: 'success' });
