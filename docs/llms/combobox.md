---
title: "Combobox"
category: "Actions & Forms"
html_page: "combobox.html"
markdown_file: "llms/combobox.md"
tags: ["<fz-combobox>","formAssociated","dist/css/comboboxes.css"]
css_bundles: ["dist/css/comboboxes.css"]
related: ["forms.md","badges.md"]
---

# Combobox

> A form-associated searchable select supporting declarative `<option>`/`<optgroup>` markup, single or multi-select chips, clearable button, keyboard navigation, and dynamic JS `.options` binding.

## Single, Multi-Select & Validation States

### Single Select with Option Groups & Clearable

```html
<div style="max-width: 380px;">
  <fz-combobox name="country" placeholder="Search countries…" clearable blue>
    <optgroup label="West Africa">
      <option value="gh">Ghana</option>
      <option value="ng">Nigeria</option>
      <option value="sn">Senegal</option>
    </optgroup>
    <optgroup label="East Africa">
      <option value="ke">Kenya</option>
      <option value="tz">Tanzania</option>
      <option value="rw" disabled>Rwanda (unavailable)</option>
    </optgroup>
  </fz-combobox>
</div>
```

### Multi-Select Chips & Sizes

```html
<div style="max-width: 460px;">
  <fz-combobox multiple clearable name="tags" placeholder="Add frameworks…" purple value="js,css">
    <option value="js" selected>JavaScript</option>
    <option value="css" selected>SCSS / CSS</option>
    <option value="html">Web Components</option>
    <option value="a11y">Accessibility</option>
    <option value="wp">Webpack</option>
  </fz-combobox>
</div>
<div class="fz-grid fz-grid--cols-2 fz-grid--gap-md" style="max-width: 640px;">
  <fz-combobox size="small" placeholder="Small (30px)" class="form-success" value="ok">
    <option value="ok" selected>Verified</option>
  </fz-combobox>
  <fz-combobox size="large" placeholder="Large (42px)" class="form-error">
    <option value="a">Option A</option>
  </fz-combobox>
</div>
```

## API Reference

| Attribute / Property | Type / Default | Description |
| --- | --- | --- |
| `value` | string (attr & prop) | Single value or comma-separated in `multiple` mode. Setter also accepts `string[]`. |
| `selectedValues` | `string[]` (JS prop only) | Array getter/setter copy of selected values. |
| `options` | Array (JS prop only) | Get/set `Array<string \| { value?, label?, group?, disabled? }>`. |
| `name` | string (`""`) | Submitted in `FormData` (multi-entry in `multiple` mode). |
| `placeholder` | string (`"Select…"`) | Input placeholder text. |
| `multiple` | boolean | Enables removable chips and keeps listbox open on select. |
| `clearable` | boolean | Shows clear button when selection is non-empty. |
| `disabled` / `readonly` / `required` | boolean | Full form-associated state & constraint validation. |
| `open` | boolean (reflected) | Controls listbox visibility. |
| `no-results-text` | string (`"No matching options"`) | Empty filter message. |
| `label` / `aria-label` | string | Forwarded to internal `<input>`. |
| Modifiers | Sizes: `small\|normal\|large\|mega`; Corners: `sharp\|subtle\|curved`; Layers: `0..3`; Colors: all except `white` | Also supports `.form-error`, `.form-warning`, `.form-success`. |

**Methods:** `open()`, `close()`, `toggle()`, `checkValidity()`, `reportValidity()`. Property getter: `form`.

**Events:** CustomEvent `open` and `close` (`bubbles: true, composed: true`); native `input` (typing/filtering) and `change` (selection changed).

**Keyboard:** `ArrowDown`/`ArrowUp` (open or move), `Home`/`End`, `Enter` (select), `Escape`/`Tab` (close), `Backspace` (removes last chip in `multiple` mode when input empty).

**Shadow parts:** `base`, `control`, `values`, `input`, `clear`, `caret`, `listbox`. **Slots:** default slot accepts live-synced `<option>` and `<optgroup>` (via `MutationObserver`).

**CSS custom properties (`--fz-combobox-*`):** `height`, `font-size`, `bg`, `border-color`, `border-radius`, `box-shadow`, `text-color`, `focus-color`, `focus-ring`, `hover-bg`, `hover-color`, `active-color`, `chip-bg`, `chip-color`, `z-index` (`1000`), `max-height` (`240px`).

> **Exports & Pure CSS:** Exported as `ComboboxComponent` from `js/fzui.js`. Note that `sass/_comboboxes.scss` defines token/modifier rules on `:is(fz-combobox, .fz-combobox)` but does not ship standalone pure-CSS dropdown markup.

## Related Components

- [Forms](forms.md) (`.form-grid`): Shares control heights and .form-error/.form-warning/.form-success classes.
- [Badges](badges.md) (`fz-badge`): Complements selected chip UIs with status labels.
