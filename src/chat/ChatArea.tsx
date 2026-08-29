/**
 * Chat area — main message display with:
 * - Empty state / welcome screen
 * - Message list with auto-scroll
 * - Input area at bottom
 * - Stats line (token usage simulation)
 */

import { useRef, useEffect, useCallback } from 'react'
import { MessageItem } from './MessageItem.tsx'
import { ChatInput } from './ChatInput.tsx'
import { store, subscribe, type Session } from '../store.ts'

interface ChatAreaProps {
  activeSessionId: string | null
}

export function ChatArea({ activeSessionId }: ChatAreaProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [messages, setMessages] = useState<Session['messages']>([])
  const [isStreaming, setIsStreaming] = useState(false)
  const [settings, setSettings] = useState(store.settings)
  const [autoScroll] = useState(store.settings.autoScroll)

  /* Subscribe to store */
  useEffect(() => {
    const unsub = subscribe(() => {
      const session = store.sessions.find(s => s.id === activeSessionId)
      setMessages(session?.messages ?? [])
      setIsStreaming(store.isStreaming)
      setSettings(store.settings)
    })
    return unsub
  }, [activeSessionId])

  /* Auto-scroll */
  useEffect(() => {
    if (autoScroll && scrollRef.current && !isStreaming) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages.length, autoScroll, isStreaming])

  if (!activeSessionId) {
    return (
      <div className="dsh-chat-empty">
        <div className="dsh-chat-empty-icon">
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
            <path d="M14 18a8 8 0 018-8h20a8 8 0 018 8v24a8 8 0 01-8 8H24l-10 10V46a8 8 0 01-8-8V18z" 
                  stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M24 30l6 4-6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <h2 className="dsh-chat-empty-title">开始新对话</h2>
        <p className="dsh-chat-empty-subtitle">点击左上角 "+" 或品牌标识创建新对话</p>
      </div>
    )
  }

  const session = store.sessions.find(s => s.id === activeSessionId)
  const messageCount = messages.length
  const wordCount = messages.reduce((sum, m) => sum + m.content.length, 0)

  return (
    <div className="dsh-chat-area">
      {/* Message list */}
      <div className="dsh-chat-messages" ref={scrollRef}>
        {messages.length === 0 ? (
          <div className="dsh-chat-empty">
            <h2 className="dsh-chat-empty-title">开始新对话</h2>
            <p className="dsh-chat-empty-subtitle">发送第一条消息开始对话</p>
          </div>
        ) : (
          messages.map(msg => (
            <MessageItem key={msg.id} message={msg} />
          ))
        )}
        {isStreaming && (
          <div className="dsh-message dsh-message-assistant dsh-message-streaming">
            <div className="dsh-message-body dsh-message-body-assistant">
              <span className="dsh-streaming-dots">
                <span className="dsh-streaming-dot" />
                <span className="dsh-streaming-dot" style={{ animationDelay: '0.2s' }} />
                <span className="dsh-streaming-dot" style={{ animationDelay: '0.4s' }} />
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Stats line — shown when there are messages */}
      {messageCount > 0 && (
        <div className="dsh-stats-line">
          <span>{messageCount} 条消息 · {wordCount.toLocaleString()} 字</span>
          {isStreaming && <span className="dsh-stats-streaming">生成中...</span>}
        </div>
      )}

      {/* Input */}
      <div className="dsh-chat-input-area">
        <ChatInput sessionId={activeSessionId} />
      </div>
    </div>
  )
}
