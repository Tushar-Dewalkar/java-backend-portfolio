import React, { useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { Cpu, Terminal, Layers, Database, Code2 } from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const getCategoryIcon = (icon: string) => {
    const cls = 'w-5 h-5 text-[var(--accent-gold)]';
    switch (icon) {
      case 'memory':
        return <Cpu className={cls} />;
      case 'code_blocks':
        return <Code2 className={cls} />;
      case 'dns':
        return <Layers className={cls} />;
      case 'database':
        return <Database className={cls} />;
      default:
        return <Terminal className={cls} />;
    }
  };

  return (
    <section id="skills" className="relative z-10 py-16 border-t border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex items-center gap-4">
          <span className="font-mono text-xs font-semibold text-[var(--accent-gold)] tracking-[0.16em] uppercase">
            02 · Technical Stack
          </span>
          <div className="luxury-gold-rule flex-1" />
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {SKILL_CATEGORIES.map((cat, idx) => {
            const colSpanClass =
              cat.span === 'col-8'
                ? 'lg:col-span-8'
                : cat.span === 'col-4'
                  ? 'lg:col-span-4'
                  : 'lg:col-span-6';

            return (
              <div
                key={idx}
                className={`${colSpanClass} luxury-card rounded-2xl p-6 flex flex-col justify-between space-y-4`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl luxury-recessed">
                        {getCategoryIcon(cat.icon)}
                      </div>
                      <h3 className="text-base font-semibold text-[var(--text-primary)]">
                        {cat.title}
                      </h3>
                    </div>
                    <span className="font-mono text-[10px] text-[var(--text-muted)]">
                      {cat.skills.length} SKILLS
                    </span>
                  </div>

                  {cat.description && (
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                      {cat.description}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {cat.skills.map((skill, sIdx) => {
                    const isSelected = selectedTag === skill;
                    return (
                      <button
                        key={sIdx}
                        type="button"
                        onClick={() => setSelectedTag(isSelected ? null : skill)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all flex items-center gap-1.5 ${
                          isSelected
                            ? 'luxury-btn-primary'
                            : 'luxury-chip hover:border-[var(--accent-gold)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <span className="text-[10px] opacity-75">◆</span>
                        <span>{skill}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Code Highlight Panel (always crisp dark syntax container) */}
        <div className="luxury-card rounded-2xl p-5 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-[var(--border-subtle)]">
            <div className="flex items-center gap-2 text-xs font-mono">
              <span className="text-[var(--accent-gold)] font-bold">SQL</span>
              <span className="text-[var(--text-primary)] font-semibold">
                AtomicJobClaim.ts — PostgreSQL Concurrency Pattern
              </span>
            </div>
            <span className="text-[11px] font-mono text-[var(--status-emerald)]">
              Zero Double-Claims · Production Queue
            </span>
          </div>
          <pre className="luxury-code-panel text-xs font-mono overflow-x-auto p-4 rounded-xl leading-relaxed">
            {`SELECT id, data
FROM studio_jobs
WHERE (data->>'status') = 'queued'
  AND COALESCE((data->>'cancelRequested')::boolean, false) = false
ORDER BY created_at ASC
LIMIT 1
FOR UPDATE SKIP LOCKED;`}
          </pre>
        </div>
      </div>
    </section>
  );
};
