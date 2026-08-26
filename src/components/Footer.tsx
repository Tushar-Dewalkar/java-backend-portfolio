import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Github, Linkedin, Mail, Twitter, ArrowUp, Terminal, ShieldCheck, Heart } from 'lucide-react';
import { ActiveSection } from '../types';

interface FooterProps {
  onNavigate: (section: ActiveSection) => void;
  onOpenTerminal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenTerminal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#0A0A0B] border-t border-[#1E293B] relative z-10 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-[#1E293B]">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center justify-center w-7 h-7 rounded bg-[#111113] border border-[#1E293B]">
                <span className="font-mono text-xs font-bold text-[#89ceff]">{PERSONAL_INFO.shortName}</span>
              </div>
              <span className="font-mono text-sm font-semibold tracking-wider text-white">
                {PERSONAL_INFO.name}
              </span>
            </div>
            <p className="text-xs text-slate-400 max-w-md leading-relaxed font-sans">
              {PERSONAL_INFO.bioSummary}
            </p>
            <div className="flex items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#111113] border border-emerald-900/40 text-[11px] font-mono text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                SYSTEMS_ONLINE (JVM 21)
              </span>
              <button
                onClick={onOpenTerminal}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#111113] border border-[#1E293B] text-[11px] font-mono text-cyan-400 hover:border-cyan-500/40 transition-colors"
              >
                <Terminal className="w-3 h-3" />
                CLI
              </button>
            </div>
          </div>

          {/* Quick Index */}
          <div className="space-y-2.5">
            <div className="text-xs font-mono uppercase tracking-wider text-[#89ceff]">Architecture Index</div>
            <ul className="space-y-1.5 text-xs font-mono text-slate-400">
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-white hover:underline transition-colors">
                  01. About & Focus
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('skills')} className="hover:text-white hover:underline transition-colors">
                  02. Technical Arsenal
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('experience')} className="hover:text-white hover:underline transition-colors">
                  03. Career Trajectory
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('projects')} className="hover:text-white hover:underline transition-colors">
                  04. Project Log
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('certifications')} className="hover:text-white hover:underline transition-colors">
                  05. Certifications
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-white hover:underline transition-colors">
                  06. Contact Gateway
                </button>
              </li>
            </ul>
          </div>

          {/* Connect Links */}
          <div className="space-y-2.5">
            <div className="text-xs font-mono uppercase tracking-wider text-[#89ceff]">Network Interfaces</div>
            <div className="flex flex-col space-y-2 text-xs font-mono">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
              >
                <Github className="w-3.5 h-3.5 text-[#0EA5E9]" />
                <span>github.com/Tushar-Dewalkar</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5 text-[#0EA5E9]" />
                <span>linkedin.com/in/tushardewalkar</span>
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#0EA5E9]" />
                <span>{PERSONAL_INFO.email}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <div>
            © {new Date().getFullYear()} {PERSONAL_INFO.name}. Engineered for robust backend performance.
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[11px] text-slate-600">LATENCY: 12ms</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 text-slate-400 hover:text-[#0EA5E9] transition-colors"
              title="Return to top"
            >
              <span>TOP</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
