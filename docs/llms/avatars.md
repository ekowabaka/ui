---
title: "Avatars"
category: "Content & Data Display"
html_page: "avatars.html"
markdown_file: "llms/avatars.md"
tags: ["<fz-avatar>","Shadow DOM only"]
related: ["badges.md","dropdown-menu.md","skeletons.md"]
---

# Avatars

> Displays circular user profile images paired with name and optional subname in 5 responsive layout sizes from compact inline rows (`mini`, `small`) to stacked profile headers (`large`, `mega`).

## All 5 Sizes

### mini (24px), small (40px), default/normal (64px), large (96px), mega (128px)

```html
<fz-avatar size="mini">
  <img slot="image" src="assets/img/avatar.jpg" alt="Ama Mensah" />
  <span slot="name">Mini (24px)</span>
  <span slot="subname">Hidden in mini</span>
</fz-avatar>

<fz-avatar size="small">
  <img slot="image" src="assets/img/avatar.jpg" alt="Ama Mensah" />
  <span slot="name">Small (40px)</span>
  <span slot="subname">Hidden in small</span>
</fz-avatar>

<fz-avatar>
  <img slot="image" src="assets/img/avatar.jpg" alt="Ama Mensah" />
  <span slot="name">Default (64px)</span>
  <span slot="subname">Lead Designer</span>
</fz-avatar>

<fz-avatar size="large">
  <img slot="image" src="assets/img/avatar.jpg" alt="Ama Mensah" />
  <span slot="name">Large (96px)</span>
  <span slot="subname">Product Design</span>
</fz-avatar>

<fz-avatar size="mega">
  <img slot="image" src="assets/img/avatar.jpg" alt="Ama Mensah" />
  <span slot="name">Mega (128px)</span>
  <span slot="subname">Fahodzi Core Team</span>
</fz-avatar>
```

### Composed with Badge Overlay & Dropdown Trigger

```html
<span class="fz-badge-anchor">
  <fz-avatar size="small">
    <img slot="image" src="assets/img/avatar.jpg" alt="Online user" />
  </fz-avatar>
  <fz-badge overlay position="bottom-right" dot success pulse label="Online"></fz-badge>
</span>

<fz-dropdown no-arrow>
  <fz-avatar slot="button" size="mini">
    <img slot="image" src="assets/img/avatar.jpg" alt="Ama Mensah" />
    <span slot="name">Ama Mensah</span>
  </fz-avatar>
  <fz-menu>
    <fz-menu-item>Profile</fz-menu-item>
    <fz-menu-item>Settings</fz-menu-item>
  </fz-menu>
</fz-dropdown>
```

> **Exact Slot & Size Contract:** `<fz-avatar>` uses slots (`slot="image"`, `slot="name"`, `slot="subname"`) — it does **not** accept `src` or `name` attributes, and there is no `size="medium"` (use `default` or `normal`). Also, `avatars.scss` is bundled inside Shadow DOM only; there is no separate `dist/css/avatars.css` file.

## API Reference

| Size | Image Size | Layout | Subname Visible? |
| --- | --- | --- | --- |
| `mini` (`[mini]`, `[size="mini"]`) | `24px` | Inline horizontal | No (forced hidden) |
| `small` (`[small]`, `[size="small"]`) | `40px` | Inline horizontal | No (forced hidden) |
| `default` / `normal` | `64px` | 2-column grid | Yes |
| `large` | `96px` | Centered vertical stack | Yes |
| `mega` | `128px` | Centered vertical stack | Yes |

**Slots:** `image` (circular `object-fit: cover`), `name` (bold display name), `subname` (muted secondary line). **CSS custom properties:** `--fz-avatar-*` are assigned internally inside Shadow DOM by each size mixin. **Exports:** `AvatarComponent` is registered by `fzui.initialize()` and exported from `js/components/avatars/avatars.js` (not re-exported from root `js/fzui.js`). No JS properties, methods, or custom events.

## Related Components

- [Badges](badges.md) (`fz-badge`): Anchor live presence dots onto avatars.
- [Dropdown & Menu](dropdown-menu.md) (`fz-dropdown`): Mini avatar makes a clean topnav account trigger.
- [Skeletons](skeletons.md) (`fz-skeleton`): Use while user data loads.
