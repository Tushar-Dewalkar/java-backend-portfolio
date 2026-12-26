import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { HERO_SPECIALTIES, PERSONAL_INFO } from '../data/portfolioData';
import { ActiveSection } from '../types';
import {
  ArrowRight,
  Download,
  Mail,
  Terminal,
  Server,
  CheckCircle2,
  Copy,
  Sparkles,
  Pause,
  Play,
} from 'lucide-react';

interface HeroSectionProps {
  onNavigate: (section: ActiveSection) => void;
  onOpenResume: () => void;
  onOpenTerminal: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigate,
  onOpenResume,
  onOpenTerminal,
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [specialtyIdx, setSpecialtyIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setSpecialtyIdx((i) => (i + 1) % HERO_SPECIALTIES.length);
    }, 3400);
    return () => clearInterval(timer);
  }, [paused]);

  const copyContactEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section className="relative z-10 pt-12 pb-20 md:pt-20 md:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Editorial Hero */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full luxury-recessed">
                <Sparkles className="w-3.5 h-3.5 text-[var(--accent-gold)]" aria-hidden="true" />
                <span className="font-mono text-[11px] text-[var(--accent-gold)] tracking-[0.14em] uppercase font-semibold">
                  {PERSONAL_INFO.headlineTag}
                </span>
              </div>

              {/* Rotating Specialty Pill with Accessible Pause Control */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full luxury-card text-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--status-emerald)]" />
                <div className="min-w-[215px] overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={specialtyIdx}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25, ease: EASE }}
                      className="block font-mono text-[11px] text-[var(--text-secondary)] truncate"
                    >
                      {HERO_SPECIALTIES[specialtyIdx]}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? 'Play specialty ticker' : 'Pause specialty ticker'}
                  title={paused ? 'Resume' : 'Pause'}
                  className="p-0.5 rounded text-[var(--text-muted)] hover:text-[var(--accent-gold)] transition-colors"
                >
                  {paused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[var(--text-primary)] tracking-tight leading-[1.06]"
              >
                {PERSONAL_INFO.name}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16, ease: EASE }}
                className="text-lg sm:text-xl font-medium text-[var(--accent-royal)] leading-snug max-w-2xl"
              >
                {PERSONAL_INFO.tagline}
              </motion.p>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: EASE }}
              className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl"
            >
              {PERSONAL_INFO.bioSummary}{' '}
              <span className="text-[var(--text-muted)]">{PERSONAL_INFO.mcaHighlight}</span>
            </motion.p>

            {/* Key Credentials Strip */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28, ease: EASE }}
              className="flex flex-wrap gap-2.5 pt-1 font-mono text-xs"
            >
              <span className="px-3 py-1.5 rounded-lg luxury-chip flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[var(--status-emerald)]" />
                Analyst Trainee · Cognizant (ADM)
              </span>
              <span className="px-3 py-1.5 rounded-lg luxury-chip flex items-center gap-2">
                <span className="text-[var(--accent-gold)]">◆</span>
                Java · Spring Boot · Next.js · PostgreSQL
              </span>
              <span className="px-3 py-1.5 rounded-lg luxury-chip flex items-center gap-2">
                <span className="text-[var(--accent-royal)]">◎</span>
                {PERSONAL_INFO.location}
              </span>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.34, ease: EASE }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                id="hero-view-work-btn"
                className="flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-semibold luxury-btn-primary luxury-sheen group"
              >
                <span>Explore Selected Work</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </button>

              <button
                type="button"
                onClick={onOpenResume}
                id="hero-download-resume-btn"
                className="flex items-center gap-2 px-4 py-3 rounded-xl text-xs font-semibold luxury-btn-ghost"
              >
                <Download className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
                <span>View Resume</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                id="hero-connect-btn"
                className="flex items-center gap-2 px-4 py-3 rounded-xl text-xs font-semibold luxury-btn-ghost"
              >
                <Mail className="w-3.5 h-3.5 text-[var(--accent-royal)]" />
                <span>Get in Touch</span>
              </button>
            </motion.div>
          </motion.div>

          {/* Right Sovereign Profile Specification Card */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.18, ease: EASE }}
            whileHover={{ y: -4 }}
            className="lg:col-span-5 crest-float"
          >
            <div
              onMouseMove={handleCardMove}
              className="luxury-card luxury-spotlight rounded-2xl p-6 space-y-4"
            >
              <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-gold)]" />
                  <span className="font-mono text-xs font-semibold text-[var(--text-primary)] uppercase tracking-wider">
                    ENGINEER_PROFILE.JSON
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onOpenTerminal}
                  className="flex items-center gap-1 text-[11px] font-mono text-[var(--accent-gold)] hover:underline"
                >
                  <Terminal className="w-3 h-3" />
                  <span>tsd-cli</span>
                </button>
              </div>

              <div className="luxury-code-panel p-4 rounded-xl font-mono text-xs leading-relaxed">
                <div className="flex items-center justify-between text-slate-400 pb-2 mb-2.5 border-b border-slate-800 text-[10px]">
                  <span>// Verified Career Snapshot</span>
                  <span className="text-emerald-400">2026 ACTIVE</span>
                </div>
                <div className="space-y-1 text-slate-200">
                  <p>
                    <span className="text-[#e2be67]">"engineer"</span>:{' '}
                    <span className="text-sky-300">"{PERSONAL_INFO.name}"</span>,
                  </p>
                  <p>
                    <span className="text-[#e2be67]">"currentRole"</span>:{' '}
                    <span className="text-sky-300">"Analyst Trainee · Cognizant"</span>,
                  </p>
                  <p>
                    <span className="text-[#e2be67]">"education"</span>:{' '}
                    <span className="text-sky-300">"MCA ’26 (MIT Aurangabad)"</span>,
                  </p>
                  <p>
                    <span className="text-[#e2be67]">"flagshipBuild"</span>:{' '}
                    <span className="text-emerald-300">"Faceless Shorts Studio"</span>,
                  </p>
                  <p>
                    <span className="text-[#e2be67]">"coreStack"</span>: [
                  </p>
                  <p className="pl-4 text-amber-200">
                    "Java", "Spring Boot", "TypeScript", "Next.js", "PostgreSQL"
                  </p>
                  <p>],</p>
                  <p>
                    <span className="text-[#e2be67]">"cloudFocus"</span>:{' '}
                    <span className="text-sky-300">"Azure & AWS (Foundations)"</span>
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs font-mono">
                <div className="text-[var(--text-muted)] flex items-center gap-1.5">
                  <Server className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
                  <span>Pune, India</span>
                </div>
                <button
                  type="button"
                  onClick={copyContactEmail}
                  className="flex items-center gap-1.5 text-[11px] text-[var(--text-secondary)] hover:text-[var(--accent-gold)] transition-colors"
                  title="Copy email address"
                >
                  {copiedEmail ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-[var(--status-emerald)]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copiedEmail ? 'Email Copied' : 'Copy Email'}</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
