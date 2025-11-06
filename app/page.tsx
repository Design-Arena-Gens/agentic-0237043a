'use client';

import { useState, useEffect, useRef } from 'react';
import { Search, Sparkles, X, History, TrendingUp, Globe, Settings, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isAiPanelOpen, setIsAiPanelOpen] = useState(false);
  const [aiMessages, setAiMessages] = useState<Array<{ role: 'user' | 'ai'; content: string }>>([]);
  const [aiInput, setAiInput] = useState('');
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const trendingSearches = [
    'AI technology trends 2025',
    'Best programming languages',
    'Climate change solutions',
    'Space exploration news',
    'Healthy recipes',
  ];

  const quickLinks = [
    { name: 'Images', icon: '🖼️' },
    { name: 'Videos', icon: '🎥' },
    { name: 'News', icon: '📰' },
    { name: 'Maps', icon: '🗺️' },
  ];

  useEffect(() => {
    searchInputRef.current?.focus();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      const googleSearchUrl = `https://www.google.com/search?q=${encodeURIComponent(searchQuery)}`;
      setSearchHistory(prev => [searchQuery, ...prev.slice(0, 9)]);
      window.open(googleSearchUrl, '_blank');
    }
  };

  const handleAiChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (aiInput.trim()) {
      setAiMessages(prev => [...prev, { role: 'user', content: aiInput }]);

      // Simulate AI response
      setTimeout(() => {
        setAiMessages(prev => [...prev, {
          role: 'ai',
          content: `I understand you're asking about "${aiInput}". As Hoopra's AI assistant, I can help you refine your search queries, provide insights, and guide you to better results. Would you like me to suggest some search terms or explain something specific?`
        }]);
      }, 1000);

      setAiInput('');
    }
  };

  const fillSearchFromHistory = (query: string) => {
    setSearchQuery(query);
    setShowSuggestions(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 bg-blue-200/30 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-indigo-200/30 rounded-full blur-3xl -bottom-48 -right-48 animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <header className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
              <Search className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Hoopra Search
            </h1>
          </div>

          <div className="flex items-center space-x-4">
            <button className="p-2 hover:bg-white/50 rounded-lg transition-colors">
              <Settings className="w-5 h-5 text-slate-600" />
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex flex-col items-center justify-center px-4 pt-20">
          {/* Logo/Title Area */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-6xl font-bold mb-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Hoopra Search
            </h2>
            <p className="text-slate-600 text-lg">The intelligent way to search the web</p>
          </motion.div>

          {/* Search Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full max-w-3xl relative"
          >
            <form onSubmit={handleSearch} className="relative">
              <div className="relative flex items-center bg-white rounded-full shadow-2xl border-2 border-transparent hover:border-blue-200 focus-within:border-blue-400 transition-all duration-300">
                <Search className="absolute left-6 w-5 h-5 text-slate-400" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setShowSuggestions(true)}
                  placeholder="Search anything..."
                  className="w-full px-14 py-5 text-lg rounded-full focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-24 p-2 hover:bg-slate-100 rounded-full transition-colors"
                  >
                    <X className="w-4 h-4 text-slate-500" />
                  </button>
                )}
                <button
                  type="submit"
                  className="absolute right-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-3 rounded-full hover:shadow-lg transition-all duration-300 font-medium"
                >
                  Search
                </button>
              </div>
            </form>

            {/* Suggestions Dropdown */}
            <AnimatePresence>
              {showSuggestions && searchHistory.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute top-full mt-2 w-full bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-50"
                >
                  <div className="p-3">
                    <div className="flex items-center space-x-2 px-3 py-2 text-sm text-slate-500">
                      <History className="w-4 h-4" />
                      <span>Recent Searches</span>
                    </div>
                    {searchHistory.slice(0, 5).map((query, index) => (
                      <button
                        key={index}
                        onClick={() => fillSearchFromHistory(query)}
                        className="w-full text-left px-3 py-2.5 hover:bg-slate-50 rounded-lg transition-colors flex items-center justify-between group"
                      >
                        <span className="text-slate-700">{query}</span>
                        <ChevronRight className="w-4 h-4 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex space-x-4 mt-8"
          >
            {quickLinks.map((link, index) => (
              <button
                key={index}
                className="px-6 py-3 bg-white/70 hover:bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 flex items-center space-x-2 border border-slate-200"
              >
                <span className="text-xl">{link.icon}</span>
                <span className="text-slate-700 font-medium">{link.name}</span>
              </button>
            ))}
          </motion.div>

          {/* Trending Searches */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-16 w-full max-w-3xl"
          >
            <div className="flex items-center space-x-2 mb-4">
              <TrendingUp className="w-5 h-5 text-indigo-600" />
              <h3 className="text-lg font-semibold text-slate-800">Trending Now</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {trendingSearches.map((search, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setSearchQuery(search);
                    searchInputRef.current?.focus();
                  }}
                  className="px-4 py-2 bg-white/70 hover:bg-white rounded-full text-sm text-slate-700 hover:text-indigo-600 shadow-sm hover:shadow-md transition-all duration-300 border border-slate-200"
                >
                  {search}
                </button>
              ))}
            </div>
          </motion.div>
        </main>

        {/* AI Button */}
        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          onClick={() => setIsAiPanelOpen(!isAiPanelOpen)}
          className="fixed top-1/2 -translate-y-1/2 right-6 bg-gradient-to-br from-purple-500 to-indigo-600 text-white p-4 rounded-2xl shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 z-40 hover:scale-110"
        >
          <Sparkles className="w-6 h-6" />
        </motion.button>

        {/* AI Panel */}
        <AnimatePresence>
          {isAiPanelOpen && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsAiPanelOpen(false)}
                className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
              />

              {/* Panel */}
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col"
              >
                {/* Panel Header */}
                <div className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white p-6">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                        <Sparkles className="w-6 h-6" />
                      </div>
                      <h2 className="text-xl font-bold">AI Assistant</h2>
                    </div>
                    <button
                      onClick={() => setIsAiPanelOpen(false)}
                      className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <p className="text-purple-100 text-sm">Your intelligent search companion</p>
                </div>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {aiMessages.length === 0 ? (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <Sparkles className="w-8 h-8 text-purple-600" />
                      </div>
                      <h3 className="text-lg font-semibold text-slate-800 mb-2">
                        How can I help you?
                      </h3>
                      <p className="text-slate-500 text-sm">
                        Ask me anything or get help refining your search
                      </p>
                      <div className="mt-6 space-y-2">
                        <button
                          onClick={() => setAiInput('What are the latest AI trends?')}
                          className="w-full text-left p-3 bg-slate-50 hover:bg-slate-100 rounded-lg text-sm text-slate-700 transition-colors"
                        >
                          💡 What are the latest AI trends?
                        </button>
                        <button
                          onClick={() => setAiInput('How do I search more effectively?')}
                          className="w-full text-left p-3 bg-slate-50 hover:bg-slate-100 rounded-lg text-sm text-slate-700 transition-colors"
                        >
                          🔍 How do I search more effectively?
                        </button>
                        <button
                          onClick={() => setAiInput('Suggest search terms for my topic')}
                          className="w-full text-left p-3 bg-slate-50 hover:bg-slate-100 rounded-lg text-sm text-slate-700 transition-colors"
                        >
                          ✨ Suggest search terms for my topic
                        </button>
                      </div>
                    </div>
                  ) : (
                    aiMessages.map((message, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[80%] p-4 rounded-2xl ${
                            message.role === 'user'
                              ? 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white'
                              : 'bg-slate-100 text-slate-800'
                          }`}
                        >
                          <p className="text-sm leading-relaxed">{message.content}</p>
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>

                {/* Input Area */}
                <div className="p-4 border-t border-slate-200 bg-slate-50">
                  <form onSubmit={handleAiChat} className="flex space-x-2">
                    <input
                      type="text"
                      value={aiInput}
                      onChange={(e) => setAiInput(e.target.value)}
                      placeholder="Ask me anything..."
                      className="flex-1 px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:border-purple-500 transition-colors"
                    />
                    <button
                      type="submit"
                      className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all duration-300 font-medium"
                    >
                      Send
                    </button>
                  </form>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Footer */}
        <footer className="fixed bottom-0 left-0 right-0 py-4 text-center text-sm text-slate-500 bg-gradient-to-t from-white/80 backdrop-blur-sm">
          <div className="flex items-center justify-center space-x-4">
            <span>© 2025 Hoopra Search</span>
            <span>•</span>
            <a href="#" className="hover:text-indigo-600 transition-colors">Privacy</a>
            <span>•</span>
            <a href="#" className="hover:text-indigo-600 transition-colors">Terms</a>
            <span>•</span>
            <a href="#" className="hover:text-indigo-600 transition-colors">About</a>
          </div>
        </footer>
      </div>
    </div>
  );
}
