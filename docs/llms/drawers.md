---
title: "Drawers"
category: "Overlays & Feedback"
html_page: "drawers.html"
markdown_file: "llms/drawers.md"
tags: ["<fz-drawer>","dialog.fz-drawer","dist/css/drawers.css"]
css_bundles: ["dist/css/drawers.css"]
related: ["dialogs.md","app-frame.md"]
---

# Drawers

> Edge-anchored slide-over sheets (`right`, `left`, `top`, `bottom`) built on native `<dialog>`, mirroring `<fz-dialog>`’s lifecycle, scroll lock, and event API.

## All 4 Edge Placements

### Open Interactive Slide-Over Drawers

```html
<fz-drawer id="inspector" placement="right" size="normal" heading="Inspector" blue>
  <p>Slide-over body content scrolls independently.</p>
  <div slot="footer">
    <button type="button" outline data-drawer-close="cancel">Cancel</button>
    <button type="button" color="blue" data-drawer-close="apply">Apply</button>
  </div>
</fz-drawer>
```

## Dialog vs Drawer Differences

| Feature | `<fz-dialog>` | `<fz-drawer>` |
| --- | --- | --- |
| Native `<dialog>`, events, slots, parts, scroll lock | Yes | Yes (identical API) |
| Placement | Centered (or `top`) | `right` (def), `left`, `top`, `bottom` |
| Corner radius modifiers | `sharp\|subtle\|curved` | Not supported (edge-flush) |
| `alert` boolean attribute | Yes | No (use `role="alertdialog"`) |
| Programmatic helper | `fzui.dialog()` / `.alert()` / `.confirm()` | None (control element directly) |
| Close trigger attributes | `[data-dialog-close]`, `[dialog-close]` | `[data-drawer-close]`, `[drawer-close]`, `[data-dialog-close]` |

## API Reference

**Attributes & Props:** `open`, `placement` (`right|left|top|bottom`, plus boolean shortcuts), `heading`, `label`/`aria-label`, `role="alertdialog"`, `non-modal`/`modal="false"`, `persistent`/`static`, `no-close`/`non-closable`/`closable="false"`, `no-backdrop-close`, `no-escape`, `returnValue`.

**Sizes:** `small` (`320px`), `normal` (`420px` default), `large` (`560px`), `mega` (`720px`), `full`/`fullscreen` (`100vw × 100dvh`). **Layers:** `0..3` (default `3`). **Classifications:** `info|success|warning|error|danger` (3px inner edge bar). **Colors:** all except `white`.

**Methods:** `showModal()`, `show()`, `close(returnValue?, reason = 'api')`, `toggle()`. **Events:** `open`, `cancel` (cancelable), `before-close` (cancelable), `close`.

**CSS custom properties (`--fz-drawer-*`):** `size`, `bg`, `border-color`, `divider-color`, `accent-color`, `accent-bar`, `header-bg`, `header-padding`, `footer-bg`, `footer-padding`, `body-padding`, `title-color`, `title-font-size`, `body-color`, `close-color`, `focus-color`, `icon-color`, `box-shadow`, `backdrop`, `backdrop-filter`, `font-size`, `line-height`.

**Exports & Pure CSS:** `DrawerComponent` (from `js/fzui.js`); pure-CSS `dialog.fz-drawer` supports `right`/`left` placement modifiers.

## Related Components

- [Dialogs](dialogs.md) (`fz-dialog`): Centered modal sibling with Promise helpers.
- [App Frame & Sidebar](app-frame.md) (`fz-app-frame`): Built-in responsive mobile drawer for main navigation.
