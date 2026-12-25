import { useEffect, useRef, useState } from 'react';
import type { FormEvent, KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bot,
  MessageSquareText,
  RotateCcw,
  Send,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';
import type { Language } from '../data/esmoraData';

const AI_CHAT_URL = import.meta.env.VITE_AI_CHAT_URL || '/api/chat';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  isError?: boolean;
}

interface EsmoraAiWidgetProps {
  lang: Language;
  externalOpen?: boolean;
  onExternalOpenHandled?: () => void;
}

const QUICK_PROMPTS: Record<Language, string[]> = {
  tr: [
    'Web sitesi & e-ticaret için nasıl çalışıyorsunuz?',
    'iOS & Android mobil uygulama süreci nasıl ilerliyor?',
    'Özel SaaS sistemi ne kadar sürede teslim edilir?',
  ],
  en: [
    'How do you build bespoke websites & e-commerce?',
    'What is your iOS & Android mobile app process?',
    'How long does a custom SaaS platform take?',
  ],
};

function getWelcomeMessage(lang: Language): ChatMessage {
  return {
    id: 'welcome',
    role: 'assistant',
    content:
      lang === 'tr'
        ? 'Merhaba! Ben ESMORA AI. Özel web siteleri, iOS & Android mobil uygulamalar ve SaaS sistemlerimiz hakkında merak ettiğin her şeyi sorabilirsin.'
        : 'Hello! I’m ESMORA AI. Ask me anything about our bespoke websites, iOS & Android mobile apps, or scalable SaaS systems.',
  };
}

export function EsmoraAiWidget({
  lang,
  externalOpen = false,
  onExternalOpenHandled,
}: EsmoraAiWidgetProps) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    getWelcomeMessage(lang),
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);

  const listEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  // Sync welcome message if user hasn't started chatting yet and toggles TR/EN
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'welcome') {
        return [getWelcomeMessage(lang)];
      }
      return prev;
    });
  }, [lang]);

  // Allow opening from CommandPalette (⌘K)
  useEffect(() => {
    if (externalOpen) {
      setOpen(true);
      onExternalOpenHandled?.();
    }
  }, [externalOpen, onExternalOpenHandled]);

  // Auto-scroll to latest message
  useEffect(() => {
    if (open) {
      listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loading, open]);

  // Escape to close & focus input on open
  useEffect(() => {
    if (!open) return;
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 180);

    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  // Cleanup any in-flight request on unmount
  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const sendMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || loading) return;

    soundEngine.playClick();
    setLastFailedPrompt(null);

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: text,
    };

    const nextHistory = [...messages.filter((m) => !m.isError), userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    const timeoutId = window.setTimeout(() => controller.abort(), 90000);

    try {
      // Send clean role/content array (excluding synthetic welcome greeting)
      const apiMessages = nextHistory
        .filter((m) => m.id !== 'welcome')
        .map((m) => ({ role: m.role, content: m.content }));

      const res = await fetch(AI_CHAT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiMessages, lang }),
        signal: controller.signal,
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const data = (await res.json()) as {
        reply?: string;
        response?: string;
        message?: string;
        content?: string;
      };

      const replyText = (
        data.reply ??
        data.response ??
        data.message ??
        data.content ??
        ''
      ).trim();

      if (!replyText) {
        throw new Error('Empty reply');
      }

      soundEngine.playHover();
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          content: replyText,
        },
      ]);
    } catch (err) {
      const isAbort = err instanceof DOMException && err.name === 'AbortError';
      setLastFailedPrompt(text);
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: 'assistant',
          isError: true,
          content: isAbort
            ? lang === 'tr'
              ? 'Yanıt süresi uzadı. Tekrar deneyebilir veya doğrudan iletişim formumuzdan bize yazabilirsin.'
              : 'The AI took too long to respond. You can retry or reach us via the contact form.'
            : lang === 'tr'
              ? 'Şu an AI sunucusuna geçici olarak ulaşılamıyor. Birkaç saniye sonra tekrar deneyebilirsin.'
              : 'The AI server is temporarily unreachable. Please try again in a few seconds.',
        },
      ]);
    } finally {
      window.clearTimeout(timeoutId);
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendMessage(input);
    }
  };

  const handleClear = () => {
    soundEngine.playClick();
    abortRef.current?.abort();
    setLoading(false);
    setLastFailedPrompt(null);
    setMessages([getWelcomeMessage(lang)]);
  };

  const showQuickPrompts = messages.length <= 1 && !loading;

  return (
    <>
      {/* Chat Window / Mobile Sheet */}
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="false"
            aria-label="ESMORA AI Assistant"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="esmora-holo fixed inset-x-3 bottom-3 z-[80] flex h-[78dvh] max-h-[620px] flex-col overflow-hidden rounded-3xl border border-[#ff2a7a]/35 shadow-[0_28px_80px_rgba(0,0,0,0.92)] sm:inset-x-auto sm:right-6 sm:bottom-20 sm:h-[560px] sm:w-[395px]"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-black/55 px-4 py-3.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl border border-[#ff2a7a]/50 bg-gradient-to-br from-[#ff2a7a]/30 to-[#9333ea]/30">
                  <img
                    src="/esmora-e-sm.webp"
                    alt="ESMORA AI"
                    className="h-5 w-5 object-contain"
                  />
                  <span className="absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#080412] bg-emerald-400" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 font-display text-sm font-bold text-white">
                    <span>ESMORA AI</span>
                    <Sparkles className="h-3.5 w-3.5 text-[#ff75b5]" />
                  </div>
                  <div className="truncate font-mono text-[9.5px] tracking-wider text-emerald-300/90 uppercase">
                    {loading
                      ? lang === 'tr'
                        ? 'YANIT ÜRETİLİYOR...'
                        : 'GENERATING REPLY...'
                      : lang === 'tr'
                        ? 'ÇEVRİMİÇİ // CANLI ASİSTAN'
                        : 'ONLINE // LIVE ASSISTANT'}
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleClear}
                  title={lang === 'tr' ? 'Sohbeti Temizle' : 'Clear Chat'}
                  aria-label={lang === 'tr' ? 'Sohbeti Temizle' : 'Clear Chat'}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-white/65 transition-colors hover:border-[#ff2a7a]/60 hover:text-white"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setOpen(false);
                  }}
                  aria-label={lang === 'tr' ? 'Kapat' : 'Close'}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-white/75 transition-colors hover:border-[#ff2a7a] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Message Feed */}
            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      data-brand-solid={isUser ? '' : undefined}
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap break-words sm:text-[13px] ${
                        isUser
                          ? 'rounded-br-md bg-gradient-to-r from-[#ff2a7a] to-[#9333ea] font-medium text-white shadow-[0_8px_22px_rgba(255,42,122,0.3)]'
                          : msg.isError
                            ? 'rounded-bl-md border border-amber-400/35 bg-amber-500/10 text-amber-100'
                            : 'rounded-bl-md border border-white/10 bg-white/[0.06] text-white/90'
                      }`}
                    >
                      {!isUser && (
                        <div className="mb-1 flex items-center gap-1.5 font-mono text-[9px] font-semibold tracking-wider text-[#ff75b5] uppercase">
                          <Bot className="h-3 w-3" />
                          <span>ESMORA AI</span>
                        </div>
                      )}
                      {msg.content}
                    </div>
                  </div>
                );
              })}

              {/* Animated Thinking Indicator */}
              {loading && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-2 rounded-2xl rounded-bl-md border border-[#ff2a7a]/30 bg-[#ff2a7a]/10 px-4 py-3 text-xs text-pink-100">
                    <span className="flex items-center gap-1">
                      {[0, 1, 2].map((dot) => (
                        <motion.span
                          key={dot}
                          animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
                          transition={{
                            duration: 0.85,
                            repeat: Infinity,
                            delay: dot * 0.16,
                          }}
                          className="h-1.5 w-1.5 rounded-full bg-[#ff2a7a]"
                        />
                      ))}
                    </span>
                    <span className="font-mono text-[10.5px] tracking-wide">
                      {lang === 'tr' ? 'Düşünüyor...' : 'Thinking...'}
                    </span>
                  </div>
                </div>
              )}

              {/* Retry Button if Error */}
              {lastFailedPrompt && !loading && (
                <div className="flex justify-start">
                  <button
                    type="button"
                    onClick={() => void sendMessage(lastFailedPrompt)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#ff2a7a]/50 bg-[#ff2a7a]/15 px-3.5 py-1.5 font-mono text-[10.5px] font-semibold text-white transition-colors hover:bg-[#ff2a7a]/25"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>{lang === 'tr' ? 'Tekrar Dene' : 'Retry'}</span>
                  </button>
                </div>
              )}

              {/* Quick Starter Prompts */}
              {showQuickPrompts && (
                <div className="space-y-1.5 pt-2">
                  <div className="font-mono text-[9.5px] tracking-wider text-white/45 uppercase">
                    {lang === 'tr' ? 'HIZLI SORULAR' : 'QUICK QUESTIONS'}
                  </div>
                  {QUICK_PROMPTS[lang].map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="block w-full cursor-pointer rounded-xl border border-white/10 bg-black/45 px-3 py-2 text-left text-xs text-white/80 transition-colors hover:border-[#ff2a7a]/55 hover:bg-[#ff2a7a]/10 hover:text-white"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}

              <div ref={listEndRef} />
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="border-t border-white/10 bg-black/60 p-3"
            >
              <div className="flex items-end gap-2 rounded-2xl border border-white/12 bg-white/[0.04] px-3 py-2 focus-within:border-[#ff2a7a]/70">
                <textarea
                  ref={inputRef}
                  rows={1}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  disabled={loading}
                  placeholder={
                    lang === 'tr'
                      ? 'ESMORA AI’ya bir soru sor...'
                      : 'Ask ESMORA AI anything...'
                  }
                  className="max-h-24 min-h-[32px] flex-1 resize-none bg-transparent py-1 text-xs text-white placeholder-white/40 outline-none sm:text-sm"
                />
                <button
                  type="submit"
                  data-brand-solid
                  disabled={loading || !input.trim()}
                  aria-label={lang === 'tr' ? 'Gönder' : 'Send'}
                  className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-gradient-to-r from-[#ff2a7a] to-[#9333ea] text-white shadow-[0_6px_18px_rgba(255,42,122,0.45)] transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Launcher Pill (Bottom-Right) */}
      <motion.button
        type="button"
        data-brand-solid
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          soundEngine.playClick();
          setOpen((prev) => !prev);
        }}
        aria-expanded={open}
        aria-label={lang === 'tr' ? 'ESMORA AI Sohbetini Aç' : 'Open ESMORA AI Chat'}
        className="fixed right-4 bottom-5 z-50 flex h-11 cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-gradient-to-r from-[#ff2a7a] via-[#e11d74] to-[#9333ea] px-4 font-mono text-[11px] font-bold tracking-wider text-white shadow-[0_12px_34px_rgba(255,42,122,0.55)] transition-transform hover:scale-[1.03] sm:right-6 sm:bottom-6 sm:h-12 sm:px-5"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-80" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-300" />
        </span>
        {open ? (
          <X className="h-4 w-4" />
        ) : (
          <MessageSquareText className="h-4 w-4" />
        )}
        <span>ESMORA AI</span>
      </motion.button>
    </>
  );
}
