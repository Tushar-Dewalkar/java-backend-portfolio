import React from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO, FOCUS_AREAS, METHODOLOGY_STEPS } from '../data/portfolioData';
import {
  Bike,
  Clapperboard,
  Code,
  Cpu,
  Database,
  Gamepad2,
  MapPin,
  Mountain,
  Network,
  Server,
  Shield,
} from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1] as const;

const INTERESTS = [
  { label: 'Trekking', icon: Mountain },
  { label: 'Bike Rides', icon: Bike },
  { label: 'Movies', icon: Clapperboard },
  { label: 'Gaming', icon: Gamepad2 },
] as const;

export const AboutSection: React.FC = () => {
  const getFocusIcon = (iconName: string) => {
    const cls = 'w-5 h-5 text-[var(--accent-gold)]';
    switch (iconName) {
      case 'dns':
        return <Server className={cls} />;
      case 'api':
        return <Network className={cls} />;
      case 'database':
        return <Database className={cls} />;
      case 'code_blocks':
        return <Code className={cls} />;
      case 'security':
        return <Shield className={cls} />;
      case 'account_tree':
        return <Cpu className={cls} />;
      default:
        return <Server className={cls} />;
    }
  };

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section id="about" className="relative z-10 py-16 border-t border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section 01: About Me — A Quick Glimpse (matched to visual reference) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.42, ease: EASE }}
          className="space-y-6"
        >
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs font-semibold text-[var(--accent-gold)] tracking-[0.16em] uppercase">
              About Me
            </span>
            <div className="luxury-gold-rule flex-1" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Narrative + Interest Tiles */}
            <div className="lg:col-span-5 space-y-5">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)] tracking-tight">
                A Quick Glimpse
              </h2>

              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                I&apos;m a passionate software engineer (MCA ’26, 8.8 CGPA) currently working at{' '}
                <strong className="text-[var(--text-primary)] font-semibold">Cognizant</strong> as an
                Analyst Trainee in Pune. I love building scalable Java &amp; TypeScript systems,
                exploring Azure &amp; AWS cloud foundations, and pushing my engineering craft beyond
                limits.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-2.5 pt-1">
                {INTERESTS.map(({ label, icon: Icon }) => (
                  <div
                    key={label}
                    className="luxury-glass-card rounded-xl px-3 py-3 flex flex-col items-center justify-center gap-1.5 text-center"
                  >
                    <Icon className="w-4 h-4 text-[var(--accent-gold)]" aria-hidden="true" />
                    <span className="text-[11px] font-medium text-[var(--text-secondary)]">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Center Mountain Sunrise Portrait */}
            <div className="lg:col-span-4">
              <div className="luxury-glass-card rounded-2xl p-1.5 overflow-hidden border-[var(--border-strong)]">
                <img
                  src="/images/about-mountain.jpg"
                  alt="Tushar overlooking misty mountain valleys at golden sunrise"
                  className="w-full h-60 sm:h-64 object-cover rounded-xl"
                />
              </div>
            </div>

            {/* Right Executive Dossier Card */}
            <div
              onMouseMove={handleCardMove}
              className="lg:col-span-3 luxury-glass-card luxury-spotlight rounded-2xl p-5 space-y-3.5"
            >
              <div className="flex items-center gap-2 text-xs font-mono text-[var(--accent-gold)] uppercase tracking-wider pb-2 border-b border-[var(--border-subtle)]">
                <MapPin className="w-3.5 h-3.5" />
                <span>Dossier Summary</span>
              </div>
              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between gap-2 py-1.5 border-b border-[var(--border-subtle)]">
                  <span className="text-[var(--text-muted)] font-mono">Role</span>
                  <span className="text-[var(--text-primary)] font-semibold text-right">
                    Analyst Trainee · Cognizant
                  </span>
                </div>
                <div className="flex justify-between gap-2 py-1.5 border-b border-[var(--border-subtle)]">
                  <span className="text-[var(--text-muted)] font-mono">Degree</span>
                  <span className="text-[var(--text-primary)] font-medium text-right">
                    MCA ’26 (8.8 CGPA)
                  </span>
                </div>
                <div className="flex justify-between gap-2 py-1.5 border-b border-[var(--border-subtle)]">
                  <span className="text-[var(--text-muted)] font-mono">Stack</span>
                  <span className="text-[var(--text-primary)] font-medium text-right">
                    Java · TS · Next.js · SQL
                  </span>
                </div>
                <div className="flex justify-between gap-2 py-1">
                  <span className="text-[var(--text-muted)] font-mono">Cloud</span>
                  <span className="text-[var(--status-emerald)] font-semibold text-right">
                    Azure &amp; AWS (Foundations)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Core Focus Grid */}
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs font-semibold text-[var(--accent-gold)] tracking-[0.16em] uppercase">
              Core Engineering Pillars
            </span>
            <div className="luxury-gold-rule flex-1" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FOCUS_AREAS.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.36, delay: idx * 0.04, ease: EASE }}
                whileHover={{ y: -4 }}
                onMouseMove={handleCardMove}
                className="luxury-card luxury-spotlight rounded-2xl p-6 space-y-3 group"
              >
                <div className="flex items-center justify-between">
                  <div className="p-2.5 rounded-xl luxury-recessed group-hover:border-[var(--accent-gold)] transition-colors">
                    {getFocusIcon(item.icon)}
                  </div>
                  <span className="font-mono text-[10px] text-[var(--text-muted)]">0{idx + 1}</span>
                </div>
                <h3 className="text-base font-semibold text-[var(--text-primary)] tracking-tight">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Methodology */}
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs font-semibold text-[var(--accent-gold)] tracking-[0.16em] uppercase">
              Engineering Approach
            </span>
            <div className="luxury-gold-rule flex-1" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {METHODOLOGY_STEPS.map((step, idx) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.34, delay: idx * 0.04, ease: EASE }}
                whileHover={{ y: -3 }}
                className="luxury-card rounded-2xl p-5 space-y-2"
              >
                <div className="font-serif-accent text-3xl font-bold text-[var(--accent-gold)] select-none">
                  {step.step}
                </div>
                <h4 className="text-sm font-semibold text-[var(--text-primary)]">{step.title}</h4>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
