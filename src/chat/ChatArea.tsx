/**
 * Chat area — the main message list with input at bottom.
 */

import { useRef, useEffect } from 'react'
import type { ChatMessage } from './types.ts'
import { MessageItem } from './MessageItem.tsx'
import { ChatInput } from './ChatInput.tsx'

export interface ChatAreaProps {
  messages: ChatMessage[]
  onSend: (message: string) => void
  disabled?: boolean
}

export function ChatArea({ messages, onSend, disabled }: ChatAreaProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages.length])

  if (messages.length === 0) {
    return (
      <div className="dsh-chat-empty">
        <div className="dsh-chat-empty-icon">
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
            <path d="M12 14a6 6 0 016-6h12a6 6 0 016 6v16a6 6 0 01-6 6H20l-8 8v-8a6 6 0 01-6-6V14z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          </svg>
        </div>
        <h2 className="dsh-chat-empty-title">开始新对话</h2>
        <p className="dsh-chat-empty-subtitle">输入消息开始与 AI 对话</p>
      </div>
    )
  }

  return (
    <div className="dsh-chat-area">
      <div className="dsh-chat-messages" ref={scrollRef}>
        {messages.map(msg => (
          <MessageItem key={msg.id} message={msg} />
        ))}
      </div>
      <div className="dsh-chat-input-area">
        <ChatInput onSend={onSend} disabled={disabled} />
      </div>
    </div>
  )
}
