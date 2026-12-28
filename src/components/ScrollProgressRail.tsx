import React, { useEffect, useState } from 'react';
import { ActiveSection } from '../types';

interface ScrollProgressRailProps {
  onNavigate: (section: ActiveSection) => void;
  onActiveChange?: (section: ActiveSection) => void;
}

const RAIL_SECTIONS: { id: ActiveSection; elementId: string; label: string }[] = [
  { id: 'home', elementId: 'hero', label: 'Home' },
  { id: 'about', elementId: 'about', label: 'About' },
  { id: 'projects', elementId: 'projects', label: 'Projects' },
  { id: 'skills', elementId: 'skills', label: 'Skills' },
  { id: 'experience', elementId: 'experience', label: 'Experience' },
  { id: 'contact', elementId: 'contact', label: 'Contact' },
];

export const ScrollProgressRail: React.FC<ScrollProgressRailProps> = ({
  onNavigate,
  onActiveChange,
}) => {
  const [currentId, setCurrentId] = useState<ActiveSection>('home');

  useEffect(() => {
    const elements = RAIL_SECTIONS.map((s) => ({
      section: s,
      el: document.getElementById(s.elementId),
    })).filter((x): x is { section: (typeof RAIL_SECTIONS)[number]; el: HTMLElement } => Boolean(x.el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const matched = elements.find((item) => item.el === visible[0].target);
          if (matched) {
            setCurrentId(matched.section.id);
            onActiveChange?.(matched.section.id);
          }
        }
      },
      { rootMargin: '-30% 0px -45% 0px', threshold: [0.1, 0.35, 0.65] },
    );

    elements.forEach(({ el }) => observer.observe(el));
    return () => observer.disconnect();
  }, [onActiveChange]);

  return (
    <aside
      aria-label="Section scroll tracker"
      className="fixed right-4 top-1/2 -translate-y-1/2 z-30 hidden xl:flex flex-col items-center gap-3 py-3"
    >
      <div
        aria-hidden="true"
        className="absolute top-3 bottom-3 w-px bg-[var(--border-subtle)]"
      />
      {RAIL_SECTIONS.map((item) => {
        const active = currentId === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            aria-label={`Jump to ${item.label}`}
            title={item.label}
            className="group relative z-10 flex items-center justify-center p-1"
          >
            <span
              className={`block rounded-full transition-all duration-200 ${
                active
                  ? 'w-3 h-3 bg-[var(--accent-gold)] ring-4 ring-[var(--accent-gold-soft)]'
                  : 'w-2 h-2 bg-[var(--bg-canvas)] border border-[var(--border-strong)] group-hover:border-[var(--accent-gold)] group-hover:scale-125'
              }`}
            />
            <span className="pointer-events-none absolute right-6 px-2 py-0.5 rounded-md luxury-glass-card text-[10px] font-mono text-[var(--text-primary)] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              {item.label}
            </span>
          </button>
        );
      })}
    </aside>
  );
};
