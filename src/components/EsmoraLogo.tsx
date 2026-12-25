interface EsmoraLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  subtitle?: string;
  className?: string;
}

const SIZE_CONFIG = {
  sm: { box: 'h-8 w-8', sizes: '32px' },
  md: { box: 'h-10 w-10', sizes: '40px' },
  lg: { box: 'h-12 w-12', sizes: '48px' },
};

export function EsmoraLogo({
  size = 'md',
  showWordmark = true,
  subtitle = 'ARCHITECTURE STUDIO',
  className = '',
}: EsmoraLogoProps) {
  const cfg = SIZE_CONFIG[size];

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div className={`relative shrink-0 ${cfg.box}`}>
        <img
          src="/esmora-e-sm.webp"
          srcSet="/esmora-e-sm.webp 256w, /esmora-e-splash.webp 560w, /esmora-e-3d.webp 960w"
          sizes={cfg.sizes}
          alt={showWordmark ? '' : 'ESMORA'}
          aria-hidden={showWordmark || undefined}
          draggable={false}
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {showWordmark && (
        <div className="flex min-w-0 flex-col">
          <span className="font-display text-base font-bold tracking-[0.2em] text-[var(--ink-primary)] sm:text-lg">
            ESM<span className="text-[var(--accent)]">O</span>RA
          </span>
          {subtitle && (
            <span
              className={`font-mono text-[10px] font-medium tracking-[0.22em] text-[var(--ink-muted)] uppercase ${
                size === 'sm' ? 'hidden sm:block' : 'block'
              }`}
            >
              {subtitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
