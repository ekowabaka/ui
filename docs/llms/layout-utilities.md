---
title: "Layout Utilities"
category: "Overview"
html_page: "layout-utilities.html"
markdown_file: "llms/layout-utilities.md"
tags: [".fz-divider",".fz-stack",".fz-grid","dist/css/layout.css"]
css_bundles: ["dist/css/layout.css"]
related: ["cards.md","badges.md","foundations.md"]
---

# Layout Utilities

> Lightweight pure-CSS primitives for horizontal/vertical dividers, flex stacks/toolbars with spacers, and responsive auto-fit or explicit grids.

## Dividers (.fz-divider)

### Horizontal, Labeled, Styled & Vertical Dividers

```html
<div style="width: 100%; max-width: 720px;">
  <hr class="fz-divider" />
  <div class="fz-divider">OR</div>
  <div class="fz-divider fz-divider--start fz-divider--dashed">Section Start</div>
  <div class="fz-divider fz-divider--end fz-divider--dotted fz-divider--blue">Section End</div>
  <hr class="fz-divider fz-divider--thick fz-divider--purple" />
  <div class="fz-stack fz-stack--row fz-stack--gap-sm" style="height: 36px;">
    <span>Item A</span>
    <hr class="fz-divider fz-divider--vertical" />
    <span>Item B</span>
    <div class="fz-divider fz-divider--vertical fz-divider--dashed"></div>
    <span>Item C</span>
  </div>
</div>
```

| Option | Classes / Attributes | Effect |
| --- | --- | --- |
| Line style | `.fz-divider--dashed` / `[dashed]`, `.fz-divider--dotted` / `[dotted]` | Changes `--fz-divider-style` |
| Thickness | `.fz-divider--thick` / `[thick]` | Sets `--fz-divider-thickness: 2px` |
| Vertical | `.fz-divider--vertical` / `[vertical]` | Switches to vertical separator inside flex rows |
| Label align | `.fz-divider--start` / `[align="start"]`, `.fz-divider--end` / `[align="end"]` | Pins non-`<hr>` label toward start or end |
| Spacing | `flush` (`0`), `compact`/`small` (`0.5rem`), `spacious`/`large` (`1.75rem`) | Controls vertical/horizontal margin |
| Colors | All 26 colors via `.fz-divider--<color>`, `.<color>`, `[<color>]`, `[color="…"]` | Tints line and label (except label on `white`) |

## Stacks & Toolbars (.fz-stack)

### Vertical Divided Stack & Horizontal Toolbar with Spacer

```html
<div class="fz-grid fz-grid--cols-2 fz-grid--gap-lg">
  <div style="border: 1px solid #e5e7eb; border-radius: 6px; padding: 1rem; background: #fff;">
    <h4 style="margin: 0 0 0.75rem;">Vertical Divided Stack</h4>
    <div class="fz-stack fz-stack--gap-sm fz-stack--divided">
      <div>Profile settings</div>
      <div>Notification preferences</div>
      <div>API tokens &amp; webhooks</div>
    </div>
  </div>
  <div style="border: 1px solid #e5e7eb; border-radius: 6px; padding: 1rem; background: #fff;">
    <h4 style="margin: 0 0 0.75rem;">Horizontal Toolbar</h4>
    <div class="fz-stack fz-stack--row fz-stack--gap-sm fz-stack--wrap">
      <strong>Users</strong>
      <fz-badge soft blue value="24"></fz-badge>
      <span class="fz-stack__spacer"></span>
      <button type="button" class="button small">Export</button>
      <button type="button" class="button small blue">Invite</button>
    </div>
  </div>
</div>
```

| Option | Classes / Attributes | Values / Notes |
| --- | --- | --- |
| Direction | `.fz-stack--row` / `[row]` / `[horizontal]` / `[direction="row"]`, `.fz-stack--reverse` | Row defaults `align-items: center` |
| Wrap / Inline | `.fz-stack--wrap` / `[wrap]`, `.fz-stack--inline` / `[inline]` | Enables wrapping or `inline-flex` |
| Gap | `.fz-stack--gap-<k>` / `[gap="<k>"]` | `none`/`0`, `xs` (0.25rem), `sm`/`small` (0.5rem), `md`/`normal` (1rem), `lg`/`large` (1.5rem), `xl`/`mega` (2.25rem) |
| Align / Justify | `.fz-stack--align-*` / `[align="*"]`, `.fz-stack--justify-*` / `[justify="*"]` | Align: `start\|center\|end\|stretch\|baseline`; Justify: `start\|center\|end\|between\|around\|evenly` |
| Divided | `.fz-stack--divided` / `[divided]` | Adds 1px border between sibling items |
| Spacer | `.fz-stack__spacer` | `flex: 1 1 auto` pushes trailing items to the edge |

## Responsive Grids (.fz-grid)

By default, `.fz-grid` uses `repeat(auto-fit, minmax(min(260px, 100%), 1fr))`. Explicit column counts automatically collapse to 2 columns at `<= 768px` and 1 column at `<= 480px` unless `.fz-grid--fixed` / `[fixed]` is set.

### Auto-fit & Explicit 3-Column Grid with Spans

```html
<div class="fz-stack fz-stack--gap-lg">
  <div>
    <h4 style="margin: 0 0 0.5rem;">Auto-fit (<code>.fz-grid--min-sm</code>)</h4>
    <div class="fz-grid fz-grid--min-sm fz-grid--gap-md">
      <div style="background: #e2e8f0; padding: 0.9rem; border-radius: 6px;">Auto 1</div>
      <div style="background: #e2e8f0; padding: 0.9rem; border-radius: 6px;">Auto 2</div>
      <div style="background: #e2e8f0; padding: 0.9rem; border-radius: 6px;">Auto 3</div>
      <div style="background: #e2e8f0; padding: 0.9rem; border-radius: 6px;">Auto 4</div>
    </div>
  </div>
  <div>
    <h4 style="margin: 0 0 0.5rem;">Explicit 3-Column Grid with Spans</h4>
    <div class="fz-grid fz-grid--cols-3 fz-grid--gap-sm">
      <div class="fz-col-span-full" style="background: #e0f2fe; padding: 0.85rem; border-radius: 6px;"><code>.fz-col-span-full</code></div>
      <div class="fz-col-span-2" style="background: #e2e8f0; padding: 0.85rem; border-radius: 6px;"><code>.fz-col-span-2</code></div>
      <div style="background: #e2e8f0; padding: 0.85rem; border-radius: 6px;">Col 3</div>
    </div>
  </div>
</div>
```

| Option | Classes / Attributes | Values / Notes |
| --- | --- | --- |
| Auto-fit min | `.fz-grid--min-<k>` / `[min="<k>"]` | `sm` (180px), `md` (260px), `lg` (340px), `xl` (440px) |
| Explicit columns | `.fz-grid--cols-<n>` / `.cols-<n>` / `[cols="<n>"]` | `1, 2, 3, 4, 5, 6, 12` |
| Gap | `.fz-grid--gap-<k>` / `[gap="<k>"]` | `none\|0\|xs\|sm\|small\|md\|normal\|lg\|large\|xl\|mega` |
| Align items | `.fz-grid--align-*` / `[align="*"]` | `start\|center\|end\|stretch` |
| Column spans | `.fz-col-span-<n>` / `[col-span="<n>"]` | `2, 3, 4, 5, 6, full` |
| Disable collapse | `.fz-grid--fixed` / `[fixed]` | Keeps column count across mobile breakpoints |

## CSS Custom Properties

| Utility | Variable | Default |
| --- | --- | --- |
| `.fz-divider` | `--fz-divider-color` | `#dbdbdb` |
| `.fz-divider` | `--fz-divider-thickness` | `1px` |
| `.fz-divider` | `--fz-divider-style` | `solid` |
| `.fz-divider` | `--fz-divider-spacing` | `1rem` |
| `.fz-divider` | `--fz-divider-label-color` | `#6d6d6d` |
| `.fz-divider` | `--fz-divider-label-size` | `0.82rem` |
| `.fz-divider` | `--fz-divider-gap` | `0.75rem` |
| `.fz-stack` | `--fz-stack-gap` | `1rem` |
| `.fz-stack` | `--fz-stack-direction` | `column` |
| `.fz-stack` | `--fz-stack-align` | `stretch` |
| `.fz-stack` | `--fz-stack-justify` | `flex-start` |
| `.fz-stack` | `--fz-stack-wrap` | `nowrap` |
| `.fz-stack` | `--fz-stack-divider-color` | `#dbdbdb` |
| `.fz-grid` | `--fz-grid-gap` | `1rem` |
| `.fz-grid` | `--fz-grid-min-width` | `260px` |

## Related Components

- [Cards](cards.md) (`fz-card`): Place cards inside .fz-grid for responsive dashboards.
- [Badges](badges.md) (`fz-badge`): Combine with .fz-stack__spacer for section headers and toolbars.
- [Design Foundations](foundations.md) (`Tokens`): Shared gap scale and 26-color palette used by dividers.
