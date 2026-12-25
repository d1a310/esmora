import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const baseHtmlPath = path.join(distDir, 'index.html');
const seoPagesPath = path.join(rootDir, 'src', 'data', 'seoPages.json');

const SITE_ORIGIN = 'https://www.esmora.com.tr';
const PAGES = JSON.parse(fs.readFileSync(seoPagesPath, 'utf8'));

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildHomeStaticMarkup() {
  const serviceLinks = PAGES.map(
    (p) =>
      `<li><a href="${p.path}"><strong>${esc(p.tr.navLabel)}</strong> — ${esc(p.tr.description)}</a></li>`
  ).join('\n          ');

  return `
      <div style="max-width:960px;margin:0 auto;padding:64px 20px;font-family:'Plus Jakarta Sans',system-ui,sans-serif;color:#f5f3f0">
        <header>
          <p>ESMORA YAZILIM — KAYSERİ &amp; TÜRKİYE</p>
          <h1>ESMORA Yazılım — Kayseri Web Tasarım, Özel Web Sitesi, E-Ticaret, Mobil Uygulama &amp; SaaS Stüdyosu</h1>
          <p>Kayseri merkezli bağımsız yazılım stüdyosu ESMORA Yazılım; sıfır hazır şablonla yüksek hızlı kurumsal web siteleri, özel e-ticaret platformları, iOS &amp; Android mobil uygulamalar ve ölçeklenebilir bulut SaaS sistemleri geliştirir.</p>
        </header>
        <main>
          <section>
            <h2>Hizmetlerimiz</h2>
            <ul>
            ${serviceLinks}
            </ul>
          </section>
          <section>
            <h2>Canlı Müşteri Projelerimiz</h2>
            <ul>
              <li><a href="https://www.tugonxgaming.com/">TUGON-X BİLGİSAYAR (Kayseri)</a> — Sıfır &amp; 2. El Toplama PC Mağazası, Canlı Redis Stok Paneli &amp; WhatsApp Sepet</li>
              <li><a href="https://www.twinsled.com.tr/">TwinsLED (Kayseri)</a> — Özel Neon &amp; LED Tasarım Stüdyosu ve E-Ticaret</li>
            </ul>
          </section>
        </main>
        <footer>
          <p>Kayseri, Türkiye • Telefon &amp; WhatsApp: <a href="tel:+905533694517">0553 369 45 17</a> • E-posta: <a href="mailto:esmorayazilim@gmail.com">esmorayazilim@gmail.com</a> • Instagram: <a href="https://www.instagram.com/esmora.tech/">@esmora.tech</a></p>
        </footer>
      </div>`;
}

function buildServiceStaticMarkup(record) {
  const page = record.tr;
  const sectionsHtml = page.sections
    .map(
      (s) => `
        <section>
          <h2>${esc(s.heading)}</h2>
          <p>${esc(s.body)}</p>
          <ul>${s.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
        </section>`
    )
    .join('\n');

  const faqsHtml = page.faqs
    .map(
      (f) => `
        <article>
          <h3>${esc(f.q)}</h3>
          <p>${esc(f.a)}</p>
        </article>`
    )
    .join('\n');

  const otherLinks = PAGES.filter((p) => p.path !== record.path)
    .map((p) => `<li><a href="${p.path}">${esc(p.tr.navLabel)}</a></li>`)
    .join('');

  return `
      <div style="max-width:960px;margin:0 auto;padding:64px 20px;font-family:'Plus Jakarta Sans',system-ui,sans-serif;color:#f5f3f0">
        <nav aria-label="Breadcrumb"><a href="/">ESMORA Yazılım Ana Sayfa</a> / <span>${esc(page.navLabel)}</span></nav>
        <main>
          <h1>${esc(page.h1)}</h1>
          <p>${esc(page.lead)}</p>
          ${sectionsHtml}
          <section>
            <h2>Sıkça Sorulan Sorular</h2>
            ${faqsHtml}
          </section>
          <section>
            <h2>Diğer ESMORA Yazılım Hizmetleri</h2>
            <ul>${otherLinks}</ul>
          </section>
        </main>
        <footer>
          <p>ESMORA Yazılım — Kayseri • <a href="tel:+905533694517">0553 369 45 17</a> • <a href="mailto:esmorayazilim@gmail.com">esmorayazilim@gmail.com</a> • <a href="https://www.instagram.com/esmora.tech/">@esmora.tech</a></p>
        </footer>
      </div>`;
}

function buildServiceJsonLd(record) {
  const page = record.tr;
  const url = `${SITE_ORIGIN}${record.path}`;
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: page.h1,
        description: page.description,
        url,
        provider: {
          '@type': 'ProfessionalService',
          '@id': `${SITE_ORIGIN}/#organization`,
          name: 'ESMORA Yazılım',
          url: `${SITE_ORIGIN}/`,
          logo: `${SITE_ORIGIN}/icon-512x512.png`,
          image: `${SITE_ORIGIN}/og-cover.jpg`,
          telephone: '+90-553-369-45-17',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Kayseri',
            addressRegion: 'Kayseri',
            addressCountry: 'TR',
          },
        },
        areaServed: [
          { '@type': 'City', name: 'Kayseri' },
          { '@type': 'Country', name: 'Türkiye' },
        ],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'ESMORA Yazılım', item: `${SITE_ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: page.navLabel, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: page.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  });
}

function replaceMeta(html, record) {
  const page = record.tr;
  const url = `${SITE_ORIGIN}${record.path}`;
  let out = html;
  out = out.replace(/<title>[^<]*<\/title>/, `<title>${esc(page.title)}</title>`);
  out = out.replace(
    /<link rel="canonical" href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${url}" />`
  );
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${esc(page.description)}" />`
  );
  out = out.replace(
    /<meta property="og:url" content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${url}" />`
  );
  out = out.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${esc(page.title)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${esc(page.description)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${esc(page.title)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${esc(page.description)}" />`
  );
  out = out.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">${buildServiceJsonLd(record)}</script>`
  );
  out = out.replace(
    '<div id="root"></div>',
    `<div id="root">${buildServiceStaticMarkup(record)}</div>`
  );
  return out;
}

function buildNotFoundHtml(html) {
  const links = PAGES.map(
    (p) => `<li><a href="${p.path}">${esc(p.tr.navLabel)}</a></li>`
  ).join('');

  let out = html;
  out = out.replace(
    /<title>[^<]*<\/title>/,
    '<title>404 — Sayfa Bulunamadı | ESMORA Yazılım</title>'
  );
  out = out.replace(
    /<meta name="robots" content="[^"]*"\s*\/>/,
    '<meta name="robots" content="noindex, follow" />'
  );
  out = out.replace(
    '<div id="root"></div>',
    `<div id="root"><main style="max-width:640px;margin:96px auto;padding:24px;font-family:'Plus Jakarta Sans',system-ui,sans-serif;color:#f5f3f0"><h1>404 — Sayfa Bulunamadı</h1><p>Aradığınız adres taşınmış veya kaldırılmış olabilir.</p><p><a href="/">ESMORA Ana Sayfaya Dön</a></p><ul>${links}</ul></main></div>`
  );
  return out;
}

const baseHtml = fs.readFileSync(baseHtmlPath, 'utf8');
if (!baseHtml.includes('<div id="root"></div>')) {
  throw new Error('Could not find <div id="root"></div> in dist/index.html');
}

// 1. Prerender Home (dist/index.html)
const homeHtml = baseHtml.replace(
  '<div id="root"></div>',
  `<div id="root">${buildHomeStaticMarkup()}</div>`
);
fs.writeFileSync(baseHtmlPath, homeHtml, 'utf8');

// 2. Prerender every dedicated SEO service route from Single Source of Truth (src/data/seoPages.json)
for (const record of PAGES) {
  const dir = path.join(distDir, record.slug);
  fs.mkdirSync(dir, { recursive: true });
  const pageHtml = replaceMeta(baseHtml, record);
  fs.writeFileSync(path.join(dir, 'index.html'), pageHtml, 'utf8');
}

// 3. Emit genuine static dist/404.html so Vercel returns real HTTP 404 (Zero Soft 404!)
fs.writeFileSync(path.join(distDir, '404.html'), buildNotFoundHtml(baseHtml), 'utf8');

console.log(
  `[prerender] Generated static HTML for /, ${PAGES.length} service routes (${PAGES.map((p) => p.path).join(', ')}), and 404.html`
);
