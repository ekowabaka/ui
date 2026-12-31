import appFrameStyle from './appframe.scss';
import sidebarStyle from './sidebar.scss';
import sidebarItemStyle from './sidebaritem.scss';
import { attachComponentShadow, createStyleSheet, createTemplate } from '../../utils/shadow.js';

const appFrameSheet = createStyleSheet(appFrameStyle);
const getAppFrameTemplate = createTemplate(`
    <div id="wrapper" part="wrapper">
        <header part="header">
            <button type="button" class="menu-toggle" part="toggle" aria-label="Toggle navigation" aria-expanded="false">
                <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                    <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>
                </svg>
            </button>
            <slot name="logo"></slot>
            <slot name="search"></slot>
            <slot name="topnav"></slot>
        </header>
        <aside part="aside">
            <slot name="sidebar"></slot>
        </aside>
        <div class="backdrop" part="backdrop"></div>
        <main part="main">
            <slot></slot>
        </main>
        <footer part="footer">
            <slot name="footer"></slot>
        </footer>
    </div>
`);

const sidebarSheet = createStyleSheet(sidebarStyle);
const getSidebarTemplate = createTemplate(`
    <nav id="sidebar" part="nav" aria-label="Sidebar">
        <slot></slot>
    </nav>
`);

const sidebarItemSheet = createStyleSheet(sidebarItemStyle);
const getSidebarItemTemplate = createTemplate(`
    <div class="sidebar-item" part="row">
        <slot name="icon"></slot>
        <slot></slot>
        <span class="sidebar-item__caret" aria-hidden="true"></span>
    </div>
    <div class="sidebar-item__children" part="children">
        <slot name="subitems"></slot>
    </div>
`);

export class AppFrameComponent extends HTMLElement {
    #toggle;
    #aside;
    #backdrop;
    #main;
    #footer;
    #mediaQuery = null;

    static get observedAttributes() {
        return ['open'];
    }

    constructor() {
        super();
        const shadow = attachComponentShadow(this, {
            template: getAppFrameTemplate,
            sheet: appFrameSheet,
            cssText: appFrameStyle
        });

        this.#toggle = shadow.querySelector('.menu-toggle');
        this.#aside = shadow.querySelector('aside');
        this.#backdrop = shadow.querySelector('.backdrop');
        this.#main = shadow.querySelector('main');
        this.#footer = shadow.querySelector('footer');

        this.#toggle.addEventListener('click', () => { this.open = !this.open; });
        this.#backdrop.addEventListener('click', () => { this.open = false; });
        this.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && this.open) {
                this.open = false;
                this.#toggle.focus();
            }
        });
    }

    get open() {
        return this.hasAttribute('open');
    }

    set open(value) {
        this.toggleAttribute('open', Boolean(value));
    }

    connectedCallback() {
        if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
            this.#mediaQuery = window.matchMedia('(max-width: 600px)');
            this.#mediaQuery.addEventListener('change', this.#onViewportChange);
        }
        this.#syncDrawerState();
    }

    disconnectedCallback() {
        this.#mediaQuery?.removeEventListener('change', this.#onViewportChange);
        this.#mediaQuery = null;
        this.#setBackgroundInert(false);
    }

    attributeChangedCallback(name) {
        if (name === 'open') {
            this.#toggle.setAttribute('aria-expanded', String(this.open));
            this.#syncDrawerState();
        }
    }

    #onViewportChange = () => {
        this.open = false;
    };

    #setBackgroundInert(isInert) {
        if (this.#main) this.#main.inert = isInert;
        if (this.#footer) this.#footer.inert = isInert;
    }

    #syncDrawerState() {
        const isNarrow = Boolean(this.#mediaQuery?.matches);
        const activeDrawer = isNarrow && this.open;
        this.#setBackgroundInert(activeDrawer);

        if (activeDrawer) {
            const firstFocusable = this.#aside?.querySelector('a[href], button:not(:disabled), [tabindex="0"]')
                || this.querySelector('[slot="sidebar"] a[href], [slot="sidebar"] button:not(:disabled), [slot="sidebar"] fz-sidebar-item');
            firstFocusable?.focus?.();
        }
    }
}

export class SidebarComponent extends HTMLElement {
    static get observedAttributes() {
        return ['label', 'aria-label'];
    }

    #nav;

    constructor() {
        super();
        const shadow = attachComponentShadow(this, {
            template: getSidebarTemplate,
            sheet: sidebarSheet,
            cssText: sidebarStyle
        });
        this.#nav = shadow.querySelector('nav');
    }

    connectedCallback() {
        this.#syncLabel();
    }

    attributeChangedCallback() {
        this.#syncLabel();
    }

    #syncLabel() {
        if (!this.#nav) return;
        const label = this.getAttribute('label') || this.getAttribute('aria-label') || 'Sidebar';
        this.#nav.setAttribute('aria-label', label);
    }
}

export class SidebarItemComponent extends HTMLElement {
    #internals;
    #row;
    #defaultSlot;
    #childrenSlot;

    static get observedAttributes() {
        return ['selected', 'expanded'];
    }

    constructor() {
        super();
        this.#internals = typeof this.attachInternals === 'function' ? this.attachInternals() : null;
        const shadow = attachComponentShadow(this, {
            template: getSidebarItemTemplate,
            sheet: sidebarItemSheet,
            cssText: sidebarItemStyle
        });

        this.#row = shadow.querySelector('.sidebar-item');
        this.#defaultSlot = shadow.querySelector('slot:not([name])');
        this.#childrenSlot = shadow.querySelector('slot[name="subitems"]');

        this.#defaultSlot.addEventListener('slotchange', () => this.#moveNestedSidebars());
        this.#childrenSlot.addEventListener('slotchange', () => this.#updateChildren());
        this.#row.addEventListener('click', () => this.#toggle());
        this.#row.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') {
                event.preventDefault();
                this.#toggle();
            } else if (event.key === ' ') {
                event.preventDefault();
            }
        });
        this.#row.addEventListener('keyup', (event) => {
            if (event.key === ' ') {
                event.preventDefault();
                this.#toggle();
            }
        });
    }

    get selected() {
        return this.hasAttribute('selected');
    }

    set selected(value) {
        this.toggleAttribute('selected', Boolean(value));
    }

    get expanded() {
        return this.hasAttribute('expanded');
    }

    set expanded(value) {
        this.toggleAttribute('expanded', Boolean(value));
    }

    get hasChildren() {
        return this.#childrenSlot.assignedElements().length > 0;
    }

    connectedCallback() {
        this.#moveNestedSidebars();
        this.#updateChildren();
        this.#updateAria();
    }

    attributeChangedCallback(name) {
        if (name === 'selected' || name === 'expanded') {
            this.#updateAria();
        }
    }

    #moveNestedSidebars() {
        for (const child of this.children) {
            if (child.matches('fz-sidebar, .sidebar') && !child.hasAttribute('slot')) {
                child.setAttribute('slot', 'subitems');
            }
        }
    }

    #updateChildren() {
        const hasChildren = this.hasChildren;
        this.toggleAttribute('has-children', hasChildren);
        if (hasChildren) {
            this.#row.setAttribute('role', 'button');
            this.#row.setAttribute('tabindex', '0');
        } else {
            this.#row.removeAttribute('role');
            this.#row.removeAttribute('tabindex');
        }
        this.#updateAria();
    }

    #toggle() {
        if (this.hasChildren) {
            this.expanded = !this.expanded;
        }
    }

    #updateAria() {
        if (this.#internals && 'ariaCurrent' in this.#internals) {
            this.#internals.ariaCurrent = this.selected ? 'page' : null;
        } else if (this.selected) {
            this.setAttribute('aria-current', 'page');
        } else {
            this.removeAttribute('aria-current');
        }

        if (this.hasChildren) {
            this.#row.setAttribute('aria-expanded', String(this.expanded));
        } else {
            this.#row.removeAttribute('aria-expanded');
        }
    }
}
