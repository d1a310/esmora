import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Activity, Cpu, MonitorSmartphone, Snowflake, Sparkles, X } from 'lucide-react';
import {
  getSavedSeasonalPreference,
  resolveSeason,
  type SeasonalPreference,
} from './SeasonalShowCanvas';
import { soundEngine } from '../utils/soundEngine';
import type { Language } from '../data/esmoraData';

interface TelemetryHudProps {
  lang: Language;
}

const ATMOSPHERES = [
  { key: 'web', label: 'Cyber Rose', dot: '#ff2a7a' },
  { key: 'mobile', label: 'Neon Pink', dot: '#f472b6' },
  { key: 'saas', label: 'Quantum Violet', dot: '#c084fc' },
] as const;

interface LiveMetrics {
  ttfbMs: string;
  domReadyMs: string;
  dpr: string;
  webgl: boolean;
}

function readRealBrowserMetrics(): LiveMetrics {
  let ttfbMs = '—';
  let domReadyMs = '—';
  let webgl = false;

  try {
    const nav = performance.getEntriesByType('navigation')[0] as
      | PerformanceNavigationTiming
      | undefined;
    if (nav) {
      const ttfb = Math.round(nav.responseStart - nav.requestStart);
      const domReady = Math.round(nav.domContentLoadedEventEnd - nav.startTime);
      if (ttfb > 0 && ttfb < 60000) ttfbMs = `${ttfb}ms`;
      if (domReady > 0 && domReady < 60000) domReadyMs = `${domReady}ms`;
    }
  } catch {
    // Ignore unsupported PerformanceNavigationTiming
  }

  try {
    const canvas = document.createElement('canvas');
    webgl = Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    webgl = false;
  }

  const dpr = `${(window.devicePixelRatio || 1).toFixed(1)}x`;
  return { ttfbMs, domReadyMs, dpr, webgl };
}

export function TelemetryHud({ lang }: TelemetryHudProps) {
  const [open, setOpen] = useState(false);
  const [activeMode, setActiveMode] = useState<string>('web');
  const [seasonalPref, setSeasonalPref] = useState<SeasonalPreference>(() =>
    getSavedSeasonalPreference()
  );
  const [deviceInfo, setDeviceInfo] = useState('');
  const [metrics, setMetrics] = useState<LiveMetrics>(() => ({
    ttfbMs: '—',
    domReadyMs: '—',
    dpr: '1.0x',
    webgl: true,
  }));
  const panelFpsRef = useRef<HTMLSpanElement | null>(null);

  // Run FPS sampler ONLY when panel is actually open AND tab is visible (0 background battery drain!)
  useEffect(() => {
    if (!open) return;

    setMetrics(readRealBrowserMetrics());

    let rafId = 0;
    let frames = 0;
    let lastTime = performance.now();

    const loop = (now: number) => {
      if (!document.hidden) {
        frames++;
        if (now - lastTime >= 500) {
          const fps = Math.min(240, Math.round((frames * 1000) / (now - lastTime)));
          if (panelFpsRef.current) panelFpsRef.current.textContent = `${fps}`;
          frames = 0;
          lastTime = now;
        }
      } else {
        frames = 0;
        lastTime = now;
      }
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [open]);

  useEffect(() => {
    const updateDevice = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const tier = w < 768 ? 'MOBILE' : w < 1024 ? 'TABLET' : 'DESKTOP';
      setDeviceInfo(`${tier} • ${w}×${h}`);
    };
    updateDevice();
    window.addEventListener('resize', updateDevice, { passive: true });
    return () => window.removeEventListener('resize', updateDevice);
  }, []);

  useEffect(() => {
    const onMode = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (detail) setActiveMode(detail);
    };
    window.addEventListener('esmora-mode', onMode);
    return () => window.removeEventListener('esmora-mode', onMode);
  }, []);

  const switchAtmosphere = (mode: string) => {
    setActiveMode(mode);
    soundEngine.playReactorShift(mode === 'mobile' ? 1.35 : mode === 'saas' ? 0.85 : 1);
    window.dispatchEvent(new CustomEvent('esmora-mode', { detail: mode }));
  };

  const switchSeasonal = (next: SeasonalPreference) => {
    setSeasonalPref(next);
    soundEngine.playClick();
    window.dispatchEvent(new CustomEvent('esmora-seasonal-change', { detail: next }));
  };

  const resolvedSeason = resolveSeason(seasonalPref);

  const seasonalOptions: { key: SeasonalPreference; label: string }[] =
    lang === 'tr'
      ? [
          { key: 'auto', label: 'Oto' },
          { key: 'newyear', label: 'Yılbaşı' },
          { key: 'holiday', label: 'Bayram' },
          { key: 'off', label: 'Kapalı' },
        ]
      : [
          { key: 'auto', label: 'Auto' },
          { key: 'newyear', label: 'New Year' },
          { key: 'holiday', label: 'Holiday' },
          { key: 'off', label: 'Off' },
        ];

  return (
    <div className="fixed bottom-5 left-4 z-40 sm:bottom-6 sm:left-6">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="esmora-holo mb-2.5 w-[276px] rounded-3xl p-4 shadow-[0_24px_60px_rgba(0,0,0,0.85)] sm:w-[300px]"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <div className="flex items-center gap-2 font-mono text-[10px] font-bold tracking-[0.18em] text-[#ff75b5]">
                <Cpu className="h-3.5 w-3.5 text-[#ff2a7a]" />
                <span>{lang === 'tr' ? 'CANLI OTURUM VERİSİ' : 'LIVE SESSION STATS'}</span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={lang === 'tr' ? 'Paneli Kapat' : 'Close Telemetry'}
                className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-white/15 text-white/75 hover:text-white"
              >
                <X className="h-3 w-3" />
              </button>
            </div>

            {/* Live FPS + Real Engine Readout */}
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="rounded-2xl border border-white/10 bg-black/55 p-3">
                <div className="font-mono text-[9px] text-white/65 uppercase">
                  {lang === 'tr' ? 'ANLIK FPS' : 'LIVE FPS'}
                </div>
                <div className="mt-1 flex items-baseline gap-1">
                  <span
                    ref={panelFpsRef}
                    className="font-display text-2xl font-bold text-emerald-400 tabular-nums"
                  >
                    60
                  </span>
                  <span className="font-mono text-[10px] text-white/65">FPS</span>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/55 p-3">
                <div className="font-mono text-[9px] text-white/65 uppercase">
                  RENDERER
                </div>
                <div className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] font-bold text-white">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      metrics.webgl ? 'bg-emerald-400' : 'bg-amber-400'
                    }`}
                  />
                  <span>{metrics.webgl ? 'WebGL' : 'CSS 2D'}</span>
                </div>
                <div className="mt-0.5 truncate font-mono text-[9px] text-white/65">
                  DPR {metrics.dpr}
                </div>
              </div>
            </div>

            {/* Device Viewport */}
            <div className="mt-2 flex items-center justify-between rounded-xl border border-white/10 bg-black/45 px-3 py-2 font-mono text-[10px] text-white/80">
              <span className="flex items-center gap-1.5">
                <MonitorSmartphone className="h-3.5 w-3.5 text-[#ff75b5]" />
                <span>{deviceInfo || 'ADAPTIVE'}</span>
              </span>
              <span className="text-emerald-400">LIVE</span>
            </div>

            {/* Real Browser Navigation Timing Metrics (No Hardcoded Fake Scores!) */}
            <div className="mt-2.5 grid grid-cols-2 gap-1.5 text-center font-mono">
              <div className="rounded-xl border border-white/10 bg-white/[0.04] py-2">
                <div className="text-xs font-bold text-emerald-300 tabular-nums">
                  {metrics.ttfbMs}
                </div>
                <div className="text-[8.5px] text-white/65">REAL TTFB</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.04] py-2">
                <div className="text-xs font-bold text-emerald-300 tabular-nums">
                  {metrics.domReadyMs}
                </div>
                <div className="text-[8.5px] text-white/65">DOM READY</div>
              </div>
            </div>

            {/* Live 3D Atmosphere Shifter */}
            <div className="mt-3 border-t border-white/10 pt-2.5">
              <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[9px] tracking-wider text-white/65 uppercase">
                <Sparkles className="h-3 w-3 text-[#ff2a7a]" />
                <span>{lang === 'tr' ? '3D ÇEKİRDEK TEMASI' : '3D CORE THEME'}</span>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {ATMOSPHERES.map((a) => {
                  const active = activeMode === a.key;
                  return (
                    <button
                      key={a.key}
                      type="button"
                      onClick={() => switchAtmosphere(a.key)}
                      className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border py-1.5 font-mono text-[9px] font-semibold transition-colors ${
                        active
                          ? 'border-[#ff2a7a] bg-[#ff2a7a]/20 text-white'
                          : 'border-white/10 bg-black/50 text-white/75 hover:text-white'
                      }`}
                    >
                      <span
                        style={{ backgroundColor: a.dot }}
                        className="h-2 w-2 rounded-full"
                      />
                      <span className="truncate">{a.label.split(' ')[1]}</span>
                    </button>
                  );
                })}
              </div>
            </div>
            {/* Seasonal / Special Day Show Selector */}
            <div className="mt-3 border-t border-white/10 pt-2.5">
              <div className="mb-1.5 flex items-center justify-between font-mono text-[9px] tracking-wider text-white/65 uppercase">
                <span className="flex items-center gap-1.5">
                  <Snowflake className="h-3 w-3 text-[#ff75b5]" />
                  <span>{lang === 'tr' ? 'ÖZEL GÜN SHOW' : 'SEASONAL SHOW'}</span>
                </span>
                <span className="text-[8.5px] text-emerald-300">
                  {resolvedSeason === 'newyear'
                    ? lang === 'tr'
                      ? 'YILBAŞI AKTİF'
                      : 'NEW YEAR'
                    : resolvedSeason === 'holiday'
                      ? lang === 'tr'
                        ? 'BAYRAM AKTİF'
                        : 'HOLIDAY'
                      : resolvedSeason === 'off'
                        ? lang === 'tr'
                          ? 'KAPALI'
                          : 'OFF'
                        : lang === 'tr'
                          ? 'KIVILCIM'
                          : 'SPARKS'}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-1">
                {seasonalOptions.map((opt) => {
                  const active = seasonalPref === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => switchSeasonal(opt.key)}
                      className={`cursor-pointer rounded-xl border py-1.5 font-mono text-[8.5px] font-semibold transition-colors ${
                        active
                          ? 'border-[#ff2a7a] bg-[#ff2a7a]/20 text-white'
                          : 'border-white/10 bg-black/50 text-white/70 hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact Floating Trigger Pill */}
      <button
        type="button"
        onClick={() => {
          soundEngine.playClick();
          setOpen((prev) => !prev);
        }}
        aria-expanded={open}
        aria-label={lang === 'tr' ? 'Canlı Oturum ve 3D Tema Kontrolü' : 'Live Session & 3D Theme Controls'}
        className="esmora-nav-blur flex h-10 cursor-pointer items-center gap-2 rounded-full px-3.5 font-mono text-[10.5px] font-semibold text-white/90 shadow-[0_8px_28px_rgba(0,0,0,0.65)] transition-colors hover:border-[#ff2a7a]/65 hover:text-white"
      >
        {resolvedSeason === 'newyear' ? (
          <Snowflake className="h-3.5 w-3.5 text-[#ff75b5]" />
        ) : (
          <Activity className="h-3.5 w-3.5 text-[#ff2a7a]" />
        )}
        <span className="hidden sm:inline">{lang === 'tr' ? '3D TEMA' : '3D HUD'}</span>
      </button>
    </div>
  );
}
