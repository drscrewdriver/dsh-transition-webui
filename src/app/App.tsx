/**
 * Root App — assembles sidebar + main area.
 * Full DSH-style: sidebar with sessions, main chat area, settings modal.
 */

import { useEffect, useState } from 'react'
import { store, subscribe } from '../store.ts'
import { Sidebar } from './layout/Sidebar.tsx'
import { ChatArea } from '../chat/ChatArea.tsx'
import { SettingsModal } from './layout/SettingsModal.tsx'

export function AppShell() {
  const [activeSessionId, setActiveSessionId] = useState(store.activeSessionId)
  const [settingsOpen, setSettingsOpen] = useState(store.settingsOpen)

  /* Subscribe to store */
  useEffect(() => {
    const unsub = subscribe(() => {
      setActiveSessionId(store.activeSessionId)
      setSettingsOpen(store.settingsOpen)
    })
    return unsub
  }, [])

  /* Apply initial theme */
  useEffect(() => {
    if (store.settings.darkMode) {
      document.body.setAttribute('data-ds-dark-theme', '')
    }
  }, [])

  function handleOpenSettings() {
    store.openSettings()
    setSettingsOpen(true)
  }

  function handleCloseSettings() {
    store.closeSettings()
    setSettingsOpen(false)
  }

  return (
    <div className="dsh-app">
      <Sidebar onOpenSettings={handleOpenSettings} />
      <main className="dsh-main">
        <ChatArea activeSessionId={activeSessionId} />
      </main>
      {settingsOpen && <SettingsModal onClose={handleCloseSettings} />}
    </div>
  )
}
