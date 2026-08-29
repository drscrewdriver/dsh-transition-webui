/**
 * Chat input component — DSH-style input with send button.
 */

import { useState, useRef, type FormEvent } from 'react'
import { Button } from '../components/Button.tsx'
import { IconSend } from '../components/Icons.tsx'

export interface ChatInputProps {
  onSend: (message: string) => void
  disabled?: boolean
  placeholder?: string
}

export function ChatInput({ onSend, disabled, placeholder = '发送消息...' }: ChatInputProps) {
  const [value, setValue] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const trimmed = value.trim()
    if (!trimmed || disabled) return
    onSend(trimmed)
    setValue('')
    // Auto-resize after clear
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    // Enter to send, Shift+Enter for newline
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  function handleInput(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setValue(e.target.value)
    // Auto-resize
    const el = e.target
    el.style.height = 'auto'
    el.style.height = Math.min(el.scrollHeight, 200) + 'px'
  }

  return (
    <form className="dsh-chat-input" onSubmit={handleSubmit}>
      <textarea
        ref={textareaRef}
        className="dsh-chat-input-textarea"
        value={value}
        onChange={handleInput}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        disabled={disabled}
        rows={1}
      />
      <Button
        variant="primary"
        size="sm"
        disabled={disabled || !value.trim()}
        icon={<IconSend size={16} />}
        type="submit"
      >
        发送
      </Button>
    </form>
  )
}
