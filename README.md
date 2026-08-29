# portable-dsh-shell

**可复用的 DeepSeek Harness 前端壳子** — 从 `deepseek-harness` 中提取的独立 Web 前端，可作为 npm 包或 git submodule 集成到任意项目中。

## 设计理念

DSH 原版前端深度绑定 monorepo workspace：
- 40+ `@deepseek-ai/dsh-client-*` 包通过 `workspace:^` 引用
- 启动依赖 vendored Cordis 模块系统
- `window.__DSH_BOOT__` 由 `dsh web` CLI 在服务端注入

本项目的目标：**提取"基础前端 UI 壳子"，使其成为独立可移植的 git 项目**，支持：

1. **独立构建** — `npm install && npm run build` 出 `dist/`
2. **可配置入口** — 接受外部 boot manifest，不硬编码 DSH 后端
3. **渐进式集成** — 可从极简聊天界面逐步扩展到完整 DSH 功能

## 架构

```
portable-dsh-shell/
├── package.json          # 独立 npm 包定义
├── tsconfig.json         # TypeScript 配置
├── vite.config.ts        # Vite 构建配置
├── index.html            # 入口 HTML
├── src/
│   ├── main.tsx          # 应用入口
│   ├── boot.tsx          # 简化版启动内核
│   ├── app/
│   │   ├── App.tsx       # 根组件
│   │   └── layout/       # 布局组件
│   ├── chat/             # 聊天 UI
│   ├── components/       # 基础 UI 组件
│   ├── styles/           # 全局样式 + 主题
│   └── types/            # 类型定义
└── dist/                 # 构建产物 (gitignored)
```

### 核心解耦点

| DSH 原版依赖 | Portable Shell 方案 |
|---|---|
| `workspace:^` monorepo 引用 | 标准 npm 依赖（react, react-dom） |
| Cordis Loader 模块系统 | 简化 ES Module + `__DASH_PLUGINS__` 注册 |
| `dsh web` CLI 注入 `__DSH_BOOT__` | 手动注入 `__DASH_BOOT__` 或 API 拉取 |
| 50+ 包 workspace | 独立 npm 包，`dist/` 一键部署 |

## 快速开始

### 作为独立项目运行

```bash
# 克隆
git clone <your-repo> portable-dsh-shell
cd portable-dsh-shell

# 安装依赖并运行
npm install
npm run dev         # 开发服务器 (port 3080)
npm run build       # 生产构建 → dist/
npm run preview     # 预览构建产物
```

### 作为 npm 包引用

```bash
npm install your-org/dsh-shell
```

在你的项目中：

```html
<!-- index.html -->
<!doctype html>
<html>
<head>
  <script type="module" src="https://unpkg.com/dsh-shell@latest/dist/main.js"></script>
</head>
<body>
  <div id="root"></div>
  <script>
    // 注入 boot manifest (替代 DSH 后端的 window.__DSH_BOOT__)
    window.__DASH_BOOT__ = {
      rev: "1.0.0",
      entries: []  // 按需扩展插件列表
    };
  </script>
</body>
</html>
```

### 作为 git submodule

```bash
git submodule add https://github.com/your-org/portable-dsh-shell
cd portable-dsh-shell && npm install && npm run build
# 在你的项目中引用其 dist/ 产物
```

## Pull / 更新

### 作为独立仓库（主仓库）

```bash
# 拉取最新代码
git pull origin master

# 或从 fork 拉取
git pull <fork-remote> master
```

### 作为 submodule 集成

```bash
# 进入你的项目根目录
cd your-project

# 更新 submodule 到最新
git submodule update --remote

# 如果 submodule 指向 fork，先 fetch
git fetch submodule-name
git merge submodule-name/master

# 然后提交合并
git add portable-dsh-shell
git commit -m "chore: update dsh-shell submodule"
```

### 作为 git subtree（替代 submodule）

```bash
# 添加 subtree
git subtree add --prefix portable-dsh-shell https://github.com/your-org/portable-dsh-shell master --squash

# 拉取更新
git subtree pull --prefix portable-dsh-shell https://github.com/your-org/portable-dsh-shell master --squash

# 推送更改回上游
git subtree push --prefix portable-dsh-shell git@github.com:your-org/portable-dsh-shell.git master
```

### 作为 npm 包

```bash
npm update dsh-shell
# 或锁定版本
npm install dsh-shell@^1.0.0
```

## 从 DSH 原版迁移

### 最小迁移路径

```
DSH 原版                    →   Portable Shell
─────────────────────────       ─────────────────────────
apps/web/src/main.ts          →   src/main.tsx (简化为 5 行)
apps/web/src/boot.tsx (238行) →   src/boot.tsx (100行，无 Cordis)
packages/client/ui-primitives →   src/components/Button.tsx + Icons.tsx
packages/client/ui-conversation → src/chat/ChatArea.tsx + MessageItem.tsx
packages/client/ui-theme      →   src/styles/global.css (直接复制 token)
packages/client/ui-layout     →   src/app/layout/Sidebar.tsx
```

### 渐进式迁移步骤

1. **复制主题 token** — 从 `ui-theme/src/styles/design-platform.css` 复制全部 `--dsw-*` 变量
2. **复制布局** — 从 `ui-layout` / `ui-sidebar` 提取 Sidebar 组件
3. **复制聊天** — 从 `ui-conversation` 提取 ChatArea / MessageItem
4. **重写 boot** — 用 `src/boot.tsx` 替代 Cordis module system
5. **对接后端** — 替换 `handleSend` 中的模拟响应为真实 API 调用

## 对接后端 API

当前 `App.tsx` 中 `handleSend` 是模拟响应。对接真实后端需要：

```typescript
// 在 src/app/App.tsx 中替换 handleSend

async function handleSend(content: string) {
  // 1. 添加用户消息
  const userMsg: ChatMessage = { /* ... */ }
  
  // 2. 调用后端 API (替换 DSH 的 WebSocket/HTTP 端点)
  const response = await fetch('http://localhost:3080/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ content, sessionId: activeSessionId }),
  })
  
  // 3. 处理流式响应
  const reader = response.body.getReader()
  // ... 逐 chunk 渲染
}
```

## License

MIT (同 deepseek-harness)
