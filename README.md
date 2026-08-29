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

## 快速开始

### 作为独立项目运行

```bash
# 克隆
git clone <your-repo> portable-dsh-shell
cd portable-dsh-shell

# 安装依赖并运行
npm install
npm run dev         # 开发服务器
npm run build       # 生产构建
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
      version: "1.0.0",
      apiEndpoint: "ws://localhost:3080",
      plugins: []  // 按需扩展
    };
  </script>
</body>
</html>
```

### 作为 git submodule

```bash
git submodule add https://github.com/your-org/portable-dsh-shell
# 然后在你的项目中引用其 dist/ 产物
```

## 从 DSH 原版迁移

| DSH 原版 | Portable Shell |
|----------|---------------|
| `workspace:^` 依赖 | 标准 npm 依赖 |
| Cordis Loader 模块系统 | 简化 ES Module 导入 |
| `dsh web` CLI 注入 manifest | 手动/自动注入 `window.__DASH_BOOT__` |
| 50+ 包 monorepo | 独立 npm 包 |
| 需要 Node.js 后端 | 可独立运行 (静态文件) |

## 自定义

### 添加新插件

编辑 `src/boot.tsx` 中的插件注册逻辑：

```typescript
// src/boot.tsx
import { registerPlugin } from './plugin-system'
import MyCustomPlugin from './my-plugin'

registerPlugin('my-custom', MyCustomPlugin)
```

### 修改主题

编辑 `src/styles/theme.ts` 中的 CSS 变量：

```typescript
export const theme = {
  colors: {
    bg: '#1a1a2e',
    surface: '#16213e',
    // ...
  }
}
```

## 与完整 DSH 的关系

本项目是 DSH 前端的**可移植提取**，不包含：
- Cordis 插件系统（后端）
- LLM 路由/调用（后端）
- Session 持久化（后端）
- 文件沙箱/子代理（后端）

这些后端能力仍需要完整 DSH harness 提供。Portable Shell 通过 API 与后端通信，可以对接任意兼容的后端。

## License

MIT (同 deepseek-harness)
