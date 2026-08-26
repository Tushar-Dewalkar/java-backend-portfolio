import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, X, Minimize2, Maximize2, CornerDownLeft, Sparkles } from 'lucide-react';
import { PERSONAL_INFO, SKILL_CATEGORIES } from '../data/portfolioData';

interface TerminalDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (section: string) => void;
}

interface CommandLog {
  id: string;
  command: string;
  output: React.ReactNode;
  time: string;
}

export const TerminalDrawer: React.FC<TerminalDrawerProps> = ({ isOpen, onClose, onNavigate }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<CommandLog[]>([
    {
      id: 'init-1',
      command: 'systemctl status tsd-arch',
      output: (
        <div className="space-y-1 text-xs font-mono">
          <p className="text-emerald-400">● tsd-arch.service - Tushar Suresh Dewalkar Java Engine</p>
          <p className="text-slate-400">   Loaded: loaded (/etc/systemd/system/tsd-arch.service; enabled)</p>
          <p className="text-slate-400">   Active: <span className="text-emerald-400 font-bold">active (running)</span> since Jan 2026</p>
          <p className="text-slate-400">   Main PID: 8810 (java-spring-boot)</p>
          <p className="text-slate-300">   Tasks: 42 (limit: 4915)</p>
          <p className="text-[#89ceff]">Type <span className="text-white font-bold bg-slate-800 px-1 py-0.5 rounded">help</span> to view available interactive commands.</p>
        </div>
      ),
      time: '00:00:01'
    }
  ]);
  const [isExpanded, setIsExpanded] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  if (!isOpen) return null;

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim();
    if (!cmd) return;

    const lower = cmd.toLowerCase();
    const timeStr = new Date().toLocaleTimeString();
    let output: React.ReactNode = null;

    if (lower === 'clear' || lower === 'cls') {
      setHistory([]);
      setInput('');
      return;
    } else if (lower === 'help') {
      output = (
        <div className="space-y-1 text-xs font-mono text-slate-300">
          <p className="text-cyan-400 font-semibold">Available Shell Commands:</p>
          <p><span className="text-emerald-400 font-mono w-24 inline-block">about</span> : Display engineer profile & focus</p>
          <p><span className="text-emerald-400 font-mono w-24 inline-block">skills</span> : List technical stack breakdown</p>
          <p><span className="text-emerald-400 font-mono w-24 inline-block">projects</span> : Show active architecture builds</p>
          <p><span className="text-emerald-400 font-mono w-24 inline-block">curl</span> : Test mock API endpoints (e.g. <span className="text-amber-300">curl /api/v1/shops</span>)</p>
          <p><span className="text-emerald-400 font-mono w-24 inline-block">goto &lt;sec&gt;</span> : Jump directly (e.g. <span className="text-amber-300">goto shopkart</span>)</p>
          <p><span className="text-emerald-400 font-mono w-24 inline-block">contact</span> : Show secure contact gateway</p>
          <p><span className="text-emerald-400 font-mono w-24 inline-block">clear</span> : Clear console buffer</p>
          <p><span className="text-emerald-400 font-mono w-24 inline-block">exit</span> : Close interactive console</p>
        </div>
      );
    } else if (lower === 'about') {
      output = (
        <div className="text-xs font-mono space-y-1 text-slate-300">
          <p className="text-cyan-400 font-bold">{PERSONAL_INFO.name} ({PERSONAL_INFO.brandName})</p>
          <p className="text-slate-400">{PERSONAL_INFO.title} • {PERSONAL_INFO.location}</p>
          <p className="text-slate-300">{PERSONAL_INFO.bioSummary}</p>
          <p className="text-emerald-400 font-semibold">Degree: {PERSONAL_INFO.degree} (CGPA: {PERSONAL_INFO.cgpa})</p>
        </div>
      );
    } else if (lower === 'skills') {
      output = (
        <div className="space-y-2 text-xs font-mono">
          {SKILL_CATEGORIES.map((cat, i) => (
            <div key={i}>
              <span className="text-purple-400 font-semibold">[{cat.title}]</span>{' '}
              <span className="text-slate-300">{cat.skills.join(', ')}</span>
            </div>
          ))}
        </div>
      );
    } else if (lower.startsWith('curl')) {
      output = (
        <div className="text-xs font-mono space-y-1 bg-black/60 p-3 rounded border border-cyan-900/40">
          <p className="text-emerald-400">HTTP/1.1 200 OK</p>
          <p className="text-slate-400">Content-Type: application/json; charset=utf-8</p>
          <p className="text-slate-400">X-Powered-By: Spring Boot 3.2.0 JVM 21</p>
          <pre className="text-cyan-300 mt-2">
{`{
  "status": 200,
  "service": "ShopKart Core API",
  "nodes": ["db-master-01", "replica-02"],
  "timestamp": "${new Date().toISOString()}",
  "endpoints": ["/api/v1/shops", "/api/v1/orders", "/api/v1/categories"]
}`}
          </pre>
        </div>
      );
    } else if (lower === 'projects') {
      output = (
        <div className="text-xs font-mono space-y-2">
          <div className="p-2 bg-slate-900/60 rounded border border-slate-800">
            <span className="text-cyan-400 font-bold">1. ShopKart</span> - Service Booking Platform (Spring Boot, JPA, MySQL)
            <p className="text-slate-400 text-[11px] mt-0.5">Type <span className="text-amber-300">goto shopkart</span> to view case study.</p>
          </div>
          <div className="p-2 bg-slate-900/60 rounded border border-slate-800">
            <span className="text-cyan-400 font-bold">2. E-Commerce Web Application</span> - Responsive Web Engine
            <p className="text-slate-400 text-[11px] mt-0.5">Type <span className="text-amber-300">goto ecommerce</span> to view details.</p>
          </div>
        </div>
      );
    } else if (lower.startsWith('goto')) {
      const target = lower.replace('goto', '').trim();
      if (target.includes('shop') || target.includes('kart')) {
        onNavigate('shopkart-study');
        output = <p className="text-emerald-400 text-xs font-mono">Routing to ShopKart System Architecture Case Study...</p>;
      } else if (target.includes('ecom') || target.includes('cart')) {
        onNavigate('ecommerce-study');
        output = <p className="text-emerald-400 text-xs font-mono">Routing to E-Commerce Web Application Case Study...</p>;
      } else if (target.includes('skill')) {
        onNavigate('skills');
        output = <p className="text-emerald-400 text-xs font-mono">Navigating to Technical Arsenal...</p>;
      } else if (target.includes('exp')) {
        onNavigate('experience');
        output = <p className="text-emerald-400 text-xs font-mono">Navigating to Career Trajectory...</p>;
      } else if (target.includes('contact')) {
        onNavigate('contact');
        output = <p className="text-emerald-400 text-xs font-mono">Navigating to Contact Gateway...</p>;
      } else {
        onNavigate('home');
        output = <p className="text-emerald-400 text-xs font-mono">Navigating to Root Dashboard...</p>;
      }
    } else if (lower === 'contact') {
      output = (
        <div className="text-xs font-mono space-y-1">
          <p className="text-cyan-400 font-bold">Contact Protocol:</p>
          <p className="text-slate-300">Email: <span className="text-amber-300">{PERSONAL_INFO.email}</span></p>
          <p className="text-slate-300">Location: {PERSONAL_INFO.location}</p>
          <p className="text-slate-300">GitHub: {PERSONAL_INFO.github}</p>
        </div>
      );
    } else if (lower === 'exit' || lower === 'quit') {
      onClose();
      return;
    } else {
      output = (
        <p className="text-rose-400 text-xs font-mono">
          Command not recognized: <span className="font-bold">{cmd}</span>. Type <span className="text-cyan-300">help</span> for command directory.
        </p>
      );
    }

    setHistory(prev => [
      ...prev,
      {
        id: `cmd-${Date.now()}`,
        command: cmd,
        output,
        time: timeStr
      }
    ]);
    setInput('');
  };

  return (
    <div className={`fixed z-50 transition-all duration-300 shadow-2xl ${
      isExpanded 
        ? 'inset-4 md:inset-8 bg-[#0A0A0B]/95 rounded-xl border border-cyan-500/30' 
        : 'bottom-4 right-4 w-[92vw] sm:w-[480px] h-[400px] bg-[#0A0A0B]/95 rounded-xl border border-[#1E293B]'
    } flex flex-col backdrop-blur-xl overflow-hidden`}>
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#111113] border-b border-[#1E293B] select-none">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block"></span>
          </div>
          <div className="flex items-center gap-1 text-xs font-mono text-slate-300 ml-2">
            <TerminalIcon className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-semibold text-white">tsd-shell</span>
            <span className="text-slate-500">v2.4.0 (x86_64-java)</span>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1 text-slate-400 hover:text-white rounded hover:bg-slate-800"
            title={isExpanded ? 'Minimize' : 'Maximize'}
          >
            {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-rose-400 rounded hover:bg-slate-800"
            title="Close Console"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Terminal Output Stream */}
      <div className="flex-1 p-4 overflow-y-auto space-y-3 font-mono text-xs">
        {history.map(item => (
          <div key={item.id} className="space-y-1.5">
            <div className="flex items-center gap-2 text-slate-400">
              <span className="text-cyan-400 font-bold">visitor@tsd-arch:~$</span>
              <span className="text-white font-semibold">{item.command}</span>
              <span className="text-[10px] text-slate-600 ml-auto">{item.time}</span>
            </div>
            <div className="pl-4 text-slate-300 border-l border-slate-800">
              {item.output}
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input Line */}
      <form onSubmit={handleCommand} className="flex items-center gap-2 px-4 py-2.5 bg-[#111113] border-t border-[#1E293B]">
        <span className="text-cyan-400 font-mono text-xs font-bold">visitor@tsd-arch:~$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="type 'help', 'skills', 'goto shopkart'..."
          className="flex-1 bg-transparent border-none outline-none font-mono text-xs text-white placeholder:text-slate-600"
          id="terminal-cli-input"
        />
        <button
          type="submit"
          className="p-1 text-slate-400 hover:text-cyan-400 hover:bg-slate-800 rounded"
        >
          <CornerDownLeft className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
};
