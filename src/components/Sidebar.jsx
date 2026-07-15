import React from 'react'
import { Plus, MessageSquare, Trash2, Settings, Compass, Menu, X, Bot } from 'lucide-react'

export default function Sidebar({
  conversations,
  activeConversationId,
  setActiveConversationId,
  startNewChat,
  deleteChat,
  isOpen,
  setIsOpen,
  setIsSettingsOpen,
  navigate
}) {
  return (
    <>
      {/* Mobile Sidebar Overlay Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-30 bg-slate-900/40 backdrop-blur-xs md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside className={`
        fixed inset-y-0 left-0 z-40 w-72 flex flex-col h-full bg-[#1D1F26] border-r border-slate-850 text-[#8B8D98] transition-transform duration-300 ease-in-out
        md:relative md:translate-x-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Sidebar Header */}
        <div className="flex items-center justify-between p-4 h-16 border-b border-slate-850">
          <div className="flex items-center gap-2 cursor-pointer text-[#ECEDF0]" onClick={() => navigate('#/')}>
            <span className="font-serif font-medium tracking-wide text-lg">
              OmniSearch<span className="text-[#5EEAD4] font-sans font-bold">.</span>
            </span>
          </div>
          
          {/* Close button on mobile */}
          <button 
            onClick={() => setIsOpen(false)}
            className="p-1.5 rounded-lg hover:bg-[#14151A]/60 md:hidden transition-colors text-[#8B8D98] hover:text-[#ECEDF0]"
          >
            <X size={18} />
          </button>
        </div>

        {/* Action Button: New Chat */}
        <div className="p-4">
          <button
            onClick={() => {
              startNewChat()
              // Close on mobile
              setIsOpen(false)
            }}
            className="flex items-center justify-center gap-2 w-full px-4 py-2.5 bg-[#5EEAD4] hover:bg-teal-400 text-[#14151A] font-semibold rounded-lg shadow-md hover:shadow-teal-400/5 active:scale-98 transition-all duration-150 cursor-pointer"
          >
            <Plus size={16} />
            <span className="font-sans text-sm">New Chat</span>
          </button>
        </div>

        {/* Scrollable Conversation List */}
        <div className="flex-1 overflow-y-auto px-3 space-y-1.5 scrollbar-thin">
          <div className="px-3 text-[10px] font-mono font-semibold text-[#8B8D98]/65 uppercase tracking-wider mb-2">
            History Logs
          </div>

          {conversations.length === 0 ? (
            <div className="text-center py-6 text-xs text-[#8B8D98] font-sans font-medium">
              No conversations yet
            </div>
          ) : (
            conversations.map((conv) => {
              const isActive = conv.id === activeConversationId
              return (
                <div
                  key={conv.id}
                  className={`
                    group flex items-center justify-between px-3 py-2.5 cursor-pointer transition-all duration-150
                    ${isActive 
                      ? 'bg-[#14151A] text-[#ECEDF0] border-l-2 border-[#5EEAD4] rounded-r-lg font-medium' 
                      : 'hover:bg-[#14151A]/60 text-[#8B8D98] hover:text-[#ECEDF0] rounded-lg'
                    }
                  `}
                  onClick={() => {
                    setActiveConversationId(conv.id)
                    // Close on mobile
                    setIsOpen(false)
                  }}
                >
                  <div className="flex items-center gap-2.5 overflow-hidden w-full">
                    <MessageSquare size={14} className={`shrink-0 ${isActive ? 'text-[#5EEAD4]' : 'text-slate-650'}`} />
                    <span className="truncate text-xs font-sans pr-2">{conv.title}</span>
                  </div>
                  
                  {/* Delete button (visible on hover or if active) */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      deleteChat(conv.id)
                    }}
                    className={`
                      p-1 rounded text-slate-500 hover:text-[#F97066] hover:bg-[#14151A] transition-colors
                      opacity-0 group-hover:opacity-100 focus:opacity-100 shrink-0
                      ${isActive ? 'opacity-100' : ''}
                    `}
                    title="Delete Conversation"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              )
            })
          )}
        </div>

        {/* Bottom Control Actions */}
        <div className="p-4 border-t border-slate-850 space-y-1.5 bg-[#1D1F26]">
          
          {/* About / Landing Link */}
          <button
            onClick={() => {
              navigate('#/about')
              setIsOpen(false)
            }}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg hover:bg-[#14151A]/80 text-[#8B8D98] hover:text-[#ECEDF0] transition-colors text-xs font-mono uppercase tracking-wider"
          >
            <Compass size={16} className="text-[#8B8D98]" />
            <span>About App</span>
          </button>

          {/* Settings Trigger */}
          <button
            onClick={() => {
              setIsSettingsOpen(true)
              // Close on mobile
              setIsOpen(false)
            }}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg hover:bg-[#14151A]/80 text-[#8B8D98] hover:text-[#ECEDF0] transition-colors text-xs font-mono uppercase tracking-wider"
          >
            <Settings size={16} className="text-[#8B8D98]" />
            <span>Settings</span>
          </button>
        </div>
      </aside>
    </>
  )
}
