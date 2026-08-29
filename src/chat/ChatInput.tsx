/**
 * Chat input — DSH-style input with:
 * - Multi-line textarea with auto-resize
 * - Send on Enter (Shift+Enter for newline)
 * - Stop generation button during streaming
 * - Placeholder text
 */

import { useState, useRef, type FormEvent } from 'react'
import { Button } from '../components/Button.tsx'
import { IconSend, IconStop } from '../components/Icons.tsx'
import { store } from '../store.ts'

interface ChatInputProps {
  sessionId: string | null
}

export function ChatInput({ sessionId }: ChatInputProps) {
  const [value, setValue] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const text = value.trim()
    if (!text) return

    // Create user message
    const userMsg = {
      id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      role: 'user' as const,
      content: text,
      status: 'sent' as const,
      timestamp: Date.now(),
    }

    store.addMessage(sessionId ?? '', userMsg)
    setValue('')

    // Reset textarea height
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
    }

    // Simulate streaming response
    simulateStreaming(sessionId)
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e as unknown as FormEvent)
    }
  }

  function handleInput(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setValue(e.target.value)
    // Auto-resize
    const el = e.target
    el.style.height = 'auto'
    el.style.height = Math.min(el.scrollHeight, 200) + 'px'
  }

  function handleStop() {
    store.setStreaming(false)
  }

  const hasContent = value.trim().length > 0
  const isStreaming = store.isStreaming

  return (
    <form className="dsh-chat-input" onSubmit={handleSubmit}>
      <textarea
        ref={textareaRef}
        className="dsh-chat-input-textarea"
        value={value}
        onChange={handleInput}
        onKeyDown={handleKeyDown}
        placeholder="输入消息... (Enter 发送, Shift+Enter 换行)"
        disabled={isStreaming}
        rows={1}
      />
      {isStreaming ? (
        <Button variant="primary" size="sm" onClick={handleStop} icon={<IconStop size={16} />}>
          停止
        </Button>
      ) : (
        <Button
          variant="primary"
          size="sm"
          disabled={!hasContent}
          icon={<IconSend size={16} />}
          type="submit"
        >
          发送
        </Button>
      )}
    </form>
  )
}

/* Simulate a streaming response */
function simulateStreaming(sessionId: string | null) {
  const assistantMsg = {
    id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    role: 'assistant' as const,
    content: '',
    status: 'streaming' as const,
    timestamp: Date.now(),
  }

  store.addMessage(sessionId ?? '', assistantMsg)
  store.setStreaming(true, assistantMsg.id)

  const responses = [
    `你好！这是一个**演示响应**。我支持以下功能：\n\n- **Markdown** 渲染\n- 代码块高亮\n- 工具调用展示\n- 思考过程折叠\n\n\`\`\`javascript\nfunction hello() {\n  console.log("Hello, DSH!");\n}\n\`\`\`\n\n有什么我可以帮助你的？`,
    `当然可以！让我来分析一下你的问题。\n\n这是一个**流式响应**的模拟。在完整集成中，这里会对接真实的 LLM 后端，通过 SSE/WS 推送流式内容。\n\n当前状态：\n- ✅ Session 管理\n- ✅ Markdown 渲染  \n- ✅ 主题切换\n- ⏳ API 对接`,
    `好的，我来处理这个请求。\n\n### 分析\n\n你的问题涉及以下几个方面：\n\n1. **架构设计** — 需要考虑可扩展性\n2. **性能优化** — 关注响应时间\n3. **用户体验** — 界面友好性\n\n\`\`\`python\ndef optimize(data):\n    # TODO: 实现优化逻辑\n    return processed_data\n\`\`\`\n\n需要我详细展开某个部分吗？`,
  ]
  
  const response = responses[Math.floor(Math.random() * responses.length)]
  let charIndex = 0

  function streamChunk() {
    if (charIndex >= response.length || !store.isStreaming) return
    
    const chunk = response.slice(charIndex, charIndex + 3)
    charIndex += 3
    
    store.updateMessage(sessionId ?? '', assistantMsg.id, {
      content: chunk,
      status: 'streaming' as const,
    })
    
    setTimeout(streamChunk, 30 + Math.random() * 50)
  }

  // Start streaming
  streamChunk()

  // Finish after streaming completes
  setTimeout(() => {
    store.updateMessage(sessionId ?? '', assistantMsg.id, {
      status: 'sent' as const,
    })
    store.setStreaming(false)
  }, response.length * 40 + 500)
}
