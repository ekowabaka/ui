import style from './pagination.scss';
import { attachComponentShadow, createStyleSheet, createTemplate } from '../../utils/shadow.js';

const sheet = createStyleSheet(style);
const getTemplate = createTemplate(`
    <nav class="pagination" part="base" aria-label="Pagination"></nav>
`);

function buildPageRange(current, total, siblings = 1, boundaries = 1) {
    if (total <= 0) return [];
    const totalNumbers = siblings * 2 + 3 + boundaries * 2;
    if (total <= totalNumbers) {
        return Array.from({ length: total }, (_, i) => i + 1);
    }

    const range = [];
    const startPagesEnd = Math.min(boundaries, total);
    const endPagesStart = Math.max(total - boundaries + 1, startPagesEnd + 1);

    let siblingStart = Math.max(current - siblings, startPagesEnd + 1);
    let siblingEnd = Math.min(current + siblings, endPagesStart - 1);

    // Push boundary start pages
    for (let i = 1; i <= startPagesEnd; i++) {
        range.push(i);
    }

    // Left gap
    if (siblingStart > startPagesEnd + 2) {
        range.push('ellipsis-start');
    } else if (siblingStart === startPagesEnd + 2) {
        range.push(startPagesEnd + 1);
    }

    // Sibling window
    for (let i = siblingStart; i <= siblingEnd; i++) {
        if (i > startPagesEnd && i < endPagesStart) {
            range.push(i);
        }
    }

    // Right gap
    if (siblingEnd < endPagesStart - 2) {
        range.push('ellipsis-end');
    } else if (siblingEnd === endPagesStart - 2) {
        range.push(endPagesStart - 1);
    }

    // Push boundary end pages
    for (let i = endPagesStart; i <= total; i++) {
        range.push(i);
    }

    return range;
}

export class PaginationComponent extends HTMLElement {
    static get observedAttributes() {
        return [
            'page',
            'total',
            'total-pages',
            'total-items',
            'page-size',
            'page-sizes',
            'siblings',
            'boundaries',
            'show-edges',
            'edges',
            'compact',
            'simple',
            'show-summary',
            'summary',
            'disabled',
            'label',
            'aria-label'
        ];
    }

    #nav;
    #isSyncing = false;

    constructor() {
        super();
        const shadow = attachComponentShadow(this, {
            template: getTemplate,
            sheet,
            cssText: style
        });
        this.#nav = shadow.querySelector('nav.pagination');

        this.#nav.addEventListener('click', (event) => {
            const btn = event.target.closest?.('button[data-action], button[data-page]');
            if (!btn || btn.disabled || this.disabled) return;

            const action = btn.dataset.action;
            if (action === 'first') this.first();
            else if (action === 'prev') this.prev();
            else if (action === 'next') this.next();
            else if (action === 'last') this.last();
            else if (btn.dataset.page) this.goTo(Number(btn.dataset.page));
        });

        this.#nav.addEventListener('change', (event) => {
            const select = event.target;
            if (!(select instanceof HTMLSelectElement) || !select.classList.contains('pagination__select')) return;
            const nextSize = Number(select.value);
            if (!Number.isFinite(nextSize) || nextSize < 1) return;

            const previousPage = this.page;
            const previousPageSize = this.pageSize;
            this.pageSize = nextSize;
            const clampedPage = this.page;

            this.#isSyncing = true;
            this.setAttribute('page', String(clampedPage));
            this.#isSyncing = false;

            this.#render();

            this.dispatchEvent(new CustomEvent('page-size-change', {
                bubbles: true,
                composed: true,
                detail: {
                    pageSize: nextSize,
                    previousPageSize,
                    page: clampedPage,
                    totalPages: this.totalPages
                }
            }));

            this.#emitPageChange(clampedPage, previousPage);
        });
    }

    get pageSize() {
        const raw = Number(this.getAttribute('page-size'));
        return Number.isFinite(raw) && raw >= 1 ? Math.floor(raw) : 10;
    }

    set pageSize(value) {
        const num = Math.max(1, Math.floor(Number(value) || 10));
        this.setAttribute('page-size', String(num));
    }

    get totalItems() {
        const attr = this.getAttribute('total-items');
        if (attr === null || attr === '') return null;
        const raw = Number(attr);
        return Number.isFinite(raw) && raw >= 0 ? Math.floor(raw) : null;
    }

    set totalItems(value) {
        if (value === null || value === undefined || value === '') {
            this.removeAttribute('total-items');
        } else {
            this.setAttribute('total-items', String(Math.max(0, Math.floor(Number(value) || 0))));
        }
    }

    get totalPages() {
        const items = this.totalItems;
        if (items !== null) {
            return Math.max(1, Math.ceil(items / this.pageSize));
        }
        const attr = this.getAttribute('total-pages') ?? this.getAttribute('total');
        const raw = Number(attr);
        return Number.isFinite(raw) && raw >= 1 ? Math.floor(raw) : 1;
    }

    set totalPages(value) {
        const num = Math.max(1, Math.floor(Number(value) || 1));
        this.setAttribute('total-pages', String(num));
    }

    get page() {
        const raw = Number(this.getAttribute('page'));
        const p = Number.isFinite(raw) && raw >= 1 ? Math.floor(raw) : 1;
        return Math.min(p, this.totalPages);
    }

    set page(value) {
        this.goTo(value, { emit: false });
    }

    get siblings() {
        const attr = this.getAttribute('siblings');
        if (attr === null || attr === '') return 1;
        const raw = Number(attr);
        return Number.isFinite(raw) && raw >= 0 ? Math.floor(raw) : 1;
    }

    set siblings(value) {
        this.setAttribute('siblings', String(Math.max(0, Math.floor(Number(value) || 0))));
    }

    get boundaries() {
        const attr = this.getAttribute('boundaries');
        if (attr === null || attr === '') return 1;
        const raw = Number(attr);
        return Number.isFinite(raw) && raw >= 1 ? Math.floor(raw) : 1;
    }

    set boundaries(value) {
        this.setAttribute('boundaries', String(Math.max(1, Math.floor(Number(value) || 1))));
    }

    get disabled() {
        return this.hasAttribute('disabled');
    }

    set disabled(value) {
        this.toggleAttribute('disabled', Boolean(value));
    }

    connectedCallback() {
        this.#render();
    }

    attributeChangedCallback() {
        if (this.#isSyncing) return;
        this.#render();
    }

    goTo(targetPage, { emit = true } = {}) {
        if (this.disabled) return false;
        const total = this.totalPages;
        const previousPage = this.page;
        const parsed = Math.floor(Number(targetPage));
        if (!Number.isFinite(parsed)) return false;

        const nextPage = Math.max(1, Math.min(total, parsed));
        if (nextPage === previousPage) return false;

        if (emit) {
            const beforeEvent = new CustomEvent('before-page-change', {
                bubbles: true,
                composed: true,
                cancelable: true,
                detail: {
                    page: nextPage,
                    previousPage,
                    totalPages: total,
                    pageSize: this.pageSize
                }
            });
            this.dispatchEvent(beforeEvent);
            if (beforeEvent.defaultPrevented) return false;
        }

        this.#isSyncing = true;
        this.setAttribute('page', String(nextPage));
        this.#isSyncing = false;
        this.#render();

        if (emit) {
            this.#emitPageChange(nextPage, previousPage);
        }
        return true;
    }

    next() {
        return this.goTo(this.page + 1);
    }

    prev() {
        return this.goTo(this.page - 1);
    }

    first() {
        return this.goTo(1);
    }

    last() {
        return this.goTo(this.totalPages);
    }

    #emitPageChange(page, previousPage) {
        const pageSize = this.pageSize;
        const totalPages = this.totalPages;
        const totalItems = this.totalItems;
        const offset = (page - 1) * pageSize;
        const startItem = totalItems === 0 ? 0 : offset + 1;
        const endItem = totalItems !== null ? Math.min(totalItems, page * pageSize) : page * pageSize;

        this.dispatchEvent(new CustomEvent('page-change', {
            bubbles: true,
            composed: true,
            detail: { page, previousPage, totalPages, pageSize, offset, startItem, endItem }
        }));
    }

    #getPageSizes() {
        const attr = this.getAttribute('page-sizes');
        if (!attr) return [];
        return attr
            .split(',')
            .map((s) => Math.floor(Number(s.trim())))
            .filter((n) => Number.isFinite(n) && n >= 1);
    }

    #render() {
        if (!this.#nav) return;

        const label = this.getAttribute('label') || this.getAttribute('aria-label') || 'Pagination';
        this.#nav.setAttribute('aria-label', label);

        const current = this.page;
        const total = this.totalPages;
        const pageSize = this.pageSize;
        const totalItems = this.totalItems;
        const isDisabled = this.disabled;
        const showEdges = this.hasAttribute('show-edges') || this.hasAttribute('edges');
        const isCompact = this.hasAttribute('compact') || this.hasAttribute('simple');
        const showSummary = this.hasAttribute('show-summary') || this.hasAttribute('summary');
        const pageSizes = this.#getPageSizes();

        // Capture focus before rebuilding DOM so keyboard users never lose focus to <body>
        const prevActive = this.shadowRoot?.activeElement;
        let focusKey = null;
        if (prevActive) {
            if (prevActive.classList?.contains('pagination__select')) {
                focusKey = { type: 'select' };
            } else if (prevActive.dataset?.action) {
                focusKey = { type: 'action', value: prevActive.dataset.action };
            } else if (prevActive.dataset?.page) {
                focusKey = { type: 'page', value: prevActive.dataset.page };
            }
        }

        this.#nav.replaceChildren();

        if (showSummary) {
            const summary = document.createElement('span');
            summary.className = 'pagination__summary';
            summary.setAttribute('part', 'summary');
            if (totalItems !== null) {
                if (totalItems === 0) {
                    summary.textContent = 'Showing 0 of 0';
                } else {
                    const start = (current - 1) * pageSize + 1;
                    const end = Math.min(totalItems, current * pageSize);
                    summary.textContent = `Showing ${start}–${end} of ${totalItems}`;
                }
            } else {
                summary.textContent = `Page ${current} of ${total}`;
            }
            this.#nav.appendChild(summary);
        }

        const controls = document.createElement('div');
        controls.className = 'pagination__controls';

        const list = document.createElement('ul');
        list.className = 'pagination__list';
        list.setAttribute('part', 'list');

        const addBtn = ({ text, ariaLabel, action, page, disabled, active }) => {
            const li = document.createElement('li');
            li.className = 'pagination__item';
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'pagination__btn';
            btn.setAttribute('part', 'button');
            btn.textContent = text;
            if (ariaLabel) btn.setAttribute('aria-label', ariaLabel);
            if (action) btn.dataset.action = action;
            if (page !== undefined) btn.dataset.page = String(page);
            if (disabled) btn.disabled = true;
            if (active) {
                btn.setAttribute('aria-current', 'page');
                btn.setAttribute('part', 'button active');
            }
            li.appendChild(btn);
            list.appendChild(li);
        };

        if (showEdges) {
            addBtn({
                text: '«',
                ariaLabel: 'First page',
                action: 'first',
                disabled: isDisabled || current <= 1
            });
        }

        addBtn({
            text: '‹',
            ariaLabel: 'Previous page',
            action: 'prev',
            disabled: isDisabled || current <= 1
        });

        if (isCompact) {
            const li = document.createElement('li');
            li.className = 'pagination__item';
            const info = document.createElement('span');
            info.className = 'pagination__compact-info';
            info.textContent = `Page ${current} of ${total}`;
            li.appendChild(info);
            list.appendChild(li);
        } else {
            const tokens = buildPageRange(current, total, this.siblings, this.boundaries);
            for (const token of tokens) {
                if (typeof token === 'string') {
                    const li = document.createElement('li');
                    li.className = 'pagination__item';
                    const span = document.createElement('span');
                    span.className = 'pagination__ellipsis';
                    span.setAttribute('aria-hidden', 'true');
                    span.textContent = '…';
                    li.appendChild(span);
                    list.appendChild(li);
                } else {
                    addBtn({
                        text: String(token),
                        ariaLabel: `Page ${token}`,
                        page: token,
                        disabled: isDisabled,
                        active: token === current
                    });
                }
            }
        }

        addBtn({
            text: '›',
            ariaLabel: 'Next page',
            action: 'next',
            disabled: isDisabled || current >= total
        });

        if (showEdges) {
            addBtn({
                text: '»',
                ariaLabel: 'Last page',
                action: 'last',
                disabled: isDisabled || current >= total
            });
        }

        controls.appendChild(list);

        if (pageSizes.length > 0) {
            const sizeWrap = document.createElement('label');
            sizeWrap.className = 'pagination__size';
            const text = document.createElement('span');
            text.textContent = 'Per page';
            const select = document.createElement('select');
            select.className = 'pagination__select';
            select.setAttribute('part', 'select');
            select.setAttribute('aria-label', 'Items per page');
            select.disabled = isDisabled;

            const sizes = pageSizes.includes(pageSize) ? pageSizes : [...pageSizes, pageSize].sort((a, b) => a - b);
            for (const s of sizes) {
                const option = document.createElement('option');
                option.value = String(s);
                option.textContent = String(s);
                option.selected = s === pageSize;
                select.appendChild(option);
            }
            sizeWrap.appendChild(text);
            sizeWrap.appendChild(select);
            controls.appendChild(sizeWrap);
        }

        this.#nav.appendChild(controls);

        // Restore keyboard focus after re-render
        if (focusKey) {
            let nextFocus = null;
            if (focusKey.type === 'select') {
                nextFocus = this.#nav.querySelector('.pagination__select:not(:disabled)');
            } else if (focusKey.type === 'action') {
                nextFocus = this.#nav.querySelector(`button[data-action="${focusKey.value}"]:not(:disabled)`);
            } else if (focusKey.type === 'page') {
                nextFocus = this.#nav.querySelector(`button[data-page="${focusKey.value}"]:not(:disabled)`);
            }
            if (!nextFocus) {
                nextFocus = this.#nav.querySelector('button[aria-current="page"]');
            }
            nextFocus?.focus?.();
        }
    }
}
