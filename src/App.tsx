import React, { useState, useEffect } from 'react';
import { ActiveSection } from './types';
import { ShaderBackground } from './components/ShaderBackground';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { ShopKartCaseStudy } from './components/ShopKartCaseStudy';
import { EcommerceCaseStudy } from './components/EcommerceCaseStudy';
import { NotFoundView } from './components/NotFoundView';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { TerminalDrawer } from './components/TerminalDrawer';

export function App() {
  const [activeSection, setActiveSection] = useState<ActiveSection>('home');
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  // Sync hash routing
  useEffect(() => {
    const handleHashChange = () => {
      const rawHash = window.location.hash.replace('#', '');
      const validSections: ActiveSection[] = ['about', 'skills', 'experience', 'projects', 'certifications', 'contact', 'shopkart-study', 'ecommerce-study', '404'];
      if (validSections.includes(rawHash as ActiveSection)) {
        setActiveSection(rawHash as ActiveSection);
      } else {
        setActiveSection('home');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (section: ActiveSection) => {
    setActiveSection(section);
    window.location.hash = section === 'home' ? '' : section;
    
    // Smooth scroll for sub-sections on main page
    if (['about', 'skills', 'experience', 'projects', 'certifications', 'contact'].includes(section)) {
      setTimeout(() => {
        const el = document.getElementById(section);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 50);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const isCaseStudy = activeSection === 'shopkart-study' || activeSection === 'ecommerce-study';
  const is404 = activeSection === '404';

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#d4e4fa] relative font-sans selection:bg-[#0ea5e9] selection:text-white flex flex-col">
      {/* Interactive WebGL / Canvas Shader Background */}
      <ShaderBackground />

      {/* Main Top Navigation */}
      <Header
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenTerminal={() => setIsTerminalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 relative z-10">
        {activeSection === 'shopkart-study' ? (
          <ShopKartCaseStudy onNavigate={handleNavigate} />
        ) : activeSection === 'ecommerce-study' ? (
          <EcommerceCaseStudy onNavigate={handleNavigate} />
        ) : is404 ? (
          <NotFoundView onNavigate={handleNavigate} />
        ) : (
          <div className="space-y-4">
            <HeroSection
              onNavigate={handleNavigate}
              onOpenResume={() => setIsResumeOpen(true)}
              onOpenTerminal={() => setIsTerminalOpen(true)}
            />
            <AboutSection onOpenResume={() => setIsResumeOpen(true)} />
            <SkillsSection />
            <ExperienceSection />
            <ProjectsSection onNavigate={handleNavigate} />
            <CertificationsSection />
            <ContactSection />
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenTerminal={() => setIsTerminalOpen(true)}
      />

      {/* Resume Viewer / Exporter Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      {/* Interactive Developer CLI Drawer */}
      <TerminalDrawer
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
        onNavigate={handleNavigate}
      />
    </div>
  );
}

export default App;
