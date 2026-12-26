import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ActiveSection, ProjectCategory, ProjectItem } from '../types';
import { PROJECTS } from '../data/portfolioData';
import { ArrowRight, Github, ExternalLink, Maximize2, X } from 'lucide-react';

interface ProjectsSectionProps {
  onNavigate: (section: ActiveSection) => void;
}

const FILTER_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Builds' },
  { id: 'fullstack', label: 'Full-Stack & AI' },
  { id: 'backend', label: 'Java Backend' },
  { id: 'frontend', label: 'Frontend' },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onNavigate }) => {
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const [lightbox, setLightbox] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const handleCardMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section id="projects" className="relative z-10 py-16 border-t border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4 flex-1">
            <span className="font-mono text-xs font-semibold text-[var(--accent-gold)] tracking-[0.16em] uppercase whitespace-nowrap">
              04 · Selected Projects
            </span>
            <div className="luxury-gold-rule flex-1" />
          </div>

          {/* Animated Category Filter Pills */}
          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl luxury-recessed self-start sm:self-auto"
            role="tablist"
            aria-label="Filter projects by track"
          >
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`relative px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    active
                      ? 'text-[var(--btn-primary-ink)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-[var(--btn-primary-bg)]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 gap-7">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.38, delay: idx * 0.04, ease: EASE }}
                onMouseMove={handleCardMove}
                className="luxury-card luxury-spotlight rounded-2xl overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  {/* Left Details */}
                  <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="px-2.5 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-wider rounded bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] border border-[var(--accent-gold)]">
                          {project.badge}
                        </span>
                        <span className="text-xs font-mono text-[var(--text-muted)]">
                          {project.stackSummary}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight">
                          {project.title}
                        </h3>
                        <p className="text-sm font-medium text-[var(--accent-royal)] mt-1">
                          {project.subtitle}
                        </p>
                      </div>

                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-3xl">
                        {project.description}
                      </p>

                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs text-[var(--text-secondary)]">
                        {project.highlights.map((item, hIdx) => (
                          <li key={hIdx} className="flex items-start gap-2">
                            <span className="text-[var(--accent-gold)] font-mono mt-0.5">◆</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-2 pt-1">
                        {project.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2.5 py-1 rounded-md text-[11px] font-mono luxury-chip"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[var(--border-subtle)]">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold luxury-btn-primary luxury-sheen"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}

                      {project.caseStudySection && (
                        <button
                          type="button"
                          onClick={() => onNavigate(project.caseStudySection!)}
                          id={`${project.id}-case-study-btn`}
                          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold group ${
                            project.liveUrl
                              ? 'luxury-btn-ghost'
                              : 'luxury-btn-primary luxury-sheen'
                          }`}
                        >
                          <span>Interactive Case Study</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </button>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono luxury-btn-ghost"
                        >
                          <Github className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Right Browser-Framed Screenshot Preview */}
                  <div className="lg:col-span-5 luxury-recessed border-t lg:border-t-0 lg:border-l border-[var(--border-subtle)] flex items-center justify-center p-5">
                    <div className="browser-frame w-full group">
                      <div className="browser-chrome">
                        <div className="browser-dots" aria-hidden="true">
                          <span />
                          <span />
                          <span />
                        </div>
                        <span className="browser-url">{project.displayHost}</span>
                        <button
                          type="button"
                          onClick={() => setLightbox(project)}
                          aria-label={`Expand ${project.title} screenshot`}
                          title="Expand preview"
                          className="p-1 rounded hover:bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--accent-gold)] transition-colors"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => setLightbox(project)}
                        className="block w-full aspect-[16/10] overflow-hidden bg-[#0b0e15] text-left"
                        aria-label={`Preview ${project.title} full screen`}
                      >
                        <img
                          src={project.imageUrl}
                          alt={project.imageAlt}
                          loading="lazy"
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.035]"
                        />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Full-Screen Screenshot Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/80 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={`${lightbox.title} screenshot preview`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.25, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl luxury-card rounded-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-[var(--border-subtle)] luxury-recessed">
                <div>
                  <h4 className="font-display text-lg font-bold text-[var(--text-primary)]">
                    {lightbox.title}
                  </h4>
                  <p className="font-mono text-[11px] text-[var(--text-muted)]">
                    {lightbox.displayHost}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {lightbox.liveUrl && (
                    <a
                      href={lightbox.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold luxury-btn-primary"
                    >
                      <span>Open Live</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setLightbox(null)}
                    aria-label="Close preview"
                    className="p-1.5 rounded-lg luxury-btn-ghost"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="bg-[#0b0e15] max-h-[76vh] overflow-auto">
                <img
                  src={lightbox.imageUrl}
                  alt={lightbox.imageAlt}
                  className="w-full h-auto block"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
