import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Globe, Layers, Smartphone, Snowflake, Sparkles } from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { FestiveCyberTree } from './NewYearDecorations';
import { ScrambleText } from './ScrambleText';
import { useResolvedSeason } from './SeasonalShowCanvas';
import { TECH_STACK_MARQUEE } from '../data/esmoraData';
import { soundEngine } from '../utils/soundEngine';
import type { Language, SiteContent } from '../data/esmoraData';

interface HeroSectionProps {
  hero: SiteContent['hero'];
  stats: SiteContent['stats'];
  lang?: Language;
}

type ReactorMode = 'web' | 'mobile' | 'saas';

export function HeroSection({ hero, stats, lang = 'tr' }: HeroSectionProps) {
  const [reactorMode, setReactorMode] = useState<ReactorMode>('web');
  const vecRef = useRef<HTMLSpanElement | null>(null);
  const season = useResolvedSeason();
  const isNewYear = season === 'newyear';
  const [nyCountdown, setNyCountdown] = useState<string>('');

  useEffect(() => {
    if (!isNewYear) return;
    const updateCountdown = () => {
      const now = new Date();
      const nextYear = now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear();
      const target = new Date(nextYear, 0, 1, 0, 0, 0);
      const diff = target.getTime() - now.getTime();
      if (diff <= 0) {
        setNyCountdown('');
        return;
      }
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      const pad = (n: number) => String(n).padStart(2, '0');
      setNyCountdown(
        lang === 'tr'
          ? `${d}G : ${pad(h)}S : ${pad(m)}D : ${pad(s)}SN`
          : `${d}D : ${pad(h)}H : ${pad(m)}M : ${pad(s)}S`
      );
    };
    updateCountdown();
    const id = window.setInterval(updateCountdown, 1000);
    return () => window.clearInterval(id);
  }, [isNewYear, lang]);

  // Zero React Re-Renders on mousemove — updates DOM text directly!
  useEffect(() => {
    if (!window.matchMedia('(hover: hover)').matches) return;
    const onMove = (e: MouseEvent) => {
      if (!vecRef.current) return;
      const nx = ((e.clientX / window.innerWidth - 0.5) * 2).toFixed(2);
      const ny = (-(e.clientY / window.innerHeight - 0.5) * 2).toFixed(2);
      vecRef.current.textContent = `VEC [${nx}, ${ny}]`;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const triggerMode = (next: ReactorMode) => {
    setReactorMode(next);
    const mult = next === 'web' ? 1 : next === 'mobile' ? 1.35 : 0.8;
    soundEngine.playReactorShift(mult);
    window.dispatchEvent(new CustomEvent('esmora-mode', { detail: next }));
  };

  const modeLabels =
    lang === 'tr'
      ? [
          { key: 'web' as const, icon: Globe, title: 'WEB', sub: '0.48s Edge', hz: '2.4 Hz' },
          { key: 'mobile' as const, icon: Smartphone, title: 'iOS & AND', sub: '120Hz Native', hz: '3.6 Hz' },
          { key: 'saas' as const, icon: Layers, title: 'SAAS BULUT', sub: '99.99% SLA', hz: '1.6 Hz' },
        ]
      : [
          { key: 'web' as const, icon: Globe, title: 'WEB', sub: '0.48s Edge', hz: '2.4 Hz' },
          { key: 'mobile' as const, icon: Smartphone, title: 'iOS & AND', sub: '120Hz Native', hz: '3.6 Hz' },
          { key: 'saas' as const, icon: Layers, title: 'SAAS CLOUD', sub: '99.99% SLA', hz: '1.6 Hz' },
        ];

  return (
    <section className="relative z-10 overflow-hidden pt-24 pb-14 sm:pt-36 lg:pt-44">
      <div className="esmora-container">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left 7 Columns */}
          <div className="relative min-w-0 lg:col-span-7">
            {/* Subtle mobile legibility backdrop so headline stays razor-sharp over WebGL */}
            <div className="esmora-hero-halo pointer-events-none absolute -inset-x-4 -inset-y-6 -z-10 rounded-3xl bg-[radial-gradient(ellipse_at_top_left,rgba(4,2,8,0.82)_0%,rgba(4,2,8,0.45)_65%,transparent_100%)] lg:hidden" />

            {isNewYear && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="mb-3 inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-amber-300/35 bg-gradient-to-r from-amber-400/12 via-[#ff2a7a]/15 to-purple-500/12 px-3.5 py-1.5 font-mono text-[9.5px] font-semibold tracking-[0.14em] text-amber-100 shadow-[0_0_24px_rgba(253,230,138,0.14)] sm:text-[10.5px]"
              >
                <Snowflake className="h-3.5 w-3.5 shrink-0 text-amber-300" />
                <span>
                  {nyCountdown
                    ? lang === 'tr'
                      ? 'MUTLU YILLAR 2027'
                      : 'HAPPY NEW YEAR 2027'
                    : lang === 'tr'
                      ? 'HOŞ GELDİN 2027 ✨ YENİ YILINIZ KUTLU OLSUN'
                      : 'WELCOME 2027 ✨ HAPPY NEW YEAR'}
                </span>
                {nyCountdown && (
                  <span className="rounded-full bg-black/45 px-2 py-0.5 text-[9.5px] font-bold text-amber-300 tabular-nums">
                    {nyCountdown}
                  </span>
                )}
              </motion.div>
            )}

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="esmora-holo mb-6 inline-flex max-w-full min-w-0 items-center gap-2 overflow-hidden rounded-full px-3.5 py-1.5"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff2a7a] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ff2a7a]" />
              </span>
              <ScrambleText
                text={hero.badge}
                className="min-w-0 truncate font-mono text-[9.5px] font-medium tracking-[0.12em] text-pink-100/90 sm:text-[11px] sm:tracking-[0.16em]"
              />
            </motion.div>

            <h1 className="font-display text-[clamp(2rem,5.1vw,4.85rem)] leading-[1.06] font-bold tracking-[-0.03em]">
              <span className="block overflow-hidden py-0.5">
                <motion.span
                  initial={{ y: '100%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="esmora-chrome-text block"
                >
                  {hero.titleLine1}
                </motion.span>
              </span>
              <span className="block overflow-hidden py-1">
                <motion.span
                  initial={{ y: '100%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="esmora-plasma-text block"
                >
                  {hero.titleHighlight}
                </motion.span>
              </span>
              <span className="block overflow-hidden py-0.5">
                <motion.span
                  initial={{ y: '100%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="block text-white"
                >
                  {hero.titleLine3}
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="mt-5 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base lg:text-lg"
            >
              {hero.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5"
            >
              <MagneticButton
                href="#completed"
                variant="primary"
                className="w-full sm:w-auto"
                onClick={() => soundEngine.playClick()}
              >
                <span>{hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </MagneticButton>

              <MagneticButton
                href="#upcoming"
                variant="glass"
                className="w-full sm:w-auto"
                onClick={() => soundEngine.playClick()}
              >
                <Sparkles className="h-4 w-4 text-[#ff2a7a]" />
                <span>{hero.secondaryCta}</span>
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right 5 Columns: Framing the Real 3D E Logo WebGL Core (Parity on Mobile, Tablet, Desktop & 4K!) */}
          <div className="relative flex min-h-[340px] min-w-0 flex-col justify-between sm:min-h-[390px] lg:col-span-5 lg:min-h-[460px] min-[2200px]:min-h-[540px]">
            <div className="pointer-events-none flex items-center justify-between gap-2 px-1 font-mono text-[9.5px] tracking-[0.12em] text-white/50 sm:px-2 sm:text-[10px] sm:tracking-[0.18em]">
              <span ref={vecRef} className="hidden lg:inline">
                VEC [0.00, 0.00]
              </span>
              <span className="inline-flex shrink-0 items-center gap-1.5 text-white/60 lg:hidden">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ff2a7a]" />
                3D CORE
              </span>
              <span className="truncate text-right text-[#ff75b5]">
                {lang === 'tr' ? 'TURBO İÇİN DOKUN' : 'TAP FOR TURBO SPIN'}
              </span>
            </div>

            {/* Orbital Reticle Framing the Spinning 3D E Logo on ALL Screens */}
            <div className="pointer-events-none relative my-4 flex flex-1 items-center justify-center lg:absolute lg:inset-0 lg:my-0">
              <div className="relative flex h-44 w-44 items-center justify-center sm:h-56 sm:w-56 lg:h-84 lg:w-84">
                <div className="absolute inset-0 rounded-full border border-dashed border-white/[0.12]" />
                <div className="absolute inset-4 rounded-full border border-[#ff2a7a]/15 lg:hidden" />
                <div className="absolute -inset-2 rounded-full bg-[radial-gradient(circle,rgba(255,42,122,0.12)_0%,transparent_68%)] lg:hidden" />
              </div>

              {/* Glowing Cyber-Emerald & Gold New Year Pine Tree (New Year Mode Only) */}
              {isNewYear && (
                <FestiveCyberTree className="absolute right-0 bottom-0 h-28 w-22 sm:right-2 sm:h-36 sm:w-28 lg:-right-4 lg:bottom-24 lg:h-40 lg:w-32" />
              )}
            </div>

            {/* Interactive 3-Mode Frequency Modulator Dock */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3 }}
              className="esmora-holo relative z-20 mx-auto mt-auto w-full max-w-md rounded-3xl p-3.5 sm:p-4"
            >
              <div className="mb-3 flex items-center justify-between px-1 font-mono text-[10px] tracking-[0.18em] text-white/60">
                <span className="flex items-center gap-2">
                  <img
                    src="/esmora-e-3d.webp"
                    alt="Esmora"
                    className="h-5 w-5 object-contain"
                  />
                  <span>ESMORA 3D CORE</span>
                </span>
                <span className="text-[#ff2a7a]">● 60 FPS WEBGL</span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {modeLabels.map((m) => {
                  const Icon = m.icon;
                  const active = reactorMode === m.key;
                  return (
                    <button
                      key={m.key}
                      type="button"
                      onClick={() => triggerMode(m.key)}
                      className={`relative flex min-h-[68px] min-w-0 cursor-pointer flex-col items-start overflow-hidden rounded-2xl p-2 text-left transition-colors sm:p-3 ${
                        active
                          ? 'border border-[#ff2a7a]/70 bg-gradient-to-br from-[#ff2a7a]/28 to-[#9333ea]/25 text-white'
                          : 'border border-white/[0.08] bg-black/45 text-white/65 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between">
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            active ? 'text-[#ff2a7a]' : 'text-white/55'
                          }`}
                        />
                        <span className="hidden font-mono text-[8.5px] text-white/45 sm:inline">
                          {m.hz}
                        </span>
                      </div>
                      <span className="mt-2 w-full truncate font-mono text-[9px] font-bold tracking-wide sm:text-[10px] sm:tracking-wider">
                        {m.title}
                      </span>
                      <span className="mt-0.5 w-full truncate font-mono text-[8px] text-white/50 sm:text-[9px]">
                        {m.sub}
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4"
        >
          {stats.map((stat, idx) => (
            <div
              key={stat.label}
              className="esmora-holo group relative overflow-hidden rounded-3xl p-5 transition-transform duration-300 hover:-translate-y-1 sm:p-6"
            >
              <div className="font-mono text-[10px] tracking-widest text-white/40">
                0{idx + 1} // METRIC
              </div>
              <div className="esmora-plasma-text mt-2 font-display text-2xl font-bold sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1.5 text-sm font-semibold text-white">
                {stat.label}
              </div>
              <div className="mt-1 text-xs leading-relaxed text-white/55">
                {stat.detail}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Kinetic Tech Stack Ribbon */}
      <div className="mt-14 border-y border-white/[0.08] bg-black/50 py-3.5">
        <div className="overflow-hidden">
          <div className="animate-marquee flex items-center gap-10 sm:gap-12">
            {[...TECH_STACK_MARQUEE, ...TECH_STACK_MARQUEE].map((tech, index) => (
              <div
                key={`${tech}-${index}`}
                className="flex items-center gap-3 font-mono text-[11px] font-medium tracking-[0.18em] text-white/75 uppercase sm:text-xs"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#ff2a7a]" />
                <span>{tech}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
