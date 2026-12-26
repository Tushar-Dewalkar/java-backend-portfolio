import React from 'react';
import { X, Download, Copy, Check, FileText, ExternalLink, Sparkles } from 'lucide-react';
import {
  PERSONAL_INFO,
  EXPERIENCE_ITEMS,
  SKILL_CATEGORIES,
  CERTIFICATIONS,
  PROJECTS,
} from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = React.useState(false);
  const [downloading, setDownloading] = React.useState(false);

  if (!isOpen) return null;

  const buildPlainResume = () =>
    [
      PERSONAL_INFO.name.toUpperCase(),
      `${PERSONAL_INFO.title} | ${PERSONAL_INFO.location}`,
      `Email: ${PERSONAL_INFO.email} | GitHub: ${PERSONAL_INFO.github} | LinkedIn: ${PERSONAL_INFO.linkedin}`,
      '',
      'SUMMARY',
      `${PERSONAL_INFO.bioSummary} ${PERSONAL_INFO.mcaHighlight}`,
      '',
      'EXPERIENCE',
      ...EXPERIENCE_ITEMS.filter((e) => e.type === 'work').flatMap((exp) => [
        `- ${exp.role} | ${exp.organization} (${exp.period})`,
        ...(exp.points || []).map((p) => `  * ${p}`),
      ]),
      '',
      'FEATURED PROJECTS',
      ...PROJECTS.map(
        (p) => `- ${p.title} (${p.stackSummary}): ${p.description}${p.liveUrl ? ` | ${p.liveUrl}` : ''}`,
      ),
      '',
      'EDUCATION',
      ...EXPERIENCE_ITEMS.filter((e) => e.type === 'education').map(
        (edu) => `- ${edu.role} | ${edu.organization} (${edu.period})${edu.grade ? ` | ${edu.grade}` : ''}`,
      ),
      '',
      'SKILLS',
      ...SKILL_CATEGORIES.map((c) => `- ${c.title}: ${c.skills.join(', ')}`),
    ].join('\n');

  const handleCopyText = () => {
    navigator.clipboard.writeText(buildPlainResume());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    setDownloading(true);
    const blob = new Blob([buildPlainResume()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Tushar_Suresh_Dewalkar_Resume.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setTimeout(() => setDownloading(false), 900);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
    >
      <div className="relative w-full max-w-3xl max-h-[90vh] flex flex-col luxury-card rounded-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--border-subtle)] luxury-recessed">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--accent-gold)]">
                Curriculum Vitae
              </div>
              <h3 id="resume-modal-title" className="text-base font-semibold text-[var(--text-primary)]">
                {PERSONAL_INFO.name}
              </h3>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyText}
              id="copy-resume-btn"
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono luxury-btn-ghost rounded-lg"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-[var(--status-emerald)]" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
            <button
              type="button"
              onClick={handleDownload}
              id="download-resume-modal-btn"
              disabled={downloading}
              className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold luxury-btn-primary rounded-lg"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{downloading ? 'Exporting...' : 'Download'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              id="close-resume-modal-btn"
              aria-label="Close resume modal"
              className="p-1.5 rounded-lg luxury-btn-ghost"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 text-sm text-[var(--text-secondary)]">
          <div className="p-5 rounded-xl luxury-recessed flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h1 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                {PERSONAL_INFO.name}
              </h1>
              <p className="text-[var(--accent-royal)] font-medium text-sm">{PERSONAL_INFO.title}</p>
              <p className="text-xs text-[var(--text-muted)] mt-1">
                {PERSONAL_INFO.location} · {PERSONAL_INFO.email}
              </p>
            </div>
            <span className="px-3 py-1 text-xs font-mono rounded-lg bg-[var(--status-emerald-soft)] text-[var(--status-emerald)] font-semibold self-start">
              MCA ’26 · Cognizant ADM
            </span>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase text-[var(--accent-gold)] tracking-wider mb-2 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" /> Summary
            </h4>
            <p className="leading-relaxed luxury-recessed p-4 rounded-xl text-xs sm:text-sm">
              {PERSONAL_INFO.bioSummary} {PERSONAL_INFO.mcaHighlight}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase text-[var(--accent-gold)] tracking-wider mb-2">
              Experience
            </h4>
            <div className="space-y-3">
              {EXPERIENCE_ITEMS.filter((e) => e.type === 'work').map((exp) => (
                <div key={exp.id} className="p-4 rounded-xl luxury-recessed">
                  <div className="flex flex-wrap justify-between items-start gap-2">
                    <div>
                      <div className="font-semibold text-[var(--text-primary)]">{exp.role}</div>
                      <div className="text-xs text-[var(--accent-royal)]">{exp.organization}</div>
                    </div>
                    <span className="text-xs font-mono text-[var(--text-muted)]">{exp.period}</span>
                  </div>
                  {exp.points && (
                    <ul className="mt-2.5 space-y-1 text-xs">
                      {exp.points.map((pt, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-[var(--accent-gold)] font-mono">◆</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase text-[var(--accent-gold)] tracking-wider mb-2">
              Education
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {EXPERIENCE_ITEMS.filter((e) => e.type === 'education').map((edu) => (
                <div key={edu.id} className="p-4 rounded-xl luxury-recessed">
                  <div className="font-semibold text-[var(--text-primary)] text-xs">{edu.role}</div>
                  <div className="text-xs text-[var(--text-muted)] mt-0.5">{edu.organization}</div>
                  <div className="flex justify-between items-center mt-2 text-xs font-mono">
                    <span className="text-[var(--text-muted)]">{edu.period}</span>
                    {edu.grade && (
                      <span className="text-[var(--status-emerald)] font-medium">{edu.grade}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase text-[var(--accent-gold)] tracking-wider mb-2">
              Skills
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SKILL_CATEGORIES.map((cat, idx) => (
                <div key={idx} className="p-3.5 rounded-xl luxury-recessed">
                  <div className="text-xs font-semibold text-[var(--text-primary)] mb-2">
                    {cat.title}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.skills.map((s, si) => (
                      <span
                        key={si}
                        className="px-2 py-0.5 text-[11px] font-mono luxury-card rounded"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase text-[var(--accent-gold)] tracking-wider mb-2">
              Certifications
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {CERTIFICATIONS.map((c) => (
                <div key={c.id} className="p-3 rounded-xl luxury-recessed">
                  <div className="text-xs font-medium text-[var(--text-primary)]">{c.title}</div>
                  <div className="text-[11px] font-mono text-[var(--accent-gold)] mt-1">
                    {c.issuer} · {c.issued}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-[var(--border-subtle)] luxury-recessed flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
          <span>Updated 2026</span>
          <div className="flex items-center gap-4">
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-[var(--accent-royal)] hover:underline"
            >
              <span>LinkedIn</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-[var(--accent-gold)] hover:underline"
            >
              <span>GitHub</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
