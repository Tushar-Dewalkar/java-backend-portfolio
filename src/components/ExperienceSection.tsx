import React from 'react';
import { EXPERIENCE_ITEMS } from '../data/portfolioData';
import { Briefcase, GraduationCap, Calendar, Award, CheckCircle2, ChevronRight } from 'lucide-react';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="relative z-10 py-16 border-t border-[#1E293B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-[#89ceff] tracking-wider uppercase">
              03. CAREER_TRAJECTORY
            </span>
            <span className="text-xs text-slate-500 font-mono hidden sm:inline">// Experience & Education</span>
          </div>
          <div className="h-px bg-[#1E293B] flex-1"></div>
        </div>

        {/* Timeline Layout */}
        <div className="relative border-l border-slate-800 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-10">
          {EXPERIENCE_ITEMS.map((item) => {
            const isWork = item.type === 'work';

            return (
              <div key={item.id} className="relative group">
                {/* Glowing Timeline Marker */}
                <div className={`absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full border-2 ${
                  isWork
                    ? 'bg-[#0EA5E9] border-[#0A0A0B] shadow-[0_0_12px_rgba(14,165,233,0.8)]'
                    : 'bg-purple-500 border-[#0A0A0B] shadow-[0_0_10px_rgba(139,92,246,0.6)]'
                }`}></div>

                {/* Card Container */}
                <div className="card-surface rounded-xl p-6 border border-[#1E293B] space-y-4 hover:border-[#0EA5E9]/60 transition-all">
                  {/* Top Bar */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#1E293B]">
                    <div>
                      <div className="flex items-center gap-2">
                        {isWork ? (
                          <span className="px-2 py-0.5 text-[10px] font-mono rounded bg-[#0EA5E9]/10 text-[#0EA5E9] border border-[#0EA5E9]/30">
                            WORK_LOG
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 text-[10px] font-mono rounded bg-purple-950/40 text-purple-300 border border-purple-800/40">
                            ACADEMIC
                          </span>
                        )}
                        <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                          {item.role}
                        </h3>
                      </div>
                      <div className="text-xs sm:text-sm text-[#89ceff] font-medium mt-1">
                        {item.organization}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                      <Calendar className="w-3.5 h-3.5 text-slate-500" />
                      <span>{item.period}</span>
                      {item.cgpa && (
                        <span className="ml-2 px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-700/50 text-emerald-400 font-semibold">
                          CGPA: {item.cgpa}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Body Content */}
                  {item.points && (
                    <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                      {item.points.map((point, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2.5">
                          <span className="text-[#0EA5E9] font-mono mt-1 text-xs">▹</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {item.description && (
                    <p className="text-xs sm:text-sm text-slate-400 font-sans leading-relaxed">
                      {item.description}
                    </p>
                  )}

                  {/* Tech Tags */}
                  {item.tags && (
                    <div className="flex flex-wrap gap-2 pt-2 border-t border-[#1E293B]">
                      {item.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 text-[11px] font-mono rounded bg-[#0A0A0B] text-slate-300 border border-[#1E293B]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
