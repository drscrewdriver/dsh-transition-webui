# 变更日志

本项目的所有重要变更记录。遵循 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/) 规范。

## [Unreleased]

### Added

- `dsh-transition-webui` 脚手架（React 18 + Vite + TypeScript）
- 像素级复刻 DeepSeek Harness 布局：可拖拽侧栏（240–520px）、会话/轨迹/上下文面板、多标签底部面板、会话管理
- 独立于 DSH monorepo 的启动内核 `boot.tsx`（`window.__DASH_BOOT__` / `__DASH_PLUGINS__`）
- 单元测试：Vitest + Testing Library（jsdom），首批组件测试覆盖 `Button`
- ESLint flat config + 严格 TypeScript 类型检查
- 会话正文宽度自适应与可拖拽手柄：`ConversationWidthHandles` + `conversationWidth.ts`，正文列居中可调宽、宽度偏好持久化到 localStorage、左右两侧对称 `col-resize` 手柄（对齐 dsh v0.1.2-alpha.3 `ui-conversation` 的 ConversationRoot + WidthHandle）
- 首屏 hero 区补鱼形 logo 与「预览版」徽标；侧栏折叠态 rail 的 `dsh` 文本改为 SVG logo

### Changed

- 由 `portable-dsh-shell` 更名为 `dsh-transition-webui`
- composer 工具栏：命令按钮恢复可点击，发送按钮的无障碍提示改为「发送消息」

### Fixed

- 设置变更时暗色主题属性不同步（补全 `SettingsModal` 的 effect 依赖）
- 若干 lint 问题：无意义的三元表达式、`let`→`const`、未使用参数

## [1.0.0] - 2026-08-30

### Added

- 首个可用版本：作为快速搭建自有 Agent 界面的脚手架 demo 运行。
