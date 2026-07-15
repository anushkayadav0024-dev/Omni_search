import React, { useState } from 'react'
import { ChevronDown, ChevronUp, Link as LinkIcon, Search } from 'lucide-react'

export default function SourcesList({ sources }) {
  const [isOpen, setIsOpen] = useState(false)

  if (!sources || sources.length === 0) return null

  // Helper to extract domain names for cleaner visuals
  const getDomainName = (url) => {
    try {
      const parsed = new URL(url)
      return parsed.hostname.replace('www.', '')
    } catch (e) {
      return 'Web Source'
    }
  }

  return (
    <div className="mt-3 border-t border-slate-200/50 dark:border-slate-800/60 pt-3">
      {/* Accordion Toggle Bar */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 transition-colors"
      >
        <Search size={12} className="text-accent-500" />
        <span>Sources ({sources.length})</span>
        {isOpen ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
      </button>

      {/* Expanded Sources Grid */}
      {isOpen && (
        <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 animate-slide-down">
          {sources.map((source, index) => {
            const domain = getDomainName(source.url)
            return (
              <a
                key={index}
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-3 bg-slate-50 hover:bg-slate-100 dark:bg-slate-900/50 dark:hover:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 rounded-xl transition-all duration-200 group relative"
              >
                <div className="flex items-center gap-1.5 mb-1.5">
                  <span className="text-[10px] font-bold text-accent-600 dark:text-accent-400 bg-accent-100 dark:bg-accent-950/50 px-1.5 py-0.5 rounded uppercase tracking-wider">
                    {domain}
                  </span>
                  <LinkIcon size={10} className="text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors ml-auto shrink-0" />
                </div>
                
                <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-200 line-clamp-1 group-hover:underline">
                  {source.title}
                </h4>
                
                {source.snippet && (
                  <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                    {source.snippet}
                  </p>
                )}
              </a>
            )
          })}
        </div>
      )}
    </div>
  )
}
