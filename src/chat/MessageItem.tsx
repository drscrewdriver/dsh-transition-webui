/**
 * Single message item in chat — user or assistant bubble.
 */

import { useMemo } from 'react'
import type { ChatMessage } from './types.ts'
import { generateMessageId } from './types.ts'

export interface MessageItemProps {
  message: ChatMessage
}

function formatTime(ts: number): string {
  return new Date(ts).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
}

function renderContent(content: string): string[] {
  // Simple line splitting for now; in production this would use a markdown renderer
  return content.split('\n')
}

export function MessageItem({ message }: MessageItemProps) {
  const isUser = message.role === 'user'
  const lines = useMemo(() => renderContent(message.content), [message.content])

  return (
    <div className={`dsh-message ${isUser ? 'dsh-message-user' : 'dsh-message-assistant'}`}>
      <div className="dsh-message-header">
        <span className="dsh-message-role">{isUser ? '你' : 'AI'}</span>
        <span className="dsh-message-time">{formatTime(message.timestamp)}</span>
      </div>
      <div className="dsh-message-body">
        {message.status === 'streaming' && (
          <span className="dsh-message-streaming-indicator">●</span>
        )}
        {lines.map((line, i) => (
          <p key={i} className="dsh-message-line">
            {line || '\u00A0'}
          </p>
        ))}
      </div>
      {message.status === 'error' && (
        <div className="dsh-message-error">发送失败，请重试</div>
      )}
    </div>
  )
}

/** Generate a demo message for testing */
export function createDemoMessage(role: MessageRole = 'user', content = ''): ChatMessage {
  return {
    id: generateMessageId(),
    role,
    content: content || (role === 'user' ? '你好，帮我写一个 Hello World' : '当然！这是 JavaScript 的 Hello World：\n\n```javascript\nconsole.log("Hello, World!");\n```'),
    status: 'sent',
    timestamp: Date.now(),
  }
}
