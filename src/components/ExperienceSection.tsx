import React from 'react';
import { motion } from 'motion/react';
import { EXPERIENCE_ITEMS } from '../data/portfolioData';
import { Calendar } from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1] as const;

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="relative z-10 py-16 border-t border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex items-center gap-4">
          <span className="font-mono text-xs font-semibold text-[var(--accent-gold)] tracking-[0.16em] uppercase">
            03 · Experience &amp; Education
          </span>
          <div className="luxury-gold-rule flex-1" />
        </div>

        <div className="relative border-l border-[var(--border-strong)] ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-8">
          {EXPERIENCE_ITEMS.map((item, idx) => {
            const isWork = item.type === 'work';

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.36, delay: idx * 0.04, ease: EASE }}
                className="relative group"
              >
                <div
                  className={`absolute -left-[31px] sm:-left-[47px] top-2 w-3.5 h-3.5 rounded-full border-2 border-[var(--bg-canvas)] transition-transform group-hover:scale-125 ${
                    isWork ? 'bg-[var(--accent-gold)]' : 'bg-[var(--accent-royal)]'
                  }`}
                />

                <div className="luxury-card rounded-2xl p-6 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`px-2 py-0.5 text-[10px] font-mono rounded font-semibold uppercase tracking-wider ${
                            isWork
                              ? 'bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] border border-[var(--accent-gold)]'
                              : 'luxury-chip text-[var(--accent-royal)]'
                          }`}
                        >
                          {isWork ? 'Experience' : 'Education'}
                        </span>
                        <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)] tracking-tight">
                          {item.role}
                        </h3>
                      </div>
                      <div className="text-xs sm:text-sm text-[var(--accent-royal)] font-medium mt-1">
                        {item.organization} ·{' '}
                        <span className="text-[var(--text-muted)] font-normal">{item.location}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[var(--text-muted)]">
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{item.period}</span>
                      {item.grade && (
                        <span className="px-2 py-0.5 rounded bg-[var(--status-emerald-soft)] text-[var(--status-emerald)] font-semibold">
                          {item.grade}
                        </span>
                      )}
                    </div>
                  </div>

                  {item.points && (
                    <ul className="space-y-2 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {item.points.map((point, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2.5">
                          <span className="text-[var(--accent-gold)] font-mono mt-0.5 text-xs">
                            ◆
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {item.description && (
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {item.description}
                    </p>
                  )}

                  {item.tags && (
                    <div className="flex flex-wrap gap-2 pt-2 border-t border-[var(--border-subtle)]">
                      {item.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 text-[11px] font-mono rounded-md luxury-chip"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
