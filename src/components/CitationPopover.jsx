import React, { useState, useRef, useEffect } from 'react'
import { Link2 } from 'lucide-react'

export default function CitationPopover({ num, source }) {
  const [isOpen, setIsOpen] = useState(false)
  const popoverRef = useRef(null)

  // Extract domain name
  const getDomainName = (url) => {
    try {
      const parsed = new URL(url)
      return parsed.hostname.replace('www.', '')
    } catch (e) {
      return 'source'
    }
  }

  // Handle clicks outside to close on mobile
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popoverRef.current && !popoverRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const domain = getDomainName(source.url)

  return (
    <span 
      ref={popoverRef}
      className="inline-block relative select-text cursor-default align-baseline"
    >
      {/* Super superscript link trigger */}
      <span
        onClick={() => setIsOpen(!isOpen)}
        onMouseEnter={() => setIsOpen(true)}
        className="font-mono font-bold text-[#5EEAD4] hover:text-teal-350 cursor-pointer select-none px-0.5 hover:underline align-super text-[10px]"
        style={{ verticalAlign: 'super', lineHeight: 0 }}
      >
        [{num}]
      </span>

      {/* Footnote-style block card: flows in document to stack cleanly */}
      {isOpen && (
        <span 
          className="block my-2.5 p-3.5 bg-[#1D1F26] border-t border-r border-b border-slate-800/80 border-l-2 border-l-[#5EEAD4] rounded-md text-xs font-normal text-left cursor-default leading-relaxed max-w-xl animate-message"
          onMouseLeave={() => setIsOpen(false)}
        >
          <span className="flex items-center justify-between mb-1.5">
            <span className="font-mono text-[9px] text-[#5EEAD4] uppercase tracking-wider bg-[#5EEAD4]/10 px-1.5 py-0.5 rounded">
              {domain}
            </span>
            <span className="font-mono text-[9px] text-[#8B8D98]">Footnote [{num}]</span>
          </span>
          
          <span className="font-serif font-medium text-[#ECEDF0] block text-sm mb-1">
            {source.title}
          </span>
          
          {source.snippet && (
            <span className="text-[#8B8D98] text-[11px] block line-clamp-2 mb-2 font-sans">
              {source.snippet}
            </span>
          )}

          <a 
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-[10px] text-[#5EEAD4] hover:underline"
          >
            <Link2 size={10} className="shrink-0" />
            <span className="truncate max-w-[280px]">{source.url}</span>
          </a>
        </span>
      )}
    </span>
  )
}
