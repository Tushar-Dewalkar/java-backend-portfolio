import React, { useState } from 'react';
import { ECOMMERCE_DATA } from '../data/portfolioData';
import { ActiveSection } from '../types';
import { ArrowLeft, Github, ExternalLink, Code, Layers, ShoppingBag, Plus, Minus, Check, Sparkles } from 'lucide-react';

interface EcommerceCaseStudyProps {
  onNavigate: (section: ActiveSection) => void;
}

export const EcommerceCaseStudy: React.FC<EcommerceCaseStudyProps> = ({ onNavigate }) => {
  const [cartCount, setCartCount] = useState(2);
  const [cartItems, setCartItems] = useState([
    { id: '1', name: 'Beats Studio Pro Wireless', price: 349.99, quantity: 1 },
    { id: '2', name: 'Beats Solo 4 Matte Black', price: 199.99, quantity: 1 },
  ]);

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => {
      return prev.map(item => {
        if (item.id === id) {
          const newQty = Math.max(0, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      }).filter(item => item.quantity > 0);
    });
  };

  const totalAmount = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="relative z-10 py-12 space-y-16 animate-fadeIn">
      {/* Back Button & Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => onNavigate('projects')}
          id="back-to-projects-from-ecom-btn"
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono text-slate-400 hover:text-white bg-[#111113] border border-[#1E293B] hover:border-[#0EA5E9] transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Project Log</span>
        </button>

        {/* Hero Header */}
        <div className="card-surface rounded-2xl p-6 sm:p-10 border border-[#1E293B] space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider rounded bg-purple-950/40 text-purple-300 border border-purple-800/40">
              FRONTEND ARCHITECTURE CASE STUDY
            </span>
            <span className="px-2.5 py-0.5 text-[10px] font-mono rounded bg-[#0EA5E9]/10 text-[#0EA5E9] border border-[#0EA5E9]/30">
              RESPONSIVE_WEB
            </span>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              {ECOMMERCE_DATA.title}
            </h1>
            <p className="text-xl text-[#89ceff] font-medium">
              {ECOMMERCE_DATA.subtitle}
            </p>
            <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed font-sans">
              {ECOMMERCE_DATA.tagline}
            </p>
          </div>

          {/* Tags & GitHub Link */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#1E293B]">
            <div className="flex flex-wrap gap-2">
              {ECOMMERCE_DATA.tags.map((t, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 text-xs font-mono rounded bg-[#0A0A0B] text-slate-300 border border-[#1E293B]"
                >
                  {t}
                </span>
              ))}
            </div>

            <a
              href={ECOMMERCE_DATA.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-mono font-semibold text-white bg-[#0EA5E9] hover:bg-[#0284c7] border border-[#38bdf8]/40 shadow-sm transition-all"
            >
              <Github className="w-3.5 h-3.5" />
              <span>Source Repository</span>
            </a>
          </div>
        </div>
      </div>

      {/* Overview & Live Screenshot */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold text-[#89ceff] tracking-wider uppercase">
                01. PROJECT_OVERVIEW
              </span>
              <div className="h-px bg-[#1E293B] flex-1"></div>
            </div>

            <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed">
              {ECOMMERCE_DATA.overview}
            </p>

            {/* Feature List */}
            <div className="space-y-2 pt-2">
              <h4 className="text-xs font-mono uppercase text-[#89ceff] tracking-wider">Key Functional Modules</h4>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                {ECOMMERCE_DATA.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#0EA5E9] font-mono mt-0.5">▹</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6 card-surface rounded-xl overflow-hidden border border-[#1E293B] p-3">
            <img
              src={ECOMMERCE_DATA.heroImage}
              alt="Beats E-Commerce Platform UI"
              className="w-full h-auto rounded-lg object-contain shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>

      {/* Code Implementations & Interactive Cart State Demo */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-[#89ceff] tracking-wider uppercase">
              02. FRONTEND_IMPLEMENTATION
            </span>
            <span className="text-xs text-slate-500 font-mono hidden sm:inline">// CSS Architecture & JS State Dispatching</span>
          </div>
          <div className="h-px bg-[#1E293B] flex-1"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* CSS Snippet */}
          <div className="card-surface rounded-xl p-5 border border-[#1E293B] space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-[#1E293B]">
              <span className="text-xs font-mono text-[#89ceff] font-semibold">styles/grid.css</span>
              <span className="text-[10px] font-mono text-slate-500">CSS Grid Layout</span>
            </div>
            <pre className="text-xs font-mono text-slate-300 p-4 bg-[#0A0A0B] rounded-lg border border-slate-900 leading-relaxed overflow-x-auto">
              {ECOMMERCE_DATA.cssSnippet}
            </pre>
          </div>

          {/* JS Snippet */}
          <div className="card-surface rounded-xl p-5 border border-[#1E293B] space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-[#1E293B]">
              <span className="text-xs font-mono text-amber-400 font-semibold">js/cartState.js</span>
              <span className="text-[10px] font-mono text-slate-500">Vanilla State Reducer</span>
            </div>
            <pre className="text-xs font-mono text-slate-300 p-4 bg-[#0A0A0B] rounded-lg border border-slate-900 leading-relaxed overflow-x-auto">
              {ECOMMERCE_DATA.jsSnippet}
            </pre>
          </div>
        </div>

        {/* Live Interactive Cart State Demo */}
        <div className="card-surface rounded-xl p-6 border border-[#1E293B] space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-[#1E293B]">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-[#0EA5E9]" />
              <span className="font-mono text-xs font-bold text-white uppercase">
                Interactive State Runner (Live JavaScript Dispatch Simulator)
              </span>
            </div>
            <span className="text-xs font-mono text-emerald-400">Total: ${totalAmount.toFixed(2)}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {cartItems.map((item) => (
              <div key={item.id} className="p-4 rounded-lg bg-[#0A0A0B] border border-[#1E293B] flex items-center justify-between">
                <div>
                  <div className="text-xs font-semibold text-white">{item.name}</div>
                  <div className="text-[11px] font-mono text-[#0EA5E9] mt-0.5">${item.price} each</div>
                </div>
                <div className="flex items-center gap-2 font-mono">
                  <button
                    onClick={() => updateQuantity(item.id, -1)}
                    className="p-1 rounded bg-[#1E293B] hover:bg-slate-700 text-white"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="text-xs px-2 text-white font-bold">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, 1)}
                    className="p-1 rounded bg-[#1E293B] hover:bg-slate-700 text-white"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {cartItems.length === 0 && (
            <div className="text-center py-6 text-xs font-mono text-slate-500">
              Cart is currently empty. Resetting items...
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
