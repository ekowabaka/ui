---
title: "Buttons"
category: "Actions & Forms"
html_page: "buttons.html"
markdown_file: "llms/buttons.md"
tags: ["button",".button",".button-group","dist/css/buttons.css"]
css_bundles: ["dist/css/buttons.css"]
related: ["dropdown-menu.md","badges.md","spinners.md"]
---

# Buttons

> Pure-CSS styled buttons and button groups supporting all 26 palette colors, outline mode, 5 sizes, 2 elevation layers, and automatic submit button integration.

## Colors & Outlines

### Solid Colors

```html
<button type="button">Default</button>
<button type="button" color="red">Red</button>
<button type="button" color="yellow">Yellow</button>
<button type="button" color="blue">Blue</button>
<button type="button" green>Green</button>
<button type="button" brown>Brown</button>
<button type="button" purple>Purple</button>
```

### Outline Variants

```html
<button type="button" outline>Default</button>
<button type="button" outline color="red">Red</button>
<button type="button" outline color="yellow">Yellow</button>
<button type="button" outline color="blue">Blue</button>
<button type="button" outline green>Green</button>
<button type="button" outline brown>Brown</button>
<button type="button" outline purple>Purple</button>
```

## Sizes, Layers & Button Groups

### Sizes & Layers (0 = Flat, 1 = Default)

```html
<div class="fz-stack fz-stack--row fz-stack--gap-sm fz-stack--wrap">
  <button type="button" color="blue" size="mini">Mini</button>
  <button type="button" color="blue" size="small">Small</button>
  <button type="button" color="blue">Default</button>
  <button type="button" color="blue" size="large">Large</button>
  <button type="button" color="blue" size="mega">Mega</button>
</div>
<div class="fz-stack fz-stack--row fz-stack--gap-sm fz-stack--wrap">
  <button type="button" color="green" layer="0">Layer 0 (Flat)</button>
  <button type="button" color="green" layer="1">Layer 1 (Default)</button>
  <button type="button" color="blue" outline size="small">Outline Small</button>
  <button type="button" color="blue" outline size="large">Outline Large</button>
</div>
```

### Button Groups (.button-group)

```html
<div class="button-group">
  <button type="button" outline color="blue">Left</button>
  <button type="button" outline color="blue">Center</button>
  <button type="button" outline color="blue">Right</button>
</div>
<div class="button-group button-group--small">
  <button type="button" color="blue">Day</button>
  <button type="button" color="blue">Week</button>
  <button type="button" color="blue">Month</button>
</div>
```

## Composing Buttons with Other Components

### Loading Spinner & Notification Badge on Buttons

```html
<button type="button" color="blue" style="display:inline-flex;align-items:center;gap:0.5rem;">
  <fz-spinner size="mini" current></fz-spinner>
  Saving…
</button>
<span class="fz-badge-anchor">
  <button type="button" outline color="blue">Inbox</button>
  <fz-badge overlay error value="12" max="9"></fz-badge>
</span>
```

## API Reference

| Category | Selectors / Attributes | Notes |
| --- | --- | --- |
| Targets | `button`, `.button`, `.form-submit-area input[type="submit"]` | Submit inputs inside `.form-submit-area` default to `blue`. |
| Colors | All 26 palette colors | `.button-<c>`, `.button--<c>`, `.<c>`, `[<c>]`, `[color="<c>"]` |
| Outline | `.button--outline`, `.outline`, `[outline]` | Uses `--fz-btn-border-offset: 1px` to preserve exact button height. |
| Layers | `layer="0"`, `[layer-0]`, `.button--layer-0` | 2 levels: `0` (flat, no press offset) and `1` (default elevation). |
| Sizes | `mini`, `small`, `normal`, `large`, `mega` | Via `[size]`, boolean attr, `.<s>`, `.button-<s>`, `.button--<s>`. |
| Groups | `.button-group`, `.button-group--{mini\|small\|large\|mega}` | Removes inner radii/borders; rounds first and last children (including `.dropdown` triggers). |

**CSS custom properties (`--fz-btn-*`):** `bg`, `shadow`, `hover-bg`, `hover-shadow`, `active-bg`, `active-shadow`, `outline-hover-bg`, `outline-active-bg`, `outline-active-shadow`, `font-size`, `v-pad`, `h-pad`, `border-offset`.

## Related Components

- [Dropdown & Menu](dropdown-menu.md) (`fz-dropdown`): Place a button in slot="button" as the dropdown trigger.
- [Badges](badges.md) (`fz-badge`): Overlay unread counts onto buttons via .fz-badge-anchor.
- [Spinners](spinners.md) (`fz-spinner`): Use current color to inherit button text color during async work.
