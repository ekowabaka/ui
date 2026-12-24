---
title: "Skeletons"
category: "Loading States"
html_page: "skeletons.html"
markdown_file: "llms/skeletons.md"
tags: ["<fz-skeleton>",".fz-skeleton","dist/css/skeletons.css"]
css_bundles: ["dist/css/skeletons.css"]
related: ["cards.md","avatars.md","spinners.md"]
---

# Skeletons

> Animated loading placeholders (`text`, `rect`, `circle`/`avatar`, `button`) that also work in **wrapper mode** to toggle between placeholder bones and real content.

## Variants, Effects & Wrapper Mode

### Composed Card Placeholder (Avatar + Lines + Button)

```html
<div style="max-width: 360px; background: #fff; border: 1px solid #e2e8f0; border-radius: 8px; padding: 1.1rem;">
  <div class="fz-stack fz-stack--gap-md">
    <div class="fz-stack fz-stack--row fz-stack--gap-sm">
      <fz-skeleton avatar size="small"></fz-skeleton>
      <div style="flex:1;" class="fz-stack fz-stack--gap-xs">
        <fz-skeleton width="60%"></fz-skeleton>
        <fz-skeleton size="mini" width="40%"></fz-skeleton>
      </div>
    </div>
    <fz-skeleton rect height="120px" curved></fz-skeleton>
    <fz-skeleton lines="3" last-line-width="55%"></fz-skeleton>
    <fz-skeleton button width="110px"></fz-skeleton>
  </div>
</div>
```

### Animation Effects & Wrapper Mode Toggle

```html
<div class="fz-grid fz-grid--cols-3 fz-grid--gap-md">
  <div><small>shimmer (default)</small><fz-skeleton lines="2"></fz-skeleton></div>
  <div><small>pulse</small><fz-skeleton lines="2" pulse blue></fz-skeleton></div>
  <div><small>static / none</small><fz-skeleton lines="2" static></fz-skeleton></div>
</div>
<div class="fz-stack fz-stack--gap-sm" style="max-width: 420px;">
  <fz-skeleton id="docs-skel-wrap" loading lines="2" label="Loading profile">
    <fz-card><span slot="title">Ama Mensah</span><div>Loaded content replaces the skeleton when <code>loading</code> is false.</div></fz-card>
  </fz-skeleton>
  <div><button type="button" size="small" color="blue" id="docs-skel-btn">Toggle Loading</button></div>
</div>
```

## API Reference

| Attribute / Property | Values / Default | Description |
| --- | --- | --- |
| `variant` | `text` (def), `rect`/`block`, `circle`/`avatar`, `button` | Also boolean shorthands. |
| `lines` | int `1..50` (def `1`) | Multi-line stack for `text` variant. |
| `width`, `height`, `gap`, `last-line-width`, `aspect-ratio` | CSS lengths / ratios | Mapped directly to inline `--fz-skeleton-*` vars. |
| `effect` | `shimmer` (def), `pulse`, `none`/`static` | Shorthands: `[shimmer]`, `[pulse]`, `[static]`, `[no-animation]`. |
| `loading` | boolean (attr & prop) | Wrapper mode switch when default slot has content (sets `aria-busy="true"`). |
| `label` / `aria-label` | string | Optional `role="status"` announcement while visible. |
| Modifiers | `dark`; sizes `mini..mega`; corners `sharp\|subtle\|curved\|circle\|pill`; colors except `white` | Soft 16% tinted palette variants. |

**Slots & Parts:** default slot (wrapped real content). Parts: `base`, `bones`, `bone`, `content`. **CSS vars (`--fz-skeleton-*`):** `host-width`, `bg`, `sheen`, `border-radius`, `line-height`, `avatar-size`, `button-height`, `gap`, `speed`, `width`, `height`, `last-line-width`, `aspect-ratio`.

**Exports & Pure CSS:** `SkeletonComponent` (from `js/fzui.js`); `.fz-skeleton` + variant/effect/size/corner/color modifiers. No custom events.

## Related Components

- [Cards](cards.md) (`fz-card`): Wrap cards inside during async fetch.
- [Avatars](avatars.md) (`fz-avatar`): Pair circle/avatar skeletons with text lines.
- [Spinners](spinners.md) (`fz-spinner`): Compact inline loading alternative.
