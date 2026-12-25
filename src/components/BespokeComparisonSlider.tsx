import { useCallback, useRef } from 'react';
import type { PointerEvent } from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  Check,
  Gauge,
  MoveHorizontal,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import { ScrambleText } from './ScrambleText';
import { soundEngine } from '../utils/soundEngine';
import type { Language } from '../data/esmoraData';

interface BespokeComparisonSliderProps {
  lang: Language;
}

export function BespokeComparisonSlider({ lang }: BespokeComparisonSliderProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const clipLayerRef = useRef<HTMLDivElement | null>(null);
  const dividerRef = useRef<HTMLDivElement | null>(null);
  const rangeRef = useRef<HTMLInputElement | null>(null);
  const draggingRef = useRef(false);

  // Zero React Re-Renders on drag -> locked 120 FPS on phones & 4K screens!
  const applyPercent = useCallback((rawPercent: number) => {
    const clamped = Math.max(8, Math.min(92, rawPercent));
    if (clipLayerRef.current) {
      clipLayerRef.current.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
    }
    if (dividerRef.current) {
      dividerRef.current.style.left = `${clamped}%`;
    }
    if (rangeRef.current) {
      rangeRef.current.value = String(Math.round(clamped));
    }
  }, []);

  const updateFromClientX = useCallback(
    (clientX: number) => {
      const el = stageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      applyPercent(((clientX - rect.left) / rect.width) * 100);
    },
    [applyPercent]
  );

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const copy =
    lang === 'tr'
      ? {
          eyebrow: 'CANLI MİMARİ KARŞILAŞTIRMA',
          title: 'Sıradan Hazır Şablon vs ESMORA Özel Mühendisliği',
          subtitle:
            'Ortadaki lazer ayırıcıyı parmağınızla veya farenizle sağa-sola kaydırın; standart bir ajans şablonu ile sıfırdan tasarlanan Esmora mimarisi arasındaki farkı anında görün.',
          leftBadge: 'SIRADAN ŞABLON',
          rightBadge: 'ESMORA ÖZEL MİMARİ',
          leftTitle: 'Hazır Tema #402',
          leftDesc:
            'Her sektörde aynı görünen kopyala-yapıştır düzen, gereksiz eklentiler ve yavaş açılış.',
          leftPoints: [
            '3.8sn yavaş ilk yükleme & düşük SEO',
            'Yüzlerce markayla aynı jenerik tasarım',
            'Mobilde kayan, hantal ve ağır arayüz',
          ],
          rightTitle: 'Markanıza Özel 3D & Edge Mimari',
          rightDesc:
            'Sıfırdan tasarlanan özgün kimlik, 60 FPS akıcılık ve dönüşüm odaklı mühendislik.',
          rightPoints: [
            'Edge CDN ile ultra hızlı açılış & teknik SEO',
            'Sadece markanıza ait özgün görsel dünya',
            'Telefon, tablet ve PC’de kusursuz deneyim',
          ],
          dragHint: 'KAYDIRARAK KARŞILAŞTIR',
          presets: [
            { label: 'Şablonu Gör', val: 84 },
            { label: '50 / 50', val: 50 },
            { label: 'ESMORA’yı Gör', val: 16 },
          ],
        }
      : {
          eyebrow: 'LIVE ARCHITECTURE COMPARISON',
          title: 'Generic Agency Template vs ESMORA Bespoke Craft',
          subtitle:
            'Drag the plasma divider left or right with your finger or mouse to compare a recycled template against a ground-up Esmora digital flagship.',
          leftBadge: 'GENERIC TEMPLATE',
          rightBadge: 'ESMORA BESPOKE',
          leftTitle: 'Cookie-Cutter Theme #402',
          leftDesc:
            'Recycled layouts shared by hundreds of sites, bloated plugins, and sluggish rendering.',
          leftPoints: [
            '3.8s slow load time & weak SEO',
            'Identical look across unrelated brands',
            'Cramped, janky mobile experience',
          ],
          rightTitle: 'Custom 3D & Edge Architecture',
          rightDesc:
            'Zero-template visual identity engineered for 60fps fluidity and high conversion.',
          rightPoints: [
            'Edge CDN fast delivery & prerendered SEO',
            'Unmistakable brand-exclusive design system',
            'Identical flagship polish on mobile & desktop',
          ],
          dragHint: 'DRAG TO COMPARE',
          presets: [
            { label: 'Inspect Template', val: 84 },
            { label: '50 / 50', val: 50 },
            { label: 'Inspect ESMORA', val: 16 },
          ],
        };

  return (
    <section className="esmora-section-defer relative z-10 overflow-x-clip py-16 sm:py-24">
      <div className="esmora-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="esmora-holo inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-xs font-semibold tracking-wider text-[#ff75b5]">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#ff2a7a]" />
            <ScrambleText text={copy.eyebrow} />
          </span>
          <h2 className="esmora-chrome-text mt-4 font-display text-2xl font-bold sm:text-4xl lg:text-5xl">
            {copy.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base">
            {copy.subtitle}
          </p>
        </motion.div>

        {/* Interactive Split Stage */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mt-10 max-w-5xl 2xl:max-w-6xl"
        >
          <div
            ref={stageRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            className="esmora-holo relative min-h-[470px] w-full cursor-ew-resize select-none overflow-hidden rounded-3xl touch-none focus-within:ring-2 focus-within:ring-[#ff2a7a] focus-within:ring-offset-2 focus-within:ring-offset-[#040208] sm:h-[430px] sm:min-h-[430px]"
          >
            {/* BASE LAYER (RIGHT SIDE): ESMORA BESPOKE ARCHITECTURE */}
            <div className="esmora-compare-bespoke absolute inset-0 flex flex-col justify-between bg-[radial-gradient(circle_at_75%_25%,rgba(255,42,122,0.22),rgba(10,5,20,0.96)_62%)] p-5 sm:p-9">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <img
                    src="/esmora-e-sm.webp"
                    alt="ESMORA"
                    className="h-7 w-7 object-contain"
                  />
                  <span className="font-display text-sm font-bold tracking-[0.18em] text-white">
                    ESM<span className="text-[#ff2a7a]">O</span>RA
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ff2a7a]/50 bg-[#ff2a7a]/15 px-3 py-1 font-mono text-[10px] font-bold tracking-wider text-pink-200">
                  <Sparkles className="h-3 w-3 text-[#ff2a7a]" />
                  <span>{copy.rightBadge}</span>
                </span>
              </div>

              <div className="grid items-center gap-6 sm:grid-cols-12">
                <div className="sm:col-span-7">
                  <div className="font-mono text-[10px] tracking-[0.2em] text-[#ff75b5] uppercase">
                    0% TEMPLATE // 100% BESPOKE
                  </div>
                  <h3 className="esmora-chrome-text mt-2 font-display text-xl font-bold sm:text-3xl">
                    {copy.rightTitle}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-white/75 sm:text-sm">
                    {copy.rightDesc}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {copy.rightPoints.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-center gap-2 text-xs font-medium text-white/90 sm:text-sm"
                      >
                        <span className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
                          <Check className="h-3 w-3" />
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="hidden sm:col-span-5 sm:flex sm:flex-col sm:gap-3">
                  <div className="rounded-2xl border border-[#ff2a7a]/35 bg-black/55 p-4">
                    <div className="flex items-center justify-between font-mono text-[10px] text-white/75">
                      <span>CORE WEB VITALS TARGET</span>
                      <Gauge className="h-3.5 w-3.5 text-emerald-400" />
                    </div>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="font-display text-3xl font-bold text-emerald-400">
                        95+
                      </span>
                      <span className="font-mono text-xs text-white/65">EDGE SEO</span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div className="h-full w-[96%] rounded-full bg-gradient-to-r from-[#ff2a7a] to-emerald-400" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5 font-mono text-[10px]">
                    <div className="rounded-xl border border-white/10 bg-black/50 p-3">
                      <div className="text-white/65">RENDER</div>
                      <div className="mt-1 text-sm font-bold text-white">PRERENDER</div>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-black/50 p-3">
                      <div className="text-white/65">MOTION</div>
                      <div className="mt-1 text-sm font-bold text-[#ff75b5]">GPU 60+</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] text-white/55">
                <span>WEB • iOS &amp; ANDROID • SAAS</span>
                <span className="text-emerald-400">● PRODUCTION READY</span>
              </div>
            </div>

            {/* TOP CLIPPED LAYER (LEFT SIDE): GENERIC TEMPLATE */}
            <div
              ref={clipLayerRef}
              style={{ clipPath: 'inset(0 46% 0 0)', willChange: 'clip-path' }}
              className="esmora-compare-generic pointer-events-none absolute inset-0 flex flex-col justify-between bg-[#16161a] p-5 text-zinc-400 sm:p-9"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded bg-zinc-700" />
                  <span className="font-sans text-xs font-semibold text-zinc-400">
                    GenericTheme_v1
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded border border-zinc-700 bg-zinc-800 px-2.5 py-1 font-mono text-[10px] text-zinc-400">
                  <AlertTriangle className="h-3 w-3 text-amber-500/80" />
                  <span>{copy.leftBadge}</span>
                </span>
              </div>

              <div className="grid items-center gap-6 sm:grid-cols-12">
                <div className="sm:col-span-7">
                  <div className="font-mono text-[10px] tracking-widest text-zinc-500 uppercase">
                    WORDPRESS / READY THEME
                  </div>
                  <h3 className="mt-2 font-sans text-xl font-bold text-zinc-300 sm:text-3xl">
                    {copy.leftTitle}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-500 sm:text-sm">
                    {copy.leftDesc}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {copy.leftPoints.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-center gap-2 text-xs text-zinc-400 sm:text-sm"
                      >
                        <span className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-red-500/15 text-red-400">
                          <X className="h-3 w-3" />
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="hidden sm:col-span-5 sm:flex sm:flex-col sm:gap-3">
                  <div className="rounded-xl border border-zinc-800 bg-zinc-900/90 p-4">
                    <div className="font-mono text-[10px] text-zinc-500">
                      PERFORMANCE SCORE
                    </div>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="font-sans text-3xl font-bold text-amber-500/80">
                        54
                      </span>
                      <span className="font-mono text-xs text-zinc-600">/ 100</span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                      <div className="h-full w-[54%] rounded-full bg-amber-500/70" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5 font-mono text-[10px]">
                    <div className="rounded-xl border border-zinc-800 bg-zinc-900/80 p-3">
                      <div className="text-zinc-600">LOAD</div>
                      <div className="mt-1 text-sm font-bold text-red-400/80">3.8s</div>
                    </div>
                    <div className="rounded-xl border border-zinc-800 bg-zinc-900/80 p-3">
                      <div className="text-zinc-600">STYLE</div>
                      <div className="mt-1 text-sm font-bold text-zinc-500">CLONE</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-zinc-800 pt-3 font-mono text-[10px] text-zinc-600">
                <span>RECYCLED LAYOUT</span>
                <span>42 PLUGINS LOADED</span>
              </div>
            </div>

            {/* GLOWING PLASMA DIVIDER LINE + DRAG KNOB */}
            <div
              ref={dividerRef}
              style={{ left: '54%', willChange: 'left' }}
              className="pointer-events-none absolute inset-y-0 z-20 w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#ff2a7a] via-white to-[#9333ea] shadow-[0_0_24px_#ff2a7a]"
            >
              <div
                data-brand-solid
                className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-gradient-to-br from-[#ff2a7a] to-[#9333ea] text-white shadow-[0_0_28px_rgba(255,42,122,0.8)]"
              >
                <MoveHorizontal className="h-5 w-5" />
              </div>
            </div>

            {/* Accessible Keyboard Range Input Overlay */}
            <input
              ref={rangeRef}
              type="range"
              min={8}
              max={92}
              defaultValue={54}
              aria-label={copy.dragHint}
              onChange={(e) => applyPercent(Number(e.target.value))}
              className="sr-only"
            />
          </div>

          {/* Quick 1-Tap Presets + Hint */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-[10px] tracking-[0.2em] text-white/45 uppercase">
              ↔ {copy.dragHint}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {copy.presets.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    applyPercent(p.val);
                  }}
                  className="min-h-[34px] cursor-pointer rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1 font-mono text-[10.5px] font-medium text-white/75 transition-colors hover:border-[#ff2a7a]/60 hover:text-white"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
