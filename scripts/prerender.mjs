import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const baseHtmlPath = path.join(distDir, 'index.html');

const SITE_ORIGIN = 'https://www.esmora.com.tr';

const PAGES = [
  {
    slug: 'kayseri-web-tasarim',
    path: '/kayseri-web-tasarim',
    navLabel: 'Kayseri Web Tasarım',
    title: 'Kayseri Web Tasarım & Özel Kurumsal Web Sitesi | ESMORA Yazılım',
    description:
      'Kayseri web tasarım ve özel kurumsal web sitesi geliştirme hizmeti. Hazır şablon kullanmadan yüksek hızlı, mobil uyumlu ve Google SEO odaklı web siteleri — ESMORA Yazılım.',
    h1: 'Kayseri Web Tasarım ve Özel Kurumsal Web Sitesi',
    lead: 'Hazır WordPress temalarıyla birbirinin kopyası siteler yerine; markanızın karakterine özel sıfırdan tasarlanan, 1 saniyenin altında açılan ve Google aramalarında üst sıraları hedefleyen kurumsal web siteleri inşa ediyoruz.',
    sections: [
      {
        heading: 'Neden Hazır Tema Değil, ESMORA Özel Web Tasarımı?',
        body: 'Kayseri’de işletmenizi arayan potansiyel müşterilerin %78’i sitenize cep telefonundan girer. Yavaş açılan, mobil yazıları taşan veya her sektörde aynı görünen şablon siteler güven kaybettirir ve Google sıralamasında geriye düşer.',
        bullets: [
          'Sıfır hazır tema: Markanıza özel tipografi, renk sistemi ve modern etkileşim mimarisi',
          'Milimetrik mobil uyumluluk: 320px küçük telefonlardan 4K ekranlara kadar kusursuz düzen',
          'Teknik Google SEO hazır teslim: Semantik HTML, Open Graph, canonical, sitemap ve yerel Kayseri şeması',
          'Kayseri içi yüz yüze proje planlama ve tüm Türkiye’ye uçtan uca destek',
        ],
      },
      {
        heading: 'Süreç Nasıl İşliyor?',
        body: 'Şeffaf, takvimli ve sürpriz maliyetsiz bir mühendislik süreci yürütüyoruz. Yayına çıkana kadar her aşamayı canlı önizleme linkinden kendi telefonunuzdan test edersiniz.',
        bullets: [
          '1. Keşif & Marka Analizi: Sektörünüz, Kayseri/Türkiye hedef kitleniz ve rakip analizi',
          '2. Özel Arayüz Tasarımı & Kodlama: Yüksek hızlı, SEO uyumlu ve dönüşüm odaklı geliştirme',
          '3. Google Search Console & Harita Entegrasyonu: İndeksleme, hız testi ve canlı yayın',
          '4. Yayın Sonrası Bakım: Hızlı güncelleme ve teknik destek hattı (0553 369 45 17)',
        ],
      },
    ],
    faqs: [
      {
        q: 'Kayseri web sitesi yaptırma fiyatları neye göre belirlenir?',
        a: 'Fiyat; sayfa sayısına, yönetim paneli veya e-ticaret/özel yazılım ihtiyacına ve çoklu dil desteğine göre şeffaf şekilde belirlenir. 0553 369 45 17 üzerinden 10 dakikada net teklif alabilirsiniz.',
      },
      {
        q: 'Yaptırdığım web sitesi Google’da çıkar mı?',
        a: 'Evet. Tüm projeler teknik SEO, statik/hızlı HTML yapısı, sitemap.xml, yerel Kayseri JSON-LD şeması ve Google Search Console kurulumu eksiksiz tamamlanarak teslim edilir.',
      },
    ],
  },
  {
    slug: 'e-ticaret-yazilimi',
    path: '/e-ticaret-yazilimi',
    navLabel: 'E-Ticaret Yazılımı',
    title: 'Kayseri E-Ticaret Sitesi & Özel Mağaza Yazılımı | ESMORA Yazılım',
    description:
      'Yüksek dönüşümlü özel e-ticaret sitesi, WhatsApp sipariş sepeti, iyzico/PayTR sanal POS ve canlı stok yönetim paneli — Kayseri ESMORA Yazılım.',
    h1: 'Kayseri E-Ticaret Sitesi ve Özel Mağaza Yazılımı',
    lead: 'Yıllık yüksek kira ve komisyon ödediğiniz yavaş paket sistemlere mahkûm olmayın. Mobil odaklı, ultra hızlı, canlı stok yönetimli ve WhatsApp ya da kredi kartı ödeme entegrasyonlu kendi e-ticaret altyapınıza sahip olun.',
    sections: [
      {
        heading: 'Satış Odaklı Özel E-Ticaret Altyapısı',
        body: 'E-ticarette her 1 saniyelik gecikme müşteri kaybı demektir. ESMORA Yazılım olarak ürün filtreleme, sepet ve ödeme adımlarını milisaniyelik tepki verecek şekilde sıfırdan geliştiriyoruz.',
        bullets: [
          'Kredi kartı (iyzico, PayTR, Stripe) veya Kayseri yerel esnafa özel Sepet → WhatsApp sipariş sistemi',
          'Telefondan tek dokunuşla ürün ekleme, fiyat güncelleme ve Tükendi işaretleme paneli',
          'Ürün bazlı Google Rich Snippet SEO desteği ve %0 ek platform komisyonu',
        ],
      },
    ],
    faqs: [
      {
        q: 'Mevcut ürünlerimi ve stoklarımı kendim güncelleyebilir miyim?',
        a: 'Evet. Size özel şifreli yönetim paneli üzerinden telefon veya bilgisayardan saniyeler içinde yeni ürün ekleyebilir, fiyat değiştirebilir veya tükendi durumuna alabilirsiniz.',
      },
    ],
  },
  {
    slug: 'mobil-uygulama',
    path: '/mobil-uygulama',
    navLabel: 'Mobil Uygulama',
    title: 'Kayseri iOS & Android Mobil Uygulama Geliştirme | ESMORA Yazılım',
    description:
      'Kayseri ve tüm Türkiye için iOS ve Android özel mobil uygulama geliştirme, API backend, yönetim paneli ve App Store / Google Play yayınlama hizmeti — ESMORA Yazılım.',
    h1: 'Kayseri iOS & Android Mobil Uygulama Geliştirme',
    lead: 'Fikrinizi veya mevcut iş süreçlerinizi iPhone ve Android kullanıcılarının cebine taşıyoruz. Akıcı 60 FPS arayüzler, güvenli bulut altyapısı ve App Store / Google Play yayın süreçleriyle uçtan uca mobil yazılım geliştiriyoruz.',
    sections: [
      {
        heading: 'Uçtan Uca Mobil Uygulama Mimarisi',
        body: 'Sadece arayüz çizip bırakmıyoruz; mobil uygulamanızın arkasındaki veritabanı, kullanıcı girişi, bildirim sistemi ve web yönetim panelini tek bir uyumlu sistem olarak kuruyoruz.',
        bullets: [
          'Modern UI/UX tasarım ve 60 FPS akıcı animasyon deneyimi',
          'Anlık bildirimler, canlı konum, randevu, sipariş ve abonelik sistemleri',
          'Apple App Store ve Google Play Store inceleme, gizlilik ve yayın yönetimi',
        ],
      },
    ],
    faqs: [
      {
        q: 'Mobil uygulamam hem iOS hem Android’de çalışacak mı?',
        a: 'Evet. Tek bir modern kod tabanıyla hem iPhone (iOS) hem Android cihazlarda yüksek performansla çalışan uygulamalar geliştiriyoruz.',
      },
    ],
  },
  {
    slug: 'saas-yazilim',
    path: '/saas-yazilim',
    navLabel: 'SaaS & Özel Yazılım',
    title: 'Özel Bulut SaaS, CRM & Yönetim Paneli Geliştirme | ESMORA Yazılım Kayseri',
    description:
      'Kayseri yazılım firması ESMORA Yazılım ile işletmenize özel bulut SaaS platformları, CRM/ERP takip sistemleri, yapay zeka entegrasyonları ve ölçeklenebilir web panelleri.',
    h1: 'Özel Bulut SaaS, CRM ve Web Yönetim Panelleri',
    lead: 'Excel tablolarında kaybolan iş süreçlerinizi veya küresel abonelikli yazılım (SaaS) fikrinizi güvenli, çok kullanıcılı ve ölçeklenebilir bulut sistemlerine dönüştürüyoruz.',
    sections: [
      {
        heading: 'İşletmenize Özel Yazılım Çözümleri',
        body: 'Her işletmenin iş akışı farklıdır. Sizi kalıba sokan hazır programlar yerine, tam olarak ekibinizin çalışma şekline göre kurgulanan web tabanlı özel paneller ve SaaS ürünleri yazıyoruz.',
        bullets: [
          'Çok kiracılı (multi-tenant) abonelik ve faturalandırma destekli SaaS ürünleri',
          'Müşteri takip (CRM), teknik servis kaydı, stok, cari ve sipariş yönetim panelleri',
          'Yapay zeka (LLM/Chatbot), WhatsApp Business, SMS ve e-fatura API entegrasyonları',
        ],
      },
    ],
    faqs: [
      {
        q: 'SaaS projemizin fikri ve kaynak kodları tamamen bize mi ait olacak?',
        a: '%100 evet. Geliştirilen tüm kaynak kodları, veritabanı şeması ve marka hakları sözleşmeli olarak tamamen size aittir.',
      },
    ],
  },
];

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildHomeStaticMarkup() {
  const serviceLinks = PAGES.map(
    (p) => `<li><a href="${p.path}"><strong>${esc(p.navLabel)}</strong> — ${esc(p.description)}</a></li>`
  ).join('\n          ');

  return `
      <div style="max-width:960px;margin:0 auto;padding:64px 20px;font-family:'Plus Jakarta Sans',system-ui,sans-serif;color:#fdf8fb">
        <header>
          <p>ESMORA YAZILIM // KAYSERİ &amp; TÜRKİYE</p>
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
            <h2>Canlı Referans Projelerimiz</h2>
            <ul>
              <li><a href="https://www.tugonxgaming.com/">TUGON-X BİLGİSAYAR (Kayseri)</a> — Sıfır &amp; 2. El Toplama PC Mağazası, İnteraktif PC Sihirbazı, Canlı Redis Stok Paneli &amp; WhatsApp Sepet</li>
              <li><a href="https://www.twinsled.com.tr/">TwinsLED (Kayseri)</a> — 3D WebGL Açılışlı Özel Neon &amp; LED Tasarım Stüdyosu ve E-Ticaret</li>
            </ul>
          </section>
        </main>
        <footer>
          <p>Kayseri, Türkiye • Telefon &amp; WhatsApp: <a href="tel:+905533694517">0553 369 45 17</a> • E-posta: <a href="mailto:esmorayazilim@gmail.com">esmorayazilim@gmail.com</a> • Instagram: <a href="https://www.instagram.com/esmora.tech/">@esmora.tech</a></p>
        </footer>
      </div>`;
}

function buildServiceStaticMarkup(page) {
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

  const otherLinks = PAGES.filter((p) => p.path !== page.path)
    .map((p) => `<li><a href="${p.path}">${esc(p.navLabel)}</a></li>`)
    .join('');

  return `
      <div style="max-width:960px;margin:0 auto;padding:64px 20px;font-family:'Plus Jakarta Sans',system-ui,sans-serif;color:#fdf8fb">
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

function buildServiceJsonLd(page) {
  const url = `${SITE_ORIGIN}${page.path}`;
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

function replaceMeta(html, page) {
  const url = `${SITE_ORIGIN}${page.path}`;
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
    `<script type="application/ld+json">${buildServiceJsonLd(page)}</script>`
  );
  out = out.replace(
    '<div id="root"></div>',
    `<div id="root"><div class="sr-only" style="position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0">${buildServiceStaticMarkup(page)}</div></div>`
  );
  return out;
}

const baseHtml = fs.readFileSync(baseHtmlPath, 'utf8');
if (!baseHtml.includes('<div id="root"></div>')) {
  throw new Error('Could not find <div id="root"></div> in dist/index.html');
}

// 1. Prerender Home (dist/index.html) — visually hidden pre-hydration shell (Zero FOUC flash on mobile, 100% readable by Googlebot!)
const homeHtml = baseHtml.replace(
  '<div id="root"></div>',
  `<div id="root"><div class="sr-only" style="position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0">${buildHomeStaticMarkup()}</div></div>`
);
fs.writeFileSync(baseHtmlPath, homeHtml, 'utf8');

// 2. Prerender every dedicated SEO service route (dist/<slug>/index.html)
for (const page of PAGES) {
  const dir = path.join(distDir, page.slug);
  fs.mkdirSync(dir, { recursive: true });
  const pageHtml = replaceMeta(baseHtml, page);
  fs.writeFileSync(path.join(dir, 'index.html'), pageHtml, 'utf8');
}

// 3. Emit genuine static dist/404.html so Vercel returns real HTTP 404 (Zero Soft 404!)
const notFoundLinks = PAGES.map(
  (p) => `<li><a href="${p.path}">${esc(p.navLabel)}</a></li>`
).join('');
let notFoundHtml = baseHtml;
notFoundHtml = notFoundHtml.replace(
  /<title>[^<]*<\/title>/,
  '<title>404 — Sayfa Bulunamadı | ESMORA Yazılım</title>'
);
notFoundHtml = notFoundHtml.replace(
  /<meta name="robots" content="[^"]*"\s*\/>/,
  '<meta name="robots" content="noindex, follow" />'
);
notFoundHtml = notFoundHtml.replace(
  '<div id="root"></div>',
  `<div id="root"><main style="max-width:640px;margin:96px auto;padding:24px;font-family:'Space Grotesk',system-ui,sans-serif;color:#fdf8fb"><h1>404 — Sayfa Bulunamadı</h1><p>Aradığınız adres taşınmış veya kaldırılmış olabilir.</p><p><a href="/">ESMORA Ana Sayfaya Dön</a></p><ul>${notFoundLinks}</ul></main></div>`
);
fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf8');

console.log(
  `[prerender] Generated static HTML for / + ${PAGES.length} service routes (${PAGES.map((p) => p.path).join(', ')}) + 404.html`
);
