# Changelog

本项目遵循 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/) 约定。

## [Unreleased]

### Added

- 初始化 `dsh-transition-webui` 项目骨架（React 18 + Vite + TypeScript）
- 像素级复刻 DeepSeek Harness 布局：可拖拽侧边栏（240–520px）、会话/轨迹/上下文面板、底部面板多 Tab、会话管理
- 独立启动内核 `boot.tsx`（`window.__DASH_BOOT__` / `__DASH_PLUGINS__`），脱离 DSH monorepo 依赖
- 单元测试：Vitest + Testing Library（jsdom），首个组件测试覆盖 `Button`
- ESLint flat config + TypeScript 严格类型检查

### Changed

- 项目由 `portable-dsh-shell` 更名为 `dsh-transition-webui`

### Fixed

- 暗色主题属性在设置变化时不同步的问题（`SettingsModal` effect 依赖补齐）
- 若干 lint 问题：无效三元表达式、`let`→`const`、未使用参数

## [1.0.0] - 2026-08-30

### Added

- 首个可用版本：可作为脚手架 demo 运行，用于快速搭建自有 Agent 界面。