import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { EsmoraLogo } from './EsmoraLogo';

interface IntroSplashProps {
  onComplete: () => void;
  skipLabel?: string;
}

const BRAND_LETTERS = ['E', 'S', 'M', 'O', 'R', 'A'];
const VAULT_EASE: [number, number, number, number] = [0.82, 0, 0.18, 1];
const SMOOTH_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface WarpStar {
  x: number;
  y: number;
  z: number;
  pz: number;
  hue: number;
}

export function IntroSplash({ onComplete, skipLabel = 'Geç' }: IntroSplashProps) {
  const [stage, setStage] = useState<'warp' | 'unlock' | 'done'>('warp');
  const rpmRef = useRef<HTMLSpanElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const speedRef = useRef(4);

  // Ultra-lightweight 3D Hyperspace Warp Starfield (Adaptive star count for Mobile/Desktop!)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isMobile = window.innerWidth < 768;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    let raf = 0;

    const starCount = isMobile ? 55 : 120;
    const stars: WarpStar[] = Array.from({ length: starCount }, (_, i) => {
      const z = Math.random() * w;
      return {
        x: (Math.random() - 0.5) * w * 2,
        y: (Math.random() - 0.5) * h * 2,
        z,
        pz: z,
        hue: i % 3 === 0 ? 285 : 336,
      };
    });

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize, { passive: true });

    const draw = () => {
      ctx.fillStyle = 'rgba(4, 2, 8, 0.38)';
      ctx.fillRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;
      const spd = speedRef.current;

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.pz = s.z;
        s.z -= spd;

        if (s.z < 2) {
          s.z = w;
          s.pz = w;
          s.x = (Math.random() - 0.5) * w * 2;
          s.y = (Math.random() - 0.5) * h * 2;
        }

        const sx = (s.x / s.z) * (w * 0.5) + cx;
        const sy = (s.y / s.z) * (h * 0.5) + cy;
        const px = (s.x / s.pz) * (w * 0.5) + cx;
        const py = (s.y / s.pz) * (h * 0.5) + cy;

        if (Math.hypot(sx - cx, sy - cy) < 90) continue;

        const alpha = Math.min(1, (1 - s.z / w) * 1.15);
        ctx.strokeStyle = `hsla(${s.hue}, 95%, 72%, ${alpha})`;
        ctx.lineWidth = Math.max(0.9, (1 - s.z / w) * 2.4);
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(sx, sy);
        ctx.stroke();
      }

      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStage('done');
      onComplete();
      return;
    }

    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setStage('done');
        document.body.style.overflow = '';
        onComplete();
      }
    };
    window.addEventListener('keydown', onKey);

    const start = performance.now();
    const duration = 1500;
    let rafId = 0;

    // Update counter via DOM ref (Zero React re-renders during intro!)
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 2.3);
      if (rpmRef.current) {
        rpmRef.current.textContent = `${String(Math.round(eased * 100)).padStart(3, '0')}%`;
      }
      speedRef.current = 3 + Math.pow(t, 2.5) * 42;
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);

    const unlockTimer = window.setTimeout(() => {
      if (rpmRef.current) rpmRef.current.textContent = '100%';
      setStage('unlock');
    }, 1600);

    const finishTimer = window.setTimeout(() => {
      setStage('done');
      document.body.style.overflow = '';
      onComplete();
    }, 2350);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(unlockTimer);
      window.clearTimeout(finishTimer);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onComplete]);

  const handleSkip = () => {
    setStage('done');
    document.body.style.overflow = '';
    onComplete();
  };

  if (stage === 'done') return null;

  const isUnlocking = stage === 'unlock';

  return (
    <div data-keep-dark className="pointer-events-none fixed inset-0 z-[100] overflow-hidden">
      {/* Diagonal Vault Blades */}
      <motion.div
        initial={{ x: '0%', y: '0%' }}
        animate={isUnlocking ? { x: '-102%', y: '-102%' } : { x: '0%', y: '0%' }}
        transition={{ duration: 0.85, ease: VAULT_EASE }}
        style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }}
        className="pointer-events-auto absolute inset-0 bg-[#040208]"
      />

      <motion.div
        initial={{ x: '0%', y: '0%' }}
        animate={isUnlocking ? { x: '102%', y: '102%' } : { x: '0%', y: '0%' }}
        transition={{ duration: 0.85, ease: VAULT_EASE }}
        style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
        className="pointer-events-auto absolute inset-0 bg-[#040208]"
      />

      {/* Diagonal Laser Seam */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={
          isUnlocking
            ? { opacity: [0, 1, 0], scale: [0.65, 1.35, 1.6] }
            : { opacity: 0 }
        }
        transition={{ duration: 0.58, ease: SMOOTH_OUT }}
        className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
      >
        <div className="h-[2px] w-[180vmax] -rotate-45 bg-gradient-to-r from-transparent via-[#ff2a7a] to-transparent shadow-[0_0_28px_#ff2a7a]" />
      </motion.div>

      {/* Warp Canvas */}
      <motion.canvas
        ref={canvasRef}
        animate={{ opacity: isUnlocking ? 0 : 1 }}
        transition={{ duration: 0.3 }}
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      />

      {/* Center Stage: 4K 3D "E" + Turbine Ring */}
      <motion.div
        animate={
          isUnlocking
            ? { opacity: 0, scale: 1.25 }
            : { opacity: 1, scale: 1 }
        }
        transition={{ duration: 0.38, ease: VAULT_EASE }}
        className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center px-6"
      >
        <div className="relative flex items-center justify-center">
          <motion.svg
            viewBox="0 0 320 320"
            animate={{ rotate: 360 }}
            transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
            className="pointer-events-none absolute h-64 w-64 sm:h-80 sm:w-80"
            fill="none"
          >
            <circle
              cx="160"
              cy="160"
              r="146"
              stroke="url(#warpRingGrad)"
              strokeWidth="1.5"
              strokeDasharray="18 14 4 14"
            />
            <defs>
              <linearGradient id="warpRingGrad" x1="0" y1="0" x2="320" y2="320">
                <stop offset="0%" stopColor="#ff2a7a" />
                <stop offset="50%" stopColor="rgba(192,132,252,0.5)" />
                <stop offset="100%" stopColor="rgba(255,42,122,0)" />
              </linearGradient>
            </defs>
          </motion.svg>

          {/* Counter-Rotating Inner Precision Lock Ring */}
          <motion.svg
            viewBox="0 0 260 260"
            animate={{ rotate: -360 }}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            className="pointer-events-none absolute h-52 w-52 sm:h-66 sm:w-66"
            fill="none"
          >
            <circle
              cx="130"
              cy="130"
              r="122"
              stroke="rgba(255, 255, 255, 0.16)"
              strokeWidth="1"
              strokeDasharray="3 9"
            />
          </motion.svg>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55 }}
            className="relative"
          >
            <EsmoraLogo size="splash" showWordmark={false} />

            {/* Alpha-Contour Masked Studio Specular Light Sweep */}
            <div
              style={{
                maskImage: "url('/esmora-e-splash.webp')",
                WebkitMaskImage: "url('/esmora-e-splash.webp')",
                maskSize: 'contain',
                WebkitMaskSize: 'contain',
                maskRepeat: 'no-repeat',
                WebkitMaskRepeat: 'no-repeat',
                maskPosition: 'center',
                WebkitMaskPosition: 'center',
              }}
              className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
            >
              <motion.div
                initial={{ x: '-135%' }}
                animate={{ x: '145%' }}
                transition={{
                  duration: 1.15,
                  delay: 0.35,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full w-full -skew-x-20 bg-gradient-to-r from-transparent via-white/65 to-transparent mix-blend-overlay"
              />
            </div>
          </motion.div>
        </div>

        <div className="mt-8 flex items-center justify-center overflow-hidden py-1">
          {BRAND_LETTERS.map((char, idx) => (
            <motion.span
              key={idx}
              initial={{ y: '115%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{
                duration: 0.55,
                delay: 0.2 + idx * 0.045,
                ease: SMOOTH_OUT,
              }}
              className={`font-display text-2xl font-bold tracking-[0.42em] sm:text-3xl ${
                char === 'O' ? 'text-[#ff2a7a]' : 'text-white'
              } ${idx === BRAND_LETTERS.length - 1 ? 'mr-[-0.42em]' : ''}`}
            >
              {char}
            </motion.span>
          ))}
        </div>

        <div className="mt-3 flex items-center gap-3 font-mono text-[11px] tracking-[0.24em] text-pink-200/75">
          <span>WARP THRUST</span>
          <span ref={rpmRef} className="font-bold text-white tabular-nums">
            000%
          </span>
        </div>
      </motion.div>

      {!isUnlocking && (
        <button
          type="button"
          onClick={handleSkip}
          className="pointer-events-auto fixed right-5 bottom-5 z-40 cursor-pointer rounded-full border border-white/15 bg-black/70 px-4 py-2 font-mono text-[10px] tracking-[0.22em] text-white/80 uppercase transition-colors hover:border-[#ff2a7a] hover:text-white"
        >
          {skipLabel} →
        </button>
      )}
    </div>
  );
}
