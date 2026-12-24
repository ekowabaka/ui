---
title: "Pagination"
category: "Shell & Navigation"
html_page: "pagination.html"
markdown_file: "llms/pagination.md"
tags: ["<fz-pagination>",".fz-pagination","dist/css/pagination.css"]
css_bundles: ["dist/css/pagination.css"]
related: ["tables.md","skeletons.md"]
---

# Pagination

> Accessible page navigation with smart ellipsis truncation, item-range summary, page-size selector, joined/pills/minimal visual variants, and cancelable page-change events.

## Variants & Features

### Full Controls: Summary, Edges & Page-Size Selector

```html
<fz-pagination
  id="docs-pager-full"
  total-items="247"
  page-size="10"
  page-sizes="10,25,50,100"
  page="4"
  show-edges
  show-summary
  between
  blue
></fz-pagination>
```

```js
const pager = document.getElementById('docs-pager-full');
pager.addEventListener('page-change', (e) => {
  console.log(e.detail); // { page, previousPage, totalPages, pageSize, offset, startItem, endItem }
});
pager.addEventListener('page-size-change', (e) => {
  console.log(e.detail); // { pageSize, previousPageSize, page, totalPages }
});
```

### Visual Variants: Joined, Pills, Minimal & Compact

```html
<fz-pagination total-pages="12" page="5" joined purple></fz-pagination>
<fz-pagination total-pages="12" page="5" pills green></fz-pagination>
<fz-pagination total-pages="12" page="5" minimal red></fz-pagination>
<fz-pagination total-pages="12" page="5" compact show-edges></fz-pagination>
```

### Sizes & Disabled State

```html
<fz-pagination total-pages="8" page="3" size="mini"></fz-pagination>
<fz-pagination total-pages="8" page="3" size="small"></fz-pagination>
<fz-pagination total-pages="8" page="3" size="large" disabled></fz-pagination>
```

## API Reference

| Attribute / Property | Type / Values | Default | Description |
| --- | --- | --- | --- |
| `page` | int &ge; 1 (attr & prop) | `1` | Current 1-based page (clamped). Prop setter emits `false`. |
| `total-pages` / `total` | int &ge; 1 (`totalPages`) | `1` | Total pages (ignored when `total-items` is set). |
| `total-items` | int &ge; 0 (`totalItems`) | `null` | Computes pages via `ceil(totalItems / pageSize)`. |
| `page-size` | int &ge; 1 (`pageSize`) | `10` | Items per page. |
| `page-sizes` | CSV ints (e.g. `"10,25,50"`) | none | Renders "Per page" `<select>`. |
| `siblings` | int &ge; 0 | `1` | Sibling buttons each side of current page. |
| `boundaries` | int &ge; 1 | `1` | Buttons pinned at start and end. |
| `show-edges` / `edges` | boolean | `false` | Shows First (&laquo;) and Last (&raquo;) buttons. |
| `compact` / `simple` | boolean | `false` | Shows `Page X of Y` instead of numbers. |
| `show-summary` / `summary` | boolean | `false` | Displays range or page summary. |
| `disabled` | boolean | `false` | Disables controls and `goTo()`. |
| `label` / `aria-label` | string | `"Pagination"` | Accessible label on shadow `<nav>`. |
| Variants | `joined`/`bar`, `pills`, `minimal`/`ghost` | default | Also via `variant="…"` and BEM classes. |
| Alignment | `centered`, `end`, `between` | `start` | Also via `align="center\|end\|between"`. |
| Sizes, Corners, Layers, Colors | `mini..mega`; `sharp\|subtle\|curved\|circle\|pill`; `layer="0..3"`; all except `white` | — | Standard modifier syntax. |

**Public Methods**

| Method | Signature | Notes |
| --- | --- | --- |
| `goTo()` | `goTo(targetPage, { emit = true }) → boolean` | Clamps to `[1, totalPages]`; fires cancelable `before-page-change`. |
| `next()` / `prev()` | `() → boolean` | Delegates to `goTo(page ± 1)`. |
| `first()` / `last()` | `() → boolean` | Delegates to `goTo(1)` / `goTo(totalPages)`. |

**Custom Events (bubbles: true, composed: true)**

| Event | Cancelable | Detail |
| --- | --- | --- |
| `before-page-change` | Yes | `{ page, previousPage, totalPages, pageSize }` |
| `page-change` | No | `{ page, previousPage, totalPages, pageSize, offset, startItem, endItem }` |
| `page-size-change` | No | `{ pageSize, previousPageSize, page, totalPages }` (also emits `page-change`) |

**Shadow parts:** `base`, `summary`, `list`, `button`, `button active`, `select`. **Slots:** none.

**CSS custom properties:** `--fz-pagination-justify`, `font-size`, `btn-size`, `btn-padding`, `gap`, `summary-size`, `color`, `muted-color`, `bg`, `border-color`, `border-radius`, `box-shadow`, `hover-bg`, `hover-color`, `hover-border`, `active-bg`, `active-color`, `active-border`, `focus-color`.

**Exports & Pure CSS:** `PaginationComponent` (from `js/fzui.js`); `.fz-pagination`, `.fz-pagination__list`, `.fz-pagination__btn`.

## Related Components

- [Tables](tables.md) (`.fz-table`): Place pagination directly below data tables.
- [Skeletons](skeletons.md) (`fz-skeleton`): Show table skeleton rows while fetching the next page.
