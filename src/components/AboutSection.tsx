import React from 'react';
import { PERSONAL_INFO, FOCUS_AREAS, METHODOLOGY_STEPS } from '../data/portfolioData';
import { Server, Cpu, Database, Code, Shield, Network, MapPin, Compass, CheckCircle2, Terminal } from 'lucide-react';

interface AboutSectionProps {
  onOpenResume: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenResume }) => {
  const getFocusIcon = (iconName: string) => {
    switch (iconName) {
      case 'dns':
        return <Server className="w-5 h-5 text-[#0EA5E9]" />;
      case 'api':
        return <Network className="w-5 h-5 text-[#89ceff]" />;
      case 'database':
        return <Database className="w-5 h-5 text-purple-400" />;
      case 'code_blocks':
        return <Code className="w-5 h-5 text-amber-400" />;
      case 'security':
        return <Shield className="w-5 h-5 text-emerald-400" />;
      case 'account_tree':
        return <Cpu className="w-5 h-5 text-sky-400" />;
      default:
        return <Server className="w-5 h-5 text-[#0EA5E9]" />;
    }
  };

  return (
    <section id="about" className="relative z-10 py-16 border-t border-[#1E293B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section 01: About Me */}
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-[#89ceff] tracking-wider uppercase">
              01. ABOUT_ME
            </span>
            <div className="h-px bg-[#1E293B] flex-1"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-4 text-sm sm:text-base text-slate-300 font-sans leading-relaxed">
              <p>
                I am a dedicated <strong className="text-white font-semibold">Java Developer and Backend Engineer</strong> with an emphasis on building clean, testable, and robust enterprise applications. My work revolves around creating high-performance REST APIs, database schemas, and microservice architectures with <strong className="text-[#0EA5E9] font-medium">Spring Boot, Hibernate, and MySQL</strong>.
              </p>
              <p>
                Having recently completed my <strong className="text-white">Master of Computer Applications (MCA)</strong> at MIT with a <strong className="text-emerald-400 font-mono">8.8/10 CGPA</strong>, I have cultivated strong fundamentals in Object-Oriented Programming (OOP), database normalization, data structures, and the software development lifecycle.
              </p>
              <p>
                During my Java Developer Internship with the <strong className="text-white">ShopKart</strong> platform, I spearheaded backend service modules, implemented secure JWT token authentication with Spring Security, and reduced relational query overheads by 25%.
              </p>
            </div>

            {/* Location & Meta Card */}
            <div className="lg:col-span-4 card-surface rounded-xl p-5 border border-[#1E293B] space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-[#89ceff] uppercase tracking-wider pb-2 border-b border-[#1E293B]">
                <MapPin className="w-3.5 h-3.5 text-[#0EA5E9]" />
                <span>Station Coordinates</span>
              </div>
              <div className="space-y-2 text-xs font-mono">
                <div className="flex justify-between py-1 border-b border-slate-900">
                  <span className="text-slate-500">Location:</span>
                  <span className="text-white font-medium">{PERSONAL_INFO.location}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-900">
                  <span className="text-slate-500">Degree:</span>
                  <span className="text-white">MCA (MIT)</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-900">
                  <span className="text-slate-500">CGPA:</span>
                  <span className="text-emerald-400 font-bold">{PERSONAL_INFO.cgpa}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-500">Availability:</span>
                  <span className="text-cyan-300">Open to Full-Time Roles</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 02: Core Focus Bento */}
        <div className="space-y-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold text-[#89ceff] tracking-wider uppercase">
                02. CORE_FOCUS
              </span>
              <span className="text-xs text-slate-500 font-mono hidden sm:inline">// What I Focus On</span>
            </div>
            <div className="h-px bg-[#1E293B] flex-1"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {FOCUS_AREAS.map((item, idx) => (
              <div
                key={idx}
                className="card-surface rounded-xl p-5 border border-[#1E293B] space-y-3 group hover:border-[#0EA5E9]/60 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="p-2.5 rounded-lg bg-[#0A0A0B] border border-[#1E293B] group-hover:border-[#0EA5E9]/40 transition-colors">
                    {getFocusIcon(item.icon)}
                  </div>
                  <span className="font-mono text-[10px] text-slate-600">MOD_0{idx + 1}</span>
                </div>
                <h3 className="text-sm font-semibold text-white tracking-tight group-hover:text-[#89ceff] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed font-sans">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Section 03: Methodology */}
        <div className="space-y-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold text-[#89ceff] tracking-wider uppercase">
                03. METHODOLOGY
              </span>
              <span className="text-xs text-slate-500 font-mono hidden sm:inline">// How I Build</span>
            </div>
            <div className="h-px bg-[#1E293B] flex-1"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {METHODOLOGY_STEPS.map((step) => (
              <div
                key={step.step}
                className="p-5 rounded-xl bg-[#111113] border border-[#1E293B] space-y-2 relative overflow-hidden"
              >
                <div className="font-mono text-2xl font-black text-slate-700/60 select-none">
                  {step.step}
                </div>
                <h4 className="text-sm font-semibold text-white tracking-tight">
                  {step.title}
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed font-sans">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
