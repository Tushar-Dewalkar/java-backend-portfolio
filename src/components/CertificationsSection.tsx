import React, { useState } from 'react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { Award, CheckCircle2, ShieldCheck, Terminal, Cpu, BarChart3, ExternalLink, Sparkles } from 'lucide-react';

export const CertificationsSection: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<string | null>(null);

  const getCertIcon = (icon: string) => {
    switch (icon) {
      case 'code_blocks':
        return <Award className="w-5 h-5 text-[#89ceff]" />;
      case 'terminal':
        return <Terminal className="w-5 h-5 text-purple-400" />;
      case 'memory':
        return <Cpu className="w-5 h-5 text-[#0EA5E9]" />;
      case 'bar_chart':
        return <BarChart3 className="w-5 h-5 text-emerald-400" />;
      default:
        return <Award className="w-5 h-5 text-slate-300" />;
    }
  };

  return (
    <section id="certifications" className="relative z-10 py-16 border-t border-[#1E293B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-[#89ceff] tracking-wider uppercase">
              05. CREDENTIALS_LOG
            </span>
            <span className="text-xs text-slate-500 font-mono hidden sm:inline">// Certifications & Continuous Learning</span>
          </div>
          <div className="h-px bg-[#1E293B] flex-1"></div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {CERTIFICATIONS.map((cert) => {
            const isCol8 = cert.span === 'col-8';
            const isCol4 = cert.span === 'col-4';
            const colSpanClass = isCol8 ? 'lg:col-span-8' : isCol4 ? 'lg:col-span-4' : 'lg:col-span-6';

            return (
              <div
                key={cert.id}
                onClick={() => setSelectedCert(cert.id)}
                className={`${colSpanClass} card-surface rounded-xl p-6 border border-[#1E293B] flex flex-col justify-between space-y-4 hover:border-[#0EA5E9]/60 transition-all cursor-pointer group`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-lg bg-[#0A0A0B] border border-[#1E293B] group-hover:border-[#0EA5E9]/40 transition-colors">
                        {getCertIcon(cert.icon)}
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-white tracking-tight group-hover:text-[#89ceff] transition-colors">
                          {cert.title}
                        </h3>
                        {cert.status && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-400 mt-0.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                            STATUS: {cert.status}
                          </span>
                        )}
                      </div>
                    </div>

                    <ShieldCheck className="w-4 h-4 text-slate-600 group-hover:text-cyan-400 transition-colors" />
                  </div>

                  <p className="text-xs text-slate-400 font-sans leading-relaxed">
                    {cert.description}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 pt-2 border-t border-[#1E293B]">
                  {cert.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-1 text-[11px] font-mono rounded bg-[#0A0A0B] text-slate-300 border border-[#1E293B]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Verification Banner */}
        <div className="p-4 rounded-xl bg-[#111113] border border-[#1E293B] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono text-slate-400">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>All credentials verified against academic & institution issuing bodies.</span>
          </div>
          <span className="text-slate-500">ACADEMIC_RECORD_ID: MIT-MCA-8849</span>
        </div>
      </div>
    </section>
  );
};
