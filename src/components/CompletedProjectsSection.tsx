import { useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  ExternalLink,
  FlaskConical,
  X,
} from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { ProjectMockup } from './ProjectMockup';
import { soundEngine } from '../utils/soundEngine';
import type { BrandWorldKey } from '../data/seoPages';
import type { CompletedProject, Language, SiteContent } from '../data/esmoraData';

interface CompletedProjectsSectionProps {
  section: SiteContent['completedSection'];
  lang?: Language;
}

function dispatchBrandWorld(worldKey: BrandWorldKey) {
  window.dispatchEvent(
    new CustomEvent<BrandWorldKey>('esmora-brand-world', { detail: worldKey })
  );
}

// Accessible Stage Container — ZERO nested interactive buttons (WCAG 4.1.2 compliant!)
function ShowcaseFrame({
  project,
  lang,
}: {
  project: CompletedProject;
  lang: Language;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (
      !window.matchMedia('(hover: hover)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !cardRef.current
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    cardRef.current.style.transform = `rotateX(${-ny * 6}deg) rotateY(${nx * 7}deg)`;
  };

  const onLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'rotateX(0deg) rotateY(0deg)';
    }
  };

  return (
    <figure
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="[perspective:1300px]"
    >
      <div
        ref={cardRef}
        style={{
          transition: 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.35s ease',
          borderColor: `${project.worldAccent}55`,
          backgroundColor: project.worldSurfaceBg,
        }}
        className="esmora-surface relative rounded-3xl border p-3.5 sm:p-5"
      >
        <div
          style={{
            background: `linear-gradient(90deg, transparent, ${project.worldAccent}, transparent)`,
          }}
          className="pointer-events-none absolute inset-x-10 top-0 h-[1.5px] opacity-80"
        />

        <div className="relative z-10 overflow-hidden rounded-2xl shadow-[0_20px_45px_rgba(0,0,0,0.45)]">
          <ProjectMockup type={project.mockupType} lang={lang} />
        </div>

        <figcaption className="mt-3 flex items-center justify-between px-1 font-mono text-[10.5px] text-[var(--ink-secondary)]">
          <span className="inline-flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: project.worldAccent }}
            />
            <span>{project.metricBadge}</span>
          </span>
          <span className="text-[var(--ink-muted)]">
            {lang === 'tr' ? 'Etkileşimli Önizleme' : 'Interactive Preview'}
          </span>
        </figcaption>
      </div>
    </figure>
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

  const activeProject = section.projects[activeIdx] || section.projects[0];

  const handleSelectProject = (idx: number) => {
    soundEngine.playClick();
    setActiveIdx(idx);
    const chosen = section.projects[idx];
    if (chosen) {
      dispatchBrandWorld(chosen.worldKey);
    }
  };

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

  return (
    <section
      id="completed"
      className="relative z-10 overflow-x-clip border-t border-[var(--hairline)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Asymmetric Header */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[var(--accent-ink)] uppercase">
              {section.eyebrow}
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-[var(--ink-primary)] sm:text-4xl lg:text-5xl">
              {section.title}
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              {section.subtitle}
            </p>
          </div>
        </div>

        {/* Live Client Builds Switcher + Active Chameleon Indicator */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-y border-[var(--hairline)] py-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-2">
            {section.projects.map((proj, idx) => {
              const active = activeIdx === idx;
              const shortTitle = proj.title.split('—')[0].trim();
              return (
                <button
                  key={proj.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleSelectProject(idx)}
                  style={
                    active
                      ? {
                          borderColor: `${proj.worldAccent}88`,
                          backgroundColor: proj.worldSurfaceBg,
                        }
                      : undefined
                  }
                  className={`inline-flex min-h-[42px] cursor-pointer items-center gap-2.5 rounded-full border px-5 py-2 font-mono text-xs font-semibold transition-all ${
                    active
                      ? 'text-[var(--ink-primary)]'
                      : 'border-[var(--hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--hairline-strong)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: proj.worldAccent }}
                  />
                  <span className="opacity-65">{proj.index}</span>
                  <span>{shortTitle}</span>
                </button>
              );
            })}
          </div>

          <div className="inline-flex items-center gap-2 font-mono text-[11px] text-[var(--ink-muted)]">
            <span
              className="h-2 w-2 rounded-full transition-colors duration-300"
              style={{ backgroundColor: activeProject.worldAccent }}
            />
            <span>
              {section.chameleonHint}:{' '}
              <strong className="text-[var(--ink-primary)]">
                {activeProject.title.split('—')[0].trim()}
              </strong>
            </span>
          </div>
        </div>

        {/* Active Chameleon Stage */}
        <div className="mt-10 sm:mt-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
            >
              <div className="min-w-0 lg:col-span-7">
                <ShowcaseFrame project={activeProject} lang={lang} />
              </div>

              <div className="min-w-0 lg:col-span-5">
                <div className="flex items-center gap-3 font-mono text-xs">
                  <span
                    style={{ color: activeProject.worldAccent }}
                    className="text-lg font-bold"
                  >
                    {activeProject.index}
                  </span>
                  <span className="text-[var(--ink-muted)]">/</span>
                  <span className="text-[var(--ink-secondary)]">
                    {activeProject.categoryLabel}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl lg:text-4xl">
                  {activeProject.title}
                </h3>

                <div className="mt-4 rounded-2xl border border-[var(--hairline)] bg-[var(--bg-surface)] px-4 py-3 text-xs">
                  <span className="font-mono text-[10px] tracking-wider text-[var(--ink-muted)] uppercase">
                    {section.identityTagTitle}{' '}
                  </span>
                  <span className="font-semibold text-[var(--ink-primary)]">
                    {activeProject.designIdentityLabel}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                  {activeProject.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[var(--hairline)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-[11px] text-[var(--ink-secondary)]"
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
                    className="esmora-cta-ghost inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-full px-5 py-3 text-xs font-semibold sm:w-auto sm:text-sm"
                  >
                    <span>{section.inspectBtn}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* R&D Prototypes & Live Interactive Demos */}
        {section.demos.length > 0 && (
          <div
            id="demos"
            className="mt-20 border-t border-[var(--hairline)] pt-16 sm:mt-24 sm:pt-20"
          >
            <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.16em] text-[var(--accent-ink)] uppercase">
                  <FlaskConical className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>{section.demoEyebrow}</span>
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl lg:text-4xl">
                  {section.demoTitle}
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base lg:col-span-5">
                {section.demoSubtitle}
              </p>
            </div>

            <div className="mt-10 grid gap-8 lg:grid-cols-2">
              {section.demos.map((demo) => (
                <article
                  key={demo.id}
                  onMouseEnter={() => dispatchBrandWorld(demo.worldKey)}
                  onMouseLeave={() => dispatchBrandWorld(activeProject.worldKey)}
                  className="esmora-surface flex min-w-0 flex-col justify-between rounded-3xl p-4 transition-colors duration-300 hover:border-[var(--hairline-strong)] sm:p-6"
                >
                  <div>
                    <div className="relative overflow-hidden rounded-2xl shadow-[0_14px_34px_rgba(0,0,0,0.35)]">
                      <ProjectMockup type={demo.mockupType} lang={lang} />
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                      <div className="flex items-center gap-2">
                        <span
                          style={{ color: demo.worldAccent }}
                          className="font-bold"
                        >
                          {demo.index}
                        </span>
                        <span className="text-[var(--ink-muted)]">/</span>
                        <span className="text-[var(--ink-secondary)]">
                          {demo.categoryLabel}
                        </span>
                      </div>
                      <span className="rounded-full border border-[var(--hairline)] bg-[var(--bg-elevated)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--ink-secondary)]">
                        {demo.metricBadge}
                      </span>
                    </div>

                    <h4 className="mt-2.5 font-display text-xl font-bold text-[var(--ink-primary)] sm:text-2xl">
                      {demo.title}
                    </h4>

                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {demo.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {demo.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[var(--hairline)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[10.5px] text-[var(--ink-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col gap-2.5 border-t border-[var(--hairline)] pt-5 sm:flex-row sm:items-center">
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
                      className="esmora-cta-ghost inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold sm:w-auto"
                    >
                      <span>{section.inspectBtn}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Case Study Modal (Pure Semantic Tokens + Full Keyboard Focus Trap) */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[105] flex items-center justify-center bg-[var(--bg-backdrop)] p-4 backdrop-blur-md"
          >
            <motion.div
              ref={modalRef}
              role="dialog"
              aria-modal="true"
              aria-label={selectedProject.title}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="esmora-surface-solid relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label={section.modalLabels.close}
                className="absolute top-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--ink-primary)]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2 font-mono text-xs text-[var(--accent-ink)]">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: selectedProject.worldAccent }}
                />
                <span>{selectedProject.clientSector}</span>
              </div>

              <h3 className="mt-3 pr-10 font-display text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl">
                {selectedProject.title}
              </h3>

              <div className="mt-6 space-y-4">
                <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--bg-elevated)] p-5">
                  <div className="font-mono text-[11px] font-semibold tracking-wider text-[var(--accent-ink)] uppercase">
                    {section.modalLabels.challenge}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {selectedProject.challenge}
                  </p>
                </div>

                <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--bg-elevated)] p-5">
                  <div className="font-mono text-[11px] font-semibold tracking-wider text-[var(--accent-ink)] uppercase">
                    {section.modalLabels.solution}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {selectedProject.solution}
                  </p>
                </div>

                <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--bg-elevated)] p-5">
                  <div className="font-mono text-[11px] font-semibold tracking-wider text-[var(--success-ink)] uppercase">
                    {section.modalLabels.impact}
                  </div>
                  <ul className="mt-3 space-y-2">
                    {selectedProject.impact.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-[var(--ink-primary)]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-[var(--hairline)] pt-5">
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="esmora-cta-ghost inline-flex min-h-[42px] items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold"
                >
                  <span>
                    {section.modalLabels.visitLive} ({selectedProject.liveLabel})
                  </span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <a
                  href="#contact"
                  onClick={() => setSelectedProject(null)}
                  className="esmora-cta-accent inline-flex min-h-[42px] items-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold"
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
