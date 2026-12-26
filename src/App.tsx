import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { BespokeComparisonSlider } from './components/BespokeComparisonSlider';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { CommandPalette } from './components/CommandPalette';
import { CompletedProjectsSection } from './components/CompletedProjectsSection';
import { ContactAndFooter } from './components/ContactAndFooter';
import { EsmoraAiWidget } from './components/EsmoraAiWidget';
import { FaqSection } from './components/FaqSection';
import { HeroSection } from './components/HeroSection';
import { IntroSplash } from './components/IntroSplash';
import { Navbar } from './components/Navbar';
import { ScopeEstimatorSection } from './components/ScopeEstimatorSection';
import { SeasonalShowCanvas } from './components/SeasonalShowCanvas';
import { ServiceLandingPage } from './components/ServiceLandingPage';
import { TelemetryHud } from './components/TelemetryHud';
import { UpcomingRoadmapSection } from './components/UpcomingRoadmapSection';
import { WebGLErrorBoundary } from './components/WebGLErrorBoundary';
import { ESMORA_CONTENT } from './data/esmoraData';
import { SEO_SERVICE_PAGES, findSeoServicePage } from './data/seoPages';
import { soundEngine } from './utils/soundEngine';
import {
  applyThemeToDom,
  getInitialTheme,
  transitionTheme,
  type ThemeMode,
} from './utils/theme';
import type { Language } from './data/esmoraData';

const QuantumReactorCanvas = lazy(() =>
  import('./components/QuantumReactorCanvas').then((m) => ({
    default: m.QuantumReactorCanvas,
  }))
);

const CRAWLER_UA_RE =
  /bot|crawl|spider|slurp|lighthouse|pagespeed|inspectiontool|googleother|headlesschrome|bingpreview|whatsapp|facebookexternalhit|twitterbot|applebot|yandex|duckduck|perplexity|gptbot|oai-searchbot/i;

function shouldPlayInitialSplash(isServicePage: boolean): boolean {
  if (isServicePage || typeof window === 'undefined') return false;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
  if (navigator.webdriver || CRAWLER_UA_RE.test(navigator.userAgent || '')) return false;
  try {
    if (window.sessionStorage.getItem('esmora-intro-seen') === '1') return false;
  } catch {
    // Ignore storage restriction errors
  }
  return true;
}

export function App() {
  const [lang, setLang] = useState<Language>(() => {
    const saved = window.localStorage.getItem('esmora-lang');
    return saved === 'en' || saved === 'tr' ? saved : 'tr';
  });
  const [theme, setTheme] = useState<ThemeMode>(() => getInitialTheme());

  const handleToggleTheme = useCallback(
    (nextTheme?: ThemeMode, origin?: { x: number; y: number }) => {
      const target: ThemeMode = nextTheme ?? (theme === 'dark' ? 'light' : 'dark');
      if (target === theme) return;
      soundEngine.playClick();
      transitionTheme(target, setTheme, origin);
    },
    [theme]
  );

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'esmora-theme' && (e.newValue === 'light' || e.newValue === 'dark')) {
        applyThemeToDom(e.newValue, false);
        setTheme(e.newValue);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  const isHomeRoute = cleanPath === '/' || cleanPath === '/index.html';
  const activeServicePage = findSeoServicePage(cleanPath);
  const isNotFound = !isHomeRoute && !activeServicePage;

  const [showSplash, setShowSplash] = useState<boolean>(() =>
    shouldPlayInitialSplash(!isHomeRoute)
  );
  const [webglReady, setWebglReady] = useState(false);
  const [splashKey, setSplashKey] = useState(0);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [aiOpenRequest, setAiOpenRequest] = useState(false);
  const [showBackTop, setShowBackTop] = useState(false);

  // Defer 3D WebGL mount until after initial paint so Hero H1 LCP lands first!
  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(() => setWebglReady(true), { timeout: 350 });
      return () => win.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(() => setWebglReady(true), 180);
    return () => window.clearTimeout(timer);
  }, []);

  const navigateTo = useCallback((nextPath: string) => {
    const normalized = nextPath.startsWith('/') ? nextPath : `/${nextPath}`;
    if (window.location.pathname !== normalized) {
      window.history.pushState({}, '', normalized);
    }
    setPathname(normalized);
    if (findSeoServicePage(normalized)) {
      setShowSplash(false);
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      const next = window.location.pathname;
      setPathname(next);
      if (findSeoServicePage(next)) {
        setShowSplash(false);
      }
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    window.localStorage.setItem('esmora-lang', lang);
    document.documentElement.lang = lang;

    const svc = findSeoServicePage(cleanPath);
    const notFound = !isHomeRoute && !svc;
    document.title = notFound
      ? lang === 'tr'
        ? '404 — Sayfa Bulunamadı | ESMORA Yazılım'
        : '404 — Page Not Found | ESMORA Studio'
      : svc
        ? svc.title
        : lang === 'tr'
          ? 'ESMORA | Kayseri Web Tasarım, Web Sitesi, Mobil Uygulama & SaaS Yazılım'
          : 'ESMORA | Kayseri & Turkey Web Design, Mobile Apps & SaaS Studio';

    const canonicalHref = svc
      ? `https://www.esmora.com.tr${svc.path}`
      : 'https://www.esmora.com.tr/';
    const canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.href = canonicalHref;

    const robotsEl = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (robotsEl) {
      robotsEl.content = notFound
        ? 'noindex, follow'
        : 'index, follow, max-image-preview:large, max-snippet:-1';
    }

    const descEl = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (descEl) {
      descEl.content = svc
        ? svc.description
        : lang === 'tr'
          ? 'Kayseri web sitesi, özel kurumsal web tasarım, e-ticaret, iOS & Android mobil uygulama ve bulut SaaS yazılım stüdyosu ESMORA. Sıfır hazır şablon, yüksek hız ve Google SEO odaklı özel yazılım.'
          : 'ESMORA — Independent web design, e-commerce, iOS & Android mobile app, and scalable cloud SaaS engineering studio in Kayseri & Turkey.';
    }
  }, [lang, cleanPath, isHomeRoute]);

  useEffect(() => {
    let last = window.scrollY > 640;
    setShowBackTop(last);
    const onScroll = () => {
      const next = window.scrollY > 640;
      if (next !== last) {
        last = next;
        setShowBackTop(next);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
    try {
      window.sessionStorage.setItem('esmora-intro-seen', '1');
    } catch {
      // Ignore storage restriction errors
    }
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
    <div className="esmora-noise relative min-h-screen w-full overflow-x-clip bg-[#040208] text-[#fdf8fb]">
      {/* Accessibility Skip Link */}
      <a
        href="#main-content"
        className="sr-only fixed top-3 left-3 z-[120] rounded-full bg-[#ff2a7a] px-4 py-2 text-xs font-bold text-white focus:not-sr-only"
      >
        {lang === 'tr' ? 'İçeriğe Atla' : 'Skip to content'}
      </a>

      {/* Interactive Ctrl+K Command Palette */}
      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        lang={lang}
        onToggleLang={setLang}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onReplayIntro={handleReplayIntro}
        onOpenAi={() => setAiOpenRequest(true)}
        onNavigate={navigateTo}
      />

      {/* Hyperspace Warp Starfield & Diagonal Cyber-Vault Blade Intro (Home Only) */}
      {isHomeRoute && showSplash && (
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

      {/* Real-Time Three.js 3D Spinning Volumetric "E" Core (Deferred Post-Paint + Paused During Intro!) */}
      {webglReady && (
        <WebGLErrorBoundary>
          <Suspense fallback={null}>
            <QuantumReactorCanvas paused={isHomeRoute && showSplash} />
          </Suspense>
        </WebGLErrorBoundary>
      )}

      {/* Automatic Seasonal Show (New Year Snow + Sky Fireworks, National Holidays) & Interactive Tap Sparks */}
      <SeasonalShowCanvas theme={theme} paused={isHomeRoute && showSplash} />

      {isNotFound ? (
        <>
          <Navbar
            lang={lang}
            onToggleLang={setLang}
            theme={theme}
            onToggleTheme={handleToggleTheme}
            nav={content.nav}
            onOpenCommand={() => setCmdOpen(true)}
            onNavigate={navigateTo}
          />
          <main
            id="main-content"
            className="relative z-10 flex min-h-[75vh] items-center justify-center px-4 pt-32 pb-20"
          >
            <div className="esmora-holo w-full max-w-xl rounded-3xl p-8 text-center sm:p-10">
              <span className="inline-block rounded-full border border-[#ff2a7a]/45 bg-[#ff2a7a]/15 px-3.5 py-1 font-mono text-xs font-semibold text-[#ff8ec0]">
                404 // NOT FOUND
              </span>
              <h1 className="esmora-chrome-text mt-4 font-display text-3xl font-bold sm:text-4xl">
                {lang === 'tr' ? 'Aradığınız Sayfa Bulunamadı' : 'Page Not Found'}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                {lang === 'tr'
                  ? 'Bu adres taşınmış veya kaldırılmış olabilir. Ana sayfaya dönebilir ya da hizmet sayfalarımızdan devam edebilirsiniz.'
                  : 'This URL may have moved or does not exist. Return to the homepage or explore our services below.'}
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-2.5">
                <a
                  href="/"
                  data-brand-solid
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/');
                  }}
                  className="rounded-full bg-gradient-to-r from-[#ff2a7a] to-[#9333ea] px-6 py-3 text-xs font-bold text-white shadow-[0_10px_28px_rgba(255,42,122,0.4)]"
                >
                  {lang === 'tr' ? 'Ana Sayfaya Dön' : 'Back to Homepage'}
                </a>
                {SEO_SERVICE_PAGES.map((sp) => (
                  <a
                    key={sp.path}
                    href={sp.path}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(sp.path);
                    }}
                    className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-3 text-xs font-medium text-white/85 hover:border-[#ff2a7a]/60 hover:text-white"
                  >
                    {sp.navLabel}
                  </a>
                ))}
              </div>
            </div>
          </main>
        </>
      ) : activeServicePage ? (
        <ServiceLandingPage
          page={activeServicePage}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onNavigate={navigateTo}
          onOpenCommand={() => setCmdOpen(true)}
        />
      ) : (
        <>
          {/* Floating Capsule Navigation */}
          <Navbar
            lang={lang}
            onToggleLang={setLang}
            theme={theme}
            onToggleTheme={handleToggleTheme}
            nav={content.nav}
            onOpenCommand={() => setCmdOpen(true)}
            onNavigate={navigateTo}
          />

          {/* Main Experience */}
          <main id="main-content" className="w-full overflow-x-clip">
            <HeroSection hero={content.hero} stats={content.stats} lang={lang} />
            <AboutSection about={content.about} lang={lang} />
            <BespokeComparisonSlider lang={lang} />
            <CapabilitiesSection
              section={content.capabilitiesSection}
              lang={lang}
              onNavigate={navigateTo}
            />
            <CompletedProjectsSection section={content.completedSection} lang={lang} />
            <UpcomingRoadmapSection section={content.upcomingSection} />
            <ScopeEstimatorSection lang={lang} />
            <FaqSection section={content.faqSection} />
          </main>
        </>
      )}

      {/* Holographic Contact & Monumental Flickering Neon Footer */}
      <ContactAndFooter
        contact={content.contactSection}
        footer={content.footer}
        nav={content.nav}
        lang={lang}
        onToggleLang={setLang}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onReplayIntro={handleReplayIntro}
        onNavigate={navigateTo}
      />

      {/* Live Engineering Telemetry HUD (Bottom-Left) */}
      <TelemetryHud lang={lang} />

      {/* ESMORA AI Live Chat Assistant (Bottom-Right) */}
      <EsmoraAiWidget
        lang={lang}
        externalOpen={aiOpenRequest}
        onExternalOpenHandled={() => setAiOpenRequest(false)}
      />

      {/* Floating Back-to-Top Control (Positioned Cleanly Above AI Button) */}
      <AnimatePresence>
        {showBackTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.85, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 12 }}
            onClick={() => {
              soundEngine.playClick();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            aria-label={lang === 'tr' ? 'Yukarı Çık' : 'Back to Top'}
            className="esmora-nav-blur fixed right-4 bottom-20 z-40 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-white shadow-[0_8px_28px_rgba(255,42,122,0.35)] transition-colors hover:border-[#ff2a7a] hover:text-[#ff75b5] sm:right-6 sm:bottom-22 sm:h-11 sm:w-11"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
