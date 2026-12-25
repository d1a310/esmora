import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';
import type { SiteContent } from '../data/esmoraData';

interface FaqSectionProps {
  section: SiteContent['faqSection'];
}

export function FaqSection({ section }: FaqSectionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative z-10 overflow-x-clip border-t border-[var(--hairline)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div>
          <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[var(--accent-ink)] uppercase">
            {section.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-[var(--ink-primary)] sm:text-4xl lg:text-5xl">
            {section.title}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
            {section.subtitle}
          </p>
        </div>

        <div className="mt-10 divide-y divide-[var(--hairline)] border-y border-[var(--hairline)] sm:mt-14">
          {section.items.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.code}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => {
                    soundEngine.playClick();
                    setOpenIdx(isOpen ? null : idx);
                  }}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left"
                >
                  <div className="flex items-start gap-3.5 sm:items-center sm:gap-5">
                    <span className="mt-0.5 shrink-0 font-mono text-xs font-semibold text-[var(--accent)] sm:mt-0">
                      {item.code}
                    </span>
                    <span className="font-display text-sm font-bold text-[var(--ink-primary)] sm:text-base lg:text-lg">
                      {item.question}
                    </span>
                  </div>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                      isOpen
                        ? 'rotate-45 border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                        : 'border-[var(--hairline)] text-[var(--ink-secondary)]'
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-5 pl-8 text-sm leading-relaxed text-[var(--ink-secondary)] sm:pl-11">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
