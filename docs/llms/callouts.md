---
title: "Callouts & Notifications"
category: "Overlays & Feedback"
html_page: "callouts.html"
markdown_file: "llms/callouts.md"
tags: ["<fz-callout>","<fz-notification>","fzui.notify()",".fz-callout","dist/css/callouts.css"]
css_bundles: ["dist/css/callouts.css"]
related: ["dialogs.md","badges.md"]
---

# Callouts & Notifications

> Semantic alert banners (`<fz-callout>` and its subclass `<fz-notification>`) plus the programmatic toast manager `fzui.notify()`.

## Classifications, Filled & Closable

### Semantic Classifications

```html
<fz-callout notification>
  <span slot="title">Notification</span>
  <div>A new software update is available for download.</div>
</fz-callout>
<fz-callout error>
  <span slot="title">Error</span>
  <div>Failed to authenticate credentials. Please check your password.</div>
</fz-callout>
<fz-callout warning>
  <span slot="title">Warning</span>
  <div>Your storage quota has reached 90% capacity.</div>
</fz-callout>
<fz-callout success>
  <span slot="title">Success</span>
  <div>Your configuration profile has been saved successfully.</div>
</fz-callout>
<fz-callout neutral>
  <span slot="title">Neutral Note</span>
  <div>Scheduled maintenance will occur this Sunday at 02:00 UTC.</div>
</fz-callout>
```

### Filled, Closable, Action Slot & Corner/Layer Styles

```html
<fz-callout success filled curved layer="2" closable>
  <span slot="title">Filled Dismissible Callout</span>
  <div>Payment processed successfully (#849204).</div>
  <button slot="action" type="button" size="mini" outline color="white">Receipt</button>
</fz-callout>
<fz-notification>
  <span slot="title">Inline &lt;fz-notification&gt;</span>
  <div>Subclasses <code>CalloutComponent</code> and defaults to <code>classification="notification"</code>.</div>
</fz-notification>
<fz-callout warning sharp layer="0" no-icon>
  <span slot="title">Sharp · Layer 0 · No Icon</span>
  <div>Compact inline banner without default icon.</div>
</fz-callout>
```

## Programmatic Toast Notifications (fzui.notify)

`fzui.notify()` creates an `<fz-callout>` element inside a fixed `.fz-notification-container--<position>` stack (`z-index: 9999`) and auto-dismisses after `duration` ms.

### Interactive Toast Launcher

```html
<button type="button" color="blue" id="n-info">Notification</button>
<button type="button" color="red" id="n-err">Error</button>
<button type="button" color="yellow" id="n-warn">Warning</button>
<button type="button" color="green" id="n-ok">Success</button>
<button type="button" outline color="blue" id="n-top">Top Center</button>
<button type="button" outline color="purple" id="n-br">Bottom Right</button>
```

```js
fzui.notify({
  classification: 'notification',
  title: 'New Notification',
  message: 'You have 3 unread messages.',
  layer: 2,
  corner: 'curved',
  duration: 4500,
});

// Shorthands: .notification(), .info(), .error(), .warning(), .success()
fzui.notify.error('Could not reach auth service.', { title: 'Network Error' });
fzui.notify.warning('Session expires in 5 minutes.', { title: 'Warning' });
fzui.notify.success('Settings synchronized.', { title: 'Saved' });
fzui.notify.info('Centered notice.', { position: 'top-center', layer: 3 });
```

## API Reference

**<fz-callout> & <fz-notification>**

| Option / Method | Values / Default | Notes |
| --- | --- | --- |
| `classification` / `type` | `notification` (def), `info`, `error`, `danger`, `warning`, `success`, `neutral` | Also boolean attributes. `<fz-notification>` subclasses `CalloutComponent` and defaults to `classification="notification"`. |
| `closable` / `dismissible` | boolean (`false`) | Shows close button (`×`). |
| `filled` / `no-icon` | CSS booleans | Solid accent fill or hide default SVG icon. |
| Corners / Layers / Colors | `sharp\|subtle\|curved\|circle`; `layer="0..3"`; all 26 colors | Standard modifier syntax. |
| `getClassification()` | method → string | Returns resolved active classification. |
| `dismiss()` / `close()` | method → void | Dispatches cancelable `dismiss`, fades 200ms, removes element, dispatches `dismissed`. |

**fzui.notify(optionsOrMessage, maybeOptions) — Shorthands: .notification, .info, .error, .warning, .success**

| notify() Option | Default | Description |
| --- | --- | --- |
| `message` | `""` | String (`innerHTML`) or DOM `Node`. |
| `title` | `""` | String inserted via `textContent` into `slot="title"`. |
| `classification` | `"notification"` | Any callout classification. |
| `layer` / `corner` | `"2"` / `"subtle"` | Visual elevation and corner radius. |
| `duration` | `4500` | Auto-dismiss ms (`<= 0` stays open). |
| `closable` | `true` | Shows dismiss button. |
| `icon` | `null` | Custom SVG string or DOM `Node`. |
| `position` | `"top-right"` | `top-right\|top-left\|top-center\|bottom-right\|bottom-left\|bottom-center`. |
| `container` | `null` | Optional mount element; otherwise reuses/creates `.fz-notification-container--*`. |

**Slots:** `icon`, `title`, default (body), `action`. **Events:** `dismiss` (cancelable) and `dismissed` (`bubbles: true, composed: true`).

**CSS custom properties (`--callout-*` prefix, NOT `--fz-`):** `padding`, `border-width`, `border-style`, `border-color`, `accent-color`, `bg-color`, `title-color`, `title-font-size`, `title-font-weight`, `title-margin-bottom`, `body-color`, `body-font-size`, `icon-color`, `box-shadow`, `border-radius`, `font-size`, `line-height`, `z-index` (`1000`).

**Exports & Pure CSS:** `CalloutComponent`, `NotificationComponent`, `notify` (from `js/fzui.js`); `.fz-callout` + BEM parts and `.fz-notification-container`.

## Related Components

- [Dialogs](dialogs.md) (`fz-dialog`): Use dialogs when feedback requires blocking user action.
- [Badges](badges.md) (`fz-badge`): Compact inline alternative to full-width callout banners.
