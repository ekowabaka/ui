---
title: "Forms"
category: "Actions & Forms"
html_page: "forms.html"
markdown_file: "llms/forms.md"
tags: ["form / .form",".form-grid",".form-element","dist/css/forms.css"]
css_bundles: ["dist/css/forms.css"]
related: ["switch.md","combobox.md","file-upload.md","buttons.md"]
---

# Forms

> Pure-CSS form layouts (standard stacked and 30/70 horizontal `.form-grid`) with size modifiers, fieldsets, inline rows, and validation state classes shared by custom form-associated Web Components.

## Standard Stacked Form & Validation States

### Stacked Layout with Help Text, Validation & Fieldset

```html
<form style="max-width: 560px; background: #fff; padding: 1.25rem; border: 1px solid #e2e8f0; border-radius: 8px;">
  <div class="form-element">
    <label for="f-user">Username</label>
    <input id="f-user" type="text" name="username" placeholder="e.g. amamensah" />
    <span>Helper text sits cleanly beneath the control.</span>
  </div>
  <div class="form-element form-error">
    <label for="f-err">Password (Error)</label>
    <input id="f-err" type="password" value="123" />
    <ul><li>Must be at least 8 characters.</li></ul>
  </div>
  <div class="form-element form-warning">
    <label for="f-warn">API Slug (Warning)</label>
    <input id="f-warn" type="text" value="beta-v1" />
    <ul><li>This slug is scheduled for deprecation.</li></ul>
  </div>
  <div class="form-element form-success">
    <label for="f-ok">Domain (Success)</label>
    <input id="f-ok" type="text" value="app.example.com" />
    <ul><li>DNS verified successfully.</li></ul>
  </div>
  <fieldset>
    <legend>Preferences</legend>
    <div class="form-element">
      <label>Plan</label>
      <div class="check-group">
        <label><input type="radio" name="plan" checked /> Starter</label>
        <label><input type="radio" name="plan" /> Team</label>
      </div>
    </div>
  </fieldset>
  <div class="form-submit-area">
    <input type="submit" value="Save Settings" />
  </div>
</form>
```

## Grid Layout (.form-grid), Inline Rows & Sizes

### 30/70 Horizontal .form-grid with Form-Associated Components

```html
<form class="form-grid" style="max-width: 680px; background: #fff; padding: 1.25rem; border: 1px solid #e2e8f0; border-radius: 8px;">
  <div class="form-element">
    <label for="fg-name">Full Name</label>
    <input id="fg-name" type="text" placeholder="Ama Mensah" />
  </div>
  <div class="form-element">
    <label>Department</label>
    <div class="input-wrapper" style="padding-top:0;padding-bottom:0;">
      <fz-combobox name="dept" placeholder="Choose department…">
        <option value="design">Design</option>
        <option value="eng">Engineering</option>
        <option value="pm">Product</option>
      </fz-combobox>
    </div>
  </div>
  <div class="form-element">
    <label>Notifications</label>
    <div class="input-wrapper">
      <fz-switch name="notify" checked>Email alerts enabled</fz-switch>
    </div>
  </div>
  <div class="form-element elements-inline">
    <label>Bank</label>
    <select><option>Bank 1</option><option>Bank 2</option></select>
    <label>Code</label>
    <input type="text" style="width: 110px;" />
  </div>
  <div class="form-submit-area">
    <input type="submit" value="Create Account" />
  </div>
</form>
```

## Classes & CSS Custom Properties

| Class / Modifier | Purpose |
| --- | --- |
| `form` / `.form` | Default stacked layout (`normal` 34px control height). |
| `.form-grid` | 30% right-aligned labels beside 70% controls. |
| `.form--large` / `.form-grid--large` / `[large]` / `[size="large"]` | Large scale (`42px` control height, `16px` text). |
| `.form--mega` / `.form-grid--mega` / `[mega]` / `[size="mega"]` | Mega scale (`48px` control height, `18px` text). |
| `.form-element` (`--normal\|--large\|--mega`) | Field wrapper holding `<label>`, control, helper `<span>`, and `<ul>` messages. |
| `.form-error`, `.form-warning`, `.form-success` | Semantic field validation tints (shared by `fz-combobox` and `fz-file-upload`). |
| `.elements-inline` | Horizontal multi-control row inside `.form-element`. |
| `.check-group` | Vertical group of radio/checkbox labels. |
| `.input-wrapper` | Slot container for custom controls inside `.form-grid`. |
| `.form-submit-area` | Aligns submit button (right-aligned in `.form-grid`); defaults `input[type="submit"]` to blue. |

**CSS custom properties (`--fz-form-*`):** `control-font-size`, `control-padding`, `control-height`, `label-font-size`, `legend-font-size`, `help-font-size`, `legend-padding`, `fieldset-padding`, `fieldset-padding-top`, `submit-font-size`, `submit-v-pad`, `submit-h-pad`, `textarea-height` (80px), `mark-border`, `mark-shadow`, `mark-bg`, `mark-color`.

## Related Components

- [Switch](switch.md) (`fz-switch`): Form-associated toggle switch with FormData & required support.
- [Combobox](combobox.md) (`fz-combobox`): Form-associated searchable select aligned to form control heights.
- [File Upload](file-upload.md) (`fz-file-upload`): Form-associated drag-and-drop uploader.
- [Buttons](buttons.md) (`.button`): Powers .form-submit-area buttons.
