---
title: "Tooltips"
category: "Overlays & Feedback"
html_page: "tooltips.html"
markdown_file: "llms/tooltips.md"
tags: ["<fz-tooltip>",".fz-tooltip","dist/css/tooltips.css"]
css_bundles: ["dist/css/tooltips.css"]
related: ["popovers.md","badges.md"]
---

# Tooltips

> Accessible hover, focus, or click micro-hints (`role="tooltip"`) with directional placement, optional arrows, light/dark themes, rich `content` slots, and a zero-JS pure-CSS variant.

## Placements, Triggers & Themes

### Directional Placements

```html
<fz-tooltip content="Top tooltip" placement="top"><button type="button" outline>Top</button></fz-tooltip>
<fz-tooltip content="Bottom tooltip" bottom><button type="button" outline>Bottom</button></fz-tooltip>
<fz-tooltip content="Left tooltip" left><button type="button" outline>Left</button></fz-tooltip>
<fz-tooltip content="Right tooltip" right><button type="button" outline>Right</button></fz-tooltip>
```

### Light, Colors, Classifications, Rich Slot & Click Trigger

```html
<fz-tooltip content="Light theme" light><button type="button" size="small">Light</button></fz-tooltip>
<fz-tooltip content="Saved!" success><button type="button" size="small" color="green">Success</button></fz-tooltip>
<fz-tooltip content="Danger zone" danger><button type="button" size="small" color="red">Danger</button></fz-tooltip>
<fz-tooltip content="Click to toggle" trigger="click" purple><button type="button" size="small" color="purple">Click Trigger</button></fz-tooltip>
<fz-tooltip placement="top" curved>
  <button type="button" size="small" outline color="blue">Rich Slot</button>
  <span slot="content"><strong>Shortcut:</strong> Press <code>/</code> to search</span>
</fz-tooltip>
<span class="fz-tooltip fz-tooltip--bottom fz-tooltip--blue" tabindex="0" data-tooltip="Pure CSS tooltip" style="padding: 6px 10px; border: 1px dashed #94a3b8; border-radius: 6px; font-size: 0.85rem;">Pure CSS</span>
```

> **Delay Attribute Behavior:** In `tooltip.js`, omitted `open-delay` / `close-delay` attributes resolve to `0ms` because `Number(null) === 0`. Pass explicit positive numbers (e.g. `open-delay="200"`) if you want delayed open/close behavior. Tooltips do not emit custom events.

## API Reference

| Attribute / Property | Values / Default | Description |
| --- | --- | --- |
| `content` / `text` | string | Plain-text content (overridden by `slot="content"`). |
| `placement` | `top` (def), `bottom`, `left`, `right` | Also boolean shortcuts `[top\|bottom\|left\|right]`. |
| `trigger` | `"hover focus"` (def) | Space-separated: `hover`, `focus`, `click`, `manual`. |
| `open` / `disabled` | boolean (attr & prop) | Reflects visibility / disables showing. |
| `open-delay` / `close-delay` | non-negative ms (eff. `0` if omitted) | Show/hide timer delay. |
| `no-arrow` | boolean | Hides directional triangle arrow. |
| Modifiers | `light`/`variant="light"`; sizes `mini..mega`; corners `sharp\|subtle\|curved`; layers `0..3` (def `2`); classifications; all 26 colors | Auto-contrasts text color via luminance. |

**Methods:** `show()`, `hide()`, `toggle()`. **Slots:** default (trigger), `content` (rich bubble content). **Parts:** `base`, `trigger`, `bubble`. **Keyboard:** `Escape` closes; trigger carries `aria-describedby` pointing to `role="tooltip"`.

**CSS custom properties (`--fz-tooltip-*`):** `z-index` (`1100`), `bg`, `color`, `border-color`, `border-radius`, `box-shadow`, `font-size`, `font-weight`, `padding`, `max-width`.

**Exports & Pure CSS:** `TooltipComponent` (from `js/fzui.js`); `.fz-tooltip[data-tooltip]` (supports top and `.fz-tooltip--bottom`).

## Related Components

- [Popovers](popovers.md) (`fz-popover`): Use when the overlay needs interactive buttons, inputs, or a header/footer.
- [Badges](badges.md) (`fz-badge`): Wrap status dots in tooltips to explain meaning on hover.
