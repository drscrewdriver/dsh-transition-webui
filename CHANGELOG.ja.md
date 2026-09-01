# Changelog

本プロジェクトの変更履歴。[Keep a Changelog](https://keepachangelog.com/ja/1.1.0/) に従います。

## [Unreleased]

### Added

- `dsh-transition-webui` のスキャフォールド（React 18 + Vite + TypeScript）
- DeepSeek Harness レイアウトのピクセル単位再現：ドラッグ可能なサイドバー(240–520px)・セッション/トレース/コンテキスト面板・多タブ下部面板・セッション管理
- DSH monorepo から切り離した独立ブートカーネル `boot.tsx`（`window.__DASH_BOOT__` / `__DASH_PLUGINS__`）
- 単体テスト：Vitest + Testing Library（jsdom）。最初のコンポーネントテストは `Button`
- ESLint flat config + 厳格な TypeScript 型チェック
- 会話本文の幅自動調整とドラッグ可能な幅ハンドル: `ConversationWidthHandles` + `conversationWidth.ts`。中央寄せで幅変更可能なトランスクリプト列、幅の設定を `localStorage` に永続化、左右対称の `col-resize` ハンドル（dsh v0.1.2-alpha.3 `ui-conversation` の ConversationRoot + WidthHandle に対応）
- ヒーロー領域に魚のロゴと `预览版`（プレビュー）バッジを追加。折りたたみ時のサイドバー rail は `dsh` テキストではなく SVG ロゴを表示

### Changed

- `portable-dsh-shell` から `dsh-transition-webui` へ改名
- コンポーザーツールバー: コマンドボタンを再有効化。送信ボタンのツールチップ/ラベルを `发送消息` に変更

### Fixed

- 設定変更時にダークテーマ属性が同期しない問題（`SettingsModal` の effect 依存を補完）
- lint のいくつかの問題：無意味な三項式・`let`→`const`・未使用パラメータ

## [1.0.0] - 2026-08-30

### Added

- 初回利用可能版：独自 Agent 画面を素早く構築するスキャフォールド demo として動作。