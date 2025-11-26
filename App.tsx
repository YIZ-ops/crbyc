import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation, Link } from 'react-router-dom';
import { LayoutDashboard, MessageSquareText, Database, Activity, Sparkles } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import Chat from './pages/Chat';
import DataManagement from './pages/DataManagement';

const Sidebar = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="w-20 lg:w-52 bg-slate-950/80 backdrop-blur-xl border-r border-slate-800/60 flex flex-col h-full transition-all duration-300 relative z-30 shadow-2xl">
      <div className="h-20 flex items-center justify-center lg:justify-start lg:px-8 border-b border-slate-800/60 bg-slate-900/50">
        <div className="relative">
          <Activity className="w-8 h-8 text-teal-400 animate-pulse" />
          <div className="absolute inset-0 bg-teal-500 blur-xl opacity-20"></div>
        </div>
        <div className="ml-4 hidden lg:block">
          <span className="font-bold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-teal-200 to-teal-500 tracking-wide font-sans">EpiMind</span>
          <div className="text-[10px] text-slate-500 uppercase tracking-[0.2em] mt-1">Disease Intelligence</div>
        </div>
      </div>
      
      <nav className="flex-1 py-8 flex flex-col gap-3 px-4">
        {[
          { path: '/', icon: LayoutDashboard, label: '态势感知大屏' },
          { path: '/chat', icon: MessageSquareText, label: 'AI 预测助手' },
          { path: '/data', icon: Database, label: '核心数据资产' }
        ].map((item) => (
          <Link 
            key={item.path}
            to={item.path} 
            className={`
              relative flex items-center p-4 rounded-xl transition-all duration-300 group overflow-hidden
              ${isActive(item.path) 
                ? 'bg-gradient-to-r from-teal-900/40 to-slate-900/0 text-teal-300 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
              }
            `}
          >
            {isActive(item.path) && (
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-teal-500 shadow-[0_0_15px_rgba(20,184,166,0.7)]"></div>
            )}
            <item.icon className={`w-5 h-5 shrink-0 transition-transform duration-300 ${isActive(item.path) ? 'scale-110 text-teal-400' : 'group-hover:scale-105'}`} />
            <span className="ml-4 font-medium hidden lg:block tracking-wide text-sm">{item.label}</span>
            {isActive(item.path) && <Sparkles className="ml-auto w-4 h-4 text-teal-500/50 hidden lg:block animate-pulse" />}
          </Link>
        ))}
      </nav>

      <div className="p-6 border-t border-slate-800/60 hidden lg:block bg-gradient-to-t from-slate-900/80 to-transparent">
        <div className="bg-slate-900/80 rounded-lg p-4 border border-slate-800 shadow-inner">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-400">系统状态</span>
            <span className="flex items-center text-xs text-emerald-400 font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.6)]"></span>
              运转正常
            </span>
          </div>
          <div className="text-[10px] text-slate-600 font-mono">
            Model: Gemini-2.5-Flash
            <br/>
            Latency: 24ms
          </div>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="flex h-screen bg-[#020617] text-slate-100 overflow-hidden font-sans selection:bg-teal-500/30 selection:text-teal-200">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none z-0"></div>
        <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-teal-900/10 to-transparent pointer-events-none z-0"></div>
        <Sidebar />
        <main className="flex-1 overflow-auto relative z-10 flex flex-col">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/data" element={<DataManagement />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  );
};

export default App;