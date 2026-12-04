import { useRef, useState } from 'react';
import type { MouseEvent, ReactNode } from 'react';
import { motion, useSpring } from 'framer-motion';

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  target?: string;
  rel?: string;
  variant?: 'primary' | 'glass';
  className?: string;
  type?: 'button' | 'submit';
}

export function MagneticButton({
  children,
  href,
  onClick,
  target,
  rel,
  variant = 'primary',
  className = '',
  type = 'button',
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50 });

  const x = useSpring(0, { stiffness: 260, damping: 18, mass: 0.4 });
  const y = useSpring(0, { stiffness: 260, damping: 18, mass: 0.4 });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!window.matchMedia('(hover: hover)').matches) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * 0.24);
    y.set((e.clientY - cy) * 0.28);

    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const baseStyles =
    variant === 'primary'
      ? 'bg-gradient-to-r from-[#ff2a7a] via-[#e11d74] to-[#9333ea] text-white shadow-[0_12px_40px_-8px_rgba(255,42,122,0.65)] border border-white/25'
      : 'bg-white/[0.04] text-white border border-white/15 backdrop-blur-xl hover:border-[#ff2a7a]/60';

  const inner = (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`group relative inline-flex cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 py-4 text-sm font-semibold tracking-wide transition-shadow duration-300 ${baseStyles} ${className}`}
    >
      {/* Dynamic Internal Plasma Glint Following Pointer */}
      <span
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(120px circle at ${spot.x}% ${spot.y}%, rgba(255,255,255,0.32), transparent 70%)`,
        }}
      />
      <span className="relative z-10 inline-flex items-center gap-2.5">
        {children}
      </span>
    </motion.div>
  );

  if (href) {
    return (
      <a href={href} target={target} rel={rel} onClick={onClick} className="inline-block">
        {inner}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className="inline-block bg-transparent p-0">
      {inner}
    </button>
  );
}
