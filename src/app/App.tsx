/**
 * Root App component — assembles sidebar + chat area.
 */

import { useState, useCallback } from 'react'
import type { ChatMessage } from '../chat/types.ts'
import { generateMessageId } from '../chat/types.ts'
import { ChatArea } from '../chat/ChatArea.tsx'
import { Sidebar, type Session } from './layout/Sidebar.tsx'
import type { BootManifest } from '../types/boot.ts'

export interface AppProps {
  manifest?: BootManifest
  plugins?: Map<string, Record<string, unknown>>
}

function generateSessionTitle(content: string): string {
  return content.slice(0, 30) + (content.length > 30 ? '...' : '')
}

export function AppShell({ manifest, plugins }: AppProps) {
  const [sessions, setSessions] = useState<Session[]>([])
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [sendMessage, setSendMessage] = useState(false)

  const activeSession = sessions.find(s => s.id === activeSessionId)

  function handleCreateSession() {
    const newSession: Session = {
      id: `session-${Date.now()}`,
      title: '新对话',
      messages: [],
      createdAt: Date.now(),
    }
    setSessions(prev => [newSession, ...prev])
    setActiveSessionId(newSession.id)
  }

  function handleDeleteSession(id: string) {
    setSessions(prev => {
      const next = prev.filter(s => s.id !== id)
      if (activeSessionId === id) {
        setActiveSessionId(next.length > 0 ? next[0].id : null)
      }
      return next
    })
  }

  function handleSelectSession(id: string) {
    setActiveSessionId(id)
  }

  function handleSend(content: string) {
    if (!activeSessionId) {
      // Auto-create session if none active
      handleCreateSession()
      return
    }

    const userMsg: ChatMessage = {
      id: generateMessageId(),
      role: 'user',
      content,
      status: 'sent',
      timestamp: Date.now(),
    }

    setSessions(prev =>
      prev.map(s => {
        if (s.id === activeSessionId) {
          const isFirstMsg = s.messages.length === 0
          return {
            ...s,
            title: isFirstMsg ? generateSessionTitle(content) : s.title,
            messages: [...s.messages, userMsg],
          }
        }
        return s
      })
    )

    setSendMessage(true)

    // Simulate assistant response
    setTimeout(() => {
      const assistantMsg: ChatMessage = {
        id: generateMessageId(),
        role: 'assistant',
        content: `收到你的消息："${content}"\n\n这是一个演示响应。在完整集成中，这里会连接后端 LLM 服务。`,
        status: 'sent',
        timestamp: Date.now(),
      }

      setSessions(prev =>
        prev.map(s => {
          if (s.id === activeSessionId) {
            return { ...s, messages: [...s.messages, assistantMsg] }
          }
          return s
        })
      )
      setSendMessage(false)
    }, 800)
  }

  function handleToggleCollapse() {
    setSidebarCollapsed(prev => !prev)
  }

  function handleOpenSettings() {
    alert('设置面板 — 待实现主题切换和配置')
  }

  return (
    <div className="dsh-app">
      <Sidebar
        sessions={sessions}
        activeSessionId={activeSessionId}
        onSelectSession={handleSelectSession}
        onCreateSession={handleCreateSession}
        onDeleteSession={handleDeleteSession}
        onToggleCollapse={handleToggleCollapse}
        collapsed={sidebarCollapsed}
        onOpenSettings={handleOpenSettings}
      />
      <main className="dsh-main">
        <ChatArea
          messages={activeSession?.messages ?? []}
          onSend={handleSend}
          disabled={sendMessage}
        />
      </main>
    </div>
  )
}
