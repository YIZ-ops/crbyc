import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2, Sparkles, AlertCircle, Zap, ArrowRight, Terminal } from 'lucide-react';
import { createChatSession, sendMessageStream } from '../services/geminiService';
import { ChatMessage } from '../types';
import { Chat as GeminiChat } from "@google/genai";

const SUGGESTED_PROMPTS = [
  "分析加利福尼亚州的疫情趋势",
  "BQ.1 变异株的主要风险是什么？",
  "德克萨斯州的疫苗政策对 R0 的影响",
  "当前全美医疗资源压力如何？"
];

const Chat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '0',
      role: 'model',
      text: "您好。我是 EpiMind，您的传染病预测 AI 助手。我可以深度分析政策、基因组、空间及流行病学数据。\n\n请告诉我您想了解的区域或指标。",
      timestamp: new Date(),
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const chatSessionRef = useRef<GeminiChat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatSessionRef.current = createChatSession();
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (text: string = input) => {
    if (!text.trim() || !chatSessionRef.current || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    setError(null);

    const botMessageId = (Date.now() + 1).toString();
    setMessages(prev => [...prev, {
      id: botMessageId,
      role: 'model',
      text: '',
      timestamp: new Date()
    }]);

    try {
      const result = await sendMessageStream(chatSessionRef.current, userMessage.text);
      let fullText = '';
      
      for await (const chunk of result) {
        const chunkText = chunk.text || '';
        fullText += chunkText;
        setMessages(prev => prev.map(msg => 
          msg.id === botMessageId ? { ...msg, text: fullText } : msg
        ));
      }
    } catch (err) {
      console.error("Chat Error:", err);
      setError("连接预测模型失败，请重试。");
      setMessages(prev => prev.map(msg => 
        msg.id === botMessageId ? { ...msg, text: "处理您的请求时遇到错误。", isError: true } : msg
      ));
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#020617] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-500/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Header */}
      <div className="px-6 py-4 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 z-10 flex items-center justify-between sticky top-0">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="absolute inset-0 bg-teal-500 blur opacity-40 animate-pulse"></div>
            <div className="relative bg-slate-900 border border-teal-500/30 p-2 rounded-lg">
              <Sparkles className="w-5 h-5 text-teal-400" />
            </div>
          </div>
          <div>
            <h2 className="font-bold text-slate-100 flex items-center gap-2">
              疫情预测助手
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-teal-500/10 text-teal-400 border border-teal-500/20 font-mono">BETA</span>
            </h2>
            <p className="text-xs text-slate-400 font-medium">Powered by Gemini 2.5 Flash</p>
          </div>
        </div>
        {error && (
            <div className="flex items-center text-rose-300 text-xs bg-rose-950/40 px-3 py-1.5 rounded-full border border-rose-500/30 animate-in slide-in-from-top-2">
                <AlertCircle className="w-3.5 h-3.5 mr-2" />
                {error}
            </div>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-8 scroll-smooth custom-scrollbar">
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex items-start gap-4 max-w-4xl mx-auto group ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
          >
            <div className={`
              w-9 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-lg
              ${msg.role === 'user' 
                ? 'bg-gradient-to-br from-indigo-500 to-violet-600 text-white' 
                : 'bg-gradient-to-br from-teal-500 to-emerald-600 text-white'
              }
            `}>
              {msg.role === 'user' ? <User size={18} /> : <Bot size={18} />}
            </div>
            
            <div className={`
              max-w-[85%] md:max-w-[75%] rounded-2xl p-5 shadow-md text-sm md:text-base leading-relaxed relative
              ${msg.role === 'user' 
                ? 'bg-gradient-to-br from-slate-700/80 to-slate-800/80 text-white border border-slate-600/50 rounded-tr-none backdrop-blur-sm' 
                : 'bg-slate-900/80 text-slate-200 border border-slate-800/80 rounded-tl-none backdrop-blur-md shadow-inner'
              }
              ${msg.isError ? 'border-rose-500/50 bg-rose-950/20' : ''}
            `}>
               {msg.role === 'model' && (
                  <div className="absolute -top-5 left-0 text-[10px] text-slate-500 font-mono opacity-0 group-hover:opacity-100 transition-opacity">
                     EpiMind Response
                  </div>
               )}
              <div className="whitespace-pre-wrap font-sans">
                {msg.text}
              </div>
              {msg.text === '' && isLoading && (
                 <div className="flex items-center gap-1 h-6">
                    <div className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                    <div className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-bounce"></div>
                 </div>
              )}
            </div>
          </div>
        ))}
        
        {/* Empty State / Suggestions */}
        {messages.length === 1 && (
           <div className="max-w-2xl mx-auto mt-8 px-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <p className="text-slate-500 text-xs uppercase tracking-widest font-bold mb-4 text-center">提问建议</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                 {SUGGESTED_PROMPTS.map((prompt, idx) => (
                    <button 
                      key={idx}
                      onClick={() => handleSend(prompt)}
                      className="text-left p-3 rounded-xl bg-slate-800/40 hover:bg-slate-800 border border-slate-700/50 hover:border-teal-500/30 transition-all text-sm text-slate-300 hover:text-teal-300 flex items-center justify-between group"
                    >
                       <span>{prompt}</span>
                       <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0" />
                    </button>
                 ))}
              </div>
           </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 md:p-6 pb-8 bg-gradient-to-t from-slate-950 via-slate-950 to-transparent z-20">
        <div className="max-w-3xl mx-auto relative shadow-[0_0_50px_rgba(0,0,0,0.5)] rounded-2xl">
          <div className="absolute inset-0 bg-gradient-to-r from-teal-500/20 to-indigo-500/20 rounded-2xl blur opacity-20 pointer-events-none"></div>
          <div className="bg-slate-900/90 backdrop-blur-xl border border-slate-700/80 rounded-2xl flex items-end gap-2 p-2 focus-within:border-teal-500/40 focus-within:ring-1 focus-within:ring-teal-500/20 transition-all">
            <div className="p-2 text-slate-500">
               <Terminal className="w-5 h-5" />
            </div>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="输入指令以分析病毒传播模型..."
              className="flex-1 bg-transparent border-none focus:ring-0 text-slate-200 placeholder-slate-500 resize-none max-h-32 min-h-[44px] py-2.5 px-0 text-sm md:text-base"
              rows={1}
              disabled={isLoading}
            />
            <button
              onClick={() => handleSend()}
              disabled={!input.trim() || isLoading}
              className={`
                p-2.5 rounded-xl flex items-center justify-center transition-all duration-300
                ${!input.trim() || isLoading 
                  ? 'bg-slate-800 text-slate-600' 
                  : 'bg-teal-500 hover:bg-teal-400 text-slate-950 shadow-[0_0_15px_rgba(20,184,166,0.4)] hover:scale-105'
                }
              `}
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
            </button>
          </div>
        </div>
        <p className="text-center text-[10px] text-slate-600 mt-3 font-mono">
           EPI-MIND AI SYSTEM v2.5.0 // OUTPUT PROBABILISTIC
        </p>
      </div>
    </div>
  );
};

export default Chat;