import React, { useState, useRef, useEffect } from 'react'
import { ArrowUp } from 'lucide-react'

export default function MessageInput({ onSend, isLoading, activeStage }) {
  const [query, setQuery] = useState('')
  const [webSearch, setWebSearch] = useState(true)
  const textareaRef = useRef(null)

  // Auto-expand textarea on content length changes
  useEffect(() => {
    const textarea = textareaRef.current
    if (textarea) {
      textarea.style.height = 'auto'
      textarea.style.height = `${Math.min(textarea.scrollHeight, 180)}px`
    }
  }, [query])

  // Handle suggestion insert events
  useEffect(() => {
    const handleSuggestion = (e) => {
      setQuery(e.detail)
      if (textareaRef.current) {
        textareaRef.current.focus()
      }
    }
    document.addEventListener('insert-suggestion', handleSuggestion)
    return () => document.removeEventListener('insert-suggestion', handleSuggestion)
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!query.trim() || isLoading) return
    
    onSend(query.trim(), webSearch)
    setQuery('')
  }

  const handleKeyDown = (e) => {
    // Submit on Enter key (without Shift)
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  const isInputEmpty = !query.trim()
  const isSendDisabled = isInputEmpty || isLoading

  return (
    <div className="p-4 bg-[#14151A] border-t border-slate-900/60 transition-colors duration-200">
      <div className="max-w-3xl mx-auto">
        <form 
          onSubmit={handleSubmit} 
          className="relative bg-[#1D1F26] border border-slate-800/80 focus-within:border-[#5EEAD4] rounded-lg p-2.5 flex flex-col gap-2 shadow-lg transition-all duration-200"
        >
          
          {/* Auto-expanding Input Area */}
          <textarea
            ref={textareaRef}
            rows={1}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={isLoading ? "Analyzing resources..." : "Ask a research question..."}
            disabled={isLoading}
            className="w-full pl-3 pr-10 py-1.5 bg-transparent text-[#ECEDF0] placeholder-[#8B8D98]/60 focus:outline-none resize-none min-h-[38px] text-sm max-h-[180px] leading-relaxed font-sans"
          />

          {/* Lower Action Row */}
          <div className="flex items-center justify-between border-t border-slate-800/40 pt-2 px-2.5">
            
            {/* Labeled Toggle Switch for Web Search */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setWebSearch(prev => !prev)}
                className="flex items-center gap-2 cursor-pointer select-none group text-left focus:outline-none"
              >
                <div className={`
                  relative w-8 h-4 rounded-full transition-colors duration-200
                  ${webSearch ? 'bg-[#5EEAD4]' : 'bg-[#14151A] border border-slate-800'}
                `}>
                  <div className={`
                    absolute top-0.5 left-0.5 w-3 h-3 rounded-full transition-all duration-200
                    ${webSearch ? 'translate-x-4 bg-[#14151A]' : 'bg-[#8B8D98]'}
                  `} />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#8B8D98] group-hover:text-[#ECEDF0] transition-colors font-medium">
                  Search Desk: {webSearch ? 'Enabled' : 'Disabled'}
                </span>
              </button>
            </div>

            {/* Simple Send button, teal on hover, disabled/grayed when input is empty */}
            <button
              type="submit"
              disabled={isSendDisabled}
              className={`
                p-1.5 rounded-md flex items-center justify-center transition-all duration-200
                ${isSendDisabled
                  ? 'text-slate-800 cursor-not-allowed'
                  : 'text-[#5EEAD4] hover:bg-[#5EEAD4]/10 hover:scale-105 active:scale-95'
                }
              `}
              title="Send Prompt"
            >
              <ArrowUp size={16} />
            </button>
            
          </div>
        </form>

        {/* Loading/Searching State: Under input bar */}
        {isLoading && (
          <div className="mt-3.5 px-1 space-y-1.5 animate-message">
            {activeStage === 'searching' ? (
              <>
                <div className="flex items-center justify-between font-mono text-[10px] text-[#5EEAD4] tracking-wide">
                  <span className="flex items-center gap-1.5">
                    🔎 Reading source citations...
                  </span>
                  <span>Scanning index databases</span>
                </div>
                {/* Subtle animated scan line */}
                <div className="w-full h-[1.5px] bg-slate-900 rounded overflow-hidden relative">
                  <div 
                    className="absolute top-0 bottom-0 bg-[#5EEAD4] w-[30%]" 
                    style={{
                      animation: 'scanning-laser 1.5s infinite linear'
                    }}
                  />
                </div>
              </>
            ) : (
              <div className="flex items-center justify-between font-mono text-[10px] text-[#8B8D98] tracking-wide">
                <span>
                  📝 Compiling annotated research report...
                </span>
                <span className="animate-pulse">Thinking</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
