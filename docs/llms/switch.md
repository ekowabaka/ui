---
title: "Switch"
category: "Actions & Forms"
html_page: "switch.html"
markdown_file: "llms/switch.md"
tags: ["<fz-switch>","formAssociated",".fz-switch","dist/css/switches.css"]
css_bundles: ["dist/css/switches.css"]
related: ["forms.md","spinners.md"]
---

# Switch

> A form-associated, accessible toggle switch (`role="switch"`) supporting loading spinners, readonly/disabled states, inline track labels, sizes, corners, layers, and colors.

## States, Labels & Visual Variants

### Basic, Inline Track Labels & Label Position

```html
<fz-switch checked>Enable email notifications</fz-switch>
<fz-switch on-label="ON" off-label="OFF" checked green>Auto-deploy on push</fz-switch>
<fz-switch label-left purple checked>Label positioned on the left</fz-switch>
```

### States: Disabled, Readonly & Loading

```html
<fz-switch disabled>Disabled off</fz-switch>
<fz-switch disabled checked>Disabled on</fz-switch>
<fz-switch readonly checked>Readonly on</fz-switch>
<fz-switch loading checked blue>Syncing…</fz-switch>
```

### Sizes, Corners & Colors

```html
<fz-switch size="mini" checked></fz-switch>
<fz-switch size="small" checked color="green"></fz-switch>
<fz-switch size="normal" checked color="blue"></fz-switch>
<fz-switch size="large" checked corner="subtle" color="purple"></fz-switch>
<fz-switch size="mega" checked corner="sharp" color="red"></fz-switch>
```

### Form Integration Example

```html
<form id="docs-switch-form" class="fz-stack fz-stack--gap-sm" style="max-width: 420px;">
  <fz-switch name="marketing" value="yes" checked>Subscribe to release notes</fz-switch>
  <fz-switch name="terms" value="accepted" required>Accept terms of service (required)</fz-switch>
  <div class="fz-stack fz-stack--row fz-stack--gap-sm">
    <button type="submit" size="small" color="blue">Submit</button>
    <button type="reset" size="small" outline>Reset</button>
  </div>
</form>
```

```js
const form = document.getElementById('docs-switch-form');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  console.log(Object.fromEntries(new FormData(form)));
});
```

## API Reference

| Attribute / Property | Type / Values | Default | Notes |
| --- | --- | --- | --- |
| `checked` | boolean (attr & prop) | `false` | Form value is `this.value` when checked & enabled, else `null`. |
| `disabled` | boolean (attr & prop) | `false` | Synced with `formDisabledCallback()`. |
| `readonly` | boolean (attr & prop) | `false` | Sets `aria-readonly="true"`; blocks clicks. |
| `required` | boolean (attr & prop) | `false` | Sets `valueMissing` validity when unchecked. |
| `loading` | boolean (attr & prop) | `false` | Renders thumb spinner, `aria-busy="true"`, blocks clicks. |
| `name` / `value` | string (attr & prop) | `""` / `"on"` | Submitted in `FormData` when checked. |
| `on-label` / `off-label` | string | `""` | Inline track text; widens track to `58px`. |
| `label` / `aria-label` | string | — | Fallback accessible label when default slot is empty. |
| `label-left` / `label-position="left"` | CSS modifier | right | Places label before the track. |
| Sizes / Corners / Layers / Colors | `mini..mega`; `sharp\|subtle\|curved\|circle\|pill`; `0..3`; all except `white` | `normal` / `pill` | Standard modifier syntax. |

**Methods:** `toggle()` (flips `checked`; returns boolean; does not check `loading` or emit events), `focus(options)`, `checkValidity()`, `reportValidity()`. Property getter: `form`.

**Events:** native `input` and `change` (`bubbles: true, composed: true`) fired on user click/key activation (`Space` / `Enter`).

**Slots & Parts:** default slot (label); shadow parts `base`, `control`, `thumb`, `label`.

**CSS custom properties (`--fz-switch-*`):** `width`, `height`, `inset`, `gap`, `font-size`, `radius`, `thumb-radius`, `box-shadow`, `off-bg`, `off-border`, `off-text`, `on-bg`, `on-text`, `focus-color`, `thumb-bg`, `thumb-shadow`, `label-color`.

**Exports & Pure CSS:** `SwitchComponent` (from `js/fzui.js`); `<label class="fz-switch"><input type="checkbox" role="switch"><span class="fz-switch__track"></span><span class="fz-switch__label">…</span></label>`.

## Related Components

- [Forms](forms.md) (`.form-grid`): Integrates seamlessly with FormData, reset, and fieldset disabled.
- [Spinners](spinners.md) (`fz-spinner`): Used conceptually during async loading states.
