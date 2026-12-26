/**
 * Luxury Cyber-Festive New Year Decorations (Pure SVG + GPU CSS animations)
 * - Hanging swaying ornaments under Navbar (zero pointer interception)
 * - Glowing layered Cyber-Emerald & Gold New Year Pine Tree for Hero
 */

export function NavbarHangingOrnaments() {
  const ornaments = [
    {
      id: 'orn-l1',
      posClass: 'left-7 sm:left-10',
      stringH: 22,
      kind: 'bauble' as const,
      color: '#ff2a7a',
      highlight: '#ffd1e6',
      delay: '0s',
      duration: '4.4s',
      mobileShow: true,
    },
    {
      id: 'orn-l2',
      posClass: 'left-16 sm:left-24',
      stringH: 34,
      kind: 'star' as const,
      color: '#fde68a',
      highlight: '#ffffff',
      delay: '0.6s',
      duration: '5.1s',
      mobileShow: false,
    },
    {
      id: 'orn-l3',
      posClass: 'left-36 hidden lg:flex',
      stringH: 18,
      kind: 'bauble' as const,
      color: '#c084fc',
      highlight: '#f3e8ff',
      delay: '1.1s',
      duration: '4.7s',
      mobileShow: false,
    },
    {
      id: 'orn-r3',
      posClass: 'right-36 hidden lg:flex',
      stringH: 20,
      kind: 'snowflake' as const,
      color: '#e0f2fe',
      highlight: '#ffffff',
      delay: '0.3s',
      duration: '5.3s',
      mobileShow: false,
    },
    {
      id: 'orn-r2',
      posClass: 'right-16 sm:right-24',
      stringH: 32,
      kind: 'bauble' as const,
      color: '#fde68a',
      highlight: '#fffbeb',
      delay: '0.9s',
      duration: '4.6s',
      mobileShow: false,
    },
    {
      id: 'orn-r1',
      posClass: 'right-7 sm:right-10',
      stringH: 24,
      kind: 'bauble' as const,
      color: '#ff2a7a',
      highlight: '#ffd1e6',
      delay: '1.4s',
      duration: '4.2s',
      mobileShow: true,
    },
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-full z-30 overflow-visible"
    >
      {ornaments.map((o) => (
        <div
          key={o.id}
          style={{
            animationDelay: o.delay,
            animationDuration: o.duration,
          }}
          className={`esmora-ornament-sway absolute top-0 flex-col items-center ${
            o.mobileShow ? 'flex' : 'hidden sm:flex'
          } ${o.posClass}`}
        >
          {/* Delicate metallic thread */}
          <span
            style={{ height: `${o.stringH}px` }}
            className="w-[1px] bg-gradient-to-b from-amber-200/70 via-white/35 to-amber-300/80"
          />

          {/* Ornament cap + sculpted SVG */}
          {o.kind === 'bauble' && (
            <div className="relative flex flex-col items-center">
              <span className="h-[3px] w-[5px] rounded-t-xs bg-amber-300/90" />
              <svg
                viewBox="0 0 24 24"
                className="h-4.5 w-4.5 sm:h-5 sm:w-5"
                style={{
                  filter: `drop-shadow(0 0 8px ${o.color})`,
                }}
              >
                <defs>
                  <radialGradient id={`grad-${o.id}`} cx="35%" cy="30%" r="65%">
                    <stop offset="0%" stopColor={o.highlight} />
                    <stop offset="45%" stopColor={o.color} />
                    <stop offset="100%" stopColor="#1b0724" />
                  </radialGradient>
                </defs>
                <circle cx="12" cy="12" r="9.5" fill={`url(#grad-${o.id})`} />
                <ellipse
                  cx="9"
                  cy="8.5"
                  rx="2.3"
                  ry="1.3"
                  transform="rotate(-25 9 8.5)"
                  fill="rgba(255,255,255,0.68)"
                />
              </svg>
            </div>
          )}

          {o.kind === 'star' && (
            <svg
              viewBox="0 0 24 24"
              className="h-4.5 w-4.5 sm:h-5 sm:w-5"
              style={{
                filter: 'drop-shadow(0 0 9px rgba(253,230,138,0.9))',
              }}
              fill={o.color}
            >
              <path d="M12 1.8l2.55 6.45 6.95.55-5.3 4.55 1.65 6.75L12 16.45 6.15 20.1 7.8 13.35 2.5 8.8l6.95-.55L12 1.8z" />
            </svg>
          )}

          {o.kind === 'snowflake' && (
            <svg
              viewBox="0 0 24 24"
              className="h-4.5 w-4.5 sm:h-5 sm:w-5"
              style={{
                filter: 'drop-shadow(0 0 8px rgba(224,242,254,0.85))',
              }}
              stroke={o.color}
              strokeWidth="1.6"
              strokeLinecap="round"
              fill="none"
            >
              <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1" />
              <circle cx="12" cy="12" r="2.2" fill="#ffffff" stroke="none" />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}

export function FestiveCyberTree({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative select-none ${className}`}
    >
      {/* Soft ambient emerald + gold + rose tree glow */}
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_58%,rgba(16,185,129,0.22),rgba(255,42,122,0.14)_48%,transparent_75%)] blur-xl" />

      <svg
        viewBox="0 0 120 156"
        className="relative z-10 h-full w-full overflow-visible"
        fill="none"
      >
        <defs>
          <linearGradient id="esmTreePine" x1="60" y1="22" x2="60" y2="132" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="48%" stopColor="#065f46" />
            <stop offset="100%" stopColor="#052e2b" />
          </linearGradient>
          <linearGradient id="esmTreeEdge" x1="20" y1="24" x2="100" y2="132" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fde68a" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#34d399" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#ff2a7a" stopOpacity="0.7" />
          </linearGradient>
          <linearGradient id="esmTrunk" x1="60" y1="126" x2="60" y2="146" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#78350f" />
            <stop offset="100%" stopColor="#291205" />
          </linearGradient>
        </defs>

        {/* Ground glow ellipse */}
        <ellipse cx="60" cy="146" rx="34" ry="5" fill="rgba(255,42,122,0.22)" />

        {/* Trunk */}
        <rect x="53" y="124" width="14" height="20" rx="3" fill="url(#esmTrunk)" />

        {/* Bottom Tier */}
        <path
          d="M60 72 L104 128 Q60 136 16 128 Z"
          fill="url(#esmTreePine)"
          stroke="url(#esmTreeEdge)"
          strokeWidth="1.2"
        />

        {/* Middle Tier */}
        <path
          d="M60 46 L94 98 Q60 105 26 98 Z"
          fill="url(#esmTreePine)"
          stroke="url(#esmTreeEdge)"
          strokeWidth="1.2"
        />

        {/* Top Tier */}
        <path
          d="M60 22 L84 68 Q60 74 36 68 Z"
          fill="url(#esmTreePine)"
          stroke="url(#esmTreeEdge)"
          strokeWidth="1.2"
        />

        {/* Subtle golden garland arcs */}
        <path
          d="M42 63 Q60 71 78 62"
          stroke="#fde68a"
          strokeOpacity="0.55"
          strokeWidth="1.3"
          strokeDasharray="3 3"
          strokeLinecap="round"
        />
        <path
          d="M32 92 Q60 103 88 91"
          stroke="#ff75b5"
          strokeOpacity="0.55"
          strokeWidth="1.3"
          strokeDasharray="3 3"
          strokeLinecap="round"
        />
        <path
          d="M23 121 Q60 133 97 120"
          stroke="#fde68a"
          strokeOpacity="0.5"
          strokeWidth="1.3"
          strokeDasharray="3 3"
          strokeLinecap="round"
        />

        {/* Twinkling Tree Ornaments & Micro LEDs */}
        {[
          { cx: 52, cy: 52, r: 3.1, fill: '#ff2a7a', delay: '0s' },
          { cx: 68, cy: 58, r: 2.8, fill: '#fde68a', delay: '0.4s' },
          { cx: 58, cy: 66, r: 2.3, fill: '#e0f2fe', delay: '0.8s' },
          { cx: 43, cy: 84, r: 3.3, fill: '#fde68a', delay: '0.2s' },
          { cx: 62, cy: 80, r: 3.0, fill: '#ff2a7a', delay: '1.1s' },
          { cx: 77, cy: 88, r: 3.2, fill: '#c084fc', delay: '0.6s' },
          { cx: 51, cy: 96, r: 2.4, fill: '#e0f2fe', delay: '1.4s' },
          { cx: 34, cy: 114, r: 3.5, fill: '#ff2a7a', delay: '0.5s' },
          { cx: 54, cy: 112, r: 3.2, fill: '#fde68a', delay: '1.0s' },
          { cx: 72, cy: 116, r: 3.4, fill: '#ff75b5', delay: '0.3s' },
          { cx: 88, cy: 120, r: 3.0, fill: '#fde68a', delay: '1.2s' },
          { cx: 44, cy: 124, r: 2.5, fill: '#e0f2fe', delay: '0.7s' },
        ].map((b, idx) => (
          <circle
            key={idx}
            cx={b.cx}
            cy={b.cy}
            r={b.r}
            fill={b.fill}
            style={{
              filter: `drop-shadow(0 0 6px ${b.fill})`,
              animationDelay: b.delay,
            }}
            className="esmora-fairy-bulb"
          />
        ))}

        {/* Shining Golden Star Topper */}
        <path
          d="M60 4 L63.2 12.6 L72.4 13.1 L65.2 18.8 L67.6 27.6 L60 22.6 L52.4 27.6 L54.8 18.8 L47.6 13.1 L56.8 12.6 Z"
          fill="#fde68a"
          style={{
            filter: 'drop-shadow(0 0 10px rgba(253,230,138,0.95))',
          }}
        />
      </svg>
    </div>
  );
}
