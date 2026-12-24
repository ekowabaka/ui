---
title: "Dialogs"
category: "Overlays & Feedback"
html_page: "dialogs.html"
markdown_file: "llms/dialogs.md"
tags: ["<fz-dialog>","fzui.dialog()","dialog.alert / .confirm",".fz-dialog","dist/css/dialogs.css"]
css_bundles: ["dist/css/dialogs.css"]
related: ["drawers.md","callouts.md"]
---

# Dialogs

> Accessible modal and non-modal dialogs built on the native `<dialog>` element, featuring top-layer focus trapping, scroll lock, `<form method="dialog">`, declarative close triggers, and Promise-based `fzui.dialog()` helpers.

## Declarative & Programmatic Dialogs

### Launch Live Dialog Demos

```html
<fz-dialog id="my-dialog" size="normal" curved heading="Edit Profile" blue>
  <form method="dialog" id="profile-form">
    <div class="form-element">
      <label for="pf-name">Display Name</label>
      <input id="pf-name" type="text" value="Ama Mensah" />
    </div>
  </form>
  <div slot="footer">
    <button type="button" outline data-dialog-close="cancel">Cancel</button>
    <button type="submit" form="profile-form" color="blue" value="save">Save</button>
  </div>
</fz-dialog>
```

```js
// Declarative
document.getElementById('my-dialog').showModal();

// Programmatic alert
await fzui.dialog.alert('Deployment finished cleanly.', {
  title: 'Success',
  classification: 'success',
});

// Programmatic confirm (returns Promise<boolean>)
const ok = await fzui.dialog.confirm('Delete this project permanently?', {
  title: 'Confirm Delete',
  classification: 'danger',
  confirmText: 'Delete',
});

// Custom actions (returns Promise<string> returnValue)
const choice = await fzui.dialog({
  title: 'Unsaved Changes',
  message: 'Save changes before closing?',
  classification: 'warning',
  actions: [
    { label: 'Discard', value: 'discard', color: 'red' },
    { label: 'Cancel', value: 'cancel' },
    { label: 'Save', value: 'save', color: 'blue', autofocus: true },
  ],
});
```

## API Reference

| Attribute / Property | Values / Default | Notes |
| --- | --- | --- |
| `open` | boolean (attr & prop) | Reflects inner `<dialog>.open`. |
| `heading` | string | Fallback title when `slot="title"` is empty. |
| `label` / `aria-label` | string (`"Dialog"`) | Accessible label when no title exists. |
| `role` / `alert` | `"alertdialog"` / boolean | Sets `role="alertdialog"` on inner `<dialog>`. |
| `non-modal` / `modal="false"` | boolean (`nonModal` prop) | Uses `.show()` instead of `.showModal()`. |
| `persistent` / `static` | boolean (`persistent` prop) | Blocks Escape & backdrop close with shake animation. |
| `no-close` / `non-closable` / `closable="false"` | boolean (`closable` prop) | Hides header close button (default `closable = true`). |
| `no-backdrop-close` / `no-escape` | boolean | Individually block backdrop or Escape dismissal. |
| Sizes / Placement | `small` (360px), `normal` (520px), `large` (720px), `mega` (960px), `full`/`fullscreen`; `top` | `[top]` pins near top via `--fz-dialog-top-offset: 5vh`. |
| Corners / Layers / Classifications / Colors | `sharp\|subtle\|curved`; `0..3` (def `3`); `info\|error\|danger\|warning\|success`; colors except `white` | Adds 3px top accent bar for classification/color. |

**Methods & Props:** `showModal()`, `show()`, `close(returnValue?, reason = 'api')`, `toggle()`; getter/setter `returnValue`.

**Declarative Triggers:** `[data-dialog-close="value"]` or `[dialog-close]` inside the dialog (`reason: 'trigger'`), and `<form method="dialog">` (`reason: 'form'`).

**Slots & Parts:** Slots: `icon`, `title`, default (body), `footer`. Parts: `dialog`, `surface`, `header`, `icon`, `title`, `close`, `body`, `footer`.

**Events (`bubbles: true, composed: true`):** `open`, `cancel` (cancelable, `{ reason }`), `before-close` (cancelable, `{ returnValue, reason }`), `close` (`{ returnValue, reason }` where reason is `api|close-button|trigger|form|escape|backdrop`).

**CSS custom properties (`--fz-dialog-*`):** `width`, `top-offset`, `bg`, `border-width`, `border-color`, `divider-color`, `accent-color`, `accent-bar`, `header-bg`, `header-padding`, `footer-bg`, `footer-padding`, `body-padding`, `title-color`, `title-font-size`, `title-font-weight`, `body-color`, `close-color`, `focus-color`, `icon-color`, `border-radius`, `box-shadow`, `backdrop`, `backdrop-filter`, `font-size`, `line-height`.

**Exports & Pure CSS:** `DialogComponent`, `dialog` (from `js/fzui.js`); `dialog.fz-dialog` + BEM header/title/close/body/footer.

## Related Components

- [Drawers](drawers.md) (`fz-drawer`): Edge-anchored slide-over sibling sharing native architecture.
- [Callouts & Notify](callouts.md) (`fz-callout`): Non-blocking toast alternative for status confirmations.
