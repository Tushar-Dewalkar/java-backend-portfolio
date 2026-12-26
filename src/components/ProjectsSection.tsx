import React from 'react';
import { ActiveSection } from '../types';
import { PROJECTS } from '../data/portfolioData';
import { ArrowRight, Github, ExternalLink } from 'lucide-react';

interface ProjectsSectionProps {
  onNavigate: (section: ActiveSection) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onNavigate }) => {
  return (
    <section id="projects" className="relative z-10 py-16 border-t border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex items-center gap-4">
          <span className="font-mono text-xs font-semibold text-[var(--accent-gold)] tracking-[0.16em] uppercase">
            04 · Selected Projects
          </span>
          <div className="luxury-gold-rule flex-1" />
        </div>

        <div className="grid grid-cols-1 gap-7">
          {PROJECTS.map((project) => (
            <article key={project.id} className="luxury-card rounded-2xl overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Details */}
                <div
                  className={`${
                    project.imageUrl ? 'lg:col-span-7' : 'lg:col-span-12'
                  } p-6 sm:p-8 flex flex-col justify-between space-y-5`}
                >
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
                      {project.highlights.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-[var(--accent-gold)] font-mono mt-0.5">◆</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {project.tags.map((tag, idx) => (
                        <span
                          key={idx}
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
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold luxury-btn-primary"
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
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold luxury-btn-primary group"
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
                        <span>GitHub Source</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Optional Visual Preview */}
                {project.imageUrl && (
                  <div className="lg:col-span-5 luxury-recessed border-t lg:border-t-0 lg:border-l border-[var(--border-subtle)] flex items-center justify-center p-4">
                    <a
                      href={project.liveUrl || project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] group"
                    >
                      <img
                        src={project.imageUrl}
                        alt={project.imageAlt || project.title}
                        loading="lazy"
                        className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </a>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
