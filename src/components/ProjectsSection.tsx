import React from 'react';
import { ActiveSection } from '../types';
import { SHOPKART_DATA, ECOMMERCE_DATA } from '../data/portfolioData';
import { ArrowRight, Github, ExternalLink, Layers, Terminal, Database, Code, CheckCircle2 } from 'lucide-react';

interface ProjectsSectionProps {
  onNavigate: (section: ActiveSection) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onNavigate }) => {
  return (
    <section id="projects" className="relative z-10 py-16 border-t border-[#1E293B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-[#89ceff] tracking-wider uppercase">
              04. PROJECT_LOG
            </span>
            <span className="text-xs text-slate-500 font-mono hidden sm:inline">// System Architecture & Implementation</span>
          </div>
          <div className="h-px bg-[#1E293B] flex-1"></div>
        </div>

        {/* Project Cards Grid */}
        <div className="space-y-8">
          {/* Project 1: ShopKart (Featured System Architecture) */}
          <div className="card-surface rounded-xl overflow-hidden border border-[#1E293B] hover:border-[#0EA5E9]/70 transition-all">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
              {/* Left Details */}
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider rounded bg-[#0EA5E9]/10 text-[#0EA5E9] border border-[#0EA5E9]/30">
                      FEATURED_BACKEND_SYSTEM
                    </span>
                    <span className="text-xs font-mono text-slate-500">SPRING_BOOT • JPA</span>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-white tracking-tight">
                      {SHOPKART_DATA.title}
                    </h3>
                    <p className="text-sm font-medium text-[#89ceff] mt-1">
                      {SHOPKART_DATA.subtitle}
                    </p>
                  </div>

                  <p className="text-sm text-slate-300 font-sans leading-relaxed">
                    {SHOPKART_DATA.tagline}
                  </p>

                  <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-xs text-slate-400">
                    <div className="flex items-center gap-2">
                      <span className="text-[#0EA5E9]">▹</span>
                      <span>Relational MySQL Schema</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[#0EA5E9]">▹</span>
                      <span>Spring Security & JWT</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[#0EA5E9]">▹</span>
                      <span>REST API Gateway</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[#0EA5E9]">▹</span>
                      <span>Offer & Booking Engine</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#1E293B]">
                  <button
                    onClick={() => onNavigate('shopkart-study')}
                    id="shopkart-case-study-btn"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-[#0EA5E9] hover:bg-[#0284c7] border border-[#38bdf8]/40 shadow-sm transition-all group"
                  >
                    <span>View System Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <a
                    href="https://github.com/Tushar-Dewalkar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-mono text-slate-300 bg-[#111113] hover:bg-[#1E293B] border border-[#1E293B] hover:text-white transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>Source Architecture</span>
                  </a>
                </div>
              </div>

              {/* Right Visual Banner */}
              <div 
                onClick={() => onNavigate('shopkart-study')}
                className="lg:col-span-5 bg-[#0A0A0B] border-t lg:border-t-0 lg:border-l border-[#1E293B] relative overflow-hidden flex items-center justify-center p-4 group cursor-pointer"
              >
                <img
                  src={SHOPKART_DATA.imageHero}
                  alt="ShopKart Platform Architecture"
                  className="w-full h-full max-h-[340px] object-contain rounded-lg transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B]/80 via-transparent to-transparent pointer-events-none"></div>
                <div className="absolute bottom-4 right-4 px-2.5 py-1 rounded bg-black/80 backdrop-blur-sm border border-slate-700 text-[10px] font-mono text-cyan-300 flex items-center gap-1">
                  <span>EXPAND_BLUEPRINT</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </div>
          </div>

          {/* Project 2: E-Commerce Web Application */}
          <div className="card-surface rounded-xl overflow-hidden border border-[#1E293B] hover:border-[#0EA5E9]/70 transition-all">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
              {/* Left Details */}
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider rounded bg-purple-950/40 text-purple-300 border border-purple-800/40">
                      INTERACTIVE_WEB_APP
                    </span>
                    <span className="text-xs font-mono text-slate-500">VANILLA_JS • CSS_GRID</span>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-white tracking-tight">
                      {ECOMMERCE_DATA.title}
                    </h3>
                    <p className="text-sm font-medium text-[#89ceff] mt-1">
                      {ECOMMERCE_DATA.subtitle}
                    </p>
                  </div>

                  <p className="text-sm text-slate-300 font-sans leading-relaxed">
                    {ECOMMERCE_DATA.tagline}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs">
                    {ECOMMERCE_DATA.tags.map((t, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded bg-[#0A0A0B] border border-[#1E293B] text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#1E293B]">
                  <button
                    onClick={() => onNavigate('ecommerce-study')}
                    id="ecommerce-case-study-btn"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-[#0EA5E9] hover:bg-[#0284c7] border border-[#38bdf8]/40 shadow-sm transition-all group"
                  >
                    <span>View Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <a
                    href={ECOMMERCE_DATA.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-mono text-slate-300 bg-[#111113] hover:bg-[#1E293B] border border-[#1E293B] hover:text-white transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub Repository</span>
                  </a>
                </div>
              </div>

              {/* Right Visual Banner */}
              <div 
                onClick={() => onNavigate('ecommerce-study')}
                className="lg:col-span-5 bg-[#0A0A0B] border-t lg:border-t-0 lg:border-l border-[#1E293B] relative overflow-hidden flex items-center justify-center p-4 group cursor-pointer"
              >
                <img
                  src={ECOMMERCE_DATA.heroImage}
                  alt="E-Commerce Web Application Mockup"
                  className="w-full h-full max-h-[340px] object-contain rounded-lg transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B]/80 via-transparent to-transparent pointer-events-none"></div>
                <div className="absolute bottom-4 right-4 px-2.5 py-1 rounded bg-black/80 backdrop-blur-sm border border-slate-700 text-[10px] font-mono text-cyan-300 flex items-center gap-1">
                  <span>EXPLORE_STUDY</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
