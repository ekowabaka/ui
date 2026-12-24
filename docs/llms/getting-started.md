---
title: "Fahodzi UI"
category: "Overview"
html_page: "index.html"
markdown_file: "llms/getting-started.md"
tags: ["@ekowabaka/ui v0.2.0","28 Custom Elements","24 CSS Bundles","MIT License"]
related: ["architecture.md","foundations.md","reference.md"]
---

# Fahodzi UI

> A lightweight, framework-agnostic UI library combining modular SCSS styles and 28 Shadow-DOM Web Components for fast, accessible web interfaces.

## Installation

Fahodzi UI (`fzui`) ships prebuilt JS/CSS bundles in `dist/`, modular component stylesheets in `dist/css/`, and raw SCSS/JS sources in `sass/` and `js/`.

```bash
npm install @ekowabaka/ui
```

```bash
composer require ekowabaka/ui
```

| Bundle / Export | Path | Use Case |
| --- | --- | --- |
| Full stylesheet | `dist/fzui.css` / `dist/fzui.min.css` | All global styles, tokens, utilities, and component modifier rules |
| Full JS (UMD) | `dist/fzui.js` / `dist/fzui.min.js` | Exposes global `fzui` with `initialize()`, classes, `notify()`, and `dialog()` |
| Individual CSS | `dist/css/<name>.css` (24 modules) | Import only needed modules (`@ekowabaka/ui/css/buttons.css`, etc.) |
| SCSS sources | `sass/fzui.scss` & `sass/_*.scss` | Compile inside your own Sass pipeline for deep theming |

## Quick Start

### Option 1: Direct Script & Stylesheet

Include the compiled bundles and call `fzui.initialize()` once to register all 28 custom elements.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <link rel="stylesheet" href="dist/fzui.css" />
  <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined" rel="stylesheet" />
  <script src="dist/fzui.js"></script>
  <script>fzui.initialize();</script>
</head>
<body>
  <fz-app-frame>
    <fz-sidebar slot="sidebar">
      <fz-sidebar-item selected>
        <span slot="icon" class="material-symbols-outlined">dashboard</span>
        Dashboard
      </fz-sidebar-item>
      <fz-sidebar-item>
        <span slot="icon" class="material-symbols-outlined">settings</span>
        Settings
      </fz-sidebar-item>
    </fz-sidebar>
    <main>
      <h1>Welcome</h1>
      <button color="blue">Get Started</button>
    </main>
  </fz-app-frame>
</body>
</html>
```

### Option 2: ES Module Import

```js
import '@ekowabaka/ui/css';
import { initialize, notify, dialog } from '@ekowabaka/ui';

initialize();

notify.success('Workspace ready', { title: 'Loaded' });
const confirmed = await dialog.confirm('Deploy latest changes?');
```

> **Icons:** Several examples use [Google Material Symbols Outlined](https://fonts.google.com/icons) inside `slot="icon"`, or inline SVGs. Fahodzi UI does not bundle an icon font, so you can plug in any icon library or SVG markup.

## How the Library Fits Together

Every component follows a consistent two-layer design: **global SCSS** in `sass/` establishes design tokens, CSS custom properties, and host modifiers, while **Shadow-DOM Web Components** in `js/components/` encapsulate markup, slots, keyboard handling, and ARIA semantics.

- **Design Tokens** (`sass/_colors.scss`, `_sizes.scss`, `_modifiers.scss`, `_typography.scss`): 26 palette colors, 5 size scales, 4 corner radii, and 4 elevation layers.
- **Pure-CSS Primitives**: Buttons, forms, tables, dividers, stacks, and grids work with zero JavaScript required.
- **Custom Elements**: 28 tags registered by `fzui.initialize()`, including 3 form-associated controls (`fz-switch`, `fz-combobox`, `fz-file-upload`).
- **Programmatic Helpers**: `fzui.notify()` creates `<fz-callout>` toasts and `fzui.dialog()` creates Promise-based `<fz-dialog>` modals.

Explore the visual diagrams and a full composed workspace example in [Architecture & Relations](architecture.md).

## Explore by Category

- [Architecture & Relations](architecture.md): Visual diagrams, z-index stack, and a live composed dashboard demo.
- [Design Foundations](foundations.md): Color palette, typography scale, sizes, corners, elevation layers, and modifier syntax.
- [Layout Utilities](layout-utilities.md): CSS primitives for dividers, flex stacks/toolbars, and responsive grids.
- [App Frame & Sidebar](app-frame.md): Responsive app shell, collapsible icon rail, nested sidebars, and breadcrumbs/tabs/pagination.
- [Buttons & Forms](forms.md): Styled buttons, standard/grid forms, switches, searchable comboboxes, and file uploads.
- [Cards, Tables & Badges](cards.md): Media cards, dotted-column data tables, user avatars, and status badges.
- [Callouts, Dialogs & Overlays](dialogs.md): Inline alerts, toast notifications, native top-layer dialogs/drawers, tooltips, and popovers.
- [Spinners, Progress & Skeletons](spinners.md): Indeterminate spinners, determinate progress bars, and shimmering placeholders.

## Building from Source

```bash
# Build production bundles (dist/fzui.{js,min.js,css,min.css} + dist/css/*.css)
npm run build

# Build Handlebars example pages (demo/*.html)
npm run build:examples

# Build both bundles and demo pages
npm run build:all

# Watch mode
npm run watch
npm run watch:examples
```

## Related Components

- [Architecture & Relations](architecture.md) (`System Map`): See how tokens, SCSS modules, Web Components, and helpers connect.
- [Design Foundations](foundations.md) (`Tokens`): Inspect all 26 colors, corners, elevation layers, and modifier rules.
- [Master Reference Index](reference.md) (`28 Tags / 24 CSS`): Look up every element, export, CSS bundle, event, and prefix in one table.
