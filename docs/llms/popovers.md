---
title: "Popovers"
category: "Overlays & Feedback"
html_page: "popovers.html"
markdown_file: "llms/popovers.md"
tags: ["<fz-popover>",".fz-popover","dist/css/popovers.css"]
css_bundles: ["dist/css/popovers.css"]
related: ["tooltips.md","dropdown-menu.md","dialogs.md"]
---

# Popovers

> Rich interactive anchored overlays (`role="dialog"`) with 8 placements, header/title/close button/footer slots, Escape focus restoration, and declarative `[data-popover-close]` triggers.

## Interactive Popovers & Placements

### Rich Content with Title, Closable & Footer

```html
<fz-popover heading="Share Link" closable curved blue placement="bottom-start">
  <button slot="trigger" type="button" color="blue">Share</button>
  <div class="fz-stack fz-stack--gap-sm">
    <input type="text" value="https://example.com/ui" readonly style="width:100%;padding:6px 8px;border:1px solid #dbdbdb;border-radius:4px;" />
    <small style="color:#64748b;">Anyone with the link can view.</small>
  </div>
  <div slot="footer" style="display:flex;justify-content:flex-end;gap:0.5rem;">
    <button type="button" size="mini" outline data-popover-close>Close</button>
    <button type="button" size="mini" color="blue" data-popover-close>Copy Link</button>
  </div>
</fz-popover>

<fz-popover heading="Quick Note" placement="top" size="small" warning>
  <button slot="trigger" type="button" outline color="yellow">Top</button>
  <div>Press <code>Escape</code> to close and return focus to this button.</div>
</fz-popover>

<fz-popover placement="right" size="small" trigger="hover">
  <button slot="trigger" type="button" outline>Hover Right</button>
  <div>Triggered on hover with no header bar.</div>
</fz-popover>
```

## API Reference

| Attribute / Property | Values / Default | Description |
| --- | --- | --- |
| `open` / `disabled` | boolean (attr & prop) | Controls visibility / disables trigger. |
| `placement` | `bottom` (def), `bottom-start`, `bottom-end`, `top`, `top-start`, `top-end`, `left`, `right` | Attr/prop only (no boolean placement shortcuts). |
| `trigger` | `"click"` (def) | Space-separated: `click`, `hover`, `focus`, `manual`. |
| `heading` / `label` / `aria-label` | string | Fallback title & dialog `aria-label`. |
| `closable` / `no-arrow` | boolean | Shows header close button / hides arrow. |
| Sizes / Corners / Layers / Classifications / Colors | `small` (220px), `normal` (300px), `large` (400px), `mega` (520px); `sharp\|subtle\|curved`; `0..3` (def `2`); `info\|success\|warning\|error\|danger`; all except `white` | Adds 3px top accent bar for classification/color. |

**Methods:** `show()`, `hide()`, `close()`, `toggle()`. **Declarative close:** `[data-popover-close]` or `[popover-close]` inside the popover.

**Slots:** `trigger`, `title`, default (body), `footer`. **Parts:** `base`, `trigger`, `panel`, `header`, `title`, `close`, `body`, `footer`.

**Events:** `open` and `close` (`bubbles: true, composed: true`). **Keyboard & A11y:** Syncs `aria-expanded` on trigger; `Escape` closes and restores focus to trigger; outside click closes unless `trigger="manual"`.

**CSS custom properties (`--fz-popover-*`):** `z-index` (`1050`), `width`, `bg`, `border-color`, `divider-color`, `accent-bar`, `header-bg`, `footer-bg`, `title-color`, `body-color`, `close-color`, `focus-color`, `border-radius`, `box-shadow`, `font-size`.

**Exports & Pure CSS:** `PopoverComponent` (from `js/fzui.js`); static `.fz-popover`, `.fz-popover__header`, `.fz-popover__body`, `.fz-popover__footer`.

## Related Components

- [Tooltips](tooltips.md) (`fz-tooltip`): Lighter micro-hint for plain non-interactive labels.
- [Dropdown & Menu](dropdown-menu.md) (`fz-dropdown`): Simpler trigger container tailored for action menus.
- [Dialogs](dialogs.md) (`fz-dialog`): Use dialogs when interaction should block the page.
