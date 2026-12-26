import { useEffect, useState } from 'react';
import type { CSSProperties, MouseEvent as ReactMouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Command, Menu, Moon, Search, Snowflake, Sun, Volume2, VolumeX, X } from 'lucide-react';
import { EsmoraLogo } from './EsmoraLogo';
import { NavbarHangingOrnaments } from './NewYearDecorations';
import { useResolvedSeason } from './SeasonalShowCanvas';
import { SEO_SERVICE_PAGES } from '../data/seoPages';
import { soundEngine } from '../utils/soundEngine';
import type { ThemeMode } from '../utils/theme';
import type { Language, SiteContent } from '../data/esmoraData';

interface NavbarProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  theme: ThemeMode;
  onToggleTheme: (next?: ThemeMode, origin?: { x: number; y: number }) => void;
  nav: SiteContent['nav'];
  onOpenCommand: () => void;
  onNavigate?: (path: string) => void;
}

const SECTION_IDS = ['about', 'capabilities', 'completed', 'upcoming', 'contact'] as const;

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
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const season = useResolvedSeason();
  const isNewYear = season === 'newyear';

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

    // Zero-reflow IntersectionObserver for active section highlight (no offsetTop thrashing!)
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id) {
            setActiveSection(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: '-32% 0px -55% 0px', threshold: 0 }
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
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const links = [
    { href: '#about', label: nav.about },
    { href: '#capabilities', label: nav.capabilities },
    { href: '#completed', label: nav.completed },
    { href: '#upcoming', label: nav.upcoming },
    { href: '#contact', label: nav.contact },
  ];

  const handleSoundToggle = () => {
    const next = soundEngine.toggle();
    setSoundOn(next);
  };

  const handleSectionScroll = (e: ReactMouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    soundEngine.playClick();
    setMobileOpen(false);
    const id = href.replace(/^#/, '');
    if (!id) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (target) {
        const y = target.getBoundingClientRect().top + window.scrollY - 84;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
        window.history.replaceState(null, '', href);
      }
    });
  };

  const soundTitle =
    lang === 'tr'
      ? soundOn
        ? 'Arayüz Seslerini Kapat'
        : 'Arayüz Seslerini Aç'
      : soundOn
        ? 'Mute UI Acoustics'
        : 'Enable UI Acoustics';

  const themeTitle =
    lang === 'tr'
      ? theme === 'dark'
        ? 'Gündüz Moduna Geç'
        : 'Gece Moduna Geç'
      : theme === 'dark'
        ? 'Switch to Daylight Mode'
        : 'Switch to Night Mode';

  const triggerThemeFromEvent = (e: ReactMouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    onToggleTheme(undefined, {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`pointer-events-auto relative z-50 mx-auto flex items-center justify-between rounded-full transition-[max-width,padding] duration-300 ${
          scrolled
            ? 'esmora-nav-blur max-w-5xl px-3 py-2 shadow-[0_16px_40px_rgba(0,0,0,0.75)] sm:px-5 sm:py-2.5 2xl:max-w-6xl min-[2200px]:max-w-7xl'
            : 'max-w-7xl border border-white/[0.08] bg-black/55 px-3 py-2.5 sm:px-5 sm:py-3.5 2xl:max-w-[87.5rem] min-[2200px]:max-w-[102rem]'
        }`}
      >
        <div className="flex items-center gap-2.5">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              soundEngine.playClick();
              if (onNavigate && window.location.pathname !== '/') {
                onNavigate('/');
              } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            onMouseEnter={() => soundEngine.playHover()}
            aria-label="ESMORA Ana Sayfa"
            className="group"
          >
            <EsmoraLogo size="sm" subtitle="QUANTUM STUDIO" />
          </a>

          {isNewYear && (
            <span
              title={lang === 'tr' ? 'Mutlu Yıllar 2027' : 'Happy New Year 2027'}
              className="hidden items-center gap-1 rounded-full border border-amber-300/35 bg-gradient-to-r from-amber-400/15 via-[#ff2a7a]/15 to-purple-500/15 px-2.5 py-0.5 font-mono text-[9.5px] font-bold tracking-[0.14em] text-amber-200 shadow-[0_0_14px_rgba(253,230,138,0.2)] sm:inline-flex"
            >
              <Snowflake className="h-3 w-3 text-amber-300" />
              <span>2027</span>
            </span>
          )}
        </div>

        {/* Luxury Cyber-Festive Micro Fairy Lights Along Navbar Bottom Rim (New Year Mode Only) */}
        {isNewYear && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 -bottom-[3px] flex items-center justify-between px-2"
          >
            {[
              '#fde68a',
              '#ff2a7a',
              '#e0f2fe',
              '#c084fc',
              '#fde68a',
              '#ff75b5',
              '#e0f2fe',
              '#fde68a',
              '#ff2a7a',
              '#c084fc',
              '#e0f2fe',
              '#fde68a',
              '#ff2a7a',
              '#e0f2fe',
            ].map((color, i) => (
              <span
                key={i}
                style={{
                  backgroundColor: color,
                  boxShadow: `0 0 8px ${color}, 0 0 14px ${color}`,
                  animationDelay: `${(i % 5) * 0.42}s`,
                }}
                className={`esmora-fairy-bulb h-[4.5px] w-[4.5px] rounded-full ${
                  i % 2 === 1 ? 'hidden sm:block' : 'block'
                }`}
              />
            ))}
          </div>
        )}

        {/* Gently Swaying Hanging New Year Ornaments */}
        {isNewYear && <NavbarHangingOrnaments />}

        {/* Floating Magnetic Hover Pill Nav */}
        <nav
          aria-label={lang === 'tr' ? 'Ana Menü' : 'Main Navigation'}
          onMouseLeave={() => setHoveredIdx(null)}
          className="hidden items-center gap-1 lg:flex"
        >
          {links.map((link, idx) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onMouseEnter={() => {
                  setHoveredIdx(idx);
                  soundEngine.playHover();
                }}
                onClick={(e) => handleSectionScroll(e, link.href)}
                className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-white/70 hover:text-white'
                }`}
              >
                {(hoveredIdx === idx || (hoveredIdx === null && isActive)) && (
                  <motion.span
                    layoutId="navHoverCapsule"
                    transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                    className={`absolute inset-0 -z-10 rounded-full border ${
                      isActive
                        ? 'border-[#ff2a7a]/45 bg-[#ff2a7a]/15'
                        : 'border-white/15 bg-white/[0.08]'
                    }`}
                  />
                )}
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop Actions: Sound Equalizer + Command + TR/EN + CTA */}
        <div className="hidden items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={handleSoundToggle}
            title={soundTitle}
            aria-label={soundTitle}
            className="flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 font-mono text-[10px] text-white/75 transition-colors hover:border-[#ff2a7a]/60 hover:text-white"
          >
            {soundOn ? (
              <>
                <Volume2 className="h-3.5 w-3.5 text-[#ff2a7a]" />
                <span className="flex h-3 items-end gap-[2px]">
                  {[0.55, 1, 0.72, 0.92].map((scale, i) => (
                    <span
                      key={i}
                      style={
                        {
                          '--eq-max': String(scale),
                          '--eq-dur': `${0.7 + i * 0.15}s`,
                        } as CSSProperties
                      }
                      className="esmora-eq-bar h-full w-[2px] rounded-full bg-[#ff2a7a]"
                    />
                  ))}
                </span>
              </>
            ) : (
              <VolumeX className="h-3.5 w-3.5 text-white/40" />
            )}
          </button>

          <button
            type="button"
            onClick={triggerThemeFromEvent}
            title={themeTitle}
            aria-label={themeTitle}
            aria-pressed={theme === 'light'}
            className="flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-2.5 font-mono text-[10.5px] font-semibold text-white/80 transition-colors hover:border-[#ff2a7a]/60 hover:text-white"
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5 text-amber-300" />
            ) : (
              <Moon className="h-3.5 w-3.5 text-[#7c3aed]" />
            )}
            <span className="hidden xl:inline">
              {lang === 'tr'
                ? theme === 'dark'
                  ? 'GÜNDÜZ'
                  : 'GECE'
                : theme === 'dark'
                  ? 'DAY'
                  : 'NIGHT'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onOpenCommand();
            }}
            title="Ctrl + K"
            aria-label={lang === 'tr' ? 'Hızlı Komut Menüsü' : 'Quick Command Menu'}
            className="flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 font-mono text-[11px] text-white/75 transition-colors hover:border-[#ff2a7a]/60 hover:text-white"
          >
            <Command className="h-3 w-3 text-[#ff2a7a]" />
            <span>⌘K</span>
          </button>

          <div className="flex items-center rounded-full border border-white/12 bg-black/40 p-0.5">
            {(['tr', 'en'] as const).map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  data-brand-solid={active ? '' : undefined}
                  onClick={() => {
                    soundEngine.playClick();
                    onToggleLang(code);
                  }}
                  className={`relative z-10 cursor-pointer px-2.5 py-1 font-mono text-[11px] font-semibold uppercase transition-colors ${
                    active ? 'text-white' : 'text-white/50 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="langCapsule"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#ff2a7a] to-[#9333ea]"
                    />
                  )}
                  {code}
                </button>
              );
            })}
          </div>

          <a
            href="#contact"
            onMouseEnter={() => soundEngine.playHover()}
            onClick={(e) => handleSectionScroll(e, '#contact')}
            className="group inline-flex items-center gap-1.5 rounded-full bg-white px-4.5 py-2 text-xs font-bold text-[#05020a] transition-all duration-300 hover:scale-[1.03] hover:bg-[#ffd1e6]"
          >
            <span>{nav.cta}</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Mobile Controls (Compact & Overflow-Safe on 320px–430px Phones) */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-1.5 lg:hidden">
          <button
            type="button"
            onClick={triggerThemeFromEvent}
            aria-label={themeTitle}
            aria-pressed={theme === 'light'}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-black/50 text-white/85 transition-colors active:border-[#ff2a7a] sm:h-9 sm:w-9"
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5 text-amber-300" />
            ) : (
              <Moon className="h-3.5 w-3.5 text-[#7c3aed]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onOpenCommand();
            }}
            aria-label={lang === 'tr' ? 'Hızlı Arama' : 'Quick Search'}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-black/50 text-white/80 transition-colors active:border-[#ff2a7a] sm:h-9 sm:w-9"
          >
            <Search className="h-3.5 w-3.5 text-[#ff75b5]" />
          </button>

          <button
            type="button"
            onClick={handleSoundToggle}
            aria-label={soundTitle}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-black/50 text-white/80 transition-colors active:border-[#ff2a7a] sm:h-9 sm:w-9"
          >
            {soundOn ? (
              <Volume2 className="h-3.5 w-3.5 text-[#ff2a7a]" />
            ) : (
              <VolumeX className="h-3.5 w-3.5 text-white/45" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onToggleLang(lang === 'tr' ? 'en' : 'tr');
            }}
            aria-label={lang === 'tr' ? 'Switch to English' : 'Türkçeye Geç'}
            className="flex h-8 min-w-[36px] cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/50 px-2 font-mono text-[10.5px] font-semibold text-white uppercase sm:h-9 sm:px-2.5 sm:text-[11px]"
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
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#ff2a7a]/45 bg-[#ff2a7a]/15 text-white sm:h-9 sm:w-9"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer + Tap-Outside Backdrop (Single keyed AnimatePresence child for reliable touch clicks) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="esmora-mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="pointer-events-auto fixed inset-0 z-40 lg:hidden"
          >
            {/* Tap-Outside Backdrop */}
            <div
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              aria-hidden="true"
            />

            {/* Interactive Floating Menu Panel */}
            <motion.nav
              aria-label={lang === 'tr' ? 'Mobil Menü' : 'Mobile Navigation'}
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="esmora-holo relative z-10 mx-3 mt-[68px] max-h-[calc(100dvh-84px)] max-w-md overflow-y-auto rounded-3xl p-4 shadow-[0_24px_60px_rgba(0,0,0,0.9)] sm:mx-auto sm:mt-[76px]"
            >
              <div className="flex flex-col gap-1">
                {links.map((link, idx) => {
                  const isActive = activeSection === link.href;
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => handleSectionScroll(e, link.href)}
                      className={`flex min-h-[46px] items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-colors active:scale-[0.99] ${
                        isActive
                          ? 'border border-[#ff2a7a]/35 bg-[#ff2a7a]/15 text-white'
                          : 'text-white/90 hover:bg-white/[0.08] hover:text-white'
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="font-mono text-[10px] text-[#ff75b5]/80">
                        0{idx + 1}
                      </span>
                    </a>
                  );
                })}

                {onNavigate && (
                  <div className="mt-2 border-t border-white/10 pt-2.5">
                    <div className="px-4 pb-1.5 font-mono text-[10px] tracking-wider text-white/45 uppercase">
                      {lang === 'tr' ? 'Hizmet Sayfaları' : 'Service Pages'}
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {SEO_SERVICE_PAGES.map((sp) => (
                        <a
                          key={sp.path}
                          href={sp.path}
                          onClick={(e) => {
                            e.preventDefault();
                            soundEngine.playClick();
                            setMobileOpen(false);
                            onNavigate(sp.path);
                          }}
                          className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-xs font-medium text-white/85 transition hover:border-[#ff2a7a]/50 hover:text-white"
                        >
                          <span className="truncate">{sp.navLabel}</span>
                          <ArrowUpRight className="h-3 w-3 shrink-0 text-[#ff2a7a]" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                <a
                  href="#contact"
                  data-brand-solid
                  onClick={(e) => handleSectionScroll(e, '#contact')}
                  className="mt-3 flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#ff2a7a] to-[#9333ea] px-5 py-3 text-xs font-bold text-white shadow-[0_8px_24px_rgba(255,42,122,0.4)]"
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
