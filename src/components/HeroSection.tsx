import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO, PROJECTS } from '../data/portfolioData';
import { ActiveSection } from '../types';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  Code2,
  Copy,
  Download,
  FileText,
  GraduationCap,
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
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const copyContactEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const nameParts = PERSONAL_INFO.name.split(' ');
  const firstName = nameParts[0] || 'Tushar';
  const lastName = nameParts[nameParts.length - 1] || 'Dewalkar';

  return (
    <section
      id="hero"
      className="relative z-10 min-h-[calc(100vh-4.5rem)] flex flex-col justify-between pt-8 pb-8 md:pt-14 md:pb-10"
    >
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Frosted Glass Hero Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            onMouseMove={handleCardMove}
            className="lg:col-span-7 luxury-glass-card luxury-spotlight rounded-3xl p-7 sm:p-10 space-y-5"
          >
            <p className="text-base sm:text-lg font-medium text-[var(--text-secondary)]">
              Hi, I&apos;m
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06] text-[var(--text-primary)]">
              {firstName}{' '}
              <span className="text-[var(--accent-gold)]">{lastName}</span>
            </h1>

            <div className="flex flex-wrap items-center gap-2.5 text-base sm:text-xl font-medium text-[var(--text-primary)]">
              <span>Analyst Trainee @</span>
              <span className="inline-flex items-center gap-2 font-semibold text-[#5b9eff]">
                <svg viewBox="0 0 28 24" className="w-6 h-5 shrink-0" aria-hidden="true">
                  <polygon points="8,2 20,2 14,12 2,12" fill="#38bdf8" opacity="0.9" />
                  <polygon points="14,12 26,12 20,22 8,22" fill="#2563eb" opacity="0.95" />
                </svg>
                <span>Cognizant</span>
              </span>
            </div>

            <div className="font-mono text-xs sm:text-sm tracking-[0.2em] text-[var(--text-secondary)] uppercase pt-0.5">
              Code &nbsp;&bull;&nbsp; Build &nbsp;&bull;&nbsp; Explore
            </div>

            <div className="space-y-2 max-w-xl">
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                Turning ideas into impactful solutions, one line of code at a time.
              </p>
              <p className="font-mono text-xs text-[var(--text-muted)]">
                Java · Spring Boot · TypeScript · Next.js · PostgreSQL · Azure &amp; AWS (Learning)
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                id="hero-view-work-btn"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold luxury-btn-primary luxury-sheen group"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>

              <a
                href="/Tushar_Dewalkar_Resume_ATS_2026.pdf"
                download="Tushar_Dewalkar_Resume_ATS_2026.pdf"
                id="hero-download-resume-btn"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-semibold luxury-btn-ghost"
              >
                <span>Download Resume</span>
                <Download className="w-4 h-4 text-[var(--accent-gold)]" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                id="hero-preview-resume-btn"
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--accent-gold)] transition-colors"
                title="Preview formatted CV"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Preview CV</span>
              </button>

              <button
                type="button"
                onClick={copyContactEmail}
                className="inline-flex items-center gap-1.5 px-3 py-3 rounded-full text-xs font-mono text-[var(--text-muted)] hover:text-[var(--accent-gold)] transition-colors"
                title="Copy email address"
              >
                {copiedEmail ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-[var(--status-emerald)]" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>{copiedEmail ? 'Copied!' : 'Email'}</span>
              </button>
            </div>
          </motion.div>

          {/* Right Factual Credentials Card (zero inflated metrics) */}
          <div className="lg:col-span-5 flex lg:justify-end">
            <motion.div
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: EASE }}
              onMouseMove={handleCardMove}
              className="w-full max-w-[275px] luxury-glass-card luxury-spotlight rounded-2xl p-5 sm:p-6 space-y-5 crest-float"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex items-center justify-center w-10 h-10 rounded-xl luxury-recessed text-[var(--accent-gold)] shrink-0">
                  <Briefcase className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-base font-bold text-[var(--text-primary)] leading-tight">
                    Cognizant ADM
                  </div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    Analyst Trainee · Sep 2026
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3.5 pt-4 border-t border-[var(--border-subtle)]">
                <div className="flex items-center justify-center w-10 h-10 rounded-xl luxury-recessed text-[var(--accent-gold)] shrink-0">
                  <Code2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-base font-bold text-[var(--text-primary)] leading-tight">
                    {PROJECTS.length} Builds
                  </div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    Java, Spring Boot &amp; Next.js
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3.5 pt-4 border-t border-[var(--border-subtle)]">
                <div className="flex items-center justify-center w-10 h-10 rounded-xl luxury-recessed text-[var(--accent-gold)] shrink-0">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-base font-bold text-[var(--text-primary)] leading-tight">
                    MCA ’26
                  </div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    8.8 CGPA · MIT Aurangabad
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Center Scroll Cue */}
      <div className="flex justify-center pt-6">
        <button
          type="button"
          onClick={() => onNavigate('about')}
          aria-label="Scroll down to About section"
          className="group flex flex-col items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--accent-gold)] transition-colors"
        >
          <span className="flex items-start justify-center w-6 h-10 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] backdrop-blur-md p-1.5">
            <span className="w-1 h-2 rounded-full bg-[var(--accent-gold)] animate-bounce" />
          </span>
          <span className="text-[11px] font-medium tracking-wide">Scroll Down</span>
          <ChevronDown className="w-3.5 h-3.5 opacity-70 group-hover:translate-y-0.5 transition-transform" />
        </button>
      </div>
    </section>
  );
};
