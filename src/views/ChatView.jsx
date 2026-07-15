import React, { useState, useEffect } from 'react'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import MessageList from '../components/MessageList'
import MessageInput from '../components/MessageInput'
import { sendMessage } from '../services/api'

export default function ChatView({
  conversations,
  activeConversationId,
  setActiveConversationId,
  setConversations,
  startNewChat,
  deleteChat,
  theme,
  setTheme,
  settings,
  setIsSettingsOpen,
  navigate
}) {
  // Mobile sidebar open state
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  // Loading stages: 'idle' | 'searching' | 'generating'
  const [activeStage, setActiveStage] = useState('idle')
  
  // Cache variables for active stream sources
  const [activeSources, setActiveSources] = useState([])

  // Ensure we sync activeConversationId if it is lost but conversations exist
  useEffect(() => {
    if (conversations.length > 0 && !activeConversationId) {
      setActiveConversationId(conversations[0].id)
    }
  }, [conversations, activeConversationId, setActiveConversationId])

  // Retrieve current active conversation details
  const currentConversation = conversations.find(c => c.id === activeConversationId) || {
    title: 'New Chat',
    messages: []
  }

  // Handle posting messages
  const handleSendMessage = async (query, useWebSearch) => {
    if (!query.trim() || activeStage !== 'idle') return

    const msgTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
    const userMsg = { role: 'user', text: query, time: msgTime }

    let targetConvId = activeConversationId

    // Instantiate first conversation on-demand if history is empty
    if (!activeConversationId) {
      const newId = `conv-${Date.now()}`
      const newTitle = query.length > 25 ? query.substring(0, 25) + '...' : query
      const newConv = {
        id: newId,
        title: newTitle,
        messages: [userMsg]
      }
      
      setConversations(prev => [newConv, ...prev])
      setActiveConversationId(newId)
      targetConvId = newId
    } else {
      // Append user prompt to current active dialog thread
      const shouldUpdateTitle = currentConversation.title === 'New Chat' || currentConversation.messages.length === 0
      const newTitle = shouldUpdateTitle 
        ? (query.length > 25 ? query.substring(0, 25) + '...' : query) 
        : currentConversation.title

      setConversations(prev => prev.map(c => {
        if (c.id === activeConversationId) {
          return {
            ...c,
            title: newTitle,
            messages: [...c.messages, userMsg]
          }
        }
        return c
      }))
    }

    // 2. Invoke mock/streaming service API
    try {
      const activeHistory = currentConversation.messages || []
      await sendMessage(query, useWebSearch, activeHistory, {
        onSearchStart: () => {
          setActiveStage('searching')
        },
        onSearchDone: (sources) => {
          setActiveSources(sources)
        },
        onLLMStart: () => {
          setActiveStage('generating')
          // Add a temporary empty assistant message bubble to start stream updates into
          setConversations(prev => prev.map(c => {
            if (c.id === targetConvId) {
              return {
                ...c,
                messages: [...c.messages, { role: 'assistant', text: '', sources: [], time: msgTime }]
              }
            }
            return c
          }))
        },
        onChunk: (chunkText) => {
          // Update streaming text chunk in state
          setConversations(prev => prev.map(c => {
            if (c.id === targetConvId) {
              const updatedMessages = [...c.messages]
              if (updatedMessages.length > 0) {
                updatedMessages[updatedMessages.length - 1] = {
                  ...updatedMessages[updatedMessages.length - 1],
                  text: chunkText
                }
              }
              return {
                ...c,
                messages: updatedMessages
              }
            }
            return c
          }))
        },
        onDone: (finalText, sources) => {
          // Finalize assistant message with markdown text and sources list
          setConversations(prev => prev.map(c => {
            if (c.id === targetConvId) {
              const updatedMessages = [...c.messages]
              if (updatedMessages.length > 0) {
                updatedMessages[updatedMessages.length - 1] = {
                  role: 'assistant',
                  text: finalText,
                  sources: sources,
                  time: msgTime
                }
              }
              return {
                ...c,
                messages: updatedMessages
              }
            }
            return c
          }))
          
          // Reset states
          setActiveStage('idle')
          setActiveSources([])
        }
      })
    } catch (e) {
      console.error("Failed to generate response:", e)
      // Error recovery: finalize generation
      setActiveStage('idle')
      setActiveSources([])
      setConversations(prev => prev.map(c => {
        if (c.id === activeConversationId) {
          return {
            ...c,
            messages: [
              ...c.messages, 
              { 
                role: 'assistant', 
                text: `⚠️ **Search Desk Error**

${e.message || "Couldn't compile a response from LLM or search engine services."}

**What you can do:**
1. Check your internet connection or backend server health status.
2. Confirm your API credentials inside the **Settings** panel.
3. Try turning off **Search Desk** in the input bar to query using the model's base knowledge.`, 
                sources: [], 
                isError: true 
              }
            ]
          }
        }
        return c
      }))
    }
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[#14151A] transition-colors duration-200">
      
      {/* Sidebar history panel */}
      <Sidebar 
        conversations={conversations}
        activeConversationId={activeConversationId}
        setActiveConversationId={setActiveConversationId}
        startNewChat={startNewChat}
        deleteChat={deleteChat}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
        setIsSettingsOpen={setIsSettingsOpen}
        navigate={navigate}
      />

      {/* Main chat window container */}
      <div className="flex flex-col flex-1 h-full min-w-0 bg-[#14151A] transition-colors duration-200">
        
        {/* Sticky top navigational header */}
        <Header 
          currentTitle={currentConversation.title}
          onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)}
          theme={theme}
          setTheme={setTheme}
          settings={settings}
          navigate={navigate}
        />

        {/* Scrollable messages container */}
        <MessageList 
          messages={currentConversation.messages || []}
          activeStage={activeStage}
          activeSources={activeSources}
        />

        {/* Expanding user inputs area */}
        <MessageInput 
          onSend={handleSendMessage}
          isLoading={activeStage !== 'idle'}
          activeStage={activeStage}
          sourcesCount={activeSources.length}
        />

      </div>

    </div>
  )
}
