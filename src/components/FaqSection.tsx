import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HelpCircle, Plus } from 'lucide-react';
import { ScrambleText } from './ScrambleText';
import { soundEngine } from '../utils/soundEngine';
import type { SiteContent } from '../data/esmoraData';

interface FaqSectionProps {
  section: SiteContent['faqSection'];
}

export function FaqSection({ section }: FaqSectionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="esmora-section-defer relative z-10 overflow-x-clip py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 2xl:max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="text-center"
        >
          <span className="esmora-holo inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-xs font-semibold tracking-wider text-[#ff75b5]">
            <HelpCircle className="h-3.5 w-3.5 text-[#ff2a7a]" />
            <ScrambleText text={section.eyebrow} />
          </span>
          <h2 className="esmora-chrome-text mt-4 font-display text-3xl font-bold sm:text-4xl lg:text-5xl">
            {section.title}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
            {section.subtitle}
          </p>
        </motion.div>

        <div className="mt-10 space-y-3 sm:mt-14 sm:space-y-4">
          {section.items.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <motion.div
                key={item.code}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`esmora-holo overflow-hidden rounded-3xl transition-colors duration-300 ${
                  isOpen ? 'border-[#ff2a7a]/50' : 'hover:border-white/25'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => {
                    soundEngine.playClick();
                    setOpenIdx(isOpen ? null : idx);
                  }}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4.5 text-left sm:px-7 sm:py-5"
                >
                  <div className="flex items-start gap-3.5 sm:items-center sm:gap-4">
                    <span className="mt-0.5 shrink-0 font-mono text-[11px] font-semibold text-[#ff75b5] sm:mt-0">
                      {item.code}
                    </span>
                    <span className="font-display text-sm font-bold text-white sm:text-base lg:text-lg">
                      {item.question}
                    </span>
                  </div>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? 'rotate-45 border-[#ff2a7a] bg-[#ff2a7a]/20 text-white'
                        : 'border-white/15 bg-white/[0.04] text-white/70'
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
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-white/[0.08] px-5 pt-3.5 pb-5 text-xs leading-relaxed text-white/75 sm:px-7 sm:pt-4 sm:pb-6 sm:pl-[4.75rem] sm:text-sm">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
