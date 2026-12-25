import { useEffect, useRef } from 'react';
import { useInView } from 'framer-motion';

interface ScrambleTextProps {
  text: string;
  className?: string;
}

const GLYPHS = '01ABCDEF/#*+<>[]';

// Zero React Re-Renders during scroll: updates textContent directly via rAF!
export function ScrambleText({ text, className = '' }: ScrambleTextProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const displayRef = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });

  useEffect(() => {
    const node = displayRef.current;
    if (!node) return;
    node.textContent = text;

    if (!isInView) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let frame = 0;
    const totalFrames = 14;
    let lastStep = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      if (now - lastStep >= 26) {
        lastStep = now;
        frame++;
        if (frame >= totalFrames) {
          node.textContent = text;
          return;
        }
        const revealCount = Math.floor((frame / totalFrames) * text.length);
        let out = '';
        for (let i = 0; i < text.length; i++) {
          const ch = text[i];
          out += ch === ' ' || i < revealCount ? ch : GLYPHS[(i + frame) % GLYPHS.length];
        }
        node.textContent = out;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      node.textContent = text;
    };
  }, [isInView, text]);

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span ref={displayRef} aria-hidden="true">
        {text}
      </span>
    </span>
  );
}
