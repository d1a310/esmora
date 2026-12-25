import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Bot,
  Command,
  Copy,
  ExternalLink,
  Globe,
  HelpCircle,
  Layers,
  Moon,
  Play,
  Search,
  Send,
  Sparkles,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import { SEO_SERVICE_PAGES } from '../data/seoPages';
import { soundEngine } from '../utils/soundEngine';
import type { ThemeMode } from '../utils/theme';
import type { Language } from '../data/esmoraData';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  lang: Language;
  onToggleLang: (lang: Language) => void;
  theme: ThemeMode;
  onToggleTheme: (next?: ThemeMode) => void;
  onReplayIntro: () => void;
  onOpenAi?: () => void;
  onNavigate?: (path: string) => void;
}

export function CommandPalette({
  open,
  onClose,
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  onReplayIntro,
  onOpenAi,
  onNavigate,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  const jumpToSection = (hash: string) => {
    const id = hash.replace(/^#/, '');
    onClose();
    if (id !== 'contact' && window.location.pathname !== '/' && onNavigate) {
      onNavigate('/');
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.hash = hash;
    }
  };

  const serviceActions = SEO_SERVICE_PAGES.map((sp) => ({
    id: `svc-${sp.slug}`,
    label: lang === 'tr' ? `Hizmet: ${sp.navLabel}` : `Service: ${sp.navLabel}`,
    tag: `SAYFA ${sp.code}`,
    icon: Sparkles,
    run: () => {
      onClose();
      if (onNavigate) {
        onNavigate(sp.path);
      } else {
        window.location.href = sp.path;
      }
    },
  }));

  const actions =
    lang === 'tr'
      ? [
          {
            id: 'open-ai',
            label: 'ESMORA AI Canlı Asistanı Aç',
            tag: 'AI CHAT',
            icon: Bot,
            run: () => {
              onClose();
              onOpenAi?.();
            },
          },
          {
            id: 'proj-twins',
            label: 'TwinsLED Canlı Siteyi Ziyaret Et (twinsled.com.tr)',
            tag: '01 / CANLI',
            icon: ExternalLink,
            run: () => {
              window.open('https://www.twinsled.com.tr', '_blank', 'noopener,noreferrer');
              onClose();
            },
          },
          {
            id: 'proj-tugonx',
            label: 'TUGON-X Gaming Canlı Siteyi Ziyaret Et (tugonxgaming.com)',
            tag: '02 / CANLI',
            icon: ExternalLink,
            run: () => {
              window.open('https://www.tugonxgaming.com/', '_blank', 'noopener,noreferrer');
              onClose();
            },
          },
          {
            id: 'proj-coffee',
            label: 'Chetrefyl Coffee Canlı Demosunu Aç',
            tag: 'D-01 / DEMO',
            icon: ExternalLink,
            run: () => {
              window.open(
                'https://chetrefyl-coffee2-we1u.vercel.app/',
                '_blank',
                'noopener,noreferrer'
              );
              onClose();
            },
          },
          {
            id: 'proj-business',
            label: 'Business System Bulut SaaS Demosunu Aç',
            tag: 'D-02 / DEMO',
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
            run: () => jumpToSection('#capabilities'),
          },
          {
            id: 'sec-up',
            label: 'Gelecek Projeler & Yol Haritası',
            tag: 'BÖLÜM 04',
            icon: Globe,
            run: () => jumpToSection('#upcoming'),
          },
          {
            id: 'sec-faq',
            label: 'Sıkça Sorulan Sorular (Süreç & Mülkiyet)',
            tag: 'BÖLÜM 05',
            icon: HelpCircle,
            run: () => jumpToSection('#faq'),
          },
          {
            id: 'copy-email',
            label: 'Stüdyo E-Postasını Kopyala (esmorayazilim@gmail.com)',
            tag: 'KOPYALA',
            icon: Copy,
            run: () => {
              navigator.clipboard?.writeText('esmorayazilim@gmail.com').catch(() => {});
              onClose();
            },
          },
          {
            id: 'sec-contact',
            label: 'Yeni Proje Başlat / İletişim',
            tag: 'AKSİYON',
            icon: Send,
            run: () => jumpToSection('#contact'),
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
            id: 'theme-toggle',
            label:
              theme === 'dark'
                ? 'Gündüz Moduna Geç (Porselen Tema)'
                : 'Gece Moduna Geç (Obsidyen Tema)',
            tag: theme === 'dark' ? 'GÜNDÜZ' : 'GECE',
            icon: theme === 'dark' ? Sun : Moon,
            run: () => {
              onClose();
              onToggleTheme(theme === 'dark' ? 'light' : 'dark');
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
            id: 'open-ai',
            label: 'Open ESMORA AI Live Assistant',
            tag: 'AI CHAT',
            icon: Bot,
            run: () => {
              onClose();
              onOpenAi?.();
            },
          },
          {
            id: 'proj-twins',
            label: 'Visit TwinsLED Live Website (twinsled.com.tr)',
            tag: '01 / LIVE',
            icon: ExternalLink,
            run: () => {
              window.open('https://www.twinsled.com.tr', '_blank', 'noopener,noreferrer');
              onClose();
            },
          },
          {
            id: 'proj-tugonx',
            label: 'Visit TUGON-X Gaming Live Website (tugonxgaming.com)',
            tag: '02 / LIVE',
            icon: ExternalLink,
            run: () => {
              window.open('https://www.tugonxgaming.com/', '_blank', 'noopener,noreferrer');
              onClose();
            },
          },
          {
            id: 'proj-coffee',
            label: 'Open Chetrefyl Coffee Live Demo',
            tag: 'D-01 / DEMO',
            icon: ExternalLink,
            run: () => {
              window.open(
                'https://chetrefyl-coffee2-we1u.vercel.app/',
                '_blank',
                'noopener,noreferrer'
              );
              onClose();
            },
          },
          {
            id: 'proj-business',
            label: 'Open Business System Cloud SaaS Demo',
            tag: 'D-02 / DEMO',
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
            run: () => jumpToSection('#capabilities'),
          },
          {
            id: 'sec-up',
            label: 'Upcoming Pipeline & Roadmap',
            tag: 'SEC 04',
            icon: Globe,
            run: () => jumpToSection('#upcoming'),
          },
          {
            id: 'sec-faq',
            label: 'Frequently Asked Questions (Process & Ownership)',
            tag: 'SEC 05',
            icon: HelpCircle,
            run: () => jumpToSection('#faq'),
          },
          {
            id: 'copy-email',
            label: 'Copy Studio Email (esmorayazilim@gmail.com)',
            tag: 'COPY',
            icon: Copy,
            run: () => {
              navigator.clipboard?.writeText('esmorayazilim@gmail.com').catch(() => {});
              onClose();
            },
          },
          {
            id: 'sec-contact',
            label: 'Start a Project / Contact Studio',
            tag: 'ACTION',
            icon: Send,
            run: () => jumpToSection('#contact'),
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
            id: 'theme-toggle',
            label:
              theme === 'dark'
                ? 'Switch to Daylight Mode (Porcelain)'
                : 'Switch to Night Mode (Obsidian)',
            tag: theme === 'dark' ? 'DAY' : 'NIGHT',
            icon: theme === 'dark' ? Sun : Moon,
            run: () => {
              onClose();
              onToggleTheme(theme === 'dark' ? 'light' : 'dark');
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

  const allActions = [actions[0], ...serviceActions, ...actions.slice(1)];
  const filtered = allActions.filter((a) =>
    a.label.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (!open) {
      setQuery('');
      setActiveIndex(0);
      return;
    }
    const prevFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'input:not([disabled]), button:not([disabled]), [href]'
          )
        );
        if (focusables.length > 0) {
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length > 0 ? (prev + 1) % filtered.length : 0
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        soundEngine.playClick();
        filtered[activeIndex].run();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
      prevFocused?.focus?.();
    };
  }, [open, onClose, filtered, activeIndex]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[110] flex items-start justify-center bg-black/80 px-4 pt-20 backdrop-blur-md sm:pt-32"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="ESMORA Command Palette"
            initial={{ opacity: 0, scale: 0.97, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="esmora-holo w-full max-w-xl overflow-hidden rounded-3xl shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
              <Search className="h-4 w-4 text-[#ff75b5]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder={
                  lang === 'tr'
                    ? 'Komut veya proje ara...'
                    : 'Search commands or projects...'
                }
                className="flex-1 bg-transparent font-mono text-xs text-white placeholder-white/40 outline-none sm:text-sm"
              />
              <button
                type="button"
                onClick={onClose}
                className="hidden cursor-pointer rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-white/60 hover:text-white sm:inline-block"
              >
                ESC
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 text-white/70 hover:text-white sm:hidden"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-80 divide-y divide-white/[0.05] overflow-y-auto">
              {filtered.length === 0 ? (
                <div className="px-5 py-10 text-center font-mono text-xs text-white/45">
                  {lang === 'tr'
                    ? 'Eşleşen komut veya proje bulunamadı.'
                    : 'No matching commands or projects found.'}
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const isHighlighted = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => {
                        soundEngine.playClick();
                        item.run();
                      }}
                      className={`group flex w-full cursor-pointer items-center justify-between px-5 py-3.5 text-left transition-colors ${
                        isHighlighted ? 'bg-[#ff2a7a]/15' : 'hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3 pr-3">
                        <Icon
                          className={`h-4 w-4 shrink-0 transition-colors ${
                            isHighlighted
                              ? 'text-[#ff2a7a]'
                              : 'text-white/50 group-hover:text-[#ff75b5]'
                          }`}
                        />
                        <span className="truncate text-xs font-medium text-white/90 sm:text-sm">
                          {item.label}
                        </span>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <span className="rounded-full border border-white/12 bg-black/50 px-2.5 py-0.5 font-mono text-[10px] text-white/60">
                          {item.tag}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-white/45 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/10 bg-black/50 px-5 py-2.5 font-mono text-[10px] text-white/45">
              <span className="flex items-center gap-1.5">
                <Command className="h-3 w-3 text-[#ff2a7a]" />
                <span>ESMORA QUICK INDEX</span>
              </span>
              <span className="hidden sm:inline">↑↓ NAVIGATE • ↵ SELECT</span>
              <span className="sm:hidden">⌘K / CTRL+K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
