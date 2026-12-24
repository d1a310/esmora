import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Layers,
  Mail,
  MessageCircle,
  Phone,
  Play,
  Send,
  Sparkles,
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
import { SEO_SERVICE_PAGES } from '../data/seoPages';
import type { Language, SiteContent } from '../data/esmoraData';

interface ContactAndFooterProps {
  contact: SiteContent['contactSection'];
  footer: SiteContent['footer'];
  nav: SiteContent['nav'];
  lang: Language;
  onToggleLang: (lang: Language) => void;
  onReplayIntro: () => void;
  onNavigate?: (path: string) => void;
}

export function ContactAndFooter({
  contact,
  footer,
  nav,
  lang,
  onToggleLang,
  onReplayIntro,
  onNavigate,
}: ContactAndFooterProps) {
  const [selectedType, setSelectedType] = useState<number>(0);
  const [selectedTimeline, setSelectedTimeline] = useState<number>(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [studioTime, setStudioTime] = useState('');
  const [prefilledNotice, setPrefilledNotice] = useState(false);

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

  const STUDIO_EMAIL = 'isaa.aslannn@gmail.com';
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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    soundEngine.playClick();
    setSubmitted(true);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setDetails('');
    setSubmitted(false);
    setCopiedBrief(false);
  };

  return (
    <>
      <section id="contact" className="relative z-10 overflow-x-clip py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
                        href="mailto:isaa.aslannn@gmail.com"
                        className="block truncate font-display text-sm font-semibold text-white hover:text-[#ff75b5] sm:text-base"
                      >
                        isaa.aslannn@gmail.com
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
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/40 bg-emerald-500/15 text-emerald-300">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-bold text-white">
                      {contact.form.successTitle}
                    </h3>
                    <p className="mt-2.5 max-w-md text-sm leading-relaxed text-white/70">
                      {contact.form.successMessage}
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
                        <Sparkles className="h-4 w-4" />
                        <span>{contact.form.submitBtn}</span>
                        <Send className="h-4 w-4" />
                      </MagneticButton>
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
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
                  {lang === 'tr' ? 'DİL SEÇİMİ' : 'LANGUAGE'}
                </div>
                <div className="mt-4 flex gap-2">
                  {(['tr', 'en'] as const).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        onToggleLang(code);
                      }}
                      className={`min-h-[36px] cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold uppercase transition-colors ${
                        lang === code
                          ? 'bg-gradient-to-r from-[#ff2a7a] to-[#9333ea] text-white'
                          : 'border border-white/15 text-white/60 hover:text-white'
                      }`}
                    >
                      {code}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="pointer-events-none relative mt-10 select-none overflow-hidden py-4 text-center sm:mt-12 sm:py-6">
            {/* Ambient Cyber-Rose Neon Backlight */}
            <div className="absolute inset-x-0 top-1/2 mx-auto h-24 w-4/5 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,42,122,0.28)_0%,rgba(147,51,234,0.14)_48%,transparent_75%)] blur-2xl sm:h-36" />
            <span className="esmora-footer-neon relative z-10 inline-block font-display text-[clamp(2.8rem,12.5vw,11.5rem)] leading-none font-bold tracking-[0.1em] sm:tracking-[0.14em]">
              ESM<span className="esmora-neon-flicker">O</span>RA
            </span>
          </div>

          <div className="mt-4 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row">
            <span>{footer.rights}</span>
            <div className="flex flex-wrap items-center justify-center gap-4 font-mono text-[11px]">
              {studioTime && (
                <span className="inline-flex items-center gap-1.5 text-white/65">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span>KAYSERİ / TR // {studioTime} TRT</span>
                </span>
              )}
              <span>3D WEBGL ENGINE // ESMORA</span>
            </div>
          </div>

          <p className="mt-4 text-center font-mono text-[10px] leading-relaxed tracking-wider text-white/30">
            {lang === 'tr'
              ? 'Kayseri Web Tasarım • Kayseri Web Sitesi • Kayseri Yazılım Firması • E-Ticaret Sitesi • iOS & Android Mobil Uygulama • Bulut SaaS Sistemleri • Kayseri & Tüm Türkiye'
              : 'Kayseri Web Design • Custom Websites & E-Commerce • iOS & Android Mobile App Development • Cloud SaaS Systems • Kayseri, Turkey & Global'}
          </p>
        </div>
      </footer>
    </>
  );
}
