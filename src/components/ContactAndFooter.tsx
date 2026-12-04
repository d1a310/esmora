import { useState } from 'react';
import type { FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  Layers,
  Mail,
  Play,
  Send,
  Sparkles,
} from 'lucide-react';
import { EsmoraLogo } from './EsmoraLogo';
import { MagneticButton } from './MagneticButton';
import { ScrambleText } from './ScrambleText';
import type { Language, SiteContent } from '../data/esmoraData';

interface ContactAndFooterProps {
  contact: SiteContent['contactSection'];
  footer: SiteContent['footer'];
  nav: SiteContent['nav'];
  lang: Language;
  onToggleLang: (lang: Language) => void;
  onReplayIntro: () => void;
}

export function ContactAndFooter({
  contact,
  footer,
  nav,
  lang,
  onToggleLang,
  onReplayIntro,
}: ContactAndFooterProps) {
  const [selectedType, setSelectedType] = useState<number>(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setDetails('');
    setSubmitted(false);
  };

  return (
    <>
      <section id="contact" className="relative z-10 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5"
            >
              <span className="esmora-holo inline-block rounded-full px-4 py-1.5 font-mono text-xs font-semibold tracking-wider text-[#ff75b5]">
                <ScrambleText text={contact.eyebrow} />
              </span>
              <h2 className="esmora-chrome-text mt-5 font-display text-3xl leading-tight font-bold sm:text-4xl">
                {contact.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/70">
                {contact.subtitle}
              </p>

              <div className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-300">
                <span className="h-2 w-2 animate-ping rounded-full bg-emerald-400" />
                <span>{contact.availability}</span>
              </div>

              <div className="mt-8 space-y-4">
                <div className="esmora-holo flex items-center gap-4 rounded-2xl p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-[#ff2a7a]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] text-white/50 uppercase">
                      {contact.directEmailLabel}
                    </div>
                    <a
                      href="mailto:hello@esmora.tech"
                      className="font-display text-base font-semibold text-white hover:text-[#ff75b5]"
                    >
                      hello@esmora.tech
                    </a>
                  </div>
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
              className="lg:col-span-7"
            >
              <div className="esmora-holo rounded-3xl p-6 sm:p-8">
                {submitted ? (
                  <div className="flex flex-col items-center py-12 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/40 bg-emerald-500/15 text-emerald-300">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <h3 className="mt-6 font-display text-2xl font-bold text-white">
                      {contact.form.successTitle}
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-white/70">
                      {contact.form.successMessage}
                    </p>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="mt-8 cursor-pointer rounded-full border border-white/20 bg-white/[0.05] px-6 py-3 text-xs font-semibold text-white hover:border-[#ff2a7a]"
                    >
                      {contact.form.sendAnother}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="mb-2 block text-xs font-semibold text-white/80">
                          {contact.form.nameLabel}
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={contact.form.namePlaceholder}
                          className="w-full rounded-2xl border border-white/12 bg-black/50 px-4 py-3.5 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-[#ff2a7a]"
                        />
                      </div>
                      <div>
                        <label className="mb-2 block text-xs font-semibold text-white/80">
                          {contact.form.emailLabel}
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder={contact.form.emailPlaceholder}
                          className="w-full rounded-2xl border border-white/12 bg-black/50 px-4 py-3.5 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-[#ff2a7a]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-2.5 block text-xs font-semibold text-white/80">
                        {contact.form.typeLabel}
                      </label>
                      <div className="flex flex-wrap gap-2.5">
                        {contact.form.types.map((typeLabel, idx) => {
                          const isSelected = selectedType === idx;
                          return (
                            <button
                              key={typeLabel}
                              type="button"
                              onClick={() => setSelectedType(idx)}
                              className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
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
                      <label className="mb-2 block text-xs font-semibold text-white/80">
                        {contact.form.detailsLabel}
                      </label>
                      <textarea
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

      {/* Monumental Footer */}
      <footer className="relative z-10 overflow-hidden border-t border-white/10 bg-[#030106]/90 pt-16 pb-10 backdrop-blur-xl">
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
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1 font-mono text-[11px] text-white/80 transition-colors hover:border-[#ff2a7a] hover:text-white"
                >
                  <Play className="h-3 w-3 fill-current text-[#ff2a7a]" />
                  <span>{footer.replayIntro}</span>
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-12">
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
                  DİL / LANGUAGE
                </div>
                <div className="mt-4 flex gap-2">
                  {(['tr', 'en'] as const).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => onToggleLang(code)}
                      className={`cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold uppercase transition-colors ${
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

          <div className="pointer-events-none mt-12 select-none overflow-hidden text-center">
            <span className="bg-gradient-to-b from-white/18 via-[#ff2a7a]/10 to-transparent bg-clip-text font-display text-[17vw] leading-none font-bold tracking-[0.14em] text-transparent sm:text-[13vw]">
              ESMORA
            </span>
          </div>

          <div className="mt-4 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row">
            <span>{footer.rights}</span>
            <span className="font-mono">3D WEBGL ENGINE // ESMORA</span>
          </div>
        </div>
      </footer>
    </>
  );
}
