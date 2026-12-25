import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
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
  Play,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';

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
import { EsmoraLogo } from './EsmoraLogo';
import { MagneticButton } from './MagneticButton';
import { ScrambleText } from './ScrambleText';
import { soundEngine } from '../utils/soundEngine';
import type { ThemeMode } from '../utils/theme';
import { SEO_SERVICE_PAGES } from '../data/seoPages';
import type { Language, SiteContent } from '../data/esmoraData';

interface ContactAndFooterProps {
  contact: SiteContent['contactSection'];
  footer: SiteContent['footer'];
  nav: SiteContent['nav'];
  lang: Language;
  onToggleLang: (lang: Language) => void;
  theme: ThemeMode;
  onToggleTheme: (next?: ThemeMode, origin?: { x: number; y: number }) => void;
  onReplayIntro: () => void;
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
  onReplayIntro,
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

  // Full Keyboard Focus Trap + Scroll Lock + Focus Restore for KVKK Modal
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

  // Listen for Scope Estimator 1-click brief pre-fill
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
      setPrefilledNotice(true);
      window.setTimeout(() => setPrefilledNotice(false), 4000);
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
      // Fallback: never lose user brief even if offline — prepare instant WhatsApp/Email handoff honestly
      setServerDelivered(false);
      setSubmitError(
        lang === 'tr'
          ? 'Sunucuya anlık bağlantı kurulamadı, ancak özetiniz hazırlandı — tekrar deneyebilir veya aşağıdaki WhatsApp / E-Posta butonuyla tek tıkla gönderebilirsiniz.'
          : 'Could not reach the server directly, but your brief is ready — you can retry or send it with one click via WhatsApp or Email below.'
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

  return (
    <>
      <section id="contact" className="esmora-section-defer relative z-10 overflow-x-clip py-20 sm:py-32">
        <div className="esmora-container">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
              className="min-w-0 lg:col-span-5"
            >
              <span className="esmora-holo inline-block rounded-full px-4 py-1.5 font-mono text-xs font-semibold tracking-wider text-[#ff75b5]">
                <ScrambleText text={contact.eyebrow} />
              </span>
              <h2 className="esmora-chrome-text mt-5 font-display text-3xl leading-tight font-bold sm:text-4xl">
                {contact.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base">
                {contact.subtitle}
              </p>

              <div className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-300">
                <span className="h-2 w-2 animate-ping rounded-full bg-emerald-400" />
                <span>{contact.availability}</span>
              </div>

              <div className="mt-8 space-y-4">
                <div className="esmora-holo flex items-center justify-between gap-3 rounded-2xl p-4">
                  <div className="flex min-w-0 items-center gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-[#ff2a7a]">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] text-white/50 uppercase">
                        {lang === 'tr' ? 'TELEFON & WHATSAPP' : 'PHONE & WHATSAPP'}
                      </div>
                      <a
                        href={STUDIO_PHONE_HREF}
                        className="block truncate font-display text-sm font-semibold text-white hover:text-[#ff75b5] sm:text-base"
                      >
                        {STUDIO_PHONE_DISPLAY}
                      </a>
                    </div>
                  </div>
                  <a
                    href={whatsappDirectHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/12 px-3 py-1.5 font-mono text-[10px] font-semibold text-emerald-300 transition-colors hover:border-emerald-400 hover:bg-emerald-500/20 hover:text-white"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>

                <a
                  href={STUDIO_INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="esmora-holo group flex items-center justify-between gap-3 rounded-2xl p-4 transition-colors hover:border-[#ff2a7a]/50"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-[#ff2a7a]">
                      <InstagramGlyph className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] text-white/50 uppercase">
                        INSTAGRAM
                      </div>
                      <div className="truncate font-display text-sm font-semibold text-white transition-colors group-hover:text-[#ff75b5] sm:text-base">
                        @esmora.tech
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-white/45 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#ff2a7a]" />
                </a>

                <div className="esmora-holo flex items-center justify-between gap-3 rounded-2xl p-4">
                  <div className="flex min-w-0 items-center gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-[#ff2a7a]">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] text-white/50 uppercase">
                        {contact.directEmailLabel}
                      </div>
                      <a
                        href="mailto:esmorayazilim@gmail.com"
                        className="block truncate font-display text-sm font-semibold text-white hover:text-[#ff75b5] sm:text-base"
                      >
                        esmorayazilim@gmail.com
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={lang === 'tr' ? 'E-postayı kopyala' : 'Copy email'}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1.5 font-mono text-[10px] text-white/80 transition-colors hover:border-[#ff2a7a] hover:text-white"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-300">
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

                <div className="esmora-holo flex items-center gap-4 rounded-2xl p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-[#ff2a7a]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] text-white/50 uppercase">
                      {contact.responseSlaLabel}
                    </div>
                    <div className="font-display text-base font-semibold text-white">
                      {contact.responseSlaValue}
                    </div>
                  </div>
                </div>

                <div className="esmora-holo flex items-center gap-4 rounded-2xl p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-[#ff2a7a]">
                    <Layers className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] text-white/50 uppercase">
                      {contact.locationLabel}
                    </div>
                    <div className="font-display text-base font-semibold text-white">
                      {contact.locationValue}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Interactive Brief Form */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65 }}
              className="min-w-0 lg:col-span-7"
            >
              <div className="esmora-holo rounded-3xl p-5 sm:p-8">
                {submitted ? (
                  <div className="flex flex-col items-center py-8 text-center sm:py-10">
                    {submitError ? (
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-400/45 bg-amber-500/15 text-amber-300">
                        <AlertTriangle className="h-8 w-8" />
                      </div>
                    ) : (
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/40 bg-emerald-500/15 text-emerald-300">
                        <CheckCircle2 className="h-8 w-8" />
                      </div>
                    )}
                    <h3 className="mt-5 font-display text-2xl font-bold text-white">
                      {submitError
                        ? lang === 'tr'
                          ? 'Sunucuya Anlık Ulaşılamadı — Özetiniz Hazır'
                          : 'Server Unreachable — Your Brief Is Ready'
                        : serverDelivered
                          ? contact.form.successTitle
                          : lang === 'tr'
                            ? 'Proje Özetiniz Hazır — Hemen Gönderin'
                            : 'Your Brief Is Ready — Send Now'}
                    </h3>
                    <p className="mt-2.5 max-w-md text-sm leading-relaxed text-white/75">
                      {submitError
                        ? submitError
                        : serverDelivered
                          ? contact.form.successMessage
                          : lang === 'tr'
                            ? 'Talebiniz kayıt altına alındı. En hızlı dönüş (genellikle aynı gün) için aşağıdaki WhatsApp veya E-Posta butonuna tek dokunuşla gönderebilirsiniz.'
                            : 'Your summary has been prepared. For the fastest response, tap WhatsApp or Email below to send it directly to our studio.'}
                    </p>

                    <div className="mt-6 w-full max-w-md rounded-2xl border border-white/10 bg-black/50 p-4 text-left font-mono text-xs text-white/75">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] tracking-wider text-[#ff75b5] uppercase">
                        <span>{selectedTypeLabel}</span>
                        <span className="text-white/55">{selectedTimelineLabel}</span>
                      </div>
                      <div className="mt-1.5 font-semibold text-white">{name}</div>
                      <div className="text-white/60">{email}</div>
                    </div>

                    <div className="mt-6 flex w-full max-w-md flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:justify-center">
                      {submitError && (
                        <button
                          type="button"
                          disabled={submitting}
                          onClick={() => void dispatchBrief()}
                          className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-bold text-white transition hover:border-[#ff2a7a]"
                        >
                          {submitting ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <RotateCcw className="h-4 w-4" />
                          )}
                          <span>{lang === 'tr' ? 'Tekrar Dene' : 'Retry'}</span>
                        </button>
                      )}
                      <a
                        href={whatsappBriefHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-emerald-500 px-5 py-2.5 text-xs font-bold text-[#04180C] shadow-[0_8px_24px_rgba(16,185,129,0.35)] transition hover:bg-emerald-400"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>
                          {lang === 'tr' ? 'WhatsApp ile Gönder' : 'Send via WhatsApp'}
                        </span>
                      </a>
                      <a
                        href={mailtoHref}
                        data-brand-solid
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#ff2a7a] to-[#9333ea] px-5 py-2.5 text-xs font-bold text-white shadow-[0_8px_24px_rgba(255,42,122,0.4)]"
                      >
                        <Mail className="h-4 w-4" />
                        <span>
                          {lang === 'tr' ? 'E-Posta ile Gönder' : 'Send via Email App'}
                        </span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyBrief}
                        className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-5 py-2.5 text-xs font-semibold text-white hover:border-[#ff2a7a]"
                      >
                        {copiedBrief ? (
                          <Check className="h-4 w-4 text-emerald-400" />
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
                      className="mt-5 cursor-pointer text-xs font-medium text-white/55 underline underline-offset-4 hover:text-white"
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
                      <div className="flex items-center gap-2 rounded-2xl border border-[#ff2a7a]/45 bg-[#ff2a7a]/15 px-4 py-2.5 font-mono text-xs text-pink-100">
                        <Sparkles className="h-4 w-4 shrink-0 text-[#ff2a7a]" />
                        <span>
                          {lang === 'tr'
                            ? 'Kapsam hesaplayıcı seçimleriniz forma aktarıldı!'
                            : 'Your scope estimator blueprint has been loaded into the form!'}
                        </span>
                      </div>
                    )}
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="esmora-name"
                          className="mb-2 block text-xs font-semibold text-white/80"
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
                          className="w-full rounded-2xl border border-white/12 bg-black/50 px-4 py-3.5 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-[#ff2a7a]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="esmora-email"
                          className="mb-2 block text-xs font-semibold text-white/80"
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
                          className="w-full rounded-2xl border border-white/12 bg-black/50 px-4 py-3.5 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-[#ff2a7a]"
                        />
                      </div>
                    </div>

                    <div>
                      <span className="mb-2.5 block text-xs font-semibold text-white/80">
                        {contact.form.typeLabel}
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {contact.form.types.map((typeLabel, idx) => {
                          const isSelected = selectedType === idx;
                          return (
                            <button
                              key={typeLabel}
                              type="button"
                              data-brand-solid={isSelected ? '' : undefined}
                              aria-pressed={isSelected}
                              onClick={() => {
                                soundEngine.playClick();
                                setSelectedType(idx);
                              }}
                              className={`min-h-[40px] cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                                isSelected
                                  ? 'border border-white/30 bg-gradient-to-r from-[#ff2a7a] to-[#9333ea] text-white shadow-[0_0_20px_rgba(255,42,122,0.45)]'
                                  : 'border border-white/12 bg-black/45 text-white/70 hover:border-white/30 hover:text-white'
                              }`}
                            >
                              {typeLabel}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <span className="mb-2.5 block text-xs font-semibold text-white/80">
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
                              className={`min-h-[38px] cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium transition-all sm:text-xs ${
                                isSelected
                                  ? 'border border-[#ff2a7a]/70 bg-[#ff2a7a]/20 text-white'
                                  : 'border border-white/12 bg-black/45 text-white/65 hover:border-white/30 hover:text-white'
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
                        className="mb-2 block text-xs font-semibold text-white/80"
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
                        className="w-full resize-none rounded-2xl border border-white/12 bg-black/50 p-4 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-[#ff2a7a]"
                      />
                    </div>

                    <div className="pt-1">
                      <MagneticButton
                        type="submit"
                        variant="primary"
                        className="w-full py-4 text-sm sm:text-base"
                      >
                        {submitting ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Sparkles className="h-4 w-4" />
                        )}
                        <span>
                          {submitting
                            ? lang === 'tr'
                              ? 'Gönderiliyor...'
                              : 'Sending...'
                            : contact.form.submitBtn}
                        </span>
                        {!submitting && <Send className="h-4 w-4" />}
                      </MagneticButton>
                      <p className="mt-3 text-center text-[11px] leading-relaxed text-white/65">
                        {lang === 'tr'
                          ? 'Formu göndererek iletişim talebinizin değerlendirilmesi için '
                          : 'By submitting, you agree to our '}
                        <button
                          type="button"
                          onClick={() => setPrivacyOpen(true)}
                          className="cursor-pointer font-medium text-[#ff8ec0] underline underline-offset-4 hover:text-white"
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
            </motion.div>
          </div>
        </div>
      </section>

      {/* Monumental Footer (Zero heavy backdrop-blur over WebGL) */}
      <footer className="relative z-10 overflow-hidden border-t border-white/10 bg-[#040208]/95 pt-14 pb-10 sm:pt-16">
        <div className="esmora-container">
          <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
            <div className="max-w-md">
              <EsmoraLogo size="lg" subtitle="QUANTUM STUDIO" />
              <p className="mt-4 text-sm leading-relaxed text-white/60">
                {footer.tagline}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-4">
                <div className="inline-flex items-center gap-2 font-mono text-xs text-emerald-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span>{footer.status}</span>
                </div>
                <button
                  type="button"
                  onClick={onReplayIntro}
                  className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1 font-mono text-[11px] text-white/80 transition-colors hover:border-[#ff2a7a] hover:text-white"
                >
                  <Play className="h-3 w-3 fill-current text-[#ff2a7a]" />
                  <span>{footer.replayIntro}</span>
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-10 sm:gap-12">
              <div>
                <div className="font-mono text-xs font-semibold tracking-wider text-[#ff75b5] uppercase">
                  {footer.quickLinks}
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-white/65">
                  <li>
                    <a href="#about" className="hover:text-white">
                      {nav.about}
                    </a>
                  </li>
                  <li>
                    <a href="#capabilities" className="hover:text-white">
                      {nav.capabilities}
                    </a>
                  </li>
                  <li>
                    <a href="#completed" className="hover:text-white">
                      {nav.completed}
                    </a>
                  </li>
                  <li>
                    <a href="#upcoming" className="hover:text-white">
                      {nav.upcoming}
                    </a>
                  </li>
                  <li>
                    <a href="#contact" className="hover:text-white">
                      {nav.contact}
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <div className="font-mono text-xs font-semibold tracking-wider text-[#ff75b5] uppercase">
                  {lang === 'tr' ? 'HİZMETLERİMİZ' : 'SERVICES'}
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-white/65">
                  {SEO_SERVICE_PAGES.map((sp) => (
                    <li key={sp.path}>
                      <a
                        href={sp.path}
                        onClick={(e) => {
                          if (onNavigate) {
                            e.preventDefault();
                            onNavigate(sp.path);
                          }
                        }}
                        className="hover:text-white"
                      >
                        {sp.navLabel}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="font-mono text-xs font-semibold tracking-wider text-[#ff75b5] uppercase">
                  {lang === 'tr' ? 'DİREKT HAT' : 'DIRECT LINE'}
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-white/65">
                  <li>
                    <a
                      href={STUDIO_PHONE_HREF}
                      className="inline-flex items-center gap-2 hover:text-white"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#ff2a7a]" />
                      <span>{STUDIO_PHONE_DISPLAY}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={whatsappDirectHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 hover:text-emerald-300"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-emerald-400" />
                      <span>WhatsApp</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={STUDIO_INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 hover:text-[#ff75b5]"
                    >
                      <InstagramGlyph className="h-3.5 w-3.5 text-[#ff2a7a]" />
                      <span>@esmora.tech</span>
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <div className="font-mono text-xs font-semibold tracking-wider text-[#ff75b5] uppercase">
                  {lang === 'tr' ? 'TEMA & DİL' : 'THEME & LANG'}
                </div>
                <div className="mt-4 flex flex-col gap-2.5">
                  <div className="flex gap-2">
                    {(
                      [
                        { key: 'dark' as const, label: lang === 'tr' ? 'Gece' : 'Night', Icon: Moon },
                        { key: 'light' as const, label: lang === 'tr' ? 'Gündüz' : 'Day', Icon: Sun },
                      ] as const
                    ).map(({ key, label, Icon }) => {
                      const active = theme === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          data-brand-solid={active ? '' : undefined}
                          onClick={(e) => {
                            const rect = e.currentTarget.getBoundingClientRect();
                            onToggleTheme(key, {
                              x: rect.left + rect.width / 2,
                              y: rect.top + rect.height / 2,
                            });
                          }}
                          className={`inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold transition-colors ${
                            active
                              ? 'bg-gradient-to-r from-[#ff2a7a] to-[#9333ea] text-white'
                              : 'border border-white/15 text-white/65 hover:text-white'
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
                          data-brand-solid={active ? '' : undefined}
                          onClick={() => {
                            soundEngine.playClick();
                            onToggleLang(code);
                          }}
                          className={`min-h-[36px] cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold uppercase transition-colors ${
                            active
                              ? 'bg-gradient-to-r from-[#ff2a7a] to-[#9333ea] text-white'
                              : 'border border-white/15 text-white/60 hover:text-white'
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

          <div className="pointer-events-none relative mt-10 select-none overflow-hidden py-4 text-center sm:mt-12 sm:py-6">
            {/* Ambient Cyber-Rose Radial Backlight (Zero Gaussian blur filter over WebGL!) */}
            <div className="absolute inset-x-0 top-1/2 mx-auto h-32 w-4/5 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,42,122,0.22)_0%,rgba(147,51,234,0.10)_42%,transparent_72%)] sm:h-44" />
            <span className="esmora-footer-neon relative z-10 inline-block font-display text-[clamp(2.8rem,12.5vw,11.5rem)] leading-none font-bold tracking-[0.1em] sm:tracking-[0.14em]">
              ESM<span className="esmora-neon-flicker">O</span>RA
            </span>
          </div>

          <div className="mt-4 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/70 sm:flex-row">
            <span>{footer.rights}</span>
            <div className="flex flex-wrap items-center justify-center gap-4 font-mono text-[11px]">
              <button
                type="button"
                onClick={() => setPrivacyOpen(true)}
                className="inline-flex cursor-pointer items-center gap-1.5 text-white/75 underline-offset-4 transition-colors hover:text-[#ff8ec0] hover:underline"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-[#ff2a7a]" />
                <span>{lang === 'tr' ? 'KVKK & Gizlilik' : 'Privacy & KVKK'}</span>
              </button>
              {studioTime && (
                <span className="inline-flex items-center gap-1.5 text-white/75">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span>KAYSERİ / TR // {studioTime} TRT</span>
                </span>
              )}
              <span>ESMORA STUDIO</span>
            </div>
          </div>

          <p className="mt-4 text-center font-mono text-[10px] leading-relaxed tracking-wider text-white/60">
            {lang === 'tr'
              ? 'Kayseri Web Tasarım • Kayseri Web Sitesi • Kayseri Yazılım Firması • E-Ticaret Sitesi • iOS & Android Mobil Uygulama • Bulut SaaS Sistemleri • Kayseri & Tüm Türkiye'
              : 'Kayseri Web Design • Custom Websites & E-Commerce • iOS & Android Mobile App Development • Cloud SaaS Systems • Kayseri, Turkey & Global'}
          </p>
        </div>
      </footer>

      {/* KVKK & Gizlilik Aydınlatma Modalı */}
      <AnimatePresence>
        {privacyOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPrivacyOpen(false)}
            className="fixed inset-0 z-[115] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              ref={privacyModalRef}
              role="dialog"
              aria-modal="true"
              aria-label={lang === 'tr' ? 'KVKK Aydınlatma Metni ve Gizlilik Politikası' : 'Privacy Policy & KVKK'}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="esmora-holo relative max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-3xl p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                aria-label={lang === 'tr' ? 'Kapat' : 'Close'}
                className="absolute top-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white/80 hover:border-[#ff2a7a] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2 font-mono text-xs text-[#ff75b5]">
                <ShieldCheck className="h-4 w-4" />
                <span>6698 SAYILI KVKK &amp; GİZLİLİK</span>
              </div>
              <h3 className="mt-2 pr-10 font-display text-xl font-bold text-white sm:text-2xl">
                {lang === 'tr'
                  ? 'Kişisel Verilerin Korunması & Gizlilik Aydınlatma Metni'
                  : 'Privacy Policy & KVKK Data Notice'}
              </h3>

              <div className="mt-4 space-y-3 text-xs leading-relaxed text-white/80 sm:text-sm">
                <p>
                  <strong>Veri Sorumlusu:</strong> ESMORA Yazılım (Kayseri, Türkiye —{' '}
                  <a href="mailto:esmorayazilim@gmail.com" className="text-[#ff8ec0] underline">
                    esmorayazilim@gmail.com
                  </a>{' '}
                  / 0553 369 45 17).
                </p>
                <p>
                  <strong>İşlenen Veriler &amp; Amaç:</strong> İletişim formu ve ESMORA AI sohbet ekranı
                  üzerinden paylaştığınız ad, e-posta adresi ve proje özeti bilgileri yalnızca size teklif
                  hazırlamak, teknik değerlendirme yapmak ve iletişim talebinize dönüş sağlamak amacıyla
                  işlenir; üçüncü taraf reklam veya pazarlama şirketleriyle paylaşılmaz.
                </p>
                <p>
                  <strong>Çerez &amp; Yerel Depolama:</strong> Sitemiz reklam/takip çerezi kullanmaz.
                  Yalnızca dil tercihiniz (`localStorage`) ve açılış animasyonu oturum tercihiniz
                  (`sessionStorage`) tarayıcınızda saklanır.
                </p>
                <p>
                  <strong>KVKK Madde 11 Haklarınız:</strong> Kişisel verilerinizin işlenip işlenmediğini
                  öğrenme, düzeltilmesini veya silinmesini talep etme haklarınızı dilediğiniz zaman{' '}
                  <a href="mailto:esmorayazilim@gmail.com" className="text-[#ff8ec0] underline">
                    esmorayazilim@gmail.com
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
