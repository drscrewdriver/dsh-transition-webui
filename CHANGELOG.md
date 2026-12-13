# Changelog

All notable changes to this project. Follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## 1.1.1 (2026-12-13)

**README 明确本仓不是 DSH 宿主插件，声明面不动。**

- 本仓是自带 React 并打 vendor chunk 的独立 Vite 应用（无 dsh.plugin.json、不声明 engines.dsh），不会被宿主装载，不存在双实例问题。
- README 首节补注记，避免被当作插件安装。

## [1.0.1] - 2026-12-12

### Fixed

- **Native controls no longer stay dark in the light theme.** The theme toggle only flipped
  `document.body[data-ds-dark-theme]` (which drives the CSS variables), while
  `document.documentElement.style.colorScheme` was pinned to `dark` by the inline
  `html { color-scheme: dark }` and a one-shot `useLayoutEffect`. Result: in light mode the
  page turned light but `<select>` popups, scrollbars and the text caret stayed dark.
  `store.updateSetting('darkMode', …)` now sets `colorScheme` on the document element too, so
  the native-control surface follows the switch immediately — no remount, no reload.
- `index.html`'s `<meta name="color-scheme">` is now `light dark` (was `dark`), so the browser's
  own UI is no longer forced dark. The inline `html { color-scheme: dark }` is kept as the
  first-paint default, matching `darkMode: true`.
- `App.tsx`: the `useLayoutEffect` that pinned `colorScheme` to `dark` is gone; the initial value
  is applied in the "Apply initial theme" effect from `store.settings.darkMode`, the same source
  of truth the toggle writes to.

### Added

- `src/app/theme-color-scheme.test.tsx` — asserts the toggle really moves
  `documentElement.style.colorScheme` (and the computed value of a live `<select>`) between
  `light` and `dark` without a remount. Removing the store line turns all four cases red.

### Fixed (unrelated, pre-existing)

- `src/chat/MessageItem.tsx`: the copy-feedback timer ref was typed
  `ReturnType<typeof setTimeout>`, which resolves to `NodeJS.Timeout` once `@types/node` is
  present, while `window.setTimeout` returns `number` — `npm run typecheck` failed on a clean
  checkout. Typed as `number | null`.

## [Unreleased]

### Added

- Scaffold `dsh-transition-webui` (React 18 + Vite + TypeScript)
- Pixel-perfect reproduction of DeepSeek Harness layout: draggable sidebar (240–520px), session/trace/context panels, multi-tab bottom panel, session management
- Standalone boot kernel `boot.tsx` (`window.__DASH_BOOT__` / `__DASH_PLUGINS__`), decoupled from the DSH monorepo
- Unit tests: Vitest + Testing Library (jsdom); first component tests cover `Button`
- ESLint flat config + strict TypeScript type checks
- Adaptive, draggable conversation content width: `ConversationWidthHandles` + `conversationWidth.ts` — a centered, resizable transcript column with the width preference persisted to `localStorage` and symmetric `col-resize` handles on both sides (mirrors dsh v0.1.2-alpha.3 `ui-conversation` ConversationRoot + WidthHandle)
- Fish logo and a `预览版` (preview) badge in the hero area; the collapsed sidebar rail now renders an SVG logo instead of the `dsh` text

### Changed

- Renamed from `portable-dsh-shell` to `dsh-transition-webui`
- Composer toolbar: re-enabled the command button; the send button's tooltip/label now reads `发送消息`

### Fixed

- Dark theme attribute not in sync when settings change (`SettingsModal` effect deps completed)
- Several lint issues: no-op ternary expressions, `let`→`const`, unused parameters

## [1.0.0] - 2026-08-30

### Added

- First usable release: runs as a scaffold demo for rapidly building your own Agent UI.