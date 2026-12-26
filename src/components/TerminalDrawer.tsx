import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, X, Minimize2, Maximize2, CornerDownLeft } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS, SKILL_CATEGORIES } from '../data/portfolioData';
import { ActiveSection } from '../types';

interface TerminalDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (section: ActiveSection) => void;
}

interface CommandLog {
  id: string;
  command: string;
  output: React.ReactNode;
  time: string;
}

export const TerminalDrawer: React.FC<TerminalDrawerProps> = ({
  isOpen,
  onClose,
  onNavigate,
}) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<CommandLog[]>([
    {
      id: 'init-1',
      command: 'status tsd-portfolio',
      output: (
        <div className="space-y-1 text-xs font-mono">
          <p className="text-emerald-400">● {PERSONAL_INFO.name} — Portfolio CLI</p>
          <p className="text-slate-400">   Role: Analyst Trainee at Cognizant (ADM) · MCA ’26</p>
          <p className="text-slate-400">   Location: {PERSONAL_INFO.location}</p>
          <p className="text-[#e2be67]">
            Type <span className="text-white font-bold bg-slate-800 px-1 py-0.5 rounded">help</span>{' '}
            for interactive commands.
          </p>
        </div>
      ),
      time: 'ready',
    },
  ]);
  const [isExpanded, setIsExpanded] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 120);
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
          <p className="text-[#e2be67] font-semibold">Available Commands:</p>
          <p>
            <span className="text-emerald-400 w-24 inline-block">about</span> : Engineer snapshot
          </p>
          <p>
            <span className="text-emerald-400 w-24 inline-block">skills</span> : Technical stack
          </p>
          <p>
            <span className="text-emerald-400 w-24 inline-block">projects</span> : Shipped projects
          </p>
          <p>
            <span className="text-emerald-400 w-24 inline-block">goto &lt;sec&gt;</span> : Jump
            (about, skills, experience, projects, shopkart, ecommerce, contact)
          </p>
          <p>
            <span className="text-emerald-400 w-24 inline-block">contact</span> : Email &amp; links
          </p>
          <p>
            <span className="text-emerald-400 w-24 inline-block">clear / exit</span> : Clear or
            close
          </p>
        </div>
      );
    } else if (lower === 'about') {
      output = (
        <div className="text-xs font-mono space-y-1 text-slate-300">
          <p className="text-[#e2be67] font-bold">{PERSONAL_INFO.name}</p>
          <p className="text-slate-400">
            {PERSONAL_INFO.title} · {PERSONAL_INFO.location}
          </p>
          <p>{PERSONAL_INFO.bioSummary}</p>
        </div>
      );
    } else if (lower === 'skills') {
      output = (
        <div className="space-y-2 text-xs font-mono">
          {SKILL_CATEGORIES.map((cat, i) => (
            <div key={i}>
              <span className="text-[#e2be67] font-semibold">[{cat.title}]</span>{' '}
              <span className="text-slate-300">{cat.skills.join(', ')}</span>
            </div>
          ))}
        </div>
      );
    } else if (lower === 'projects') {
      output = (
        <div className="text-xs font-mono space-y-2">
          {PROJECTS.map((p, i) => (
            <div key={p.id} className="p-2 bg-slate-900/60 rounded border border-slate-800">
              <span className="text-[#e2be67] font-bold">
                {i + 1}. {p.title}
              </span>{' '}
              — <span className="text-slate-300">{p.subtitle}</span>
              {p.liveUrl && <p className="text-sky-300 text-[11px] mt-0.5">{p.liveUrl}</p>}
            </div>
          ))}
        </div>
      );
    } else if (lower.startsWith('goto')) {
      const target = lower.replace('goto', '').trim();
      if (target.includes('shop')) {
        onNavigate('shopkart-study');
        output = <p className="text-emerald-400 text-xs font-mono">Opening ShopKart Case Study...</p>;
      } else if (target.includes('ecom') || target.includes('beats')) {
        onNavigate('ecommerce-study');
        output = <p className="text-emerald-400 text-xs font-mono">Opening E-Commerce Case Study...</p>;
      } else if (target.includes('skill')) {
        onNavigate('skills');
        output = <p className="text-emerald-400 text-xs font-mono">Scrolling to Skills...</p>;
      } else if (target.includes('exp')) {
        onNavigate('experience');
        output = <p className="text-emerald-400 text-xs font-mono">Scrolling to Experience...</p>;
      } else if (target.includes('proj')) {
        onNavigate('projects');
        output = <p className="text-emerald-400 text-xs font-mono">Scrolling to Projects...</p>;
      } else if (target.includes('contact')) {
        onNavigate('contact');
        output = <p className="text-emerald-400 text-xs font-mono">Scrolling to Contact...</p>;
      } else if (target.includes('about')) {
        onNavigate('about');
        output = <p className="text-emerald-400 text-xs font-mono">Scrolling to About...</p>;
      } else {
        onNavigate('home');
        output = <p className="text-emerald-400 text-xs font-mono">Returning Home...</p>;
      }
    } else if (lower === 'contact') {
      output = (
        <div className="text-xs font-mono space-y-1 text-slate-300">
          <p>Email: {PERSONAL_INFO.email}</p>
          <p>GitHub: {PERSONAL_INFO.github}</p>
          <p>LinkedIn: {PERSONAL_INFO.linkedin}</p>
        </div>
      );
    } else if (lower === 'exit' || lower === 'quit') {
      onClose();
      return;
    } else {
      output = (
        <p className="text-rose-400 text-xs font-mono">
          Unknown command: <span className="font-bold">{cmd}</span>. Type{' '}
          <span className="text-[#e2be67]">help</span>.
        </p>
      );
    }

    setHistory((prev) => [
      ...prev,
      { id: `cmd-${Date.now()}`, command: cmd, output, time: timeStr },
    ]);
    setInput('');
  };

  return (
    <div
      className={`fixed z-50 transition-all duration-300 shadow-2xl luxury-code-panel ${
        isExpanded
          ? 'inset-4 md:inset-8 rounded-2xl'
          : 'bottom-4 right-4 w-[92vw] sm:w-[480px] h-[400px] rounded-2xl'
      } flex flex-col overflow-hidden`}
    >
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#111520] border-b border-slate-800 select-none">
        <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
          <TerminalIcon className="w-3.5 h-3.5 text-[#e2be67]" />
          <span className="font-semibold text-white">tsd-shell</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            aria-label={isExpanded ? 'Minimize terminal' : 'Maximize terminal'}
            className="p-1 text-slate-400 hover:text-white rounded hover:bg-slate-800"
          >
            {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close terminal"
            className="p-1 text-slate-400 hover:text-rose-400 rounded hover:bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex-1 p-4 overflow-y-auto space-y-3 font-mono text-xs">
        {history.map((item) => (
          <div key={item.id} className="space-y-1.5">
            <div className="flex items-center gap-2 text-slate-400">
              <span className="text-[#e2be67] font-bold">tsd:~$</span>
              <span className="text-white font-semibold">{item.command}</span>
              <span className="text-[10px] text-slate-500 ml-auto">{item.time}</span>
            </div>
            <div className="pl-4 text-slate-300 border-l border-slate-800">{item.output}</div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <form
        onSubmit={handleCommand}
        className="flex items-center gap-2 px-4 py-2.5 bg-[#111520] border-t border-slate-800"
      >
        <span className="text-[#e2be67] font-mono text-xs font-bold">tsd:~$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="type 'help', 'projects', 'goto shopkart'..."
          className="flex-1 bg-transparent border-none outline-none font-mono text-xs text-white placeholder:text-slate-500"
          id="terminal-cli-input"
        />
        <button
          type="submit"
          aria-label="Run command"
          className="p-1 text-slate-400 hover:text-[#e2be67] hover:bg-slate-800 rounded"
        >
          <CornerDownLeft className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
};
