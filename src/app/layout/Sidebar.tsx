/**
 * Session sidebar — list of conversations, new chat button, settings.
 */

import { useState } from 'react'
import type { ChatMessage } from '../../chat/types.ts'
import { Button } from '../../components/Button.tsx'
import {
  IconMenu, IconPlus, IconSettings, IconTrash, IconChat,
} from '../../components/Icons.tsx'

export interface Session {
  id: string
  title: string
  messages: ChatMessage[]
  createdAt: number
}

let _sessionId = 0
function generateSessionId(): string {
  return `session-${Date.now()}-${++_sessionId}`
}

export interface SidebarProps {
  sessions: Session[]
  activeSessionId: string | null
  onSelectSession: (id: string) => void
  onCreateSession: () => void
  onDeleteSession: (id: string) => void
  onToggleCollapse: () => void
  collapsed: boolean
  onOpenSettings: () => void
}

export function Sidebar({
  sessions,
  activeSessionId,
  onSelectSession,
  onCreateSession,
  onDeleteSession,
  onToggleCollapse,
  collapsed,
  onOpenSettings,
}: SidebarProps) {
  const [showConfirm, setShowConfirm] = useState<string | null>(null)

  if (collapsed) {
    return (
      <div className="dsh-sidebar dsh-sidebar-collapsed">
        <div className="dsh-sidebar-collapsed-content">
          <Button variant="ghost" size="sm" onClick={onCreateSession} icon={<IconPlus size={18} />} />
          <div className="dsh-sidebar-divider" />
          <Button variant="ghost" size="sm" onClick={onToggleCollapse} icon={<IconMenu size={18} />} />
        </div>
      </div>
    )
  }

  return (
    <div className="dsh-sidebar">
      <div className="dsh-sidebar-header">
        <span className="dsh-sidebar-title">dsh-shell</span>
        <div className="dsh-sidebar-actions">
          <Button variant="ghost" size="sm" onClick={onCreateSession} icon={<IconPlus size={16} />} title="新对话" />
          <Button variant="ghost" size="sm" onClick={onOpenSettings} icon={<IconSettings size={16} />} title="设置" />
          <Button variant="ghost" size="sm" onClick={onToggleCollapse} icon={<IconMenu size={16} />} title="收起侧栏" />
        </div>
      </div>

      <div className="dsh-sidebar-divider" />

      <div className="dsh-sidebar-section">
        <div className="dsh-sidebar-section-title">对话历史</div>
        <div className="dsh-sidebar-sessions">
          {sessions.map(session => (
            <div
              key={session.id}
              className={`dsh-sidebar-session${activeSessionId === session.id ? ' dsh-sidebar-session-active' : ''}`}
              onClick={() => onSelectSession(session.id)}
            >
              <span className="dsh-sidebar-session-icon">
                <IconChat size={14} />
              </span>
              <span className="dsh-sidebar-session-title" title={session.title}>
                {session.title}
              </span>
              {showConfirm === session.id ? (
                <div className="dsh-sidebar-session-confirm">
                  <button
                    className="dsh-sidebar-session-confirm-btn dsh-sidebar-session-confirm-delete"
                    onClick={(e) => { e.stopPropagation(); onDeleteSession(session.id) }}
                  >
                    确认删除
                  </button>
                  <button
                    className="dsh-sidebar-session-confirm-btn"
                    onClick={(e) => { e.stopPropagation(); setShowConfirm(null) }}
                  >
                    取消
                  </button>
                </div>
              ) : (
                <button
                  className="dsh-sidebar-session-delete"
                  title="删除"
                  onClick={(e) => { e.stopPropagation(); setShowConfirm(session.id) }}
                >
                  <IconTrash size={12} />
                </button>
              )}
            </div>
          ))}
          {sessions.length === 0 && (
            <div className="dsh-sidebar-empty">暂无对话</div>
          )}
        </div>
      </div>
    </div>
  )
}
