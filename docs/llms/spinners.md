---
title: "Spinners"
category: "Loading States"
html_page: "spinners.html"
markdown_file: "llms/spinners.md"
tags: ["<fz-spinner>",".fz-spinner","dist/css/spinners.css"]
css_bundles: ["dist/css/spinners.css"]
related: ["progress.md","skeletons.md","buttons.md"]
---

# Spinners

> Accessible indeterminate loading indicators with `ring`, `dots`, and `bars` variants, 5 sizes, speed controls, inline or stacked labels, and `currentColor` inheritance for buttons.

## Variants, Sizes, Speeds & Composition

### Ring, Dots & Bars Variants

```html
<fz-spinner blue>Ring</fz-spinner>
<fz-spinner dots green>Dots</fz-spinner>
<fz-spinner bars purple>Bars</fz-spinner>
<fz-spinner size="large" speed="slow" yellow stacked>Slow &amp; Stacked</fz-spinner>
<fz-spinner size="large" speed="fast" red></fz-spinner>
```

### Sizes & Inside Buttons (color="current")

```html
<fz-spinner size="mini" blue></fz-spinner>
<fz-spinner size="small" blue></fz-spinner>
<fz-spinner size="normal" blue></fz-spinner>
<fz-spinner size="large" blue></fz-spinner>
<fz-spinner size="mega" blue></fz-spinner>
<button type="button" color="blue" style="display:inline-flex;align-items:center;gap:0.45rem;">
  <fz-spinner size="mini" current></fz-spinner> Loading…
</button>
<span class="fz-spinner fz-spinner--green" role="status" aria-label="Loading"></span>
```

## API Reference

| Attribute / Property | Values / Default | Description |
| --- | --- | --- |
| `variant` | `ring` (def) \| `dots` \| `bars` | JS prop getter/setter; boolean shorthands `[dots]`, `[bars]`. |
| `speed` | `slow` (1.4s) \| normal (0.75s) \| `fast` (0.45s) | Controls `--fz-spinner-speed`. |
| `size` | `mini` (14px), `small` (18px), `normal` (24px), `large` (36px), `mega` (48px) | Standard modifier syntax. |
| `stacked` / `label-position="bottom"` | CSS boolean | Places default slot label below spinner. |
| `label` / `aria-label` | string (`"Loading"`) | Screen-reader text when default slot is empty. |
| Colors | All 26 palette colors + `current` (`currentColor`) | Inherits button text color with `current`. |

**Slots & Parts:** default slot (visible label). Parts: `base`, `visual`, `label`. **CSS vars (`--fz-spinner-*`):** `size`, `color`, `speed`, `gap`, `label-size`, `label-color`.

**A11y & Exports:** Root has `role="status"`; respects `prefers-reduced-motion: reduce` (slows animation). Export: `SpinnerComponent` (from `js/fzui.js`). Pure CSS: `.fz-spinner`.

## Related Components

- [Progress](progress.md) (`fz-progress`): Use when percentage completion is known.
- [Skeletons](skeletons.md) (`fz-skeleton`): Preserve layout geometry while content fetches.
- [Buttons](buttons.md) (`.button`): Embed with size="mini" current inside submitting buttons.
