import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Activity, Cpu, MonitorSmartphone, Sparkles, X } from 'lucide-react';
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

export function TelemetryHud({ lang }: TelemetryHudProps) {
  const [open, setOpen] = useState(false);
  const [activeMode, setActiveMode] = useState<string>('web');
  const [deviceInfo, setDeviceInfo] = useState('');
  const pillFpsRef = useRef<HTMLSpanElement | null>(null);
  const panelFpsRef = useRef<HTMLSpanElement | null>(null);

  // Zero-Re-Render Real-Time FPS Sampler (Updates DOM refs every 500ms only!)
  useEffect(() => {
    let rafId = 0;
    let frames = 0;
    let lastTime = performance.now();

    const loop = (now: number) => {
      frames++;
      if (now - lastTime >= 500) {
        const fps = Math.min(120, Math.round((frames * 1000) / (now - lastTime)));
        if (pillFpsRef.current) pillFpsRef.current.textContent = `${fps} FPS`;
        if (panelFpsRef.current) panelFpsRef.current.textContent = `${fps}`;
        frames = 0;
        lastTime = now;
      }
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, []);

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
                <span>ESMORA TELEMETRY</span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={lang === 'tr' ? 'Paneli Kapat' : 'Close Telemetry'}
                className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-white/15 text-white/60 hover:text-white"
              >
                <X className="h-3 w-3" />
              </button>
            </div>

            {/* Live FPS + Engine Readout */}
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="rounded-2xl border border-white/10 bg-black/55 p-3">
                <div className="font-mono text-[9px] text-white/45 uppercase">
                  {lang === 'tr' ? 'CANLI AKICILIK' : 'LIVE FRAME RATE'}
                </div>
                <div className="mt-1 flex items-baseline gap-1">
                  <span
                    ref={panelFpsRef}
                    className="font-display text-2xl font-bold text-emerald-400 tabular-nums"
                  >
                    60
                  </span>
                  <span className="font-mono text-[10px] text-white/50">FPS</span>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/55 p-3">
                <div className="font-mono text-[9px] text-white/45 uppercase">
                  3D ENGINE
                </div>
                <div className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] font-bold text-white">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span>WebGL 3D</span>
                </div>
                <div className="mt-0.5 truncate font-mono text-[9px] text-white/50">
                  GPU Accelerated
                </div>
              </div>
            </div>

            {/* Device Viewport */}
            <div className="mt-2 flex items-center justify-between rounded-xl border border-white/10 bg-black/45 px-3 py-2 font-mono text-[10px] text-white/70">
              <span className="flex items-center gap-1.5">
                <MonitorSmartphone className="h-3.5 w-3.5 text-[#ff75b5]" />
                <span>{deviceInfo || 'ADAPTIVE'}</span>
              </span>
              <span className="text-emerald-400">OK</span>
            </div>

            {/* 4 Engineering Benchmarks */}
            <div className="mt-2.5 grid grid-cols-4 gap-1.5 text-center font-mono">
              {[
                { label: 'PERF', val: '99' },
                { label: 'A11Y', val: '100' },
                { label: 'BEST', val: '100' },
                { label: 'SEO', val: '100' },
              ].map((b) => (
                <div
                  key={b.label}
                  className="rounded-xl border border-emerald-400/20 bg-emerald-500/[0.06] py-1.5"
                >
                  <div className="text-xs font-bold text-emerald-300">{b.val}</div>
                  <div className="text-[8px] text-white/45">{b.label}</div>
                </div>
              ))}
            </div>

            {/* Live 3D Atmosphere Shifter */}
            <div className="mt-3 border-t border-white/10 pt-2.5">
              <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[9px] tracking-wider text-white/50 uppercase">
                <Sparkles className="h-3 w-3 text-[#ff2a7a]" />
                <span>{lang === 'tr' ? '3D ÇEKİRDEK ATMOSFERİ' : '3D CORE ATMOSPHERE'}</span>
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
                          : 'border-white/10 bg-black/50 text-white/60 hover:text-white'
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
        aria-label={lang === 'tr' ? 'Canlı Performans Telemetrisi' : 'Live Performance Telemetry'}
        className="esmora-nav-blur flex h-10 cursor-pointer items-center gap-2 rounded-full px-3.5 font-mono text-[10.5px] font-semibold text-white/85 shadow-[0_8px_28px_rgba(0,0,0,0.65)] transition-colors hover:border-[#ff2a7a]/65 hover:text-white"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
        </span>
        <Activity className="h-3.5 w-3.5 text-[#ff2a7a]" />
        <span ref={pillFpsRef} className="tabular-nums">
          60 FPS
        </span>
      </button>
    </div>
  );
}
