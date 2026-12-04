import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

interface ScrambleTextProps {
  text: string;
  className?: string;
}

const GLYPHS = '01ABCDEF/#*+<>[]';

export function ScrambleText({ text, className = '' }: ScrambleTextProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (!isInView) return;

    let frame = 0;
    const totalFrames = 18;
    const interval = window.setInterval(() => {
      frame++;
      const revealCount = Math.floor((frame / totalFrames) * text.length);
      const next = text
        .split('')
        .map((ch, idx) => {
          if (ch === ' ' || idx < revealCount) return ch;
          return GLYPHS[(idx + frame) % GLYPHS.length];
        })
        .join('');

      setDisplay(next);
      if (frame >= totalFrames) {
        setDisplay(text);
        window.clearInterval(interval);
      }
    }, 24);

    return () => window.clearInterval(interval);
  }, [isInView, text]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
