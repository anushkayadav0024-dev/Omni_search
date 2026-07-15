import React from 'react'
import ReactMarkdown from 'react-markdown'
import CitationPopover from './CitationPopover'

export default function MessageList({ messages, activeStage, activeSources }) {
  
  // Format text leaf nodes in markdown rendering to inject interactive CitationPopover superscripts
  const renderTextWithCitations = (child, sources) => {
    if (typeof child !== 'string') return child

    // Match inline references like [1], [2], etc.
    const regex = /(\[\d+\])/g
    const parts = child.split(regex)

    return parts.map((part, index) => {
      const match = part.match(/^\[(\d+)\]$/)
      if (match) {
        const num = parseInt(match[1], 10)
        const source = sources && sources[num - 1]
        if (source) {
          return <CitationPopover key={index} num={num} source={source} />
        }
      }
      return part
    })
  }

  // Custom components mappings to customize ReactMarkdown typography
  const getMarkdownComponents = (sources) => ({
    p: ({ children }) => (
      <p className="mb-4 text-[#ECEDF0] leading-[1.65] font-sans">
        {React.Children.map(children, child => renderTextWithCitations(child, sources))}
      </p>
    ),
    li: ({ children }) => (
      <li className="mb-2 text-[#ECEDF0] leading-[1.65] font-sans">
        {React.Children.map(children, child => renderTextWithCitations(child, sources))}
      </li>
    ),
    ul: ({ children }) => (
      <ul className="list-square pl-5 mb-4 space-y-1 text-[#ECEDF0]">
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol className="list-decimal pl-5 mb-4 space-y-1 text-[#ECEDF0]">
        {children}
      </ol>
    ),
    h1: ({ children }) => <h1 className="text-xl font-serif text-[#ECEDF0] font-semibold mb-3 mt-4">{children}</h1>,
    h2: ({ children }) => <h2 className="text-lg font-serif text-[#ECEDF0] font-semibold mb-2 mt-3">{children}</h2>,
    h3: ({ children }) => <h3 className="text-base font-serif text-[#ECEDF0] font-semibold mb-2 mt-3">{children}</h3>,
    pre: ({ children }) => (
      <pre className="font-mono text-xs bg-[#1D1F26] border border-slate-800 rounded-lg p-4 overflow-x-auto my-4 text-[#ECEDF0] leading-relaxed">
        {children}
      </pre>
    ),
    code: ({ children }) => (
      <code className="font-mono text-[12px] bg-[#1D1F26] text-[#5EEAD4] px-1.5 py-0.5 rounded border border-slate-800">
        {children}
      </code>
    ),
    a: ({ href, children }) => (
      <a href={href} target="_blank" rel="noopener noreferrer" className="text-[#5EEAD4] underline hover:text-teal-300">
        {children}
      </a>
    )
  })

  // Format local timestamps cleanly in JetBrains Mono
  const getTimestamp = () => {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
  }

  // Handle clickable templates click triggers
  const handleSuggestionClick = (queryText) => {
    document.dispatchEvent(new CustomEvent('insert-suggestion', { detail: queryText }))
  }

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 bg-[#14151A] text-[#ECEDF0]">
      {messages.length === 0 ? (
        
        /* Redesigned Empty State: Library Index Cards */
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center max-w-2xl mx-auto space-y-8 animate-message">
          
          <div className="space-y-3">
            <h1 className="text-4xl md:text-5xl font-serif font-light text-[#ECEDF0] tracking-tight">
              OmniSearch AI
            </h1>
            {/* Small teal underline accent */}
            <div className="w-12 h-0.5 bg-[#5EEAD4] mx-auto rounded" />
            <p className="text-sm font-sans text-[#8B8D98] max-w-md mx-auto leading-relaxed">
              A search-augmented research desk. Ask a question and trace the output footnotes back to original web documentation.
            </p>
          </div>

          {/* Rulings Index cards suggestion panel */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full pt-4">
            
            <div 
              onClick={() => handleSuggestionClick("How do I set up Tailwind CSS v4 with Vite?")}
              className="index-card text-left cursor-pointer hover:border-[#5EEAD4]/40 transition-all duration-200 active:scale-98"
            >
              <div className="index-card-content min-h-[110px] flex flex-col justify-between">
                <span className="font-serif text-sm text-[#ECEDF0] leading-snug">
                  "What is the setup procedure for Tailwind CSS v4 inside Vite?"
                </span>
                <span className="font-mono text-[9px] text-[#5EEAD4] tracking-wider uppercase mt-3">
                  Tailwind v4
                </span>
              </div>
            </div>

            <div 
              onClick={() => handleSuggestionClick("What is React Markdown and how do I render it?")}
              className="index-card text-left cursor-pointer hover:border-[#5EEAD4]/40 transition-all duration-200 active:scale-98"
            >
              <div className="index-card-content min-h-[110px] flex flex-col justify-between">
                <span className="font-serif text-sm text-[#ECEDF0] leading-snug">
                  "How does React Markdown parse and render markdown safely?"
                </span>
                <span className="font-mono text-[9px] text-[#5EEAD4] tracking-wider uppercase mt-3">
                  Markdown
                </span>
              </div>
            </div>

            <div 
              onClick={() => handleSuggestionClick("Tell me about the features of OmniSearch AI.")}
              className="index-card text-left cursor-pointer hover:border-[#5EEAD4]/40 transition-all duration-200 active:scale-98"
            >
              <div className="index-card-content min-h-[110px] flex flex-col justify-between">
                <span className="font-serif text-sm text-[#ECEDF0] leading-snug">
                  "Explain the primary research and web search benefits of OmniSearch AI."
                </span>
                <span className="font-mono text-[9px] text-[#5EEAD4] tracking-wider uppercase mt-3">
                  Overview
                </span>
              </div>
            </div>

          </div>
        </div>
      ) : (
        /* Conversation Thread flow */
        <div className="space-y-10 max-w-3xl mx-auto pb-6">
          {messages.map((msg, index) => {
            const isUser = msg.role === 'user'

            return (
              <div 
                key={index}
                className="group relative flex flex-col w-full animate-message"
              >
                {isUser ? (
                  /* User prompt: no bubble, right aligned, text next to timestamp on hover */
                  <div className="flex justify-end items-center gap-3.5 w-full py-1.5 group">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-150 font-mono text-[9px] text-[#8B8D98]/40 shrink-0 select-none">
                      {msg.time || getTimestamp()}
                    </span>
                    <div className="border-l-2 border-[#5EEAD4] pl-3.5 text-right max-w-xl">
                      <p className="text-[#8B8D98] text-sm font-sans whitespace-pre-wrap leading-relaxed">
                        {msg.text}
                      </p>
                    </div>
                  </div>
                ) : (
                  /* Assistant message: clean column, low-contrast header timestamp, warning error borders */
                  <div className="w-full text-left py-2 space-y-2 group">
                    {/* Speaker attribution with hover timestamp */}
                    <div className={`flex items-center justify-between border-b ${msg.isError ? 'border-[#F97066]/30' : 'border-slate-800/40'} pb-1.5 mb-2`}>
                      <span className={`font-mono text-[10px] ${msg.isError ? 'text-[#F97066]' : 'text-[#5EEAD4]'} uppercase tracking-wider font-semibold`}>
                        {msg.isError ? 'System Error Log' : 'OmniSearch AI'}
                      </span>
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-150 font-mono text-[9px] text-[#8B8D98]/40 select-none">
                        {msg.time || getTimestamp()}
                      </span>
                    </div>

                    <div className={msg.isError ? "annotated-prose border-l-2 border-[#F97066] pl-4 py-1" : "annotated-prose"}>
                      <ReactMarkdown components={getMarkdownComponents(msg.sources)}>
                        {msg.text}
                      </ReactMarkdown>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
