---
title: "Tabs"
category: "Shell & Navigation"
html_page: "tabs.html"
markdown_file: "llms/tabs.md"
tags: ["<fz-tabs>","<fz-tab>","<fz-tab-panel>",".fz-tabs","dist/css/tabs.css"]
css_bundles: ["dist/css/tabs.css"]
related: ["breadcrumbs.md","badges.md","cards.md"]
---

# Tabs

> WAI-ARIA tab containers supporting boxed (default), pills, and vertical layouts with roving tabindex, automatic/manual keyboard activation, icons, badges, closable tabs, and cancelable switch events.

## Variants & Interactive Features

### Boxed (Default) with Icons & Badges

```html
<fz-tabs blue active="overview">
  <fz-tab panel="overview">
    <span slot="icon" class="material-symbols-outlined" style="font-size:16px;">info</span>
    Overview
  </fz-tab>
  <fz-tab panel="issues">
    Issues <span slot="badge">7</span>
  </fz-tab>
  <fz-tab panel="settings" disabled>Settings (disabled)</fz-tab>

  <fz-tab-panel name="overview">Overview panel content with automatic keyboard navigation (Arrow keys, Home, End).</fz-tab-panel>
  <fz-tab-panel name="issues">Seven open issues awaiting triage.</fz-tab-panel>
  <fz-tab-panel name="settings">Settings are locked for this role.</fz-tab-panel>
</fz-tabs>
```

### Pills, Stretched & Closable Tabs

```html
<fz-tabs pills stretch green>
  <fz-tab panel="a" active>Day</fz-tab>
  <fz-tab panel="b">Week</fz-tab>
  <fz-tab panel="c">Month</fz-tab>
  <fz-tab-panel name="a">Daily metrics view.</fz-tab-panel>
  <fz-tab-panel name="b">Weekly metrics view.</fz-tab-panel>
  <fz-tab-panel name="c">Monthly metrics view.</fz-tab-panel>
</fz-tabs>

<fz-tabs purple id="docs-closable-tabs">
  <fz-tab panel="t1" closable active>index.js</fz-tab>
  <fz-tab panel="t2" closable>styles.scss</fz-tab>
  <fz-tab panel="t3" closable>README.md</fz-tab>
  <fz-tab-panel name="t1">Contents of <code>index.js</code>.</fz-tab-panel>
  <fz-tab-panel name="t2">Contents of <code>styles.scss</code>.</fz-tab-panel>
  <fz-tab-panel name="t3">Contents of <code>README.md</code>.</fz-tab-panel>
</fz-tabs>
```

### Vertical Layout with Manual Activation

```html
<fz-tabs vertical manual>
  <fz-tab panel="profile" active>Profile</fz-tab>
  <fz-tab panel="billing">Billing</fz-tab>
  <fz-tab panel="tokens">API Tokens</fz-tab>
  <fz-tab-panel name="profile">With <code>manual</code> activation, arrow keys move focus and <code>Enter</code>/<code>Space</code> activates the tab.</fz-tab-panel>
  <fz-tab-panel name="billing">Invoice history and payment methods.</fz-tab-panel>
  <fz-tab-panel name="tokens">Personal access tokens and webhooks.</fz-tab-panel>
</fz-tabs>
```

## API Reference

| Element | Attribute / Modifier | Values / Default |
| --- | --- | --- |
| `fz-tabs` | `active` (attr & prop) | Tab name, `id`, or 0-based index; reflected back as name |
| `fz-tabs` | `variant` / shorthands | `boxed` (default) \| `pills` (`[pills]`, `[boxed]`) |
| `fz-tabs` | `orientation` / `vertical` | `horizontal` (default) \| `vertical` |
| `fz-tabs` | `activation` / `manual` | `automatic` (default) \| `manual` |
| `fz-tabs` | `stretch` / `justified` / `full-width` | Equal-width tabs |
| `fz-tabs` | Alignment | `centered` / `[align="center"]`, `end` / `[align="end"]` |
| `fz-tabs` | `label` / `aria-label` | Accessible label on `[role="tablist"]` |
| `fz-tabs` | Sizes, Corners, Layers, Colors | `mini..mega`; `sharp\|subtle\|curved\|circle`; `layer="0..3"`; all colors except `white` |
| `fz-tab` | `panel` / `name` / `for` | Matches `<fz-tab-panel name="…">` or `#id` |
| `fz-tab` | `active`, `disabled`, `closable` | Boolean attributes & JS properties |
| `fz-tab-panel` | `name`, `active` | `name` string; `active` boolean (triggers 0.15s fade-in) |

**Public Methods**

| Method on <fz-tabs> | Signature | Behavior |
| --- | --- | --- |
| `select()` | `select(target, { focus = false, emit = true }) → boolean` | Select by element, index, name, or id. Returns `false` if missing, disabled, or canceled. |
| `next()` | `next({ focus = true }) → boolean` | Selects next enabled tab (wraps). |
| `prev()` | `prev({ focus = true }) → boolean` | Selects previous enabled tab (wraps). |

**Custom Events (bubbles: true, composed: true)**

| Event | Cancelable | Detail |
| --- | --- | --- |
| `before-tab-change` | Yes | `{ name, index, tab, panel, previousName, previousIndex }` |
| `tab-change` | No | `{ name, index, tab, panel, previousName, previousIndex }` |
| `tab-close` | Yes | `{ name, index, tab, panel }` — preventing cancels removal |

**Slots:** `fz-tabs` has `tab` (auto-assigned by direct child `<fz-tab>`) and default (panels). `fz-tab` has `icon`, default (label), and `badge`.

**Shadow parts:** `fz-tabs`: `base`, `tablist`, `panels`. `fz-tab`: `tab`, `icon`, `label`, `badge`, `close`.

**CSS custom properties:** `--fz-tabs-font-size`, `font-weight`, `active-weight`, `line-height`, `tab-padding`, `gap`, `border-color`, `border-radius`, `box-shadow`, `panel-bg`, `panel-padding`, `pills-panel-padding`, `vertical-list-width`, `vertical-gap`, `vertical-panel-padding`, `tab-color`, `tab-hover-color`, `tab-hover-bg`, `tab-disabled-color`, `active-color`, `focus-color`, `pill-active-bg`, `pill-active-color`, `pill-radius`, `badge-bg`.

**Exports:** `TabsComponent`, `TabComponent`, `TabPanelComponent` (from `js/fzui.js`). Pure CSS: `.fz-tabs`, `.fz-tabs__list`, `.fz-tabs__tab`, `.fz-tabs__panel`.

## Related Components

- [Breadcrumbs](breadcrumbs.md) (`fz-breadcrumb`): Often sits directly above tabbed content views.
- [Badges](badges.md) (`fz-badge`): Use slot="badge" on for numeric counts.
- [Cards](cards.md) (`fz-card`): Organize panel contents into responsive card grids.
