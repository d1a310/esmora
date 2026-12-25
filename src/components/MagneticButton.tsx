import { useRef } from 'react';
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
  const spotRef = useRef<HTMLSpanElement | null>(null);

  const x = useSpring(0, { stiffness: 260, damping: 18, mass: 0.4 });
  const y = useSpring(0, { stiffness: 260, damping: 18, mass: 0.4 });

  // Zero React Re-Renders on mousemove — direct DOM gradient update!
  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!window.matchMedia('(hover: hover)').matches) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * 0.22);
    y.set((e.clientY - cy) * 0.25);

    if (spotRef.current) {
      const px = ((e.clientX - rect.left) / rect.width) * 100;
      const py = ((e.clientY - rect.top) / rect.height) * 100;
      spotRef.current.style.background = `radial-gradient(120px circle at ${px}% ${py}%, rgba(255,255,255,0.32), transparent 70%)`;
    }
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const baseStyles =
    variant === 'primary'
      ? 'bg-gradient-to-r from-[#ff2a7a] via-[#e11d74] to-[#9333ea] text-white shadow-[0_12px_36px_-8px_rgba(255,42,122,0.65)] border border-white/25'
      : 'bg-[#12091d]/90 text-white border border-white/18 hover:border-[#ff2a7a]/65';

  const isFullWidth = className.includes('w-full');

  const inner = (
    <motion.div
      ref={ref}
      data-brand-solid={variant === 'primary' ? '' : undefined}
      style={{ x, y }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`group relative inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 active:scale-[0.98] sm:px-7 sm:py-4 ${baseStyles} ${className}`}
    >
      {/* Zero-Re-Render Dynamic Internal Plasma Glint */}
      <span
        ref={spotRef}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <span className="relative z-10 inline-flex items-center gap-2.5">
        {children}
      </span>
    </motion.div>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        className={isFullWidth ? 'block w-full sm:inline-block sm:w-auto' : 'inline-block'}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${isFullWidth ? 'block w-full' : 'inline-block'} bg-transparent p-0`}
    >
      {inner}
    </button>
  );
}
