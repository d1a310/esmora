export interface SeoServicePage {
  slug: string;
  path: string;
  navLabel: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  lead: string;
  highlights: { label: string; value: string }[];
  sections: {
    heading: string;
    body: string;
    bullets: string[];
  }[];
  caseStudies: {
    name: string;
    url: string;
    summary: string;
  }[];
  faqs: {
    q: string;
    a: string;
  }[];
  whatsappMessage: string;
}

export const SEO_SERVICE_PAGES: SeoServicePage[] = [
  {
    slug: 'kayseri-web-tasarim',
    path: '/kayseri-web-tasarim',
    navLabel: 'Kayseri Web Tasarım',
    title: 'Kayseri Web Tasarım & Özel Kurumsal Web Sitesi | ESMORA Yazılım',
    description:
      'Kayseri web tasarım ve özel kurumsal web sitesi geliştirme hizmeti. Hazır şablon kullanmadan yüksek hızlı, mobil uyumlu ve Google SEO odaklı web siteleri — ESMORA Yazılım.',
    eyebrow: 'KAYSERİ WEB TASARIM // ÖZEL MÜHENDİSLİK',
    h1: 'Kayseri Web Tasarım ve Özel Kurumsal Web Sitesi',
    lead: 'Hazır WordPress temalarıyla birbirinin kopyası siteler yerine; markanızın karakterine özel sıfırdan tasarlanan, 1 saniyenin altında açılan ve Google aramalarında üst sıraları hedefleyen kurumsal web siteleri inşa ediyoruz.',
    highlights: [
      { label: 'Teslim Süresi', value: '2 – 4 Hafta' },
      { label: 'Altyapı', value: 'React / TypeScript / Edge CDN' },
      { label: 'SEO & Hız', value: 'Core Web Vitals + JSON-LD' },
      { label: 'Mülkiyet', value: '%100 Kod & Domain Sizde' },
    ],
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
    caseStudies: [
      {
        name: 'TUGON-X BİLGİSAYAR (Kayseri)',
        url: 'https://www.tugonxgaming.com/',
        summary: '7 sayfalı özel bilgisayar mağazası, interaktif PC toplama sihirbazı, canlı Redis stok paneli ve WhatsApp sepet akışı.',
      },
      {
        name: 'TwinsLED (Kayseri)',
        url: 'https://www.twinsled.com.tr/',
        summary: '3D WebGL açılışlı, interaktif neon tabela tasarlayıcılı ve hızlı sipariş akışlı kurumsal & e-ticaret deneyimi.',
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
      {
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
    navLabel: 'E-Ticaret Yazılımı',
    title: 'Kayseri E-Ticaret Sitesi & Özel Mağaza Yazılımı | ESMORA Yazılım',
    description:
      'Yüksek dönüşümlü özel e-ticaret sitesi, WhatsApp sipariş sepeti, iyzico/PayTR sanal POS ve canlı stok yönetim paneli — Kayseri ESMORA Yazılım.',
    eyebrow: 'E-TİCARET MİMARİSİ // YÜKSEK DÖNÜŞÜM',
    h1: 'Kayseri E-Ticaret Sitesi ve Özel Mağaza Yazılımı',
    lead: 'Yıllık yüksek kira ve komisyon ödediğiniz yavaş paket sistemlere mahkûm olmayın. Mobil odaklı, ultra hızlı, canlı stok yönetimli ve WhatsApp ya da kredi kartı ödeme entegrasyonlu kendi e-ticaret altyapınıza sahip olun.',
    highlights: [
      { label: 'Ödeme & Sipariş', value: 'Sanal POS + WhatsApp Sepet' },
      { label: 'Yönetim Paneli', value: 'Anlık Stok & Fiyat Kontrolü' },
      { label: 'Teslim Süresi', value: '4 – 6 Hafta' },
      { label: 'Komisyon', value: '%0 Ek Platform Komisyonu' },
    ],
    sections: [
      {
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
        name: 'TUGON-X BİLGİSAYAR',
        url: 'https://www.tugonxgaming.com/magaza',
        summary: 'Canlı Redis bulut envanteri, /yonetim mobil stok paneli, filtreli donanım mağazası ve tek tık WhatsApp sepeti.',
      },
      {
        name: 'TwinsLED',
        url: 'https://www.twinsled.com.tr/',
        summary: 'Özel tasarım neon ürün kataloğu, canlı önizleme stüdyosu ve WhatsApp destekli sepet deneyimi.',
      },
    ],
    faqs: [
      {
        q: 'Mevcut ürünlerimi ve stoklarımı kendim güncelleyebilir miyim?',
        a: 'Evet. Size özel şifreli yönetim paneli üzerinden telefon veya bilgisayardan saniyeler içinde yeni ürün ekleyebilir, fiyat değiştirebilir veya tükendi durumuna alabilirsiniz.',
      },
      {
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
    navLabel: 'Mobil Uygulama',
    title: 'Kayseri iOS & Android Mobil Uygulama Geliştirme | ESMORA Yazılım',
    description:
      'Kayseri ve tüm Türkiye için iOS ve Android özel mobil uygulama geliştirme, API backend, yönetim paneli ve App Store / Google Play yayınlama hizmeti — ESMORA Yazılım.',
    eyebrow: 'MOBİL MÜHENDİSLİK // iOS & ANDROID',
    h1: 'Kayseri iOS & Android Mobil Uygulama Geliştirme',
    lead: 'Fikrinizi veya mevcut iş süreçlerinizi iPhone ve Android kullanıcılarının cebine taşıyoruz. Akıcı 60 FPS arayüzler, güvenli bulut altyapısı ve App Store / Google Play yayın süreçleriyle uçtan uca mobil yazılım geliştiriyoruz.',
    highlights: [
      { label: 'Platformlar', value: 'iOS & Android Tek Çatı' },
      { label: 'Altyapı', value: 'Gerçek Zamanlı Bulut API' },
      { label: 'Bildirim & Harita', value: 'Push + Konum + Ödeme' },
      { label: 'Mağaza Yayını', value: 'App Store & Play Store Dahil' },
    ],
    sections: [
      {
        heading: 'Uçtan Uca Mobil Uygulama Mimarisi',
        body: 'Sadece arayüz çizip bırakmıyoruz; mobil uygulamanızın arkasındaki veritabanı, kullanıcı girişi, bildirim sistemi ve web yönetim panelini tek bir uyumlu sistem olarak kuruyoruz.',
        bullets: [
          'Modern UI/UX tasarım ve 60 FPS akıcı animasyon deneyimi',
          'Anlık bildirimler (Push Notification), canlı konum, randevu, sipariş ve abonelik sistemleri',
          'Web sitenizle aynı veritabanını paylaşan senkronize bulut altyapısı',
          'Apple App Store ve Google Play Store inceleme, gizlilik ve yayın yönetimi',
        ],
      },
    ],
    caseStudies: [
      {
        name: 'ESMORA Bulut & Mobil Altyapıları',
        url: 'https://www.esmora.com.tr/#upcoming',
        summary: 'E-ticaret, saha servis yönetimi, randevu ve abonelik tabanlı mobil ürün mimarileri.',
      },
    ],
    faqs: [
      {
        q: 'Mobil uygulamam hem iOS hem Android’de çalışacak mı?',
        a: 'Evet. Tek bir modern kod tabanıyla hem iPhone (iOS) hem Android cihazlarda yüksek performansla çalışan, bakım maliyeti optimize edilmiş uygulamalar geliştiriyoruz.',
      },
      {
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
    navLabel: 'SaaS & Özel Yazılım',
    title: 'Özel Bulut SaaS, CRM & Yönetim Paneli Geliştirme | ESMORA Yazılım Kayseri',
    description:
      'Kayseri yazılım firması ESMORA Yazılım ile işletmenize özel bulut SaaS platformları, CRM/ERP takip sistemleri, yapay zeka entegrasyonları ve ölçeklenebilir web panelleri.',
    eyebrow: 'BULUT SAAS & KURUMSAL YAZILIM // KAYSERİ',
    h1: 'Özel Bulut SaaS, CRM ve Web Yönetim Panelleri',
    lead: 'Excel tablolarında kaybolan iş süreçlerinizi veya küresel abonelikli yazılım (SaaS) fikrinizi güvenli, çok kullanıcılı ve ölçeklenebilir bulut sistemlerine dönüştürüyoruz.',
    highlights: [
      { label: 'Mimari', value: 'Multi-Tenant Cloud SaaS' },
      { label: 'Güvenlik', value: 'Rol Bazlı Yetki + PBKDF2/JWT' },
      { label: 'Entegrasyon', value: 'AI, WhatsApp, Ödeme, ERP API' },
      { label: 'Ölçeklenebilirlik', value: 'Yüksek Trafiğe Hazır' },
    ],
    sections: [
      {
        heading: 'İşletmenize Özel Yazılım Çözümleri',
        body: 'Her işletmenin iş akışı farklıdır. Sizi kalıba sokan hazır programlar yerine, tam olarak ekibinizin çalışma şekline göre kurgulanan web tabanlı özel paneller ve SaaS ürünleri yazıyoruz.',
        bullets: [
          'Çok kiracılı (multi-tenant) abonelik ve faturalandırma destekli SaaS ürünleri',
          'Müşteri takip (CRM), teknik servis kaydı, stok, cari ve sipariş yönetim panelleri',
          'Yapay zeka (LLM/Chatbot), WhatsApp Business, SMS ve e-fatura API entegrasyonları',
          'Temiz TypeScript kodu, otomatik yedekleme ve dokümante edilmiş API altyapısı',
        ],
      },
    ],
    caseStudies: [
      {
        name: 'TUGON-X Canlı Stok & PBKDF2 Yönetim Konsolu',
        url: 'https://www.tugonxgaming.com/',
        summary: 'Upstash Redis bulut veritabanlı, güvenli oturumlu, ürün ve PC bileşen envanterini anlık yöneten özel web konsolu.',
      },
    ],
    faqs: [
      {
        q: 'SaaS projemizin fikri ve kaynak kodları tamamen bize mi ait olacak?',
        a: '%100 evet. Geliştirilen tüm kaynak kodları, veritabanı şeması ve marka hakları sözleşmeli olarak tamamen size aittir.',
      },
      {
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
