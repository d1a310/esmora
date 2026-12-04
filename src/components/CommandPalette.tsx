import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Command,
  ExternalLink,
  Globe,
  Layers,
  Play,
  Search,
  Send,
  Terminal,
  X,
} from 'lucide-react';
import type { Language } from '../data/esmoraData';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  lang: Language;
  onToggleLang: (lang: Language) => void;
  onReplayIntro: () => void;
}

export function CommandPalette({
  open,
  onClose,
  lang,
  onToggleLang,
  onReplayIntro,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const actions =
    lang === 'tr'
      ? [
          {
            id: 'proj-twins',
            label: 'TwinsLED Canlı Siteyi Ziyaret Et (twinsled.com.tr)',
            tag: '01 / WEB',
            icon: ExternalLink,
            run: () => {
              window.open('https://www.twinsled.com.tr', '_blank', 'noopener,noreferrer');
              onClose();
            },
          },
          {
            id: 'proj-coffee',
            label: 'Chetrefyl Coffee Canlı Siteyi Ziyaret Et',
            tag: '02 / WEB',
            icon: ExternalLink,
            run: () => {
              window.open(
                'https://chetrefyl-coffee-m93q.vercel.app/',
                '_blank',
                'noopener,noreferrer'
              );
              onClose();
            },
          },
          {
            id: 'proj-business',
            label: 'Business System Bulut SaaS Panelini Aç',
            tag: '03 / SAAS',
            icon: ExternalLink,
            run: () => {
              window.open(
                'https://business-system-9n30.onrender.com/',
                '_blank',
                'noopener,noreferrer'
              );
              onClose();
            },
          },
          {
            id: 'sec-cap',
            label: 'Uzmanlık Alanları (Web • Mobil • SaaS)',
            tag: 'BÖLÜM 02',
            icon: Layers,
            run: () => {
              window.location.hash = '#capabilities';
              onClose();
            },
          },
          {
            id: 'sec-up',
            label: 'Gelecek Projeler & Yol Haritası',
            tag: 'BÖLÜM 04',
            icon: Globe,
            run: () => {
              window.location.hash = '#upcoming';
              onClose();
            },
          },
          {
            id: 'sec-contact',
            label: 'Yeni Proje Başlat / İletişim',
            tag: 'AKSİYON',
            icon: Send,
            run: () => {
              window.location.hash = '#contact';
              onClose();
            },
          },
          {
            id: 'replay',
            label: 'Açılış Sahnesini Tekrar Çalıştır',
            tag: 'INTRO',
            icon: Play,
            run: () => {
              onClose();
              onReplayIntro();
            },
          },
          {
            id: 'lang',
            label: 'Dili İngilizceye Çevir (Switch to EN)',
            tag: 'TR → EN',
            icon: Terminal,
            run: () => {
              onToggleLang('en');
              onClose();
            },
          },
        ]
      : [
          {
            id: 'proj-twins',
            label: 'Visit TwinsLED Live Website (twinsled.com.tr)',
            tag: '01 / WEB',
            icon: ExternalLink,
            run: () => {
              window.open('https://www.twinsled.com.tr', '_blank', 'noopener,noreferrer');
              onClose();
            },
          },
          {
            id: 'proj-coffee',
            label: 'Visit Chetrefyl Coffee Live Website',
            tag: '02 / WEB',
            icon: ExternalLink,
            run: () => {
              window.open(
                'https://chetrefyl-coffee-m93q.vercel.app/',
                '_blank',
                'noopener,noreferrer'
              );
              onClose();
            },
          },
          {
            id: 'proj-business',
            label: 'Open Business System Cloud SaaS Platform',
            tag: '03 / SAAS',
            icon: ExternalLink,
            run: () => {
              window.open(
                'https://business-system-9n30.onrender.com/',
                '_blank',
                'noopener,noreferrer'
              );
              onClose();
            },
          },
          {
            id: 'sec-cap',
            label: 'Core Expertise (Web • Mobile • SaaS)',
            tag: 'SEC 02',
            icon: Layers,
            run: () => {
              window.location.hash = '#capabilities';
              onClose();
            },
          },
          {
            id: 'sec-up',
            label: 'Upcoming Pipeline & Roadmap',
            tag: 'SEC 04',
            icon: Globe,
            run: () => {
              window.location.hash = '#upcoming';
              onClose();
            },
          },
          {
            id: 'sec-contact',
            label: 'Start a Project / Contact Studio',
            tag: 'ACTION',
            icon: Send,
            run: () => {
              window.location.hash = '#contact';
              onClose();
            },
          },
          {
            id: 'replay',
            label: 'Replay Intro Sequence',
            tag: 'INTRO',
            icon: Play,
            run: () => {
              onClose();
              onReplayIntro();
            },
          },
          {
            id: 'lang',
            label: 'Switch Language to Turkish (EN → TR)',
            tag: 'EN → TR',
            icon: Terminal,
            run: () => {
              onToggleLang('tr');
              onClose();
            },
          },
        ];

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[110] flex items-start justify-center bg-black/80 px-4 pt-24 backdrop-blur-md sm:pt-32"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden border border-white/15 bg-[#0a0a0e] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Search className="h-4 w-4 text-zinc-400" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  lang === 'tr'
                    ? 'Komut veya proje ara...'
                    : 'Search commands or projects...'
                }
                className="flex-1 bg-transparent font-mono text-xs text-white placeholder-zinc-500 outline-none sm:text-sm"
              />
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer border border-white/12 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-zinc-400 hover:text-white"
              >
                ESC
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="cursor-pointer text-zinc-400 hover:text-white sm:hidden"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-80 divide-y divide-white/[0.05] overflow-y-auto">
              {filtered.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={item.run}
                    className="group flex w-full cursor-pointer items-center justify-between px-4 py-3.5 text-left transition-colors hover:bg-white/[0.04]"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="h-4 w-4 text-zinc-400 transition-colors group-hover:text-[#e598b8]" />
                      <span className="text-xs font-medium text-zinc-200 group-hover:text-white sm:text-sm">
                        {item.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="border border-white/10 bg-[#070709] px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                        {item.tag}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between border-t border-white/10 bg-[#070709] px-4 py-2 font-mono text-[10px] text-zinc-500">
              <span className="flex items-center gap-1.5">
                <Command className="h-3 w-3 text-[#e598b8]" />
                <span>ESMORA QUICK INDEX</span>
              </span>
              <span>⌘K / CTRL+K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
