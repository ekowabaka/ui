---
title: "Breadcrumbs"
category: "Shell & Navigation"
html_page: "breadcrumbs.html"
markdown_file: "llms/breadcrumbs.md"
tags: ["<fz-breadcrumb>","<fz-breadcrumb-item>",".fz-breadcrumb","dist/css/breadcrumbs.css"]
css_bundles: ["dist/css/breadcrumbs.css"]
related: ["app-frame.md","tabs.md"]
---

# Breadcrumbs

> Semantic navigation trails with preset or custom separators, plain/bar/pills variants, icon slots, pure-CSS support, and automatic current-page marking.

## Variants & Separators

### Plain, Bar & Pills Variants

```html
<fz-breadcrumb>
  <fz-breadcrumb-item href="#home">Home</fz-breadcrumb-item>
  <fz-breadcrumb-item href="#docs">Docs</fz-breadcrumb-item>
  <fz-breadcrumb-item>Breadcrumbs</fz-breadcrumb-item>
</fz-breadcrumb>

<fz-breadcrumb bar chevron layer="1" curved>
  <fz-breadcrumb-item href="#home">
    <span slot="icon" class="material-symbols-outlined" style="font-size:16px;">home</span>
    Home
  </fz-breadcrumb-item>
  <fz-breadcrumb-item href="#settings">Settings</fz-breadcrumb-item>
  <fz-breadcrumb-item>Security</fz-breadcrumb-item>
</fz-breadcrumb>

<fz-breadcrumb pills separator="arrow" purple>
  <fz-breadcrumb-item href="#home">Home</fz-breadcrumb-item>
  <fz-breadcrumb-item href="#team">Team</fz-breadcrumb-item>
  <fz-breadcrumb-item>Members</fz-breadcrumb-item>
</fz-breadcrumb>
```

### Separators & Colors

```html
<fz-breadcrumb separator="gt" green>
  <fz-breadcrumb-item href="#a">Root</fz-breadcrumb-item>
  <fz-breadcrumb-item href="#b">Branch</fz-breadcrumb-item>
  <fz-breadcrumb-item>Leaf</fz-breadcrumb-item>
</fz-breadcrumb>
<fz-breadcrumb separator="dot" red size="small">
  <fz-breadcrumb-item href="#a">2026</fz-breadcrumb-item>
  <fz-breadcrumb-item href="#b">Reports</fz-breadcrumb-item>
  <fz-breadcrumb-item>Q4</fz-breadcrumb-item>
</fz-breadcrumb>
<fz-breadcrumb separator="::" size="large">
  <fz-breadcrumb-item href="#a">App</fz-breadcrumb-item>
  <fz-breadcrumb-item>Custom Separator</fz-breadcrumb-item>
</fz-breadcrumb>
```

### Pure-CSS Equivalent (.fz-breadcrumb)

```html
<nav class="fz-breadcrumb fz-breadcrumb--bar fz-breadcrumb--chevron fz-breadcrumb--blue" aria-label="Pure CSS Breadcrumb">
  <ol>
    <li><a href="#home">Home</a></li>
    <li><a href="#catalog">Catalog</a></li>
    <li><a href="#item" aria-current="page">Shoes</a></li>
  </ol>
</nav>
```

## API Reference

| Element | Attribute / Modifier | Values / Default | Notes |
| --- | --- | --- | --- |
| `fz-breadcrumb` | `label` / `aria-label` | Default `"Breadcrumbs"` | Sets `aria-label` on shadow `<nav>` (`label` wins). |
| `fz-breadcrumb` | `separator` | `slash` (/), `chevron` (›), `gt` (>), `arrow` (→), `dot` (·), or custom string | Default `"/"`. Also `[chevron]` shorthand. |
| `fz-breadcrumb` | `variant` | `plain` (default) \| `bar` \| `pills` | Shorthands: `[bar]`, `[pills]`; propagated via `data-variant`. |
| `fz-breadcrumb` | Sizes | `mini`, `small`, `normal`, `large` | Via `[size]`, boolean attr, or `.fz-breadcrumb--*`. |
| `fz-breadcrumb` | Corners & Layers (bar) | `sharp\|subtle\|curved\|circle` (999px); `layer="0..3"` | Affects bar container border-radius and shadow. |
| `fz-breadcrumb` | Colors | All palette colors **except `white`** | Via `[color]`, boolean attr, or `.fz-breadcrumb--<color>`. |
| `fz-breadcrumb-item` | `href`, `target`, `rel` | string | Forwarded to internal `<a>`; omitted `href` adds `role="link" tabindex="0"`. |
| `fz-breadcrumb-item` | `current` | boolean (attr & prop) | Sets `aria-current="page"`. If none set, parent auto-marks last item with `data-auto-current`. |

**Slots & Shadow Parts**

| Element | Slot / Part | Details |
| --- | --- | --- |
| `fz-breadcrumb` | default slot | Holds `<fz-breadcrumb-item>` elements inside `<nav><ol>`. |
| `fz-breadcrumb-item` | `icon` slot | Leading icon inside link. |
| `fz-breadcrumb-item` | default slot | Label text or direct `<a>` (avoids nested anchors automatically). |
| `fz-breadcrumb-item` | `::part(link)` | Internal `<a class="breadcrumb-item__link">`. |

**CSS custom properties** (`--fz-breadcrumb-*`): `font-size`, `line-height`, `margin`, `padding`, `text-color`, `gap`, `separator`, `separator-size`, `separator-weight`, `separator-color`, `separator-margin`, `item-padding`, `item-radius`, `link-color`, `link-decoration`, `link-hover-color`, `link-hover-bg`, `current-color`, `current-bg`, `current-weight`, `focus-color`, `focus-offset`, `border-radius`, `box-shadow`, `bar-bg`, `bar-border`, `bar-item-padding`, `bar-hover-bg`, `bar-current-bg`, `bar-stacked-radius`, `pill-hover-bg`, `pill-current-bg`, `pill-current-color`.

**Responsive & A11y:** Bar variant stacks vertically at `@container (max-width: 420px)`. Separators use empty alt text (`/ ""`) so screen readers skip them. Exports: `BreadcrumbComponent`, `BreadcrumbItemComponent` (from `js/fzui.js`). No custom events.

## Related Components

- [App Frame & Sidebar](app-frame.md) (`fz-app-frame`): Place breadcrumbs at the top of the main content area.
- [Tabs](tabs.md) (`fz-tabs`): Pair breadcrumb hierarchy with in-page section switching.
