export interface SeoServicePage {
  slug: string;
  path: string;
  code: string;
  reactorMode: 'web' | 'mobile' | 'saas';
  navLabel: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  h1Line1: string;
  h1Line2: string;
  lead: string;
  telemetryTitle: string;
  telemetryBadge: string;
  telemetryMetrics: { label: string; value: string; pct: number }[];
  techStack: string[];
  highlights: { code: string; label: string; value: string }[];
  sections: {
    code: string;
    heading: string;
    body: string;
    bullets: string[];
  }[];
  caseStudies: {
    name: string;
    tag: string;
    url: string;
    summary: string;
  }[];
  faqs: {
    code: string;
    q: string;
    a: string;
  }[];
  whatsappMessage: string;
}

export const SEO_SERVICE_PAGES: SeoServicePage[] = [
  {
    slug: 'kayseri-web-tasarim',
    path: '/kayseri-web-tasarim',
    code: '01',
    reactorMode: 'web',
    navLabel: 'Kayseri Web Tasarım',
    title: 'Kayseri Web Tasarım & Özel Kurumsal Web Sitesi | ESMORA Yazılım',
    description:
      'Kayseri web tasarım ve özel kurumsal web sitesi geliştirme hizmeti. Hazır şablon kullanmadan yüksek hızlı, mobil uyumlu ve Google SEO odaklı web siteleri — ESMORA Yazılım.',
    eyebrow: 'KAYSERİ WEB TASARIM // SIFIR ŞABLON MÜHENDİSLİK',
    h1: 'Kayseri Web Tasarım ve Özel Kurumsal Web Sitesi',
    h1Line1: 'Kayseri Web Tasarım',
    h1Line2: '& Özel Kurumsal Siteler.',
    lead: 'Hazır WordPress temalarıyla birbirinin kopyası siteler yerine; markanızın karakterine özel sıfırdan tasarlanan, 1 saniyenin altında açılan ve Google aramalarında üst sıraları hedefleyen kurumsal web siteleri inşa ediyoruz.',
    telemetryTitle: 'WEB ARCHITECTURE // ENGINEERING SPEC',
    telemetryBadge: 'EDGE PRERENDER • STATIC HTML',
    telemetryMetrics: [
      { label: 'Core Web Vitals Hedefi', value: '95+ / Edge', pct: 96 },
      { label: 'Teknik SEO & JSON-LD Kapsamı', value: 'Prerender + Şema', pct: 100 },
      { label: 'Mobil Uyumluluk (320px – 4K)', value: 'Responsive', pct: 100 },
      { label: 'Hazır Tema / Şablon Oranı', value: '%0 (Özel Kod)', pct: 100 },
    ],
    techStack: ['React 19', 'TypeScript', 'Tailwind v4', 'WebGL / 3D', 'Edge CDN', 'JSON-LD SEO'],
    highlights: [
      { code: '01', label: 'Teslim Süresi', value: '2 – 4 Hafta' },
      { code: '02', label: 'Mimari Altyapı', value: 'React + Edge CDN' },
      { code: '03', label: 'Google Hazırlığı', value: 'Prerender + JSON-LD' },
      { code: '04', label: 'Mülkiyet Hakkı', value: '%100 Kod & Domain' },
    ],
    sections: [
      {
        code: 'MODÜL 01',
        heading: 'Neden Hazır Tema Değil, ESMORA Özel Web Tasarımı?',
        body: 'Kayseri’de işletmenizi arayan potansiyel müşterilerin %78’i sitenize cep telefonundan girer. Yavaş açılan, mobil yazıları taşan veya her sektörde aynı görünen şablon siteler güven kaybettirir ve Google sıralamasında geriye düşer.',
        bullets: [
          'Sıfır hazır tema: Markanıza özel tipografi, renk sistemi ve modern etkileşim mimarisi',
          'Milimetrik mobil uyumluluk: 320px küçük telefonlardan 4K ekranlara kadar kusursuz düzen',
          'Teknik Google SEO hazır teslim: Statik HTML prerender, Open Graph, canonical, sitemap ve Kayseri yerel şeması',
          'Kayseri içi yüz yüze proje planlama ve tüm Türkiye’ye uçtan uca destek',
        ],
      },
      {
        code: 'MODÜL 02',
        heading: 'Şeffaf Mühendislik Süreci',
        body: 'Takvimli ve sürpriz maliyetsiz bir üretim süreci yürütüyoruz. Yayına çıkana kadar her aşamayı canlı önizleme linkinden kendi telefonunuzdan test edersiniz.',
        bullets: [
          '1. Keşif & Marka Analizi: Sektörünüz, Kayseri/Türkiye hedef kitleniz ve rakip analizi',
          '2. Özel Arayüz Tasarımı & Kodlama: Yüksek hızlı, SEO uyumlu ve dönüşüm odaklı geliştirme',
          '3. Google Search Console & Harita Entegrasyonu: İndeksleme, hız doğrulaması ve canlı yayın',
          '4. Yayın Sonrası Destek: Hızlı güncelleme ve direkt mühendis hattı (0553 369 45 17)',
        ],
      },
    ],
    caseStudies: [
      {
        name: 'TUGON-X BİLGİSAYAR',
        tag: 'KAYSERİ • CANLI E-TİCARET & LAB',
        url: 'https://www.tugonxgaming.com/',
        summary:
          '7 sayfalı özel bilgisayar mağazası, interaktif PC toplama sihirbazı, canlı Redis stok yönetim paneli ve WhatsApp sepet akışı.',
      },
      {
        name: 'TwinsLED',
        tag: 'KAYSERİ • 3D WEBGL & NEON STÜDYO',
        url: 'https://www.twinsled.com.tr/',
        summary:
          '3D WebGL açılışlı, interaktif neon tabela tasarlayıcılı ve yüksek dönüşümlü WhatsApp sipariş akışlı kurumsal & e-ticaret deneyimi.',
      },
    ],
    faqs: [
      {
        code: '01',
        q: 'Kayseri web sitesi yaptırma fiyatları neye göre belirlenir?',
        a: 'Fiyat; sayfa sayısına, yönetim paneli veya e-ticaret/özel yazılım ihtiyacına ve çoklu dil desteğine göre şeffaf şekilde belirlenir. 0553 369 45 17 üzerinden 10 dakikada net teklif alabilirsiniz.',
      },
      {
        code: '02',
        q: 'Yaptırdığım web sitesi Google’da çıkar mı?',
        a: 'Evet. Tüm projeler teknik SEO, statik/hızlı HTML yapısı, sitemap.xml, yerel Kayseri JSON-LD şeması ve Google Search Console kurulumu eksiksiz tamamlanarak teslim edilir.',
      },
      {
        code: '03',
        q: 'Siteyi yayına aldıktan sonra içerik veya ürün değiştirebilir miyim?',
        a: 'İhtiyacınıza göre telefonunuzdan bile tek tıkla fiyat, stok ve fotoğraf güncelleyebileceğiniz şifreli özel yönetim paneli kuruyoruz.',
      },
    ],
    whatsappMessage:
      'Merhaba ESMORA Yazılım! Kayseri web tasarım ve kurumsal web sitesi hakkında bilgi ve teklif almak istiyorum.',
  },
  {
    slug: 'e-ticaret-yazilimi',
    path: '/e-ticaret-yazilimi',
    code: '02',
    reactorMode: 'web',
    navLabel: 'E-Ticaret Yazılımı',
    title: 'Kayseri E-Ticaret Sitesi & Özel Mağaza Yazılımı | ESMORA Yazılım',
    description:
      'Yüksek dönüşümlü özel e-ticaret sitesi, WhatsApp sipariş sepeti, iyzico/PayTR sanal POS ve canlı stok yönetim paneli — Kayseri ESMORA Yazılım.',
    eyebrow: 'E-TİCARET MİMARİSİ // YÜKSEK DÖNÜŞÜM',
    h1: 'Kayseri E-Ticaret Sitesi ve Özel Mağaza Yazılımı',
    h1Line1: 'Özel E-Ticaret',
    h1Line2: '& Canlı Mağaza Sistemleri.',
    lead: 'Yıllık yüksek kira ve komisyon ödediğiniz yavaş paket sistemlere mahkûm olmayın. Mobil odaklı, ultra hızlı, canlı stok yönetimli ve WhatsApp ya da kredi kartı ödeme entegrasyonlu kendi e-ticaret altyapınıza sahip olun.',
    telemetryTitle: 'COMMERCE ENGINE // REALTIME SYNC',
    telemetryBadge: '0% PLATFORM KOMİSYONU',
    telemetryMetrics: [
      { label: 'Sepet & Filtreleme Tepki Hızı', value: '< 16ms', pct: 99 },
      { label: 'Canlı Bulut Stok Senkronu', value: 'Anlık Redis', pct: 98 },
      { label: 'Ödeme & Sipariş Esnekliği', value: 'POS + WhatsApp', pct: 100 },
      { label: 'Yıllık Paket / Kira Bağımlılığı', value: '₺0', pct: 100 },
    ],
    techStack: ['Özel Sepet Motoru', 'WhatsApp Checkout', 'iyzico / PayTR', 'Upstash Redis', 'Yönetim Paneli', 'SEO Rich Data'],
    highlights: [
      { code: '01', label: 'Ödeme & Sipariş', value: 'POS + WhatsApp Sepet' },
      { code: '02', label: 'Stok Paneli', value: 'Mobilden Anlık Kontrol' },
      { code: '03', label: 'Teslim Süresi', value: '4 – 6 Hafta' },
      { code: '04', label: 'Ek Komisyon', value: '%0 Platform Kesintisi' },
    ],
    sections: [
      {
        code: 'MODÜL 01',
        heading: 'Satış Odaklı Özel E-Ticaret Altyapısı',
        body: 'E-ticarette her 1 saniyelik gecikme müşteri kaybı demektir. ESMORA Yazılım olarak ürün filtreleme, sepet ve ödeme adımlarını milisaniyelik tepki verecek şekilde sıfırdan geliştiriyoruz.',
        bullets: [
          'Kredi kartı (iyzico, PayTR, Stripe) veya Kayseri yerel esnafa özel Sepet → WhatsApp sipariş sistemi',
          'Telefondan tek dokunuşla ürün ekleme, fiyat güncelleme ve “Tükendi” işaretleme paneli',
          'Ürün bazlı Google Rich Snippet (fiyat, stok, görsel) SEO desteği',
          'Kargo takibi, indirim kuponu, varyant yönetimi ve sınırsız özelleştirme özgürlüğü',
        ],
      },
      {
        code: 'MODÜL 02',
        heading: 'Hangi İşletmeler İçin İdeal?',
        body: 'Bilgisayar/elektronik mağazaları, aydınlatma & tasarım atölyeleri, tekstil, mobilya, gıda ve Kayseri’den tüm Türkiye’ye satış yapmak isteyen tüm markalar için ölçeklenebilir çözümler üretiyoruz.',
        bullets: [
          'Hazır paketlerin tasarım kısıtlarından kurtulup premium marka algısı kurmak isteyenler',
          'Özel ürün konfigüratörü (PC toplama sihirbazı, neon yazı tasarlayıcı vb.) isteyen işletmeler',
          'Aylık yüksek lisans ücretleri yerine kaynak kodun sahibi olmak isteyen markalar',
        ],
      },
    ],
    caseStudies: [
      {
        name: 'TUGON-X Mağaza & Stok Paneli',
        tag: 'CANLI REDIS ENVANTERİ • KAYSERİ',
        url: 'https://www.tugonxgaming.com/magaza',
        summary:
          'Canlı Redis bulut envanteri, /yonetim mobil stok paneli, filtreli donanım mağazası ve tek tık WhatsApp sepeti.',
      },
      {
        name: 'TwinsLED Stüdyo & Katalog',
        tag: 'İNTERAKTİF TASARLAYICI • KAYSERİ',
        url: 'https://www.twinsled.com.tr/',
        summary:
          'Özel tasarım neon ürün kataloğu, canlı önizleme stüdyosu ve WhatsApp destekli sepet deneyimi.',
      },
    ],
    faqs: [
      {
        code: '01',
        q: 'Mevcut ürünlerimi ve stoklarımı kendim güncelleyebilir miyim?',
        a: 'Evet. Size özel şifreli yönetim paneli üzerinden telefon veya bilgisayardan saniyeler içinde yeni ürün ekleyebilir, fiyat değiştirebilir veya tükendi durumuna alabilirsiniz.',
      },
      {
        code: '02',
        q: 'Sanal POS mu yoksa WhatsApp sipariş mi daha avantajlı?',
        a: 'Sektörünüze göre ikisini tek tek ya da birlikte kurabiliyoruz. Kur değişkenliği veya takas/pazarlık olan sektörlerde WhatsApp sepeti dönüşümü çok ciddi artırır; standart perakendede iyzico/PayTR entegrasyonu sunarız.',
      },
    ],
    whatsappMessage:
      'Merhaba ESMORA Yazılım! Özel e-ticaret sitesi ve online mağaza kurulumu hakkında teklif almak istiyorum.',
  },
  {
    slug: 'mobil-uygulama',
    path: '/mobil-uygulama',
    code: '03',
    reactorMode: 'mobile',
    navLabel: 'Mobil Uygulama',
    title: 'Kayseri iOS & Android Mobil Uygulama Geliştirme | ESMORA Yazılım',
    description:
      'Kayseri ve tüm Türkiye için iOS ve Android özel mobil uygulama geliştirme, API backend, yönetim paneli ve App Store / Google Play yayınlama hizmeti — ESMORA Yazılım.',
    eyebrow: 'MOBİL MÜHENDİSLİK // iOS & ANDROID',
    h1: 'Kayseri iOS & Android Mobil Uygulama Geliştirme',
    h1Line1: 'iOS & Android',
    h1Line2: 'Native Kalitede Uygulamalar.',
    lead: 'Fikrinizi veya mevcut iş süreçlerinizi iPhone ve Android kullanıcılarının cebine taşıyoruz. Akıcı 60–120 FPS arayüzler, güvenli bulut altyapısı ve App Store / Google Play yayın süreçleriyle uçtan uca mobil yazılım geliştiriyoruz.',
    telemetryTitle: 'MOBILE CORE // iOS & ANDROID',
    telemetryBadge: '120Hz AKICI ARAYÜZ',
    telemetryMetrics: [
      { label: 'Arayüz Akıcılığı & Tepki', value: '60 – 120 FPS', pct: 98 },
      { label: 'Platform Kapsamı', value: 'iOS + Android', pct: 100 },
      { label: 'Push Bildirim & Gerçek Zamanlı API', value: 'Aktif', pct: 97 },
      { label: 'App Store & Play Store Yayını', value: 'Anahtar Teslim', pct: 100 },
    ],
    techStack: ['React Native / Expo', 'TypeScript', 'Push Notifications', 'Cloud API', 'App Store', 'Google Play'],
    highlights: [
      { code: '01', label: 'Platformlar', value: 'iOS & Android Tek Çatı' },
      { code: '02', label: 'Backend', value: 'Gerçek Zamanlı Bulut API' },
      { code: '03', label: 'Özellikler', value: 'Push + Harita + Ödeme' },
      { code: '04', label: 'Mağaza Yayını', value: 'Store Onayı Dahil' },
    ],
    sections: [
      {
        code: 'MODÜL 01',
        heading: 'Uçtan Uca Mobil Uygulama Mimarisi',
        body: 'Sadece arayüz çizip bırakmıyoruz; mobil uygulamanızın arkasındaki veritabanı, kullanıcı girişi, bildirim sistemi ve web yönetim panelini tek bir uyumlu sistem olarak kuruyoruz.',
        bullets: [
          'Modern UI/UX tasarım ve 60–120 FPS akıcı animasyon deneyimi',
          'Anlık bildirimler (Push Notification), canlı konum, randevu, sipariş ve abonelik sistemleri',
          'Web sitenizle aynı veritabanını paylaşan senkronize bulut altyapısı',
          'Apple App Store ve Google Play Store inceleme, gizlilik ve yayın yönetimi',
        ],
      },
      {
        code: 'MODÜL 02',
        heading: 'Hangi Mobil Projeleri Geliştiriyoruz?',
        body: 'Start-up MVP’lerinden Kayseri’deki ticari işletmelerin saha ve müşteri uygulamalarına kadar her ölçekte sürdürülebilir mobil ürünler üretiyoruz.',
        bullets: [
          'E-ticaret, restoran/kafe sipariş, randevu ve sadakat uygulamaları',
          'Saha ekibi, teknik servis, kurye ve canlı stok takip uygulamaları',
          'Abonelikli SaaS, eğitim, topluluk ve yapay zeka destekli mobil ürünler',
        ],
      },
    ],
    caseStudies: [
      {
        name: 'ESMORA Bulut & Mobil Yol Haritası',
        tag: 'iOS • ANDROID • BULUT SENKRON',
        url: 'https://www.esmora.com.tr/#upcoming',
        summary:
          'E-ticaret, saha servis yönetimi, randevu ve abonelik tabanlı yeni nesil mobil ürün mimarileri.',
      },
      {
        name: 'TUGON-X Mobil Yönetim Konsolu',
        tag: 'MOBİL ÖNCELİKLİ YÖNETİM',
        url: 'https://www.tugonxgaming.com/',
        summary:
          'Telefondan tek dokunuşla stok, fiyat ve fotoğraf yönetimine göre kurgulanmış ultra hızlı web/mobil kontrol deneyimi.',
      },
    ],
    faqs: [
      {
        code: '01',
        q: 'Mobil uygulamam hem iOS hem Android’de çalışacak mı?',
        a: 'Evet. Tek bir modern kod tabanıyla hem iPhone (iOS) hem Android cihazlarda yüksek performansla çalışan, bakım maliyeti optimize edilmiş uygulamalar geliştiriyoruz.',
      },
      {
        code: '02',
        q: 'Mağaza (App Store & Google Play) onay süreçlerini siz mi yönetiyorsunuz?',
        a: 'Evet. Geliştirici hesabı kurulumu, ekran görüntüleri, gizlilik politikası ve mağaza onay süreçlerinin tamamında yanınızdayız.',
      },
    ],
    whatsappMessage:
      'Merhaba ESMORA Yazılım! iOS ve Android mobil uygulama geliştirme projemiz hakkında görüşmek istiyorum.',
  },
  {
    slug: 'saas-yazilim',
    path: '/saas-yazilim',
    code: '04',
    reactorMode: 'saas',
    navLabel: 'SaaS & Özel Yazılım',
    title: 'Özel Bulut SaaS, CRM & Yönetim Paneli Geliştirme | ESMORA Yazılım Kayseri',
    description:
      'Kayseri yazılım firması ESMORA Yazılım ile işletmenize özel bulut SaaS platformları, CRM/ERP takip sistemleri, yapay zeka entegrasyonları ve ölçeklenebilir web panelleri.',
    eyebrow: 'BULUT SAAS & KURUMSAL YAZILIM // KAYSERİ',
    h1: 'Özel Bulut SaaS, CRM ve Web Yönetim Panelleri',
    h1Line1: 'Özel Bulut SaaS',
    h1Line2: '& Kurumsal Yazılım Sistemleri.',
    lead: 'Excel tablolarında kaybolan iş süreçlerinizi veya küresel abonelikli yazılım (SaaS) fikrinizi güvenli, çok kullanıcılı ve ölçeklenebilir bulut sistemlerine dönüştürüyoruz.',
    telemetryTitle: 'SAAS INFRASTRUCTURE // MULTI-TENANT',
    telemetryBadge: '99.99% CLOUD SLA',
    telemetryMetrics: [
      { label: 'Veri Güvenliği & Kimlik Doğrulama', value: 'PBKDF2 / RBAC', pct: 100 },
      { label: 'Çok Kiracılı Bulut Ölçekleme', value: 'Auto-Scale', pct: 99 },
      { label: 'API & Yapay Zeka Entegrasyonu', value: 'REST / AI / WP', pct: 98 },
      { label: 'Kaynak Kod Mülkiyeti', value: '%100 Müşteri', pct: 100 },
    ],
    techStack: ['TypeScript', 'PostgreSQL / Redis', 'Serverless Edge', 'Auth & RBAC', 'AI / LLM API', 'Stripe / Billing'],
    highlights: [
      { code: '01', label: 'Mimari', value: 'Multi-Tenant Cloud' },
      { code: '02', label: 'Güvenlik', value: 'Rol Yetki + PBKDF2' },
      { code: '03', label: 'Entegrasyon', value: 'AI, WhatsApp, Ödeme' },
      { code: '04', label: 'Mülkiyet', value: '%100 Açık Kaynak Kod' },
    ],
    sections: [
      {
        code: 'MODÜL 01',
        heading: 'İşletmenize Özel Yazılım Çözümleri',
        body: 'Her işletmenin iş akışı farklıdır. Sizi kalıba sokan hazır programlar yerine, tam olarak ekibinizin çalışma şekline göre kurgulanan web tabanlı özel paneller ve SaaS ürünleri yazıyoruz.',
        bullets: [
          'Çok kiracılı (multi-tenant) abonelik ve faturalandırma destekli SaaS ürünleri',
          'Müşteri takip (CRM), teknik servis kaydı, stok, cari ve sipariş yönetim panelleri',
          'Yapay zeka (LLM/Chatbot), WhatsApp Business, SMS ve e-fatura API entegrasyonları',
          'Temiz TypeScript kodu, otomatik yedekleme ve dokümante edilmiş API altyapısı',
        ],
      },
      {
        code: 'MODÜL 02',
        heading: 'Ölçeklenebilir & Güvenli Mühendislik',
        body: 'İlk günden 10 kullanıcıyla başlayıp 100.000 kullanıcıya kadar sistem değiştirmeden büyüyebilen temiz bulut mimarileri kuruyoruz.',
        bullets: [
          'Kriptografik şifre özetleme, oturum rotasyonu, hız sınırlama (rate-limit) ve güvenlik başlıkları',
          'Gerçek zamanlı metrikler, hata izleme ve otomatik sıfır-kesinti (zero-downtime) dağıtım',
          'Masaüstü ve mobilde aynı akıcılıkta çalışan modern yönetim arayüzleri',
        ],
      },
    ],
    caseStudies: [
      {
        name: 'TUGON-X Bulut Envanter & Güvenlik Konsolu',
        tag: 'UPSTASH REDIS • PBKDF2 AUTH',
        url: 'https://www.tugonxgaming.com/',
        summary:
          'Upstash Redis bulut veritabanlı, PBKDF2 güvenli oturumlu, mağaza ve PC bileşen envanterini anlık yöneten özel web konsolu.',
      },
      {
        name: 'ESMORA AI & Kapsam Hesaplayıcı',
        tag: 'İNTERAKTİF YAZILIM DENEYİMİ',
        url: 'https://www.esmora.com.tr/#estimator',
        summary:
          'Anlık kapsam, takvim ve proje özeti hesaplayan, doğrudan brief formuna ve WhatsApp’a aktaran özel mühendislik aracı.',
      },
    ],
    faqs: [
      {
        code: '01',
        q: 'SaaS projemizin fikri ve kaynak kodları tamamen bize mi ait olacak?',
        a: '%100 evet. Geliştirilen tüm kaynak kodları, veritabanı şeması ve marka hakları sözleşmeli olarak tamamen size aittir.',
      },
      {
        code: '02',
        q: 'Mevcut sistemimize yapay zeka veya otomasyon ekleyebilir misiniz?',
        a: 'Evet. Müşteri destek asistanları, otomatik teklif oluşturma, WhatsApp bildirimleri ve veri analizi gibi özel AI/otomasyon modülleri entegre ediyoruz.',
      },
    ],
    whatsappMessage:
      'Merhaba ESMORA Yazılım! Özel yazılım / bulut SaaS / yönetim paneli projemiz için görüşmek istiyorum.',
  },
];

export function findSeoServicePage(pathname: string): SeoServicePage | null {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return SEO_SERVICE_PAGES.find((p) => p.path === clean) ?? null;
}
