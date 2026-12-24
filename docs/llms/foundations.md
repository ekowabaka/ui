---
title: "Design Foundations"
category: "Overview"
html_page: "foundations.html"
markdown_file: "llms/foundations.md"
tags: ["sass/_colors.scss","sass/_sizes.scss","sass/_modifiers.scss","sass/_typography.scss","dist/css/core.css"]
css_bundles: ["dist/css/core.css"]
related: ["layout-utilities.md","buttons.md","cards.md"]
---

# Design Foundations

> Shared visual tokens from sass/_colors.scss, _sizes.scss, _modifiers.scss, and _typography.scss that power consistent modifiers across every fzui component.

## Color Palette (26 Tokens)

Each base color generates a `light-*` (+20% lightness) and `dark-*` (-20% lightness) shade, plus 6 grays, `black`, and `white`. Every key is exposed as `--fz-color-<name>` on `:root` along with `.bg-<name>` and `.fg-<name>` utility classes.

| Token | Value |
| --- | --- |
| `red` | `#fc4e4e (±20% shades)` |
| `blue` | `#21add3 (±20% shades)` |
| `yellow` | `#ffb724 (±20% shades)` |
| `green` | `#3bbf7e (±20% shades)` |
| `purple` | `#c36ad1 (±20% shades)` |
| `brown` | `#d06f06 (±20% shades)` |

| Token | Value |
| --- | --- |
| `black` | `#000000` |
| `gray-0` | `#242424` |
| `gray-1` | `#494949` |
| `gray-2` | `#6d6d6d` |
| `gray-3` | `#929292` |
| `gray-4` | `#b6b6b6` |
| `gray-5` | `#dbdbdb` |
| `white` | `#ffffff` |

> **Where `white` is excluded:** Components with light default surfaces exclude `white` from color loops: **breadcrumbs, tabs, pagination, dialogs, drawers, popovers, switches, comboboxes, file-upload, progress, and skeletons**. All other color-enabled components (cards, callouts, badges, tooltips, spinners, buttons, tables, dropdowns, menus, dividers, sidebars) accept all 26 colors.

## Size Scale

| Token | Font Size | Button Padding | Form Control Height |
| --- | --- | --- | --- |
| `mini` | `12px` | `3px 6px` | — |
| `small` | `14px` | `5px 12px` | — (`30px` in combobox) |
| `normal` (default) | `14px` | `7px 15px` | `34px` |
| `large` | `16px` | `10px 18px` | `42px` |
| `mega` | `18px` | `12px 24px` | `48px` |

## Corners & Elevation Layers

**Corner Radii (sass/_modifiers.scss)**

| Corner Modifier | Radius |
| --- | --- |
| `sharp` | `0px` |
| `subtle` (default on most) | `3px` |
| `curved` | `10px` |
| `circle` / `pill` | `50%` (or `999px` in pill-based controls) |

**Elevation Layers (sass/_modifiers.scss)**

| Layer | Shadow Formula |
| --- | --- |
| `layer="0"` / `layer-0` | `0 0 0 rgba(0,0,0,0.2)` (flat) |
| `layer="1"` / `layer-1` | `1.2px 1.2px 4px rgba(0,0,0,0.2)` |
| `layer="2"` / `layer-2` | `3.6px 3.6px 12px rgba(0,0,0,0.2)` |
| `layer="3"` / `layer-3` | `10.8px 10.8px 36px rgba(0,0,0,0.2)` |

### Live Corner & Layer Comparison

```html
<fz-card sharp layer="0"><span slot="title">sharp · layer 0</span><div>Flat with square corners.</div></fz-card>
<fz-card subtle layer="1"><span slot="title">subtle · layer 1</span><div>Default 3px radius and subtle shadow.</div></fz-card>
<fz-card curved layer="2"><span slot="title">curved · layer 2</span><div>10px radius and raised shadow.</div></fz-card>
<fz-card curved layer="3"><span slot="title">curved · layer 3</span><div>Highest elevation shadow.</div></fz-card>
```

## Typography & Utility Classes

`sass/_typography.scss` defines base CSS variables on `:root` (`--fz-font-sans`, `--fz-font-mono`, `--fz-font-size-base: 1rem`, `--fz-line-height-base: 1.5`, `--fz-color-text: #242424`, `--fz-color-text-muted: #6d6d6d`).

| Category | Classes |
| --- | --- |
| Families | `.font-sans`, `.font-mono` |
| Weights | `.font-light` (300), `.font-normal` (400), `.font-medium` (500), `.font-semibold` (600), `.font-bold` (700), `.font-extrabold` (800) |
| Sizes | `.text-xs` (12px), `.text-sm` (14px), `.text-base` (16px), `.text-lg` (18px), `.text-xl` (20px), `.text-2xl` (24px), `.text-3xl` (30px), `.text-4xl` (36px) |
| Alignment | `.text-left`, `.text-center`, `.text-right`, `.text-justify` |
| Helpers | `.text-muted`, `.text-truncate` |
| Colors | `.bg-<color>`, `.fg-<color>` for all 26 palette colors |

## Flexible Modifier Syntax

Nearly all fzui components accept the same modifier in four interchangeable styles so you can write HTML that matches your codebase:

```html
<!-- 1. Boolean attribute -->
<fz-card blue curved layer-2></fz-card>

<!-- 2. Key-value attribute -->
<fz-card color="blue" corner="curved" layer="2"></fz-card>

<!-- 3. Bare utility class -->
<fz-card class="blue curved layer-2"></fz-card>

<!-- 4. BEM modifier class -->
<fz-card class="fz-card--blue fz-card--curved fz-card--layer-2"></fz-card>
```

## Related Components

- [Layout Utilities](layout-utilities.md) (`.fz-divider / .fz-stack / .fz-grid`): Compose spacing and layout around components using shared gap tokens.
- [Buttons](buttons.md) (`.button`): Uses the full color, outline, size, and layer token set.
- [Cards](cards.md) (`fz-card`): Showcases luminance-aware color theming, corners, and layers.
