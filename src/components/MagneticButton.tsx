import { useRef } from 'react';
import type { MouseEvent, ReactNode } from 'react';
import { motion, useSpring } from 'framer-motion';

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  target?: string;
  rel?: string;
  variant?: 'primary' | 'accent' | 'glass';
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

const VARIANT_CLASSES: Record<NonNullable<MagneticButtonProps['variant']>, string> = {
  primary: 'esmora-cta-primary',
  accent: 'esmora-cta-accent',
  glass: 'esmora-cta-ghost',
};

export function MagneticButton({
  children,
  href,
  onClick,
  target,
  rel,
  variant = 'primary',
  className = '',
  type = 'button',
  disabled = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const x = useSpring(0, { stiffness: 280, damping: 20, mass: 0.35 });
  const y = useSpring(0, { stiffness: 280, damping: 20, mass: 0.35 });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (
      disabled ||
      !window.matchMedia('(hover: hover)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * 0.16);
    y.set((e.clientY - (rect.top + rect.height / 2)) * 0.18);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const isFullWidth = className.includes('w-full');

  const inner = (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`group relative inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3 text-sm font-semibold tracking-tight active:scale-[0.985] sm:px-7 sm:py-3.5 ${VARIANT_CLASSES[variant]} ${
        disabled ? 'pointer-events-none opacity-55' : ''
      } ${className}`}
    >
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </motion.div>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        className={`${
          isFullWidth ? 'block w-full sm:inline-block sm:w-auto' : 'inline-block'
        } rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]`}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${
        isFullWidth ? 'block w-full' : 'inline-block'
      } rounded-full bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]`}
    >
      {inner}
    </button>
  );
}
