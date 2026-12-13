# Changelog

이 프로젝트의 변경 이력입니다.[Keep a Changelog](https://keepachangelog.com/ko/1.1.0/)을 따릅니다.

## [1.0.1] - 2026-12-12

### 수정

- **라이트 테마에서 네이티브 컨트롤이 계속 어둡게 남던 문제.** 테마 토글은
  `document.body[data-ds-dark-theme]`(CSS 변수를 구동)만 전환했고,
  `document.documentElement.style.colorScheme` 은 인라인 `html { color-scheme: dark }` 와
  일회성 `useLayoutEffect` 로 `dark` 에 고정되어 있었습니다. 그 결과 라이트 모드에서 배경은
  밝아지는데 `<select>` 팝업·스크롤바·캐럿은 어두운 채로 남았습니다.
  이제 `store.updateSetting('darkMode', …)` 가 문서 요소의 `colorScheme` 도 함께 설정하므로,
  재마운트나 새로고침 없이 즉시 따라갑니다.
- `index.html` 의 `<meta name="color-scheme">` 를 `light dark` 로 변경(기존 `dark`).
  브라우저 자체 UI 가 어둡게 강제되지 않습니다. 인라인 `html { color-scheme: dark }` 는
  첫 페인트 기본값으로 유지하며 `darkMode: true` 와 일치시킵니다.
- `App.tsx`: `colorScheme` 을 `dark` 로 고정하던 `useLayoutEffect` 를 삭제했습니다. 초기값은
  "Apply initial theme" 이펙트에서 `store.settings.darkMode` 로부터 설정합니다(토글과 동일한
  단일 진실).

### 추가

- `src/app/theme-color-scheme.test.tsx` — 토글이 실제로
  `documentElement.style.colorScheme`(및 실제 `<select>` 의 계산값)을 `light`/`dark` 사이에서
  움직이는지, 재마운트 없이 검증합니다. store 의 해당 줄을 삭제하면 4개 케이스가 모두
  빨간색이 됩니다.

### 수정(기존·무관)

- `src/chat/MessageItem.tsx`: 복사 알림 타이머 ref 가
  `ReturnType<typeof setTimeout>` 타입이라 `@types/node` 가 있으면 `NodeJS.Timeout` 으로
  해석되는 반면 `window.setTimeout` 은 `number` 를 반환하므로, 클린 체크아웃에서
  `npm run typecheck` 가 실패했습니다. `number | null` 로 수정.

## [Unreleased]

### Added

- `dsh-transition-webui` 스캐폴드（React 18 + Vite + TypeScript）
- DeepSeek Harness 레이아웃 픽셀 단위 재현：드래그 가능 사이드바(240–520px)·세션/트레이스/콘텍스트 패널·멀티탭 하단 패널·세션 관리
- DSH monorepo에서 분리된 독립 부트 커널 `boot.tsx`（`window.__DASH_BOOT__` / `__DASH_PLUGINS__`）
- 단위 테스트: Vitest + Testing Library（jsdom）。첫 컴포넌트 테스트는 `Button`
- ESLint flat config + 엄격한 TypeScript 타입 검사
- 대화 본문 너비 자동 조절과 드래그 가능한 너비 핸들: `ConversationWidthHandles` + `conversationWidth.ts`. 가운데 정렬된 크기 조절 가능 트랜스크립트 열, 너비 설정을 `localStorage`에 유지, 좌우 대칭 `col-resize` 핸들（dsh v0.1.2-alpha.3 `ui-conversation`의 ConversationRoot + WidthHandle에 대응）
- 히어로 영역에 물고기 로고와 `预览版`（미리보기）배지 추가. 접힌 사이드바 rail은 `dsh` 텍스트 대신 SVG 로고를 표시

### Changed

- `portable-dsh-shell`에서 `dsh-transition-webui`로 이름 변경
- 컴포저 툴바: 명령 버튼을 다시 활성화. 전송 버튼의 툴팁/라벨을 `发送消息`로 변경

### Fixed

- 설정 변경 시 다크 테마 속성이 동기화되지 않는 문제（`SettingsModal` effect 의존성 보완）
- lint의 일부 문제: 무의미한 삼항식·`let`→`const`·미사용 파라미터

## [1.0.0] - 2026-08-30

### Added

- 첫 사용 가능 버전: 자체 Agent 화면을 빠르게 구축하기 위한 스캐폴드 데모로 동작.