interface EsmoraLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'splash';
  showWordmark?: boolean;
  subtitle?: string;
  className?: string;
}

const SIZE_CONFIG = {
  sm: { box: 'h-8 w-8', sizes: '32px' },
  md: { box: 'h-10 w-10', sizes: '40px' },
  lg: { box: 'h-14 w-14', sizes: '56px' },
  splash: { box: 'h-48 w-48 sm:h-56 sm:w-56', sizes: '(min-width: 640px) 224px, 192px' },
};

export function EsmoraLogo({
  size = 'md',
  showWordmark = true,
  subtitle = 'ARCHITECTURE STUDIO',
  className = '',
}: EsmoraLogoProps) {
  const isSplash = size === 'splash';
  const cfg = SIZE_CONFIG[size];

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Pure Machined 3D Rose-Titanium "E" — Zero Neon Halo! */}
      <div className={`relative shrink-0 ${cfg.box}`}>
        {isSplash && (
          <div className="pointer-events-none absolute inset-8 rounded-full bg-[#e598b8]/14 blur-2xl" />
        )}
        <img
          src={isSplash ? '/esmora-e-splash.webp' : '/esmora-e-sm.webp'}
          srcSet="/esmora-e-sm.webp 256w, /esmora-e-splash.webp 560w, /esmora-e-3d.webp 960w"
          sizes={cfg.sizes}
          alt="ESMORA 3D E Logo"
          decoding="sync"
          draggable={false}
          fetchPriority={isSplash ? 'high' : 'auto'}
          className={`relative z-10 h-full w-full object-contain ${
            isSplash ? '' : 'transition-transform duration-300 group-hover:scale-105'
          }`}
        />
      </div>

      {/* Crisp Architectural Wordmark (No Neon Drop-Shadow!) */}
      {showWordmark && (
        <div className="flex min-w-0 flex-col">
          <span className="font-display text-base font-bold tracking-[0.18em] text-white sm:text-xl sm:tracking-[0.2em]">
            ESM<span className="text-[#e598b8]">O</span>RA
          </span>
          {subtitle && (
            <span
              className={`font-mono text-[8.5px] font-medium tracking-[0.2em] text-zinc-400 uppercase sm:text-[9px] sm:tracking-[0.24em] ${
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
