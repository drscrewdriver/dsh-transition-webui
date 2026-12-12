// 深浅开关必须同时驱动 color-scheme（1.0.1）。
//
// 缺陷形态：切换深浅只改 `document.body[data-ds-dark-theme]`（CSS 变量随之变），
// 但 `document.documentElement.style.colorScheme` 被 index.html 的内联样式 +
// App.tsx 的 useLayoutEffect 钉死成 'dark'。于是浅色主题下：背景变浅了，
// 原生 <select> 弹层、滚动条、输入框光标仍是深色 —— 正是「切了像没切」的那种不一致。
//
// 本用例走真实入口：`store.updateSetting('darkMode', …)`（SettingsModal 的
// handleToggleDarkMode 调的就是它），断言 documentElement 的内联 colorScheme 跟着翻。
// 反向验证：删掉 store 里那行 → 本例变红。
import { describe, it, expect, beforeEach } from 'vitest'
import { store } from '@/store'

describe('深浅开关驱动 color-scheme', () => {
  beforeEach(() => {
    document.documentElement.style.colorScheme = ''
    document.body.removeAttribute('data-ds-dark-theme')
  })

  it('切到浅色：documentElement.style.colorScheme 变 light', () => {
    store.updateSetting('darkMode', true)
    expect(document.documentElement.style.colorScheme).toBe('dark')

    store.updateSetting('darkMode', false)
    expect(document.documentElement.style.colorScheme).toBe('light')
    // body 属性同时被摘掉（两条通道不许分叉）
    expect(document.body.hasAttribute('data-ds-dark-theme')).toBe(false)
  })

  it('切回深色：colorScheme 变回 dark', () => {
    store.updateSetting('darkMode', false)
    expect(document.documentElement.style.colorScheme).toBe('light')

    store.updateSetting('darkMode', true)
    expect(document.documentElement.style.colorScheme).toBe('dark')
    expect(document.body.hasAttribute('data-ds-dark-theme')).toBe(true)
  })

  it('原生控件的计算值跟随（不只内联样式对了）', () => {
    const select = document.createElement('select')
    document.body.appendChild(select)
    try {
      store.updateSetting('darkMode', false)
      expect(getComputedStyle(select).colorScheme).toBe('light')
      store.updateSetting('darkMode', true)
      expect(getComputedStyle(select).colorScheme).toBe('dark')
    } finally {
      select.remove()
    }
  })

  it('不重新挂载也即时翻转（改的是内联样式，不是重渲染）', () => {
    const select = document.createElement('select')
    document.body.appendChild(select)
    try {
      store.updateSetting('darkMode', true)
      const first = getComputedStyle(select).colorScheme
      store.updateSetting('darkMode', false)
      const second = getComputedStyle(select).colorScheme
      expect(first).toBe('dark')
      expect(second).toBe('light')
      // 同一个 DOM 节点：证明没有重建控件
      expect(select.isConnected).toBe(true)
    } finally {
      select.remove()
    }
  })
})
