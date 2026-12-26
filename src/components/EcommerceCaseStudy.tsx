import React, { useState } from 'react';
import { ECOMMERCE_DATA } from '../data/portfolioData';
import { ActiveSection } from '../types';
import { ArrowLeft, Github, ExternalLink, ShoppingBag, Plus, Minus } from 'lucide-react';

interface EcommerceCaseStudyProps {
  onNavigate: (section: ActiveSection) => void;
}

export const EcommerceCaseStudy: React.FC<EcommerceCaseStudyProps> = ({ onNavigate }) => {
  const [cartItems, setCartItems] = useState([
    { id: '1', name: 'Studio Pro Wireless', price: 349.99, quantity: 1 },
    { id: '2', name: 'Solo Matte Black', price: 199.99, quantity: 1 },
  ]);

  const updateQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const totalAmount = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="relative z-10 py-12 space-y-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => onNavigate('projects')}
          id="back-to-projects-from-ecom-btn"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono luxury-btn-ghost mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Selected Projects</span>
        </button>

        <div className="luxury-card rounded-2xl p-6 sm:p-10 space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider rounded bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] border border-[var(--accent-gold)]">
              FRONTEND CASE STUDY
            </span>
            <span className="px-2.5 py-0.5 text-[10px] font-mono rounded luxury-chip">
              RESPONSIVE WEB
            </span>
          </div>

          <div className="space-y-3">
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-[var(--text-primary)] tracking-tight">
              {ECOMMERCE_DATA.title}
            </h1>
            <p className="text-lg sm:text-xl text-[var(--accent-royal)] font-medium">
              {ECOMMERCE_DATA.subtitle}
            </p>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-3xl leading-relaxed">
              {ECOMMERCE_DATA.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[var(--border-subtle)]">
            <div className="flex flex-wrap gap-2">
              {ECOMMERCE_DATA.tags.map((t, idx) => (
                <span key={idx} className="px-3 py-1 text-xs font-mono rounded-md luxury-chip">
                  {t}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              <a
                href={ECOMMERCE_DATA.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold luxury-btn-primary"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Live Demo</span>
              </a>
              <a
                href={ECOMMERCE_DATA.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono luxury-btn-ghost"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub Repository</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Overview */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="luxury-card rounded-2xl p-6 sm:p-8 space-y-4">
          <h2 className="font-mono text-xs font-bold text-[var(--accent-gold)] tracking-wider uppercase">
            01 · Overview &amp; Modules
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-3xl">
            {ECOMMERCE_DATA.overview}
          </p>
          <ul className="space-y-2 text-xs sm:text-sm text-[var(--text-secondary)]">
            {ECOMMERCE_DATA.features.map((feat, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-[var(--accent-gold)] font-mono">◆</span>
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          <div className="browser-frame mt-4">
            <div className="browser-chrome">
              <div className="browser-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="browser-url">tushar-dewalkar.github.io/Beats-Headphones-Webpage</span>
            </div>
            <img
              src="/images/beats-headphones.png"
              alt="Beats 3 Live Storefront Preview"
              className="w-full h-auto block"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="luxury-card rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-[var(--border-subtle)]">
              <span className="text-xs font-mono text-[var(--accent-gold)] font-semibold">
                styles/grid.css
              </span>
              <span className="text-[10px] font-mono text-[var(--text-muted)]">CSS Grid</span>
            </div>
            <pre className="luxury-code-panel text-xs font-mono p-4 rounded-xl leading-relaxed overflow-x-auto">
              {ECOMMERCE_DATA.cssSnippet}
            </pre>
          </div>

          <div className="luxury-card rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-[var(--border-subtle)]">
              <span className="text-xs font-mono text-[var(--accent-gold)] font-semibold">
                js/cartState.js
              </span>
              <span className="text-[10px] font-mono text-[var(--text-muted)]">Cart Reducer</span>
            </div>
            <pre className="luxury-code-panel text-xs font-mono p-4 rounded-xl leading-relaxed overflow-x-auto">
              {ECOMMERCE_DATA.jsSnippet}
            </pre>
          </div>
        </div>

        {/* Interactive Cart Demo */}
        <div className="luxury-card rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-[var(--accent-gold)]" />
              <span className="font-mono text-xs font-bold text-[var(--text-primary)] uppercase">
                Interactive Cart State Runner
              </span>
            </div>
            <span className="text-xs font-mono font-semibold text-[var(--status-emerald)]">
              Total: ${totalAmount.toFixed(2)}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-xl luxury-recessed flex items-center justify-between"
              >
                <div>
                  <div className="text-xs font-semibold text-[var(--text-primary)]">
                    {item.name}
                  </div>
                  <div className="text-[11px] font-mono text-[var(--accent-gold)] mt-0.5">
                    ${item.price} each
                  </div>
                </div>
                <div className="flex items-center gap-2 font-mono">
                  <button
                    type="button"
                    aria-label={`Decrease ${item.name}`}
                    onClick={() => updateQuantity(item.id, -1)}
                    className="p-1.5 rounded-lg luxury-btn-ghost"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="text-xs px-2 text-[var(--text-primary)] font-bold">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    aria-label={`Increase ${item.name}`}
                    onClick={() => updateQuantity(item.id, 1)}
                    className="p-1.5 rounded-lg luxury-btn-ghost"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {cartItems.length === 0 && (
            <div className="text-center py-6 text-xs font-mono text-[var(--text-muted)]">
              Cart is empty.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
