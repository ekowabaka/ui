---
title: "Progress"
category: "Loading States"
html_page: "progress.html"
markdown_file: "llms/progress.md"
tags: ["<fz-progress>",".fz-progress","dist/css/progress.css"]
css_bundles: ["dist/css/progress.css"]
related: ["file-upload.md","spinners.md"]
---

# Progress

> Determinate and indeterminate progress bars (`role="progressbar"`) with buffer tracks, striped/animated styles, header or inside value labels, custom `value-text`, and semantic classifications.

## Determinate, Buffer, Striped & Indeterminate

### Common Progress Bar Configurations

```html
<fz-progress label="Uploading assets…" value="64" show-value blue></fz-progress>
<fz-progress label="Streaming buffer" value="42" buffer="76" show-value purple></fz-progress>
<fz-progress label="Deployment" value="80" striped animated success show-value size="large" value-position="inside"></fz-progress>
<fz-progress label="Disk usage" value="92" error show-value value-text="92 GB / 100 GB"></fz-progress>
<fz-progress label="Waiting for worker…" indeterminate warning></fz-progress>
```

### Interactive Control Demo

```html
<div class="fz-stack fz-stack--gap-sm">
  <fz-progress id="docs-prog-live" label="Sync progress" value="35" show-value blue size="large" value-position="inside"></fz-progress>
  <div class="fz-stack fz-stack--row fz-stack--gap-sm">
    <button type="button" size="small" outline id="docs-prog-dec">-15%</button>
    <button type="button" size="small" color="blue" id="docs-prog-inc">+15%</button>
    <button type="button" size="small" outline id="docs-prog-toggle">Toggle Indeterminate</button>
  </div>
</div>
```

## API Reference

| Attribute / Property | Type / Default | Description |
| --- | --- | --- |
| `value` | number \| null | Omitting puts bar in indeterminate mode. |
| `min` / `max` | number (`0` / `100`) | Range bounds for ARIA and bar width. |
| `buffer` | number \| null | Secondary buffered bar width (hidden when indeterminate). |
| `indeterminate` | boolean (attr & prop) | Continuous sliding bar animation. |
| `label` / `aria-label` | string | Visible header label (overridden by default slot) / fallback `"Progress"`. |
| `show-value` | boolean | Shows percentage (or `value-text`). |
| `value-position` | `"header"` (def) \| `"inside"` | Places value text above or inside track. |
| `value-text` | string | Custom formatted readout & `aria-valuetext`. |
| `striped` / `animated` | boolean | Diagonal stripe fill & motion. |
| Sizes / Corners / Layers / Classifications / Colors | `mini` (4px) .. `mega` (24px); `sharp\|subtle\|curved\|circle\|pill`; `0..3`; `info\|success\|warning\|error\|danger\|neutral`; all except `white` | Standard modifier syntax. |

**Slots & Parts:** default slot (header label). Parts: `base`, `header`, `label`, `value`, `track`, `buffer`, `bar`. **CSS vars (`--fz-progress-*`):** `height`, `border-radius`, `box-shadow`, `track-bg`, `bar-bg`, `bar-text`, `buffer-bg`, `label-size`, `label-color`, `value-color`, `inside-font-size`.

**Exports & Pure CSS:** `ProgressComponent` (from `js/fzui.js`); `.fz-progress`, `.fz-progress__header`, `.fz-progress__track`, `.fz-progress__bar`. No custom events.

## Related Components

- [File Upload](file-upload.md) (`fz-file-upload`): Show transfer progress beneath queued files.
- [Spinners](spinners.md) (`fz-spinner`): Use for compact or unknown-duration tasks.
