import React, { useState, useEffect } from 'react'
import ChatView from './views/ChatView'
import AboutView from './views/AboutView'
import SettingsModal from './components/SettingsModal'

export default function App() {
  // Hash-based routing state
  const [route, setRoute] = useState(window.location.hash || '#/')
  
  // Theme state (dark mode by default)
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme')
    return saved ? saved : 'dark'
  })

  // Settings state
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('settings')
    if (saved) {
      try {
        return JSON.parse(saved)
      } catch (e) {
        // Fallback
      }
    }
    return {
      username: 'Guest User',
      modelName: 'Gemini 3.5 Flash',
      searchEngine: 'Google Search',
      searchLimit: 5,
      geminiApiKey: '',
      tavilyApiKey: '',
      theme: 'dark'
    }
  })

  // Settings modal visibility
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)

  // Conversation history state
  const [conversations, setConversations] = useState(() => {
    const saved = localStorage.getItem('conversations')
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        if (parsed.length > 0) return parsed
      } catch (e) {
        // Fallback
      }
    }
    // Default initial mock conversations
    return []
  })

  // Selected active conversation ID
  const [activeConversationId, setActiveConversationId] = useState(() => {
    return localStorage.getItem('activeConversationId') || null
  })

  // Set up routing listener
  useEffect(() => {
    const handleHashChange = () => {
      setRoute(window.location.hash || '#/')
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  // Sync theme to root DOM
  useEffect(() => {
    const root = window.document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    localStorage.setItem('theme', theme)
  }, [theme])

  // Sync settings and conversations to localStorage
  useEffect(() => {
    localStorage.setItem('settings', JSON.stringify(settings))
  }, [settings])

  useEffect(() => {
    localStorage.setItem('conversations', JSON.stringify(conversations))
  }, [conversations])

  useEffect(() => {
    if (activeConversationId) {
      localStorage.setItem('activeConversationId', activeConversationId)
    } else {
      localStorage.removeItem('activeConversationId')
    }
  }, [activeConversationId])

  // Helper to change path view
  const navigate = (newHash) => {
    window.location.hash = newHash
  }

  // Helper for starting a new chat
  const startNewChat = () => {
    const newId = `conv-${Date.now()}`
    const newConv = {
      id: newId,
      title: 'New Chat',
      messages: []
    }
    setConversations(prev => [newConv, ...prev])
    setActiveConversationId(newId)
    navigate('#/')
  }

  // Helper to delete a chat
  const deleteChat = (id) => {
    setConversations(prev => {
      const filtered = prev.filter(c => c.id !== id)
      if (activeConversationId === id) {
        if (filtered.length > 0) {
          setActiveConversationId(filtered[0].id)
        } else {
          setActiveConversationId(null)
        }
      }
      return filtered
    })
  }

  // Helper to clear all conversations
  const clearAllChats = () => {
    setConversations([])
    setActiveConversationId(null)
  }

  // Render proper view based on routing hash
  const renderView = () => {
    if (route === '#/about') {
      return <AboutView navigate={navigate} />
    }
    
    return (
      <ChatView 
        conversations={conversations}
        activeConversationId={activeConversationId}
        setActiveConversationId={setActiveConversationId}
        setConversations={setConversations}
        startNewChat={startNewChat}
        deleteChat={deleteChat}
        theme={theme}
        setTheme={setTheme}
        settings={settings}
        setIsSettingsOpen={setIsSettingsOpen}
        navigate={navigate}
      />
    )
  }

  return (
    <div className="min-h-screen bg-[#14151A] transition-colors duration-200">
      {renderView()}
      
      {isSettingsOpen && (
        <SettingsModal 
          settings={settings}
          setSettings={setSettings}
          theme={theme}
          setTheme={setTheme}
          onClose={() => setIsSettingsOpen(false)}
          onClearChats={clearAllChats}
        />
      )}
    </div>
  )
}
