# Changelog

本プロジェクトの変更履歴。[Keep a Changelog](https://keepachangelog.com/ja/1.1.0/) に従います。

## [1.0.1] - 2026-12-12

### 修正

- **ライトテーマでネイティブコントロールが暗いままだった問題。** テーマ切替は
  `document.body[data-ds-dark-theme]`（CSS 変数を駆動）だけを切り替え、
  `document.documentElement.style.colorScheme` はインラインの `html { color-scheme: dark }` と
  一度きりの `useLayoutEffect` で `dark` に固定されていました。結果、ライトモードでは背景は
  明るくなるのに `<select>` のポップアップ・スクロールバー・キャレットは暗いままでした。
  `store.updateSetting('darkMode', …)` が文書要素の `colorScheme` も設定するようになり、
  再マウントもリロードもなしに即座に追従します。
- `index.html` の `<meta name="color-scheme">` を `light dark` に変更（従来 `dark`）。
  ブラウザ自身の UI が暗色に固定されなくなります。インラインの `html { color-scheme: dark }`
  は初回描画の既定値として残し、`darkMode: true` と一致させています。
- `App.tsx`: `colorScheme` を `dark` に固定していた `useLayoutEffect` を削除。初期値は
  「Apply initial theme」エフェクト内で `store.settings.darkMode` から設定します（切替と
  同じ単一の真実）。

### 追加

- `src/app/theme-color-scheme.test.tsx` — 切替が実際に
  `documentElement.style.colorScheme`（および実在する `<select>` の計算値）を `light`/`dark`
  間で動かすことを、再マウントなしで検証します。store の該当行を削除すると 4 例すべて赤に
  なります。

### 修正（既存・無関係）

- `src/chat/MessageItem.tsx`: コピー通知タイマーの ref が
  `ReturnType<typeof setTimeout>` 型で、`@types/node` があると `NodeJS.Timeout` に解決される
  一方 `window.setTimeout` は `number` を返すため、クリーンチェックアウトで
  `npm run typecheck` が失敗していました。`number | null` に修正。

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