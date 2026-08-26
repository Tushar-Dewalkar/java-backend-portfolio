import React, { useState, useEffect } from 'react';
import { ActiveSection } from '../types';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Terminal, FileText, Menu, X, Code, ExternalLink, Cpu } from 'lucide-react';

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
  onOpenTerminal
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { id: ActiveSection; label: string; number: string }[] = [
    { id: 'about', label: 'ABOUT', number: '01' },
    { id: 'skills', label: 'SKILLS', number: '02' },
    { id: 'experience', label: 'EXPERIENCE', number: '03' },
    { id: 'projects', label: 'PROJECTS', number: '04' },
    { id: 'certifications', label: 'CERTIFICATIONS', number: '05' },
    { id: 'contact', label: 'CONTACT', number: '06' },
  ];

  const handleItemClick = (id: ActiveSection) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className={`sticky top-0 z-40 w-full transition-all duration-200 ${
      scrolled 
        ? 'bg-[#0A0A0B]/90 backdrop-blur-md border-b border-[#1E293B] shadow-lg' 
        : 'bg-[#0A0A0B]/60 backdrop-blur-sm border-b border-[#1E293B]/50'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div 
          onClick={() => handleItemClick('home')}
          className="flex items-center gap-3 cursor-pointer group select-none"
          id="nav-brand-logo"
        >
          <div className="flex items-center justify-center w-8 h-8 rounded bg-[#111113] border border-[#1E293B] group-hover:border-[#0EA5E9] transition-colors">
            <span className="font-mono text-sm font-bold text-[#89ceff] tracking-tighter">
              {PERSONAL_INFO.shortName}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs tracking-wider text-slate-300 font-semibold uppercase group-hover:text-white transition-colors">
              {PERSONAL_INFO.brandName}
            </span>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                id={`nav-link-${item.id}`}
                className={`px-3 py-1.5 rounded text-xs font-mono tracking-wide transition-all flex items-center gap-1.5 ${
                  isActive
                    ? 'text-[#89ceff] bg-[#1E293B]/80 border border-[#0EA5E9]/40 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-[#1E293B]/40'
                }`}
              >
                <span className="text-slate-500 text-[10px]">{item.number}.</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {/* Terminal Launcher */}
          <button
            onClick={onOpenTerminal}
            id="nav-terminal-btn"
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs font-mono text-slate-300 bg-[#111113] hover:bg-[#1E293B] border border-[#1E293B] hover:border-cyan-500/50 transition-colors"
            title="Open Interactive Shell"
          >
            <Terminal className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden sm:inline">Shell</span>
          </button>

          {/* Resume CTA */}
          <button
            onClick={onOpenResume}
            id="nav-resume-btn"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium text-white bg-[#0EA5E9] hover:bg-[#0284c7] border border-[#38bdf8]/30 shadow-sm transition-all"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Resume</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            id="mobile-menu-toggle"
            className="md:hidden p-1.5 text-slate-400 hover:text-white hover:bg-[#1E293B] rounded transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#1E293B] bg-[#0A0A0B]/95 backdrop-blur-xl px-4 pt-2 pb-4 space-y-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                className={`w-full text-left px-3 py-2.5 rounded text-xs font-mono flex items-center justify-between ${
                  isActive
                    ? 'text-[#89ceff] bg-[#1E293B] border-l-2 border-[#0EA5E9]'
                    : 'text-slate-400 hover:text-white hover:bg-[#111113]'
                }`}
              >
                <span>{item.label}</span>
                <span className="text-slate-500">{item.number}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
