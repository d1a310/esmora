import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Command,
  Cpu,
  Menu,
  MessageCircle,
  Moon,
  Phone,
  Plus,
  Sun,
  X,
} from 'lucide-react';
import { EsmoraLogo } from './EsmoraLogo';
import { MagneticButton } from './MagneticButton';
import {
  SEO_SERVICE_PAGES,
  getServiceLocale,
  type BrandWorldKey,
  type SeoServicePageRecord,
} from '../data/seoPages';
import { soundEngine } from '../utils/soundEngine';
import type { Language } from '../data/esmoraData';
import type { ThemeMode } from '../utils/theme';

interface ServiceLandingPageProps {
  page: SeoServicePageRecord;
  lang: Language;
  onToggleLang: (lang: Language) => void;
  theme: ThemeMode;
  onToggleTheme: (next?: ThemeMode) => void;
  onNavigate: (path: string) => void;
  onOpenCommand: () => void;
}

export function ServiceLandingPage({
  page,
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  onNavigate,
  onOpenCommand,
}: ServiceLandingPageProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const loc = getServiceLocale(page, lang);
  const waHref = `https://wa.me/905533694517?text=${encodeURIComponent(loc.whatsappMessage)}`;
  const otherPages = SEO_SERVICE_PAGES.filter((p) => p.path !== page.path);

  useEffect(() => {
    setOpenFaq(0);
    setMobileOpen(false);
    window.dispatchEvent(
      new CustomEvent<BrandWorldKey>('esmora-brand-world', { detail: page.brandWorld })
    );
  }, [page.path, page.brandWorld]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const scrollToContact = () => {
    soundEngine.playClick();
    setMobileOpen(false);
    const el = document.getElementById('contact');
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 88;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
  };

  const themeTitle =
    lang === 'tr'
      ? theme === 'dark'
        ? 'Gündüz Moduna Geç'
        : 'Gece Moduna Geç'
      : theme === 'dark'
        ? 'Switch to Daylight Mode'
        : 'Switch to Night Mode';

  return (
    <>
      {/* Calm Architectural Service Navigation Bar */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
        <div
          className={`esmora-nav-bar pointer-events-auto relative z-50 mx-auto flex items-center justify-between rounded-full transition-all duration-300 ${
            scrolled
              ? 'max-w-5xl px-3.5 py-2 sm:px-5 sm:py-2.5'
              : 'max-w-7xl px-3.5 py-2.5 sm:px-6 sm:py-3'
          }`}
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              soundEngine.playClick();
              onNavigate('/');
            }}
            aria-label="ESMORA Ana Sayfa"
            className="group"
          >
            <EsmoraLogo size="sm" subtitle="ARCHITECTURE STUDIO" />
          </a>

          {/* Desktop Service Discipline Links (100% Bilingual) */}
          <nav
            aria-label={lang === 'tr' ? 'Hizmet Sayfaları' : 'Service Disciplines'}
            className="hidden items-center gap-1 lg:flex"
          >
            {SEO_SERVICE_PAGES.map((item) => {
              const active = item.path === page.path;
              const itemLoc = getServiceLocale(item, lang);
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
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors xl:text-sm ${
                    active
                      ? 'bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {itemLoc.navLabel}
                </a>
              );
            })}
          </nav>

          {/* Desktop Utilities */}
          <div className="hidden items-center gap-1.5 lg:flex">
            <button
              type="button"
              onClick={() => onToggleTheme()}
              title={themeTitle}
              aria-label={themeTitle}
              aria-pressed={theme === 'light'}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--ink-primary)]"
            >
              {theme === 'dark' ? (
                <Sun className="h-3.5 w-3.5" />
              ) : (
                <Moon className="h-3.5 w-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onOpenCommand();
              }}
              aria-label={lang === 'tr' ? 'Hızlı Komut Menüsü' : 'Quick Command Menu'}
              className="flex h-8 cursor-pointer items-center gap-1 rounded-full border border-[var(--hairline)] bg-[var(--bg-surface)] px-2.5 font-mono text-[11px] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--ink-primary)]"
            >
              <Command className="h-3 w-3 text-[var(--accent)]" />
              <span>K</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onToggleLang(lang === 'tr' ? 'en' : 'tr');
              }}
              aria-label={lang === 'tr' ? 'Switch to English' : 'Türkçeye Geç'}
              className="flex h-8 min-w-[36px] cursor-pointer items-center justify-center rounded-full border border-[var(--hairline)] bg-[var(--bg-surface)] px-2.5 font-mono text-[11px] font-semibold text-[var(--ink-primary)] uppercase transition-colors hover:border-[var(--accent-border)]"
            >
              {lang}
            </button>

            <button
              type="button"
              onClick={scrollToContact}
              className="esmora-cta-primary ml-1 inline-flex h-8.5 cursor-pointer items-center gap-1.5 rounded-full px-4 text-xs font-semibold"
            >
              <span>{lang === 'tr' ? 'Teklif Al' : 'Get a Quote'}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Mobile Controls (3 Clean Controls) */}
          <div className="flex shrink-0 items-center gap-1.5 lg:hidden">
            <button
              type="button"
              onClick={() => onToggleTheme()}
              aria-label={themeTitle}
              aria-pressed={theme === 'light'}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)]"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onToggleLang(lang === 'tr' ? 'en' : 'tr');
              }}
              aria-label={lang === 'tr' ? 'Switch to English' : 'Türkçeye Geç'}
              className="flex h-9 min-w-[38px] cursor-pointer items-center justify-center rounded-full border border-[var(--hairline)] bg-[var(--bg-surface)] px-2 font-mono text-[11px] font-semibold text-[var(--ink-primary)] uppercase"
            >
              {lang}
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setMobileOpen((prev) => !prev);
              }}
              aria-label={mobileOpen ? 'Menüyü Kapat' : 'Menüyü Aç'}
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--ink-primary)]"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              key="service-mobile-menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="pointer-events-auto fixed inset-0 z-40 lg:hidden"
            >
              <div
                onClick={() => setMobileOpen(false)}
                className="absolute inset-0 bg-[var(--bg-backdrop)] backdrop-blur-sm"
                aria-hidden="true"
              />
              <motion.nav
                aria-label={lang === 'tr' ? 'Mobil Hizmet Menüsü' : 'Mobile Service Menu'}
                initial={{ opacity: 0, y: -10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.18 }}
                className="esmora-surface-solid relative z-10 mx-3 mt-[70px] max-h-[calc(100dvh-86px)] max-w-md overflow-y-auto rounded-3xl p-4 sm:mx-auto sm:mt-[78px]"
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
                    className="flex min-h-[44px] items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-medium text-[var(--ink-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--ink-primary)]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <ArrowLeft className="h-3.5 w-3.5 text-[var(--accent)]" />
                      <span>{lang === 'tr' ? 'Ana Sayfa' : 'Homepage'}</span>
                    </span>
                    <span className="font-mono text-[10px] text-[var(--ink-muted)]">00</span>
                  </a>

                  {SEO_SERVICE_PAGES.map((sp) => {
                    const active = sp.path === page.path;
                    const spLoc = getServiceLocale(sp, lang);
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
                            ? 'bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                            : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--ink-primary)]'
                        }`}
                      >
                        <span>{spLoc.navLabel}</span>
                        <span className="font-mono text-[10px] text-[var(--accent)]">
                          {sp.code}
                        </span>
                      </a>
                    );
                  })}

                  <button
                    type="button"
                    onClick={scrollToContact}
                    className="esmora-cta-accent mt-2.5 flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold"
                  >
                    <span>{lang === 'tr' ? 'Proje Teklifi Al' : 'Request a Proposal'}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main id="main-content" className="relative z-10 w-full overflow-x-clip">
        {/* 1. Editorial Split Hero (Pure Semantic Tokens — Zero Black Smudge in Daylight!) */}
        <section className="relative pt-28 pb-16 sm:pt-36 lg:pt-42">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hairline)] pb-3 font-mono text-[11px] text-[var(--ink-muted)]">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  soundEngine.playClick();
                  onNavigate('/');
                }}
                className="inline-flex items-center gap-1.5 text-[var(--ink-secondary)] transition hover:text-[var(--accent-ink)]"
              >
                <ArrowLeft className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>{lang === 'tr' ? 'ESMORA Ana Sayfa' : 'ESMORA Home'}</span>
              </a>
              <span>
                ESMORA // {page.code} — {loc.navLabel.toUpperCase()}
              </span>
            </div>

            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="min-w-0 lg:col-span-7">
                <div className="mb-4 inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.16em] text-[var(--accent-ink)] uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                  <span>{loc.eyebrow}</span>
                </div>

                <h1 className="font-display text-[clamp(2rem,4.6vw,3.85rem)] leading-[1.06] font-bold tracking-[-0.03em] text-[var(--ink-primary)]">
                  <span className="block">{loc.h1Lead}</span>
                  <span className="font-serif-editorial block font-normal text-[var(--accent)] italic">
                    {loc.h1Accent}
                  </span>
                </h1>

                <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
                  {loc.lead}
                </p>

                {/* Distinct Visual Hierarchy: 1 Accent CTA + 1 Ghost CTA + Direct Phone */}
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <MagneticButton
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="accent"
                    onClick={() => soundEngine.playClick()}
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>
                      {lang === 'tr' ? 'WhatsApp’tan Teklif Al' : 'Request Quote via WhatsApp'}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </MagneticButton>

                  <MagneticButton variant="glass" onClick={scrollToContact}>
                    <span>
                      {lang === 'tr' ? 'Proje Formunu Doldur' : 'Fill Project Brief'}
                    </span>
                  </MagneticButton>

                  <a
                    href="tel:+905533694517"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[var(--hairline)] bg-[var(--bg-surface)] px-5 py-3 font-mono text-xs font-semibold text-[var(--ink-primary)] transition hover:border-[var(--accent-border)] sm:text-sm"
                  >
                    <Phone className="h-3.5 w-3.5 text-[var(--accent)]" />
                    <span>0553 369 45 17</span>
                  </a>
                </div>
              </div>

              {/* Right 5 Cols: Engineering Specification Card */}
              <div className="min-w-0 lg:col-span-5">
                <div className="esmora-surface rounded-3xl p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2 border-b border-[var(--hairline)] pb-4">
                    <div className="flex items-center gap-2.5">
                      <img
                        src="/esmora-e-sm.webp"
                        alt=""
                        aria-hidden="true"
                        className="h-7 w-7 object-contain"
                        draggable={false}
                      />
                      <div>
                        <div className="font-mono text-[10px] font-semibold tracking-wider text-[var(--accent-ink)]">
                          {loc.specTitle}
                        </div>
                        <div className="mt-0.5 flex items-center gap-1.5 font-mono text-[10px] text-[var(--success-ink)]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[var(--success-ink)]" />
                          <span>{loc.specBadge}</span>
                        </div>
                      </div>
                    </div>
                    <Cpu className="h-4 w-4 text-[var(--accent)]" />
                  </div>

                  <div className="mt-5 space-y-4">
                    {loc.specs.map((spec) => (
                      <div key={spec.label}>
                        <div className="mb-1.5 flex items-center justify-between gap-2 text-xs">
                          <span className="text-[var(--ink-secondary)]">{spec.label}</span>
                          <span className="font-mono font-semibold text-[var(--ink-primary)]">
                            {spec.value}
                          </span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--hairline)]">
                          <div
                            style={{ width: `${spec.pct}%` }}
                            className="h-full rounded-full bg-[var(--accent)] transition-all duration-700"
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[var(--hairline)] pt-4">
                    {loc.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[var(--hairline)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[10.5px] text-[var(--ink-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 4 Architectural Highlights */}
            <div className="mt-14 grid grid-cols-2 gap-4 border-t border-[var(--hairline)] pt-8 sm:mt-16 lg:grid-cols-4">
              {loc.highlights.map((h, i) => (
                <div key={h.label} className="esmora-surface rounded-2xl p-4 sm:p-5">
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-wider text-[var(--ink-muted)] uppercase">
                    <span>{h.label}</span>
                    <span className="text-[var(--accent)]">0{i + 1}</span>
                  </div>
                  <div className="mt-2 font-display text-sm font-bold text-[var(--ink-primary)] sm:text-base">
                    {h.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. Architectural Modules */}
        <section className="relative border-t border-[var(--hairline)] py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 lg:grid-cols-2">
              {loc.sections.map((sec) => (
                <article
                  key={sec.heading}
                  className="esmora-surface flex flex-col justify-between rounded-3xl p-6 sm:p-8"
                >
                  <div>
                    <span className="inline-block font-mono text-[11px] font-semibold tracking-wider text-[var(--accent-ink)] uppercase">
                      {sec.code}
                    </span>
                    <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
                      {sec.heading}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                      {sec.body}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3 border-t border-[var(--hairline)] pt-6">
                    {sec.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-3 text-sm text-[var(--ink-primary)]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Live Production References */}
        <section className="relative border-t border-[var(--hairline)] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[var(--accent-ink)] uppercase">
                  {lang === 'tr'
                    ? 'Canlı Prodüksiyon Referansları'
                    : 'Live Production References'}
                </span>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
                  {lang === 'tr' ? 'Gerçek Canlı Projelerimiz' : 'Shipped & Verified Work'}
                </h2>
              </div>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  soundEngine.playClick();
                  onNavigate('/');
                }}
                className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--accent-ink)] transition hover:text-[var(--ink-primary)]"
              >
                <span>{lang === 'tr' ? 'Tüm Vitrini Gör' : 'View Full Showcase'}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {loc.caseStudies.map((cs) => (
                <a
                  key={cs.name}
                  href={cs.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => soundEngine.playHover()}
                  className="esmora-surface group flex flex-col justify-between rounded-3xl p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-border)] sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--success-border)] bg-[var(--success-bg)] px-3 py-1 font-mono text-[10px] font-semibold text-[var(--success-ink)]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--success-ink)]" />
                        <span>{cs.tag}</span>
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--hairline)] bg-[var(--bg-elevated)] text-[var(--accent)] transition group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-xl font-bold text-[var(--ink-primary)] sm:text-2xl">
                      {cs.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {cs.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[var(--hairline)] pt-4 font-mono text-xs text-[var(--accent-ink)]">
                    <span className="truncate">
                      {cs.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                    </span>
                    <span className="shrink-0 text-[var(--ink-muted)] group-hover:text-[var(--ink-primary)]">
                      {lang === 'tr' ? 'Canlı İncele →' : 'Open Live →'}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Service FAQ Accordion */}
        <section className="relative border-t border-[var(--hairline)] py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[var(--accent-ink)] uppercase">
                {lang === 'tr' ? 'Sıkça Sorulan Sorular' : 'Frequently Asked Questions'}
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
                {lang === 'tr'
                  ? `${loc.navLabel} Hakkında Merak Edilenler`
                  : `Questions About ${loc.navLabel}`}
              </h2>
            </div>

            <div className="mt-10 divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
              {loc.faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => {
                        soundEngine.playClick();
                        setOpenFaq(isOpen ? null : idx);
                      }}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left"
                    >
                      <div className="flex items-start gap-3.5 sm:items-center sm:gap-4">
                        <span className="mt-0.5 shrink-0 font-mono text-[11px] font-semibold text-[var(--accent)] sm:mt-0">
                          {item.code}
                        </span>
                        <span className="font-display text-sm font-bold text-[var(--ink-primary)] sm:text-base lg:text-lg">
                          {item.q}
                        </span>
                      </div>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                          isOpen
                            ? 'rotate-45 border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                            : 'border-[var(--hairline)] text-[var(--ink-secondary)]'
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
                          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pb-5 pl-8 text-sm leading-relaxed text-[var(--ink-secondary)] sm:pl-10">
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

        {/* 5. Other ESMORA Disciplines */}
        <section className="relative border-t border-[var(--hairline)] py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="font-mono text-xs font-semibold tracking-[0.16em] text-[var(--accent-ink)] uppercase">
              {lang === 'tr' ? 'Diğer Mühendislik Disiplinleri' : 'Other Engineering Disciplines'}
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
              {lang === 'tr'
                ? 'Diğer ESMORA Yazılım Çözümlerini Keşfedin'
                : 'Explore Other ESMORA Solutions'}
            </h2>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {otherPages.map((p) => {
                const pLoc = getServiceLocale(p, lang);
                return (
                  <a
                    key={p.path}
                    href={p.path}
                    onMouseEnter={() => soundEngine.playHover()}
                    onClick={(e) => {
                      e.preventDefault();
                      soundEngine.playClick();
                      onNavigate(p.path);
                    }}
                    className="esmora-surface group flex flex-col justify-between rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-border)]"
                  >
                    <div>
                      <div className="flex items-center justify-between font-mono text-[10px] text-[var(--accent-ink)]">
                        <span>{p.code}</span>
                        <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                      <h3 className="mt-3 font-display text-lg font-bold text-[var(--ink-primary)]">
                        {pLoc.navLabel}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                        {pLoc.description}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
