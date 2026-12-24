---
title: "File Upload"
category: "Actions & Forms"
html_page: "file-upload.html"
markdown_file: "llms/file-upload.md"
tags: ["<fz-file-upload>","formAssociated",".fz-file-upload","dist/css/file-upload.css"]
css_bundles: ["dist/css/file-upload.css"]
related: ["progress.md","forms.md"]
---

# File Upload

> A form-associated drag-and-drop file uploader with MIME/extension validation, max-size and max-files limits, automatic image thumbnails, compact layout, and event hooks.

## Standard, Multiple & Compact Uploaders

### Image Uploader with Validation & File List

```html
<div style="max-width: 520px;">
  <fz-file-upload
    id="docs-uploader"
    name="assets"
    accept="image/*,.pdf"
    multiple
    max-files="4"
    max-size="5242880"
    hint="PNG, JPG, WebP, or PDF up to 5 MB (max 4 files)"
    blue
    curved
  ></fz-file-upload>
</div>
```

```js
const uploader = document.getElementById('docs-uploader');
uploader.addEventListener('file-add', (e) => console.log('added', e.detail.added));
uploader.addEventListener('file-remove', (e) => console.log('removed', e.detail.file));
uploader.addEventListener('file-error', (e) => console.warn('errors', e.detail.errors));
```

### Compact Layout & Validation State

```html
<div style="max-width: 520px;">
  <fz-file-upload compact label="Attach receipt (compact)" accept=".pdf,.png,.jpg" green></fz-file-upload>
</div>
<div style="max-width: 520px;">
  <fz-file-upload compact class="form-error" label="Required attachment missing"></fz-file-upload>
</div>
```

## API Reference

| Attribute / Property | Type / Default | Description |
| --- | --- | --- |
| `name` | string (attr & prop) | Submitted in `FormData` (multi-entry when `multiple`). |
| `accept` | string (CSV) | Accepts `.ext`, `mime/*`, or exact MIME; enforced on both picker and drag-and-drop. |
| `multiple` | boolean (attr & prop) | Allow selecting multiple files. |
| `disabled` / `required` | boolean (attr & prop) | Synced with form disabled/validity APIs. |
| `max-size` | number (bytes) | Rejects files with `file.size > maxSize`. |
| `max-files` | integer | Enforced when `multiple` is set. |
| `label` | string (`"Click to upload or drag and drop"`) | Dropzone prompt text (overridden by default slot). |
| `hint` | string (`""`) | Secondary helper line beneath label. |
| `compact` | boolean | Horizontal single-row dropzone layout. |
| `files` | `File[]` (JS getter) | Shallow copy of currently queued files. |
| `form` | `HTMLFormElement \| null` (getter) | Associated form owner. |
| Modifiers | Sizes: `small\|large`; Corners: `sharp\|subtle\|curved` (default `6px`); Layers: `0..3`; Colors: all except `white` | Also supports `.form-error`, `.form-warning`, `.form-success`. |

**Methods:** `openPicker()`, `clear()` (revokes object URLs, emits `change`), `removeFile(index)` (emits `file-remove` & `change`). Note: unlike `fz-switch` and `fz-combobox`, `fz-file-upload` does not define wrapper `checkValidity()` / `reportValidity()` methods — use parent `form.checkValidity()`.

**Events:** `file-add` (`{ added, files }`), `file-remove` (`{ file, files }`), `file-error` (`{ errors }`), and native `change`.

**Slots & Parts:** default slot (replaces label fallback), `icon` slot (replaces upload SVG). Shadow parts: `base`, `dropzone`, `icon`, `label`, `hint`, `errors`, `list`.

**CSS custom properties (`--fz-upload-*` prefix, not `--fz-file-upload-*`):** `bg`, `border-color`, `border-radius`, `box-shadow`, `color`, `label-color`, `accent`, `hover-bg`, `focus-ring`, `padding`, `font-size`.

**Keyboard & A11y:** Dropzone has `role="button" tabindex="0"`; `Enter`/`Space` opens picker. Errors render with `role="alert"`. Object URLs for image thumbnails are revoked automatically on remove/clear/disconnect. Export: `FileUploadComponent` (from `js/fzui.js`). Pure CSS: `.fz-file-upload`.

## Related Components

- [Progress](progress.md) (`fz-progress`): Display real-time upload percentage beneath the dropzone.
- [Forms](forms.md) (`.form-grid`): Combine with .form-error/.form-success validation styles.
