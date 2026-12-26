/**
 * Luxury Photorealistic Glass & Metallic Hanging New Year Ornaments
 * Pure vector studio lighting (multi-stop specular reflections, rim light,
 * ribbed gold crown caps & suspension rings). Zero image bloat, 60 FPS GPU sway.
 */

interface OrnamentSpec {
  id: string;
  posClass: string;
  stringH: number;
  kind: 'bauble' | 'teardrop' | 'faceted-star';
  sizeClass: string;
  cLight: string;
  cMid: string;
  cDeep: string;
  cRim: string;
  band?: boolean;
  delay: string;
  duration: string;
  mobileShow: boolean;
}

const ORNAMENTS: OrnamentSpec[] = [
  {
    id: 'l-rose',
    posClass: 'left-6 sm:left-9',
    stringH: 26,
    kind: 'bauble',
    sizeClass: 'h-7 w-7 sm:h-8 sm:w-8',
    cLight: '#ffe4f2',
    cMid: '#e11d74',
    cDeep: '#38051e',
    cRim: '#ff75b5',
    band: true,
    delay: '0s',
    duration: '5.2s',
    mobileShow: true,
  },
  {
    id: 'l-drop',
    posClass: 'left-15 sm:left-22',
    stringH: 40,
    kind: 'teardrop',
    sizeClass: 'h-8 w-5 sm:h-9 sm:w-6',
    cLight: '#fffbeb',
    cMid: '#d97706',
    cDeep: '#3b1c04',
    cRim: '#fde68a',
    delay: '0.8s',
    duration: '5.9s',
    mobileShow: true,
  },
  {
    id: 'l-pearl',
    posClass: 'left-34 hidden md:flex',
    stringH: 22,
    kind: 'bauble',
    sizeClass: 'h-6 w-6 sm:h-7 sm:w-7',
    cLight: '#ffffff',
    cMid: '#94a3b8',
    cDeep: '#1e1b2e',
    cRim: '#e2e8f0',
    delay: '1.5s',
    duration: '4.9s',
    mobileShow: false,
  },
  {
    id: 'l-star',
    posClass: 'left-48 hidden xl:flex',
    stringH: 34,
    kind: 'faceted-star',
    sizeClass: 'h-6 w-6',
    cLight: '#fffbeb',
    cMid: '#f59e0b',
    cDeep: '#78350f',
    cRim: '#fde68a',
    delay: '0.4s',
    duration: '5.6s',
    mobileShow: false,
  },
  {
    id: 'r-star',
    posClass: 'right-48 hidden xl:flex',
    stringH: 30,
    kind: 'faceted-star',
    sizeClass: 'h-6 w-6',
    cLight: '#fffbeb',
    cMid: '#f59e0b',
    cDeep: '#78350f',
    cRim: '#fde68a',
    delay: '1.1s',
    duration: '5.4s',
    mobileShow: false,
  },
  {
    id: 'r-amethyst',
    posClass: 'right-34 hidden md:flex',
    stringH: 24,
    kind: 'bauble',
    sizeClass: 'h-6 w-6 sm:h-7 sm:w-7',
    cLight: '#f3e8ff',
    cMid: '#9333ea',
    cDeep: '#240842',
    cRim: '#d8b4fe',
    band: true,
    delay: '0.5s',
    duration: '5.0s',
    mobileShow: false,
  },
  {
    id: 'r-drop',
    posClass: 'right-15 sm:right-22',
    stringH: 38,
    kind: 'teardrop',
    sizeClass: 'h-8 w-5 sm:h-9 sm:w-6',
    cLight: '#ffe4f2',
    cMid: '#ff2a7a',
    cDeep: '#3a0620',
    cRim: '#ff9ec8',
    delay: '1.3s',
    duration: '5.7s',
    mobileShow: true,
  },
  {
    id: 'r-gold',
    posClass: 'right-6 sm:right-9',
    stringH: 25,
    kind: 'bauble',
    sizeClass: 'h-7 w-7 sm:h-8 sm:w-8',
    cLight: '#fffbeb',
    cMid: '#eab308',
    cDeep: '#422006',
    cRim: '#fef08a',
    band: true,
    delay: '0.2s',
    duration: '4.8s',
    mobileShow: true,
  },
];

function RealisticBauble({ o }: { o: OrnamentSpec }) {
  return (
    <svg
      viewBox="0 0 40 48"
      className={o.sizeClass}
      style={{
        filter: `drop-shadow(0 6px 10px rgba(0,0,0,0.55)) drop-shadow(0 0 10px ${o.cRim}55)`,
      }}
    >
      <defs>
        <radialGradient id={`sphere-${o.id}`} cx="34%" cy="28%" r="68%" fx="28%" fy="22%">
          <stop offset="0%" stopColor={o.cLight} />
          <stop offset="28%" stopColor={o.cMid} />
          <stop offset="76%" stopColor={o.cDeep} />
          <stop offset="100%" stopColor={o.cRim} stopOpacity="0.9" />
        </radialGradient>
        <linearGradient id={`cap-${o.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#92400e" />
          <stop offset="35%" stopColor="#fef3c7" />
          <stop offset="65%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
        <linearGradient id={`band-${o.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.08)" />
          <stop offset="45%" stopColor="rgba(254,243,199,0.68)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.08)" />
        </linearGradient>
      </defs>

      {/* Gold Suspension Ring */}
      <circle
        cx="20"
        cy="4"
        r="2.6"
        fill="none"
        stroke={`url(#cap-${o.id})`}
        strokeWidth="1.35"
      />
      {/* Ribbed Metallic Crown Cap */}
      <path
        d="M15.6 11.5 L16.6 6.8 Q20 5.8 23.4 6.8 L24.4 11.5 Z"
        fill={`url(#cap-${o.id})`}
      />
      <rect x="15" y="10.8" width="10" height="1.8" rx="0.9" fill="#fde68a" opacity="0.85" />

      {/* Main 3D Glass Sphere */}
      <circle cx="20" cy="28" r="16.5" fill={`url(#sphere-${o.id})`} />

      {/* Delicate Satin Equator Band */}
      {o.band && (
        <path
          d="M4.2 27.2 Q20 33.5 35.8 27.2"
          fill="none"
          stroke={`url(#band-${o.id})`}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      )}

      {/* Primary Studio Softbox Window Reflection */}
      <ellipse
        cx="13.5"
        cy="20.5"
        rx="4.6"
        ry="2.5"
        transform="rotate(-32 13.5 20.5)"
        fill="rgba(255,255,255,0.78)"
      />
      {/* Secondary Pinpoint Specular Glint */}
      <circle cx="11.2" cy="25.2" r="1.2" fill="rgba(255,255,255,0.62)" />

      {/* Crisp Bottom Rim Bounce Light */}
      <path
        d="M11.5 39.2 Q20 44.2 29.8 38.5"
        fill="none"
        stroke={o.cRim}
        strokeOpacity="0.6"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function RealisticTeardrop({ o }: { o: OrnamentSpec }) {
  return (
    <svg
      viewBox="0 0 32 52"
      className={o.sizeClass}
      style={{
        filter: `drop-shadow(0 6px 10px rgba(0,0,0,0.55)) drop-shadow(0 0 9px ${o.cRim}55)`,
      }}
    >
      <defs>
        <radialGradient id={`drop-${o.id}`} cx="36%" cy="32%" r="70%">
          <stop offset="0%" stopColor={o.cLight} />
          <stop offset="32%" stopColor={o.cMid} />
          <stop offset="82%" stopColor={o.cDeep} />
          <stop offset="100%" stopColor={o.cRim} stopOpacity="0.88" />
        </radialGradient>
        <linearGradient id={`dcap-${o.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#92400e" />
          <stop offset="40%" stopColor="#fef3c7" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
      </defs>

      {/* Ring & Crown */}
      <circle cx="16" cy="3.8" r="2.2" fill="none" stroke={`url(#dcap-${o.id})`} strokeWidth="1.2" />
      <path d="M12.6 10.5 L13.5 6.3 Q16 5.6 18.5 6.3 L19.4 10.5 Z" fill={`url(#dcap-${o.id})`} />

      {/* Sculpted Glass Finial Teardrop */}
      <path
        d="M16 10 C22.5 15.5, 27 23.5, 25.5 31.5 C24.3 38.2, 18.8 43.2, 16 49.5 C13.2 43.2, 7.7 38.2, 6.5 31.5 C5 23.5, 9.5 15.5, 16 10 Z"
        fill={`url(#drop-${o.id})`}
      />

      {/* Curved Glass Highlight */}
      <path
        d="M11.8 18.5 C9.4 23.5, 9.2 29.2, 11.4 34.5"
        fill="none"
        stroke="rgba(255,255,255,0.72)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="12.8" cy="15.5" r="1.1" fill="rgba(255,255,255,0.85)" />
    </svg>
  );
}

function RealisticFacetedStar({ o }: { o: OrnamentSpec }) {
  return (
    <svg
      viewBox="0 0 40 46"
      className={o.sizeClass}
      style={{
        filter: 'drop-shadow(0 5px 9px rgba(0,0,0,0.5)) drop-shadow(0 0 10px rgba(253,230,138,0.65))',
      }}
    >
      <defs>
        <linearGradient id={`star-lit-${o.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fffbeb" />
          <stop offset="50%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
        <linearGradient id={`star-shd-${o.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#b45309" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>
      </defs>

      {/* Top Loop */}
      <circle cx="20" cy="4" r="2.2" fill="none" stroke="#fde68a" strokeWidth="1.2" />

      {/* 3D Beveled Star Base */}
      <polygon
        points="20,7 24.4,17.2 35.4,18.2 27.1,25.4 29.6,36.2 20,30.5 10.4,36.2 12.9,25.4 4.6,18.2 15.6,17.2"
        fill={`url(#star-lit-${o.id})`}
      />
      {/* Shadow Facets for Authentic 3D Metallic Depth */}
      <polygon points="20,22 20,7 24.4,17.2" fill="#ffffff" opacity="0.55" />
      <polygon points="20,22 35.4,18.2 27.1,25.4" fill={`url(#star-shd-${o.id})`} opacity="0.45" />
      <polygon points="20,22 29.6,36.2 20,30.5" fill={`url(#star-shd-${o.id})`} opacity="0.55" />
      <polygon points="20,22 10.4,36.2 12.9,25.4" fill="#fef3c7" opacity="0.28" />
    </svg>
  );
}

export function NavbarHangingOrnaments() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-full z-30 overflow-visible"
    >
      {ORNAMENTS.map((o) => (
        <div
          key={o.id}
          style={{
            animationDelay: o.delay,
            animationDuration: o.duration,
          }}
          className={`esmora-ornament-sway absolute top-0 flex-col items-center ${
            o.mobileShow ? 'flex' : 'hidden'
          } ${o.posClass}`}
        >
          {/* Tiny Metallic Anchor Bead */}
          <span className="h-[3px] w-[3px] rounded-full bg-amber-200/90" />

          {/* Fine Gold-Silk Suspension Cord */}
          <span
            style={{ height: `${o.stringH}px` }}
            className="w-[1px] bg-gradient-to-b from-amber-200/75 via-white/30 to-amber-300/85"
          />

          {/* Photorealistic Ornament */}
          <div className="-mt-[2px]">
            {o.kind === 'bauble' && <RealisticBauble o={o} />}
            {o.kind === 'teardrop' && <RealisticTeardrop o={o} />}
            {o.kind === 'faceted-star' && <RealisticFacetedStar o={o} />}
          </div>
        </div>
      ))}
    </div>
  );
}
