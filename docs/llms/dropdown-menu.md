---
title: "Dropdown & Menu"
category: "Shell & Navigation"
html_page: "dropdown-menu.html"
markdown_file: "llms/dropdown-menu.md"
tags: ["<fz-dropdown>","<fz-menu>","<fz-menu-item>","<fz-menu-separator>","dist/css/dropdowns.css","dist/css/menus.css"]
css_bundles: ["dist/css/dropdowns.css","dist/css/menus.css"]
related: ["buttons.md","avatars.md","popovers.md"]
---

# Dropdown & Menu

> Contextual popup triggers (`<fz-dropdown>`) composed with action menus (`<fz-menu>`, `<fz-menu-item>`, and `<fz-menu-separator>`).

## Positioning, Colors & Custom Triggers

### Standard, Right-Aligned & Dropup

```html
<fz-dropdown>
  <button slot="button">Standard</button>
  <fz-menu>
    <fz-menu-item>Profile</fz-menu-item>
    <fz-menu-item>Settings</fz-menu-item>
    <fz-menu-item disabled>Disabled Option</fz-menu-item>
    <fz-menu-separator></fz-menu-separator>
    <fz-menu-item>Logout</fz-menu-item>
  </fz-menu>
</fz-dropdown>

<fz-dropdown right>
  <button slot="button">Right-Aligned</button>
  <fz-menu>
    <fz-menu-item>Option 1</fz-menu-item>
    <fz-menu-item>Option 2</fz-menu-item>
  </fz-menu>
</fz-dropdown>

<fz-dropdown dropup>
  <button slot="button">Dropup</button>
  <fz-menu>
    <fz-menu-item>Above 1</fz-menu-item>
    <fz-menu-item>Above 2</fz-menu-item>
  </fz-menu>
</fz-dropdown>
```

### Colors, Corners, Layers & Avatar Trigger (no-arrow)

```html
<fz-dropdown color="blue" layer="2" curved>
  <button slot="button" color="blue">Blue Menu</button>
  <fz-menu color="blue">
    <fz-menu-item>Dashboard</fz-menu-item>
    <fz-menu-item>Analytics</fz-menu-item>
    <fz-menu-separator></fz-menu-separator>
    <fz-menu-item>Reports</fz-menu-item>
  </fz-menu>
</fz-dropdown>

<fz-dropdown red>
  <button slot="button" outline red>Outline Trigger</button>
  <fz-menu red>
    <fz-menu-item>Delete Record</fz-menu-item>
    <fz-menu-item>Revoke Access</fz-menu-item>
  </fz-menu>
</fz-dropdown>

<fz-dropdown right no-arrow>
  <fz-avatar slot="button" size="mini">
    <img slot="image" src="assets/img/avatar.jpg" alt="User Avatar" />
    <span slot="name">Ama</span>
  </fz-avatar>
  <fz-menu>
    <fz-menu-item>Profile</fz-menu-item>
    <fz-menu-item>Settings</fz-menu-item>
    <fz-menu-separator></fz-menu-separator>
    <fz-menu-item>Logout</fz-menu-item>
  </fz-menu>
</fz-dropdown>
```

> **Auto-closing on item click & Menu warnings:** Clicking an `<fz-menu-item>` does **not** automatically close its parent `<fz-dropdown>`. Attach a click handler and call `dropdown.close()` when an action should dismiss the menu. Also, `<fz-menu-item>` and `<fz-menu-separator>` log a `console.warn` if placed outside `<fz-menu>`.

## API Reference

| Component | Option / Method / Slot | Details |
| --- | --- | --- |
| `fz-dropdown` | Positioning | `[right]` / `.fz-dropdown--right`; `[dropup]` / `[up]` / `.fz-dropdown--dropup` |
| `fz-dropdown` | Arrow control | `no-arrow`, `without-arrow`, `no-caret`, `arrow="false"\|"none"` (on wrapper or slotted trigger). JS props: `noArrow`, `arrow`. |
| `fz-dropdown` | Modifiers | Corners: `sharp\|subtle\|curved\|circle`; Layers: `0..3` (default `1`); Colors: all 26 colors. |
| `fz-dropdown` | Methods | `open()`, `close()`, `toggle()` (outside click closes automatically). |
| `fz-dropdown` | Slots | `button` (trigger), default (panel content, typically `<fz-menu>`). |
| `fz-menu` | Modifiers | Sizes: `mini\|small\|large\|mega`; Corners: `sharp\|subtle\|curved\|circle`; Layers: `0..3`; Colors: all 26. |
| `fz-menu-item` | `disabled` | Read once in `connectedCallback()` to set `aria-disabled="true"` (not dynamically observed). |
| `fz-menu-separator` | ARIA | Renders `<hr role="separator" aria-orientation="horizontal">`. |

### CSS Custom Properties

- **Dropdown (`--dropdown-*` prefix, not `--fz-`):** `--dropdown-arrow` (`"▼"`), `--dropdown-arrow-padding`, `--dropdown-arrow-display`, `--dropdown-contents-top/bottom/left/right`, `--dropdown-contents-box-shadow`, `--dropdown-contents-margin`, `--dropdown-contents-background-color`, `--dropdown-contents-color`, `--dropdown-contents-border-color`, `--dropdown-contents-border`, `--dropdown-contents-border-radius`.
- **Menu (`--fz-menu-*`):** `padding`, `bg`, `border-radius`, `box-shadow`, `min-width` (140px), `item-color`, `item-hover-bg`, `item-hover-color`, `item-disabled-color`, `item-font-size`, `item-padding`, `separator-color`, `separator-margin`.

**Exports & A11y:** `DropdownComponent`, `MenuComponent`, `MenuItemComponent`, and `MenuSeparatorComponent` are registered by `fzui.initialize()` and exported from their own module files (not re-exported from root `js/fzui.js`). No custom events or arrow-key/Escape handlers are built into `fz-dropdown` or `fz-menu`; for keyboard-accessible rich panels with Escape & `aria-expanded`, see [Popovers](popovers.md).

## Related Components

- [Buttons](buttons.md) (`.button`): Standard trigger inside slot="button" (solid or outline).
- [Avatars](avatars.md) (`fz-avatar`): Account menu trigger with no-arrow.
- [Popovers](popovers.md) (`fz-popover`): Alternative anchored overlay with Escape handling and header/footer slots.
