import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowRight, Check, Globe, Layers, Rocket, Smartphone } from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { ScrambleText } from './ScrambleText';
import type { SiteContent, UpcomingProject } from '../data/esmoraData';

interface UpcomingRoadmapSectionProps {
  section: SiteContent['upcomingSection'];
}

const DOMAIN_ICONS: Record<UpcomingProject['domain'], typeof Globe> = {
  web: Globe,
  mobile: Smartphone,
  saas: Layers,
};

export function UpcomingRoadmapSection({
  section,
}: UpcomingRoadmapSectionProps) {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });

  // Smooth Liquid Plasma Beam Pouring Down Central Conduit With Scroll!
  const beamScaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <section id="upcoming" className="relative z-10 overflow-x-clip py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="esmora-holo inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-xs font-semibold tracking-wider text-[#ff75b5]">
            <Rocket className="h-3.5 w-3.5 text-[#ff2a7a]" />
            <ScrambleText text={section.eyebrow} />
          </span>
          <h2 className="esmora-chrome-text mt-5 font-display text-3xl font-bold sm:text-4xl lg:text-5xl">
            {section.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/70 sm:text-lg">
            {section.subtitle}
          </p>
        </motion.div>

        {/* SCROLL-DRIVEN PLASMA CONDUIT TIMELINE */}
        <div ref={timelineRef} className="relative mt-14 sm:mt-20">
          {/* Central Conduit Track */}
          <div className="pointer-events-none absolute top-0 bottom-0 left-4 w-[2px] bg-white/10 sm:left-6 lg:left-1/2 lg:-translate-x-1/2">
            <motion.div
              style={{ scaleY: beamScaleY }}
              className="h-full w-full origin-top bg-gradient-to-b from-[#ff2a7a] via-[#c084fc] to-[#ff2a7a] shadow-[0_0_24px_#ff2a7a]"
            />
          </div>

          <div className="space-y-10 sm:space-y-14">
            {section.items.map((item, idx) => {
              const Icon = DOMAIN_ICONS[item.domain];
              const isRight = idx % 2 === 1;
              return (
                <div
                  key={item.id}
                  className="relative grid items-center pl-11 sm:pl-16 lg:grid-cols-12 lg:pl-0"
                >
                  {/* Glowing Ignition Reactor Node on Conduit */}
                  <motion.div
                    initial={{ scale: 0.7, opacity: 0.5 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.4 }}
                    className="absolute left-4 z-20 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border border-[#ff2a7a] bg-[#090412] text-[#ff2a7a] shadow-[0_0_22px_rgba(255,42,122,0.7)] sm:left-6 sm:h-11 sm:w-11 lg:left-1/2"
                  >
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </motion.div>

                  {/* Alternating Holographic Wing Card (Clean vertical entrance — zero mobile horizontal jank) */}
                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className={`esmora-holo min-w-0 rounded-3xl p-5 sm:p-8 lg:col-span-5 ${
                      isRight ? 'lg:col-start-8' : 'lg:col-start-1'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[#ff75b5]">
                        {item.code} • {item.quarter}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ff2a7a]/40 bg-[#ff2a7a]/10 px-3 py-0.5 font-mono text-[10px] font-semibold text-pink-200">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#ff2a7a]" />
                        {item.status}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold text-white sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/70">
                      {item.description}
                    </p>

                    {/* Plasma Progress Meter */}
                    <div className="mt-5 rounded-2xl border border-white/10 bg-black/45 p-4">
                      <div className="mb-2 flex items-center justify-between font-mono text-xs">
                        <span className="text-white/70">
                          {section.progressLabel}
                        </span>
                        <span className="font-bold text-[#ff75b5]">
                          %{item.progress}
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${item.progress}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.15, ease: 'easeOut' }}
                          className="h-full rounded-full bg-gradient-to-r from-[#ff2a7a] via-[#c084fc] to-pink-200 shadow-[0_0_16px_#ff2a7a]"
                        />
                      </div>
                    </div>

                    <ul className="mt-5 space-y-2">
                      {item.highlights.map((hl) => (
                        <li
                          key={hl}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-white/85 sm:text-sm"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#ff2a7a]" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/12 bg-white/[0.05] px-3 py-1 font-mono text-[11px] text-white/85"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Holographic Callout Banner */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="esmora-holo relative mt-20 overflow-hidden rounded-3xl p-8 sm:p-12"
        >
          <div className="pointer-events-none absolute -top-28 -right-28 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(255,42,122,0.2)_0%,transparent_68%)]" />
          <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                {section.labBannerTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70 sm:text-base">
                {section.labBannerDesc}
              </p>
            </div>
            <MagneticButton href="#contact" variant="primary">
              <span>{section.labBannerCta}</span>
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
