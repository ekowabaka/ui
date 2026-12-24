---
title: "Tables"
category: "Content & Data Display"
html_page: "tables.html"
markdown_file: "llms/tables.md"
tags: [".fz-table","dist/css/tables.css"]
css_bundles: ["dist/css/tables.css"]
related: ["pagination.md","badges.md","avatars.md"]
---

# Tables

> Pure-CSS data tables with solid row dividers, sparse dotted column guides, rounded corner clipping, striping, hover states, 5 sizes, 4 elevation layers, and 26 color themes.

## Radius, Colors, Striping & Hover

### Curved, Striped & Hoverable Table with Badges

```html
<table class="fz-table curved striped hover" blue>
  <thead>
    <tr><th>Name</th><th>Role</th><th>Status</th></tr>
  </thead>
  <tbody>
    <tr><td>Ama Mensah</td><td>Designer</td><td><fz-badge soft success dot>Active</fz-badge></td></tr>
    <tr><td>Kofi Boateng</td><td>Engineer</td><td><fz-badge soft warning dot>Away</fz-badge></td></tr>
    <tr><td>Esi Quaye</td><td>Product Manager</td><td><fz-badge soft success dot>Active</fz-badge></td></tr>
  </tbody>
  <caption>Dotted column separators preserve solid horizontal borders across all rows.</caption>
</table>
```

### Corner Radii & Colors

```html
<table class="fz-table sharp" size="small">
  <thead><tr><th>Sharp</th><th>Value</th></tr></thead>
  <tbody><tr><td>Radius</td><td>0px</td></tr><tr><td>Size</td><td>small</td></tr></tbody>
</table>
<table class="fz-table curved" green size="small" hover>
  <thead><tr><th>Green</th><th>Value</th></tr></thead>
  <tbody><tr><td>Radius</td><td>10px</td></tr><tr><td>Hover</td><td>on</td></tr></tbody>
</table>
<table class="fz-table subtle" purple size="small" striped>
  <thead><tr><th>Purple</th><th>Value</th></tr></thead>
  <tbody><tr><td>Radius</td><td>3px</td></tr><tr><td>Striped</td><td>on</td></tr></tbody>
</table>
```

## Modifiers & CSS Custom Properties

| Option | Classes / Attributes | Notes |
| --- | --- | --- |
| Corner radius | `sharp` (0px), `subtle` (3px, default), `curved` (10px) | Via class, boolean attr, `.fz-table--*`, `[corner]`, or `[radius]`. (`circle` excluded.) |
| Row modifiers | `striped` / `.fz-table--striped`, `hover` / `.fz-table--hover` | Applies even-row zebra striping and row hover highlight. |
| Sizes | `mini`, `small`, `normal` (default), `large`, `mega` | Controls font size and cell padding. |
| Layers | `layer="0..3"` / `[layer-0..3]` / `.fz-table--layer-*` | Applies shadow elevation around the table frame. |
| Colors | All 26 palette colors | Tints border, dotted columns, header tint, hover, and stripe fills. |

**CSS custom properties (`--fz-table-*`):** `border-color`, `column-color`, `dot-gap` (`6px`), `header-bg`, `header-color`, `hover-bg`, `stripe-bg`, `radius`, `font-size`, `cell-padding`.

## Related Components

- [Pagination](pagination.md) (`fz-pagination`): Standard footer control for paged tables.
- [Badges](badges.md) (`fz-badge`): Inline status indicators inside table cells.
- [Avatars](avatars.md) (`fz-avatar`): Use size="mini" inside user/member columns.
