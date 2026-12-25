import { useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Award, Compass, ScanEye, Sparkles, Zap } from 'lucide-react';
import { ScrambleText } from './ScrambleText';
import { soundEngine } from '../utils/soundEngine';
import type { Language, SiteContent } from '../data/esmoraData';

interface AboutSectionProps {
  about: SiteContent['about'];
  lang?: Language;
}

const XRAY_SCHEMATICS = [
  'ARCH.BLUEPRINT(client) => ZERO_TEMPLATE_AST',
  'DESIGN_TOKENS.compile({ contrast: "AAA", fps: 120 })',
  'EDGE_CLUSTER.deploy({ tls: "1.3", latency: "<18ms" })',
  'AUTOSCALE.monitor({ sla: "99.99%", failover: true })',
];

export function AboutSection({ about, lang = 'tr' }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const xrayOverlayRef = useRef<HTMLDivElement | null>(null);
  const [mobileXray, setMobileXray] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const xLeft = useTransform(scrollYProgress, [0, 1], ['6%', '-14%']);
  const xRight = useTransform(scrollYProgress, [0, 1], ['-14%', '6%']);

  const icons = [Sparkles, Zap, Compass, Award];

  // Zero-Re-Render Direct DOM X-Ray Mask (Desktop fine-pointer only!)
  const handleXrayMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!window.matchMedia('(hover: hover)').matches || !xrayOverlayRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const mask = `radial-gradient(220px circle at ${x}px ${y}px, #000 0%, rgba(0,0,0,0.72) 48%, transparent 80%)`;
    xrayOverlayRef.current.style.maskImage = mask;
    xrayOverlayRef.current.style.webkitMaskImage = mask;
    xrayOverlayRef.current.style.opacity = '1';
  };

  const handleXrayLeave = () => {
    if (xrayOverlayRef.current) {
      xrayOverlayRef.current.style.opacity = '0';
    }
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-10 overflow-hidden py-20 sm:py-28"
    >
      {/* Kinetic Background Ribbons */}
      <div className="pointer-events-none mb-12 select-none space-y-1.5 overflow-hidden opacity-20 sm:mb-16">
        <motion.div
          style={{ x: xLeft }}
          className="esmora-ribbon-white font-display text-4xl font-bold tracking-[0.12em] whitespace-nowrap text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.45)] sm:text-6xl lg:text-7xl"
        >
          ESMORA ENGINEERING • ZERO TEMPLATES • BESPOKE DIGITAL ARCHITECTURE •
        </motion.div>
        <motion.div
          style={{ x: xRight }}
          className="esmora-ribbon-rose font-display text-4xl font-bold tracking-[0.12em] whitespace-nowrap text-transparent [-webkit-text-stroke:1px_rgba(255,42,122,0.55)] sm:text-6xl lg:text-7xl"
        >
          WEB PLATFORMS • iOS &amp; ANDROID NATIVE • SCALABLE SAAS CLOUD •
        </motion.div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <span className="esmora-holo inline-block rounded-full px-4 py-1.5 font-mono text-xs font-semibold tracking-wider text-[#ff75b5]">
              <ScrambleText text={about.eyebrow} />
            </span>

            <h2 className="esmora-chrome-text mt-4 font-display text-3xl leading-tight font-bold sm:text-4xl lg:text-[2.7rem]">
              {about.title}
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
              {about.subtitle}
            </p>

            <div className="mt-5 space-y-3.5 border-l-2 border-[#ff2a7a] pl-5 text-sm leading-relaxed text-white/65">
              <p>{about.storyP1}</p>
              <p>{about.storyP2}</p>
            </div>

            <div className="esmora-holo mt-7 flex items-center gap-4 rounded-3xl p-4 sm:p-5">
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="relative h-18 w-18 shrink-0 sm:h-20 sm:w-20"
              >
                <div className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(255,42,122,0.24)_0%,transparent_70%)]" />
                <img
                  src="/esmora-e-splash.webp"
                  srcSet="/esmora-e-sm.webp 256w, /esmora-e-splash.webp 560w, /esmora-e-3d.webp 960w"
                  sizes="80px"
                  alt="ESMORA 3D E"
                  className="relative z-10 h-full w-full object-contain"
                />
              </motion.div>
              <div>
                <div className="font-mono text-[10px] tracking-[0.24em] text-[#ff75b5] uppercase">
                  SIGNATURE 3D CORE
                </div>
                <div className="mt-1 font-display text-xl font-bold tracking-[0.2em] text-white">
                  ESM<span className="text-[#ff2a7a]">O</span>RA
                </div>
                <div className="mt-0.5 text-xs text-white/60">
                  {lang === 'tr'
                    ? 'Web Sitesi • iOS & Android • SaaS'
                    : 'Websites • iOS & Android • SaaS'}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right 4 Pillars */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7 lg:gap-5">
            {about.pillars.map((pillar, idx) => {
              const Icon = icons[idx % icons.length];
              return (
                <motion.div
                  key={pillar.code}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  onMouseEnter={() => soundEngine.playHover()}
                  className="esmora-holo group relative overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#ff2a7a]/50 sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold tracking-wider text-[#ff75b5]">
                      {pillar.code}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.04] text-[#ff2a7a]">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-white sm:text-xl">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* X-RAY CIRCUIT PROTOCOL DECK (Zero-Re-Render Desktop Lens + Crisp Mobile Grid) */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          onMouseMove={handleXrayMove}
          onMouseLeave={handleXrayLeave}
          className="esmora-holo relative mt-14 overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10"
        >
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <ScanEye className="h-5 w-5 text-[#ff2a7a]" />
              <h3 className="font-display text-lg font-bold text-white sm:text-2xl">
                {about.processTitle}
              </h3>
            </div>
            <span className="hidden rounded-full border border-[#ff2a7a]/35 bg-[#ff2a7a]/10 px-3.5 py-1 font-mono text-[10px] font-semibold tracking-[0.18em] text-pink-200 uppercase lg:inline-block">
              {lang === 'tr'
                ? 'X-RAY DEVRE TARAYICISI // FAREYİ GEZDİRİN'
                : 'X-RAY CIRCUIT SCANNER // HOVER TO SCAN'}
            </span>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setMobileXray((prev) => !prev);
              }}
              aria-pressed={mobileXray}
              className={`inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1 font-mono text-[10px] font-semibold tracking-[0.16em] uppercase transition-colors lg:hidden ${
                mobileXray
                  ? 'border-[#ff2a7a] bg-[#ff2a7a]/25 text-white shadow-[0_0_16px_rgba(255,42,122,0.4)]'
                  : 'border-[#ff2a7a]/40 bg-[#ff2a7a]/10 text-pink-200'
              }`}
            >
              <ScanEye className="h-3.5 w-3.5" />
              <span>
                {mobileXray
                  ? lang === 'tr'
                    ? 'X-RAY AKTİF'
                    : 'X-RAY ACTIVE'
                  : lang === 'tr'
                    ? 'X-RAY MODU'
                    : 'X-RAY MODE'}
              </span>
            </button>
          </div>

          <div className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {about.processSteps.map((step, i) => (
              <div
                key={step.step}
                className={`relative rounded-2xl border p-5 transition-colors duration-300 ${
                  mobileXray
                    ? 'border-[#ff2a7a]/75 bg-[#1c072b]/90 lg:border-white/10 lg:bg-black/50'
                    : 'border-white/10 bg-black/50'
                }`}
              >
                {mobileXray ? (
                  <>
                    <div className="lg:hidden">
                      <div className="flex items-center justify-between font-mono text-xs text-[#ff75b5]">
                        <span>NODE_0{i + 1}</span>
                        <span>[OK]</span>
                      </div>
                      <div className="mt-2 break-words font-mono text-[11px] leading-relaxed font-semibold text-white">
                        {XRAY_SCHEMATICS[i]}
                      </div>
                      <div className="mt-3 h-1 w-full rounded-full bg-[#ff2a7a]" />
                    </div>
                    <div className="hidden lg:block">
                      <span className="esmora-plasma-text font-mono text-2xl font-bold">
                        {step.step}
                      </span>
                      <h4 className="mt-3 font-display text-base font-bold text-white">
                        {step.title}
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-white/65 sm:text-sm">
                        {step.desc}
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <span className="esmora-plasma-text font-mono text-2xl font-bold">
                      {step.step}
                    </span>
                    <h4 className="mt-3 font-display text-base font-bold text-white">
                      {step.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-white/65 sm:text-sm">
                      {step.desc}
                    </p>
                  </>
                )}
              </div>
            ))}
          </div>

          {/* Desktop X-Ray Circuit Overlay (Keeps dramatic dark obsidian diagnostic beam in Day Mode!) */}
          <div
            ref={xrayOverlayRef}
            data-keep-dark
            style={{ opacity: 0, transition: 'opacity 0.2s ease' }}
            className="pointer-events-none absolute inset-0 z-20 hidden rounded-3xl border-2 border-[#ff2a7a] bg-[#13051e]/95 p-10 lg:block"
          >
            <div
              style={{
                backgroundSize: '24px 24px',
                backgroundImage:
                  'linear-gradient(to right, rgba(255,42,122,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(192,132,252,0.22) 1px, transparent 1px)',
              }}
              className="absolute inset-0 opacity-60"
            />
            <div className="relative z-10 mb-7 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ScanEye className="h-5 w-5 text-white" />
                <span className="font-mono text-sm font-bold tracking-widest text-[#ff75b5] uppercase">
                  INTERNAL KERNEL SCHEMATIC // X-RAY VIEW
                </span>
              </div>
              <span className="font-mono text-xs text-white">VERIFIED</span>
            </div>

            <div className="relative z-10 grid grid-cols-4 gap-6">
              {about.processSteps.map((step, i) => (
                <div
                  key={step.step}
                  className="rounded-2xl border border-[#ff2a7a]/70 bg-[#1c072b]/90 p-5"
                >
                  <div className="flex items-center justify-between font-mono text-xs text-[#ff75b5]">
                    <span>NODE_0{i + 1}</span>
                    <span>[OK]</span>
                  </div>
                  <div className="mt-2 font-mono text-[11px] leading-relaxed font-semibold text-white">
                    {XRAY_SCHEMATICS[i]}
                  </div>
                  <div className="mt-3 h-1 w-full rounded-full bg-[#ff2a7a]" />
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
