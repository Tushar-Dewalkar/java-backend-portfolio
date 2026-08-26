import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ActiveSection } from '../types';
import { ArrowRight, Download, Mail, Terminal, Layers, Database, Shield, Server, CheckCircle2, Copy } from 'lucide-react';

interface HeroSectionProps {
  onNavigate: (section: ActiveSection) => void;
  onOpenResume: () => void;
  onOpenTerminal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigate,
  onOpenResume,
  onOpenTerminal
}) => {
  const [copiedStatus, setCopiedStatus] = useState(false);

  const copyQuickCurl = () => {
    navigator.clipboard.writeText('curl -s https://tsd-arch.dev/api/v1/health');
    setCopiedStatus(true);
    setTimeout(() => setCopiedStatus(false), 2000);
  };

  return (
    <section className="relative z-10 pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6">
            {/* Role Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#111113] border border-[#1E293B] shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="font-mono text-xs text-[#89ceff] tracking-wider uppercase font-semibold">
                JAVA DEVELOPER • BACKEND ENGINEER
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
                {PERSONAL_INFO.name}
              </h1>
              <p className="text-xl sm:text-2xl font-medium text-[#0EA5E9] leading-snug">
                {PERSONAL_INFO.tagline}
              </p>
            </div>

            {/* Bio Paragraph */}
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl font-sans">
              {PERSONAL_INFO.bioSummary} <span className="text-slate-400">{PERSONAL_INFO.mcaHighlight}</span>
            </p>

            {/* Quick Spec Pills */}
            <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs">
              <span className="px-2.5 py-1 rounded bg-[#111113] border border-[#1E293B] text-slate-300 flex items-center gap-1.5">
                <span className="text-[#0EA5E9]">❖</span> MCA CGPA: {PERSONAL_INFO.cgpa}
              </span>
              <span className="px-2.5 py-1 rounded bg-[#111113] border border-[#1E293B] text-slate-300 flex items-center gap-1.5">
                <span className="text-purple-400">⚡</span> Spring Boot & Hibernate
              </span>
              <span className="px-2.5 py-1 rounded bg-[#111113] border border-[#1E293B] text-slate-300 flex items-center gap-1.5">
                <span className="text-emerald-400">●</span> {PERSONAL_INFO.location}
              </span>
            </div>

            {/* Call to Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <button
                onClick={() => onNavigate('projects')}
                id="hero-view-work-btn"
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-semibold text-white bg-[#0EA5E9] hover:bg-[#0284c7] border border-[#38bdf8]/40 shadow-lg shadow-cyan-950/40 transition-all group"
              >
                <span>View My Work</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </button>

              <button
                onClick={onOpenResume}
                id="hero-download-resume-btn"
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium text-slate-200 bg-[#111113] hover:bg-[#1E293B] border border-[#1E293B] hover:border-slate-600 transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-[#0EA5E9]" />
                <span>Resume</span>
              </button>

              <button
                onClick={() => onNavigate('contact')}
                id="hero-connect-btn"
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-transparent hover:bg-[#111113] border border-slate-800 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-purple-400" />
                <span>Let's Connect</span>
              </button>
            </div>
          </div>

          {/* Right Architecture Blueprint Card */}
          <div className="lg:col-span-5">
            <div className="card-surface rounded-xl p-5 border border-[#1E293B] relative overflow-hidden group">
              {/* Card Header */}
              <div className="flex items-center justify-between pb-3 border-b border-[#1E293B]">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-cyan-400"></div>
                  <span className="font-mono text-xs font-semibold text-slate-200 uppercase tracking-wider">
                    RUNTIME_STATUS_STREAM
                  </span>
                </div>
                <button
                  onClick={onOpenTerminal}
                  className="flex items-center gap-1 text-[11px] font-mono text-cyan-400 hover:underline"
                >
                  <Terminal className="w-3 h-3" />
                  <span>tsd-cli</span>
                </button>
              </div>

              {/* JSON Live State Visual */}
              <div className="mt-4 bg-[#0A0A0B] p-4 rounded-lg border border-[#1E293B] font-mono text-xs">
                <div className="flex items-center justify-between text-slate-500 pb-2 mb-2 border-b border-slate-800/80 text-[10px]">
                  <span>// JVM System Telemetry</span>
                  <span className="text-emerald-400">200 OK</span>
                </div>
                <div className="space-y-1 text-slate-300">
                  <p><span className="text-purple-400 font-semibold">"engineer"</span>: <span className="text-cyan-300">"{PERSONAL_INFO.name}"</span>,</p>
                  <p><span className="text-purple-400 font-semibold">"role"</span>: <span className="text-cyan-300">"Java Backend Engineer"</span>,</p>
                  <p><span className="text-purple-400 font-semibold">"degree"</span>: <span className="text-cyan-300">"MCA (MIT) - CGPA {PERSONAL_INFO.cgpa}"</span>,</p>
                  <p><span className="text-purple-400 font-semibold">"stack"</span>: [</p>
                  <p className="pl-4 text-amber-300">"Java 21", "Spring Boot", "JPA/Hibernate", "MySQL", "REST"</p>
                  <p>],</p>
                  <p><span className="text-purple-400 font-semibold">"internship"</span>: <span className="text-cyan-300">"ShopKart Platform"</span>,</p>
                  <p><span className="text-purple-400 font-semibold">"status"</span>: <span className="text-emerald-400 font-bold">"READY_FOR_OPPORTUNITIES"</span></p>
                </div>
              </div>

              {/* Quick Action Box */}
              <div className="mt-4 pt-3 border-t border-[#1E293B] flex items-center justify-between text-xs font-mono">
                <div className="text-slate-400 flex items-center gap-1.5">
                  <Server className="w-3.5 h-3.5 text-[#0EA5E9]" />
                  <span>PORT: 8080 (REST)</span>
                </div>
                <button
                  onClick={copyQuickCurl}
                  className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-cyan-300 transition-colors"
                  title="Copy curl command"
                >
                  {copiedStatus ? (
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  ) : (
                    <Copy className="w-3 h-3" />
                  )}
                  <span>{copiedStatus ? 'Copied' : 'curl health'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
