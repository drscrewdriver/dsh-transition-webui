/**
 * Sidebar — full DSH-style sidebar with:
 * - Logo/brand as new-session shortcut
 * - New session button with label
 * - Searchable session list
 * - Settings button + footer
 * - Collapse to 56px rail mode
 */

import { useState, useRef, useMemo, useEffect } from 'react'
import { Button } from '../components/Button.tsx'
import {
  IconMenu, IconPlus, IconSettings, IconTrash, IconChat, IconSearch,
} from '../components/Icons.tsx'
import { store, subscribe, type Session } from '../store.ts'

/* ── Constants ── */
const COLLAPSE_ANIM_MS = 150
const SCROLLBAR_LINGER_MS = 2000

interface SidebarProps {
  onOpenSettings: () => void
}

export function Sidebar({ onOpenSettings }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(store.sidebarCollapsed)
  const [pointerInside, setPointerInside] = useState(true)
  const [settled, setSettled] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [sessions, setSessions] = useState(store.sessions)
  const [activeId, setActiveId] = useState(store.activeSessionId)
  const everWide = useRef(!collapsed)
  const lingerTimer = useRef<number | undefined>(undefined)

  /* Subscribe to store changes */
  useEffect(() => {
    const unsub = subscribe(() => {
      setSessions(store.sessions)
      setActiveId(store.activeSessionId)
      setCollapsed(store.sidebarCollapsed)
      setSearchQuery(store.searchQuery)
    })
    return unsub
  }, [])

  /* Collapse animation */
  useEffect(() => {
    if (!collapsed) { setCollapsed(false); setSettled(false); return }
    everWide.current = true
    const timer = window.setTimeout(() => setSettled(true), COLLAPSE_ANIM_MS)
    return () => clearTimeout(timer)
  }, [collapsed])

  const wide = !collapsed || !settled

  /* Search filter */
  const filteredSessions = useMemo(() => {
    if (!searchQuery) return sessions
    const q = searchQuery.toLowerCase()
    return sessions.filter(s => s.title.toLowerCase().includes(q))
  }, [sessions, searchQuery])

  function handleNewSession() {
    store.createSession()
  }

  function handleSelectSession(id: string) {
    store.selectSession(id)
  }

  function handleDeleteSession(id: string) {
    if (confirm('确定删除此对话？')) {
      store.deleteSession(id)
    }
  }

  function handleToggleSidebar() {
    store.toggleSidebar()
  }

  /* Scrollbar pointer tracking */
  const columnRef = useRef<HTMLDivElement>(null)
  const cancelLinger = () => {
    clearTimeout(lingerTimer.current)
    lingerTimer.current = undefined
  }
  const armLinger = () => {
    if (lingerTimer.current !== undefined) return
    lingerTimer.current = window.setTimeout(() => {
      lingerTimer.current = undefined
      setPointerInside(false)
    }, SCROLLBAR_LINGER_MS)
  }

  useEffect(() => {
    if (!pointerInside) return
    const onMove = (e: PointerEvent) => {
      const rect = columnRef.current?.getBoundingClientRect()
      if (!rect) return
      const inside = e.clientX >= rect.left && e.clientX < rect.right &&
                     e.clientY >= rect.top && e.clientY < rect.bottom
      inside ? cancelLinger() : armLinger()
    }
    document.addEventListener('pointermove', onMove)
    return () => { document.removeEventListener('pointermove', onMove); cancelLinger() }
  }, [pointerInside])

  /* ── Rail mode (collapsed) ── */
  if (!wide) {
    return (
      <div className="dsh-sidebar dsh-sidebar-collapsed" ref={columnRef}>
        <div className="dsh-sidebar-rail-content">
          {/* Toggle button with fish logo */}
          <button
            className="dsh-sidebar-rail-toggle"
            title={collapsed ? '展开侧栏' : '收起侧栏'}
            onClick={handleToggleSidebar}
          >
            <svg className="dsh-sidebar-rail-icon" viewBox="0 0 24 24" fill="none">
              <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
          <div className="dsh-sidebar-divider" />
          {/* New session */}
          <button
            className="dsh-sidebar-rail-btn"
            title="新对话"
            onClick={handleNewSession}
          >
            <IconPlus size={18} />
          </button>
          <div className="dsh-sidebar-divider" />
          {/* Settings */}
          <button
            className="dsh-sidebar-rail-btn"
            title="设置"
            onClick={onOpenSettings}
          >
            <IconSettings size={18} />
          </button>
        </div>
      </div>
    )
  }

  /* ── Expanded mode ── */
  return (
    <div
      className={`dsh-sidebar${!pointerInside ? ' dsh-sidebar-quiet' : ''}`}
      ref={columnRef}
      onPointerEnter={() => { cancelLinger(); setPointerInside(true) }}
      onPointerLeave={() => armLinger()}
    >
      {/* ── Top row: logo + toggle ── */}
      <div className="dsh-sidebar-header">
        {/* Brand = new session shortcut */}
        <button className="dsh-sidebar-brand" onClick={handleNewSession} title="新对话">
          <span className="dsh-sidebar-brand-text">dsh-shell</span>
        </button>
        <div className="dsh-sidebar-header-actions">
          <Button variant="ghost" size="sm" onClick={handleNewSession} icon={<IconPlus size={16} />} title="新对话" />
          <Button variant="ghost" size="sm" onClick={onOpenSettings} icon={<IconSettings size={16} />} title="设置" />
          <Button variant="ghost" size="sm" onClick={handleToggleSidebar} icon={<IconMenu size={16} />} title="收起侧栏" />
        </div>
      </div>

      {/* ── Search ── */}
      <div className="dsh-sidebar-search">
        <IconSearch size={14} />
        <input
          type="text"
          className="dsh-sidebar-search-input"
          placeholder="搜索对话..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          onClick={() => store.setSearchQuery(e.target.value)}
        />
        {searchQuery && (
          <button className="dsh-sidebar-search-clear" onClick={() => setSearchQuery('')}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M3 3l6 6M9 3l-6 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
          </button>
        )}
      </div>

      <div className="dsh-sidebar-divider" />

      {/* ── Session list ── */}
      <div className="dsh-sidebar-section">
        <div className="dsh-sidebar-section-title">对话历史</div>
        <div className="dsh-sidebar-sessions">
          {filteredSessions.map(session => (
            <div
              key={session.id}
              className={`dsh-sidebar-session${activeId === session.id ? ' dsh-sidebar-session-active' : ''}`}
              onClick={() => handleSelectSession(session.id)}
            >
              <span className="dsh-sidebar-session-icon"><IconChat size={14} /></span>
              <span className="dsh-sidebar-session-title" title={session.title}>
                {session.title}
              </span>
              <span className="dsh-sidebar-session-time">
                {formatTime(session.updatedAt)}
              </span>
              <button
                className="dsh-sidebar-session-delete"
                title="删除"
                onClick={e => { e.stopPropagation(); handleDeleteSession(session.id) }}
              >
                <IconTrash size={12} />
              </button>
            </div>
          ))}
          {filteredSessions.length === 0 && (
            <div className="dsh-sidebar-empty">
              {sessions.length === 0 ? '暂无对话' : '无匹配结果'}
            </div>
          )}
        </div>
      </div>

      {/* ── Footer ── */}
      <div className="dsh-sidebar-foot">
        <Button variant="ghost" size="sm" onClick={onOpenSettings} icon={<IconSettings size={14} />}>
          设置
        </Button>
      </div>
    </div>
  )
}

function formatTime(ts: number): string {
  const d = new Date(ts)
  const now = new Date()
  if (d.toDateString() === now.toDateString()) {
    return d.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
  }
  return `${d.getMonth() + 1}/${d.getDate()}`
}
