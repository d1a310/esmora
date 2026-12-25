import { useRef } from 'react';
import type { MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Globe, Layers, Smartphone } from 'lucide-react';
import { ScrambleText } from './ScrambleText';
import { soundEngine } from '../utils/soundEngine';
import type { CapabilityItem, Language, SiteContent } from '../data/esmoraData';

interface CapabilitiesSectionProps {
  section: SiteContent['capabilitiesSection'];
  lang?: Language;
  onNavigate?: (path: string) => void;
}

const CAPABILITY_ROUTES: Record<
  string,
  { path: string; trLabel: string; enLabel: string }[]
> = {
  'cap-web': [
    { path: '/kayseri-web-tasarim', trLabel: 'Kayseri Web Tasarım', enLabel: 'Kayseri Web Design' },
    { path: '/e-ticaret-yazilimi', trLabel: 'E-Ticaret Yazılımı', enLabel: 'E-Commerce Systems' },
  ],
  'cap-mobile': [
    { path: '/mobil-uygulama', trLabel: 'Mobil Uygulama Detayları', enLabel: 'Mobile App Details' },
  ],
  'cap-saas': [
    { path: '/saas-yazilim', trLabel: 'SaaS & Özel Yazılım', enLabel: 'SaaS & Custom Software' },
  ],
};

const ICON_MAP: Record<CapabilityItem['icon'], typeof Globe> = {
  globe: Globe,
  smartphone: Smartphone,
  layers: Layers,
};

function ExplodingHoloCard({
  item,
  deliverablesLabel,
  lang,
  onNavigate,
}: {
  item: CapabilityItem;
  deliverablesLabel: string;
  lang: Language;
  onNavigate?: (path: string) => void;
}) {
  const chassisRef = useRef<HTMLDivElement | null>(null);
  const glareRef = useRef<HTMLDivElement | null>(null);
  const zTagRef = useRef<HTMLSpanElement | null>(null);
  const topPlaneRef = useRef<HTMLDivElement | null>(null);
  const midPlaneRef = useRef<HTMLDivElement | null>(null);
  const botPlaneRef = useRef<HTMLDivElement | null>(null);
  const Icon = ICON_MAP[item.icon];

  // Zero-Re-Render Direct DOM 3D Z-Axis Separation + Iridescent Holo-Foil Glare (Desktop only!)
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!window.matchMedia('(hover: hover)').matches || !chassisRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    chassisRef.current.style.transform = `rotateX(${-(py - 0.5) * 16}deg) rotateY(${(px - 0.5) * 18}deg)`;
    if (glareRef.current) {
      glareRef.current.style.background = `radial-gradient(280px circle at ${px * 100}% ${py * 100}%, rgba(255,255,255,0.26), rgba(255,42,122,0.2) 35%, rgba(168,85,247,0.14) 62%, transparent 80%)`;
    }
  };

  const onEnter = () => {
    if (!window.matchMedia('(hover: hover)').matches) return;
    soundEngine.playHover();
    if (glareRef.current) glareRef.current.style.opacity = '0.42';
    if (zTagRef.current) {
      zTagRef.current.style.opacity = '0.9';
      zTagRef.current.style.transform = 'translateZ(26px)';
    }
    if (topPlaneRef.current) topPlaneRef.current.style.transform = 'translateZ(54px)';
    if (midPlaneRef.current) midPlaneRef.current.style.transform = 'translateZ(28px)';
    if (botPlaneRef.current) botPlaneRef.current.style.transform = 'translateZ(42px)';
  };

  const onLeave = () => {
    if (chassisRef.current) chassisRef.current.style.transform = 'rotateX(0deg) rotateY(0deg)';
    if (glareRef.current) glareRef.current.style.opacity = '0';
    if (zTagRef.current) {
      zTagRef.current.style.opacity = '0';
      zTagRef.current.style.transform = 'translateZ(0px)';
    }
    if (topPlaneRef.current) topPlaneRef.current.style.transform = 'translateZ(0px)';
    if (midPlaneRef.current) midPlaneRef.current.style.transform = 'translateZ(0px)';
    if (botPlaneRef.current) botPlaneRef.current.style.transform = 'translateZ(0px)';
  };

  return (
    <div
      onMouseMove={onMove}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className="h-full [perspective:1300px]"
    >
      <div
        ref={chassisRef}
        style={{ transition: 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)' }}
        className="preserve-3d esmora-holo group relative flex h-full flex-col justify-between rounded-3xl p-5 transition-transform active:scale-[0.99] sm:p-8"
      >
        {/* Rotating Conic Plasma Rim (Pure GPU CSS Transform — Luminous on Mobile & Hover-Boosted on Desktop) */}
        <div className="pointer-events-none absolute -inset-[1px] overflow-hidden rounded-3xl opacity-65 transition-opacity duration-500 lg:opacity-35 lg:group-hover:opacity-100">
          <div className="animate-conic absolute inset-[-120%] bg-[conic-gradient(from_0deg,transparent_0_255deg,#9333ea_300deg,#ff2a7a_345deg,#ffffff_357deg,transparent_360deg)]" />
          <div className="absolute inset-[1.5px] rounded-[22px] bg-[#0a0514]" />
        </div>

        {/* Zero-Re-Render Iridescent Holo-Foil Glare */}
        <div
          ref={glareRef}
          style={{ opacity: 0, transition: 'opacity 0.3s ease' }}
          className="pointer-events-none absolute inset-0 rounded-3xl mix-blend-screen"
        />

        {/* Floating Z-Axis Telemetry Tag */}
        <span
          ref={zTagRef}
          style={{ opacity: 0, transition: 'opacity 0.3s ease, transform 0.35s ease' }}
          className="pointer-events-none absolute top-4 right-4 z-30 font-mono text-[9px] text-[#ff2a7a]"
        >
          Z:+54mm
        </span>

        {/* Top Z-Plane */}
        <div
          ref={topPlaneRef}
          style={{ transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)' }}
          className="relative z-20"
        >
          <div className="flex items-center justify-between">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-gradient-to-br from-[#ff2a7a]/35 to-[#9333ea]/25 text-white shadow-[0_12px_28px_rgba(255,42,122,0.3)]">
              <Icon className="h-5 w-5" />
            </div>
            <span className="rounded-full border border-white/15 bg-black/60 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-[#ff75b5]">
              {item.code}
            </span>
          </div>

          <h3 className="mt-5 font-display text-xl font-bold text-white sm:text-2xl">
            {item.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-white/70">
            {item.description}
          </p>
        </div>

        {/* Middle Z-Plane */}
        <div
          ref={midPlaneRef}
          style={{ transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)' }}
          className="relative z-10 mt-6 rounded-2xl border border-white/10 bg-black/50 p-4"
        >
          <div className="mb-2.5 font-mono text-[10px] font-semibold tracking-[0.18em] text-[#ff75b5] uppercase">
            {deliverablesLabel}
          </div>
          <ul className="space-y-2">
            {item.deliverables.map((del) => (
              <li
                key={del}
                className="flex items-start gap-2 text-xs leading-relaxed text-white/85 sm:text-[13px]"
              >
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#ff2a7a]" />
                <span>{del}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom Z-Plane */}
        <div
          ref={botPlaneRef}
          style={{ transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)' }}
          className="relative z-20 mt-6 space-y-4"
        >
          <div className="flex flex-wrap gap-1.5">
            {item.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 font-mono text-[11px] text-white/90"
              >
                {tech}
              </span>
            ))}
          </div>

          {CAPABILITY_ROUTES[item.id] && (
            <div className="flex flex-wrap gap-2 border-t border-white/10 pt-4">
              {CAPABILITY_ROUTES[item.id].map((route) => (
                <a
                  key={route.path}
                  href={route.path}
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault();
                      soundEngine.playClick();
                      onNavigate(route.path);
                    }
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#ff2a7a]/35 bg-[#ff2a7a]/10 px-3 py-1.5 font-mono text-[11px] font-semibold text-pink-100 transition-colors hover:border-[#ff2a7a] hover:bg-[#ff2a7a]/20 hover:text-white"
                >
                  <span>{lang === 'tr' ? route.trLabel : route.enLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#ff75b5]" />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function CapabilitiesSection({
  section,
  lang = 'tr',
  onNavigate,
}: CapabilitiesSectionProps) {
  return (
    <section id="capabilities" className="relative z-10 overflow-x-clip py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="esmora-holo inline-block rounded-full px-4 py-1.5 font-mono text-xs font-semibold tracking-wider text-[#ff75b5]">
            <ScrambleText text={section.eyebrow} />
          </span>
          <h2 className="esmora-chrome-text mt-4 font-display text-3xl font-bold sm:text-4xl lg:text-5xl">
            {section.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base lg:text-lg">
            {section.subtitle}
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-8">
          {section.items.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <ExplodingHoloCard
                item={item}
                deliverablesLabel={section.deliverablesLabel}
                lang={lang}
                onNavigate={onNavigate}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
