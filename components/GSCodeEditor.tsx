"use client";

import React, { useState } from 'react';
import Editor from '@monaco-editor/react';
import { Sidebar } from './Sidebar';
import { ChatPanel } from './ChatPanel';
import { FileCode, MessageSquare, Terminal, Settings, Sparkles, Command, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const GSCodeEditor = () => {
  const [code, setCode] = useState('// Welcome to GSCode\n\nfunction helloWorld() {\n  console.log("Hello, Agent!");\n}');
  const [activeFile, setActiveFile] = useState('page.tsx');
  const [showPalette, setShowPalette] = useState(false);
  const [search, setSearch] = useState('');

  const handleApply = (newCode: string) => {
    setCode(newCode);
  };

  // Handle Cmd+K
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setShowPalette(true);
      }
      if (e.key === 'Escape') setShowPalette(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="flex h-screen w-full bg-[#0a0a0a] text-foreground overflow-hidden font-sans selection:bg-purple-500/30">
      <AnimatePresence>
        {showPalette && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-start justify-center pt-[15vh]"
            onClick={() => setShowPalette(false)}
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: -20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: -20 }}
              className="w-full max-w-xl bg-[#111] border border-white/10 rounded-2xl shadow-2xl overflow-hidden glass"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center px-4 border-b border-white/5">
                <Search className="w-4 h-4 text-muted-foreground mr-3" />
                <input 
                  autoFocus
                  placeholder="Search files or run commands..."
                  className="w-full bg-transparent py-4 text-sm outline-none placeholder:text-muted-foreground text-white"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
                <div className="px-1.5 py-0.5 rounded border border-white/10 text-[10px] text-muted-foreground uppercase font-medium">ESC</div>
              </div>
              <div className="p-2 max-h-[40vh] overflow-y-auto">
                <div className="px-3 py-2 text-[10px] font-bold text-muted-foreground tracking-widest uppercase">Quick Actions</div>
                <div className="px-3 py-2.5 hover:bg-white/5 rounded-lg flex items-center justify-between cursor-pointer group transition-all">
                  <div className="flex items-center gap-3">
                    <div className="p-1.5 rounded-md bg-purple-500/10 border border-purple-500/20 group-hover:bg-purple-500/20 transition-colors">
                      <Sparkles className="w-4 h-4 text-purple-400" />
                    </div>
                    <span className="text-sm font-medium">Ask GSCode Agent...</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-[9px] text-muted-foreground font-sans">CMD</kbd>
                    <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-[9px] text-muted-foreground font-sans">L</kbd>
                  </div>
                </div>
                <div className="px-3 py-2.5 hover:bg-white/5 rounded-lg flex items-center justify-between cursor-pointer group transition-all">
                  <div className="flex items-center gap-3">
                    <div className="p-1.5 rounded-md bg-blue-500/10 border border-blue-500/20 group-hover:bg-blue-500/20 transition-colors">
                      <FileCode className="w-4 h-4 text-blue-400" />
                    </div>
                    <span className="text-sm font-medium">Create New File</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-[9px] text-muted-foreground font-sans">CMD</kbd>
                    <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-[9px] text-muted-foreground font-sans">N</kbd>
                  </div>
                </div>
              </div>
              <div className="px-4 py-3 bg-white/[0.02] border-t border-white/5 flex items-center gap-4">
                <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                  <kbd className="px-1 py-0.5 rounded bg-white/5 border border-white/10 font-sans">↑↓</kbd> to navigate
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                  <kbd className="px-1 py-0.5 rounded bg-white/5 border border-white/10 font-sans">↵</kbd> to select
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Activity Bar */}
      <div className="w-12 flex flex-col items-center py-4 border-r border-white/5 gap-6 bg-[#0d0d0d]/80 backdrop-blur-xl z-20">
        <div className="p-2 rounded-xl bg-purple-600/10 border border-purple-500/20 mb-4 shadow-lg shadow-purple-500/5">
          <Sparkles className="w-5 h-5 text-purple-400" />
        </div>
        <FileCode className="w-5 h-5 text-purple-400 cursor-pointer hover:text-white transition-colors" />
        <MessageSquare className="w-5 h-5 text-muted-foreground cursor-pointer hover:text-white transition-colors" />
        <Terminal className="w-5 h-5 text-muted-foreground cursor-pointer hover:text-white transition-colors" />
        <div className="mt-auto flex flex-col gap-4 items-center">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 p-[1px] cursor-pointer hover:scale-110 transition-transform">
            <div className="w-full h-full rounded-full bg-[#0a0a0a] flex items-center justify-center text-[10px] font-bold">GS</div>
          </div>
          <Settings className="w-5 h-5 text-muted-foreground cursor-pointer hover:text-white transition-colors" />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        <div className="w-64 border-r border-white/5 bg-[#0d0d0d]/50 backdrop-blur-md">
          <Sidebar activeFile={activeFile} onFileSelect={setActiveFile} />
        </div>
        
        <div className="flex-1 flex flex-col overflow-hidden relative">
          <div className="absolute inset-0 bg-purple-500/5 blur-[120px] pointer-events-none -z-10" />
          <div className="flex px-4 py-2.5 bg-[#0d0d0d]/80 backdrop-blur-sm border-b border-white/5 items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-2 py-1 rounded bg-white/5 border border-white/5">
                <FileCode className="w-3 h-3 text-purple-400" />
                <span className="text-[11px] font-medium text-gray-300">{activeFile}</span>
              </div>
              <div className="h-4 w-[1px] bg-white/10" />
              <div className="text-[10px] text-muted-foreground">TypeScript • UTF-8</div>
            </div>
          </div>
          <div className="flex-1 relative">
            <Editor
              height="100%"
              defaultLanguage="typescript"
              value={code}
              theme="vs-dark"
              options={{
                fontSize: 14,
                fontFamily: "'JetBrains Mono', monospace",
                minimap: { enabled: false },
                scrollBeyondLastLine: false,
                automaticLayout: true,
                padding: { top: 20 },
                lineNumbers: 'on',
                glyphMargin: false,
                folding: true,
                lineDecorationsWidth: 10,
                lineNumbersMinChars: 3,
                cursorBlinking: 'expand',
                cursorSmoothCaretAnimation: 'on',
                smoothScrolling: true,
                contextmenu: false,
                renderLineHighlight: 'all',
              }}
              onChange={(value) => setCode(value || '')}
            />
          </div>
          <div className="h-48 border-t border-white/5 bg-[#0d0d0d]/90 backdrop-blur-md p-4 font-mono text-sm overflow-y-auto relative">
            <div className="absolute top-0 right-0 p-4 opacity-20 pointer-events-none">
              <Terminal className="w-24 h-24 text-white" />
            </div>
            <div className="text-[10px] text-muted-foreground mb-3 flex items-center justify-between uppercase tracking-widest font-bold">
              <div className="flex items-center gap-2">
                <Terminal className="w-3 h-3" /> DEBUG CONSOLE
              </div>
              <div className="flex gap-4">
                <span>Output</span>
                <span>Terminal</span>
                <span>Ports</span>
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex gap-2">
                <span className="text-purple-400 inline-block w-4">➜</span>
                <span className="text-gray-400">gscode</span>
                <span className="text-white">--version</span>
              </div>
              <div className="text-gray-500">GSCode AI Engine v1.0.0-beta.1</div>
              <div className="text-green-400 font-bold">● System: Ready</div>
              <div className="text-blue-400">● Agent: Listening on port 3001</div>
              <div className="text-purple-400 mt-2">✨ GSCode is powered by Gemini Agentic Reasoning</div>
            </div>
          </div>
        </div>

        <div className="w-[400px]">
          <ChatPanel onApply={handleApply} currentCode={code} />
        </div>
      </div>
    </div>
  );
};


