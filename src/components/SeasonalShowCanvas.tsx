import { useEffect, useRef, useState } from 'react';
import type { ThemeMode } from '../utils/theme';

export type SeasonalPreference = 'auto' | 'newyear' | 'holiday' | 'off';
export type ResolvedSeason = 'newyear' | 'holiday' | 'normal' | 'off';

const STORAGE_KEY = 'esmora-seasonal-mode';

export function detectCalendarSeason(now = new Date()): 'newyear' | 'holiday' | 'normal' {
  const month = now.getMonth() + 1; // 1-12
  const day = now.getDate();

  // New Year / Yılbaşı window: Dec 20 – Jan 5
  if ((month === 12 && day >= 20) || (month === 1 && day <= 5)) {
    return 'newyear';
  }

  // Turkish National Holidays: 23 Nisan, 19 Mayıs, 30 Ağustos, 28–29 Ekim
  if (
    (month === 4 && day === 23) ||
    (month === 5 && day === 19) ||
    (month === 8 && day === 30) ||
    (month === 10 && (day === 28 || day === 29))
  ) {
    return 'holiday';
  }

  return 'normal';
}

export function getSavedSeasonalPreference(): SeasonalPreference {
  if (typeof window === 'undefined') return 'auto';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'auto' || saved === 'newyear' || saved === 'holiday' || saved === 'off') {
      return saved;
    }
  } catch {
    // Ignore storage errors
  }
  return 'auto';
}

export function resolveSeason(pref: SeasonalPreference): ResolvedSeason {
  if (pref === 'off') return 'off';
  if (pref === 'newyear' || pref === 'holiday') return pref;
  return detectCalendarSeason();
}

export function useResolvedSeason(): ResolvedSeason {
  const [pref, setPref] = useState<SeasonalPreference>(() => getSavedSeasonalPreference());

  useEffect(() => {
    const onSeasonalChange = (e: Event) => {
      const next = (e as CustomEvent<SeasonalPreference>).detail;
      if (next === 'auto' || next === 'newyear' || next === 'holiday' || next === 'off') {
        setPref(next);
      }
    };
    window.addEventListener('esmora-seasonal-change', onSeasonalChange);
    return () => window.removeEventListener('esmora-seasonal-change', onSeasonalChange);
  }, []);

  return resolveSeason(pref);
}

interface AmbientParticle {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  phase: number;
  depth: number; // 0.35 (far) -> 1.0 (near)
  color: string;
  alpha: number;
}

interface SparkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  maxLife: number;
  color: string;
  gravity: number;
}

interface SeasonalShowCanvasProps {
  theme: ThemeMode;
  paused?: boolean;
}

export function SeasonalShowCanvas({ theme, paused = false }: SeasonalShowCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pausedRef = useRef(paused);
  const themeRef = useRef(theme);
  pausedRef.current = paused;
  themeRef.current = theme;

  const [pref, setPref] = useState<SeasonalPreference>(() => getSavedSeasonalPreference());
  const resolved = resolveSeason(pref);

  useEffect(() => {
    const onSeasonalChange = (e: Event) => {
      const next = (e as CustomEvent<SeasonalPreference>).detail;
      if (next === 'auto' || next === 'newyear' || next === 'holiday' || next === 'off') {
        setPref(next);
        try {
          window.localStorage.setItem(STORAGE_KEY, next);
        } catch {
          // Ignore storage errors
        }
      }
    };
    window.addEventListener('esmora-seasonal-change', onSeasonalChange);
    return () => window.removeEventListener('esmora-seasonal-change', onSeasonalChange);
  }, []);

  useEffect(() => {
    if (resolved === 'off') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, width < 768 ? 1.25 : 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, width < 768 ? 1.25 : 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const getAmbientCount = () => {
      if (resolved === 'normal') return 0;
      if (width < 768) return resolved === 'newyear' ? 28 : 20;
      if (width < 1280) return resolved === 'newyear' ? 48 : 34;
      return resolved === 'newyear' ? 72 : 46;
    };

    const pickAmbientColor = (isLight: boolean) => {
      if (resolved === 'newyear') {
        const roll = Math.random();
        if (isLight) {
          if (roll < 0.55) return '#6366f1';
          if (roll < 0.82) return '#e11d74';
          return '#d97706';
        }
        if (roll < 0.62) return '#eef6ff';
        if (roll < 0.84) return '#ffd1e6';
        return '#fde68a';
      }
      // National holiday (crimson red & pure white)
      if (isLight) {
        return Math.random() < 0.68 ? '#dc2626' : '#f43f5e';
      }
      return Math.random() < 0.55 ? '#ef4444' : '#ffffff';
    };

    const createAmbient = (randomY: boolean): AmbientParticle => {
      const depth = 0.35 + Math.random() * 0.65;
      const isLight = themeRef.current === 'light';
      if (resolved === 'newyear') {
        return {
          x: Math.random() * width,
          y: randomY ? Math.random() * height : -12,
          r: (1.1 + Math.random() * 2.3) * depth,
          vy: (0.42 + Math.random() * 0.95) * depth,
          vx: (Math.random() - 0.5) * 0.35,
          phase: Math.random() * Math.PI * 2,
          depth,
          color: pickAmbientColor(isLight),
          alpha: (0.28 + Math.random() * 0.52) * depth,
        };
      }
      // National holiday rising embers
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : height + 12,
        r: (1.2 + Math.random() * 2.2) * depth,
        vy: -(0.38 + Math.random() * 0.78) * depth,
        vx: (Math.random() - 0.5) * 0.3,
        phase: Math.random() * Math.PI * 2,
        depth,
        color: pickAmbientColor(isLight),
        alpha: (0.3 + Math.random() * 0.55) * depth,
      };
    };

    let ambient: AmbientParticle[] = Array.from({ length: getAmbientCount() }, () =>
      createAmbient(true)
    );
    const sparks: SparkParticle[] = [];

    const spawnBurst = (cx: number, cy: number, count: number, isFirework = false) => {
      const isLight = themeRef.current === 'light';
      const palette =
        resolved === 'newyear'
          ? isLight
            ? ['#e11d74', '#d97706', '#6366f1', '#9333ea']
            : ['#fde68a', '#ff75b5', '#eef6ff', '#ff2a7a']
          : resolved === 'holiday'
            ? isLight
              ? ['#dc2626', '#ef4444', '#b91c1c']
              : ['#ef4444', '#ffffff', '#fb7185']
            : isLight
              ? ['#e11d74', '#7c3aed', '#ec4899']
              : ['#ff2a7a', '#c084fc', '#ffffff', '#ff75b5'];

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.38;
        const speed = isFirework
          ? 1.1 + Math.random() * 2.6
          : 1.4 + Math.random() * 2.8;
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - (isFirework ? 0.35 : 0.45),
          r: isFirework ? 1.4 + Math.random() * 1.6 : 1.5 + Math.random() * 1.7,
          life: 0,
          maxLife: isFirework ? 44 + Math.random() * 24 : 26 + Math.random() * 14,
          color: palette[i % palette.length],
          gravity: isFirework ? 0.032 : 0.055,
        });
      }
      // Cap total sparks for rock-solid 60 FPS even on rapid tapping
      if (sparks.length > 90) {
        sparks.splice(0, sparks.length - 90);
      }
    };

    let rafId = 0;
    let running = false;
    let tick = 0;
    let nextFireworkTick = 120 + Math.floor(Math.random() * 140);

    const draw = () => {
      if (document.hidden || pausedRef.current) {
        rafId = requestAnimationFrame(draw);
        return;
      }

      tick++;
      ctx.clearRect(0, 0, width, height);

      // 1. Ambient Seasonal Particles (New Year snow / Holiday embers)
      for (let i = 0; i < ambient.length; i++) {
        const p = ambient[i];
        p.phase += 0.014 * p.depth;
        p.x += p.vx + Math.sin(p.phase) * 0.38 * p.depth;
        p.y += p.vy;

        if (resolved === 'newyear') {
          if (p.y > height + 14) {
            p.y = -12;
            p.x = Math.random() * width;
          }
        } else if (p.y < -14) {
          p.y = height + 12;
          p.x = Math.random() * width;
        }
        if (p.x < -14) p.x = width + 14;
        if (p.x > width + 14) p.x = -14;

        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        // Soft halo on closer flakes for 3D depth (desktop/tablet only for max mobile 60 FPS)
        if (width >= 768 && p.depth > 0.78) {
          ctx.globalAlpha = p.alpha * 0.24;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 2. Subtle Periodic New Year Sky Firework Sparkles
      if (resolved === 'newyear' && tick >= nextFireworkTick) {
        const fx = width * (0.14 + Math.random() * 0.72);
        const fy = height * (0.12 + Math.random() * 0.34);
        spawnBurst(fx, fy, width < 768 ? 12 : 16, true);
        nextFireworkTick = tick + 190 + Math.floor(Math.random() * 180);
      }

      // 3. Interactive Tap/Click Micro-Sparks & Firework Sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life++;
        if (s.life >= s.maxLife) {
          sparks.splice(i, 1);
          continue;
        }
        s.vx *= 0.955;
        s.vy = s.vy * 0.955 + s.gravity;
        s.x += s.vx;
        s.y += s.vy;

        const progress = s.life / s.maxLife;
        const alpha = (1 - progress) * (1 - progress);
        ctx.globalAlpha = alpha * 0.92;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * (1 - progress * 0.45), 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;

      // Sleep loop cleanly on normal days once all tap sparks finish (0% idle CPU/GPU!)
      if (ambient.length === 0 && sparks.length === 0) {
        running = false;
        return;
      }

      rafId = requestAnimationFrame(draw);
    };

    const ensureRunning = () => {
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(draw);
      }
    };

    if (ambient.length > 0) {
      ensureRunning();
    }

    const onPointerDown = (e: PointerEvent) => {
      if (pausedRef.current) return;
      spawnBurst(e.clientX, e.clientY, width < 768 ? 8 : 10, false);
      ensureRunning();
    };

    const onResize = () => {
      resize();
      const target = getAmbientCount();
      if (ambient.length !== target) {
        ambient = Array.from({ length: target }, () => createAmbient(true));
      }
    };

    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      running = false;
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('resize', onResize);
    };
  }, [resolved, theme]);

  if (resolved === 'off') return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] h-full w-full"
    />
  );
}
