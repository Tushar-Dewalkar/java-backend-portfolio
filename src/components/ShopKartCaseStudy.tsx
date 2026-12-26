import React, { useState } from 'react';
import { SHOPKART_DATA } from '../data/portfolioData';
import { ActiveSection } from '../types';
import { ArrowLeft, Database, Play, ChevronRight, Sparkles } from 'lucide-react';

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
    }, 450);
  };

  return (
    <div className="relative z-10 py-12 space-y-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => onNavigate('projects')}
          id="back-to-projects-btn"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono luxury-btn-ghost mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Selected Projects</span>
        </button>

        <div className="luxury-card rounded-2xl p-6 sm:p-10 space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider rounded bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] border border-[var(--accent-gold)]">
              ARCHITECTURE CASE STUDY
            </span>
            <span className="px-2.5 py-0.5 text-[10px] font-mono rounded luxury-chip">
              JAVA · SPRING BOOT · REACT
            </span>
          </div>

          <div className="space-y-3">
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-[var(--text-primary)] tracking-tight">
              {SHOPKART_DATA.title}
            </h1>
            <p className="text-lg sm:text-xl text-[var(--accent-royal)] font-medium">
              {SHOPKART_DATA.subtitle}
            </p>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-3xl leading-relaxed">
              {SHOPKART_DATA.tagline}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-[var(--border-subtle)] font-mono text-xs">
            <div className="p-3.5 rounded-xl luxury-recessed">
              <span className="text-[var(--text-muted)] block text-[10px]">ROLE</span>
              <span className="text-[var(--text-primary)] font-semibold">Java Developer Intern</span>
            </div>
            <div className="p-3.5 rounded-xl luxury-recessed">
              <span className="text-[var(--text-muted)] block text-[10px]">BACKEND</span>
              <span className="text-[var(--accent-royal)] font-semibold">Spring Boot / MVC</span>
            </div>
            <div className="p-3.5 rounded-xl luxury-recessed">
              <span className="text-[var(--text-muted)] block text-[10px]">PERSISTENCE</span>
              <span className="text-[var(--accent-gold)] font-semibold">Hibernate + MySQL</span>
            </div>
            <div className="p-3.5 rounded-xl luxury-recessed">
              <span className="text-[var(--text-muted)] block text-[10px]">FRONTEND</span>
              <span className="text-[var(--status-emerald)] font-semibold">React.js</span>
            </div>
          </div>

          <div className="browser-frame mt-2">
            <div className="browser-chrome">
              <div className="browser-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="browser-url">shopkart.local / architecture-overview</span>
            </div>
            <img
              src="/images/shopkart.png"
              alt="ShopKart Multi-Tier Spring Boot Architecture"
              className="w-full h-auto block"
            />
          </div>
        </div>
      </div>

      {/* Layers */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center gap-4">
          <span className="font-mono text-xs font-semibold text-[var(--accent-gold)] tracking-wider uppercase">
            01 · Layered Architecture
          </span>
          <div className="luxury-gold-rule flex-1" />
        </div>

        <div className="luxury-card rounded-2xl p-6 space-y-3">
          {SHOPKART_DATA.architectureLayers.map((layer, idx) => {
            const isSelected = selectedLayerIndex === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedLayerIndex(isSelected ? null : idx)}
                className={`w-full text-left p-4 rounded-xl border transition-all ${
                  isSelected
                    ? 'bg-[var(--accent-gold-soft)] border-[var(--accent-gold)]'
                    : 'luxury-recessed hover:border-[var(--accent-gold)]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-lg luxury-card flex items-center justify-center font-mono text-xs text-[var(--accent-gold)]">
                      0{idx + 1}
                    </div>
                    <span className="font-mono text-sm font-semibold text-[var(--text-primary)]">
                      {layer.name}
                    </span>
                  </div>
                  <ChevronRight
                    className={`w-4 h-4 text-[var(--text-muted)] transition-transform ${
                      isSelected ? 'rotate-90 text-[var(--accent-gold)]' : ''
                    }`}
                  />
                </div>
                <p className="text-xs text-[var(--text-secondary)] mt-2 pl-9">{layer.desc}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Domain Contexts */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center gap-4">
          <span className="font-mono text-xs font-semibold text-[var(--accent-gold)] tracking-wider uppercase">
            02 · Bounded Modules
          </span>
          <div className="luxury-gold-rule flex-1" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SHOPKART_DATA.domainContexts.map((dc, idx) => (
            <div key={idx} className="luxury-card rounded-2xl p-5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-[var(--text-primary)]">
                  {dc.title}
                </span>
                <span className="font-mono text-[10px] text-[var(--accent-gold)]">0{idx + 1}</span>
              </div>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                {dc.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* API Console */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center gap-4">
          <span className="font-mono text-xs font-semibold text-[var(--accent-gold)] tracking-wider uppercase">
            03 · REST Contract Simulator
          </span>
          <div className="luxury-gold-rule flex-1" />
        </div>

        <div className="luxury-card rounded-2xl overflow-hidden">
          <div className="flex flex-wrap border-b border-[var(--border-subtle)] luxury-recessed">
            {SHOPKART_DATA.apiEndpoints.map((ep, idx) => {
              const isSelected = activeEndpointIndex === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setActiveEndpointIndex(idx);
                    setApiExecutionResult(null);
                  }}
                  className={`px-4 py-3 text-xs font-mono flex items-center gap-2 border-r border-[var(--border-subtle)] transition-colors ${
                    isSelected
                      ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-b-2 border-b-[var(--accent-gold)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]">
                    {ep.method}
                  </span>
                  <span>{ep.path}</span>
                </button>
              );
            })}
          </div>

          <div className="p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h4 className="text-sm font-semibold text-[var(--text-primary)] font-mono">
                  {activeEndpoint.method} {activeEndpoint.path}
                </h4>
                <p className="text-xs text-[var(--text-secondary)] mt-1">
                  {activeEndpoint.description}
                </p>
              </div>

              <button
                type="button"
                onClick={handleTestEndpoint}
                id="execute-api-btn"
                disabled={isExecutingApi}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-semibold luxury-btn-primary self-start"
              >
                <Play className={`w-3 h-3 ${isExecutingApi ? 'animate-spin' : ''}`} />
                <span>{isExecutingApi ? 'Simulating...' : 'Simulate Request'}</span>
              </button>
            </div>

            <pre className="luxury-code-panel p-4 rounded-xl text-xs font-mono overflow-x-auto leading-relaxed">
              {apiExecutionResult || activeEndpoint.sampleResponse}
            </pre>
          </div>
        </div>
      </div>

      {/* Contributions & Persistence */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="luxury-card rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[var(--accent-gold)] uppercase pb-2 border-b border-[var(--border-subtle)]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Key Implementation Work</span>
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              {SHOPKART_DATA.contributions.map((con, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="text-[var(--accent-gold)] font-mono mt-0.5">◆</span>
                  <span>{con}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="luxury-card rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[var(--accent-gold)] uppercase pb-2 border-b border-[var(--border-subtle)]">
              <Database className="w-3.5 h-3.5" />
              <span>Relational Entities</span>
            </div>
            <div className="space-y-2.5 text-xs">
              <div className="p-3 rounded-xl luxury-recessed">
                <span className="font-mono font-semibold text-[var(--accent-royal)]">
                  User 1:N Orders
                </span>
                <p className="text-[var(--text-secondary)] mt-0.5">
                  Mapped customer sessions and order histories with JPA relationships.
                </p>
              </div>
              <div className="p-3 rounded-xl luxury-recessed">
                <span className="font-mono font-semibold text-[var(--accent-royal)]">
                  Catalog &amp; Cart Persistence
                </span>
                <p className="text-[var(--text-secondary)] mt-0.5">
                  Normalized tables ensuring consistent inventory and checkout state.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
