import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Bot,
  Command,
  Compass,
  Copy,
  ExternalLink,
  Globe,
  HelpCircle,
  Layers,
  Moon,
  Search,
  Send,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import { SEO_SERVICE_PAGES, getServiceLocale } from '../data/seoPages';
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
        const el = document.getElementById(id);
        if (el) {
          const y = el.getBoundingClientRect().top + window.scrollY - 88;
          window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
        }
      }, 120);
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      const y = target.getBoundingClientRect().top + window.scrollY - 88;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    } else {
      window.location.hash = hash;
    }
  };

  const serviceActions = SEO_SERVICE_PAGES.map((sp) => {
    const loc = getServiceLocale(sp, lang);
    return {
      id: `svc-${sp.slug}`,
      label: lang === 'tr' ? `Hizmet: ${loc.navLabel}` : `Service: ${loc.navLabel}`,
      tag: `${lang === 'tr' ? 'SAYFA' : 'PAGE'} ${sp.code}`,
      icon: Globe,
      run: () => {
        onClose();
        if (onNavigate) {
          onNavigate(sp.path);
        } else {
          window.location.href = sp.path;
        }
      },
    };
  });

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
            label: 'TwinsLED Canlı Siteyi Aç (twinsled.com.tr)',
            tag: '01 / CANLI',
            icon: ExternalLink,
            run: () => {
              window.open('https://www.twinsled.com.tr', '_blank', 'noopener,noreferrer');
              onClose();
            },
          },
          {
            id: 'proj-tugonx',
            label: 'TUGON-X Gaming Canlı Siteyi Aç (tugonxgaming.com)',
            tag: '02 / CANLI',
            icon: ExternalLink,
            run: () => {
              window.open('https://www.tugonxgaming.com/', '_blank', 'noopener,noreferrer');
              onClose();
            },
          },
          {
            id: 'proj-coffee',
            label: 'Chetrefyl Coffee Prototipini Aç',
            tag: 'R&D 01',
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
            label: 'Business System Bulut SaaS Prototipini Aç',
            tag: 'R&D 02',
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
            tag: 'BÖLÜM',
            icon: Layers,
            run: () => jumpToSection('#capabilities'),
          },
          {
            id: 'sec-est',
            label: 'Proje Kapsam Planlayıcı',
            tag: 'PLANLAYICI',
            icon: Compass,
            run: () => jumpToSection('#estimator'),
          },
          {
            id: 'sec-faq',
            label: 'Sıkça Sorulan Sorular (Süreç & Mülkiyet)',
            tag: 'SSS',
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
            id: 'theme-toggle',
            label:
              theme === 'dark'
                ? 'Gündüz Moduna Geç (Sıcak Kireçtaşı)'
                : 'Gece Moduna Geç (Mat Obsidyen)',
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
            label: 'Open Chetrefyl Coffee Prototype',
            tag: 'R&D 01',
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
            label: 'Open Business System Cloud SaaS Prototype',
            tag: 'R&D 02',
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
            tag: 'SECTION',
            icon: Layers,
            run: () => jumpToSection('#capabilities'),
          },
          {
            id: 'sec-est',
            label: 'Project Scope Planner',
            tag: 'PLANNER',
            icon: Compass,
            run: () => jumpToSection('#estimator'),
          },
          {
            id: 'sec-faq',
            label: 'Frequently Asked Questions',
            tag: 'FAQ',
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
            id: 'theme-toggle',
            label:
              theme === 'dark'
                ? 'Switch to Daylight Mode (Warm Limestone)'
                : 'Switch to Night Mode (Matte Obsidian)',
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
          className="fixed inset-0 z-[110] flex items-start justify-center bg-[var(--bg-backdrop)] px-4 pt-20 backdrop-blur-md sm:pt-32"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="ESMORA Command Palette"
            initial={{ opacity: 0, scale: 0.97, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="esmora-surface-solid w-full max-w-xl overflow-hidden rounded-3xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--hairline)] px-5 py-4">
              <Search className="h-4 w-4 text-[var(--accent)]" />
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
                    ? 'Hizmet, proje veya komut ara...'
                    : 'Search services, projects, or actions...'
                }
                className="flex-1 bg-transparent font-mono text-xs text-[var(--ink-primary)] placeholder-[var(--ink-muted)] outline-none sm:text-sm"
              />
              <button
                type="button"
                onClick={onClose}
                className="hidden cursor-pointer rounded-full border border-[var(--hairline)] bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] sm:inline-block"
              >
                ESC
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--hairline)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] sm:hidden"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-80 divide-y divide-[var(--hairline)] overflow-y-auto">
              {filtered.length === 0 ? (
                <div className="px-5 py-10 text-center font-mono text-xs text-[var(--ink-muted)]">
                  {lang === 'tr'
                    ? 'Eşleşen sonuç bulunamadı.'
                    : 'No matching results found.'}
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
                        isHighlighted
                          ? 'bg-[var(--accent-soft)]'
                          : 'hover:bg-[var(--bg-elevated)]'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3 pr-3">
                        <Icon
                          className={`h-4 w-4 shrink-0 transition-colors ${
                            isHighlighted
                              ? 'text-[var(--accent)]'
                              : 'text-[var(--ink-muted)] group-hover:text-[var(--accent)]'
                          }`}
                        />
                        <span className="truncate text-xs font-medium text-[var(--ink-primary)] sm:text-sm">
                          {item.label}
                        </span>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <span className="rounded-full border border-[var(--hairline)] bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--ink-secondary)]">
                          {item.tag}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--ink-primary)]" />
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--hairline)] bg-[var(--bg-elevated)] px-5 py-2.5 font-mono text-[10px] text-[var(--ink-muted)]">
              <span className="flex items-center gap-1.5">
                <Command className="h-3 w-3 text-[var(--accent)]" />
                <span>ESMORA INDEX</span>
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
