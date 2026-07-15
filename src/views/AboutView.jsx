import React from 'react'
import { Bot, Globe, ShieldCheck, Cpu, ArrowRight, Star, Heart } from 'lucide-react'

export default function AboutView({ navigate }) {
  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-x-hidden bg-[#14151A] text-[#ECEDF0] transition-colors duration-200">
      
      {/* Decorative Gradient Blob */}
      <div className="absolute top-[-10%] right-[-5%] w-[450px] h-[450px] rounded-full bg-[#5EEAD4]/5 blur-[130px] pointer-events-none" />

      {/* Navigation Header */}
      <nav className="sticky top-0 z-20 flex items-center justify-between h-16 px-6 bg-[#14151A]/90 border-b border-slate-850 backdrop-blur-md">
        <div className="flex items-center gap-2.5 cursor-pointer text-[#ECEDF0]" onClick={() => navigate('#/')}>
          <span className="font-serif font-medium tracking-wide text-lg">
            OmniSearch<span className="text-[#5EEAD4] font-sans font-bold">.</span>
          </span>
        </div>
        <button
          onClick={() => navigate('#/')}
          className="px-4 py-2 text-xs font-mono uppercase tracking-wider text-[#5EEAD4] hover:bg-[#5EEAD4]/10 rounded-lg transition-colors border border-[#5EEAD4]/40"
        >
          Open Chat
        </button>
      </nav>

      {/* Main Container */}
      <main className="flex-1 max-w-5xl mx-auto px-6 py-12 md:py-20 flex flex-col items-center justify-center space-y-16">
        
        {/* Hero Section */}
        <section className="text-center max-w-3xl space-y-6 animate-fade-in">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#5EEAD4]/5 border border-[#5EEAD4]/20 rounded-full text-xs font-mono text-[#5EEAD4] font-medium">
            <Star size={12} className="animate-spin text-[#5EEAD4]" />
            <span>Research Desk v1.0.0</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-serif font-light tracking-tight text-[#ECEDF0] leading-[1.15]">
            Ask anything, get answers from <span className="underline decoration-[#5EEAD4] decoration-2 underline-offset-8">across the web</span>
          </h1>

          <p className="text-sm md:text-base text-[#8B8D98] leading-relaxed max-w-2xl mx-auto font-light">
            OmniSearch AI compiles structured answers to your questions, pulling real-time context from search engines and attaching interactive footnotes referencing live documentation.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <button
              onClick={() => navigate('#/')}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-[#5EEAD4] hover:bg-teal-400 text-[#14151A] font-semibold rounded-lg shadow-lg hover:shadow-teal-400/5 active:scale-97 transition-all cursor-pointer font-sans"
            >
              <span>Start Chatting</span>
              <ArrowRight size={16} />
            </button>
            <a
              href="https://google.com"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 px-6 py-3 border border-slate-800 hover:bg-[#1D1F26] text-[#8B8D98] hover:text-[#ECEDF0] font-semibold rounded-lg transition-all"
            >
              API Reference
            </a>
          </div>
        </section>

        {/* Feature Cards Grid */}
        <section className="w-full space-y-8">
          <div className="text-center">
            <h3 className="text-xl md:text-2xl font-serif font-medium text-[#ECEDF0]">
              Supercharged Chat Features
            </h3>
            <p className="text-xs text-[#8B8D98] mt-1.5 font-mono">
              Designed as a robust reference notebook.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Feature 1: Web Search */}
            <div className="index-card text-left">
              <div className="index-card-content min-h-[165px] flex flex-col justify-between">
                <div>
                  <h4 className="text-base font-serif font-medium text-[#ECEDF0] mb-2">
                    Live Web Search
                  </h4>
                  <p className="text-xs leading-relaxed text-[#8B8D98] font-sans">
                    Bypass knowledge cutoffs. The assistant retrieves live web snippets to answer questions on breaking news, coding guides, and current affairs.
                  </p>
                </div>
                <span className="font-mono text-[9px] text-[#5EEAD4] tracking-wider uppercase mt-4">
                  Search Desk
                </span>
              </div>
            </div>

            {/* Feature 2: Memory */}
            <div className="index-card text-left">
              <div className="index-card-content min-h-[165px] flex flex-col justify-between">
                <div>
                  <h4 className="text-base font-serif font-medium text-[#ECEDF0] mb-2">
                    Session Memory
                  </h4>
                  <p className="text-xs leading-relaxed text-[#8B8D98] font-sans">
                    Ask follow-up questions naturally. The chat system logs session history, feeding dialogue context into the LLM logic for multi-turn conversations.
                  </p>
                </div>
                <span className="font-mono text-[9px] text-[#5EEAD4] tracking-wider uppercase mt-4">
                  Context Log
                </span>
              </div>
            </div>

            {/* Feature 3: Free to Use */}
            <div className="index-card text-left">
              <div className="index-card-content min-h-[165px] flex flex-col justify-between">
                <div>
                  <h4 className="text-base font-serif font-medium text-[#ECEDF0] mb-2">
                    Free to Use
                  </h4>
                  <p className="text-xs leading-relaxed text-[#8B8D98] font-sans">
                    Powered by state-of-the-art open-weights model inference and privacy-respecting search APIs. Zero subscriptions, zero tracker cookies.
                  </p>
                </div>
                <span className="font-mono text-[9px] text-[#5EEAD4] tracking-wider uppercase mt-4">
                  Credits Free
                </span>
              </div>
            </div>

          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="py-6 border-t border-slate-850 px-6 text-center text-xs text-[#8B8D98] bg-[#14151A]">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-1 text-[#8B8D98]/80 font-mono text-[11px]">
            <span>© 2026 OmniSearch AI. Made for the open web.</span>
          </div>
          <div className="flex gap-4 font-mono text-[11px]">
            <a href="#/" className="hover:underline hover:text-[#ECEDF0]">Chat</a>
            <span className="text-slate-800">|</span>
            <a href="https://google.com" className="hover:underline hover:text-[#ECEDF0]" target="_blank" rel="noreferrer">Terms</a>
            <span className="text-slate-800">|</span>
            <a href="https://google.com" className="hover:underline hover:text-[#ECEDF0]" target="_blank" rel="noreferrer">Privacy</a>
          </div>
        </div>
      </footer>

    </div>
  )
}
