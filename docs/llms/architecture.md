---
title: "Architecture & Component Relations"
category: "Overview"
html_page: "architecture.html"
markdown_file: "llms/architecture.md"
tags: ["4-Layer Stack","Composition Maps","Live Mini-App"]
related: ["app-frame.md","layout-utilities.md","reference.md"]
---

# Architecture & Component Relations

> Understand how Fahodzi UI layers design tokens, CSS utilities, Shadow-DOM Web Components, form-associated controls, and programmatic overlay helpers into one coherent system.

## 1. Four-Layer Architecture

Every visual and interactive primitive in `fzui` flows upward from shared Sass tokens through global CSS and Shadow-DOM custom elements:

```text
┌─────────────────────────────────────────────────────────────────────────┐
│ LAYER 4 · PROGRAMMATIC HELPERS (js/fzui.js)                             │
│   fzui.notify() → <fz-callout>                                          │
│   fzui.dialog() / .alert() / .confirm() → <fz-dialog>                   │
│   fzui.initialize() → registers all 28 custom elements                  │
└────────────────────────────────────▲────────────────────────────────────┘
┌────────────────────────────────────┴────────────────────────────────────┐
│ LAYER 3 · SHADOW-DOM WEB COMPONENTS (js/components/* · 28 elements)     │
│   Shell/Nav: fz-app-frame, fz-sidebar, fz-sidebar-item, fz-breadcrumb,  │
│              fz-breadcrumb-item, fz-tabs, fz-tab, fz-tab-panel,         │
│              fz-pagination, fz-dropdown, fz-menu, fz-menu-item,         │
│              fz-menu-separator                                          │
│   Forms/UI:  fz-switch, fz-combobox, fz-file-upload, fz-card,           │
│              fz-avatar, fz-badge, fz-callout, fz-notification,          │
│              fz-dialog, fz-drawer, fz-tooltip, fz-popover,              │
│              fz-spinner, fz-progress, fz-skeleton                       │
└────────────────────────────────────▲────────────────────────────────────┘
┌────────────────────────────────────┴────────────────────────────────────┐
│ LAYER 2 · PURE-CSS PRIMITIVES & HOST MODIFIERS (sass/_*.scss · 24 CSS)  │
│   .fz-divider, .fz-stack, .fz-grid, button/.button, .form-grid,         │
│   .form-element, .fz-table, .fz-badge-anchor, host CSS var theming      │
└────────────────────────────────────▲────────────────────────────────────┘
┌────────────────────────────────────┴────────────────────────────────────┐
│ LAYER 1 · DESIGN TOKENS                                                 │
│   _colors.scss (26 colors) · _sizes.scss (5 scales)                     │
│   _modifiers.scss (4 corners, 4 layers) · _typography.scss              │
└─────────────────────────────────────────────────────────────────────────┘
```

## 2. App Shell & Navigation Composition

Application layouts compose the structural shell (`<fz-app-frame>`) with named slots holding navigation, branding, search, and account controls:

```text
<fz-app-frame>
├── header
│   ├── slot="logo"     → <img src="logo.png" alt="Brand" />
│   ├── slot="search"   → <input type="search" />
│   └── slot="topnav"   → <fz-dropdown right no-arrow>
│                           ├── <fz-avatar slot="button" size="mini">
│                           └── <fz-menu> (<fz-menu-item>, <fz-menu-separator>)
├── aside (slot="sidebar")
│   └── <fz-sidebar color="blue">
│       ├── <fz-sidebar-item selected>
│       └── <fz-sidebar-item expanded>
│           └── nested <fz-sidebar> (auto-slotted into slot="subitems")
├── main (default slot)
│   ├── <fz-breadcrumb> → <fz-breadcrumb-item> (last auto-marked current)
│   ├── <fz-tabs> → <fz-tab slot="tab"> + <fz-tab-panel>
│   └── .fz-table / <fz-card> / <fz-callout> + <fz-pagination>
└── footer (slot="footer")
```

## 3. Form & Validation Architecture

Standard HTML controls and 3 custom **form-associated Web Components** share identical control heights (`34px` / `42px` / `48px`), validation classes (`.form-error`, `.form-warning`, `.form-success`), and native `FormData` submission.

```text
<form> or <form class="form-grid"> [size: normal (34px) | large (42px) | mega (48px)]
├── Native CSS controls: <input>, <select>, <textarea>, checkbox/radio, <fieldset>/<legend>, .form-submit-area
├── Form-associated Web Components (ElementInternals / FormData):
│   ├── <fz-switch name="..." value="on">        (checkValidity, reportValidity, reset, disabled)
│   ├── <fz-combobox name="..." multiple>        (wraps <option>/<optgroup>; checkValidity, reportValidity, reset)
│   └── <fz-file-upload name="..." accept="..."> (File/FormData, max-size, max-files; parent form validation)
└── Shared validation state classes: .form-error · .form-warning · .form-success
```

| Component | `formAssociated` | `FormData` Output | `checkValidity()` / `reportValidity()` | `formResetCallback()` |
| --- | --- | --- | --- | --- |
| `<fz-switch>` | Yes | `value` (default `"on"`) if checked; else `null` | Yes (both methods exposed) | Restores initial `checked` state |
| `<fz-combobox>` | Yes | Single string or multi-entry `FormData` | Yes (both methods exposed) | Restores initial selection & clears query |
| `<fz-file-upload>` | Yes | `File` or multi-entry `FormData` | Via parent `form.checkValidity()` (no wrapper methods) | Calls `clear()` & revokes object URLs |

## 4. Overlay & Feedback Stacking Order

Floating overlays use a deliberate `z-index` ladder so transient hints never hide behind panels, while modal dialogs and slide-over drawers occupy the browser's native **top layer** (`<dialog>`).

```text
TOP LAYER      : <fz-dialog> & <fz-drawer> (native <dialog>::backdrop + focus trap + scroll lock)
z-index: 9999  : .fz-notification-container (toast stack created by fzui.notify())
z-index: 1100  : <fz-tooltip> (--fz-tooltip-z-index · hover/focus/click micro-hints)
z-index: 1050  : <fz-popover> (--fz-popover-z-index · rich anchored dialog panels)
z-index: 1000  : <fz-callout> (--callout-z-index) & <fz-combobox> listbox (--fz-combobox-z-index)
DOCUMENT FLOW  : <fz-dropdown> · <fz-card> · .fz-table · .fz-badge-anchor
```

Use [Callouts](callouts.md) for inline feedback, [Tooltips](tooltips.md) for brief labels, [Popovers](popovers.md) for anchored mini-forms/details, [Drawers](drawers.md) for side panels and editors, and [Dialogs](dialogs.md) for focused confirmations or tasks.

## 5. Live Composed Mini-App Example

This interactive workspace demonstrates how 10+ fzui primitives collaborate cleanly in real code: `.fz-stack`, `.fz-grid`, `<fz-tabs>`, `.fz-table`, `<fz-badge>`, `<fz-pagination>`, `<fz-dropdown>` + `<fz-menu>`, `<fz-drawer>`, `<fz-dialog>`, and `fzui.notify()`.

### Team Directory Workspace

Switch tabs, inspect a member in the slide-over drawer, open the row action menu, paginate, or trigger a confirmation dialog.

```html
<div class="fz-stack fz-stack--gap-md">
  <div class="fz-stack fz-stack--row fz-stack--gap-sm fz-stack--wrap">
    <strong style="font-size: 1.05rem;">Team Members</strong>
    <fz-badge soft blue value="18"></fz-badge>
    <span class="fz-stack__spacer"></span>
    <button type="button" size="small" outline id="arch-refresh-btn">Refresh</button>
    <button type="button" size="small" color="blue" id="arch-invite-btn">Invite Member</button>
  </div>

  <fz-tabs pills id="arch-tabs">
    <fz-tab panel="directory" active>Directory <span slot="badge">18</span></fz-tab>
    <fz-tab panel="roles">Roles</fz-tab>

    <fz-tab-panel name="directory">
      <div class="fz-stack fz-stack--gap-md">
        <table class="fz-table subtle hover">
          <thead>
            <tr>
              <th>Member</th>
              <th>Role</th>
              <th>Status</th>
              <th style="width: 120px;">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <fz-avatar size="mini">
                  <img slot="image" src="assets/img/avatar.jpg" alt="Ama Mensah" />
                  <span slot="name">Ama Mensah</span>
                </fz-avatar>
              </td>
              <td>Lead Designer</td>
              <td><fz-badge soft success dot>Active</fz-badge></td>
              <td>
                <fz-dropdown right no-arrow id="arch-row-dd">
                  <button slot="button" size="mini" outline>Actions</button>
                  <fz-menu>
                    <fz-menu-item id="arch-view-btn">Inspect in Drawer</fz-menu-item>
                    <fz-menu-separator></fz-menu-separator>
                    <fz-menu-item id="arch-remove-btn">Remove Member</fz-menu-item>
                  </fz-menu>
                </fz-dropdown>
              </td>
            </tr>
            <tr>
              <td>
                <fz-avatar size="mini">
                  <img slot="image" src="assets/img/avatar.jpg" alt="Kofi Boateng" />
                  <span slot="name">Kofi Boateng</span>
                </fz-avatar>
              </td>
              <td>Frontend Engineer</td>
              <td><fz-badge soft warning dot>Away</fz-badge></td>
              <td><button type="button" size="mini" outline id="arch-view-kofi">Inspect</button></td>
            </tr>
          </tbody>
        </table>
        <fz-pagination id="arch-pager" total-items="18" page-size="5" page="1" show-summary end></fz-pagination>
      </div>
    </fz-tab-panel>

    <fz-tab-panel name="roles">
      <div class="fz-grid fz-grid--min-sm fz-grid--gap-md">
        <fz-card layer="1">
          <span slot="title">Admins</span>
          <div>Full access to billing, members, and deployment keys.</div>
        </fz-card>
        <fz-card layer="1">
          <span slot="title">Editors</span>
          <div>Can edit content, review PRs, and publish releases.</div>
        </fz-card>
      </div>
    </fz-tab-panel>
  </fz-tabs>
</div>
```

```js
document.getElementById('arch-refresh-btn').addEventListener('click', () => {
  fzui.notify.info('Directory synced from server.', { title: 'Refreshed' });
});

document.getElementById('arch-invite-btn').addEventListener('click', () => {
  document.getElementById('arch-invite-dialog').showModal();
});

document.getElementById('arch-view-btn').addEventListener('click', () => {
  document.getElementById('arch-row-dd').close();
  document.getElementById('arch-member-drawer').showModal();
});

document.getElementById('arch-view-kofi').addEventListener('click', () => {
  document.getElementById('arch-member-drawer').showModal();
});

document.getElementById('arch-remove-btn').addEventListener('click', async () => {
  document.getElementById('arch-row-dd').close();
  const ok = await fzui.dialog.confirm('Remove Ama Mensah from the workspace?', {
    title: 'Remove Member',
    classification: 'danger',
    confirmText: 'Remove',
  });
  if (ok) fzui.notify.success('Member removed.');
});

document.getElementById('arch-pager').addEventListener('page-change', (e) => {
  fzui.notify('Showing page ' + e.detail.page + ' of ' + e.detail.totalPages, { duration: 2200 });
});
```

## Related Components

- [App Frame & Sidebar](app-frame.md) (`fz-app-frame`): Responsive outer shell that wraps composed pages.
- [Layout Utilities](layout-utilities.md) (`.fz-stack / .fz-grid`): Zero-JS flex and grid composition helpers.
- [Master Reference Index](reference.md) (`API Matrix`): Complete table of all 28 elements, exports, and CSS bundles.
