---
title: "Cards"
category: "Content & Data Display"
html_page: "cards.html"
markdown_file: "llms/cards.md"
tags: ["<fz-card>",".fz-card","dist/css/cards.css"]
css_bundles: ["dist/css/cards.css"]
related: ["layout-utilities.md","skeletons.md","callouts.md"]
---

# Cards

> Flexible content containers supporting auto-contrasting palette colors, 4 elevation layers, 4 corner radii, and padded or flush image layouts on any side.

## Colors, Layers & Corners

When a background color is applied, `sass/_cards.scss` checks `luminance($color) < 0.65` and automatically switches title and body text to crisp light or dark ink.

### Palette Colors

```html
<fz-card>
  <span slot="title">Default Card</span>
  <div>Light background with dark title and muted body text.</div>
</fz-card>
<fz-card color="blue">
  <span slot="title">Blue</span>
  <div>Darker background automatically selects white text.</div>
</fz-card>
<fz-card color="yellow">
  <span slot="title">Yellow</span>
  <div>Bright background retains dark charcoal text.</div>
</fz-card>
<fz-card green>
  <span slot="title">Green (bool attr)</span>
  <div>Applied via boolean <code>[green]</code> attribute.</div>
</fz-card>
<fz-card purple>
  <span slot="title">Purple</span>
  <div>Works with all 26 palette colors including shades and grays.</div>
</fz-card>
<fz-card red>
  <span slot="title">Red</span>
  <div>High-contrast alert or feature card.</div>
</fz-card>
```

### Elevation Layers & Corner Radii

```html
<fz-card layer="0" sharp><span slot="title">Layer 0 · Sharp</span><div>No shadow, 0px radius.</div></fz-card>
<fz-card layer="1" corner="subtle"><span slot="title">Layer 1 · Subtle</span><div>Default 3px radius.</div></fz-card>
<fz-card layer="2" curved><span slot="title">Layer 2 · Curved</span><div>Raised shadow, 10px radius.</div></fz-card>
<fz-card layer="3" curved><span slot="title">Layer 3 · Floating</span><div>Strongest elevation shadow.</div></fz-card>
```

## Image Positioning (Padded & Flush)

### Top, Bottom, Left & Right (Flush)

```html
<fz-card flush>
  <span slot="title">Top (default)</span>
  <img slot="image" src="assets/img/landscape.jpg" alt="Landscape" />
  <div>Edge-to-edge header image.</div>
</fz-card>
<fz-card image-position="bottom" flush>
  <span slot="title">Bottom</span>
  <img slot="image" src="assets/img/landscape.jpg" alt="Landscape" />
  <div>Image placed below the body.</div>
</fz-card>
<fz-card image-position="left" flush>
  <span slot="title">Left</span>
  <img slot="image" src="assets/img/landscape.jpg" alt="Landscape" />
  <div>Horizontal split layout (40% default image width).</div>
</fz-card>
<fz-card image-position="right" flush>
  <span slot="title">Right</span>
  <img slot="image" src="assets/img/landscape.jpg" alt="Landscape" />
  <div>Media anchored on the trailing edge.</div>
</fz-card>
```

### Pure-CSS Equivalent (.fz-card)

```html
<div class="fz-card fz-card--curved fz-card--layer-1" style="max-width: 320px;">
  <div class="fz-card__body">
    <div style="font-weight:700;margin-bottom:0.3em;">Pure CSS Card</div>
    <div>Rendered without JavaScript using <code>.fz-card</code> and <code>.fz-card__body</code>.</div>
  </div>
</div>
```

## API Reference

| Option | Attributes / Classes | Default / Notes |
| --- | --- | --- |
| Image position | `image-position="top\|bottom\|left\|right"`, `[image-top\|bottom\|left\|right]`, `[top\|bottom\|left\|right]` | `top`. Also matched on child `[slot="image"]` via `:has()`. |
| Image fit | `[flush]` / `[image-flush]` vs `[padded]` / `[image-padded]` / `[inset]` | Default is padded. |
| Corners | `sharp` (0px), `subtle` (3px), `curved` (10px), `circle` (50%) | Via `[corner]`, `[radius]`, boolean attr, or `.fz-card--*`. |
| Layers | `layer="0..3"` / `[layer-0..3]` / `.fz-card--layer-*` | Default `1`. |
| Colors | All 26 palette colors (including `white`) | Auto-computes contrasting title & body ink. |

**Slots:** `image` (media), `title` (heading; hidden when empty), default (body).

**CSS custom properties (`--card-*` prefix, NOT `--fz-card-*`):** `padding` (`1.25em`), `image-padding`, `image-side-width` (`40%`), `border`, `border-color`, `box-shadow`, `border-radius`, `background-color`, `title-color`, `title-font-size`, `title-font-weight`, `title-margin-bottom`, `body-color`, `body-font-size`, `body-font-weight`, `flex-direction`, `image-order`, `image-width`, `image-height`, `image-object-fit`, `image-border-radius`.

**Exports:** `CardComponent` is registered by `fzui.initialize()` and exported from `js/components/cards/cards.js` (not re-exported from root `js/fzui.js`). Pure CSS: `.fz-card`, `.fz-card__body`, `.fz-card__image`. No JS props, methods, or events.

## Related Components

- [Layout Utilities](layout-utilities.md) (`.fz-grid`): Arrange cards in auto-fit responsive grids.
- [Skeletons](skeletons.md) (`fz-skeleton`): Wrap or mimic cards during loading.
- [Callouts & Notify](callouts.md) (`fz-callout`): Sibling surface pattern tailored for alerts and notifications.
