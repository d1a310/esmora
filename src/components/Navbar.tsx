import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Command, Menu, Volume2, VolumeX, X } from 'lucide-react';
import { EsmoraLogo } from './EsmoraLogo';
import { soundEngine } from '../utils/soundEngine';
import type { Language, SiteContent } from '../data/esmoraData';

interface NavbarProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  nav: SiteContent['nav'];
  onOpenCommand: () => void;
}

export function Navbar({ lang, onToggleLang, nav, onOpenCommand }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(true);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <div
        className={`pointer-events-auto mx-auto flex items-center justify-between rounded-full transition-all duration-300 ${
          scrolled
            ? 'esmora-nav-blur max-w-5xl px-4 py-2 shadow-[0_16px_40px_rgba(0,0,0,0.75)] sm:px-5 sm:py-2.5'
            : 'max-w-7xl border border-white/[0.08] bg-black/50 px-4 py-3 sm:px-5 sm:py-3.5'
        }`}
      >
        <a
          href="#"
          onMouseEnter={() => soundEngine.playHover()}
          className="group"
        >
          <EsmoraLogo size="sm" subtitle="QUANTUM STUDIO" />
        </a>

        {/* Floating Magnetic Hover Pill Nav */}
        <nav
          onMouseLeave={() => setHoveredIdx(null)}
          className="hidden items-center gap-1 lg:flex"
        >
          {links.map((link, idx) => (
            <a
              key={link.href}
              href={link.href}
              onMouseEnter={() => {
                setHoveredIdx(idx);
                soundEngine.playHover();
              }}
              onClick={() => soundEngine.playClick()}
              className="relative rounded-full px-4 py-1.5 text-sm font-medium text-white/75 transition-colors hover:text-white"
            >
              {hoveredIdx === idx && (
                <motion.span
                  layoutId="navHoverCapsule"
                  transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                  className="absolute inset-0 -z-10 rounded-full border border-white/15 bg-white/[0.08]"
                />
              )}
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions: Procedural Sound Equalizer + Command + TR/EN + CTA */}
        <div className="hidden items-center gap-2 lg:flex">
          {/* Live Equalizer Sound Toggle */}
          <button
            type="button"
            onClick={handleSoundToggle}
            title={soundOn ? 'Mute UI Acoustics' : 'Enable UI Acoustics'}
            className="flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 font-mono text-[10px] text-white/75 transition-colors hover:border-[#ff2a7a]/60 hover:text-white"
          >
            {soundOn ? (
              <>
                <Volume2 className="h-3.5 w-3.5 text-[#ff2a7a]" />
                <span className="flex items-end gap-[2px] h-3">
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

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => onToggleLang(lang === 'tr' ? 'en' : 'tr')}
            className="rounded-full border border-white/15 bg-black/50 px-3 py-1 font-mono text-xs font-semibold text-white uppercase"
          >
            {lang}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="esmora-holo pointer-events-auto mx-auto mt-2 max-w-md overflow-hidden rounded-3xl p-4 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-white/85 hover:bg-white/[0.08] hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#ff2a7a] to-[#9333ea] px-5 py-3 text-xs font-bold text-white"
              >
                <span>{nav.cta}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
