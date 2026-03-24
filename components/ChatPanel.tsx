"use client";

import React, { useState } from 'react';
import { Send, Sparkles, User, Bot, Command, Copy, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import { processAgentRequest, AgentResponse } from '@/lib/agent';

export const ChatPanel = ({ onApply, currentCode }: { onApply: (code: string) => void, currentCode: string }) => {
  const [messages, setMessages] = useState<any[]>([
    { role: 'assistant', text: 'Hello! I am your GSCode Agent. How can I help you build today?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;
    
    const userMsg = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const response = await processAgentRequest(input);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        text: response.text,
        suggestion: response.suggestion
      }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', text: 'Sorry, I encountered an error processing your request.' }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#0d0d0d]/80 backdrop-blur-xl border-l border-white/5">
      <div className="px-4 py-4 border-b border-white/5 flex items-center justify-between relative overflow-hidden">
        <div className="absolute inset-0 bg-purple-500/5 blur-2xl -z-10" />
        <div className="flex items-center gap-3">
          <div className="p-1.5 rounded-lg bg-purple-500/20 border border-purple-500/30">
            <Sparkles className="w-4 h-4 text-purple-400" />
          </div>
          <div>
            <div className="text-sm font-bold tracking-tight">GSCode Agent</div>
            <div className="flex items-center gap-1.5 mt-0.5">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[9px] text-muted-foreground font-semibold uppercase tracking-widest">Active</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 px-2 py-1 rounded-md bg-white/5 border border-white/10">
          <Command className="w-3 h-3 text-muted-foreground" />
          <span className="text-[10px] text-muted-foreground font-mono">L</span>
        </div>
      </div>


      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#0a0a0a]">
        <AnimatePresence>
          {messages.map((msg, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={idx}
              className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                msg.role === 'assistant' ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
              }`}>
                {msg.role === 'assistant' ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
              </div>
              <div className={`flex flex-col gap-1 max-w-[85%]`}>
                <div className={`px-3 py-2 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'assistant' ? 'bg-[#1a1a1a] text-gray-200 border border-white/5' : 'bg-purple-600 text-white'
                }`}>
                  {msg.text}
                </div>
                {msg.suggestion && (
                  <div className="mt-2 p-3 bg-[#0d0d0d] border border-border rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <div className="text-[10px] font-mono text-muted-foreground">{msg.suggestion.file}</div>
                      <div className="text-[10px] text-purple-400 font-semibold uppercase">Suggestion</div>
                    </div>
                    <div className="text-[11px] text-gray-400 mb-3 italic">"{msg.suggestion.description}"</div>
                    <button 
                      onClick={() => onApply(msg.suggestion.content)}
                      className="w-full py-1.5 bg-purple-600/20 hover:bg-purple-600/30 text-purple-400 text-xs font-semibold rounded-lg border border-purple-500/30 transition-all flex items-center justify-center gap-2"
                    >
                      <Check className="w-3 h-3" /> Apply Changes
                    </button>
                  </div>
                )}
                {msg.role === 'assistant' && !msg.suggestion && (
                  <div className="flex gap-2 mt-1">
                    <button className="text-[10px] text-muted-foreground hover:text-white flex items-center gap-1 transition-colors">
                      <Copy className="w-3 h-3" /> Copy
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
          {isTyping && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-purple-500/20 text-purple-400 border border-purple-500/30 flex items-center justify-center">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-[#1a1a1a] px-3 py-2 rounded-2xl flex gap-1 items-center">
                <div className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce" />
                <div className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                <div className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-4 border-t border-border bg-[#0d0d0d]">
        <div className="relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
            placeholder="Ask GSCode anything..."
            className="w-full bg-[#1a1a1a] border border-border rounded-xl px-4 py-3 pr-12 text-sm focus:outline-none focus:ring-1 focus:ring-purple-500/50 resize-none transition-all placeholder:text-muted-foreground"
            rows={2}
          />
          <button 
            onClick={handleSend}
            disabled={isTyping || !input.trim()}
            className="absolute right-3 bottom-3 p-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 disabled:opacity-50 disabled:cursor-not-allowed text-white transition-colors shadow-lg shadow-purple-500/20"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        <div className="mt-2 text-[10px] text-center text-muted-foreground">
          Agent is active. Try "create a button component"
        </div>
      </div>
    </div>
  );
};

