import { useState } from 'react';
import type { CompletedProject } from '../data/esmoraData';

interface ProjectMockupProps {
  type: CompletedProject['mockupType'];
}

const NEON_THEMES = [
  { name: 'Warm Rose', hex: '#ff3b8b', glow: 'rgba(255, 59, 139, 0.28)' },
  { name: 'Ice Blue', hex: '#38bdf8', glow: 'rgba(56, 189, 248, 0.26)' },
  { name: 'Amber', hex: '#fbbf24', glow: 'rgba(251, 191, 36, 0.26)' },
  { name: 'Mint', hex: '#34d399', glow: 'rgba(52, 211, 153, 0.26)' },
];

const COFFEE_BREWS = [
  { label: 'ESPRESSO', meta: '93°C • SINGLE ORIGIN', note: 'Bitter Çikolata & Karamel' },
  { label: 'FLAT WHITE', meta: '65°C • VELVET MILK', note: 'Kavrulmuş Fındık & Krema' },
  { label: 'COLD BREW', meta: '18 SAAT DEMLEME', note: 'Kakao Nibi & Narenciye' },
];

const SAAS_TABS = [
  {
    key: 'Randevular',
    statA: '24 Bugün',
    statB: '%98 Doluluk',
    rows: [
      { title: '10:30 • Ahmet K. — VIP Bakım', status: 'ONAYLANDI' },
      { title: '11:15 • Zeynep T. — Danışmanlık', status: 'TAKİPTE' },
    ],
  },
  {
    key: 'Müşteriler',
    statA: '1,280 Kayıt',
    statB: '+18% Bu Ay',
    rows: [
      { title: 'Aktif Müşteri CRM & Geçmişi', status: 'SENKRON' },
      { title: 'Otomatik Randevu Hatırlatma', status: 'AKTİF' },
    ],
  },
  {
    key: 'Bildirimler',
    statA: 'Canlı Akış',
    statB: '0ms Gecikme',
    rows: [
      { title: 'Yeni Online Randevu Talebi Geldi', status: 'YENİ' },
      { title: 'Çalışan Takvimi Güncellendi', status: 'GÜNCEL' },
    ],
  },
];

export function ProjectMockup({ type }: ProjectMockupProps) {
  const [neonIdx, setNeonIdx] = useState(0);
  const [brewIdx, setBrewIdx] = useState(0);
  const [saasIdx, setSaasIdx] = useState(0);

  const activeNeon = NEON_THEMES[neonIdx];
  const activeBrew = COFFEE_BREWS[brewIdx];
  const activeSaas = SAAS_TABS[saasIdx];

  // WORLD 01: TWINSLED (Dark Luminous Neon Retail Customizer)
  if (type === 'twinsled') {
    return (
      <div className="flex min-h-[290px] w-full flex-col justify-between border border-white/10 bg-[#09090d] p-4 sm:min-h-[320px] sm:p-6">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            <span className="ml-2 truncate rounded bg-white/[0.05] px-2 py-0.5 font-mono text-[10px] text-zinc-300">
              www.twinsled.com.tr
            </span>
          </div>
          <span className="hidden font-mono text-[10px] text-zinc-500 sm:inline">
            RETAIL / NEON UI
          </span>
        </div>

        <div
          style={{
            background: `radial-gradient(circle at center, ${activeNeon.glow} 0%, rgba(9,9,13,0.98) 72%)`,
          }}
          className="my-4 flex flex-1 flex-col items-center justify-center rounded-lg border border-white/[0.08] px-4 py-7 transition-all duration-300"
        >
          <span className="font-mono text-[9px] tracking-[0.24em] text-zinc-400 uppercase">
            ÖZEL NEON KONFİGÜRATÖR // {activeNeon.name}
          </span>
          <div
            style={{
              textShadow: `0 0 14px ${activeNeon.hex}, 0 0 30px ${activeNeon.hex}`,
            }}
            className="mt-2 font-display text-3xl font-bold tracking-[0.2em] text-white transition-all duration-300 sm:text-4xl"
          >
            TWINS<span style={{ color: activeNeon.hex }}>LED</span>
          </div>
          <div
            style={{
              backgroundColor: activeNeon.hex,
              boxShadow: `0 0 16px ${activeNeon.hex}`,
            }}
            className="mt-3 h-[3px] w-28 rounded-full transition-all duration-300"
          />
        </div>

        <div
          onClick={(e) => e.stopPropagation()}
          className="flex flex-wrap items-center justify-between gap-2 pt-1"
        >
          <div className="flex items-center gap-2">
            {NEON_THEMES.map((t, idx) => (
              <button
                key={t.name}
                type="button"
                aria-label={t.name}
                onClick={() => setNeonIdx(idx)}
                style={{ backgroundColor: t.hex }}
                className={`h-4 w-4 cursor-pointer rounded-full transition-transform ${
                  neonIdx === idx
                    ? 'scale-125 ring-2 ring-white'
                    : 'opacity-65 hover:opacity-100'
                }`}
              />
            ))}
            <span className="ml-1 font-mono text-[10px] text-zinc-400">
              Renk Seç
            </span>
          </div>
          <span className="font-mono text-[10px] tracking-wider text-zinc-400 uppercase">
            E-TİCARET CANLI
          </span>
        </div>
      </div>
    );
  }

  // WORLD 02: CHETREFYL COFFEE (Warm Cream & Artisan Espresso Gastronomy)
  if (type === 'chetrefyl-coffee') {
    return (
      <div className="flex min-h-[290px] w-full flex-col justify-between border border-[#d8cbb8]/30 bg-[#f4efe6] p-4 text-[#1f1612] sm:min-h-[320px] sm:p-6">
        <div className="flex items-center justify-between border-b border-[#1f1612]/12 pb-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#1f1612]/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#1f1612]/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#1f1612]/25" />
            <span className="ml-2 truncate rounded bg-[#1f1612]/[0.06] px-2 py-0.5 font-mono text-[10px] text-[#4a372d]">
              chetrefyl-coffee.vercel.app
            </span>
          </div>
          <span className="hidden font-mono text-[10px] font-semibold text-[#8c5a3c] sm:inline">
            ARTISAN ROAST UI
          </span>
        </div>

        <div className="my-4 grid flex-1 grid-cols-12 items-center gap-3 rounded-lg border border-[#1f1612]/10 bg-[#ebe3d5] p-4 sm:p-5">
          <div className="col-span-4 flex items-center justify-center">
            <div className="flex h-18 w-18 items-center justify-center rounded-full border border-[#8c5a3c]/30 bg-[#231711] text-[#f4efe6] shadow-md sm:h-22 sm:w-22">
              <svg viewBox="0 0 64 64" className="h-10 w-10 sm:h-11 sm:w-11" fill="none">
                <path d="M24 16 C 22 12, 26 9, 24 5" stroke="#d4a373" strokeWidth="2" strokeLinecap="round" />
                <path d="M34 15 C 32 11, 36 8, 34 4" stroke="#d4a373" strokeWidth="2" strokeLinecap="round" />
                <path d="M16 24 H44 V35 C44 43 38 49 30 49 C22 49 16 43 16 35 V24 Z" stroke="#f4efe6" strokeWidth="2.2" />
                <path d="M44 27 H48 C51 27 53 29 53 32 C53 35 51 37 48 37 H44" stroke="#d4a373" strokeWidth="2.2" />
                <line x1="13" y1="54" x2="47" y2="54" stroke="#d4a373" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          <div className="col-span-8 space-y-1.5">
            <div className="font-mono text-[9px] font-semibold tracking-[0.18em] text-[#8c5a3c] uppercase">
              {activeBrew.meta}
            </div>
            <div className="font-display text-xl font-bold tracking-tight text-[#1f1612] sm:text-2xl">
              Chetrefyl Coffee
            </div>
            <p className="text-xs text-[#5c463a]">
              Tadım: <span className="font-semibold">{activeBrew.note}</span>
            </p>
          </div>
        </div>

        <div
          onClick={(e) => e.stopPropagation()}
          className="flex flex-wrap items-center justify-between gap-2 pt-1"
        >
          <div className="flex flex-wrap items-center gap-1.5">
            {COFFEE_BREWS.map((b, idx) => (
              <button
                key={b.label}
                type="button"
                onClick={() => setBrewIdx(idx)}
                className={`cursor-pointer rounded px-2.5 py-1 font-mono text-[9.5px] font-semibold transition-colors ${
                  brewIdx === idx
                    ? 'bg-[#231711] text-[#f4efe6]'
                    : 'border border-[#1f1612]/15 bg-white/60 text-[#4a372d] hover:bg-white'
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>
          <span className="font-mono text-[10px] font-semibold text-[#6e4730]">
            GASTRONOMİ
          </span>
        </div>
      </div>
    );
  }

  // WORLD 03: BUSINESS SYSTEM (Enterprise Slate-Blue & Emerald Cloud SaaS Dashboard)
  return (
    <div className="flex min-h-[290px] w-full flex-col justify-between border border-sky-400/20 bg-[#0b1120] p-4 text-slate-100 sm:min-h-[320px] sm:p-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded bg-sky-500 font-display text-[11px] font-bold text-white">
            B
          </span>
          <span className="font-display text-xs font-bold text-white">
            Business System
          </span>
          <span className="hidden rounded bg-slate-800 px-2 py-0.5 font-mono text-[9px] text-sky-300 sm:inline">
            business-system-9n30.onrender.com
          </span>
        </div>
        <span className="inline-flex items-center gap-1 font-mono text-[9.5px] text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          BULUT SAAS
        </span>
      </div>

      {/* Live Interactive SaaS Metrics + Rows */}
      <div className="my-3.5 flex-1 space-y-3">
        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-lg border border-slate-800 bg-slate-900/90 p-3">
            <div className="font-mono text-[9px] text-slate-400 uppercase">
              {activeSaas.key}
            </div>
            <div className="mt-1 font-display text-base font-bold text-white sm:text-lg">
              {activeSaas.statA}
            </div>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/90 p-3">
            <div className="font-mono text-[9px] text-slate-400 uppercase">
              DURUM
            </div>
            <div className="mt-1 font-display text-base font-bold text-emerald-400 sm:text-lg">
              {activeSaas.statB}
            </div>
          </div>
        </div>

        <div className="space-y-2">
          {activeSaas.rows.map((row) => (
            <div
              key={row.title}
              className="flex items-center justify-between rounded-lg border border-slate-800/90 bg-slate-900/70 px-3 py-2 text-xs"
            >
              <span className="truncate pr-2 text-slate-200">{row.title}</span>
              <span className="shrink-0 rounded bg-sky-500/15 px-2 py-0.5 font-mono text-[9px] font-semibold text-sky-300">
                {row.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive SaaS Module Switcher */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex flex-wrap items-center justify-between gap-2 pt-1"
      >
        <div className="flex flex-wrap items-center gap-1.5">
          {SAAS_TABS.map((t, idx) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setSaasIdx(idx)}
              className={`cursor-pointer rounded px-2.5 py-1 font-mono text-[9.5px] font-semibold transition-colors ${
                saasIdx === idx
                  ? 'bg-sky-500 text-white'
                  : 'border border-slate-700 bg-slate-900 text-slate-300 hover:text-white'
              }`}
            >
              {t.key}
            </button>
          ))}
        </div>
        <span className="font-mono text-[10px] text-slate-400">
          ONLINE RANDEVU
        </span>
      </div>
    </div>
  );
}
