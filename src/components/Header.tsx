import React, { useState, useEffect } from 'react';
import { ActiveSection } from '../types';
import { PERSONAL_INFO } from '../data/portfolioData';
import { toggleTheme } from '../lib/theme';
import { Terminal, FileText, Menu, X, Sun, Moon } from 'lucide-react';

interface HeaderProps {
  activeSection: ActiveSection;
  onNavigate: (section: ActiveSection) => void;
  onOpenResume: () => void;
  onOpenTerminal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  onNavigate,
  onOpenResume,
  onOpenTerminal,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { id: ActiveSection; label: string; number: string }[] = [
    { id: 'about', label: 'About', number: '01' },
    { id: 'skills', label: 'Skills', number: '02' },
    { id: 'experience', label: 'Experience', number: '03' },
    { id: 'projects', label: 'Projects', number: '04' },
    { id: 'certifications', label: 'Credentials', number: '05' },
    { id: 'contact', label: 'Contact', number: '06' },
  ];

  const handleItemClick = (id: ActiveSection) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-shadow duration-200 luxury-header ${
        scrolled ? 'shadow-md' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Royal Crest Brand */}
        <button
          type="button"
          onClick={() => handleItemClick('home')}
          className="flex items-center gap-3 cursor-pointer group text-left"
          id="nav-brand-logo"
        >
          <div className="flex items-center justify-center w-9 h-9 rounded-lg luxury-card group-hover:border-[var(--accent-gold)]">
            <span className="font-display text-base font-bold text-[var(--accent-gold)] tracking-tight">
              {PERSONAL_INFO.shortName}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs tracking-[0.18em] text-[var(--text-primary)] font-semibold uppercase">
              {PERSONAL_INFO.brandName}
            </span>
            <span
              className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--status-emerald)]"
              aria-hidden="true"
            />
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Primary navigation">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleItemClick(item.id)}
                id={`nav-link-${item.id}`}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium tracking-wide transition-colors flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] border border-[var(--accent-gold)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-recessed)]'
                }`}
              >
                <span className="font-mono text-[10px] text-[var(--text-muted)]">{item.number}</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {/* Light / Dark Luxury Switch */}
          <button
            type="button"
            id="theme-toggle-btn"
            onClick={() => toggleTheme()}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium luxury-btn-ghost"
            title="Switch Light / Dark theme"
          >
            <span className="theme-icon-to-dark items-center gap-1.5">
              <Moon className="w-3.5 h-3.5 text-[var(--accent-royal)]" aria-hidden="true" />
              <span className="hidden sm:inline">Obsidian</span>
              <span className="sr-only">Switch to dark theme</span>
            </span>
            <span className="theme-icon-to-light items-center gap-1.5">
              <Sun className="w-3.5 h-3.5 text-[var(--accent-gold)]" aria-hidden="true" />
              <span className="hidden sm:inline">Ivory</span>
              <span className="sr-only">Switch to light theme</span>
            </span>
          </button>

          {/* Interactive Shell */}
          <button
            type="button"
            onClick={onOpenTerminal}
            id="nav-terminal-btn"
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-mono luxury-btn-ghost"
            title="Open Interactive CLI"
          >
            <Terminal className="w-3.5 h-3.5 text-[var(--accent-gold)]" aria-hidden="true" />
            <span className="hidden sm:inline">CLI</span>
          </button>

          {/* Resume CTA */}
          <button
            type="button"
            onClick={onOpenResume}
            id="nav-resume-btn"
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold luxury-btn-primary"
          >
            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Resume</span>
          </button>

          {/* Mobile Menu Toggle */}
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
                <span className="font-mono text-[var(--text-muted)]">{item.number}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
