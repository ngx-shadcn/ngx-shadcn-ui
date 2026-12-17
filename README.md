# @ngx-shadcn/ui

A production-ready **Angular v21** port of [shadcn/ui](https://ui.shadcn.com/) — built with **standalone components**, **Angular Signals** (`input()`, `model()`, `output()`, `computed()`), **Angular Forms (`ControlValueAccessor`)**, **zoneless change detection compatibility**, **Tailwind CSS v4** semantic theming, and a **copy-and-own CLI** with `registry.json` & `components.json`.

[![Angular](https://img.shields.io/badge/Angular-21+-dd0031?logo=angular&logoColor=white)](https://angular.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06b6d4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

---

## ✨ What's Included (v2.1.0)

- **100% Core Component Parity (66 Components):** Complete coverage of `ui.shadcn.com/docs/components`, including `textarea`, `native-select`, `direction` (RTL/LTR), `item`, `attachment`, `message-scroller`, `questionnaire`, `data-table`, and zero-dependency SVG `chart`.
- **Angular Forms Native (`ControlValueAccessor`):** `UiCheckbox`, `UiSwitch`, `UiSlider`, `UiRadioGroup`, `UiSelect`, `UiNativeSelect`, `UiCombobox`, and `UiInputOtp` work out of the box with both `[(model)]` signals and Reactive / Template-Driven Forms (`formControlName`, `[(ngModel)]`).
- **Accessible Overlays:** Click-outside dismissal and `Escape` key handling on `UiDialog`, `UiSheet`, `UiDrawer`, `UiPopover`, `UiDropdownMenu`, `UiContextMenu`, and `UiCombobox`.
- **Tailwind CSS v4 Theme Tokens:** Full light/dark semantic tokens including `--chart-1..5` and `--sidebar*` variables, plus `.scroll-fade`, `.shimmer`, and overlay fade/zoom animations.
- **Copy-and-Own CLI + Registry:** Supports `init`, `list`, `add <component...>`, `add --all`, and `diff` powered by `registry.json` and `components.json`.

---

## 📦 Quick Start

```bash
npm install
npm run build:lib
npm test
```

Import the Tailwind CSS v4 theme in your global `src/styles.css`:

```css
@import "../projects/shadcn-ng/src/styles/theme.css";
```

---

## 🛠️ Copy-and-Own CLI

Run the published CLI with:

```bash
npx @ngx-shadcn/ui init
```

Or, from this repository:

```bash
# Initialize components.json, utils, and theme.css
node cli/index.mjs init

# List all 66 components
node cli/index.mjs list

# Add specific components (auto-resolves dependencies)
node cli/index.mjs add button dialog data-table chart

# Add all components
node cli/index.mjs add --all

# Check local modifications against the registry
node cli/index.mjs diff button dialog
```

---

## 📚 Full Component Catalog (66)

`accordion`, `alert`, `alert-dialog`, `aspect-ratio`, `attachment`, `avatar`, `badge`, `breadcrumb`, `bubble`, `button`, `button-group`, `calendar`, `card`, `carousel`, `chart`, `checkbox`, `code-block`, `collapsible`, `combobox`, `command`, `context-menu`, `data-table`, `date-picker`, `dialog`, `direction`, `drawer`, `dropdown-menu`, `empty`, `field`, `hover-card`, `input`, `input-group`, `input-otp`, `item`, `kbd`, `label`, `marker`, `menubar`, `message`, `message-scroller`, `native-select`, `navigation-menu`, `pagination`, `popover`, `progress`, `questionnaire`, `radio-group`, `resizable`, `scroll-area`, `select`, `separator`, `sheet`, `sidebar`, `skeleton`, `slider`, `spinner`, `switch`, `table`, `tabs`, `textarea`, `toast`, `toggle`, `toggle-group`, `tooltip`, `trace`, `typography`

---

## License

MIT
