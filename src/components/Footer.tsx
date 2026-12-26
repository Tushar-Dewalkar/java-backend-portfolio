import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Github, Linkedin, Mail, ArrowUp, Terminal } from 'lucide-react';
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
    <footer className="w-full bg-[var(--bg-canvas)] border-t border-[var(--border-subtle)] relative z-10 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-[var(--border-subtle)]">
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg luxury-card">
                <span className="font-display text-sm font-bold text-[var(--accent-gold)]">
                  {PERSONAL_INFO.shortName}
                </span>
              </div>
              <span className="font-display text-lg font-bold text-[var(--text-primary)]">
                {PERSONAL_INFO.name}
              </span>
            </div>
            <p className="text-xs text-[var(--text-secondary)] max-w-md leading-relaxed">
              {PERSONAL_INFO.bioSummary}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg luxury-recessed text-[11px] font-mono text-[var(--status-emerald)]">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--status-emerald)]" />
                PORTFOLIO · 2026
              </span>
              <button
                type="button"
                onClick={onOpenTerminal}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg luxury-btn-ghost text-[11px] font-mono"
              >
                <Terminal className="w-3 h-3 text-[var(--accent-gold)]" />
                CLI
              </button>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="text-xs font-mono uppercase tracking-wider text-[var(--accent-gold)]">
              Sections
            </div>
            <ul className="space-y-1.5 text-xs font-mono text-[var(--text-secondary)]">
              {(
                [
                  ['about', '01 · Executive Overview'],
                  ['skills', '02 · Technical Stack'],
                  ['experience', '03 · Experience & Education'],
                  ['projects', '04 · Selected Projects'],
                  ['certifications', '05 · Credentials'],
                  ['contact', '06 · Contact'],
                ] as [ActiveSection, string][]
              ).map(([id, label]) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(id)}
                    className="hover:text-[var(--accent-gold)] transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <div className="text-xs font-mono uppercase tracking-wider text-[var(--accent-gold)]">
              Direct Links
            </div>
            <div className="flex flex-col space-y-2 text-xs font-mono">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                <Github className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
                <span>github.com/Tushar-Dewalkar</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5 text-[var(--accent-royal)]" />
                <span>linkedin.com/in/tushar-dewalkar</span>
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
                <span>{PERSONAL_INFO.email}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[var(--text-muted)]">
          <div>
            © {new Date().getFullYear()} {PERSONAL_INFO.name}
          </div>
          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--accent-gold)] transition-colors"
            title="Return to top"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
