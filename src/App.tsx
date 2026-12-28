import React, { useState, useEffect } from 'react';
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'motion/react';
import { ActiveSection } from './types';
import { applyThemePreference, getStoredTheme } from './lib/theme';
import { ShaderBackground } from './components/ShaderBackground';
import { ScrollProgressRail } from './components/ScrollProgressRail';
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

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'color-scheme') {
        applyThemePreference(getStoredTheme());
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const rawHash = window.location.hash.replace('#', '');
      const validSections: ActiveSection[] = [
        'about',
        'skills',
        'experience',
        'projects',
        'certifications',
        'contact',
        'shopkart-study',
        'ecommerce-study',
        '404',
      ];
      if (validSections.includes(rawHash as ActiveSection)) {
        const next = rawHash as ActiveSection;
        setActiveSection(next);
        if (['about', 'skills', 'experience', 'projects', 'certifications', 'contact'].includes(next)) {
          setTimeout(() => {
            document.getElementById(next)?.scrollIntoView({ behavior: 'auto' });
          }, 80);
        }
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

    if (
      ['about', 'skills', 'experience', 'projects', 'certifications', 'contact'].includes(section)
    ) {
      setTimeout(() => {
        const el = document.getElementById(section);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const is404 = activeSection === '404';

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] relative font-sans flex flex-col">
        {/* Top Royal Gold Reading Progress Line */}
        <motion.div
          className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[var(--accent-royal)] via-[var(--accent-gold)] to-[var(--accent-gold)] origin-left z-50 pointer-events-none"
          style={{ scaleX }}
          aria-hidden="true"
        />

        <ShaderBackground />
        {activeSection !== 'shopkart-study' && activeSection !== 'ecommerce-study' && !is404 ? (
          <ScrollProgressRail onNavigate={handleNavigate} onActiveChange={setActiveSection} />
        ) : null}

        <Header
          activeSection={activeSection}
          onNavigate={handleNavigate}
          onOpenResume={() => setIsResumeOpen(true)}
          onOpenTerminal={() => setIsTerminalOpen(true)}
        />

        <main className="flex-1 relative z-10">
          <AnimatePresence mode="wait">
            {activeSection === 'shopkart-study' ? (
              <motion.div
                key="shopkart-study"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <ShopKartCaseStudy onNavigate={handleNavigate} />
              </motion.div>
            ) : activeSection === 'ecommerce-study' ? (
              <motion.div
                key="ecommerce-study"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <EcommerceCaseStudy onNavigate={handleNavigate} />
              </motion.div>
            ) : is404 ? (
              <motion.div
                key="not-found"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <NotFoundView onNavigate={handleNavigate} />
              </motion.div>
            ) : (
              <motion.div
                key="main-flow"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="space-y-4"
              >
                <HeroSection
                  onNavigate={handleNavigate}
                  onOpenResume={() => setIsResumeOpen(true)}
                  onOpenTerminal={() => setIsTerminalOpen(true)}
                />
                <AboutSection />
                <ProjectsSection onNavigate={handleNavigate} />
                <SkillsSection />
                <ExperienceSection />
                <CertificationsSection />
                <ContactSection />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <Footer onNavigate={handleNavigate} onOpenTerminal={() => setIsTerminalOpen(true)} />

        <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />

        <TerminalDrawer
          isOpen={isTerminalOpen}
          onClose={() => setIsTerminalOpen(false)}
          onNavigate={handleNavigate}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
