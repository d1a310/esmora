import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Command, Menu, Search, Volume2, VolumeX, X } from 'lucide-react';
import { EsmoraLogo } from './EsmoraLogo';
import { soundEngine } from '../utils/soundEngine';
import type { Language, SiteContent } from '../data/esmoraData';

interface NavbarProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  nav: SiteContent['nav'];
  onOpenCommand: () => void;
}

const SECTION_IDS = ['about', 'capabilities', 'completed', 'upcoming', 'contact'] as const;

export function Navbar({ lang, onToggleLang, nav, onOpenCommand }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      const scrollPos = window.scrollY + 180;
      let current = '';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = `#${id}`;
        }
      }
      setActiveSection(current);
    };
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

  const soundTitle =
    lang === 'tr'
      ? soundOn
        ? 'Arayüz Seslerini Kapat'
        : 'Arayüz Seslerini Aç'
      : soundOn
        ? 'Mute UI Acoustics'
        : 'Enable UI Acoustics';

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`pointer-events-auto mx-auto flex items-center justify-between rounded-full transition-all duration-300 ${
          scrolled
            ? 'esmora-nav-blur max-w-5xl px-3.5 py-2 shadow-[0_16px_40px_rgba(0,0,0,0.75)] sm:px-5 sm:py-2.5'
            : 'max-w-7xl border border-white/[0.08] bg-black/55 px-3.5 py-2.5 sm:px-5 sm:py-3.5'
        }`}
      >
        <a
          href="#"
          onMouseEnter={() => soundEngine.playHover()}
          aria-label="ESMORA Ana Sayfa"
          className="group"
        >
          <EsmoraLogo size="sm" subtitle="QUANTUM STUDIO" />
        </a>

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
                onClick={() => soundEngine.playClick()}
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
                  {[0.5, 1, 0.7, 0.9].map((scale, i) => (
                    <motion.span
                      key={i}
                      animate={{ scaleY: [0.3, scale, 0.35] }}
                      transition={{
                        duration: 0.7 + i * 0.15,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="h-full w-[2px] origin-bottom rounded-full bg-[#ff2a7a]"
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
            onClick={() => soundEngine.playClick()}
            className="group inline-flex items-center gap-1.5 rounded-full bg-white px-4.5 py-2 text-xs font-bold text-[#05020a] transition-all duration-300 hover:scale-[1.03] hover:bg-[#ffd1e6]"
          >
            <span>{nav.cta}</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Mobile Controls (Compact & Overflow-Safe on 320px–430px Phones) */}
        <div className="flex shrink-0 items-center gap-1.5 lg:hidden">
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

      {/* Mobile Drawer + Tap-Outside Backdrop */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="pointer-events-auto fixed inset-0 -z-10 bg-black/60 lg:hidden"
            />
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="esmora-holo pointer-events-auto mx-auto mt-2.5 max-w-md overflow-hidden rounded-3xl p-4 shadow-[0_24px_60px_rgba(0,0,0,0.85)] lg:hidden"
            >
              <div className="flex flex-col gap-1">
                {links.map((link, idx) => {
                  const isActive = activeSection === link.href;
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => {
                        soundEngine.playClick();
                        setMobileOpen(false);
                      }}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${
                        isActive
                          ? 'border border-[#ff2a7a]/35 bg-[#ff2a7a]/15 text-white'
                          : 'text-white/85 hover:bg-white/[0.08] hover:text-white'
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="font-mono text-[10px] text-[#ff75b5]/80">
                        0{idx + 1}
                      </span>
                    </a>
                  );
                })}
                <a
                  href="#contact"
                  onClick={() => {
                    soundEngine.playClick();
                    setMobileOpen(false);
                  }}
                  className="mt-2 flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#ff2a7a] to-[#9333ea] px-5 py-3 text-xs font-bold text-white shadow-[0_8px_24px_rgba(255,42,122,0.4)]"
                >
                  <span>{nav.cta}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
