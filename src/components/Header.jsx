import React from 'react'
import { Menu, Sun, Moon, Info, ShieldCheck } from 'lucide-react'

export default function Header({ 
  currentTitle, 
  onMenuToggle, 
  theme, 
  setTheme, 
  settings, 
  navigate 
}) {
  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark')
  }

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between h-16 px-4 md:px-6 bg-[#14151A]/90 border-b border-slate-800/40 backdrop-blur-md transition-colors duration-200">
      
      {/* Left side: Hamburger (mobile) and title */}
      <div className="flex items-center gap-3 overflow-hidden">
        <button
          onClick={onMenuToggle}
          className="p-2 rounded-lg md:hidden text-[#8B8D98] hover:text-[#ECEDF0] hover:bg-[#1D1F26] transition-colors"
          aria-label="Toggle Menu"
        >
          <Menu size={20} />
        </button>
        
        <h2 className="text-base md:text-lg font-serif font-medium text-[#ECEDF0] truncate">
          {currentTitle || 'New Conversation'}
        </h2>
      </div>

      {/* Right side: App metadata info & theme toggle */}
      <div className="flex items-center gap-2">
        
        {/* Model Badge */}
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 bg-[#1D1F26] border border-slate-800/60 rounded-full text-xs font-mono text-[#8B8D98]">
          <ShieldCheck size={13} className="text-[#5EEAD4]" />
          <span>{settings.modelName}</span>
        </div>

        {/* About App Info Trigger */}
        <button
          onClick={() => navigate('#/about')}
          className="p-2 rounded-lg text-[#8B8D98] hover:text-[#ECEDF0] hover:bg-[#1D1F26] transition-colors"
          title="About OmniSearch"
        >
          <Info size={18} />
        </button>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg text-[#8B8D98] hover:text-[#ECEDF0] hover:bg-[#1D1F26] transition-colors"
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {theme === 'dark' ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} className="text-indigo-400" />}
        </button>
        
      </div>
    </header>
  )
}
