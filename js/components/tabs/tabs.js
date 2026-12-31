import tabsStyles from './tabs.scss';
import tabStyles from './tab.scss';
import tabPanelStyles from './tab-panel.scss';
import { attachComponentShadow, createStyleSheet, createTemplate } from '../../utils/shadow.js';

const CLOSE_ICON = `<svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;

const tabsSheet = createStyleSheet(tabsStyles);
const getTabsTemplate = createTemplate(`
    <div class="tabs" part="base">
        <div class="tabs__list" role="tablist" part="tablist">
            <slot name="tab"></slot>
        </div>
        <div class="tabs__panels tabs__panels--empty" part="panels">
            <slot></slot>
        </div>
    </div>
`);

const tabSheet = createStyleSheet(tabStyles);
const getTabTemplate = createTemplate(`
    <span class="tab" part="tab">
        <span class="tab__icon tab__icon--empty" part="icon">
            <slot name="icon"></slot>
        </span>
        <span class="tab__label" part="label">
            <slot></slot>
        </span>
        <span class="tab__badge tab__badge--empty" part="badge">
            <slot name="badge"></slot>
        </span>
        <button type="button" class="tab__close" part="close" tabindex="-1" aria-label="Close tab">
            ${CLOSE_ICON}
        </button>
    </span>
`);

const tabPanelSheet = createStyleSheet(tabPanelStyles);
const getTabPanelTemplate = createTemplate(`
    <div class="tab-panel__body" part="body">
        <slot></slot>
    </div>
`);

let uidCounter = 0;
function nextId(prefix) {
    return `${prefix}-${++uidCounter}`;
}

function hasAssignedContent(slot) {
    if (!slot) return false;
    return slot.assignedNodes({ flatten: true }).some((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) return true;
        if (node.nodeType === Node.TEXT_NODE) return node.textContent.trim().length > 0;
        return false;
    });
}

function hidePanel(panel) {
    if (panel.getAttribute('hidden') !== 'until-found') {
        panel.setAttribute('hidden', 'until-found');
    }
}

function showPanel(panel) {
    if (panel.hasAttribute('hidden')) {
        panel.removeAttribute('hidden');
    }
}

export class TabsComponent extends HTMLElement {
    static get observedAttributes() {
        return [
            'active',
            'variant',
            'pills',
            'boxed',
            'orientation',
            'vertical',
            'activation',
            'manual',
            'stretch',
            'justified',
            'full-width',
            'label',
            'aria-label'
        ];
    }

    #tablist;
    #tabSlot;
    #panelsWrap;
    #panelSlot;
    #isSyncing = false;
    #activeName = '';
    #activeIndex = -1;

    #onHostClick = (event) => {
        const tab = event.target.closest?.('fz-tab');
        if (!tab || tab.closest('fz-tabs') !== this || tab.disabled) return;
        this.select(tab, { focus: false, emit: true });
    };

    #onBeforeMatch = (event) => {
        const panel = event.target.closest?.('fz-tab-panel');
        if (!panel || panel.closest('fz-tabs') !== this) return;
        const panels = this.#getPanels();
        const tabs = this.#getTabs();
        const panelIndex = panels.indexOf(panel);
        if (panelIndex === -1) return;
        const matchingTab = tabs.find((t, i) => this.#findPanelForTab(t, i, panels) === panel);
        if (matchingTab && !matchingTab.disabled) {
            this.select(matchingTab, { focus: false, emit: true });
        }
    };

    #onTablistKeyDown = (event) => {
        const tabs = this.#getTabs();
        const enabledTabs = tabs.filter((t) => !t.disabled);
        if (enabledTabs.length === 0) return;

        const targetTab = event.target.closest?.('fz-tab');
        if (!targetTab || targetTab.closest('fz-tabs') !== this) return;

        const currentEnabledIndex = enabledTabs.indexOf(targetTab);
        if (currentEnabledIndex === -1) return;

        const isVertical = this.orientation === 'vertical';
        const isRtl = !isVertical && getComputedStyle(this).direction === 'rtl';
        const nextKey = isVertical ? 'ArrowDown' : (isRtl ? 'ArrowLeft' : 'ArrowRight');
        const prevKey = isVertical ? 'ArrowUp' : (isRtl ? 'ArrowRight' : 'ArrowLeft');

        let nextTab = null;
        if (event.key === nextKey) {
            nextTab = enabledTabs[(currentEnabledIndex + 1) % enabledTabs.length];
        } else if (event.key === prevKey) {
            nextTab = enabledTabs[(currentEnabledIndex - 1 + enabledTabs.length) % enabledTabs.length];
        } else if (event.key === 'Home') {
            nextTab = enabledTabs[0];
        } else if (event.key === 'End') {
            nextTab = enabledTabs[enabledTabs.length - 1];
        } else if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            this.select(targetTab, { focus: true, emit: true });
            return;
        }

        if (!nextTab) return;

        event.preventDefault();
        if (this.activation === 'manual') {
            tabs.forEach((t) => t.setAttribute('tabindex', t === nextTab ? '0' : '-1'));
            nextTab.focus();
        } else {
            this.select(nextTab, { focus: true, emit: true });
        }
    };

    #onTabCloseRequest = (event) => {
        const tab = event.target;
        if (!tab || tab.tagName !== 'FZ-TAB' || tab.closest('fz-tabs') !== this) return;

        event.stopPropagation();

        const tabs = this.#getTabs();
        const panels = this.#getPanels();
        const index = tabs.indexOf(tab);
        if (index === -1) return;

        const name = this.#getTabName(tab, index);
        const panel = this.#findPanelForTab(tab, index, panels);

        const closeEvent = new CustomEvent('tab-close', {
            bubbles: true,
            composed: true,
            cancelable: true,
            detail: { name, index, tab, panel }
        });
        this.dispatchEvent(closeEvent);
        if (closeEvent.defaultPrevented) return;

        const wasActive = index === this.#activeIndex;
        let fallbackTab = null;
        if (wasActive) {
            const remaining = tabs.filter((t) => t !== tab && !t.disabled);
            if (remaining.length > 0) {
                fallbackTab = remaining.find((t) => tabs.indexOf(t) > index) || remaining[remaining.length - 1];
            }
        }

        if (panel) panel.remove();
        tab.remove();

        if (wasActive) {
            this.#activeIndex = -1;
            this.#activeName = '';
            if (fallbackTab) {
                this.select(fallbackTab, { focus: false, emit: true });
            } else {
                this.#isSyncing = true;
                this.removeAttribute('active');
                this.#isSyncing = false;
            }
        }
    };

    constructor() {
        super();
        const shadow = attachComponentShadow(this, {
            template: getTabsTemplate,
            sheet: tabsSheet,
            cssText: tabsStyles
        });

        this.#tablist = shadow.querySelector('.tabs__list');
        this.#tabSlot = shadow.querySelector('slot[name="tab"]');
        this.#panelsWrap = shadow.querySelector('.tabs__panels');
        this.#panelSlot = shadow.querySelector('slot:not([name])');

        this.#tabSlot.addEventListener('slotchange', () => this.#syncAll());
        this.#panelSlot.addEventListener('slotchange', () => this.#syncAll());
    }

    get active() {
        return this.#activeName;
    }

    set active(value) {
        if (value === null || value === undefined || value === '') return;
        this.select(value);
    }

    get orientation() {
        if (
            this.getAttribute('orientation')?.toLowerCase() === 'vertical' ||
            this.hasAttribute('vertical') ||
            this.classList.contains('vertical') ||
            this.classList.contains('fz-tabs--vertical')
        ) {
            return 'vertical';
        }
        return 'horizontal';
    }

    get activation() {
        if (this.getAttribute('activation')?.toLowerCase() === 'manual' || this.hasAttribute('manual')) {
            return 'manual';
        }
        return 'automatic';
    }

    get variant() {
        const attr = this.getAttribute('variant')?.toLowerCase();
        if (attr === 'pills' || this.hasAttribute('pills') || this.classList.contains('pills') || this.classList.contains('fz-tabs--pills')) {
            return 'pills';
        }
        return 'boxed';
    }

    get stretch() {
        return (
            this.hasAttribute('stretch') ||
            this.hasAttribute('justified') ||
            this.hasAttribute('full-width') ||
            this.classList.contains('stretch') ||
            this.classList.contains('justified') ||
            this.classList.contains('fz-tabs--stretch')
        );
    }

    connectedCallback() {
        this.addEventListener('click', this.#onHostClick);
        this.addEventListener('beforematch', this.#onBeforeMatch);
        this.addEventListener('fz-tab-close-request', this.#onTabCloseRequest);
        this.#tablist.addEventListener('keydown', this.#onTablistKeyDown);
        this.#syncAll();
    }

    disconnectedCallback() {
        this.removeEventListener('click', this.#onHostClick);
        this.removeEventListener('beforematch', this.#onBeforeMatch);
        this.removeEventListener('fz-tab-close-request', this.#onTabCloseRequest);
        this.#tablist.removeEventListener('keydown', this.#onTablistKeyDown);
    }

    attributeChangedCallback(name, oldValue, newValue) {
        if (this.#isSyncing || oldValue === newValue) return;
        if (name === 'active') {
            if (this.isConnected && newValue !== null) {
                this.select(newValue, { focus: false, emit: false });
            }
        } else {
            this.#syncAll();
        }
    }

    #getTabs() {
        return this.#tabSlot.assignedElements().filter((el) => el.tagName === 'FZ-TAB');
    }

    #getPanels() {
        return this.#panelSlot.assignedElements().filter((el) => el.tagName === 'FZ-TAB-PANEL');
    }

    #getExplicitTabName(tab) {
        return tab.getAttribute('panel') || tab.getAttribute('name') || tab.getAttribute('for') || '';
    }

    #getTabName(tab, index) {
        return this.#getExplicitTabName(tab) || String(index);
    }

    #findPanelForTab(tab, index, panels) {
        const explicitName = this.#getExplicitTabName(tab);
        if (explicitName) {
            return panels.find((p) => p.getAttribute('name') === explicitName || p.id === explicitName) || null;
        }
        return panels[index] || null;
    }

    #resolveTarget(nameOrIndexOrTab, tabs) {
        if (nameOrIndexOrTab instanceof HTMLElement) {
            const idx = tabs.indexOf(nameOrIndexOrTab);
            return idx !== -1 ? { tab: nameOrIndexOrTab, index: idx } : null;
        }
        if (typeof nameOrIndexOrTab === 'number') {
            const tab = tabs[nameOrIndexOrTab];
            return tab ? { tab, index: nameOrIndexOrTab } : null;
        }
        const key = String(nameOrIndexOrTab);
        for (let i = 0; i < tabs.length; i++) {
            const tab = tabs[i];
            if (this.#getTabName(tab, i) === key || tab.id === key) {
                return { tab, index: i };
            }
        }
        if (/^\d+$/.test(key)) {
            const idx = Number(key);
            if (tabs[idx]) return { tab: tabs[idx], index: idx };
        }
        return null;
    }

    select(nameOrIndexOrTab, { focus = false, emit = true } = {}) {
        const tabs = this.#getTabs();
        const panels = this.#getPanels();
        const resolved = this.#resolveTarget(nameOrIndexOrTab, tabs);
        if (!resolved) return false;

        const { tab, index } = resolved;
        if (tab.disabled) return false;

        const name = this.#getTabName(tab, index);
        const panel = this.#findPanelForTab(tab, index, panels);
        const previousName = this.#activeName;
        const previousIndex = this.#activeIndex;

        if (index === previousIndex && name === previousName) {
            if (focus) tab.focus();
            return true;
        }

        if (emit && previousIndex !== -1) {
            const beforeEvent = new CustomEvent('before-tab-change', {
                bubbles: true,
                composed: true,
                cancelable: true,
                detail: { name, index, tab, panel, previousName, previousIndex }
            });
            this.dispatchEvent(beforeEvent);
            if (beforeEvent.defaultPrevented) return false;
        }

        this.#activeName = name;
        this.#activeIndex = index;

        this.#isSyncing = true;
        this.setAttribute('active', name);
        this.#isSyncing = false;

        tabs.forEach((t) => {
            const isSelected = t === tab;
            const selectedStr = isSelected ? 'true' : 'false';
            const tabindexStr = isSelected ? '0' : '-1';
            if (t.hasAttribute('active') !== isSelected) {
                t.toggleAttribute('active', isSelected);
            }
            if (t.getAttribute('aria-selected') !== selectedStr) {
                t.setAttribute('aria-selected', selectedStr);
            }
            if (t.getAttribute('tabindex') !== tabindexStr) {
                t.setAttribute('tabindex', tabindexStr);
            }
        });

        panels.forEach((p) => {
            const isActivePanel = p === panel;
            if (p.hasAttribute('active') !== isActivePanel) {
                p.toggleAttribute('active', isActivePanel);
            }
            if (isActivePanel) {
                showPanel(p);
            } else {
                hidePanel(p);
            }
        });

        tab.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });

        if (focus) {
            tab.focus();
        }

        if (emit) {
            this.dispatchEvent(new CustomEvent('tab-change', {
                bubbles: true,
                composed: true,
                detail: { name, index, tab, panel, previousName, previousIndex }
            }));
        }

        return true;
    }

    next({ focus = true } = {}) {
        const tabs = this.#getTabs();
        const enabled = tabs.filter((t) => !t.disabled);
        if (enabled.length === 0) return false;
        const activeTab = tabs[this.#activeIndex];
        const pos = enabled.indexOf(activeTab);
        const target = enabled[(pos + 1) % enabled.length];
        return this.select(target, { focus, emit: true });
    }

    prev({ focus = true } = {}) {
        const tabs = this.#getTabs();
        const enabled = tabs.filter((t) => !t.disabled);
        if (enabled.length === 0) return false;
        const activeTab = tabs[this.#activeIndex];
        const pos = enabled.indexOf(activeTab);
        const target = enabled[(pos - 1 + enabled.length) % enabled.length];
        return this.select(target, { focus, emit: true });
    }

    #syncAll() {
        const tabs = this.#getTabs();
        const panels = this.#getPanels();
        const variant = this.variant;
        const orientation = this.orientation;
        const stretch = this.stretch;

        this.#tablist.setAttribute('aria-orientation', orientation);
        const label = this.getAttribute('label') || this.getAttribute('aria-label');
        if (label) {
            this.#tablist.setAttribute('aria-label', label);
        } else {
            this.#tablist.removeAttribute('aria-label');
        }

        this.#panelsWrap.classList.toggle('tabs__panels--empty', panels.length === 0);

        tabs.forEach((tab, index) => {
            if (!tab.id) tab.id = nextId('fz-tab');
            if (!tab.hasAttribute('role')) tab.setAttribute('role', 'tab');

            if (variant === 'pills') {
                tab.setAttribute('data-variant', 'pills');
            } else {
                tab.removeAttribute('data-variant');
            }

            tab.setAttribute('data-orientation', orientation);
            tab.toggleAttribute('data-stretch', stretch);

            const panel = this.#findPanelForTab(tab, index, panels);
            if (panel) {
                if (!panel.id) panel.id = nextId('fz-tab-panel');
                if (!panel.hasAttribute('role')) panel.setAttribute('role', 'tabpanel');
                tab.setAttribute('aria-controls', panel.id);
                panel.setAttribute('aria-labelledby', tab.id);
            } else {
                tab.removeAttribute('aria-controls');
            }
        });

        panels.forEach((panel) => {
            if (!panel.id) panel.id = nextId('fz-tab-panel');
            if (!panel.hasAttribute('role')) panel.setAttribute('role', 'tabpanel');
        });

        if (tabs.length === 0) {
            this.#activeIndex = -1;
            this.#activeName = '';
            return;
        }

        if (this.#activeIndex !== -1) {
            const currentResolved = this.#resolveTarget(this.#activeName, tabs);
            if (currentResolved && !currentResolved.tab.disabled) {
                const { tab, index } = currentResolved;
                const activePanel = this.#findPanelForTab(tab, index, panels);
                this.#activeIndex = index;
                tabs.forEach((t) => {
                    const isSelected = t === tab;
                    const selectedStr = isSelected ? 'true' : 'false';
                    const tabindexStr = isSelected ? '0' : '-1';
                    if (t.hasAttribute('active') !== isSelected) {
                        t.toggleAttribute('active', isSelected);
                    }
                    if (t.getAttribute('aria-selected') !== selectedStr) {
                        t.setAttribute('aria-selected', selectedStr);
                    }
                    if (t.getAttribute('tabindex') !== tabindexStr) {
                        t.setAttribute('tabindex', tabindexStr);
                    }
                });
                panels.forEach((p) => {
                    const isActivePanel = p === activePanel;
                    if (p.hasAttribute('active') !== isActivePanel) {
                        p.toggleAttribute('active', isActivePanel);
                    }
                    if (isActivePanel) showPanel(p);
                    else hidePanel(p);
                });
                return;
            }
        }

        let initial = null;
        const activeAttr = this.getAttribute('active');
        if (activeAttr !== null && activeAttr !== '') {
            const resolved = this.#resolveTarget(activeAttr, tabs);
            if (resolved && !resolved.tab.disabled) {
                initial = resolved.tab;
            }
        }
        if (!initial) {
            initial = tabs.find((t) => t.hasAttribute('active') && !t.disabled) || null;
        }
        if (!initial) {
            initial = tabs.find((t) => !t.disabled) || null;
        }

        if (initial) {
            this.select(initial, { focus: false, emit: false });
        } else {
            tabs.forEach((t) => {
                t.removeAttribute('active');
                t.setAttribute('aria-selected', 'false');
                t.setAttribute('tabindex', '-1');
            });
            panels.forEach((p) => {
                p.removeAttribute('active');
                hidePanel(p);
            });
        }
    }
}

export class TabComponent extends HTMLElement {
    static get observedAttributes() {
        return ['active', 'disabled', 'closable', 'panel', 'name'];
    }

    #iconWrap;
    #badgeWrap;
    #iconSlot;
    #badgeSlot;
    #closeBtn;

    constructor() {
        super();
        const shadow = attachComponentShadow(this, {
            template: getTabTemplate,
            sheet: tabSheet,
            cssText: tabStyles
        });

        this.#iconWrap = shadow.querySelector('.tab__icon');
        this.#badgeWrap = shadow.querySelector('.tab__badge');
        this.#iconSlot = shadow.querySelector('slot[name="icon"]');
        this.#badgeSlot = shadow.querySelector('slot[name="badge"]');
        this.#closeBtn = shadow.querySelector('.tab__close');

        this.#iconSlot.addEventListener('slotchange', () => this.#syncSlots());
        this.#badgeSlot.addEventListener('slotchange', () => this.#syncSlots());

        this.#closeBtn.addEventListener('click', (event) => {
            event.stopPropagation();
            if (this.disabled) return;
            this.dispatchEvent(new CustomEvent('fz-tab-close-request', {
                bubbles: true,
                composed: true
            }));
        });
    }

    get active() {
        return this.hasAttribute('active');
    }

    set active(value) {
        this.toggleAttribute('active', Boolean(value));
    }

    get disabled() {
        return this.hasAttribute('disabled');
    }

    set disabled(value) {
        this.toggleAttribute('disabled', Boolean(value));
    }

    get closable() {
        return this.hasAttribute('closable');
    }

    set closable(value) {
        this.toggleAttribute('closable', Boolean(value));
    }

    get panel() {
        return this.getAttribute('panel') || '';
    }

    set panel(value) {
        if (value === null || value === undefined || value === '') {
            this.removeAttribute('panel');
        } else {
            this.setAttribute('panel', String(value));
        }
    }

    connectedCallback() {
        if (!this.hasAttribute('slot') && this.parentElement?.tagName === 'FZ-TABS') {
            this.setAttribute('slot', 'tab');
        }
        if (!this.hasAttribute('role')) {
            this.setAttribute('role', 'tab');
        }
        this.#syncDisabled();
        this.#syncSlots();
    }

    attributeChangedCallback(name) {
        if (name === 'disabled') {
            this.#syncDisabled();
        }
    }

    #syncDisabled() {
        if (this.disabled) {
            this.setAttribute('aria-disabled', 'true');
            this.setAttribute('tabindex', '-1');
        } else {
            this.removeAttribute('aria-disabled');
        }
    }

    #syncSlots() {
        this.#iconWrap.classList.toggle('tab__icon--empty', !hasAssignedContent(this.#iconSlot));
        this.#badgeWrap.classList.toggle('tab__badge--empty', !hasAssignedContent(this.#badgeSlot));
    }
}

export class TabPanelComponent extends HTMLElement {
    static get observedAttributes() {
        return ['active', 'name'];
    }

    constructor() {
        super();
        attachComponentShadow(this, {
            template: getTabPanelTemplate,
            sheet: tabPanelSheet,
            cssText: tabPanelStyles
        });
    }

    get active() {
        return this.hasAttribute('active');
    }

    set active(value) {
        this.toggleAttribute('active', Boolean(value));
    }

    get name() {
        return this.getAttribute('name') || '';
    }

    set name(value) {
        if (value === null || value === undefined || value === '') {
            this.removeAttribute('name');
        } else {
            this.setAttribute('name', String(value));
        }
    }

    connectedCallback() {
        if (!this.hasAttribute('role')) {
            this.setAttribute('role', 'tabpanel');
        }
    }
}
