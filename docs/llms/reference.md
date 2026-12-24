---
title: "Master Reference Index"
category: "Reference"
html_page: "reference.html"
markdown_file: "llms/reference.md"
tags: ["28 Custom Elements","24 CSS Bundles","2 Programmatic Helpers"]
related: ["architecture.md","foundations.md"]
---

# Master Reference Index

> One-page index of all 28 registered custom elements, all 24 modular CSS bundles, JS root exports vs module-only exports, CSS variable prefixes, and custom events.

## All 28 Registered Custom Elements

***Registered by fzui.initialize(); exported from individual js/components/* modules rather than root js/fzui.js.**

| Tag | Class | Root Export? | CSS Var Prefix | Form-Assoc. | Doc Page |
| --- | --- | --- | --- | --- | --- |
| `<fz-app-frame>` | `AppFrameComponent` | No* | `--fz-app-frame-*` | No | [App Frame](app-frame.md) |
| `<fz-sidebar>` | `SidebarComponent` | No* | `--fz-sidebar-item-*` | No | [App Frame](app-frame.md) |
| `<fz-sidebar-item>` | `SidebarItemComponent` | No* | `--fz-sidebar-item-*` | No | [App Frame](app-frame.md) |
| `<fz-breadcrumb>` | `BreadcrumbComponent` | Yes | `--fz-breadcrumb-*` | No | [Breadcrumbs](breadcrumbs.md) |
| `<fz-breadcrumb-item>` | `BreadcrumbItemComponent` | Yes | `--fz-breadcrumb-*` | No | [Breadcrumbs](breadcrumbs.md) |
| `<fz-tabs>` | `TabsComponent` | Yes | `--fz-tabs-*` | No | [Tabs](tabs.md) |
| `<fz-tab>` | `TabComponent` | Yes | `--fz-tabs-*` | No | [Tabs](tabs.md) |
| `<fz-tab-panel>` | `TabPanelComponent` | Yes | `--fz-tabs-*` | No | [Tabs](tabs.md) |
| `<fz-pagination>` | `PaginationComponent` | Yes | `--fz-pagination-*` | No | [Pagination](pagination.md) |
| `<fz-dropdown>` | `DropdownComponent` | No* | `--dropdown-*` | No | [Dropdown](dropdown-menu.md) |
| `<fz-menu>` | `MenuComponent` | No* | `--fz-menu-*` | No | [Dropdown](dropdown-menu.md) |
| `<fz-menu-item>` | `MenuItemComponent` | No* | `--fz-menu-item-*` | No | [Dropdown](dropdown-menu.md) |
| `<fz-menu-separator>` | `MenuSeparatorComponent` | No* | `--fz-menu-separator-*` | No | [Dropdown](dropdown-menu.md) |
| `<fz-switch>` | `SwitchComponent` | Yes | `--fz-switch-*` | Yes | [Switch](switch.md) |
| `<fz-combobox>` | `ComboboxComponent` | Yes | `--fz-combobox-*` | Yes | [Combobox](combobox.md) |
| `<fz-file-upload>` | `FileUploadComponent` | Yes | `--fz-upload-*` | Yes | [File Upload](file-upload.md) |
| `<fz-card>` | `CardComponent` | No* | `--card-*` | No | [Cards](cards.md) |
| `<fz-avatar>` | `AvatarComponent` | No* | `--fz-avatar-*` | No | [Avatars](avatars.md) |
| `<fz-badge>` | `BadgeComponent` | Yes | `--fz-badge-*` | No | [Badges](badges.md) |
| `<fz-callout>` | `CalloutComponent` | Yes | `--callout-*` | No | [Callouts](callouts.md) |
| `<fz-notification>` | `NotificationComponent` | Yes | `--callout-*` | No | [Callouts](callouts.md) |
| `<fz-dialog>` | `DialogComponent` | Yes | `--fz-dialog-*` | No | [Dialogs](dialogs.md) |
| `<fz-drawer>` | `DrawerComponent` | Yes | `--fz-drawer-*` | No | [Drawers](drawers.md) |
| `<fz-tooltip>` | `TooltipComponent` | Yes | `--fz-tooltip-*` | No | [Tooltips](tooltips.md) |
| `<fz-popover>` | `PopoverComponent` | Yes | `--fz-popover-*` | No | [Popovers](popovers.md) |
| `<fz-spinner>` | `SpinnerComponent` | Yes | `--fz-spinner-*` | No | [Spinners](spinners.md) |
| `<fz-progress>` | `ProgressComponent` | Yes | `--fz-progress-*` | No | [Progress](progress.md) |
| `<fz-skeleton>` | `SkeletonComponent` | Yes | `--fz-skeleton-*` | No | [Skeletons](skeletons.md) |

## All 24 Modular CSS Bundles (dist/css/)

| Bundle File | Covers | Doc Page |
| --- | --- | --- |
| `core.css` | Color tokens, typography, `.bg-*`/`.fg-*` | [Foundations](foundations.md) |
| `layout.css` | `.fz-divider`, `.fz-stack`, `.fz-grid` | [Layout Utilities](layout-utilities.md) |
| `sidebar.css` | `fz-sidebar` / `fz-sidebar-item` color themes | [App Frame & Sidebar](app-frame.md) |
| `breadcrumbs.css` | `fz-breadcrumb` / `.fz-breadcrumb` | [Breadcrumbs](breadcrumbs.md) |
| `tabs.css` | `fz-tabs` / `.fz-tabs` | [Tabs](tabs.md) |
| `pagination.css` | `fz-pagination` / `.fz-pagination` | [Pagination](pagination.md) |
| `dropdowns.css` | `fz-dropdown` / `.fz-dropdown` | [Dropdown & Menu](dropdown-menu.md) |
| `menus.css` | `fz-menu` / `.fz-menu` | [Dropdown & Menu](dropdown-menu.md) |
| `buttons.css` | `button`, `.button`, `.button-group` | [Buttons](buttons.md) |
| `forms.css` | `form`, `.form-grid`, `.form-element`, states | [Forms](forms.md) |
| `switches.css` | `fz-switch` / `.fz-switch` | [Switch](switch.md) |
| `comboboxes.css` | `fz-combobox` tokens & modifiers | [Combobox](combobox.md) |
| `file-upload.css` | `fz-file-upload` / `.fz-file-upload` | [File Upload](file-upload.md) |
| `cards.css` | `fz-card` / `.fz-card` | [Cards](cards.md) |
| `tables.css` | `.fz-table` | [Tables](tables.md) |
| `badges.css` | `fz-badge` / `.fz-badge` / `.fz-badge-anchor` | [Badges](badges.md) |
| `callouts.css` | `fz-callout` / `.fz-callout` / `.fz-notification-container` | [Callouts & Notify](callouts.md) |
| `dialogs.css` | `fz-dialog` / `dialog.fz-dialog` | [Dialogs](dialogs.md) |
| `drawers.css` | `fz-drawer` / `dialog.fz-drawer` | [Drawers](drawers.md) |
| `tooltips.css` | `fz-tooltip` / `.fz-tooltip` | [Tooltips](tooltips.md) |
| `popovers.css` | `fz-popover` / `.fz-popover` | [Popovers](popovers.md) |
| `spinners.css` | `fz-spinner` / `.fz-spinner` | [Spinners](spinners.md) |
| `progress.css` | `fz-progress` / `.fz-progress` | [Progress](progress.md) |
| `skeletons.css` | `fz-skeleton` / `.fz-skeleton` | [Skeletons](skeletons.md) |

## Custom Events & Programmatic Helpers

| Component / Helper | Events / Signatures | Cancelable? |
| --- | --- | --- |
| `fzui.notify()` | `(msgOrOpts, opts?) → CalloutComponent`; shorthands: `.notification`, `.info`, `.error`, `.warning`, `.success` | — |
| `fzui.dialog()` | `(msgOrOpts, opts?) → Promise<string>`; `.alert() → Promise<void>`; `.confirm() → Promise<boolean>` | — |
| `fz-tabs` | `before-tab-change`, `tab-change`, `tab-close` | `before-tab-change`, `tab-close` |
| `fz-pagination` | `before-page-change`, `page-change`, `page-size-change` | `before-page-change` |
| `fz-callout` / `fz-badge` | `dismiss`, `dismissed` | `dismiss` |
| `fz-dialog` / `fz-drawer` | `open`, `cancel`, `before-close`, `close` | `cancel`, `before-close` |
| `fz-popover` | `open`, `close` | No |
| `fz-switch` | native `input`, `change` | No |
| `fz-combobox` | `open`, `close`, native `input`, `change` | No |
| `fz-file-upload` | `file-add`, `file-remove`, `file-error`, native `change` | No |

## Related Components

- [Architecture & Relations](architecture.md) (`Diagrams`): Visual system overview and composition guide.
- [Design Foundations](foundations.md) (`Tokens`): Colors, corners, layers, typography, and modifier rules.
