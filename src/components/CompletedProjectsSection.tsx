import { useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  ExternalLink,
  FlaskConical,
  Palette,
  Radio,
  Sparkles,
  X,
} from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { ProjectMockup } from './ProjectMockup';
import { ScrambleText } from './ScrambleText';
import { soundEngine } from '../utils/soundEngine';
import type { CompletedProject, Language, SiteContent } from '../data/esmoraData';

interface CompletedProjectsSectionProps {
  section: SiteContent['completedSection'];
  lang?: Language;
}

function PortalShowcase({
  project,
  lang,
  onInspect,
}: {
  project: CompletedProject;
  lang: Language;
  onInspect: () => void;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const mockupRef = useRef<HTMLDivElement | null>(null);
  const badgeRef = useRef<HTMLDivElement | null>(null);

  // Zero-Re-Render Direct DOM 3D Tilt (Desktop fine-pointer only -> 100% smooth on phones/tablets!)
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!window.matchMedia('(hover: hover)').matches || !cardRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    cardRef.current.style.transform = `rotateX(${-ny * 10}deg) rotateY(${nx * 12}deg)`;
    if (mockupRef.current) mockupRef.current.style.transform = 'translateZ(38px)';
    if (badgeRef.current) badgeRef.current.style.transform = 'translateZ(64px)';
  };

  const onLeave = () => {
    if (cardRef.current) cardRef.current.style.transform = 'rotateX(0deg) rotateY(0deg)';
    if (mockupRef.current) mockupRef.current.style.transform = 'translateZ(0px)';
    if (badgeRef.current) badgeRef.current.style.transform = 'translateZ(0px)';
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`${project.title} — ${lang === 'tr' ? 'Vaka Analizini Aç' : 'Open Case Study'}`}
      onMouseMove={onMove}
      onMouseEnter={() => soundEngine.playHover()}
      onMouseLeave={onLeave}
      onClick={() => {
        soundEngine.playClick();
        onInspect();
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          soundEngine.playClick();
          onInspect();
        }
      }}
      className="cursor-pointer rounded-3xl focus-visible:ring-2 focus-visible:ring-[#ff2a7a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#040208] focus-visible:outline-none [perspective:1300px]"
    >
      <div
        ref={cardRef}
        style={{ transition: 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)' }}
        className="preserve-3d esmora-holo group relative rounded-3xl p-3.5 sm:p-5"
      >
        {/* Rotating Conic Plasma Rim */}
        <div className="pointer-events-none absolute -inset-[1px] overflow-hidden rounded-3xl opacity-65 transition-opacity duration-500 lg:opacity-45 lg:group-hover:opacity-100">
          <div className="animate-conic absolute inset-[-120%] bg-[conic-gradient(from_0deg,transparent_0_265deg,#ff2a7a_320deg,#ffffff_355deg,transparent_360deg)]" />
          <div className="absolute inset-[1.5px] rounded-[22px] bg-[#080410]" />
        </div>

        <div
          ref={mockupRef}
          data-keep-dark
          style={{ transition: 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)' }}
          className="relative z-10 overflow-hidden rounded-2xl shadow-[0_20px_45px_rgba(0,0,0,0.75)]"
        >
          <ProjectMockup type={project.mockupType} lang={lang} />
        </div>

        <div
          ref={badgeRef}
          data-brand-solid
          style={{ transition: 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)' }}
          className="pointer-events-none absolute -top-3 right-5 z-20 rounded-full border border-white/25 bg-gradient-to-r from-[#ff2a7a] to-[#9333ea] px-3.5 py-1 font-mono text-[10px] font-bold tracking-wider text-white shadow-[0_8px_22px_rgba(255,42,122,0.5)]"
        >
          {project.metricBadge}
        </div>
      </div>
    </div>
  );
}

export function CompletedProjectsSection({
  section,
  lang = 'tr',
}: CompletedProjectsSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedProject, setSelectedProject] =
    useState<CompletedProject | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const prevFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      const firstFocusable = modalRef.current?.querySelector<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      firstFocusable?.focus();
    }, 30);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        return;
      }
      if (e.key === 'Tab' && modalRef.current) {
        const focusables = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      prevFocused?.focus?.();
    };
  }, [selectedProject]);

  const activeProject = section.projects[activeIdx] || section.projects[0];

  return (
    <section id="completed" className="relative z-10 overflow-x-clip py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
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

          <div className="esmora-holo mt-5 inline-flex max-w-full items-center gap-2.5 rounded-2xl px-4 py-2 text-left text-xs text-white/85 sm:rounded-full">
            <Palette className="h-4 w-4 shrink-0 text-[#ff2a7a]" />
            <span>{section.versatilityBanner}</span>
          </div>
        </motion.div>

        {/* LIVE PRODUCTION PROJECTS LABEL + 2-PROJECT SWITCHER */}
        <div className="mt-10 flex flex-col items-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-3.5 py-1 font-mono text-[10px] font-semibold tracking-[0.18em] text-emerald-300 uppercase">
            <Radio className="h-3.5 w-3.5 animate-pulse text-emerald-400" />
            <span>{section.liveGroupLabel}</span>
          </div>

          <div className="mx-auto grid w-full max-w-md grid-cols-2 gap-2 sm:flex sm:w-auto sm:max-w-none sm:flex-wrap sm:items-center sm:justify-center sm:gap-3">
            {section.projects.map((proj, idx) => {
              const active = activeIdx === idx;
              const shortTitle = proj.title.split('—')[0].trim();
              return (
                <button
                  key={proj.id}
                  type="button"
                  data-brand-solid={active ? '' : undefined}
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveIdx(idx);
                  }}
                  className={`relative flex min-h-[46px] w-full min-w-0 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full px-4 py-2.5 font-mono text-xs font-semibold transition-all sm:w-auto sm:px-7 ${
                    active
                      ? 'text-white shadow-[0_0_26px_rgba(255,42,122,0.45)]'
                      : 'border border-white/12 bg-black/50 text-white/65 hover:border-white/30 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeProjectDock"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#ff2a7a] to-[#9333ea]"
                    />
                  )}
                  <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
                  <span className="opacity-75">{proj.index}</span>
                  <span className="truncate">{shortTitle}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active 3D Interactive Stage (Zero Scroll-Jacking, Instant 60fps!) */}
        <div className="mt-10 sm:mt-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.98 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
            >
              <div className="min-w-0 lg:col-span-7">
                <PortalShowcase
                  project={activeProject}
                  lang={lang}
                  onInspect={() => setSelectedProject(activeProject)}
                />
              </div>

              <div className="min-w-0 lg:col-span-5">
                <div className="flex items-center gap-3 font-mono text-xs">
                  <span className="esmora-plasma-text text-xl font-bold">
                    {activeProject.index}
                  </span>
                  <span className="text-white/40">//</span>
                  <span className="text-[#ff75b5]">
                    {activeProject.categoryLabel}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
                  {activeProject.title}
                </h3>

                <div className="mt-4 rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-xs text-white/85">
                  <span className="font-mono text-[10px] tracking-wider text-[#ff75b5] uppercase">
                    {section.identityTagTitle}{' '}
                  </span>
                  <span className="font-medium text-white">
                    {activeProject.designIdentityLabel}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base">
                  {activeProject.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/12 bg-white/[0.05] px-3 py-1 font-mono text-[11px] text-white/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <MagneticButton
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    className="w-full px-6 py-3 text-xs sm:w-auto sm:text-sm"
                    onClick={() => soundEngine.playClick()}
                  >
                    <span>{activeProject.visitBtnLabel}</span>
                    <ExternalLink className="h-4 w-4" />
                  </MagneticButton>

                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setSelectedProject(activeProject);
                    }}
                    className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-xs font-semibold text-white/85 transition-colors hover:border-[#ff2a7a]/60 hover:text-white sm:w-auto sm:text-sm"
                  >
                    <span>{section.inspectBtn}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* DEDICATED SEPARATE SHOWCASE: LIVE DEMOS & CONCEPTS */}
        {section.demos.length > 0 && (
          <div id="demos" className="mt-20 border-t border-white/10 pt-16 sm:mt-28 sm:pt-20">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="mx-auto max-w-3xl text-center"
            >
              <span className="esmora-holo inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-xs font-semibold tracking-wider text-[#c084fc]">
                <FlaskConical className="h-3.5 w-3.5 text-[#ff2a7a]" />
                <ScrambleText text={section.demoEyebrow} />
              </span>
              <h3 className="esmora-chrome-text mt-4 font-display text-2xl font-bold sm:text-3xl lg:text-4xl">
                {section.demoTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base">
                {section.demoSubtitle}
              </p>
            </motion.div>

            <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-2">
              {section.demos.map((demo, idx) => (
                <motion.article
                  key={demo.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="esmora-holo flex min-w-0 flex-col justify-between rounded-3xl p-4 sm:p-6"
                >
                  <div>
                    <div data-keep-dark className="relative overflow-hidden rounded-2xl shadow-[0_16px_38px_rgba(0,0,0,0.65)]">
                      <ProjectMockup type={demo.mockupType} lang={lang} />
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                      <div className="flex items-center gap-2">
                        <span className="esmora-plasma-text font-bold">{demo.index}</span>
                        <span className="text-white/35">//</span>
                        <span className="text-[#c084fc]">{demo.categoryLabel}</span>
                      </div>
                      <span className="rounded-full border border-[#c084fc]/35 bg-[#c084fc]/12 px-2.5 py-0.5 text-[10px] font-semibold text-purple-200">
                        {demo.metricBadge}
                      </span>
                    </div>

                    <h4 className="mt-2.5 font-display text-xl font-bold text-white sm:text-2xl">
                      {demo.title}
                    </h4>

                    <p className="mt-2.5 text-xs leading-relaxed text-white/70 sm:text-sm">
                      {demo.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {demo.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/12 bg-white/[0.05] px-2.5 py-1 font-mono text-[10.5px] text-white/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col gap-2.5 border-t border-white/10 pt-5 sm:flex-row sm:items-center">
                    <MagneticButton
                      href={demo.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="primary"
                      className="w-full px-5 py-2.5 text-xs sm:w-auto"
                      onClick={() => soundEngine.playClick()}
                    >
                      <span>{demo.visitBtnLabel}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </MagneticButton>

                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setSelectedProject(demo);
                      }}
                      className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-white/85 transition-colors hover:border-[#ff2a7a]/60 hover:text-white sm:w-auto"
                    >
                      <span>{section.inspectBtn}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-md"
          >
            <motion.div
              ref={modalRef}
              role="dialog"
              aria-modal="true"
              aria-label={selectedProject.title}
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="esmora-holo relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label={section.modalLabels.close}
                className="absolute top-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white/75 transition-colors hover:border-[#ff2a7a] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2 font-mono text-xs text-[#ff75b5]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{selectedProject.clientSector}</span>
              </div>

              <h3 className="mt-3 pr-10 font-display text-2xl font-bold text-white sm:text-3xl">
                {selectedProject.title}
              </h3>

              <div className="mt-6 space-y-4">
                <div className="rounded-2xl border border-white/10 bg-black/45 p-5">
                  <div className="font-mono text-[11px] font-semibold tracking-wider text-[#ff75b5] uppercase">
                    {section.modalLabels.challenge}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">
                    {selectedProject.challenge}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/45 p-5">
                  <div className="font-mono text-[11px] font-semibold tracking-wider text-[#ff75b5] uppercase">
                    {section.modalLabels.solution}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">
                    {selectedProject.solution}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/45 p-5">
                  <div className="font-mono text-[11px] font-semibold tracking-wider text-emerald-300 uppercase">
                    {section.modalLabels.impact}
                  </div>
                  <ul className="mt-3 space-y-2">
                    {selectedProject.impact.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-white/85"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#ff2a7a]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-5 py-2.5 text-xs font-semibold text-white hover:border-[#ff2a7a]"
                >
                  <span>
                    {section.modalLabels.visitLive} ({selectedProject.liveLabel})
                  </span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <a
                  href="#contact"
                  data-brand-solid
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#ff2a7a] to-[#9333ea] px-6 py-2.5 text-xs font-bold text-white"
                >
                  <span>{section.modalLabels.startSimilar}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
