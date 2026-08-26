import React, { useState } from 'react';
import { SHOPKART_DATA } from '../data/portfolioData';
import { ActiveSection } from '../types';
import { ArrowLeft, Server, Database, Shield, Layers, Code, Play, CheckCircle2, ChevronRight, Copy, Terminal, ExternalLink, Sparkles } from 'lucide-react';

interface ShopKartCaseStudyProps {
  onNavigate: (section: ActiveSection) => void;
}

export const ShopKartCaseStudy: React.FC<ShopKartCaseStudyProps> = ({ onNavigate }) => {
  const [activeEndpointIndex, setActiveEndpointIndex] = useState(0);
  const [selectedLayerIndex, setSelectedLayerIndex] = useState<number | null>(null);
  const [isExecutingApi, setIsExecutingApi] = useState(false);
  const [apiExecutionResult, setApiExecutionResult] = useState<string | null>(null);

  const activeEndpoint = SHOPKART_DATA.apiEndpoints[activeEndpointIndex];

  const handleTestEndpoint = () => {
    setIsExecutingApi(true);
    setApiExecutionResult(null);
    setTimeout(() => {
      setIsExecutingApi(false);
      setApiExecutionResult(activeEndpoint.sampleResponse || '{"status": 200}');
    }, 600);
  };

  return (
    <div className="relative z-10 py-12 space-y-16 animate-fadeIn">
      {/* Back Button & Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => onNavigate('projects')}
          id="back-to-projects-btn"
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono text-slate-400 hover:text-white bg-[#111113] border border-[#1E293B] hover:border-[#0EA5E9] transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Project Log</span>
        </button>

        {/* Hero Header */}
        <div className="card-surface rounded-2xl p-6 sm:p-10 border border-[#1E293B] space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider rounded bg-[#0EA5E9]/10 text-[#0EA5E9] border border-[#0EA5E9]/30">
              SYSTEM ARCHITECTURE CASE STUDY
            </span>
            <span className="px-2.5 py-0.5 text-[10px] font-mono rounded bg-emerald-950/50 text-emerald-400 border border-emerald-800/40">
              ENTERPRISE_JAVA_21
            </span>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              {SHOPKART_DATA.title}
            </h1>
            <p className="text-xl text-[#89ceff] font-medium">
              {SHOPKART_DATA.subtitle}
            </p>
            <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed font-sans">
              {SHOPKART_DATA.tagline}
            </p>
          </div>

          {/* Metadata Specs Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-[#1E293B] font-mono text-xs">
            <div className="p-3 rounded bg-[#0A0A0B] border border-[#1E293B]">
              <span className="text-slate-500 block text-[10px]">ROLE</span>
              <span className="text-white font-semibold">Java Backend Intern</span>
            </div>
            <div className="p-3 rounded bg-[#0A0A0B] border border-[#1E293B]">
              <span className="text-slate-500 block text-[10px]">CORE_FRAMEWORK</span>
              <span className="text-[#0EA5E9] font-semibold">Spring Boot 3.2</span>
            </div>
            <div className="p-3 rounded bg-[#0A0A0B] border border-[#1E293B]">
              <span className="text-slate-500 block text-[10px]">DATABASE</span>
              <span className="text-purple-400 font-semibold">MySQL + JPA</span>
            </div>
            <div className="p-3 rounded bg-[#0A0A0B] border border-[#1E293B]">
              <span className="text-slate-500 block text-[10px]">SECURITY</span>
              <span className="text-emerald-400 font-semibold">JWT + Spring Security</span>
            </div>
          </div>
        </div>
      </div>

      {/* Blueprint Architecture Diagram */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-[#89ceff] tracking-wider uppercase">
              01. SYSTEM_ARCHITECTURE
            </span>
            <span className="text-xs text-slate-500 font-mono hidden sm:inline">// Multi-Tier Processing Pipeline</span>
          </div>
          <div className="h-px bg-[#1E293B] flex-1"></div>
        </div>

        {/* Diagram Image / Visual */}
        <div className="card-surface rounded-xl p-6 border border-[#1E293B] space-y-6">
          <div className="flex items-center justify-between">
            <div className="text-sm font-semibold text-white">Interactive Processing Pipeline</div>
            <span className="text-xs font-mono text-slate-400">Click layer to inspect module</span>
          </div>

          {/* Visual Architecture Layers */}
          <div className="space-y-3">
            {SHOPKART_DATA.architectureLayers.map((layer, idx) => {
              const isSelected = selectedLayerIndex === idx;
              return (
                <div
                  key={idx}
                  onClick={() => setSelectedLayerIndex(isSelected ? null : idx)}
                  className={`p-4 rounded-lg border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#1E293B] border-[#0EA5E9] shadow-lg shadow-cyan-950/30'
                      : 'bg-[#0A0A0B] border-[#1E293B] hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded bg-[#111113] border border-slate-700 flex items-center justify-center font-mono text-xs text-[#0EA5E9]">
                        0{idx + 1}
                      </div>
                      <span className="font-mono text-sm font-bold text-white tracking-wide">
                        {layer.name}
                      </span>
                    </div>
                    <ChevronRight className={`w-4 h-4 text-slate-500 transition-transform ${isSelected ? 'rotate-90 text-[#0EA5E9]' : ''}`} />
                  </div>
                  <p className="text-xs text-slate-400 font-sans mt-2 pl-9">
                    {layer.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Domain Contexts */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-[#89ceff] tracking-wider uppercase">
              02. DOMAIN_CONTEXTS
            </span>
            <span className="text-xs text-slate-500 font-mono hidden sm:inline">// Bounded Service Modules</span>
          </div>
          <div className="h-px bg-[#1E293B] flex-1"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SHOPKART_DATA.domainContexts.map((dc, idx) => (
            <div
              key={idx}
              className="card-surface rounded-xl p-5 border border-[#1E293B] space-y-2 hover:border-[#0EA5E9]/60 transition-colors"
            >
              <div className="flex items-center justify-between pb-1">
                <span className="font-mono text-xs font-semibold text-white">{dc.title}</span>
                <span className="font-mono text-[10px] text-[#0EA5E9]">MOD_{idx + 1}</span>
              </div>
              <p className="text-xs text-slate-400 font-sans leading-relaxed">
                {dc.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* RESTful Endpoints Interactive Console */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-[#89ceff] tracking-wider uppercase">
              03. RESTFUL_ENDPOINTS
            </span>
            <span className="text-xs text-slate-500 font-mono hidden sm:inline">// Live API Simulator</span>
          </div>
          <div className="h-px bg-[#1E293B] flex-1"></div>
        </div>

        <div className="card-surface rounded-xl overflow-hidden border border-[#1E293B]">
          {/* Tabs for Endpoints */}
          <div className="flex flex-wrap border-b border-[#1E293B] bg-[#0A0A0B]/80">
            {SHOPKART_DATA.apiEndpoints.map((ep, idx) => {
              const isSelected = activeEndpointIndex === idx;
              return (
                <button
                  key={idx}
                  onClick={() => {
                    setActiveEndpointIndex(idx);
                    setApiExecutionResult(null);
                  }}
                  className={`px-4 py-3 text-xs font-mono flex items-center gap-2 transition-colors border-r border-[#1E293B] ${
                    isSelected
                      ? 'bg-[#111113] text-white border-b-2 border-b-[#0EA5E9]'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-[#111113]/50'
                  }`}
                >
                  <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                    ep.method === 'GET' ? 'bg-emerald-950 text-emerald-400' : 'bg-amber-950 text-amber-400'
                  }`}>
                    {ep.method}
                  </span>
                  <span>{ep.path}</span>
                </button>
              );
            })}
          </div>

          {/* Active Endpoint Info & Live Dispatch */}
          <div className="p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h4 className="text-sm font-semibold text-white font-mono">{activeEndpoint.method} {activeEndpoint.path}</h4>
                <p className="text-xs text-slate-400 mt-1">{activeEndpoint.description}</p>
              </div>

              <button
                onClick={handleTestEndpoint}
                id="execute-api-btn"
                disabled={isExecutingApi}
                className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-mono font-semibold text-white bg-[#0EA5E9] hover:bg-[#0284c7] border border-[#38bdf8]/40 shadow-sm transition-all self-start sm:self-auto"
              >
                <Play className={`w-3 h-3 ${isExecutingApi ? 'animate-spin' : ''}`} />
                <span>{isExecutingApi ? 'Invoking JVM...' : 'Execute Request'}</span>
              </button>
            </div>

            {/* Response Payload Box */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <span>Response Payload (JSON):</span>
                <span className="text-emerald-400">HTTP/1.1 200 OK</span>
              </div>
              <pre className="p-4 rounded-lg bg-[#0A0A0B] border border-[#1E293B] text-xs font-mono text-slate-300 overflow-x-auto leading-relaxed">
                {apiExecutionResult || activeEndpoint.sampleResponse}
              </pre>
            </div>
          </div>
        </div>
      </div>

      {/* Engineering Contributions & Database Strategy */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Key Contributions */}
          <div className="card-surface rounded-xl p-6 border border-[#1E293B] space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#89ceff] uppercase pb-2 border-b border-[#1E293B]">
              <Sparkles className="w-3.5 h-3.5 text-[#0EA5E9]" />
              <span>Core Engineering Contributions</span>
            </div>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
              {SHOPKART_DATA.contributions.map((con, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="text-[#0EA5E9] font-mono mt-1 text-xs">▹</span>
                  <span>{con}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Database Schema Strategy */}
          <div className="card-surface rounded-xl p-6 border border-[#1E293B] space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#89ceff] uppercase pb-2 border-b border-[#1E293B]">
              <Database className="w-3.5 h-3.5 text-purple-400" />
              <span>Relational Persistence Strategy</span>
            </div>
            <div className="space-y-2 text-xs font-mono text-slate-300">
              <div className="p-2.5 rounded bg-[#0A0A0B] border border-slate-900">
                <span className="text-[#0EA5E9] font-semibold">UserEntity 1:N Bookings</span>
                <p className="text-[11px] text-slate-400 mt-0.5">Bi-directional JPA relationship with cascade controls and lazy fetching.</p>
              </div>
              <div className="p-2.5 rounded bg-[#0A0A0B] border border-slate-900">
                <span className="text-[#0EA5E9] font-semibold">ShopEntity 1:N ServiceOfferings</span>
                <p className="text-[11px] text-slate-400 mt-0.5">Indexed geospatial and taxonomy coordinates for ultra-fast query times.</p>
              </div>
              <div className="p-2.5 rounded bg-[#0A0A0B] border border-slate-900">
                <span className="text-[#0EA5E9] font-semibold">OrderEntity N:1 CouponEngine</span>
                <p className="text-[11px] text-slate-400 mt-0.5">ACID transactional locks preventing double redemption of promotional rates.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
