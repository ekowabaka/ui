---
title: "Badges"
category: "Content & Data Display"
html_page: "badges.html"
markdown_file: "llms/badges.md"
tags: ["<fz-badge>",".fz-badge",".fz-badge-anchor","dist/css/badges.css"]
css_bundles: ["dist/css/badges.css"]
related: ["buttons.md","avatars.md","tables.md"]
---

# Badges

> Compact status labels, numeric counters with `max` capping, pulsing status dots, dismissible chips, and anchored overlays for buttons and avatars.

## Classifications, Fill Variants & Status Dots

### Solid, Soft & Outline Classifications

```html
<div class="fz-stack fz-stack--row fz-stack--gap-sm fz-stack--wrap">
  <fz-badge notification>Notification</fz-badge>
  <fz-badge info>Info</fz-badge>
  <fz-badge success>Success</fz-badge>
  <fz-badge warning>Warning</fz-badge>
  <fz-badge error>Error</fz-badge>
  <fz-badge neutral>Neutral</fz-badge>
</div>
<div class="fz-stack fz-stack--row fz-stack--gap-sm fz-stack--wrap">
  <fz-badge soft info>Soft Info</fz-badge>
  <fz-badge soft success>Soft Success</fz-badge>
  <fz-badge soft warning>Soft Warning</fz-badge>
  <fz-badge soft error>Soft Error</fz-badge>
  <fz-badge outline blue>Outline Blue</fz-badge>
  <fz-badge outline purple>Outline Purple</fz-badge>
</div>
```

### Counters, Status Dots, Pulse, Closable Chips & Overlays

```html
<fz-badge value="42" blue></fz-badge>
<fz-badge value="128" max="99" error></fz-badge>
<fz-badge dot success pulse>Online</fz-badge>
<fz-badge dot warning pulse label="Warning status"></fz-badge>
<fz-badge closable soft purple id="docs-chip-demo">Design System</fz-badge>
<span class="fz-badge-anchor">
  <button type="button" outline color="blue" size="small">Notifications</button>
  <fz-badge overlay error value="5"></fz-badge>
</span>
<span class="fz-badge-anchor">
  <fz-avatar size="small">
    <img slot="image" src="assets/img/avatar.jpg" alt="User" />
  </fz-avatar>
  <fz-badge overlay position="bottom-right" dot success pulse label="Online"></fz-badge>
</span>
```

### Sizes & Corners

```html
<fz-badge size="mini" blue>Mini</fz-badge>
<fz-badge size="small" blue>Small</fz-badge>
<fz-badge size="normal" blue>Normal</fz-badge>
<fz-badge size="large" blue>Large</fz-badge>
<fz-badge size="mega" blue corner="sharp">Mega Sharp</fz-badge>
<fz-badge green corner="subtle">Subtle</fz-badge>
<fz-badge purple corner="curved">Curved</fz-badge>
```

## API Reference

| Attribute / Property | Type / Values | Description |
| --- | --- | --- |
| `value` / `count` | string/number (`value` prop) | Displays formatted value; hides default slot when non-empty. |
| `max` | number (attr & prop) | Caps numeric value as `<max>+` when exceeded. |
| `dot` | boolean (attr & prop) | Shows dot; renders standalone dot if no label/value/icon. |
| `pulse` | boolean / class | Animated ring pulse on dots. |
| `hide-zero` / `show-zero="false"` | boolean / string | Sets `data-hidden` to hide host when value is `<= 0`. |
| `closable` / `removable` / `dismissible` | boolean (`closable` prop) | Shows remove (`×`) button. |
| `label` / `aria-label` | string | Accessible label; adds `role="status"` on dot-only badges. |
| `soft` / `tinted`, `outline` / `outlined` | CSS variant | Also via `variant="soft\|outline"`. |
| `interactive` / `clickable` | CSS modifier | Enables hover/focus pointer styles. |
| `overlay` + `position` | `top-right` (def), `top-left`, `bottom-right`, `bottom-left` | Position relative to `.fz-badge-anchor`. |
| Sizes / Corners / Layers / Colors | `mini..mega`; `sharp\|subtle\|curved\|circle\|pill`; `0..3`; all 26 colors | Standard modifier syntax. |

**Methods:** `dismiss()` / `close()` (dispatches cancelable `dismiss`, animates 150ms, removes element, dispatches `dismissed`).

**Slots & Parts:** default (label), `icon`. Shadow parts: `badge`, `dot`, `icon`, `label`, `value`, `close`.

**CSS custom properties (`--fz-badge-*`):** `accent`, `bg`, `color`, `border-width`, `border-color`, `border-radius`, `box-shadow`, `font-size`, `font-weight`, `padding`, `line-height`, `min-width`, `dot-size`, `dot-color`, `dot-bg`, `dot-border`, `standalone-dot-size`, `pulse-color`, `soft-bg`, `soft-border`, `soft-color`.

**Exports & Pure CSS:** `BadgeComponent` (from `js/fzui.js`); `.fz-badge`, `.fz-badge__dot`, `.fz-badge__close`, `.fz-badge-anchor`.

## Related Components

- [Buttons](buttons.md) (`.button`): Wrap inside .fz-badge-anchor for unread counters.
- [Avatars](avatars.md) (`fz-avatar`): Overlay presence indicator dots onto avatars.
- [Tables](tables.md) (`.fz-table`): Ideal for status columns inside data tables.
