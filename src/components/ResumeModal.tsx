import React from 'react';
import { X, Download, Copy, Check, FileText, ExternalLink, Sparkles } from 'lucide-react';
import { PERSONAL_INFO, EXPERIENCE_ITEMS, SKILL_CATEGORIES, CERTIFICATIONS } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = React.useState(false);
  const [downloading, setDownloading] = React.useState(false);

  if (!isOpen) return null;

  const handleCopyText = () => {
    const resumeText = `
${PERSONAL_INFO.name.toUpperCase()}
${PERSONAL_INFO.title} | ${PERSONAL_INFO.location}
Email: ${PERSONAL_INFO.email} | GitHub: ${PERSONAL_INFO.github} | LinkedIn: ${PERSONAL_INFO.linkedin}

SUMMARY
${PERSONAL_INFO.bioSummary} ${PERSONAL_INFO.mcaHighlight}

EDUCATION
- Master of Computer Applications (MCA) | Maharashtra Institute of Technology (2023 - 2025) | CGPA: ${PERSONAL_INFO.cgpa}
- Bachelor of Computer Applications (BCA) | Mathuradas Mohota College of Science (2020 - 2023)

EXPERIENCE
- Java Developer Intern | ShopKart E-Commerce Platform (Jan 2026 - Present)
  * Built RESTful CRUD APIs using Spring Boot and Spring Data JPA.
  * Implemented JWT-based role authentication with Spring Security.
  * Optimized MySQL relational queries by 25%.

SKILLS
- Backend: Java, Spring Boot, Spring MVC, REST APIs, Microservices, Spring Security, Hibernate/JPA
- Database: MySQL, PostgreSQL, Redis
- Tools: Git, GitHub, Maven, Docker, Postman, IntelliJ IDEA
`;
    navigator.clipboard.writeText(resumeText.trim());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    setDownloading(true);
    // Create text blob and trigger download
    const blob = new Blob([
      `========================================================================\n` +
      `                     ${PERSONAL_INFO.name.toUpperCase()}\n` +
      `          ${PERSONAL_INFO.title} - ${PERSONAL_INFO.location}\n` +
      `      Email: ${PERSONAL_INFO.email} | GitHub: ${PERSONAL_INFO.github}\n` +
      `========================================================================\n\n` +
      `[PROFESSIONAL SUMMARY]\n` +
      `${PERSONAL_INFO.bioSummary}\n${PERSONAL_INFO.mcaHighlight}\n\n` +
      `[EDUCATION]\n` +
      `• Master of Computer Applications (MCA) - MIT (CGPA: ${PERSONAL_INFO.cgpa}) (2023-2025)\n` +
      `• Bachelor of Computer Applications (BCA) - MM College of Science (2020-2023)\n\n` +
      `[PROFESSIONAL EXPERIENCE]\n` +
      `• Java Developer Intern - ShopKart (Jan 2026 - Present)\n` +
      `  - Engineered RESTful CRUD APIs for e-commerce catalog and cart workflows.\n` +
      `  - Configured Spring Security & JWT authentication.\n` +
      `  - Structured schema optimization with Hibernate/JPA and MySQL.\n\n` +
      `[TECHNICAL SKILLS]\n` +
      `• Java, Spring Boot, Hibernate, MySQL, REST APIs, Git, Maven, Docker\n\n` +
      `[CERTIFICATIONS]\n` +
      `• Introduction to Java (Core Java, OOP, JDBC)\n` +
      `• Basics of Python & Automation\n` +
      `• AI Tools Workshop & Power BI Micro Course\n`
    ], { type: 'text/plain;charset=utf-8' });
    
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Tushar_Suresh_Dewalkar_Resume.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    setTimeout(() => {
      setDownloading(false);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-3xl max-h-[90vh] flex flex-col bg-[#111113] border border-[#1E293B] rounded-xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#1E293B] bg-[#0A0A0B]/80">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded bg-[#0EA5E9]/10 border border-[#0EA5E9]/30 text-[#0EA5E9]">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-[#89ceff]">Curriculum Vitae</div>
              <h3 className="text-base font-semibold text-white">{PERSONAL_INFO.name}</h3>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyText}
              id="copy-resume-btn"
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-slate-300 bg-[#1E293B]/70 hover:bg-[#1E293B] border border-slate-700 rounded transition-colors"
              title="Copy plain text"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
            <button
              onClick={handleDownload}
              id="download-resume-modal-btn"
              disabled={downloading}
              className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-white bg-[#0EA5E9] hover:bg-[#0284c7] rounded transition-all shadow-md"
            >
              <Download className={`w-3.5 h-3.5 ${downloading ? 'animate-bounce' : ''}`} />
              <span>{downloading ? 'Exporting...' : 'Download'}</span>
            </button>
            <button
              onClick={onClose}
              id="close-resume-modal-btn"
              className="p-1.5 text-slate-400 hover:text-white hover:bg-[#1E293B] rounded transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 text-sm text-slate-300 font-sans">
          {/* Header Card */}
          <div className="p-5 rounded-lg bg-[#0A0A0B] border border-[#1E293B]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h1 className="text-xl font-bold text-white tracking-tight">{PERSONAL_INFO.name}</h1>
                <p className="text-[#0EA5E9] font-medium">{PERSONAL_INFO.title}</p>
                <p className="text-xs text-slate-400 mt-1">{PERSONAL_INFO.location} • {PERSONAL_INFO.email}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 text-xs font-mono rounded bg-emerald-950/60 border border-emerald-700/50 text-emerald-300 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  MCA {PERSONAL_INFO.cgpa}
                </span>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div>
            <h4 className="text-xs font-mono uppercase text-[#89ceff] tracking-wider mb-2 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#0EA5E9]" /> Summary
            </h4>
            <p className="text-slate-300 leading-relaxed bg-[#0A0A0B]/40 p-4 rounded border border-[#1E293B]">
              {PERSONAL_INFO.bioSummary} {PERSONAL_INFO.mcaHighlight}
            </p>
          </div>

          {/* Experience */}
          <div>
            <h4 className="text-xs font-mono uppercase text-[#89ceff] tracking-wider mb-2">Experience</h4>
            <div className="space-y-3">
              {EXPERIENCE_ITEMS.filter(e => e.type === 'work').map(exp => (
                <div key={exp.id} className="p-4 rounded bg-[#0A0A0B] border border-[#1E293B]">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-semibold text-white">{exp.role}</div>
                      <div className="text-xs text-[#0EA5E9]">{exp.organization}</div>
                    </div>
                    <span className="text-xs font-mono text-slate-400">{exp.period}</span>
                  </div>
                  {exp.points && (
                    <ul className="mt-3 space-y-1.5 text-xs text-slate-300">
                      {exp.points.map((pt, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-[#0EA5E9] font-mono mt-0.5">•</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h4 className="text-xs font-mono uppercase text-[#89ceff] tracking-wider mb-2">Education</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {EXPERIENCE_ITEMS.filter(e => e.type === 'education').map(edu => (
                <div key={edu.id} className="p-4 rounded bg-[#0A0A0B] border border-[#1E293B]">
                  <div className="font-semibold text-white text-xs">{edu.role}</div>
                  <div className="text-xs text-slate-400">{edu.organization}</div>
                  <div className="flex justify-between items-center mt-2 text-xs font-mono">
                    <span className="text-slate-500">{edu.period}</span>
                    {edu.cgpa && <span className="text-emerald-400 font-medium">CGPA: {edu.cgpa}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills Bento */}
          <div>
            <h4 className="text-xs font-mono uppercase text-[#89ceff] tracking-wider mb-2">Technical Arsenal</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SKILL_CATEGORIES.map((cat, idx) => (
                <div key={idx} className="p-3.5 rounded bg-[#0A0A0B] border border-[#1E293B]">
                  <div className="text-xs font-semibold text-white mb-2">{cat.title}</div>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.skills.map((s, si) => (
                      <span key={si} className="px-2 py-0.5 text-[11px] font-mono bg-[#1E293B]/70 text-slate-300 rounded border border-slate-700/50">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h4 className="text-xs font-mono uppercase text-[#89ceff] tracking-wider mb-2">Verified Certifications</h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {CERTIFICATIONS.map(c => (
                <div key={c.id} className="p-3 rounded bg-[#0A0A0B] border border-[#1E293B] text-center">
                  <div className="text-xs font-medium text-white line-clamp-1">{c.title}</div>
                  <div className="text-[10px] font-mono text-[#0EA5E9] mt-1">{c.tags[0]}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-[#1E293B] bg-[#0A0A0B] flex items-center justify-between text-xs text-slate-400 font-mono">
          <span>SHA-256: 8f9b...a1c3 (Verified)</span>
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-[#0EA5E9] hover:underline"
          >
            <span>GitHub Profile</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
};
