import React from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO, FOCUS_AREAS, METHODOLOGY_STEPS } from '../data/portfolioData';
import { Server, Cpu, Database, Code, Shield, Network, MapPin } from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1] as const;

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
        {/* Section 01: Executive Profile */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.38, ease: EASE }}
          className="space-y-6"
        >
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs font-semibold text-[var(--accent-gold)] tracking-[0.16em] uppercase">
              01 · Executive Overview
            </span>
            <div className="luxury-gold-rule flex-1" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              <p>
                I am an{' '}
                <strong className="text-[var(--text-primary)] font-semibold">
                  Analyst Trainee at Cognizant
                </strong>{' '}
                (ADM unit, Pune) and a{' '}
                <strong className="text-[var(--text-primary)] font-semibold">
                  Master of Computer Applications (MCA ’26)
                </strong>{' '}
                graduate from MIT Aurangabad. In my day-to-day enterprise role I focus on
                application stability, issue analysis, and production reliability.
              </p>
              <p>
                Across hands-on engineering work, I build full-stack web applications and backend
                systems using{' '}
                <strong className="text-[var(--accent-royal)] font-semibold">
                  Java, Spring Boot, TypeScript, Next.js, and PostgreSQL
                </strong>{' '}
                — including{' '}
                <strong className="text-[var(--text-primary)]">Faceless Shorts Studio</strong> (an
                end-to-end URL-to-video platform with atomic{' '}
                <code className="text-xs px-1.5 py-0.5 rounded luxury-recessed">SKIP LOCKED</code>{' '}
                queues and automated FFmpeg QA),{' '}
                <strong className="text-[var(--text-primary)]">Lumina CRM</strong>, and{' '}
                <strong className="text-[var(--text-primary)]">ShopKart</strong>.
              </p>
              <p>
                I am also actively strengthening my cloud foundations across{' '}
                <strong className="text-[var(--text-primary)]">Microsoft Azure and AWS</strong>{' '}
                alongside modern serverless deployment workflows.
              </p>
            </div>

            <div
              onMouseMove={handleCardMove}
              className="lg:col-span-4 luxury-card luxury-spotlight rounded-2xl p-6 space-y-4"
            >
              <div className="flex items-center gap-2 text-xs font-mono text-[var(--accent-gold)] uppercase tracking-wider pb-2.5 border-b border-[var(--border-subtle)]">
                <MapPin className="w-3.5 h-3.5" />
                <span>Dossier Summary</span>
              </div>
              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between gap-3 py-1.5 border-b border-[var(--border-subtle)]">
                  <span className="text-[var(--text-muted)] font-mono">Role</span>
                  <span className="text-[var(--text-primary)] font-semibold text-right">
                    Analyst Trainee · Cognizant
                  </span>
                </div>
                <div className="flex justify-between gap-3 py-1.5 border-b border-[var(--border-subtle)]">
                  <span className="text-[var(--text-muted)] font-mono">Education</span>
                  <span className="text-[var(--text-primary)] font-medium text-right">
                    MCA ’26 · MIT Aurangabad
                  </span>
                </div>
                <div className="flex justify-between gap-3 py-1.5 border-b border-[var(--border-subtle)]">
                  <span className="text-[var(--text-muted)] font-mono">Base</span>
                  <span className="text-[var(--text-primary)] font-medium text-right">
                    {PERSONAL_INFO.location}
                  </span>
                </div>
                <div className="flex justify-between gap-3 py-1">
                  <span className="text-[var(--text-muted)] font-mono">Cloud Track</span>
                  <span className="text-[var(--status-emerald)] font-semibold text-right">
                    Azure &amp; AWS (Learning)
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
                <div className="font-display text-3xl font-bold text-[var(--accent-gold)] select-none">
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
