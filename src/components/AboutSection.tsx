import { useState } from 'react';
import { Code2 } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';
import type { Language, SiteContent } from '../data/esmoraData';

interface AboutSectionProps {
  about: SiteContent['about'];
  lang?: Language;
}

export function AboutSection({ about, lang = 'tr' }: AboutSectionProps) {
  const [showSpecs, setShowSpecs] = useState(false);

  return (
    <section
      id="about"
      className="relative z-10 overflow-x-clip border-t border-[var(--hairline)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Asymmetric Editorial Manifesto */}
          <div className="lg:col-span-5">
            <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[var(--accent-ink)] uppercase">
              {about.eyebrow}
            </span>

            <h2 className="mt-3 font-display text-3xl leading-[1.12] font-bold tracking-[-0.025em] text-[var(--ink-primary)] sm:text-4xl">
              {about.title}
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[var(--ink-primary)]">
              {about.subtitle}
            </p>

            <div className="mt-6 space-y-4 border-l-2 border-[var(--accent)] pl-5 text-sm leading-relaxed text-[var(--ink-secondary)]">
              <p>{about.storyP1}</p>
              <p>{about.storyP2}</p>
            </div>
          </div>

          {/* Right 4-Stage Architectural Engineering Protocol */}
          <div className="esmora-surface rounded-3xl p-6 sm:p-8 lg:col-span-7">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hairline)] pb-5">
              <div>
                <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[var(--ink-muted)] uppercase">
                  {lang === 'tr' ? 'MÜHENDİSLİK PROTOKOLÜ' : 'ENGINEERING PROTOCOL'}
                </span>
                <h3 className="mt-1 font-display text-xl font-bold text-[var(--ink-primary)] sm:text-2xl">
                  {about.processTitle}
                </h3>
              </div>

              <button
                type="button"
                aria-pressed={showSpecs}
                onClick={() => {
                  soundEngine.playClick();
                  setShowSpecs((prev) => !prev);
                }}
                className={`inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-[10.5px] font-semibold tracking-wider uppercase transition-colors ${
                  showSpecs
                    ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                    : 'border-[var(--hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--hairline-strong)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <Code2 className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>
                  {showSpecs
                    ? lang === 'tr'
                      ? 'Anlatım Görünümü'
                      : 'Narrative View'
                    : lang === 'tr'
                      ? 'Teknik Spesifikasyon'
                      : 'Technical Spec'}
                </span>
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {about.processSteps.map((step) => (
                <div
                  key={step.step}
                  className="flex flex-col justify-between rounded-2xl border border-[var(--hairline)] bg-[var(--bg-elevated)] p-5 transition-colors hover:border-[var(--hairline-strong)]"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="font-bold text-[var(--accent)]">{step.step}</span>
                      <span className="text-[10px] text-[var(--ink-muted)]">
                        {lang === 'tr' ? 'AŞAMA' : 'STAGE'}
                      </span>
                    </div>
                    <h4 className="mt-3 font-display text-base font-bold text-[var(--ink-primary)]">
                      {step.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                      {step.desc}
                    </p>
                  </div>

                  {showSpecs && (
                    <div className="mt-4 border-t border-[var(--hairline)] pt-3 font-mono text-[10.5px] font-medium text-[var(--accent-ink)]">
                      {step.spec}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
