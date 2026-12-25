import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Clock,
  Cpu,
  Globe,
  Layers,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { ScrambleText } from './ScrambleText';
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
    labelTr: 'Online Ödeme (Iyzico / Stripe)',
    labelEn: 'Online Payments (Stripe / Iyzico)',
    weeks: 1,
    stackTag: 'Stripe / Iyzico',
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
        ? `Kapsam Hesaplayıcı Özeti:\n• Proje Alanı: ${discipline.titleTr}\n• Seçili Modüller: ${modList || 'Temel Mimari'}\n• Tahmini Süre: ${minWeeks}–${maxWeeks} Hafta (${tier})\n\nMarkam ve hedeflerim hakkında ek notlar: `
        : `Scope Estimator Summary:\n• Discipline: ${discipline.titleEn}\n• Selected Modules: ${modList || 'Core Architecture'}\n• Estimated Delivery: ${minWeeks}–${maxWeeks} Weeks (${tier})\n\nAdditional notes about my brand & goals: `;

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
    <section id="estimator" className="relative z-10 overflow-x-clip py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="esmora-holo inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-xs font-semibold tracking-wider text-[#ff75b5]">
            <Cpu className="h-3.5 w-3.5 text-[#ff2a7a]" />
            <ScrambleText
              text={
                lang === 'tr'
                  ? 'İNTERAKTİF MİMARİ HESAPLAYICI'
                  : 'INTERACTIVE SCOPE ARCHITECT'
              }
            />
          </span>
          <h2 className="esmora-chrome-text mt-4 font-display text-3xl font-bold sm:text-4xl lg:text-5xl">
            {lang === 'tr'
              ? 'Projenizin Kapsamını ve Süresini Anında Planlayın'
              : 'Configure Your Project Scope & Delivery Blueprint'}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base">
            {lang === 'tr'
              ? 'İhtiyacınız olan disiplini ve modülleri seçin; Esmora sizin için tahmini teslim süresini ve ideal teknoloji yığınını anında çıkarsın.'
              : 'Select your core discipline and desired modules—Esmora instantly generates an estimated delivery window and recommended architecture.'}
          </p>
        </motion.div>

        <div className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-12 lg:gap-8">
          {/* Left Interactive Configurator */}
          <div className="esmora-holo min-w-0 rounded-3xl p-5 sm:p-7 lg:col-span-7">
            {/* Step 1: Core Discipline */}
            <div>
              <div className="font-mono text-[10.5px] font-semibold tracking-[0.2em] text-[#ff75b5] uppercase">
                {lang === 'tr' ? '01 // PROJE DİSİPLİNİ SEÇİN' : '01 // CHOOSE DISCIPLINE'}
              </div>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                {DISCIPLINES.map((d, idx) => {
                  const Icon = d.icon;
                  const active = discIdx === idx;
                  return (
                    <button
                      key={d.key}
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setDiscIdx(idx);
                      }}
                      className={`flex min-h-[78px] cursor-pointer flex-col items-start justify-between rounded-2xl border p-3.5 text-left transition-all ${
                        active
                          ? 'border-[#ff2a7a] bg-gradient-to-br from-[#ff2a7a]/25 to-[#9333ea]/20 text-white shadow-[0_0_24px_rgba(255,42,122,0.28)]'
                          : 'border-white/10 bg-black/45 text-white/70 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      <Icon
                        className={`h-4.5 w-4.5 ${
                          active ? 'text-[#ff2a7a]' : 'text-white/50'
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

            {/* Step 2: Modules */}
            <div className="mt-7">
              <div className="font-mono text-[10.5px] font-semibold tracking-[0.2em] text-[#ff75b5] uppercase">
                {lang === 'tr'
                  ? '02 // EK ÖZELLİK & MODÜLLER'
                  : '02 // SELECT FEATURE MODULES'}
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
                          ? 'border-[#ff2a7a]/70 bg-[#ff2a7a]/15 text-white'
                          : 'border-white/10 bg-black/45 text-white/70 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      <span>{lang === 'tr' ? mod.labelTr : mod.labelEn}</span>
                      <span
                        data-brand-solid={checked ? '' : undefined}
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          checked
                            ? 'border-[#ff2a7a] bg-[#ff2a7a] text-white'
                            : 'border-white/20 bg-transparent text-transparent'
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

          {/* Right Live Blueprint Output */}
          <div className="esmora-holo relative flex min-w-0 flex-col justify-between overflow-hidden rounded-3xl p-5 sm:p-7 lg:col-span-5">
            <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(255,42,122,0.18)_0%,transparent_68%)]" />

            <div className="relative z-10">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-white/55">
                <span>LIVE BLUEPRINT</span>
                <span className="rounded-full border border-[#ff2a7a]/45 bg-[#ff2a7a]/15 px-2.5 py-0.5 font-bold text-pink-200">
                  {tier}
                </span>
              </div>

              <div className="mt-5 rounded-2xl border border-white/10 bg-black/55 p-5">
                <div className="flex items-center gap-2 font-mono text-[10px] text-white/55 uppercase">
                  <Clock className="h-3.5 w-3.5 text-[#ff2a7a]" />
                  <span>
                    {lang === 'tr' ? 'TAHMİNİ TESLİM SÜRESİ' : 'ESTIMATED DELIVERY'}
                  </span>
                </div>
                <div className="esmora-plasma-text mt-2 font-display text-3xl font-bold sm:text-4xl">
                  {minWeeks}–{maxWeeks} {lang === 'tr' ? 'Hafta' : 'Weeks'}
                </div>
                <p className="mt-1.5 text-xs text-white/60">
                  {lang === 'tr'
                    ? `${activeModules.length} özel modül dahil • %100 kaynak kod mülkiyeti`
                    : `Includes ${activeModules.length} custom modules • 100% source ownership`}
                </p>
              </div>

              <div className="mt-5">
                <div className="font-mono text-[10px] tracking-[0.18em] text-[#ff75b5] uppercase">
                  {lang === 'tr'
                    ? 'ÖNERİLEN TEKNOLOJİ MİMARİSİ'
                    : 'RECOMMENDED TECH STACK'}
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {recommendedStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 font-mono text-[11px] text-white/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-7 border-t border-white/10 pt-5">
              <MagneticButton
                type="button"
                variant="primary"
                className="w-full px-4 py-3.5 text-center text-xs sm:px-6 sm:text-sm"
                onClick={handleApplyToBrief}
              >
                <Sparkles className="h-4 w-4 shrink-0" />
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
