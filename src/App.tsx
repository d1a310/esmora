import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { CommandPalette } from './components/CommandPalette';
import { CompletedProjectsSection } from './components/CompletedProjectsSection';
import { ContactAndFooter } from './components/ContactAndFooter';
import { HeroSection } from './components/HeroSection';
import { IntroSplash } from './components/IntroSplash';
import { Navbar } from './components/Navbar';
import { UpcomingRoadmapSection } from './components/UpcomingRoadmapSection';
import { ESMORA_CONTENT } from './data/esmoraData';
import type { Language } from './data/esmoraData';

const QuantumReactorCanvas = lazy(() =>
  import('./components/QuantumReactorCanvas').then((m) => ({
    default: m.QuantumReactorCanvas,
  }))
);

export function App() {
  const [lang, setLang] = useState<Language>(() => {
    const saved = window.localStorage.getItem('esmora-lang');
    return saved === 'en' || saved === 'tr' ? saved : 'tr';
  });

  const [showSplash, setShowSplash] = useState(true);
  const [splashKey, setSplashKey] = useState(0);
  const [cmdOpen, setCmdOpen] = useState(false);

  useEffect(() => {
    window.localStorage.setItem('esmora-lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setSplashKey((k) => k + 1);
    setShowSplash(true);
  }, []);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  const content = ESMORA_CONTENT[lang];

  return (
    <div className="esmora-noise relative min-h-screen bg-[#040208] text-[#fdf8fb]">
      {/* Preload High-DPI Splash 3D E Logo */}
      <link rel="preload" as="image" href="/esmora-e-splash.png" />

      {/* Interactive Ctrl+K Command Palette */}
      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        lang={lang}
        onToggleLang={setLang}
        onReplayIntro={handleReplayIntro}
      />

      {/* Hyperspace Warp Starfield & Diagonal Cyber-Vault Blade Intro */}
      {showSplash && (
        <IntroSplash
          key={splashKey}
          onComplete={handleSplashComplete}
          skipLabel={content.splashSkip}
        />
      )}

      {/* Top Iridescent Plasma Progress Indicator */}
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[60] h-[2.5px] origin-left bg-gradient-to-r from-[#ff2a7a] via-[#c084fc] to-white shadow-[0_0_16px_#ff2a7a]"
      />

      {/* Real-Time Three.js 3D Liquid-Metal Ferrofluid Gyroscope & Quantum Vortex */}
      <Suspense fallback={null}>
        <QuantumReactorCanvas />
      </Suspense>

      {/* Floating Capsule Navigation */}
      <Navbar
        lang={lang}
        onToggleLang={setLang}
        nav={content.nav}
        onOpenCommand={() => setCmdOpen(true)}
      />

      {/* Main Experience */}
      <main>
        <HeroSection hero={content.hero} stats={content.stats} lang={lang} />
        <AboutSection about={content.about} />
        <CapabilitiesSection section={content.capabilitiesSection} />
        <CompletedProjectsSection section={content.completedSection} />
        <UpcomingRoadmapSection section={content.upcomingSection} />
      </main>

      {/* Holographic Contact & Monumental Footer */}
      <ContactAndFooter
        contact={content.contactSection}
        footer={content.footer}
        nav={content.nav}
        lang={lang}
        onToggleLang={setLang}
        onReplayIntro={handleReplayIntro}
      />
    </div>
  );
}

export default App;
