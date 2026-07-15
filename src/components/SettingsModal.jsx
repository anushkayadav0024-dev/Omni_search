import React, { useState } from 'react'
import { X, User, Cpu, Globe, Key, Trash2, ShieldAlert, Sun, Moon } from 'lucide-react'

export default function SettingsModal({ settings, setSettings, theme, setTheme, onClose, onClearChats }) {
  const [username, setUsername] = useState(settings.username || 'Guest User')
  const [modelName, setModelName] = useState(settings.modelName || 'Gemini 3.5 Flash')
  const [searchEngine, setSearchEngine] = useState(settings.searchEngine || 'Google Search')
  const [searchLimit, setSearchLimit] = useState(settings.searchLimit || 5)
  const [geminiApiKey, setGeminiApiKey] = useState(settings.geminiApiKey || '')
  const [tavilyApiKey, setTavilyApiKey] = useState(settings.tavilyApiKey || '')
  const [showConfirmClear, setShowConfirmClear] = useState(false)

  // Save changes handler
  const handleSave = (e) => {
    e.preventDefault()
    
    // Save to global settings state and write to localStorage
    const updatedSettings = {
      username,
      modelName,
      searchEngine,
      searchLimit,
      geminiApiKey,
      tavilyApiKey,
      theme
    }
    
    setSettings(updatedSettings)
    
    // Explicitly write keys to localStorage for client-side headers fetch fallback
    localStorage.setItem('geminiApiKey', geminiApiKey)
    localStorage.setItem('tavilyApiKey', tavilyApiKey)
    
    onClose()
  }

  const handleClear = () => {
    onClearChats()
    setShowConfirmClear(false)
    onClose()
  }

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark')
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#14151A]/80 backdrop-blur-md animate-message">
      <div className="relative w-full max-w-md overflow-hidden bg-[#1D1F26] border border-slate-800 rounded-lg shadow-2xl transition-all duration-300">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-850">
          <h3 className="text-lg font-serif font-medium text-[#ECEDF0]">
            Settings Control
          </h3>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-md text-[#8B8D98] hover:text-[#ECEDF0] hover:bg-[#14151A]/60 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSave} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          
          {/* Section: Profile */}
          <div className="space-y-1">
            <label className="text-[10px] font-mono font-medium text-[#8B8D98] uppercase tracking-wider flex items-center gap-1.5">
              <User size={13} className="text-[#5EEAD4]" /> Display Name
            </label>
            <input 
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-3 py-2 bg-[#14151A] border border-slate-800/80 rounded-md text-[#ECEDF0] focus:outline-none focus:border-[#5EEAD4] text-sm transition-all"
              placeholder="Guest User"
              required
            />
          </div>

          {/* Section: Gemini API Key */}
          <div className="space-y-1">
            <label className="text-[10px] font-mono font-medium text-[#8B8D98] uppercase tracking-wider flex items-center gap-1.5">
              <Key size={13} className="text-[#5EEAD4]" /> Gemini API Key
            </label>
            <input 
              type="password" 
              value={geminiApiKey}
              onChange={(e) => setGeminiApiKey(e.target.value)}
              className="w-full px-3 py-2 bg-[#14151A] border border-slate-800/80 rounded-md text-[#ECEDF0] focus:outline-none focus:border-[#5EEAD4] text-xs font-mono transition-all"
              placeholder="••••••••••••••••••••••••••••••••"
            />
            <p className="text-[9px] text-[#8B8D98]/60 font-sans">
              Enter key to run client-side model queries directly.
            </p>
          </div>

          {/* Section: Tavily API Key */}
          <div className="space-y-1">
            <label className="text-[10px] font-mono font-medium text-[#8B8D98] uppercase tracking-wider flex items-center gap-1.5">
              <Globe size={13} className="text-[#5EEAD4]" /> Tavily Search Key
            </label>
            <input 
              type="password" 
              value={tavilyApiKey}
              onChange={(e) => setTavilyApiKey(e.target.value)}
              className="w-full px-3 py-2 bg-[#14151A] border border-slate-800/80 rounded-md text-[#ECEDF0] focus:outline-none focus:border-[#5EEAD4] text-xs font-mono transition-all"
              placeholder="••••••••••••••••••••••••••••••••"
            />
            <p className="text-[9px] text-[#8B8D98]/60 font-sans">
              Required for real-time Search Desk lookup operations.
            </p>
          </div>

          {/* Section: AI Model selection */}
          <div className="space-y-1">
            <label className="text-[10px] font-mono font-medium text-[#8B8D98] uppercase tracking-wider flex items-center gap-1.5">
              <Cpu size={13} className="text-[#5EEAD4]" /> AI Engine Model
            </label>
            <select 
              value={modelName}
              onChange={(e) => setModelName(e.target.value)}
              className="w-full px-3 py-2 bg-[#14151A] border border-slate-800/80 rounded-md text-[#ECEDF0] focus:outline-none focus:border-[#5EEAD4] text-sm appearance-none cursor-pointer"
            >
              <option value="Gemini 3.5 Flash">Gemini 3.5 Flash (Recommended)</option>
              <option value="Gemini 3.5 Pro">Gemini 3.5 Pro (Analytical)</option>
              <option value="Claude 3.5 Sonnet">Claude 3.5 Sonnet</option>
              <option value="GPT-4o">GPT-4o (High Speed)</option>
            </select>
          </div>

          {/* Section: Theme Toggle */}
          <div className="flex items-center justify-between py-2 border-t border-b border-slate-850">
            <span className="text-[10px] font-mono font-medium text-[#8B8D98] uppercase tracking-wider">
              Theme Interface
            </span>
            <button
              type="button"
              onClick={toggleTheme}
              className="flex items-center gap-2 px-3 py-1.5 bg-[#14151A] hover:bg-[#14151A]/80 border border-slate-800/80 text-[#ECEDF0] font-mono text-xs rounded-md transition-colors"
            >
              {theme === 'dark' ? (
                <>
                  <Moon size={12} className="text-[#5EEAD4]" />
                  <span>Dark Mode</span>
                </>
              ) : (
                <>
                  <Sun size={12} className="text-amber-400" />
                  <span>Light Mode</span>
                </>
              )}
            </button>
          </div>

          {/* Danger Zone */}
          <div className="space-y-2 pt-2">
            <label className="text-[10px] font-mono font-semibold text-[#F97066] uppercase tracking-wider block">
              Danger Zone
            </label>
            
            {!showConfirmClear ? (
              <button
                type="button"
                onClick={() => setShowConfirmClear(true)}
                className="flex items-center justify-center gap-2 w-full px-3 py-2 border border-[#F97066]/30 text-[#F97066] hover:bg-[#F97066]/5 rounded-md font-medium text-xs transition-colors cursor-pointer"
              >
                <Trash2 size={13} />
                Clear All Conversations
              </button>
            ) : (
              <div className="p-3 border border-[#F97066]/20 bg-[#F97066]/5 rounded-md space-y-2">
                <p className="text-[11px] text-[#ECEDF0] flex items-start gap-1.5 leading-relaxed font-sans">
                  <ShieldAlert className="shrink-0 text-[#F97066]" size={14} />
                  This will delete all saved chat logs from browser history.
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={handleClear}
                    className="flex-1 px-2.5 py-1 bg-[#F97066] hover:bg-red-500 text-[#14151A] text-[10px] font-bold rounded transition-colors"
                  >
                    Delete All
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowConfirmClear(false)}
                    className="flex-1 px-2.5 py-1 bg-[#14151A] hover:bg-slate-800 border border-slate-800 text-[#ECEDF0] text-[10px] rounded transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-3 border-t border-slate-850">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-slate-850 hover:bg-[#14151A]/60 text-[#8B8D98] hover:text-[#ECEDF0] rounded-md font-medium text-sm transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-[#5EEAD4] hover:bg-teal-400 text-[#14151A] font-semibold rounded-md shadow-md transition-all cursor-pointer text-sm"
            >
              Save Changes
            </button>
          </div>

        </form>
      </div>
    </div>
  )
}
