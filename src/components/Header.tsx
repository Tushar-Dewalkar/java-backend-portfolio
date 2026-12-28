import React, { useState, useEffect } from 'react';
import { ActiveSection } from '../types';
import { toggleTheme } from '../lib/theme';
import { ArrowRight, Menu, X, Sun, Moon, Terminal } from 'lucide-react';

interface HeaderProps {
  activeSection: ActiveSection;
  onNavigate: (section: ActiveSection) => void;
  onOpenResume: () => void;
  onOpenTerminal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  onNavigate,
  onOpenTerminal,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { id: ActiveSection; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleItemClick = (id: ActiveSection) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-shadow duration-200 luxury-header ${
        scrolled ? 'shadow-lg' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Imperial Monogram Emblem */}
        <button
          type="button"
          onClick={() => handleItemClick('home')}
          className="flex items-center gap-2.5 cursor-pointer group text-left shrink-0"
          id="nav-brand-logo"
        >
          <svg
            viewBox="0 0 36 28"
            className="w-8 h-7 text-[var(--accent-gold)] transition-transform group-hover:scale-105"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M2 5H17M9.5 5V24M18 5H24.5C30.2 5 34 9.2 34 14.5C34 19.8 30.2 24 24.5 24H18V5Z"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-display text-sm sm:text-base font-semibold tracking-tight text-[var(--text-primary)]">
            Tushar Dewalkar
          </span>
        </button>

        {/* Center Navigation matching clean executive rhythm */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Primary navigation">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleItemClick(item.id)}
                id={`nav-link-${item.id}`}
                className={`relative py-1.5 text-xs sm:text-[13px] font-medium tracking-wide transition-colors ${
                  isActive
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span>{item.label}</span>
                {isActive ? (
                  <span
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[var(--accent-gold)]"
                    aria-hidden="true"
                  />
                ) : null}
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            id="theme-toggle-btn"
            onClick={() => toggleTheme()}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-medium luxury-btn-ghost"
            title="Switch Obsidian / Ivory theme"
          >
            <span className="theme-icon-to-dark items-center gap-1.5">
              <Moon className="w-3.5 h-3.5 text-[var(--accent-royal)]" aria-hidden="true" />
              <span className="hidden lg:inline">Obsidian</span>
              <span className="sr-only">Switch to dark theme</span>
            </span>
            <span className="theme-icon-to-light items-center gap-1.5">
              <Sun className="w-3.5 h-3.5 text-[var(--accent-gold)]" aria-hidden="true" />
              <span className="hidden lg:inline">Ivory</span>
              <span className="sr-only">Switch to light theme</span>
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenTerminal}
            id="nav-terminal-btn"
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-mono luxury-btn-ghost"
            title="Open Interactive CLI"
          >
            <Terminal className="w-3.5 h-3.5 text-[var(--accent-gold)]" aria-hidden="true" />
            <span>CLI</span>
          </button>

          <button
            type="button"
            onClick={() => handleItemClick('contact')}
            id="nav-lets-talk-btn"
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold luxury-btn-ghost border-[var(--border-strong)] hover:border-[var(--accent-gold)]"
          >
            <span>Let&apos;s Talk</span>
            <ArrowRight className="w-3.5 h-3.5 text-[var(--accent-gold)]" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            id="mobile-menu-toggle"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="md:hidden p-2 rounded-lg luxury-btn-ghost"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 pt-2 pb-4 space-y-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleItemClick(item.id)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-medium flex items-center justify-between ${
                  isActive
                    ? 'bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] border border-[var(--accent-gold)]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-recessed)]'
                }`}
              >
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
