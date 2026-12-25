import { useEffect, useRef, useState } from 'react';
import type { MouseEvent as ReactMouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronDown,
  Command,
  Menu,
  Moon,
  Search,
  Sun,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { EsmoraLogo } from './EsmoraLogo';
import { SEO_SERVICE_PAGES, getServiceLocale } from '../data/seoPages';
import { soundEngine } from '../utils/soundEngine';
import type { ThemeMode } from '../utils/theme';
import type { Language, SiteContent } from '../data/esmoraData';

interface NavbarProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  theme: ThemeMode;
  onToggleTheme: (next?: ThemeMode) => void;
  nav: SiteContent['nav'];
  onOpenCommand: () => void;
  onNavigate?: (path: string) => void;
}

const SECTION_IDS = ['completed', 'about', 'estimator', 'contact'] as const;

export function Navbar({
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  nav,
  onOpenCommand,
  onNavigate,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(() => soundEngine.isEnabled());
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let lastScrolled = window.scrollY > 28;
    setScrolled(lastScrolled);

    const onScroll = () => {
      const next = window.scrollY > 28;
      if (next !== lastScrolled) {
        lastScrolled = next;
        setScrolled(next);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id) {
            setActiveSection(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!servicesOpen && !mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (
        servicesOpen &&
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('mousedown', onClickOutside);
    };
  }, [servicesOpen, mobileOpen]);

  const handleSoundToggle = () => {
    const next = soundEngine.toggle();
    setSoundOn(next);
  };

  const handleSectionScroll = (
    e: ReactMouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    soundEngine.playClick();
    setMobileOpen(false);
    setServicesOpen(false);

    const id = href.replace(/^#/, '');
    if (!id) {
      if (onNavigate && window.location.pathname !== '/') {
        onNavigate('/');
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const scrollToTarget = () => {
      const target = document.getElementById(id);
      if (target) {
        const y = target.getBoundingClientRect().top + window.scrollY - 88;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
        window.history.replaceState(null, '', href);
      }
    };

    if (id !== 'contact' && window.location.pathname !== '/' && onNavigate) {
      onNavigate('/');
      window.setTimeout(scrollToTarget, 90);
      return;
    }

    window.requestAnimationFrame(scrollToTarget);
  };

  const primaryLinks = [
    { href: '#completed', label: nav.work },
    { href: '#about', label: nav.approach },
    { href: '#estimator', label: nav.estimator },
    { href: '#contact', label: nav.contact },
  ];

  const themeTitle =
    lang === 'tr'
      ? theme === 'dark'
        ? 'Gündüz Moduna Geç'
        : 'Gece Moduna Geç'
      : theme === 'dark'
        ? 'Switch to Daylight Mode'
        : 'Switch to Night Mode';

  const soundTitle =
    lang === 'tr'
      ? soundOn
        ? 'Arayüz Seslerini Kapat'
        : 'Arayüz Seslerini Aç'
      : soundOn
        ? 'Mute UI Sound'
        : 'Enable UI Sound';

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`esmora-nav-bar pointer-events-auto relative z-50 mx-auto flex items-center justify-between rounded-full transition-all duration-300 ${
          scrolled
            ? 'max-w-5xl px-3.5 py-2 sm:px-5 sm:py-2.5'
            : 'max-w-7xl px-3.5 py-2.5 sm:px-6 sm:py-3'
        }`}
      >
        {/* Brand Home Link */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            soundEngine.playClick();
            setMobileOpen(false);
            if (onNavigate && window.location.pathname !== '/') {
              onNavigate('/');
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          aria-label="ESMORA Ana Sayfa"
          className="group rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          <EsmoraLogo size="sm" subtitle="ARCHITECTURE STUDIO" />
        </a>

        {/* Calm Architectural Desktop Navigation (4 anchors + 1 Services Menu) */}
        <nav
          aria-label={lang === 'tr' ? 'Ana Menü' : 'Main Navigation'}
          className="hidden items-center gap-1 lg:flex"
        >
          {primaryLinks.slice(0, 2).map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onMouseEnter={() => soundEngine.playHover()}
                onClick={(e) => handleSectionScroll(e, link.href)}
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                  isActive
                    ? 'bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {link.label}
              </a>
            );
          })}

          {/* Services Dropdown — Direct Desktop Access to All 4 SEO Service Disciplines */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-haspopup="menu"
              onClick={() => {
                soundEngine.playClick();
                setServicesOpen((prev) => !prev);
              }}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                servicesOpen
                  ? 'bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <span>{nav.services}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180 text-[var(--accent)]' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  role="menu"
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.16 }}
                  className="esmora-surface-solid absolute top-full left-1/2 mt-3 w-80 -translate-x-1/2 rounded-2xl p-2"
                >
                  {SEO_SERVICE_PAGES.map((sp) => {
                    const loc = getServiceLocale(sp, lang);
                    return (
                      <a
                        key={sp.path}
                        role="menuitem"
                        href={sp.path}
                        onClick={(e) => {
                          if (onNavigate) {
                            e.preventDefault();
                            soundEngine.playClick();
                            setServicesOpen(false);
                            onNavigate(sp.path);
                          }
                        }}
                        className="group flex items-start justify-between gap-3 rounded-xl px-3.5 py-2.5 transition-colors hover:bg-[var(--accent-soft)]"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[10px] font-semibold text-[var(--accent)]">
                              {sp.code}
                            </span>
                            <span className="truncate text-sm font-semibold text-[var(--ink-primary)]">
                              {loc.navLabel}
                            </span>
                          </div>
                          <p className="mt-0.5 line-clamp-1 text-xs text-[var(--ink-muted)]">
                            {loc.description}
                          </p>
                        </div>
                        <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
                      </a>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {primaryLinks.slice(2).map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onMouseEnter={() => soundEngine.playHover()}
                onClick={(e) => handleSectionScroll(e, link.href)}
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                  isActive
                    ? 'bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop Compact Utility Cluster */}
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
            onClick={handleSoundToggle}
            title={soundTitle}
            aria-label={soundTitle}
            aria-pressed={soundOn}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--ink-primary)]"
          >
            {soundOn ? (
              <Volume2 className="h-3.5 w-3.5 text-[var(--accent)]" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onOpenCommand();
            }}
            title="Ctrl + K"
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

          <a
            href="#contact"
            onClick={(e) => handleSectionScroll(e, '#contact')}
            className="esmora-cta-primary ml-1 inline-flex h-8.5 items-center gap-1.5 rounded-full px-4 text-xs font-semibold"
          >
            <span>{nav.cta}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Clean Uncluttered Mobile Bar (3 Controls Max for 375px Ergonomics) */}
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

      {/* Mobile Drawer + Backdrop */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="esmora-mobile-menu"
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
              aria-label={lang === 'tr' ? 'Mobil Menü' : 'Mobile Navigation'}
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="esmora-surface-solid relative z-10 mx-3 mt-[70px] max-h-[calc(100dvh-86px)] max-w-md overflow-y-auto rounded-3xl p-4 sm:mx-auto sm:mt-[78px]"
            >
              <div className="flex flex-col gap-1">
                {primaryLinks.map((link, idx) => {
                  const isActive = activeSection === link.href;
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => handleSectionScroll(e, link.href)}
                      className={`flex min-h-[46px] items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                          : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="font-mono text-[10px] text-[var(--accent)]">
                        0{idx + 1}
                      </span>
                    </a>
                  );
                })}

                {onNavigate && (
                  <div className="mt-2 border-t border-[var(--hairline)] pt-3">
                    <div className="px-4 pb-2 font-mono text-[10px] tracking-wider text-[var(--ink-muted)] uppercase">
                      {lang === 'tr' ? 'Hizmet Sayfaları' : 'Service Disciplines'}
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {SEO_SERVICE_PAGES.map((sp) => {
                        const loc = getServiceLocale(sp, lang);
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
                            className="flex min-h-[42px] items-center justify-between rounded-xl border border-[var(--hairline)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-medium text-[var(--ink-primary)] transition hover:border-[var(--accent-border)]"
                          >
                            <span className="truncate">{loc.navLabel}</span>
                            <ArrowUpRight className="h-3 w-3 shrink-0 text-[var(--accent)]" />
                          </a>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="mt-2 flex items-center gap-2 border-t border-[var(--hairline)] pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setMobileOpen(false);
                      onOpenCommand();
                    }}
                    className="flex min-h-[42px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[var(--hairline)] bg-[var(--bg-elevated)] text-xs font-medium text-[var(--ink-secondary)]"
                  >
                    <Search className="h-3.5 w-3.5 text-[var(--accent)]" />
                    <span>{lang === 'tr' ? 'Hızlı Arama' : 'Quick Search'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSoundToggle}
                    aria-pressed={soundOn}
                    className="flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[var(--hairline)] bg-[var(--bg-elevated)] px-3.5 text-xs font-medium text-[var(--ink-secondary)]"
                  >
                    {soundOn ? (
                      <Volume2 className="h-3.5 w-3.5 text-[var(--accent)]" />
                    ) : (
                      <VolumeX className="h-3.5 w-3.5" />
                    )}
                    <span>{lang === 'tr' ? 'Ses' : 'SFX'}</span>
                  </button>
                </div>

                <a
                  href="#contact"
                  onClick={(e) => handleSectionScroll(e, '#contact')}
                  className="esmora-cta-accent mt-2.5 flex min-h-[46px] items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold"
                >
                  <span>{nav.cta}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
