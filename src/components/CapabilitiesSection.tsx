import { ArrowUpRight, Check, Globe, Layers, Smartphone } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';
import type { CapabilityItem, Language, SiteContent } from '../data/esmoraData';

interface CapabilitiesSectionProps {
  section: SiteContent['capabilitiesSection'];
  lang?: Language;
  onNavigate?: (path: string) => void;
}

const CAPABILITY_ROUTES: Record<
  CapabilityItem['id'],
  { path: string; trLabel: string; enLabel: string }[]
> = {
  'cap-web': [
    {
      path: '/kayseri-web-tasarim',
      trLabel: 'Kayseri Web Tasarım',
      enLabel: 'Kayseri Web Design',
    },
    {
      path: '/e-ticaret-yazilimi',
      trLabel: 'E-Ticaret Yazılımı',
      enLabel: 'E-Commerce Systems',
    },
  ],
  'cap-mobile': [
    {
      path: '/mobil-uygulama',
      trLabel: 'Mobil Uygulama Detayları',
      enLabel: 'Mobile App Details',
    },
  ],
  'cap-saas': [
    {
      path: '/saas-yazilim',
      trLabel: 'SaaS & Özel Yazılım',
      enLabel: 'SaaS & Custom Software',
    },
  ],
};

const ICON_MAP: Record<CapabilityItem['icon'], typeof Globe> = {
  globe: Globe,
  smartphone: Smartphone,
  layers: Layers,
};

export function CapabilitiesSection({
  section,
  lang = 'tr',
  onNavigate,
}: CapabilitiesSectionProps) {
  return (
    <section
      id="capabilities"
      className="relative z-10 overflow-x-clip border-t border-[var(--hairline)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[var(--accent-ink)] uppercase">
              {section.eyebrow}
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-[var(--ink-primary)] sm:text-4xl lg:text-5xl">
              {section.title}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base lg:col-span-5">
            {section.subtitle}
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-7">
          {section.items.map((item) => {
            const Icon = ICON_MAP[item.icon];
            const routes = CAPABILITY_ROUTES[item.id];
            return (
              <article
                key={item.id}
                onMouseEnter={() => soundEngine.playHover()}
                className="esmora-surface flex h-full flex-col justify-between rounded-3xl p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-border)] sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs font-semibold tracking-wider text-[var(--ink-muted)]">
                      {item.code}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-bold text-[var(--ink-primary)] sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {item.description}
                  </p>

                  <div className="mt-6 rounded-2xl border border-[var(--hairline)] bg-[var(--bg-elevated)] p-4">
                    <div className="mb-2.5 font-mono text-[10px] font-semibold tracking-[0.16em] text-[var(--accent-ink)] uppercase">
                      {section.deliverablesLabel}
                    </div>
                    <ul className="space-y-2">
                      {item.deliverables.map((del) => (
                        <li
                          key={del}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[var(--ink-primary)] sm:text-[13px]"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[var(--hairline)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[10.5px] text-[var(--ink-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {routes && (
                    <div className="flex flex-wrap gap-2 border-t border-[var(--hairline)] pt-4">
                      {routes.map((route) => (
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
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1.5 font-mono text-[11px] font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--accent)] hover:text-white"
                        >
                          <span>{lang === 'tr' ? route.trLabel : route.enLabel}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
