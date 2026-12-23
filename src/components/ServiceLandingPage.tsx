import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
  Phone,
  Sparkles,
} from 'lucide-react';
import { EsmoraLogo } from './EsmoraLogo';
import { SEO_SERVICE_PAGES, type SeoServicePage } from '../data/seoPages';

interface ServiceLandingPageProps {
  page: SeoServicePage;
  onNavigate: (path: string) => void;
}

export function ServiceLandingPage({ page, onNavigate }: ServiceLandingPageProps) {
  const waHref = `https://wa.me/905533694517?text=${encodeURIComponent(page.whatsappMessage)}`;
  const otherPages = SEO_SERVICE_PAGES.filter((p) => p.path !== page.path);

  return (
    <div className="esmora-noise relative min-h-screen w-full overflow-x-clip bg-[#040208] text-[#fdf8fb]">
      {/* Ambient Plasma Glow */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_at_top,rgba(255,42,122,0.18)_0%,rgba(147,51,234,0.1)_42%,transparent_75%)]"
        aria-hidden="true"
      />

      {/* Sticky Top Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#040208]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="inline-flex items-center gap-2.5"
            aria-label="ESMORA Yazılım Ana Sayfa"
          >
            <EsmoraLogo size="sm" />
          </a>

          <nav className="hidden items-center gap-5 text-xs font-medium text-white/70 md:flex">
            {SEO_SERVICE_PAGES.map((item) => {
              const active = item.path === page.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.path);
                  }}
                  className={`transition-colors ${
                    active ? 'font-semibold text-[#ff75b5]' : 'hover:text-white'
                  }`}
                >
                  {item.navLabel}
                </a>
              );
            })}
          </nav>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#ff2a7a] to-[#9333ea] px-4 py-2 text-xs font-bold text-white shadow-[0_6px_22px_rgba(255,42,122,0.38)] transition hover:brightness-110"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>Teklif Al</span>
          </a>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-5xl px-4 pt-10 pb-24 sm:px-6 sm:pt-16">
        {/* Breadcrumb / Back */}
        <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-white/55">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="inline-flex items-center gap-1.5 text-white/75 transition hover:text-[#ff75b5]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>ESMORA Ana Sayfa</span>
          </a>
          <span>ESMORA YAZILIM // KAYSERİ</span>
        </div>

        {/* Hero */}
        <div className="mt-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#ff2a7a]/35 bg-[#ff2a7a]/10 px-3.5 py-1.5 font-mono text-[10px] font-semibold tracking-wider text-[#ff8ec0]">
            <Sparkles className="h-3 w-3 text-[#ff2a7a]" />
            <span>{page.eyebrow}</span>
          </span>

          <h1 className="esmora-chrome-text mt-5 font-display text-3xl leading-[1.08] font-bold tracking-tight sm:text-5xl">
            {page.h1}
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/75 sm:text-lg">
            {page.lead}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3.5 text-sm font-bold text-[#04180C] shadow-[0_10px_30px_rgba(16,185,129,0.35)] transition hover:bg-emerald-400"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp’tan Hızlı Teklif Al</span>
            </a>

            <a
              href="tel:+905533694517"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 font-mono text-sm font-semibold text-white transition hover:border-[#ff2a7a]"
            >
              <Phone className="h-4 w-4 text-[#ff2a7a]" />
              <span>0553 369 45 17</span>
            </a>
          </div>
        </div>

        {/* Highlights Strip */}
        <div className="mt-12 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
          {page.highlights.map((h) => (
            <div key={h.label} className="esmora-holo rounded-2xl p-4">
              <div className="font-mono text-[10px] tracking-wider text-white/45 uppercase">
                {h.label}
              </div>
              <div className="mt-1.5 font-display text-sm font-bold text-white sm:text-base">
                {h.value}
              </div>
            </div>
          ))}
        </div>

        {/* Deep Content Sections */}
        <div className="mt-14 space-y-8">
          {page.sections.map((sec) => (
            <section key={sec.heading} className="esmora-holo rounded-3xl p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                {sec.heading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base">
                {sec.body}
              </p>
              <ul className="mt-6 space-y-3">
                {sec.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm text-white/85">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#ff2a7a]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        {/* Live Case Studies */}
        <section className="mt-14">
          <div className="font-mono text-xs font-semibold tracking-wider text-[#ff75b5] uppercase">
            // CANLI PROJELERİMİZ
          </div>
          <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
            Gerçek Canlı Referanslar
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {page.caseStudies.map((cs) => (
              <a
                key={cs.name}
                href={cs.url}
                target="_blank"
                rel="noopener noreferrer"
                className="esmora-holo group flex flex-col justify-between rounded-2xl p-5 transition hover:border-[#ff2a7a]/60"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-white group-hover:text-[#ff75b5]">
                      {cs.name}
                    </h3>
                    <ArrowUpRight className="h-4 w-4 text-[#ff2a7a] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-white/65 sm:text-sm">
                    {cs.summary}
                  </p>
                </div>
                <div className="mt-4 font-mono text-[11px] text-[#ff8ec0]">
                  {cs.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Service FAQs */}
        <section className="mt-14">
          <div className="font-mono text-xs font-semibold tracking-wider text-[#ff75b5] uppercase">
            // SIKÇA SORULAN SORULAR
          </div>
          <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
            Merak Edilenler
          </h2>
          <div className="mt-6 space-y-3.5">
            {page.faqs.map((faq) => (
              <div key={faq.q} className="esmora-holo rounded-2xl p-5">
                <h3 className="font-display text-base font-bold text-white">{faq.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Internal Cross-Links to Other ESMORA Services */}
        <section className="mt-14 border-t border-white/10 pt-10">
          <div className="font-mono text-xs font-semibold tracking-wider text-white/50 uppercase">
            DİĞER ESMORA YAZILIM HİZMETLERİ
          </div>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {otherPages.map((p) => (
              <a
                key={p.path}
                href={p.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(p.path);
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-xs font-semibold text-white/80 transition hover:border-[#ff2a7a] hover:text-white"
              >
                <span>{p.navLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#ff2a7a]" />
              </a>
            ))}
          </div>
        </section>
      </main>

      {/* Compact Footer */}
      <footer className="border-t border-white/10 py-8 text-center font-mono text-xs text-white/50">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-6">
          <span>© {new Date().getFullYear()} ESMORA Yazılım — Kayseri, Türkiye</span>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href="tel:+905533694517" className="hover:text-white">
              0553 369 45 17
            </a>
            <a href="mailto:isaa.aslannn@gmail.com" className="hover:text-white">
              isaa.aslannn@gmail.com
            </a>
            <a
              href="https://www.instagram.com/esmora.tech/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#ff75b5]"
            >
              @esmora.tech
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
