import menuStyles from './menu.scss';
import menuItemStyles from './menu-item.scss';
import separatorStyles from './menu-separator.scss';
import { attachComponentShadow, createStyleSheet, createTemplate } from '../../utils/shadow.js';

const menuSheet = createStyleSheet(menuStyles);
const getMenuTemplate = createTemplate(`
    <div class="menu" part="base">
        <slot></slot>
    </div>
`);

const menuItemSheet = createStyleSheet(menuItemStyles);
const getMenuItemTemplate = createTemplate(`
    <div class="menu-item" part="item">
        <slot></slot>
    </div>
`);

const separatorSheet = createStyleSheet(separatorStyles);
const getSeparatorTemplate = createTemplate(`
    <hr class="menu-separator" aria-hidden="true" part="separator" />
`);

export class MenuComponent extends HTMLElement {
    #internals;

    #onKeyDown = (event) => {
        const items = this.#getEnabledItems();
        if (items.length === 0) return;

        const activeItem = event.target.closest?.('fz-menu-item');
        const idx = activeItem ? items.indexOf(activeItem) : -1;

        if (event.key === 'ArrowDown') {
            event.preventDefault();
            const next = idx === -1 ? items[0] : items[(idx + 1) % items.length];
            this.#focusItem(next, items);
        } else if (event.key === 'ArrowUp') {
            event.preventDefault();
            const prev = idx === -1 ? items[items.length - 1] : items[(idx - 1 + items.length) % items.length];
            this.#focusItem(prev, items);
        } else if (event.key === 'Home') {
            event.preventDefault();
            this.#focusItem(items[0], items);
        } else if (event.key === 'End') {
            event.preventDefault();
            this.#focusItem(items[items.length - 1], items);
        }
    };

    #onSlotChange = () => {
        this.#syncRovingTabIndex();
    };

    constructor() {
        super();
        this.#internals = typeof this.attachInternals === 'function' ? this.attachInternals() : null;
        if (this.#internals && 'role' in this.#internals) {
            this.#internals.role = 'menu';
        }
        const shadow = attachComponentShadow(this, {
            template: getMenuTemplate,
            sheet: menuSheet,
            cssText: menuStyles
        });
        const slot = shadow.querySelector('slot');
        slot?.addEventListener('slotchange', this.#onSlotChange);
    }

    connectedCallback() {
        if ((!this.#internals || !('role' in this.#internals)) && !this.hasAttribute('role')) {
            this.setAttribute('role', 'menu');
        }
        this.addEventListener('keydown', this.#onKeyDown);
        this.#syncRovingTabIndex();
    }

    disconnectedCallback() {
        this.removeEventListener('keydown', this.#onKeyDown);
    }

    #getEnabledItems() {
        return Array.from(this.querySelectorAll('fz-menu-item')).filter(
            (el) => el.closest('fz-menu') === this && !el.hasAttribute('disabled') && !el.hasAttribute('hidden')
        );
    }

    #syncRovingTabIndex() {
        const items = this.#getEnabledItems();
        if (items.length === 0) return;
        const hasFocusable = items.some((el) => el.getAttribute('tabindex') === '0');
        items.forEach((el, i) => {
            if (!hasFocusable) {
                el.tabIndex = i === 0 ? 0 : -1;
            }
        });
    }

    #focusItem(target, items) {
        items.forEach((el) => { el.tabIndex = el === target ? 0 : -1; });
        target?.focus();
    }
}

export class MenuItemComponent extends HTMLElement {
    static get observedAttributes() {
        return ['disabled'];
    }

    #internals;
    #parentMenu = null;

    #onKeyDown = (event) => {
        if (this.hasAttribute('disabled')) return;
        if (event.key === 'Enter') {
            event.preventDefault();
            this.click();
        } else if (event.key === ' ') {
            event.preventDefault();
        }
    };

    #onKeyUp = (event) => {
        if (this.hasAttribute('disabled')) return;
        if (event.key === ' ') {
            event.preventDefault();
            this.click();
        }
    };

    constructor() {
        super();
        this.#internals = typeof this.attachInternals === 'function' ? this.attachInternals() : null;
        if (this.#internals && 'role' in this.#internals) {
            this.#internals.role = 'menuitem';
        }
        attachComponentShadow(this, {
            template: getMenuItemTemplate,
            sheet: menuItemSheet,
            cssText: menuItemStyles
        });
    }

    connectedCallback() {
        this.#parentMenu = this.closest('fz-menu');
        if (!this.#parentMenu) {
            console.warn('<fz-menu-item> should be nested inside an <fz-menu>.', this);
        }
        if ((!this.#internals || !('role' in this.#internals)) && !this.hasAttribute('role')) {
            this.setAttribute('role', 'menuitem');
        }
        this.#syncDisabled();
        this.addEventListener('keydown', this.#onKeyDown);
        this.addEventListener('keyup', this.#onKeyUp);
    }

    disconnectedCallback() {
        this.removeEventListener('keydown', this.#onKeyDown);
        this.removeEventListener('keyup', this.#onKeyUp);
    }

    attributeChangedCallback(name) {
        if (name === 'disabled') {
            this.#syncDisabled();
        }
    }

    #syncDisabled() {
        const isDisabled = this.hasAttribute('disabled');
        if (this.#internals && 'ariaDisabled' in this.#internals) {
            this.#internals.ariaDisabled = isDisabled ? 'true' : null;
        } else if (isDisabled) {
            this.setAttribute('aria-disabled', 'true');
        } else {
            this.removeAttribute('aria-disabled');
        }
        if (isDisabled) {
            this.tabIndex = -1;
        } else if (!this.hasAttribute('tabindex')) {
            this.tabIndex = -1;
        }
    }
}

export class MenuSeparatorComponent extends HTMLElement {
    #internals;
    #parentMenu = null;

    constructor() {
        super();
        this.#internals = typeof this.attachInternals === 'function' ? this.attachInternals() : null;
        if (this.#internals && 'role' in this.#internals) {
            this.#internals.role = 'separator';
            this.#internals.ariaOrientation = 'horizontal';
        }
        attachComponentShadow(this, {
            template: getSeparatorTemplate,
            sheet: separatorSheet,
            cssText: separatorStyles
        });
    }

    connectedCallback() {
        this.#parentMenu = this.closest('fz-menu');
        if (!this.#parentMenu) {
            console.warn('<fz-menu-separator> should be nested inside an <fz-menu>.', this);
        }
        if ((!this.#internals || !('role' in this.#internals)) && !this.hasAttribute('role')) {
            this.setAttribute('role', 'separator');
            this.setAttribute('aria-orientation', 'horizontal');
        }
    }
}
