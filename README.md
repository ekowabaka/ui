# Fahodzi UI

A lightweight UI library providing modular SCSS styles and custom Web Components for modern web interfaces.

## Installation

### Via npm

```bash
npm install @ekowabaka/ui
```

### Via Composer

```bash
composer require ekowabaka/ui
```

---

## Quick Start

### 1. Direct Script / Stylesheet

Include the compiled CSS and JS bundles from `dist/`:

```html
<!DOCTYPE html>
<html>
<head>
  <link rel="stylesheet" href="dist/fzui.css" />
  <script src="dist/fzui.js"></script>
  <script>
    fzui.initialize();
  </script>
</head>
<body>
  <fz-app-frame>
    <fz-sidebar slot="sidebar">
      <fz-sidebar-item icon="dashboard" active>Dashboard</fz-sidebar-item>
      <fz-sidebar-item icon="settings">Settings</fz-sidebar-item>
    </fz-sidebar>
    <main>
      <h1>Welcome</h1>
      <button class="button primary">Click Me</button>
    </main>
  </fz-app-frame>
</body>
</html>
```

### 2. ES Module Import

```javascript
import '@ekowabaka/ui/css';
import { initialize } from '@ekowabaka/ui';

// Registers custom elements: fz-card, fz-dropdown, fz-menu, fz-app-frame, fz-avatar, fz-sidebar, etc.
initialize();
```

---

## Web Components

Calling `initialize()` registers the following custom elements:

| Component | Element Tag | Description |
|-----------|-------------|-------------|
| **App Frame** | `<fz-app-frame>` | Full application shell layout with responsive sidebar support |
| **Sidebar** | `<fz-sidebar>` | Collapsible navigation sidebar |
| **Sidebar Item** | `<fz-sidebar-item>` | Sidebar navigation link / item with icon support |
| **Card** | `<fz-card>` | Structured content card with header, body, and actions |
| **Callout** | `<fz-callout>` | Callout alert and notification banner with classifications, elevation layers, and corner styles |
| **Dialog** | `<fz-dialog>` | Accessible modal and non-modal dialog built on native `<dialog>`, with programmatic `dialog()`, `dialog.alert()`, and `dialog.confirm()` helpers |
| **Drawer** | `<fz-drawer>` | Slide-over sheet anchored to any viewport edge (`right`, `left`, `top`, `bottom`) built on native `<dialog>` |
| **Tooltip** | `<fz-tooltip>` | Accessible hover, focus, or click tooltip with directional placement, arrows, and color variants |
| **Popover** | `<fz-popover>` | Rich interactive anchored overlay with optional title, close button, footer, and 8 placement options |
| **Combobox** | `<fz-combobox>` | Form-associated searchable select with `<option>`/`<optgroup>`, single and multi-select chips, and keyboard navigation |
| **File Upload** | `<fz-file-upload>` | Form-associated drag-and-drop file uploader with validation, image thumbnails, and file list management |
| **Dropdown** | `<fz-dropdown>` | Interactive popup / menu trigger container |
| **Menu** | `<fz-menu>` | Context and action menu |
| **Menu Item** | `<fz-menu-item>` | Action item inside `<fz-menu>` |
| **Menu Separator** | `<fz-menu-separator>` | Visual divider within `<fz-menu>` |
| **Avatar** | `<fz-avatar>` | User avatar with status indicator and sizing |
| **Badge** | `<fz-badge>` | Compact status labels, numeric counters, status dots, dismissible chips, and anchored overlays |
| **Pagination** | `<fz-pagination>` | Accessible page navigation with smart ellipsis, summary readout, page-size selector, and visual variants |
| **Switch** | `<fz-switch>` | Form-associated accessible toggle switch with loading, readonly, disabled, and inline track labels |
| **Spinner** | `<fz-spinner>` | Accessible loading indicator with ring, dots, and bars variants |
| **Progress** | `<fz-progress>` | Determinate and indeterminate progress bar with buffer, striped/animated styles, and value labels |
| **Skeleton** | `<fz-skeleton>` | Animated loading placeholders (text, rect, circle, button) and content-wrapping loading states |
| **Tabs** | `<fz-tabs>` | Accessible WAI-ARIA tab container supporting boxed (default), pills, and vertical layouts |
| **Tab** | `<fz-tab>` | Interactive tab trigger inside `<fz-tabs>` with optional icon, badge, disabled, and closable states |
| **Tab Panel** | `<fz-tab-panel>` | Content panel associated with an `<fz-tab>` |

---

## SCSS Styles

Fahodzi UI includes global CSS/SCSS utilities for:

- **Buttons & Button Groups** (`.button`, `.button.primary`, `.button-group`, etc.)
- **Forms** (inputs, selects, checkboxes, toggles, floating labels)
- **Tables** (styled responsive tables)
- **Layout Utilities** (`.fz-divider`, `.fz-stack`, `.fz-grid`)
- **Colors & Modifiers** (theming variables and utility classes)

To import individual SCSS files:

```scss
@import "@ekowabaka/ui/sass/fzui";
```

---

## Development

```bash
# Build production bundles (dist/fzui.js, dist/fzui.min.js, dist/fzui.css, dist/fzui.min.css)
npm run build

# Build demo pages (demo/*.html)
npm run build:examples

# Build both bundles and demo
npm run build:all

# Watch mode during development
npm run watch
npm run watch:examples
```

---

## License

[MIT](LICENSE) © James Ekow Abaka Ainooson

