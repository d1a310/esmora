import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Clock,
  Globe,
  Layers,
  Smartphone,
} from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { soundEngine } from '../utils/soundEngine';
import type { Language } from '../data/esmoraData';

interface ScopeEstimatorSectionProps {
  lang: Language;
}

interface ModuleOption {
  id: string;
  labelTr: string;
  labelEn: string;
  weeks: number;
  stackTag: string;
}

const DISCIPLINES = [
  {
    idx: 0,
    key: 'web',
    icon: Globe,
    titleTr: 'Web Sitesi & E-Ticaret',
    titleEn: 'Website & E-Commerce',
    baseMin: 2,
    baseMax: 3,
    baseStack: ['React / Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel Edge'],
  },
  {
    idx: 1,
    key: 'mobile',
    icon: Smartphone,
    titleTr: 'iOS & Android Mobil',
    titleEn: 'iOS & Android Mobile',
    baseMin: 5,
    baseMax: 7,
    baseStack: ['React Native / Flutter', 'TypeScript', 'iOS & Android', 'Push API'],
  },
  {
    idx: 2,
    key: 'saas',
    icon: Layers,
    titleTr: 'Ölçeklenebilir SaaS',
    titleEn: 'Scalable SaaS System',
    baseMin: 6,
    baseMax: 9,
    baseStack: ['Next.js', 'Node.js', 'PostgreSQL', 'Multi-Tenant Auth'],
  },
] as const;

const MODULES: ModuleOption[] = [
  {
    id: '3d-motion',
    labelTr: 'Özel 3D & İnteraktif Animasyon',
    labelEn: 'Custom 3D & Interactive Motion',
    weeks: 1,
    stackTag: 'Three.js / Motion',
  },
  {
    id: 'ecommerce',
    labelTr: 'E-Ticaret & Ürün Konfigüratörü',
    labelEn: 'E-Commerce & Customizer',
    weeks: 2,
    stackTag: 'Cart & Configurator',
  },
  {
    id: 'payments',
    labelTr: 'Online Ödeme (iyzico / Stripe)',
    labelEn: 'Online Payments (Stripe / iyzico)',
    weeks: 1,
    stackTag: 'Stripe / iyzico',
  },
  {
    id: 'admin',
    labelTr: 'Yönetim Paneli & Analitik',
    labelEn: 'Admin Dashboard & Analytics',
    weeks: 2,
    stackTag: 'Live Dashboard',
  },
  {
    id: 'i18n',
    labelTr: 'Çoklu Dil (TR/EN) & Teknik SEO',
    labelEn: 'Multi-Language & Technical SEO',
    weeks: 1,
    stackTag: 'i18n & SEO',
  },
  {
    id: 'realtime',
    labelTr: 'Canlı Bildirim & API Entegrasyonu',
    labelEn: 'Real-Time Alerts & API Sync',
    weeks: 1,
    stackTag: 'WebSockets / REST',
  },
];

export function ScopeEstimatorSection({ lang }: ScopeEstimatorSectionProps) {
  const [discIdx, setDiscIdx] = useState(0);
  const [selectedIds, setSelectedIds] = useState<string[]>(['3d-motion', 'i18n']);

  const toggleModule = (id: string) => {
    soundEngine.playClick();
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const discipline = DISCIPLINES[discIdx];
  const activeModules = MODULES.filter((m) => selectedIds.includes(m.id));
  const extraWeeks = activeModules.reduce((acc, m) => acc + m.weeks, 0);
  const minWeeks = discipline.baseMin + Math.floor(extraWeeks * 0.75);
  const maxWeeks = discipline.baseMax + extraWeeks;

  const tier =
    maxWeeks <= 5
      ? lang === 'tr'
        ? 'HIZLI LAUNCH'
        : 'FAST LAUNCH'
      : maxWeeks <= 9
        ? lang === 'tr'
          ? 'PRO MİMARİ'
          : 'PRO ARCHITECTURE'
        : lang === 'tr'
          ? 'ENTERPRISE SİSTEM'
          : 'ENTERPRISE SUITE';

  const recommendedStack = [
    ...discipline.baseStack,
    ...activeModules.map((m) => m.stackTag),
  ].slice(0, 7);

  const handleApplyToBrief = () => {
    soundEngine.playClick();
    const timelineIdx = maxWeeks <= 4 ? 0 : maxWeeks <= 9 ? 1 : 2;
    const modList = activeModules
      .map((m) => (lang === 'tr' ? m.labelTr : m.labelEn))
      .join(', ');

    const detailsText =
      lang === 'tr'
        ? `Kapsam Planlayıcı Özeti:\n• Proje Alanı: ${discipline.titleTr}\n• Seçili Modüller: ${modList || 'Temel Mimari'}\n• Tahmini Süre: ${minWeeks}–${maxWeeks} Hafta (${tier})\n\nMarkam ve hedeflerim hakkında ek notlar: `
        : `Scope Planner Summary:\n• Discipline: ${discipline.titleEn}\n• Selected Modules: ${modList || 'Core Architecture'}\n• Estimated Delivery: ${minWeeks}–${maxWeeks} Weeks (${tier})\n\nAdditional notes about my brand & goals: `;

    window.dispatchEvent(
      new CustomEvent('esmora-prefill-brief', {
        detail: {
          typeIdx: discipline.idx,
          timelineIdx,
          details: detailsText,
        },
      })
    );

    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="estimator"
      className="relative z-10 overflow-x-clip border-t border-[var(--hairline)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[var(--accent-ink)] uppercase">
              {lang === 'tr' ? '03 — Kapsam Planlayıcı' : '03 — Scope Planner'}
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-[var(--ink-primary)] sm:text-4xl lg:text-5xl">
              {lang === 'tr'
                ? 'Projenizin Kapsamını ve Süresini Planlayın'
                : 'Configure Your Project Scope & Timeline'}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base lg:col-span-5">
            {lang === 'tr'
              ? 'İhtiyacınız olan disiplini ve modülleri seçin; tahmini teslim süresi ve önerilen mimari tek tıkla iletişim formuna aktarılsın.'
              : 'Select your core discipline and feature modules to generate a delivery window and load it directly into your project brief.'}
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-12 lg:gap-8">
          {/* Left Interactive Configurator */}
          <div className="esmora-surface min-w-0 rounded-3xl p-5 sm:p-7 lg:col-span-7">
            <div>
              <div className="font-mono text-[10.5px] font-semibold tracking-[0.18em] text-[var(--accent-ink)] uppercase">
                {lang === 'tr' ? '01 / PROJE DİSİPLİNİ SEÇİN' : '01 / CHOOSE DISCIPLINE'}
              </div>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                {DISCIPLINES.map((d, idx) => {
                  const Icon = d.icon;
                  const active = discIdx === idx;
                  return (
                    <button
                      key={d.key}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        soundEngine.playClick();
                        setDiscIdx(idx);
                      }}
                      className={`flex min-h-[78px] cursor-pointer flex-col items-start justify-between rounded-2xl border p-3.5 text-left transition-all ${
                        active
                          ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                          : 'border-[var(--hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--hairline-strong)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      <Icon
                        className={`h-4.5 w-4.5 ${
                          active ? 'text-[var(--accent)]' : 'text-[var(--ink-muted)]'
                        }`}
                      />
                      <span className="mt-2 font-display text-xs font-bold sm:text-sm">
                        {lang === 'tr' ? d.titleTr : d.titleEn}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-7">
              <div className="font-mono text-[10.5px] font-semibold tracking-[0.18em] text-[var(--accent-ink)] uppercase">
                {lang === 'tr'
                  ? '02 / EK ÖZELLİK & MODÜLLER'
                  : '02 / SELECT FEATURE MODULES'}
              </div>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {MODULES.map((mod) => {
                  const checked = selectedIds.includes(mod.id);
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      aria-pressed={checked}
                      onClick={() => toggleModule(mod.id)}
                      className={`flex min-h-[48px] cursor-pointer items-center justify-between gap-2 rounded-2xl border px-4 py-3 text-left text-xs font-medium transition-all sm:text-[13px] ${
                        checked
                          ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                          : 'border-[var(--hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--hairline-strong)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      <span>{lang === 'tr' ? mod.labelTr : mod.labelEn}</span>
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          checked
                            ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                            : 'border-[var(--hairline-strong)] bg-transparent text-transparent'
                        }`}
                      >
                        <Check className="h-3 w-3" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Blueprint Output */}
          <div className="esmora-surface flex min-w-0 flex-col justify-between rounded-3xl p-5 sm:p-7 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-[var(--ink-muted)]">
                <span>BLUEPRINT</span>
                <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-bold text-[var(--accent-ink)]">
                  {tier}
                </span>
              </div>

              <div className="mt-5 rounded-2xl border border-[var(--hairline)] bg-[var(--bg-elevated)] p-5">
                <div className="flex items-center gap-2 font-mono text-[10px] text-[var(--ink-muted)] uppercase">
                  <Clock className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>
                    {lang === 'tr' ? 'TAHMİNİ TESLİM SÜRESİ' : 'ESTIMATED DELIVERY'}
                  </span>
                </div>
                <div className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
                  {minWeeks}–{maxWeeks}{' '}
                  <span className="font-serif-editorial font-normal text-[var(--accent)] italic">
                    {lang === 'tr' ? 'Hafta' : 'Weeks'}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-[var(--ink-secondary)]">
                  {lang === 'tr'
                    ? `${activeModules.length} özel modül dahil • %100 kaynak kod mülkiyeti`
                    : `Includes ${activeModules.length} custom modules • 100% source ownership`}
                </p>
              </div>

              <div className="mt-5">
                <div className="font-mono text-[10px] tracking-[0.16em] text-[var(--accent-ink)] uppercase">
                  {lang === 'tr'
                    ? 'ÖNERİLEN TEKNOLOJİ MİMARİSİ'
                    : 'RECOMMENDED ARCHITECTURE'}
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {recommendedStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[var(--hairline)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-[11px] text-[var(--ink-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-7 border-t border-[var(--hairline)] pt-5">
              <MagneticButton
                type="button"
                variant="accent"
                className="w-full px-5 py-3.5 text-center text-xs sm:text-sm"
                onClick={handleApplyToBrief}
              >
                <span>
                  {lang === 'tr'
                    ? 'Bu Kapsamla Formu Doldur'
                    : 'Pre-Fill Brief With This Scope'}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
