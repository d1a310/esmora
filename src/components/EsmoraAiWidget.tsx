import { useEffect, useRef, useState } from 'react';
import type { FormEvent, KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bot,
  MessageSquareText,
  RotateCcw,
  Send,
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

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'welcome') {
        return [getWelcomeMessage(lang)];
      }
      return prev;
    });
  }, [lang]);

  useEffect(() => {
    if (externalOpen) {
      setOpen(true);
      onExternalOpenHandled?.();
    }
  }, [externalOpen, onExternalOpenHandled]);

  useEffect(() => {
    if (open) {
      listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loading, open]);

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
              : 'The assistant took too long to respond. Please retry or use the contact form.'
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
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="false"
            aria-label="ESMORA AI Assistant"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="esmora-surface-solid fixed inset-x-3 bottom-3 z-[80] flex h-[76dvh] max-h-[600px] flex-col overflow-hidden rounded-3xl sm:inset-x-auto sm:right-6 sm:bottom-20 sm:h-[540px] sm:w-[390px]"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-2 border-b border-[var(--hairline)] bg-[var(--bg-elevated)] px-4 py-3.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-soft)]">
                  <img
                    src="/esmora-e-sm.webp"
                    alt=""
                    aria-hidden="true"
                    className="h-5 w-5 object-contain"
                  />
                  <span className="absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--bg-surface-solid)] bg-[var(--success-ink)]" />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-sm font-bold text-[var(--ink-primary)]">
                    ESMORA AI
                  </div>
                  <div className="truncate font-mono text-[9.5px] tracking-wider text-[var(--ink-muted)] uppercase">
                    {loading
                      ? lang === 'tr'
                        ? 'YANIT ÜRETİLİYOR...'
                        : 'GENERATING REPLY...'
                      : lang === 'tr'
                        ? 'STÜDYO ASİSTANI'
                        : 'STUDIO ASSISTANT'}
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleClear}
                  title={lang === 'tr' ? 'Sohbeti Temizle' : 'Clear Chat'}
                  aria-label={lang === 'tr' ? 'Sohbeti Temizle' : 'Clear Chat'}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--hairline)] bg-[var(--bg-surface-solid)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--ink-primary)]"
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
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--hairline)] bg-[var(--bg-surface-solid)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--ink-primary)]"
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
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap break-words sm:text-[13px] ${
                        isUser
                          ? 'rounded-br-md bg-[var(--accent)] font-medium text-white'
                          : msg.isError
                            ? 'rounded-bl-md border border-[var(--warn-border)] bg-[var(--warn-bg)] text-[var(--warn-ink)]'
                            : 'rounded-bl-md border border-[var(--hairline)] bg-[var(--bg-elevated)] text-[var(--ink-primary)]'
                      }`}
                    >
                      {!isUser && (
                        <div className="mb-1 flex items-center gap-1.5 font-mono text-[9px] font-semibold tracking-wider text-[var(--accent-ink)] uppercase">
                          <Bot className="h-3 w-3" />
                          <span>ESMORA AI</span>
                        </div>
                      )}
                      {msg.content}
                    </div>
                  </div>
                );
              })}

              {loading && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-2 rounded-2xl rounded-bl-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-3 text-xs text-[var(--ink-primary)]">
                    <span className="flex items-center gap-1">
                      {[0, 1, 2].map((dot) => (
                        <motion.span
                          key={dot}
                          animate={{ y: [0, -3, 0], opacity: [0.4, 1, 0.4] }}
                          transition={{
                            duration: 0.85,
                            repeat: Infinity,
                            delay: dot * 0.16,
                          }}
                          className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                        />
                      ))}
                    </span>
                    <span className="font-mono text-[10.5px]">
                      {lang === 'tr' ? 'Düşünüyor...' : 'Thinking...'}
                    </span>
                  </div>
                </div>
              )}

              {lastFailedPrompt && !loading && (
                <div className="flex justify-start">
                  <button
                    type="button"
                    onClick={() => void sendMessage(lastFailedPrompt)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3.5 py-1.5 font-mono text-[10.5px] font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--accent)] hover:text-white"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>{lang === 'tr' ? 'Tekrar Dene' : 'Retry'}</span>
                  </button>
                </div>
              )}

              {showQuickPrompts && (
                <div className="space-y-1.5 pt-2">
                  <div className="font-mono text-[9.5px] tracking-wider text-[var(--ink-muted)] uppercase">
                    {lang === 'tr' ? 'HIZLI SORULAR' : 'QUICK QUESTIONS'}
                  </div>
                  {QUICK_PROMPTS[lang].map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="block w-full cursor-pointer rounded-xl border border-[var(--hairline)] bg-[var(--bg-elevated)] px-3 py-2 text-left text-xs text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--ink-primary)]"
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
              className="border-t border-[var(--hairline)] bg-[var(--bg-elevated)] p-3"
            >
              <div className="flex items-end gap-2 rounded-2xl border border-[var(--hairline-strong)] bg-[var(--bg-input)] px-3 py-2 focus-within:border-[var(--accent)]">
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
                  className="max-h-24 min-h-[32px] flex-1 resize-none bg-transparent py-1 text-xs text-[var(--ink-primary)] placeholder-[var(--ink-muted)] outline-none sm:text-sm"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  aria-label={lang === 'tr' ? 'Gönder' : 'Send'}
                  className="esmora-cta-accent flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Single Refined Architectural Floating Assistant Button */}
      <button
        type="button"
        onClick={() => {
          soundEngine.playClick();
          setOpen((prev) => !prev);
        }}
        aria-expanded={open}
        aria-label={lang === 'tr' ? 'ESMORA AI Sohbetini Aç' : 'Open ESMORA AI Chat'}
        className="esmora-cta-primary fixed right-4 bottom-5 z-50 flex h-11 cursor-pointer items-center gap-2 rounded-full px-4 font-mono text-[11px] font-semibold tracking-wider shadow-lg sm:right-6 sm:bottom-6 sm:h-11.5 sm:px-5"
      >
        <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
        {open ? (
          <X className="h-4 w-4" />
        ) : (
          <MessageSquareText className="h-4 w-4" />
        )}
        <span>ESMORA AI</span>
      </button>
    </>
  );
}
