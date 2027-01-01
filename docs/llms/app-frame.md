---
title: "App Frame & Sidebar"
category: "Shell & Navigation"
html_page: "app-frame.html"
markdown_file: "llms/app-frame.md"
tags: ["<fz-app-frame>","<fz-sidebar>","<fz-sidebar-item>","dist/css/sidebar.css"]
css_bundles: ["dist/css/sidebar.css"]
related: ["dropdown-menu.md","avatars.md","breadcrumbs.md"]
---

# App Frame & Sidebar

> A responsive application shell (`<fz-app-frame>`) paired with a themable, nestable navigation sidebar (`<fz-sidebar>` and `<fz-sidebar-item>`).

## Live Responsive App Shell

Because `<fz-app-frame>` is a full-viewport layout shell, the demo below runs in an embedded frame so you can test the header, nested sidebar, topnav dropdown, and mobile drawer.

> **Interactive Demo:** See `../examples/app-frame-demo.html` in the HTML docs.

```html
<fz-app-frame>
  <img slot="logo" src="assets/img/logo.png" alt="Fahodzi UI" />
  <input slot="search" type="search" placeholder="Search workspace…" />
  <fz-dropdown slot="topnav" right no-arrow>
    <fz-avatar slot="button" size="mini">
      <img slot="image" src="assets/img/avatar.jpg" alt="Ama Mensah" />
      <span slot="name">Ama</span>
    </fz-avatar>
    <fz-menu>
      <fz-menu-item>Profile</fz-menu-item>
      <fz-menu-separator></fz-menu-separator>
      <fz-menu-item>Sign out</fz-menu-item>
    </fz-menu>
  </fz-dropdown>

  <fz-sidebar slot="sidebar" color="blue">
    <fz-sidebar-item selected>
      <span slot="icon" class="material-symbols-outlined">dashboard</span>
      Dashboard
    </fz-sidebar-item>
    <fz-sidebar-item expanded>
      <span slot="icon" class="material-symbols-outlined">inventory_2</span>
      Projects
      <!-- Nested <fz-sidebar> auto-slots into slot="subitems" -->
      <fz-sidebar>
        <fz-sidebar-item>
          <span slot="icon" class="material-symbols-outlined">folder</span>
          Active
        </fz-sidebar-item>
      </fz-sidebar>
    </fz-sidebar-item>
  </fz-sidebar>

  <main>Page content goes in the default slot</main>
  <div slot="footer">Footer content</div>
</fz-app-frame>
```

## Standalone Sidebar & Color Themes

`<fz-sidebar>` inherits color variables down through nested items. Individual `<fz-sidebar-item>` elements can also override the color.

### Colored Sidebars & Per-Item Override

```html
<div style="border: 1px solid #e2e8f0; border-radius: 8px; background: #fff; padding: 8px 0;">
  <fz-sidebar color="blue">
    <fz-sidebar-item selected>
      <span slot="icon" class="material-symbols-outlined">dashboard</span>
      Dashboard
    </fz-sidebar-item>
    <fz-sidebar-item>
      <span slot="icon" class="material-symbols-outlined">analytics</span>
      Analytics
    </fz-sidebar-item>
    <fz-sidebar-item color="red">
      <span slot="icon" class="material-symbols-outlined">warning</span>
      Alerts (override)
    </fz-sidebar-item>
  </fz-sidebar>
</div>
<div style="border: 1px solid #e2e8f0; border-radius: 8px; background: #fff; padding: 8px 0;">
  <fz-sidebar purple>
    <fz-sidebar-item expanded>
      <span slot="icon" class="material-symbols-outlined">folder</span>
      Library
      <fz-sidebar>
        <fz-sidebar-item selected>Components</fz-sidebar-item>
        <fz-sidebar-item>Tokens</fz-sidebar-item>
      </fz-sidebar>
    </fz-sidebar-item>
  </fz-sidebar>
</div>
```

## <fz-app-frame> API Reference

**Attributes & Properties**

| Attribute / Property | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | boolean (attr & prop) | `false` | Controls off-canvas drawer visibility at `<= 600px`. Automatically resets when crossing the `600px` media query boundary. |

**Slots**

| Slot | Landmark | Behavior |
| --- | --- | --- |
| `logo` | `<header>` | Applies `height: 100%; width: auto; object-fit: contain` to slotted `<img>`. |
| `search` | `<header>` | Gets `flex-grow: 1; text-align: center`. |
| `topnav` | `<header>` | Right side of header (e.g. account dropdown + avatar). |
| `sidebar` | `<aside>` | 280px desktop, 64px icon rail (`<= 1024px`), drawer (`<= 600px`). |
| *(default)* | `<main>` | Main scrollable page content. |
| `footer` | `<footer>` | Bottom application footer. |

**CSS Custom Properties**

| CSS Custom Property | Default |
| --- | --- |
| `--fz-app-frame-sidebar-width` | `280px` |
| `--fz-app-frame-sidebar-collapsed-width` | `64px` (active `<= 1024px`) |
| `--fz-app-frame-drawer-width` | `280px` (active `<= 600px`, `max-width: 85%`) |
| `--fz-app-frame-drawer-bg` | `#fff` |
| `--fz-app-frame-header-padding-inline` | `5px` |
| `--fz-app-frame-sidebar-padding` | `0.625rem 0 0.625rem 4px` |
| `--fz-app-frame-main-padding` | `0.625rem 0.625rem 0.625rem 0.25rem` (`0.625rem` at `<= 600px`) |

> **Exports & Pure CSS:** `AppFrameComponent`, `SidebarComponent`, and `SidebarItemComponent` are exported from `js/components/layouts/layouts.js` and registered by `fzui.initialize()`, though not re-exported at the root of `js/fzui.js`. `dist/css/sidebar.css` provides color-variable modifiers (`.fz-sidebar--<color>`, `.fz-sidebar-item--<color>`) for all 26 colors; `<fz-app-frame>` has no pure-CSS equivalent.

## <fz-sidebar> & <fz-sidebar-item> API Reference

| Element | Attribute / Prop | Description |
| --- | --- | --- |
| `fz-sidebar` | `color="<all-colors>"` / `[<color>]` / `.fz-sidebar--<color>` | Sets inherited selection/hover CSS variables for all descendant items. |
| `fz-sidebar-item` | `selected` (boolean attr & prop) | Highlights item and sets `aria-current="page"` on host. |
| `fz-sidebar-item` | `expanded` (boolean attr & prop) | Shows nested `subitems` and rotates caret 90deg. |
| `fz-sidebar-item` | `has-children` (attr) / `hasChildren` (getter) | Auto-managed when `slot="subitems"` has elements. |
| `fz-sidebar-item` | `color="<all-colors>"` / `[<color>]` / `.fz-sidebar-item--<color>` | Per-item color override. |

| Slot on <fz-sidebar-item> | Purpose |
| --- | --- |
| `icon` | Leading icon (enlarged to `--fz-sidebar-item-compact-icon-size` at 601–1024px). |
| *(default)* | Label text. Direct child `fz-sidebar` or `.sidebar` without `slot` auto-reassigns to `slot="subitems"`. |
| `subitems` | Nested sidebar revealed when `expanded`. |

**Sidebar CSS Custom Properties**

| CSS Custom Property | Default |
| --- | --- |
| `--fz-sidebar-item-selected-bg` | `mix($blue, #fff, 18%)` |
| `--fz-sidebar-item-selected-color` | darkened `$blue` |
| `--fz-sidebar-item-hover-bg` | `mix($blue, #fff, 8%)` |
| `--fz-sidebar-item-hover-color` | `black` |
| `--fz-sidebar-item-selected-radius` | `5px` |
| `--fz-sidebar-item-selected-font-weight` | `600` |
| `--fz-sidebar-item-children-indent` | `16px` |
| `--fz-sidebar-item-margin` | `2px 6px` |
| `--fz-sidebar-item-padding` | `7px 15px` |
| `--fz-sidebar-item-label-padding` | `3px 6px` |
| `--fz-sidebar-item-compact-icon-size` | `28px` |

### Keyboard & Accessibility

- `<fz-app-frame>` renders semantic `<header>`, `<aside>`, `<main>`, and `<footer>` landmarks; pressing `Escape` closes the mobile drawer and returns focus to the hamburger button.
- When `hasChildren` is true, `<fz-sidebar-item>` sets `role="button"`, `tabindex="0"`, and `aria-expanded`; click, `Enter`, or `Space` toggles `expanded`.
- No custom events are dispatched by layout components. Honors `prefers-reduced-motion: reduce`.

## Related Components

- [Dropdown & Menu](dropdown-menu.md) (`fz-dropdown`): Typically placed in slot="topnav" with an avatar trigger.
- [Avatars](avatars.md) (`fz-avatar`): Used in mini size inside the top navigation bar.
- [Breadcrumbs](breadcrumbs.md) (`fz-breadcrumb`): Shows current location inside the main slot.
