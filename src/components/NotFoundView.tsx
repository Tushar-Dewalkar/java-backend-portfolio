import React from 'react';
import { AlertTriangle, Home } from 'lucide-react';
import { ActiveSection } from '../types';

interface NotFoundViewProps {
  onNavigate: (section: ActiveSection) => void;
}

export const NotFoundView: React.FC<NotFoundViewProps> = ({ onNavigate }) => {
  return (
    <div className="relative z-10 py-24 min-h-[70vh] flex items-center justify-center">
      <div className="max-w-xl mx-auto px-4 text-center space-y-8">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full luxury-recessed text-[var(--accent-gold)] font-mono text-xs">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>HTTP 404 · ROUTE_NOT_FOUND</span>
          </div>
          <h1 className="font-display text-6xl sm:text-7xl font-bold text-[var(--text-primary)] tracking-tight">
            404
          </h1>
          <p className="text-sm font-mono text-[var(--text-secondary)]">
            No view registered for this route.
          </p>
        </div>

        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            id="not-found-home-btn"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-semibold luxury-btn-primary"
          >
            <Home className="w-4 h-4" />
            <span>Return Home</span>
          </button>
        </div>
      </div>
    </div>
  );
};
