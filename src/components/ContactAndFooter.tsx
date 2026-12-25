import { useEffect, useRef, useState } from 'react';
import type { FormEvent, MouseEvent as ReactMouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowUp,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Layers,
  Loader2,
  Mail,
  MessageCircle,
  Moon,
  Phone,
  RotateCcw,
  Send,
  ShieldCheck,
  Sun,
  X,
} from 'lucide-react';
import { EsmoraLogo } from './EsmoraLogo';
import { MagneticButton } from './MagneticButton';
import { SEO_SERVICE_PAGES, getServiceLocale } from '../data/seoPages';
import { soundEngine } from '../utils/soundEngine';
import type { ThemeMode } from '../utils/theme';
import type { Language, SiteContent } from '../data/esmoraData';

function InstagramGlyph({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

interface ContactAndFooterProps {
  contact: SiteContent['contactSection'];
  footer: SiteContent['footer'];
  nav: SiteContent['nav'];
  lang: Language;
  onToggleLang: (lang: Language) => void;
  theme: ThemeMode;
  onToggleTheme: (next?: ThemeMode) => void;
  onNavigate?: (path: string) => void;
}

export function ContactAndFooter({
  contact,
  footer,
  nav,
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  onNavigate,
}: ContactAndFooterProps) {
  const [selectedType, setSelectedType] = useState<number>(0);
  const [selectedTimeline, setSelectedTimeline] = useState<number>(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [details, setDetails] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [serverDelivered, setServerDelivered] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [studioTime, setStudioTime] = useState('');
  const [prefilledNotice, setPrefilledNotice] = useState(false);

  const privacyModalRef = useRef<HTMLDivElement | null>(null);

  // Full Accessibility Focus Trap + Scroll Lock + Focus Restore for KVKK Modal
  useEffect(() => {
    if (!privacyOpen) return;
    const prevFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      const firstFocusable = privacyModalRef.current?.querySelector<HTMLElement>(
        'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
      );
      firstFocusable?.focus();
    }, 30);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPrivacyOpen(false);
        return;
      }
      if (e.key === 'Tab' && privacyModalRef.current) {
        const focusables = Array.from(
          privacyModalRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;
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
    };

    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      prevFocused?.focus?.();
    };
  }, [privacyOpen]);

  // Listen for Scope Planner 1-click brief pre-fill
  useEffect(() => {
    const onPrefill = (e: Event) => {
      const detail = (
        e as CustomEvent<{ typeIdx: number; timelineIdx: number; details: string }>
      ).detail;
      if (!detail) return;
      setSelectedType(detail.typeIdx);
      setSelectedTimeline(detail.timelineIdx);
      setDetails(detail.details);
      setSubmitted(false);
      setSubmitError(null);
      setPrefilledNotice(true);
      window.setTimeout(() => setPrefilledNotice(false), 4500);
    };
    window.addEventListener('esmora-prefill-brief', onPrefill);
    return () => window.removeEventListener('esmora-prefill-brief', onPrefill);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Intl.DateTimeFormat('tr-TR', {
          timeZone: 'Europe/Istanbul',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setStudioTime(now);
      } catch {
        setStudioTime('');
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(id);
  }, []);

  const STUDIO_EMAIL = 'esmorayazilim@gmail.com';
  const STUDIO_PHONE_DISPLAY = '0553 369 45 17';
  const STUDIO_PHONE_HREF = 'tel:+905533694517';
  const STUDIO_WHATSAPP_BASE = 'https://wa.me/905533694517';
  const STUDIO_INSTAGRAM_URL = 'https://www.instagram.com/esmora.tech/';

  const selectedTypeLabel =
    contact.form.types[selectedType] ?? contact.form.types[0];
  const selectedTimelineLabel =
    contact.form.timelines[selectedTimeline] ?? contact.form.timelines[0];

  const buildBriefText = () =>
    [
      `ESMORA Yazılım — ${lang === 'tr' ? 'Proje Talebi' : 'Project Brief'}`,
      `------------------------`,
      `${lang === 'tr' ? 'Ad / Marka' : 'Name / Brand'}: ${name}`,
      `Email: ${email}`,
      `${lang === 'tr' ? 'Proje Alanı' : 'Scope'}: ${selectedTypeLabel}`,
      `${lang === 'tr' ? 'Hedef Süre' : 'Timeline'}: ${selectedTimelineLabel}`,
      `${lang === 'tr' ? 'Detaylar' : 'Details'}: ${details}`,
    ].join('\n');

  const mailtoHref = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(
    `[ESMORA] ${selectedTypeLabel} — ${name}`
  )}&body=${encodeURIComponent(buildBriefText())}`;

  const whatsappBriefHref = `${STUDIO_WHATSAPP_BASE}?text=${encodeURIComponent(
    buildBriefText()
  )}`;

  const whatsappDirectHref = `${STUDIO_WHATSAPP_BASE}?text=${encodeURIComponent(
    lang === 'tr'
      ? 'Merhaba ESMORA Yazılım, yeni bir proje hakkında görüşmek istiyorum.'
      : 'Hello ESMORA, I would like to discuss a new project.'
  )}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_EMAIL);
      soundEngine.playClick();
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API fallback ignored gracefully
    }
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildBriefText());
      soundEngine.playClick();
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 2000);
    } catch {
      // Clipboard API fallback ignored gracefully
    }
  };

  const dispatchBrief = async () => {
    if (!name.trim() || !email.trim() || !details.trim() || submitting) return;
    soundEngine.playClick();
    setSubmitting(true);
    setSubmitError(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          projectType: selectedTypeLabel,
          timeline: selectedTimelineLabel,
          details: details.trim(),
          website: honeypot,
        }),
      });
      if (!res.ok) {
        const errData = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(errData.error || `HTTP ${res.status}`);
      }
      const data = (await res.json()) as { delivered?: boolean };
      setServerDelivered(Boolean(data.delivered));
      setSubmitError(null);
      setSubmitted(true);
    } catch {
      setServerDelivered(false);
      setSubmitError(
        lang === 'tr'
          ? 'Sunucu ile anlık bağlantı kurulamadı. Tekrar deneyebilir veya hazırladığımız özeti aşağıdaki WhatsApp / E-Posta butonlarıyla tek tıkla gönderebilirsiniz.'
          : 'Unable to reach the server right now. You can retry below or send your prepared summary directly via WhatsApp or Email.'
      );
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void dispatchBrief();
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setDetails('');
    setHoneypot('');
    setSubmitError(null);
    setServerDelivered(false);
    setSubmitted(false);
    setCopiedBrief(false);
  };

  const handleFooterAnchor = (
    e: ReactMouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    soundEngine.playClick();
    const id = href.replace(/^#/, '');
    const scrollTarget = () => {
      const target = document.getElementById(id);
      if (target) {
        const y = target.getBoundingClientRect().top + window.scrollY - 88;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    };
    if (id !== 'contact' && window.location.pathname !== '/' && onNavigate) {
      onNavigate('/');
      window.setTimeout(scrollTarget, 90);
      return;
    }
    scrollTarget();
  };

  const showErrorState = submitted && Boolean(submitError);

  return (
    <>
      <section
        id="contact"
        className="relative z-10 overflow-x-clip border-t border-[var(--hairline)] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column */}
            <div className="min-w-0 lg:col-span-5">
              <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[var(--accent-ink)] uppercase">
                {contact.eyebrow}
              </span>
              <h2 className="mt-3 font-display text-3xl leading-tight font-bold tracking-[-0.025em] text-[var(--ink-primary)] sm:text-4xl">
                {contact.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                {contact.subtitle}
              </p>

              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[var(--success-border)] bg-[var(--success-bg)] px-4 py-1.5 text-xs font-semibold text-[var(--success-ink)]">
                <span className="h-2 w-2 rounded-full bg-[var(--success-ink)]" />
                <span>{contact.availability}</span>
              </div>

              <div className="mt-8 space-y-3.5">
                <div className="esmora-surface flex items-center justify-between gap-3 rounded-2xl p-4">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--hairline)] bg-[var(--bg-elevated)] text-[var(--accent)]">
                      <Phone className="h-4.5 w-4.5" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] text-[var(--ink-muted)] uppercase">
                        {lang === 'tr' ? 'TELEFON & WHATSAPP' : 'PHONE & WHATSAPP'}
                      </div>
                      <a
                        href={STUDIO_PHONE_HREF}
                        className="block truncate font-display text-sm font-semibold text-[var(--ink-primary)] hover:text-[var(--accent-ink)] sm:text-base"
                      >
                        {STUDIO_PHONE_DISPLAY}
                      </a>
                    </div>
                  </div>
                  <a
                    href={whatsappDirectHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--success-border)] bg-[var(--success-bg)] px-3 py-1.5 font-mono text-[10.5px] font-semibold text-[var(--success-ink)] transition-colors hover:border-[var(--success-ink)]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>

                <a
                  href={STUDIO_INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="esmora-surface group flex items-center justify-between gap-3 rounded-2xl p-4 transition-colors hover:border-[var(--accent-border)]"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--hairline)] bg-[var(--bg-elevated)] text-[var(--accent)]">
                      <InstagramGlyph className="h-4.5 w-4.5" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] text-[var(--ink-muted)] uppercase">
                        INSTAGRAM
                      </div>
                      <div className="truncate font-display text-sm font-semibold text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-ink)] sm:text-base">
                        @esmora.tech
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
                </a>

                <div className="esmora-surface flex items-center justify-between gap-3 rounded-2xl p-4">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--hairline)] bg-[var(--bg-elevated)] text-[var(--accent)]">
                      <Mail className="h-4.5 w-4.5" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] text-[var(--ink-muted)] uppercase">
                        {contact.directEmailLabel}
                      </div>
                      <a
                        href={`mailto:${STUDIO_EMAIL}`}
                        className="block truncate font-display text-sm font-semibold text-[var(--ink-primary)] hover:text-[var(--accent-ink)] sm:text-base"
                      >
                        {STUDIO_EMAIL}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={lang === 'tr' ? 'E-postayı kopyala' : 'Copy email'}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--hairline)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono text-[10.5px] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--ink-primary)]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[var(--success-ink)]" />
                        <span className="text-[var(--success-ink)]">
                          {lang === 'tr' ? 'Kopyalandı' : 'Copied'}
                        </span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">
                          {lang === 'tr' ? 'Kopyala' : 'Copy'}
                        </span>
                      </>
                    )}
                  </button>
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div className="esmora-surface flex items-center gap-3 rounded-2xl p-4">
                    <Clock className="h-4.5 w-4.5 shrink-0 text-[var(--accent)]" />
                    <div className="min-w-0">
                      <div className="font-mono text-[9.5px] text-[var(--ink-muted)] uppercase">
                        {contact.responseSlaLabel}
                      </div>
                      <div className="truncate text-xs font-semibold text-[var(--ink-primary)]">
                        {contact.responseSlaValue}
                      </div>
                    </div>
                  </div>

                  <div className="esmora-surface flex items-center gap-3 rounded-2xl p-4">
                    <Layers className="h-4.5 w-4.5 shrink-0 text-[var(--accent)]" />
                    <div className="min-w-0">
                      <div className="font-mono text-[9.5px] text-[var(--ink-muted)] uppercase">
                        {contact.locationLabel}
                      </div>
                      <div className="truncate text-xs font-semibold text-[var(--ink-primary)]">
                        {contact.locationValue}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Brief Form */}
            <div className="min-w-0 lg:col-span-7">
              <div className="esmora-surface rounded-3xl p-5 sm:p-8">
                {submitted ? (
                  <div className="flex flex-col items-center py-8 text-center sm:py-10">
                    {/* Distinct Honest Status Icon: Amber Warning on Failure, Green Check on Confirmed Delivery */}
                    {showErrorState ? (
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--warn-border)] bg-[var(--warn-bg)] text-[var(--warn-ink)]">
                        <AlertTriangle className="h-7 w-7" />
                      </div>
                    ) : (
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--success-border)] bg-[var(--success-bg)] text-[var(--success-ink)]">
                        <CheckCircle2 className="h-7 w-7" />
                      </div>
                    )}

                    <h3 className="mt-5 font-display text-2xl font-bold text-[var(--ink-primary)]">
                      {showErrorState
                        ? lang === 'tr'
                          ? 'Sunucuya Doğrudan Ulaşılamadı — Özetiniz Hazır'
                          : 'Server Unreachable — Your Brief Is Ready'
                        : serverDelivered
                          ? contact.form.successTitle
                          : lang === 'tr'
                            ? 'Proje Özetiniz Hazır — Hemen Gönderin'
                            : 'Your Brief Is Ready — Send Now'}
                    </h3>

                    <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {submitError
                        ? submitError
                        : serverDelivered
                          ? contact.form.successMessage
                          : lang === 'tr'
                            ? 'Talebiniz hazırlandı. En hızlı dönüş için aşağıdaki WhatsApp veya E-Posta butonuna tek dokunuşla gönderebilirsiniz.'
                            : 'Your summary has been prepared. Tap WhatsApp or Email below for the fastest studio response.'}
                    </p>

                    <div className="mt-6 w-full max-w-md rounded-2xl border border-[var(--hairline)] bg-[var(--bg-elevated)] p-4 text-left font-mono text-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] tracking-wider text-[var(--accent-ink)] uppercase">
                        <span>{selectedTypeLabel}</span>
                        <span className="text-[var(--ink-muted)]">{selectedTimelineLabel}</span>
                      </div>
                      <div className="mt-1.5 font-semibold text-[var(--ink-primary)]">{name}</div>
                      <div className="text-[var(--ink-secondary)]">{email}</div>
                    </div>

                    <div className="mt-6 flex w-full max-w-md flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:justify-center">
                      {showErrorState && (
                        <button
                          type="button"
                          disabled={submitting}
                          onClick={() => void dispatchBrief()}
                          className="esmora-cta-primary inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold"
                        >
                          {submitting ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <RotateCcw className="h-4 w-4" />
                          )}
                          <span>{lang === 'tr' ? 'Tekrar Dene' : 'Retry Sending'}</span>
                        </button>
                      )}

                      <a
                        href={whatsappBriefHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[var(--success-border)] bg-[var(--success-bg)] px-5 py-2.5 text-xs font-semibold text-[var(--success-ink)] transition hover:border-[var(--success-ink)]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>
                          {lang === 'tr' ? 'WhatsApp ile Gönder' : 'Send via WhatsApp'}
                        </span>
                      </a>

                      <a
                        href={mailtoHref}
                        className="esmora-cta-accent inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold"
                      >
                        <Mail className="h-4 w-4" />
                        <span>
                          {lang === 'tr' ? 'E-Posta ile Gönder' : 'Send via Email App'}
                        </span>
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyBrief}
                        className="esmora-cta-ghost inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold"
                      >
                        {copiedBrief ? (
                          <Check className="h-4 w-4 text-[var(--success-ink)]" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                        <span>
                          {copiedBrief
                            ? lang === 'tr'
                              ? 'Özet Kopyalandı'
                              : 'Brief Copied'
                            : lang === 'tr'
                              ? 'Özeti Kopyala'
                              : 'Copy Summary'}
                        </span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={resetForm}
                      className="mt-5 cursor-pointer text-xs font-medium text-[var(--ink-muted)] underline underline-offset-4 hover:text-[var(--ink-primary)]"
                    >
                      {contact.form.sendAnother}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Invisible anti-spam honeypot */}
                    <input
                      type="text"
                      name="website"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="sr-only"
                    />

                    {prefilledNotice && (
                      <div className="flex items-center gap-2 rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-2.5 font-mono text-xs text-[var(--ink-primary)]">
                        <Check className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                        <span>
                          {lang === 'tr'
                            ? 'Kapsam planlayıcı seçimleriniz forma aktarıldı.'
                            : 'Your scope planner blueprint has been loaded into the form.'}
                        </span>
                      </div>
                    )}

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="esmora-name"
                          className="mb-2 block text-xs font-semibold text-[var(--ink-primary)]"
                        >
                          {contact.form.nameLabel}
                        </label>
                        <input
                          id="esmora-name"
                          type="text"
                          required
                          autoComplete="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={contact.form.namePlaceholder}
                          className="w-full rounded-2xl border border-[var(--hairline-strong)] bg-[var(--bg-input)] px-4 py-3.5 text-sm text-[var(--ink-primary)] placeholder-[var(--ink-muted)] outline-none transition-colors focus:border-[var(--accent)]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="esmora-email"
                          className="mb-2 block text-xs font-semibold text-[var(--ink-primary)]"
                        >
                          {contact.form.emailLabel}
                        </label>
                        <input
                          id="esmora-email"
                          type="email"
                          required
                          autoComplete="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder={contact.form.emailPlaceholder}
                          className="w-full rounded-2xl border border-[var(--hairline-strong)] bg-[var(--bg-input)] px-4 py-3.5 text-sm text-[var(--ink-primary)] placeholder-[var(--ink-muted)] outline-none transition-colors focus:border-[var(--accent)]"
                        />
                      </div>
                    </div>

                    <div>
                      <span className="mb-2.5 block text-xs font-semibold text-[var(--ink-primary)]">
                        {contact.form.typeLabel}
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {contact.form.types.map((typeLabel, idx) => {
                          const isSelected = selectedType === idx;
                          return (
                            <button
                              key={typeLabel}
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() => {
                                soundEngine.playClick();
                                setSelectedType(idx);
                              }}
                              className={`min-h-[40px] cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                                isSelected
                                  ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                                  : 'border-[var(--hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--hairline-strong)] hover:text-[var(--ink-primary)]'
                              }`}
                            >
                              {typeLabel}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <span className="mb-2.5 block text-xs font-semibold text-[var(--ink-primary)]">
                        {contact.form.timelineLabel}
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {contact.form.timelines.map((tl, idx) => {
                          const isSelected = selectedTimeline === idx;
                          return (
                            <button
                              key={tl}
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() => {
                                soundEngine.playClick();
                                setSelectedTimeline(idx);
                              }}
                              className={`min-h-[38px] cursor-pointer rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-medium transition-all sm:text-xs ${
                                isSelected
                                  ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                                  : 'border-[var(--hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--hairline-strong)] hover:text-[var(--ink-primary)]'
                              }`}
                            >
                              {tl}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="esmora-details"
                        className="mb-2 block text-xs font-semibold text-[var(--ink-primary)]"
                      >
                        {contact.form.detailsLabel}
                      </label>
                      <textarea
                        id="esmora-details"
                        rows={4}
                        required
                        value={details}
                        onChange={(e) => setDetails(e.target.value)}
                        placeholder={contact.form.detailsPlaceholder}
                        className="w-full resize-none rounded-2xl border border-[var(--hairline-strong)] bg-[var(--bg-input)] p-4 text-sm text-[var(--ink-primary)] placeholder-[var(--ink-muted)] outline-none transition-colors focus:border-[var(--accent)]"
                      />
                    </div>

                    <div className="pt-1">
                      <MagneticButton
                        type="submit"
                        variant="accent"
                        disabled={submitting}
                        className="w-full py-4 text-sm sm:text-base"
                      >
                        {submitting ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Send className="h-4 w-4" />
                        )}
                        <span>
                          {submitting
                            ? lang === 'tr'
                              ? 'Gönderiliyor...'
                              : 'Sending...'
                            : contact.form.submitBtn}
                        </span>
                      </MagneticButton>
                      <p className="mt-3 text-center text-[11px] leading-relaxed text-[var(--ink-muted)]">
                        {lang === 'tr'
                          ? 'Formu göndererek iletişim talebinizin değerlendirilmesi için '
                          : 'By submitting, you agree to our '}
                        <button
                          type="button"
                          onClick={() => setPrivacyOpen(true)}
                          className="cursor-pointer font-medium text-[var(--accent-ink)] underline underline-offset-4 hover:text-[var(--ink-primary)]"
                        >
                          {lang === 'tr'
                            ? 'KVKK Aydınlatma Metni & Gizlilik Politikası'
                            : 'Privacy Policy & KVKK Notice'}
                        </button>
                        {lang === 'tr' ? ' kapsamını kabul etmiş olursunuz.' : '.'}
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Monumental Footer (Zero Flickering Neon, Zero SEO Keyword Stuffing) */}
      <footer className="relative z-10 overflow-hidden border-t border-[var(--hairline)] bg-[var(--bg-canvas)] pt-14 pb-10 sm:pt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
            <div className="max-w-md">
              <EsmoraLogo size="lg" subtitle="ARCHITECTURE STUDIO" />
              <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {footer.tagline}
              </p>
              <div className="mt-5 inline-flex items-center gap-2 font-mono text-xs text-[var(--success-ink)]">
                <span className="h-2 w-2 rounded-full bg-[var(--success-ink)]" />
                <span>{footer.status}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-10 sm:gap-12">
              <div>
                <div className="font-mono text-xs font-semibold tracking-wider text-[var(--accent-ink)] uppercase">
                  {footer.quickLinks}
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-[var(--ink-secondary)]">
                  <li>
                    <a
                      href="#completed"
                      onClick={(e) => handleFooterAnchor(e, '#completed')}
                      className="hover:text-[var(--ink-primary)]"
                    >
                      {nav.work}
                    </a>
                  </li>
                  <li>
                    <a
                      href="#about"
                      onClick={(e) => handleFooterAnchor(e, '#about')}
                      className="hover:text-[var(--ink-primary)]"
                    >
                      {nav.approach}
                    </a>
                  </li>
                  <li>
                    <a
                      href="#estimator"
                      onClick={(e) => handleFooterAnchor(e, '#estimator')}
                      className="hover:text-[var(--ink-primary)]"
                    >
                      {nav.estimator}
                    </a>
                  </li>
                  <li>
                    <a
                      href="#contact"
                      onClick={(e) => handleFooterAnchor(e, '#contact')}
                      className="hover:text-[var(--ink-primary)]"
                    >
                      {nav.contact}
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <div className="font-mono text-xs font-semibold tracking-wider text-[var(--accent-ink)] uppercase">
                  {lang === 'tr' ? 'HİZMETLER' : 'SERVICES'}
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-[var(--ink-secondary)]">
                  {SEO_SERVICE_PAGES.map((sp) => {
                    const loc = getServiceLocale(sp, lang);
                    return (
                      <li key={sp.path}>
                        <a
                          href={sp.path}
                          onClick={(e) => {
                            if (onNavigate) {
                              e.preventDefault();
                              onNavigate(sp.path);
                            }
                          }}
                          className="hover:text-[var(--ink-primary)]"
                        >
                          {loc.navLabel}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div>
                <div className="font-mono text-xs font-semibold tracking-wider text-[var(--accent-ink)] uppercase">
                  {lang === 'tr' ? 'DİREKT HAT' : 'DIRECT LINE'}
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-[var(--ink-secondary)]">
                  <li>
                    <a
                      href={STUDIO_PHONE_HREF}
                      className="inline-flex items-center gap-2 hover:text-[var(--ink-primary)]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[var(--accent)]" />
                      <span>{STUDIO_PHONE_DISPLAY}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={whatsappDirectHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 hover:text-[var(--success-ink)]"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[var(--success-ink)]" />
                      <span>WhatsApp</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={STUDIO_INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 hover:text-[var(--accent-ink)]"
                    >
                      <InstagramGlyph className="h-3.5 w-3.5 text-[var(--accent)]" />
                      <span>@esmora.tech</span>
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <div className="font-mono text-xs font-semibold tracking-wider text-[var(--accent-ink)] uppercase">
                  {lang === 'tr' ? 'TEMA & DİL' : 'THEME & LANG'}
                </div>
                <div className="mt-4 flex flex-col gap-2.5">
                  <div className="flex gap-2">
                    {(
                      [
                        {
                          key: 'dark' as const,
                          label: lang === 'tr' ? 'Gece' : 'Night',
                          Icon: Moon,
                        },
                        {
                          key: 'light' as const,
                          label: lang === 'tr' ? 'Gündüz' : 'Day',
                          Icon: Sun,
                        },
                      ] as const
                    ).map(({ key, label, Icon }) => {
                      const active = theme === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => onToggleTheme(key)}
                          className={`inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-xs font-semibold transition-colors ${
                            active
                              ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                              : 'border-[var(--hairline)] text-[var(--ink-secondary)] hover:border-[var(--hairline-strong)] hover:text-[var(--ink-primary)]'
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          <span>{label}</span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex gap-2">
                    {(['tr', 'en'] as const).map((code) => {
                      const active = lang === code;
                      return (
                        <button
                          key={code}
                          type="button"
                          onClick={() => {
                            soundEngine.playClick();
                            onToggleLang(code);
                          }}
                          className={`min-h-[36px] cursor-pointer rounded-full border px-3.5 py-1.5 font-mono text-xs font-semibold uppercase transition-colors ${
                            active
                              ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                              : 'border-[var(--hairline)] text-[var(--ink-secondary)] hover:border-[var(--hairline-strong)] hover:text-[var(--ink-primary)]'
                          }`}
                        >
                          {code}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Monumental Architectural Wordmark */}
          <div className="pointer-events-none relative mt-10 select-none overflow-hidden py-4 text-center sm:mt-14">
            <span className="esmora-monolith-wordmark inline-block font-display text-[clamp(3rem,13vw,12rem)] leading-none font-bold">
              ESM<span className="text-[var(--accent)]">O</span>RA
            </span>
          </div>

          <div className="mt-4 flex flex-col items-center justify-between gap-3 border-t border-[var(--hairline)] pt-6 text-xs text-[var(--ink-secondary)] sm:flex-row">
            <span>{footer.rights}</span>
            <div className="flex flex-wrap items-center justify-center gap-4 font-mono text-[11px]">
              <button
                type="button"
                onClick={() => setPrivacyOpen(true)}
                className="inline-flex cursor-pointer items-center gap-1.5 text-[var(--ink-secondary)] underline-offset-4 transition-colors hover:text-[var(--accent-ink)] hover:underline"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>{lang === 'tr' ? 'KVKK & Gizlilik' : 'Privacy & KVKK'}</span>
              </button>
              {studioTime && (
                <span className="inline-flex items-center gap-1.5 text-[var(--ink-muted)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--success-ink)]" />
                  <span>KAYSERİ / TR • {studioTime} TRT</span>
                </span>
              )}
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex cursor-pointer items-center gap-1 text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
              >
                <span>{lang === 'tr' ? 'Yukarı' : 'Top'}</span>
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* KVKK & Privacy Notice Modal (Full Focus Trap + Scroll Lock + Semantic Tokens) */}
      <AnimatePresence>
        {privacyOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPrivacyOpen(false)}
            className="fixed inset-0 z-[115] flex items-center justify-center bg-[var(--bg-backdrop)] p-4 backdrop-blur-md"
          >
            <motion.div
              ref={privacyModalRef}
              role="dialog"
              aria-modal="true"
              aria-label={
                lang === 'tr'
                  ? 'KVKK Aydınlatma Metni ve Gizlilik Politikası'
                  : 'Privacy Policy & KVKK'
              }
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="esmora-surface-solid relative max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-3xl p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                aria-label={lang === 'tr' ? 'Kapat' : 'Close'}
                className="absolute top-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--ink-primary)]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2 font-mono text-xs text-[var(--accent-ink)]">
                <ShieldCheck className="h-4 w-4 text-[var(--accent)]" />
                <span>6698 SAYILI KVKK &amp; GİZLİLİK</span>
              </div>
              <h3 className="mt-2 pr-10 font-display text-xl font-bold text-[var(--ink-primary)] sm:text-2xl">
                {lang === 'tr'
                  ? 'Kişisel Verilerin Korunması & Gizlilik Aydınlatma Metni'
                  : 'Privacy Policy & KVKK Data Notice'}
              </h3>

              <div className="mt-4 space-y-3 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                <p>
                  <strong className="text-[var(--ink-primary)]">Veri Sorumlusu:</strong> ESMORA
                  Yazılım (Kayseri, Türkiye —{' '}
                  <a
                    href={`mailto:${STUDIO_EMAIL}`}
                    className="text-[var(--accent-ink)] underline"
                  >
                    {STUDIO_EMAIL}
                  </a>{' '}
                  / {STUDIO_PHONE_DISPLAY}).
                </p>
                <p>
                  <strong className="text-[var(--ink-primary)]">
                    İşlenen Veriler &amp; Amaç:
                  </strong>{' '}
                  İletişim formu ve ESMORA AI sohbet ekranı üzerinden paylaştığınız ad, e-posta
                  adresi ve proje özeti bilgileri yalnızca size teklif hazırlamak, teknik
                  değerlendirme yapmak ve iletişim talebinize dönüş sağlamak amacıyla işlenir;
                  üçüncü taraf reklam veya pazarlama şirketleriyle paylaşılmaz.
                </p>
                <p>
                  <strong className="text-[var(--ink-primary)]">
                    Çerez &amp; Yerel Depolama:
                  </strong>{' '}
                  Sitemiz reklam veya takip çerezi kullanmaz. Yalnızca dil ve gece/gündüz tema
                  tercihiniz tarayıcınızın yerel depolamasında (`localStorage`) saklanır.
                </p>
                <p>
                  <strong className="text-[var(--ink-primary)]">KVKK Madde 11 Haklarınız:</strong>{' '}
                  Kişisel verilerinizin işlenip işlenmediğini öğrenme, düzeltilmesini veya
                  silinmesini talep etme haklarınızı dilediğiniz zaman{' '}
                  <a
                    href={`mailto:${STUDIO_EMAIL}`}
                    className="text-[var(--accent-ink)] underline"
                  >
                    {STUDIO_EMAIL}
                  </a>{' '}
                  üzerinden kullanabilirsiniz.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
