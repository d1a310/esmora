import { useState } from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { soundEngine } from '../utils/soundEngine';
import type { BrandWorldKey } from '../data/seoPages';
import type { Language, SiteContent } from '../data/esmoraData';

interface HeroSectionProps {
  hero: SiteContent['hero'];
  lang?: Language;
}

const WORLD_CHIPS: {
  key: BrandWorldKey;
  label: string;
  swatch: string;
}[] = [
  { key: 'esmora', label: 'ESMORA', swatch: '#df1f78' },
  { key: 'twinsled', label: 'TwinsLED', swatch: '#ff3b8b' },
  { key: 'tugonx', label: 'TUGON-X', swatch: '#ff4500' },
  { key: 'chetrefyl', label: 'Chetrefyl', swatch: '#c88a52' },
  { key: 'business', label: 'SaaS', swatch: '#0ea5e9' },
];

export function HeroSection({ hero, lang = 'tr' }: HeroSectionProps) {
  const [activeWorld, setActiveWorld] = useState<BrandWorldKey>('esmora');

  const selectBrandWorld = (key: BrandWorldKey) => {
    setActiveWorld(key);
    soundEngine.playClick();
    window.dispatchEvent(new CustomEvent<BrandWorldKey>('esmora-brand-world', { detail: key }));
  };

  return (
    <section className="relative z-10 overflow-x-clip pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-44">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 7 Columns — Immediate Frame-1 Editorial Typography (Zero Splash / Zero LCP Delay) */}
          <div className="relative min-w-0 lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2.5 border-b border-[var(--hairline-strong)] pb-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-[var(--ink-secondary)] uppercase">
                {hero.eyebrow}
              </span>
            </div>

            <h1 className="font-display text-[clamp(2.35rem,5.4vw,4.75rem)] leading-[1.03] font-bold tracking-[-0.035em] text-[var(--ink-primary)]">
              <span className="block">{hero.titleStart}</span>
              <span className="block">
                <span className="font-serif-editorial font-normal text-[var(--accent)] italic">
                  {hero.titleItalic}
                </span>{' '}
                <span>{hero.titleEnd}</span>
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
              {hero.description}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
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
                href="#estimator"
                variant="glass"
                className="w-full sm:w-auto"
                onClick={() => soundEngine.playClick()}
              >
                <Compass className="h-4 w-4 text-[var(--accent)]" />
                <span>{hero.secondaryCta}</span>
              </MagneticButton>
            </div>
          </div>

          {/* Right 5 Columns — Framing the Live 3D PBR Sculpted E Monolith + Brand-World Palette Preview */}
          <div className="relative flex min-h-[300px] min-w-0 flex-col justify-end sm:min-h-[360px] lg:col-span-5 lg:min-h-[450px]">
            {/* Restrained Architectural Compass Reticle */}
            <div
              aria-hidden="true"
              className="pointer-events-none relative my-4 flex flex-1 items-center justify-center lg:absolute lg:inset-0 lg:my-0"
            >
              <div className="relative flex h-48 w-48 items-center justify-center sm:h-60 sm:w-60 lg:h-80 lg:w-80">
                <div className="absolute inset-0 rounded-full border border-[var(--hairline)]" />
                <div className="absolute inset-5 rounded-full border border-dashed border-[var(--hairline)]" />
              </div>
            </div>

            {/* Interactive Brand-World Chameleon Dock */}
            <div className="esmora-surface relative z-20 mx-auto mt-auto w-full max-w-md rounded-2xl p-3.5 sm:p-4">
              <div className="mb-2.5 flex items-center justify-between px-1 font-mono text-[10px] tracking-[0.16em] text-[var(--ink-muted)] uppercase">
                <span>
                  {lang === 'tr' ? '3D MONOLİT // MARKA DÜNYASI' : '3D MONOLITH // BRAND WORLD'}
                </span>
                <span className="text-[var(--accent-ink)]">PBR WEBGL</span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {WORLD_CHIPS.map((chip) => {
                  const active = activeWorld === chip.key;
                  return (
                    <button
                      key={chip.key}
                      type="button"
                      aria-pressed={active}
                      onClick={() => selectBrandWorld(chip.key)}
                      className={`inline-flex min-h-[34px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-2.5 py-1.5 font-mono text-[10.5px] font-medium transition-all ${
                        active
                          ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                          : 'border-[var(--hairline)] bg-transparent text-[var(--ink-secondary)] hover:border-[var(--hairline-strong)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      <span
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: chip.swatch }}
                      />
                      <span>{chip.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Architectural Hairline Pillar Strip (Zero Generic Metrics / Zero Marquee Clutter) */}
        <div className="mt-16 grid border-t border-[var(--hairline)] sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
          {hero.pillars.map((pillar, idx) => (
            <div
              key={pillar.label}
              className={`py-6 sm:px-5 lg:py-8 ${
                idx > 0 ? 'border-t border-[var(--hairline)] sm:border-t-0' : ''
              } ${idx % 2 === 1 ? 'sm:border-l sm:border-[var(--hairline)]' : ''} ${
                idx >= 2 ? 'sm:border-t sm:border-[var(--hairline)] lg:border-t-0' : ''
              } ${idx > 0 ? 'lg:border-l lg:border-[var(--hairline)]' : 'lg:pl-0'}`}
            >
              <div className="font-mono text-[10px] tracking-[0.18em] text-[var(--ink-muted)]">
                0{idx + 1}
              </div>
              <div className="mt-2 font-display text-xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-2xl">
                {pillar.value}
              </div>
              <div className="mt-1 text-sm font-semibold text-[var(--accent-ink)]">
                {pillar.label}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
