import { useEffect, useState } from 'react';
import type { MouseEvent as ReactMouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  HelpCircle,
  Menu,
  MessageCircle,
  Moon,
  Phone,
  Plus,
  Search,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { EsmoraLogo } from './EsmoraLogo';
import { MagneticButton } from './MagneticButton';
import { ScrambleText } from './ScrambleText';
import { SEO_SERVICE_PAGES, type SeoServicePage } from '../data/seoPages';
import { soundEngine } from '../utils/soundEngine';
import type { ThemeMode } from '../utils/theme';

interface ServiceLandingPageProps {
  page: SeoServicePage;
  theme: ThemeMode;
  onToggleTheme: (next?: ThemeMode, origin?: { x: number; y: number }) => void;
  onNavigate: (path: string) => void;
  onOpenCommand: () => void;
}

export function ServiceLandingPage({
  page,
  theme,
  onToggleTheme,
  onNavigate,
  onOpenCommand,
}: ServiceLandingPageProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const waHref = `https://wa.me/905533694517?text=${encodeURIComponent(page.whatsappMessage)}`;
  const otherPages = SEO_SERVICE_PAGES.filter((p) => p.path !== page.path);

  const handleThemeClick = (e: ReactMouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    onToggleTheme(undefined, {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  useEffect(() => {
    setOpenFaq(0);
    setMobileOpen(false);
    // Sync 3D Quantum Reactor speed/mode to this service discipline!
    window.dispatchEvent(new CustomEvent('esmora-mode', { detail: page.reactorMode }));
  }, [page.path, page.reactorMode]);

  useEffect(() => {
    let lastScrolled = window.scrollY > 36;
    setScrolled(lastScrolled);
    const onScroll = () => {
      const next = window.scrollY > 36;
      if (next !== lastScrolled) {
        lastScrolled = next;
        setScrolled(next);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToContact = () => {
    soundEngine.playClick();
    setMobileOpen(false);
    const el = document.getElementById('contact');
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Flagship Floating Capsule Navigation (Exact Home DNA) */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
        <div
          className={`pointer-events-auto relative z-50 mx-auto flex items-center justify-between rounded-full transition-[max-width,padding] duration-300 ${
            scrolled
              ? 'esmora-nav-blur max-w-5xl px-3.5 py-2 shadow-[0_16px_40px_rgba(0,0,0,0.75)] sm:px-5 sm:py-2.5 2xl:max-w-6xl min-[2200px]:max-w-7xl'
              : 'max-w-7xl border border-white/[0.08] bg-black/55 px-3.5 py-2.5 sm:px-5 sm:py-3.5 2xl:max-w-[87.5rem] min-[2200px]:max-w-[102rem]'
          }`}
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              soundEngine.playClick();
              onNavigate('/');
            }}
            onMouseEnter={() => soundEngine.playHover()}
            aria-label="ESMORA Yazılım Ana Sayfa"
            className="group"
          >
            <EsmoraLogo size="sm" subtitle="QUANTUM STUDIO" />
          </a>

          {/* Desktop Service Switcher Capsule */}
          <nav
            aria-label="Hizmet Sayfaları"
            className="hidden items-center gap-1 lg:flex"
          >
            {SEO_SERVICE_PAGES.map((item) => {
              const active = item.path === page.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onMouseEnter={() => soundEngine.playHover()}
                  onClick={(e) => {
                    e.preventDefault();
                    soundEngine.playClick();
                    onNavigate(item.path);
                  }}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors xl:text-sm ${
                    active ? 'text-white' : 'text-white/65 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="serviceActiveCapsule"
                      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full border border-[#ff2a7a]/45 bg-[#ff2a7a]/15"
                    />
                  )}
                  {item.navLabel}
                </a>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-2 lg:flex">
            <button
              type="button"
              onClick={handleThemeClick}
              title={theme === 'dark' ? 'Gündüz Moduna Geç' : 'Gece Moduna Geç'}
              aria-label={theme === 'dark' ? 'Gündüz Moduna Geç' : 'Gece Moduna Geç'}
              aria-pressed={theme === 'light'}
              className="flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-2.5 font-mono text-[10.5px] font-semibold text-white/80 transition-colors hover:border-[#ff2a7a]/60 hover:text-white"
            >
              {theme === 'dark' ? (
                <Sun className="h-3.5 w-3.5 text-amber-300" />
              ) : (
                <Moon className="h-3.5 w-3.5 text-[#7c3aed]" />
              )}
              <span>{theme === 'dark' ? 'GÜNDÜZ' : 'GECE'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onOpenCommand();
              }}
              aria-label="Hızlı Komut Menüsü"
              className="flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 font-mono text-[11px] text-white/75 transition-colors hover:border-[#ff2a7a]/60 hover:text-white"
            >
              <Search className="h-3 w-3 text-[#ff2a7a]" />
              <span>⌘K</span>
            </button>

            <button
              type="button"
              onClick={scrollToContact}
              className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white px-4.5 py-2 text-xs font-bold text-[#05020a] transition-all duration-300 hover:scale-[1.03] hover:bg-[#ffd1e6]"
            >
              <span>Teklif Al</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex shrink-0 items-center gap-1.5 lg:hidden">
            <button
              type="button"
              onClick={handleThemeClick}
              aria-label={theme === 'dark' ? 'Gündüz Moduna Geç' : 'Gece Moduna Geç'}
              aria-pressed={theme === 'light'}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-black/50 text-white/85 sm:h-9 sm:w-9"
            >
              {theme === 'dark' ? (
                <Sun className="h-3.5 w-3.5 text-amber-300" />
              ) : (
                <Moon className="h-3.5 w-3.5 text-[#7c3aed]" />
              )}
            </button>
            <a
              href="tel:+905533694517"
              aria-label="Telefon 0553 369 45 17"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-black/50 text-[#ff75b5] sm:h-9 sm:w-9"
            >
              <Phone className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setMobileOpen((prev) => !prev);
              }}
              aria-label={mobileOpen ? 'Menüyü Kapat' : 'Menüyü Aç'}
              aria-expanded={mobileOpen}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#ff2a7a]/45 bg-[#ff2a7a]/15 text-white sm:h-9 sm:w-9"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Floating Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              key="service-mobile-menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="pointer-events-auto fixed inset-0 z-40 lg:hidden"
            >
              <div
                onClick={() => setMobileOpen(false)}
                className="absolute inset-0 bg-black/70 backdrop-blur-sm"
                aria-hidden="true"
              />
              <motion.nav
                aria-label="Mobil Hizmet Menüsü"
                initial={{ opacity: 0, y: -12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="esmora-holo relative z-10 mx-3 mt-[68px] max-h-[calc(100dvh-84px)] max-w-md overflow-y-auto rounded-3xl p-4 shadow-[0_24px_60px_rgba(0,0,0,0.9)] sm:mx-auto sm:mt-[76px]"
              >
                <div className="flex flex-col gap-1">
                  <a
                    href="/"
                    onClick={(e) => {
                      e.preventDefault();
                      soundEngine.playClick();
                      setMobileOpen(false);
                      onNavigate('/');
                    }}
                    className="flex min-h-[44px] items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-medium text-white/85 hover:bg-white/[0.08] hover:text-white"
                  >
                    <span className="inline-flex items-center gap-2">
                      <ArrowLeft className="h-3.5 w-3.5 text-[#ff2a7a]" />
                      <span>Ana Sayfa</span>
                    </span>
                    <span className="font-mono text-[10px] text-white/45">00</span>
                  </a>

                  {SEO_SERVICE_PAGES.map((sp) => {
                    const active = sp.path === page.path;
                    return (
                      <a
                        key={sp.path}
                        href={sp.path}
                        onClick={(e) => {
                          e.preventDefault();
                          soundEngine.playClick();
                          setMobileOpen(false);
                          onNavigate(sp.path);
                        }}
                        className={`flex min-h-[46px] items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${
                          active
                            ? 'border border-[#ff2a7a]/40 bg-[#ff2a7a]/15 text-white'
                            : 'text-white/85 hover:bg-white/[0.08] hover:text-white'
                        }`}
                      >
                        <span>{sp.navLabel}</span>
                        <span className="font-mono text-[10px] text-[#ff75b5]/80">{sp.code}</span>
                      </a>
                    );
                  })}

                  <button
                    type="button"
                    data-brand-solid
                    onClick={scrollToContact}
                    className="mt-2.5 flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#ff2a7a] to-[#9333ea] px-5 py-3 text-xs font-bold text-white shadow-[0_8px_24px_rgba(255,42,122,0.4)]"
                  >
                    <span>Proje Teklifi Al</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content over Live 3D WebGL Quantum Reactor */}
      <main id="main-content" className="relative z-10 w-full overflow-x-clip">
        {/* ============================================================ */}
        {/* 1. FLAGSHIP SPLIT 12-COL HERO                                */}
        {/* ============================================================ */}
        <section className="relative pt-24 pb-16 sm:pt-36 lg:pt-42">
          <div className="esmora-container">
            {/* Breadcrumb bar */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-6 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-white/55"
            >
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  soundEngine.playClick();
                  onNavigate('/');
                }}
                className="inline-flex items-center gap-1.5 text-white/75 transition hover:text-[#ff75b5]"
              >
                <ArrowLeft className="h-3.5 w-3.5 text-[#ff2a7a]" />
                <span>ESMORA Ana Sayfa</span>
              </a>
              <span className="text-white/45">
                ESMORA YAZILIM // {page.code} — {page.navLabel.toUpperCase()}
              </span>
            </motion.div>

            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              {/* Left 7 Cols */}
              <div className="relative min-w-0 lg:col-span-7">
                <div className="esmora-hero-halo pointer-events-none absolute -inset-x-4 -inset-y-6 -z-10 rounded-3xl bg-[radial-gradient(ellipse_at_top_left,rgba(4,2,8,0.85)_0%,rgba(4,2,8,0.48)_68%,transparent_100%)] lg:hidden" />

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                  className="esmora-holo mb-6 inline-flex max-w-full min-w-0 items-center gap-2 overflow-hidden rounded-full px-3.5 py-1.5"
                >
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff2a7a] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ff2a7a]" />
                  </span>
                  <ScrambleText
                    text={page.eyebrow}
                    className="min-w-0 truncate font-mono text-[9.5px] font-medium tracking-[0.12em] text-pink-100/90 sm:text-[11px] sm:tracking-[0.16em]"
                  />
                </motion.div>

                <h1 className="font-display text-[clamp(1.85rem,4.8vw,4.1rem)] leading-[1.06] font-bold tracking-[-0.03em]">
                  <span className="block overflow-hidden py-0.5">
                    <motion.span
                      key={`${page.slug}-l1`}
                      initial={{ y: '100%' }}
                      animate={{ y: '0%' }}
                      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                      className="esmora-chrome-text block"
                    >
                      {page.h1Line1}
                    </motion.span>
                  </span>
                  <span className="block overflow-hidden py-1">
                    <motion.span
                      key={`${page.slug}-l2`}
                      initial={{ y: '100%' }}
                      animate={{ y: '0%' }}
                      transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                      className="esmora-plasma-text block"
                    >
                      {page.h1Line2}
                    </motion.span>
                  </span>
                </h1>

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.14 }}
                  className="mt-5 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base lg:text-lg"
                >
                  {page.lead}
                </motion.p>

                {/* Magnetic CTA Cluster */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.22 }}
                  className="mt-8 flex flex-wrap items-center gap-3"
                >
                  <MagneticButton
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#ff2a7a] to-[#9333ea] px-6 py-3.5 text-xs font-bold text-white shadow-[0_12px_34px_rgba(255,42,122,0.42)] transition hover:brightness-110 sm:text-sm"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp’tan Teklif Al</span>
                    <ArrowRight className="h-4 w-4" />
                  </MagneticButton>

                  <MagneticButton
                    onClick={scrollToContact}
                    className="esmora-holo inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-3.5 text-xs font-semibold text-white transition hover:border-[#ff2a7a]/60 sm:text-sm"
                  >
                    <Sparkles className="h-4 w-4 text-[#ff75b5]" />
                    <span>Proje Formunu Doldur</span>
                  </MagneticButton>

                  <a
                    href="tel:+905533694517"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-5 py-3.5 font-mono text-xs font-semibold text-white/90 transition hover:border-[#ff2a7a] hover:text-white sm:text-sm"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#ff2a7a]" />
                    <span>0553 369 45 17</span>
                  </a>
                </motion.div>
              </div>

              {/* Right 5 Cols: Holographic Architecture Telemetry Card */}
              <motion.div
                key={`${page.slug}-telemetry`}
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="min-w-0 lg:col-span-5"
              >
                <div className="esmora-holo relative overflow-hidden rounded-3xl p-5 sm:p-6">
                  <div
                    className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(255,42,122,0.18)_0%,transparent_68%)]"
                    aria-hidden="true"
                  />

                  <div className="relative flex items-center justify-between gap-2 border-b border-white/10 pb-4">
                    <div className="flex items-center gap-2.5">
                      <img
                        src="/esmora-e-sm.webp"
                        alt=""
                        className="h-7 w-7 object-contain"
                        draggable={false}
                      />
                      <div>
                        <div className="font-mono text-[10px] font-semibold tracking-wider text-[#ff75b5]">
                          {page.telemetryTitle}
                        </div>
                        <div className="mt-0.5 flex items-center gap-1.5 font-mono text-[10px] text-emerald-300">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                          <span>{page.telemetryBadge}</span>
                        </div>
                      </div>
                    </div>
                    <Cpu className="h-4 w-4 text-[#ff2a7a]/80" />
                  </div>

                  {/* Animated Engineering Telemetry Bars */}
                  <div className="relative mt-5 space-y-4">
                    {page.telemetryMetrics.map((m, idx) => (
                      <div key={m.label}>
                        <div className="mb-1.5 flex items-center justify-between gap-2 text-xs">
                          <span className="text-white/70">{m.label}</span>
                          <span className="font-mono font-semibold text-white">{m.value}</span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${m.pct}%` }}
                            transition={{
                              duration: 0.85,
                              delay: 0.25 + idx * 0.08,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className="h-full rounded-full bg-gradient-to-r from-[#ff2a7a] via-[#c084fc] to-emerald-400"
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Badges */}
                  <div className="relative mt-6 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                    {page.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-white/75"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* 4 Holographic Spec Highlights Strip */}
            <div className="mt-12 grid grid-cols-2 gap-3.5 sm:mt-16 lg:grid-cols-4">
              {page.highlights.map((h, i) => (
                <motion.div
                  key={h.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: i * 0.06 }}
                  className="esmora-holo rounded-2xl p-4 sm:p-5"
                >
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-wider text-white/45 uppercase">
                    <span>{h.label}</span>
                    <span className="text-[#ff75b5]">{h.code}</span>
                  </div>
                  <div className="mt-2 font-display text-sm font-bold text-white sm:text-lg">
                    {h.value}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 2. ARCHITECTURAL MODULES (DEEP CONTENT)                      */}
        {/* ============================================================ */}
        <section className="esmora-section-defer relative py-16 sm:py-24">
          <div className="esmora-container">
            <div className="grid gap-6 lg:grid-cols-2">
              {page.sections.map((sec, idx) => (
                <motion.article
                  key={sec.heading}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                  className="esmora-holo flex flex-col justify-between rounded-3xl p-6 transition-colors duration-300 hover:border-[#ff2a7a]/45 sm:p-8"
                >
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#ff2a7a]/30 bg-[#ff2a7a]/10 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-[#ff8ec0]">
                      {sec.code}
                    </span>
                    <h2 className="esmora-chrome-text mt-4 font-display text-2xl font-bold sm:text-3xl">
                      {sec.heading}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base">
                      {sec.body}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3 border-t border-white/10 pt-6">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-3 text-sm text-white/85">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#ff2a7a]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 3. LIVE CASE STUDIES SHOWCASE                                */}
        {/* ============================================================ */}
        <section className="esmora-section-defer relative py-14 sm:py-20">
          <div className="esmora-container">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
            >
              <div>
                <span className="esmora-holo inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-[#ff75b5]">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span>CANLI PRODÜKSİYON REFERANSLARI</span>
                </span>
                <h2 className="esmora-chrome-text mt-3 font-display text-3xl font-bold sm:text-4xl">
                  Gerçek Canlı Projelerimiz
                </h2>
              </div>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  soundEngine.playClick();
                  onNavigate('/');
                }}
                className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#ff8ec0] transition hover:text-white"
              >
                <span>Tüm Vitrini Gör</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </motion.div>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {page.caseStudies.map((cs, idx) => (
                <motion.a
                  key={cs.name}
                  href={cs.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  onMouseEnter={() => soundEngine.playHover()}
                  className="esmora-holo group flex flex-col justify-between rounded-3xl p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#ff2a7a]/60 sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] font-semibold text-emerald-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        <span>{cs.tag}</span>
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-[#ff75b5] transition group-hover:border-[#ff2a7a] group-hover:bg-[#ff2a7a] group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-xl font-bold text-white transition group-hover:text-[#ffd1e6] sm:text-2xl">
                      {cs.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/70">{cs.summary}</p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-xs text-[#ff8ec0]">
                    <span>{cs.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span>
                    <span className="text-white/50 group-hover:text-white">Canlı İncele →</span>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 4. INTERACTIVE FLAGSHIP FAQ ACCORDION                        */}
        {/* ============================================================ */}
        <section className="esmora-section-defer relative py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 2xl:max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="text-center"
            >
              <span className="esmora-holo inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-xs font-semibold tracking-wider text-[#ff75b5]">
                <HelpCircle className="h-3.5 w-3.5 text-[#ff2a7a]" />
                <ScrambleText text="SIKÇA SORULAN SORULAR" />
              </span>
              <h2 className="esmora-chrome-text mt-4 font-display text-3xl font-bold sm:text-4xl">
                {page.navLabel} Hakkında Merak Edilenler
              </h2>
            </motion.div>

            <div className="mt-10 space-y-3.5">
              {page.faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className={`esmora-holo overflow-hidden rounded-3xl transition-colors duration-300 ${
                      isOpen ? 'border-[#ff2a7a]/50' : 'hover:border-white/25'
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => {
                        soundEngine.playClick();
                        setOpenFaq(isOpen ? null : idx);
                      }}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4.5 text-left sm:px-7 sm:py-5"
                    >
                      <div className="flex items-start gap-3.5 sm:items-center sm:gap-4">
                        <span className="mt-0.5 shrink-0 font-mono text-[11px] font-semibold text-[#ff75b5] sm:mt-0">
                          {item.code}
                        </span>
                        <span className="font-display text-sm font-bold text-white sm:text-base lg:text-lg">
                          {item.q}
                        </span>
                      </div>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? 'rotate-45 border-[#ff2a7a] bg-[#ff2a7a]/20 text-white'
                            : 'border-white/15 bg-white/[0.04] text-white/70'
                        }`}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-white/10 px-5 pt-4 pb-5 text-sm leading-relaxed text-white/75 sm:px-7 sm:pb-6">
                            {item.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 5. OTHER ESMORA SERVICES EXPLORATION MATRIX                  */}
        {/* ============================================================ */}
        <section className="esmora-section-defer relative border-t border-white/10 py-14 sm:py-20">
          <div className="esmora-container">
            <div className="font-mono text-xs font-semibold tracking-wider text-[#ff75b5] uppercase">
              // DİĞER MÜHENDİSLİK DİSİPLİNLERİ
            </div>
            <h2 className="esmora-chrome-text mt-2 font-display text-2xl font-bold sm:text-3xl">
              Diğer ESMORA Yazılım Çözümlerini Keşfedin
            </h2>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {otherPages.map((p) => (
                <a
                  key={p.path}
                  href={p.path}
                  onMouseEnter={() => soundEngine.playHover()}
                  onClick={(e) => {
                    e.preventDefault();
                    soundEngine.playClick();
                    onNavigate(p.path);
                  }}
                  className="esmora-holo group flex flex-col justify-between rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#ff2a7a]/55"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[10px] text-[#ff75b5]">
                      <span>DISIPLIN {p.code}</span>
                      <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold text-white group-hover:text-[#ffd1e6]">
                      {p.navLabel}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-white/65">
                      {p.description}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
