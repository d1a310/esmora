import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { CommandPalette } from './components/CommandPalette';
import { CompletedProjectsSection } from './components/CompletedProjectsSection';
import { ContactAndFooter } from './components/ContactAndFooter';
import { EsmoraAiWidget } from './components/EsmoraAiWidget';
import { FaqSection } from './components/FaqSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ScopeEstimatorSection } from './components/ScopeEstimatorSection';
import { ServiceLandingPage } from './components/ServiceLandingPage';
import { WebGLErrorBoundary } from './components/WebGLErrorBoundary';
import { ESMORA_CONTENT } from './data/esmoraData';
import {
  SEO_SERVICE_PAGES,
  findSeoServicePage,
  getServiceLocale,
  type BrandWorldKey,
} from './data/seoPages';
import { soundEngine } from './utils/soundEngine';
import {
  applyThemeToDom,
  getInitialTheme,
  type ThemeMode,
} from './utils/theme';
import type { Language } from './data/esmoraData';

const QuantumReactorCanvas = lazy(() =>
  import('./components/QuantumReactorCanvas').then((m) => ({
    default: m.QuantumReactorCanvas,
  }))
);

export function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem('esmora-lang');
      return saved === 'en' || saved === 'tr' ? saved : 'tr';
    } catch {
      return 'tr';
    }
  });
  const [theme, setTheme] = useState<ThemeMode>(() => getInitialTheme());

  const handleToggleTheme = useCallback(
    (nextTheme?: ThemeMode) => {
      const target: ThemeMode = nextTheme ?? (theme === 'dark' ? 'light' : 'dark');
      if (target === theme) return;
      soundEngine.playClick();
      applyThemeToDom(target, true);
      setTheme(target);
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

  const [webglReady, setWebglReady] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [aiOpenRequest, setAiOpenRequest] = useState(false);

  // Defer 3D WebGL mount until after initial paint so Hero H1 LCP lands immediately!
  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(() => setWebglReady(true), { timeout: 300 });
      return () => win.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(() => setWebglReady(true), 150);
    return () => window.clearTimeout(timer);
  }, []);

  const navigateTo = useCallback((nextPath: string) => {
    const normalized = nextPath.startsWith('/') ? nextPath : `/${nextPath}`;
    if (window.location.pathname !== normalized) {
      window.history.pushState({}, '', normalized);
    }
    setPathname(normalized);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Reset 3D monolith brand-world to ESMORA when landing on Home or 404
  useEffect(() => {
    if (!activeServicePage) {
      window.dispatchEvent(
        new CustomEvent<BrandWorldKey>('esmora-brand-world', { detail: 'esmora' })
      );
    }
  }, [activeServicePage, cleanPath]);

  // Keep <title>, canonical, robots, and meta description synchronized across TR/EN and routes
  useEffect(() => {
    try {
      window.localStorage.setItem('esmora-lang', lang);
    } catch {
      // Ignore storage access errors
    }
    document.documentElement.lang = lang;

    const svc = findSeoServicePage(cleanPath);
    const svcLoc = svc ? getServiceLocale(svc, lang) : null;
    const notFound = !isHomeRoute && !svc;

    document.title = notFound
      ? lang === 'tr'
        ? '404 — Sayfa Bulunamadı | ESMORA Yazılım'
        : '404 — Page Not Found | ESMORA Studio'
      : svcLoc
        ? svcLoc.title
        : lang === 'tr'
          ? 'ESMORA | Kayseri Web Tasarım, Web Sitesi, Mobil Uygulama & SaaS Yazılım'
          : 'ESMORA | Bespoke Web Platforms, E-Commerce, Mobile Apps & Cloud SaaS';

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
      descEl.content = svcLoc
        ? svcLoc.description
        : lang === 'tr'
          ? 'Kayseri web sitesi, özel kurumsal web tasarım, e-ticaret, iOS & Android mobil uygulama ve bulut SaaS yazılım stüdyosu ESMORA. Sıfır hazır şablon, yüksek hız ve Google SEO odaklı özel yazılım.'
          : 'ESMORA — Independent software architecture studio crafting bespoke web platforms, custom e-commerce, iOS & Android mobile apps, and scalable cloud SaaS.';
    }
  }, [lang, cleanPath, isHomeRoute]);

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

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  const content = ESMORA_CONTENT[lang];

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      {/* Accessibility Skip Link */}
      <a
        href="#main-content"
        className="sr-only fixed top-3 left-3 z-[120] rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-bold text-white focus:not-sr-only"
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
        onOpenAi={() => setAiOpenRequest(true)}
        onNavigate={navigateTo}
      />

      {/* Restrained Reading Progress Hairline */}
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-[var(--accent)]"
      />

      {/* Real-Time Three.js 3D PBR Sculpted "E" Monolith (Deferred Post-Paint + ErrorBoundary) */}
      {webglReady && (
        <WebGLErrorBoundary>
          <Suspense fallback={null}>
            <QuantumReactorCanvas />
          </Suspense>
        </WebGLErrorBoundary>
      )}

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
            className="relative z-10 flex min-h-[72vh] items-center justify-center px-4 pt-32 pb-20"
          >
            <div className="esmora-surface w-full max-w-xl rounded-3xl p-8 text-center sm:p-10">
              <span className="inline-block font-mono text-xs font-semibold tracking-[0.18em] text-[var(--accent-ink)] uppercase">
                404 // NOT FOUND
              </span>
              <h1 className="mt-4 font-display text-3xl font-bold text-[var(--ink-primary)] sm:text-4xl">
                {lang === 'tr' ? 'Aradığınız Sayfa Bulunamadı' : 'Page Not Found'}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {lang === 'tr'
                  ? 'Bu adres taşınmış veya kaldırılmış olabilir. Ana sayfaya dönebilir ya da hizmet sayfalarımızdan devam edebilirsiniz.'
                  : 'This URL may have moved or does not exist. Return to the homepage or explore our services below.'}
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-2.5">
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/');
                  }}
                  className="esmora-cta-accent rounded-full px-6 py-3 text-xs font-semibold"
                >
                  {lang === 'tr' ? 'Ana Sayfaya Dön' : 'Back to Homepage'}
                </a>
                {SEO_SERVICE_PAGES.map((sp) => {
                  const spLoc = getServiceLocale(sp, lang);
                  return (
                    <a
                      key={sp.path}
                      href={sp.path}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo(sp.path);
                      }}
                      className="esmora-cta-ghost rounded-full px-4 py-3 text-xs font-medium"
                    >
                      {spLoc.navLabel}
                    </a>
                  );
                })}
              </div>
            </div>
          </main>
        </>
      ) : activeServicePage ? (
        <ServiceLandingPage
          page={activeServicePage}
          lang={lang}
          onToggleLang={setLang}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onNavigate={navigateTo}
          onOpenCommand={() => setCmdOpen(true)}
        />
      ) : (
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

          {/* 5-Chapter Award-Caliber Flow: Proof First, Then Approach, Scope, Clarity, Conversion */}
          <main id="main-content" className="w-full overflow-x-clip">
            <HeroSection hero={content.hero} lang={lang} />
            <CompletedProjectsSection section={content.completedSection} lang={lang} />
            <AboutSection about={content.about} lang={lang} />
            <CapabilitiesSection
              section={content.capabilitiesSection}
              lang={lang}
              onNavigate={navigateTo}
            />
            <ScopeEstimatorSection lang={lang} />
            <FaqSection section={content.faqSection} />
          </main>
        </>
      )}

      {/* Architectural Contact & Monumental Footer */}
      <ContactAndFooter
        contact={content.contactSection}
        footer={content.footer}
        nav={content.nav}
        lang={lang}
        onToggleLang={setLang}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onNavigate={navigateTo}
      />

      {/* Single Refined Floating Assistant (Zero Multi-Corner HUD Clutter) */}
      <EsmoraAiWidget
        lang={lang}
        externalOpen={aiOpenRequest}
        onExternalOpenHandled={() => setAiOpenRequest(false)}
      />
    </div>
  );
}

export default App;
