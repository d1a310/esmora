import type { BrandWorldKey } from './seoPages';

export type Language = 'tr' | 'en';

export interface CapabilityItem {
  id: 'cap-web' | 'cap-mobile' | 'cap-saas';
  icon: 'globe' | 'smartphone' | 'layers';
  code: string;
  title: string;
  description: string;
  deliverables: string[];
  stack: string[];
}

export interface CompletedProject {
  id: string;
  index: string;
  worldKey: BrandWorldKey;
  worldAccent: string;
  worldSurfaceBg: string;
  categoryLabel: string;
  designIdentityLabel: string;
  title: string;
  clientSector: string;
  year: string;
  metricBadge: string;
  liveUrl: string;
  liveLabel: string;
  visitBtnLabel: string;
  summary: string;
  challenge: string;
  solution: string;
  impact: string[];
  stack: string[];
  mockupType: 'twinsled' | 'tugonx' | 'chetrefyl-coffee' | 'business-system';
}

export interface SiteContent {
  nav: {
    work: string;
    approach: string;
    services: string;
    estimator: string;
    contact: string;
    cta: string;
  };
  hero: {
    eyebrow: string;
    titleStart: string;
    titleItalic: string;
    titleEnd: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    pillars: { value: string; label: string; detail: string }[];
  };
  completedSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    chameleonHint: string;
    liveGroupLabel: string;
    demoEyebrow: string;
    demoTitle: string;
    demoSubtitle: string;
    inspectBtn: string;
    identityTagTitle: string;
    modalLabels: {
      challenge: string;
      solution: string;
      impact: string;
      techStack: string;
      startSimilar: string;
      visitLive: string;
      close: string;
    };
    projects: CompletedProject[];
    demos: CompletedProject[];
  };
  about: {
    eyebrow: string;
    title: string;
    subtitle: string;
    storyP1: string;
    storyP2: string;
    processTitle: string;
    processSteps: {
      step: string;
      title: string;
      desc: string;
      spec: string;
    }[];
  };
  capabilitiesSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    deliverablesLabel: string;
    items: CapabilityItem[];
  };
  faqSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: {
      code: string;
      question: string;
      answer: string;
    }[];
  };
  contactSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    availability: string;
    directEmailLabel: string;
    responseSlaLabel: string;
    responseSlaValue: string;
    locationLabel: string;
    locationValue: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      typeLabel: string;
      types: string[];
      timelineLabel: string;
      timelines: string[];
      detailsLabel: string;
      detailsPlaceholder: string;
      submitBtn: string;
      successTitle: string;
      successMessage: string;
      sendAnother: string;
    };
  };
  footer: {
    tagline: string;
    rights: string;
    quickLinks: string;
    status: string;
  };
}

export const ESMORA_CONTENT: Record<Language, SiteContent> = {
  tr: {
    nav: {
      work: 'Seçkin İşler',
      approach: 'Yaklaşım',
      services: 'Hizmetler',
      estimator: 'Planlayıcı',
      contact: 'İletişim',
      cta: 'Proje Başlat',
    },
    hero: {
      eyebrow: 'Kayseri & Türkiye — Bağımsız Yazılım Mimarisi',
      titleStart: 'Her Markaya Özel,',
      titleItalic: 'terzi işi',
      titleEnd: 'yazılım mimarisi.',
      description:
        'Hazır kalıpları ve kopya ajans temalarını reddediyoruz. Markanızın karakterine özel web platformları, e-ticaret sistemleri, iOS & Android mobil uygulamalar ve ölçeklenebilir bulut SaaS ürünleri geliştiriyoruz.',
      primaryCta: 'Canlı İşlerimizi İncele',
      secondaryCta: 'Proje Kapsamı Planla',
      pillars: [
        {
          value: '%0 Şablon',
          label: 'Özgün Marka Dünyası',
          detail: 'Her müşteri için sıfırdan kurgulanan tipografi, renk ve etkileşim dili',
        },
        {
          value: 'Edge Prerender',
          label: 'Hız & Teknik SEO',
          detail: 'Statik HTML, yapılandırılmış JSON-LD ve katı TypeScript mimarisi',
        },
        {
          value: 'iOS & Android',
          label: 'Çift Platform Mobil',
          detail: 'App Store ve Google Play için tek ekosistemde akıcı mobil ürünler',
        },
        {
          value: '%100 Mülkiyet',
          label: 'Kaynak Kod & Altyapı',
          detail: 'Tüm Git kodları, domain ve bulut hesapları eksiksiz markanıza aittir',
        },
      ],
    },
    completedSection: {
      eyebrow: '01 — Seçkin İşler',
      title: 'Her Markaya Kendi Görsel Dünyası',
      subtitle:
        'Projeler arasında geçiş yaptığınızda sahnenin renk dili ve 3D ESMORA heykeli o markanın atmosferine dönüşür. Kendi alan adlarında aktif çalışan canlı projelerimizi inceleyin.',
      chameleonHint: 'Aktif Marka Dünyası',
      liveGroupLabel: 'Canlı Müşteri Projeleri',
      demoEyebrow: 'Ar-Ge & Etkileşimli Prototipler',
      demoTitle: 'Canlı Demo & Bulut SaaS Çalışmalarımız',
      demoSubtitle:
        'Farklı sektörler için sıfırdan geliştirdiğimiz, doğrudan tıklayıp test edebileceğiniz etkileşimli gastronomi ve bulut SaaS prototipleri.',
      inspectBtn: 'Vaka Analizi',
      identityTagTitle: 'Sanat Yönetimi:',
      modalLabels: {
        challenge: 'Proje Hedefi & İhtiyaç',
        solution: 'ESMORA Mimari & Tasarım Çözümü',
        impact: 'Elde Edilen Çıktılar',
        techStack: 'Teknoloji Altyapısı',
        startSimilar: 'Benzer Bir Proje Başlat',
        visitLive: 'Canlı Siteyi Aç',
        close: 'Kapat',
      },
      projects: [
        {
          id: 'proj-twinsled',
          index: '01',
          worldKey: 'twinsled',
          worldAccent: '#ff3b8b',
          worldSurfaceBg: 'rgba(255, 59, 139, 0.08)',
          categoryLabel: 'E-Ticaret & Ürün Konfigüratörü',
          designIdentityLabel: 'Yüksek Kontrastlı Işık & Neon Vitrin',
          title: 'TwinsLED — Özel Tasarım Neon & LED Platformu',
          clientSector: 'twinsled.com.tr • Aydınlatma & Dekorasyon',
          year: 'Canlı Yayın',
          metricBadge: 'twinsled.com.tr',
          liveUrl: 'https://www.twinsled.com.tr',
          liveLabel: 'twinsled.com.tr',
          visitBtnLabel: 'twinsled.com.tr’ye Git',
          summary:
            'Müşterilerin yazı, font, renk ve ölçü seçerek kişiye özel neon tabela tasarlayabildiği ve sektörel LED koleksiyonlarını inceleyebildiği aktif e-ticaret platformu.',
          challenge:
            'Fiziksel neon ışıklarının parlaklığını ve kişiselleştirme seçeneklerini dijital ekranda karmaşa yaratmadan, doğrudan satışa dönüşen bir akışla sunmak.',
          solution:
            'Ürünün kendi ışığını ön plana çıkaran özel vitrin kurgusu, adım adım neon tasarım akışı ve mobil öncelikli hızlı alışveriş deneyimi geliştirildi.',
          impact: [
            'Yazı, renk, font ve ölçü seçimiyle interaktif özel neon sipariş akışı',
            'Kafe, stüdyo, ofis, oyun odası ve ev kategorilerinde hızlı koleksiyon yapısı',
            'Mobil ve masaüstünde yüksek dönüşüm odaklı aktif e-ticaret mimarisi',
          ],
          stack: ['Web Mimarisi', 'Ürün Konfigüratörü', 'E-Ticaret UX', 'Teknik SEO'],
          mockupType: 'twinsled',
        },
        {
          id: 'proj-tugonx',
          index: '02',
          worldKey: 'tugonx',
          worldAccent: '#ff4500',
          worldSurfaceBg: 'rgba(255, 69, 0, 0.08)',
          categoryLabel: 'Donanım E-Ticaret & Teknik Servis Lab',
          designIdentityLabel: 'Karbon Obsidyen & Alev Turuncu Mühendislik UI',
          title: 'TUGON-X — Toplama PC, Alım-Satım & Tamir Lab',
          clientSector: 'tugonxgaming.com • Gaming PC & Donanım',
          year: 'Canlı Yayın',
          metricBadge: 'tugonxgaming.com',
          liveUrl: 'https://www.tugonxgaming.com/',
          liveLabel: 'tugonxgaming.com',
          visitBtnLabel: 'tugonxgaming.com’a Git',
          summary:
            'Sıfır ve 12-nokta testli 2. el toplama gaming/iş istasyonu sistemleri, donanım nakit alım-takas, sepetten anında WhatsApp sipariş, PTM7950 termal bakım ve kart seviyesi tamir platformu.',
          challenge:
            'Yüksek bütçeli toplama bilgisayar ve 2. el donanım alışverişinde güven inşa etmek; canlı stok, stres testi ve hızlı WhatsApp sipariş süreçlerini tek akışta toplamak.',
          solution:
            'Karbon siyah ve alev turuncu yüksek kontrastlı donanım arayüzü, Upstash Redis canlı envanter paneli, tek tık WhatsApp sepeti ve ComputerStore JSON-LD mimarisi kuruldu.',
          impact: [
            'Sıfır ve 12-nokta testli 2. el sistemler için yüksek dönüşümlü vitrin',
            'Telefondan anlık stok ve fiyat yönetilebilen Redis bulut yönetim paneli',
            'PTM7950 termal bakım, stres testi ve kart seviyesi tamir laboratuvarı sunumu',
          ],
          stack: ['React', 'Upstash Redis', 'Tailwind CSS', 'WhatsApp Sepet', 'Teknik SEO'],
          mockupType: 'tugonx',
        },
      ],
      demos: [
        {
          id: 'proj-chetrefyl-coffee',
          index: 'R&D 01',
          worldKey: 'chetrefyl',
          worldAccent: '#c88a52',
          worldSurfaceBg: 'rgba(200, 138, 82, 0.09)',
          categoryLabel: 'Gastronomi & Kahve Kavurma Prototipi',
          designIdentityLabel: 'Sıcak Espresso, Krem & Editöryal Serif',
          title: 'Chetrefyl Coffee — Kavurma Evi, Barista Akademisi & Pasta',
          clientSector: 'Ar-Ge Prototipi • Nitelikli Kahve & Gastronomi',
          year: 'Canlı Demo',
          metricBadge: 'Canlı Prototip',
          liveUrl: 'https://chetrefyl-coffee2-we1u.vercel.app/',
          liveLabel: 'chetrefyl-coffee2',
          visitBtnLabel: 'Prototipi Aç',
          summary:
            '3D kahve & çekirdek akışı, GOLDEN tambur kavurma kültürü, 12 ülke single origin çekirdekleri, Barista Akademisi ve 38 çeşit Gastro Cake vitriniyle tasarlanan gastronomi demosu.',
          challenge:
            'Nitelikli kahve kavurma kültürünü ve 38 çeşit artizan pastayı soğuk bir teknoloji şablonuna sıkıştırmadan sıcak ve iştah açıcı bir dijital deneyime dönüştürmek.',
          solution:
            'Sıcak espresso-krem renk paleti, editöryal tipografi ve Three.js destekli etkileşimli hikâye anlatımı geliştirildi.',
          impact: [
            '3D görsel hikâye anlatımı ve GOLDEN tambur kavurma için özgün marka dünyası',
            'Barista Akademisi ve 38 çeşit Gastro Cake koleksiyonunu öne çıkaran etkileşimli akış',
            'Mobil ve masaüstünde akıcı modern gastronomi deneyimi',
          ],
          stack: ['React', 'Three.js', 'Editöryal UI/UX', 'Tailwind CSS', 'Vercel'],
          mockupType: 'chetrefyl-coffee',
        },
        {
          id: 'proj-business-system',
          index: 'R&D 02',
          worldKey: 'business',
          worldAccent: '#0ea5e9',
          worldSurfaceBg: 'rgba(14, 165, 233, 0.08)',
          categoryLabel: 'Bulut SaaS Operasyon Prototipi',
          designIdentityLabel: 'Kurumsal Lacivert & Canlı Operasyon Paneli',
          title: 'Business System — İşletme & Randevu Yönetim SaaS',
          clientSector: 'Ar-Ge Prototipi • B2B Bulut SaaS',
          year: 'Canlı Demo',
          metricBadge: 'SaaS Prototip',
          liveUrl: 'https://business-system-9n30.onrender.com/',
          liveLabel: 'business-system',
          visitBtnLabel: 'SaaS Demosunu Aç',
          summary:
            'İşletmelerin online randevularını, müşterilerini, çalışanlarını, hizmetlerini ve anlık bildirimlerini tek bir bulut panelinden yönetmesini sağlayan uçtan uca SaaS prototipi.',
          challenge:
            'Randevu takibi, müşteri kayıtları ve personel planlamasının dağınık araçlarda kaybolmasını önleyip işletmelere tek merkez sunmak.',
          solution:
            'Her işletmeye özel online randevu alma (/book) ve canlı takip (/track) linkleri ile modüler yönetici dashboard’u geliştirildi.',
          impact: [
            'Müşteriler için tek linkle online randevu alma ve canlı takip ekranı',
            'Müşteriler, Hizmetler, Randevular ve Çalışanlar için eksiksiz yönetim modülleri',
            'Otomatik güncellenen gerçek zamanlı bildirim akışı ve bulut altyapısı',
          ],
          stack: ['React', 'Node.js', 'REST API', 'Canlı Bildirimler', 'Bulut SaaS'],
          mockupType: 'business-system',
        },
      ],
    },
    about: {
      eyebrow: '02 — Mimari Yaklaşım & Uzmanlık',
      title: 'Tek Tip Tema Değil; İş Modelinize Göre Şekillenen Yazılım',
      subtitle:
        'Bir aydınlatma atölyesiyle donanım laboratuvarı ya da kahve kavurma evi aynı dili konuşamaz. Her projeye boş tuval ve disiplinli mühendislik planıyla başlarız.',
      storyP1:
        'ESMORA’yı farklı kılan temel prensip; hem tasarım sisteminde hem kod mimarisinde kopyala-yapıştır alışkanlığını reddetmektir. Tipografiden veri tabanına kadar her karar markanızın iş hedeflerine göre verilir.',
      storyP2:
        'Kayseri merkezli stüdyomuzda yüz yüze proje planlama yapıyor; aynı zamanda tüm Türkiye ve yurt dışına uçtan uca Web, Mobil ve SaaS yazılım teslim ediyoruz.',
      processTitle: 'Dört Aşamalı Mühendislik Protokolü',
      processSteps: [
        {
          step: '01',
          title: 'Marka Analizi & Mimari',
          desc: 'Sektörünüzü, hedef kitlenizi ve teknik gereksinimleri netleştirip yol haritasını çıkarırız.',
          spec: 'ARCH.SPEC → ZERO_TEMPLATE',
        },
        {
          step: '02',
          title: 'Özel Tasarım Sistemi',
          desc: 'Sadece markanıza ait tipografi, renk tokenları ve erişilebilir bileşen kütüphanesini tasarlarız.',
          spec: 'TOKENS → WCAG_AA + DUAL_THEME',
        },
        {
          step: '03',
          title: 'Strict Kod & Entegrasyon',
          desc: 'Strict TypeScript, güvenli API’ler, ödeme/stok sistemleri ve statik SEO altyapısıyla kodlarız.',
          spec: 'BUILD → STRICT_TS + CSP_HARDENED',
        },
        {
          step: '04',
          title: 'Doğrulama, Yayın & Destek',
          desc: 'CI doğrulaması, Search Console kurulumu ve canlı yayın sonrası teknik destekle yanınızdayız.',
          spec: 'DEPLOY → EDGE_CDN + CI_VERIFIED',
        },
      ],
    },
    capabilitiesSection: {
      eyebrow: 'Üç Net Odak',
      title: 'Uzmanlık Alanlarımız',
      subtitle:
        'Enerjimizi dağıtmadan yalnızca en yüksek mühendislik kalitesini ürettiğimiz üç ana disipline odaklanıyoruz.',
      deliverablesLabel: 'Kapsam & Çıktılar',
      items: [
        {
          id: 'cap-web',
          icon: 'globe',
          code: '01',
          title: 'Web Siteleri & Özel E-Ticaret',
          description:
            'Kurumsal marka sitelerinden interaktif ürün konfigüratörlü ve canlı stok yönetimli e-ticaret platformlarına kadar özel web mimarileri.',
          deliverables: [
            'Markaya Özgün Editöryal & Kurumsal Web Siteleri',
            'Canlı Stok Panelli & Ürün Kişiselleştiricili E-Ticaret',
            'Statik Prerender, JSON-LD ve Mobil Öncelikli SEO',
          ],
          stack: ['React 19', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Three.js'],
        },
        {
          id: 'cap-mobile',
          icon: 'smartphone',
          code: '02',
          title: 'iOS & Android Mobil Uygulama',
          description:
            'App Store ve Google Play standartlarında, kullanıcıların her gün akıcı şekilde kullandığı modern mobil uygulamalar.',
          deliverables: [
            'iOS (iPhone) ve Android Çapraz Platform Uygulamalar',
            'Anlık Bildirim, Üyelik, Harita & Güvenli Ödeme Akışları',
            'Web Sitenizle Senkronize Gerçek Zamanlı Bulut API',
          ],
          stack: ['React Native', 'Flutter', 'iOS', 'Android', 'TypeScript'],
        },
        {
          id: 'cap-saas',
          icon: 'layers',
          code: '03',
          title: 'Ölçeklenebilir Bulut SaaS',
          description:
            'İşletmelerin operasyonlarını, ekiplerini ve aboneliklerini tek merkezden yönettiği çok kiracılı bulut yazılım ürünleri.',
          deliverables: [
            'Çok Kiracılı (Multi-Tenant) Yönetim & CRM Panelleri',
            'Abonelik Faturalandırma & Sanal POS Entegrasyonu',
            'Yapay Zeka (LLM), WhatsApp ve Otomasyon API’leri',
          ],
          stack: ['Next.js', 'Node.js', 'PostgreSQL', 'Redis', 'Stripe / iyzico'],
        },
      ],
    },
    faqSection: {
      eyebrow: '04 — Sıkça Sorulan Sorular',
      title: 'Süreç, Mülkiyet ve Çalışma Standartlarımız',
      subtitle:
        'Bir projeye başlamadan önce markaların ve girişimcilerin en sık sorduğu teknik ve operasyonel soruların net yanıtları.',
      items: [
        {
          code: '01',
          question: 'Hazır tema veya birbirine benzeyen şablonlar kullanıyor musunuz?',
          answer:
            'Hayır. ESMORA’da her proje sıfırdan başlar. TwinsLED’in neon e-ticaret vitrini, TUGON-X’in karbon donanım laboratuvarı, Chetrefyl’in sıcak kahve atmosferi ve Business System’in SaaS paneli tamamen kendi markalarının DNA’sına özel kodlanmıştır.',
        },
        {
          code: '02',
          question: 'Web, Mobil Uygulama veya SaaS projeleri ne kadar sürede teslim edilir?',
          answer:
            'Kapsama bağlı olarak özel marka web siteleri ortalama 2–4 hafta, e-ticaret ve konfigüratörler 4–6 hafta, iOS & Android mobil uygulamalar ve çok kiracılı SaaS sistemleri ise 6–12 hafta içinde canlı önizleme aşamalarıyla teslim edilir.',
        },
        {
          code: '03',
          question: 'Kaynak kodları, domain ve sunucu mülkiyeti kime ait oluyor?',
          answer:
            '%100 size ait olur. Proje tamamlandığında tüm temiz Git kaynak kodları, tasarım varlıkları, veritabanı ve bulut/domain erişimleri eksiksiz olarak markanızın kendi hesaplarına devredilir.',
        },
        {
          code: '04',
          question: 'App Store (iOS) ve Google Play (Android) yayın süreçlerini siz mi yönetiyorsunuz?',
          answer:
            'Evet. Mobil uygulamaların geliştirilmesinden mağaza görsellerinin hazırlanmasına, Apple & Google inceleme süreçlerinden canlı yayına alınmasına kadar tüm teknik adımları uçtan uca yönetiyoruz.',
        },
        {
          code: '05',
          question: 'Proje canlıya alındıktan sonra teknik destek ve geliştirme devam ediyor mu?',
          answer:
            'Kesinlikle. Yayın sonrası güvenlik güncellemeleri, yeni modül/özellik ekleme ve ölçekleme süreçlerinde uzun vadeli teknoloji partneriniz olarak yanınızdayız.',
        },
        {
          code: '06',
          question: 'Kayseri’de yüz yüze görüşme ve Türkiye geneli hizmet veriyor musunuz?',
          answer:
            'Evet. Kayseri merkezli stüdyomuzda yüz yüze görüşme yapabiliyor; aynı zamanda tüm Türkiye ve yurt dışına uzaktan uçtan uca yazılım hizmeti sunuyoruz.',
        },
      ],
    },
    contactSection: {
      eyebrow: '05 — İletişim & Proje Başlatma',
      title: 'Markanıza Özel Dijital Mimarinizi Konuşalım',
      subtitle:
        'Özel web sitesi, e-ticaret, iOS & Android mobil uygulama veya bulut SaaS projeniz için bize yazın; 24 saat içinde teknik değerlendirmeyle dönelim.',
      availability: 'Yeni Projeler İçin Takvimimiz Açık',
      directEmailLabel: 'Stüdyo E-Postası',
      responseSlaLabel: 'Geri Dönüş Süresi',
      responseSlaValue: '24 Saat İçinde Değerlendirme',
      locationLabel: 'Konum & Çalışma Modeli',
      locationValue: 'Kayseri (Yüz Yüze) & Tüm Türkiye / Uzaktan',
      form: {
        nameLabel: 'Adınız & Marka / Şirket Adı',
        namePlaceholder: 'Örn: Emre Kaya — Atlas Mobilya',
        emailLabel: 'E-Posta Adresiniz',
        emailPlaceholder: 'ornek@markaniz.com.tr',
        typeLabel: 'Planladığınız Proje Alanı',
        types: [
          'Özel Web Sitesi & E-Ticaret',
          'iOS & Android Mobil Uygulama',
          'Bulut SaaS & Özel Yazılım',
        ],
        timelineLabel: 'Hedef Zaman Çizelgesi',
        timelines: ['Hızlı Başlangıç (2–4 Hafta)', 'Standart (1–2 Ay)', 'Kapsamlı Ürün (3+ Ay)'],
        detailsLabel: 'Proje Hedefleriniz',
        detailsPlaceholder:
          'Markanızdan, hedeflerinizden ve ihtiyacınız olan özelliklerden kısaca bahsedin...',
        submitBtn: 'Proje Talebini Gönder',
        successTitle: 'Talebiniz ESMORA Stüdyosuna Ulaştı',
        successMessage:
          'Proje özetiniz e-posta kutumuza düştü. En geç 24 saat içinde size özel teknik yol haritasıyla dönüş yapacağız.',
        sendAnother: 'Yeni Talep Oluştur',
      },
    },
    footer: {
      tagline:
        'Kayseri merkezli ve tüm Türkiye’ye hizmet veren; markaya özel Web Siteleri, E-Ticaret, iOS & Android Mobil Uygulamalar ve Ölçeklenebilir Bulut SaaS Sistemleri geliştiren bağımsız yazılım stüdyosu.',
      rights: '© 2026 ESMORA Yazılım. Tüm hakları saklıdır.',
      quickLinks: 'Dizin',
      status: 'Yeni Projeler İçin Açık',
    },
  },

  en: {
    nav: {
      work: 'Selected Work',
      approach: 'Approach',
      services: 'Services',
      estimator: 'Planner',
      contact: 'Contact',
      cta: 'Start a Project',
    },
    hero: {
      eyebrow: 'Kayseri & Global — Independent Software Architecture',
      titleStart: 'Tailored Identity,',
      titleItalic: 'bespoke',
      titleEnd: 'software engineering.',
      description:
        'We reject cookie-cutter themes and recycled agency layouts. ESMORA architects bespoke web platforms, custom e-commerce, iOS & Android mobile apps, and scalable cloud SaaS systems around each brand’s DNA.',
      primaryCta: 'Explore Selected Work',
      secondaryCta: 'Plan Project Scope',
      pillars: [
        {
          value: '0% Templates',
          label: 'Original Brand Worlds',
          detail: 'Dedicated typography, color system, and interactions shaped per client',
        },
        {
          value: 'Edge Prerender',
          label: 'Speed & Technical SEO',
          detail: 'Static HTML, structured JSON-LD, and strict TypeScript architecture',
        },
        {
          value: 'iOS & Android',
          label: 'Dual-Platform Mobile',
          detail: 'Native-fluid consumer and B2B apps for App Store & Google Play',
        },
        {
          value: '100% Ownership',
          label: 'Code & Infrastructure',
          detail: 'All Git source code, domains, and cloud accounts belong exclusively to you',
        },
      ],
    },
    completedSection: {
      eyebrow: '01 — Selected Work',
      title: 'Every Brand Gets Its Own Visual World',
      subtitle:
        'Switch between projects and watch the showcase architecture and 3D ESMORA monolith morph into each brand’s palette. Explore our live commercial builds operating on client domains.',
      chameleonHint: 'Active Brand World',
      liveGroupLabel: 'Live Commercial Client Builds',
      demoEyebrow: 'R&D & Interactive Prototypes',
      demoTitle: 'Live Concept Demos & Cloud SaaS Prototypes',
      demoSubtitle:
        'Hands-on interactive prototypes across hospitality and cloud SaaS that you can inspect directly in your browser.',
      inspectBtn: 'Case Study',
      identityTagTitle: 'Art Direction:',
      modalLabels: {
        challenge: 'Objective & Challenge',
        solution: 'ESMORA Architecture & Craft',
        impact: 'Key Outcomes',
        techStack: 'Technology Stack',
        startSimilar: 'Start a Similar Project',
        visitLive: 'Visit Live Site',
        close: 'Close',
      },
      projects: [
        {
          id: 'proj-twinsled',
          index: '01',
          worldKey: 'twinsled',
          worldAccent: '#ff3b8b',
          worldSurfaceBg: 'rgba(255, 59, 139, 0.08)',
          categoryLabel: 'E-Commerce & Customizer Platform',
          designIdentityLabel: 'High-Contrast Luminous Neon Storefront',
          title: 'TwinsLED — Custom Neon & LED Lighting Platform',
          clientSector: 'twinsled.com.tr • Lighting & Custom Decor',
          year: 'Live Client',
          metricBadge: 'twinsled.com.tr',
          liveUrl: 'https://www.twinsled.com.tr',
          liveLabel: 'twinsled.com.tr',
          visitBtnLabel: 'Visit twinsled.com.tr',
          summary:
            'Official e-commerce platform enabling customers to personalize custom neon signs by text, font, color, and size while browsing curated LED collections.',
          challenge:
            'Showcasing luminous custom LED products and multi-step personalization options in a fast, frictionless mobile shopping flow.',
          solution:
            'Designed a product-led storefront with intuitive customizer controls and streamlined category navigation.',
          impact: [
            'Interactive custom neon ordering flow (text, font, color & size)',
            'Curated collections across hospitality, studios, gaming, and home',
            'Fast mobile-first e-commerce browsing and checkout experience',
          ],
          stack: ['Web Architecture', 'Product Customizer', 'E-Commerce UX', 'Technical SEO'],
          mockupType: 'twinsled',
        },
        {
          id: 'proj-tugonx',
          index: '02',
          worldKey: 'tugonx',
          worldAccent: '#ff4500',
          worldSurfaceBg: 'rgba(255, 69, 0, 0.08)',
          categoryLabel: 'Hardware E-Commerce & Repair Lab',
          designIdentityLabel: 'Machined Carbon & Blaze Orange Hardware UI',
          title: 'TUGON-X — Custom Gaming PC, Trade-In & Repair Lab',
          clientSector: 'tugonxgaming.com • Custom PC & Hardware',
          year: 'Live Client',
          metricBadge: 'tugonxgaming.com',
          liveUrl: 'https://www.tugonxgaming.com/',
          liveLabel: 'tugonxgaming.com',
          visitBtnLabel: 'Visit tugonxgaming.com',
          summary:
            'Live commercial platform for new and 12-point stress-tested custom gaming PCs, GPU/hardware trade-in, instant cart-to-WhatsApp checkout, PTM7950 thermal service, and board-level repair.',
          challenge:
            'Building immediate buyer trust for high-ticket custom PCs and pre-owned hardware while unifying live stock, diagnostics, and rapid WhatsApp ordering.',
          solution:
            'Engineered a high-contrast carbon & blaze-orange storefront featuring Upstash Redis live inventory, one-tap WhatsApp cart ordering, and ComputerStore structured SEO.',
          impact: [
            'High-conversion showcase for new and 12-point tested custom PC rigs',
            'Mobile-ready Redis cloud admin console for live pricing & stock control',
            'Dedicated presentation for PTM7950 thermal care & board-level repair lab',
          ],
          stack: ['React', 'Upstash Redis', 'Tailwind CSS', 'WhatsApp Commerce', 'Technical SEO'],
          mockupType: 'tugonx',
        },
      ],
      demos: [
        {
          id: 'proj-chetrefyl-coffee',
          index: 'R&D 01',
          worldKey: 'chetrefyl',
          worldAccent: '#c88a52',
          worldSurfaceBg: 'rgba(200, 138, 82, 0.09)',
          categoryLabel: 'Roastery & Gastronomy Prototype',
          designIdentityLabel: 'Warm Espresso, Cream & Editorial Serif',
          title: 'Chetrefyl Coffee — Roastery, Barista Academy & Patisserie',
          clientSector: 'R&D Prototype • Specialty Coffee & Pastry',
          year: 'Live Demo',
          metricBadge: 'Live Prototype',
          liveUrl: 'https://chetrefyl-coffee2-we1u.vercel.app/',
          liveLabel: 'chetrefyl-coffee2',
          visitBtnLabel: 'Open Prototype',
          summary:
            'Interactive gastronomy showcase featuring 3D coffee storytelling, GOLDEN drum-roasted Larante blends, 12-country single origins, Barista Academy, and 38 Gastro Cake varieties.',
          challenge:
            'Translating tactile coffee roasting craftsmanship and artisan pastry artistry into an appetizing digital experience without cold tech templates.',
          solution:
            'Crafted a warm espresso-and-cream palette, editorial typography, and interactive Three.js storytelling.',
          impact: [
            'Distinctive 3D brand world for GOLDEN drum roasting & single-origin beans',
            'Interactive storytelling for Barista Academy & 38 Gastro Cake varieties',
            'Responsive mobile and desktop experience hosted on Vercel Edge',
          ],
          stack: ['React', 'Three.js', 'Editorial UI/UX', 'Tailwind CSS', 'Vercel'],
          mockupType: 'chetrefyl-coffee',
        },
        {
          id: 'proj-business-system',
          index: 'R&D 02',
          worldKey: 'business',
          worldAccent: '#0ea5e9',
          worldSurfaceBg: 'rgba(14, 165, 233, 0.08)',
          categoryLabel: 'Cloud SaaS Operations Prototype',
          designIdentityLabel: 'Enterprise Slate & Live Operations Dashboard',
          title: 'Business System — Smart Business & Booking SaaS',
          clientSector: 'R&D Prototype • B2B Cloud SaaS',
          year: 'Live Demo',
          metricBadge: 'SaaS Prototype',
          liveUrl: 'https://business-system-9n30.onrender.com/',
          liveLabel: 'business-system',
          visitBtnLabel: 'Open SaaS Demo',
          summary:
            'An all-in-one cloud SaaS prototype enabling businesses to manage online appointments, customers, staff schedules, services, and real-time notifications from one dashboard.',
          challenge:
            'Eliminating fragmented booking notebooks by unifying customer self-booking, live tracking, and staff operations in the cloud.',
          solution:
            'Engineered dedicated online booking (/book) and appointment tracking (/track) flows paired with a modular admin suite.',
          impact: [
            'Frictionless client online booking links and real-time status tracking',
            'Dedicated modules for Dashboard, Customers, Services, Appointments & Staff',
            'Auto-refreshing live notification stream on cloud infrastructure',
          ],
          stack: ['React', 'Node.js', 'REST API', 'Live Notifications', 'Cloud SaaS'],
          mockupType: 'business-system',
        },
      ],
    },
    about: {
      eyebrow: '02 — Approach & Expertise',
      title: 'Never One-Size-Fits-All — Software Shaped Around Your Brand',
      subtitle:
        'A custom lighting studio, a hardware repair lab, and a coffee roastery should never look alike. We begin every build from a blank canvas backed by strict engineering discipline.',
      storyP1:
        'What sets ESMORA apart is our refusal to recycle visual templates. From typography and motion down to database architecture, every decision serves your market positioning.',
      storyP2:
        'From our Kayseri studio we collaborate in person locally and deliver end-to-end Web, Mobile, and Cloud SaaS products remotely across Turkey and worldwide.',
      processTitle: 'Four-Stage Engineering Protocol',
      processSteps: [
        {
          step: '01',
          title: 'Brand Audit & Architecture',
          desc: 'We study your market positioning and define a clear visual and technical blueprint.',
          spec: 'ARCH.SPEC → ZERO_TEMPLATE',
        },
        {
          step: '02',
          title: 'Bespoke Design System',
          desc: 'We craft typography, semantic theme tokens, and accessible components exclusive to your brand.',
          spec: 'TOKENS → WCAG_AA + DUAL_THEME',
        },
        {
          step: '03',
          title: 'Strict Build & Integration',
          desc: 'We engineer strict TypeScript, hardened APIs, payment/inventory flows, and prerendered SEO.',
          spec: 'BUILD → STRICT_TS + CSP_HARDENED',
        },
        {
          step: '04',
          title: 'Verification, Launch & Scale',
          desc: 'Automated CI verification, Search Console onboarding, and ongoing engineering partnership.',
          spec: 'DEPLOY → EDGE_CDN + CI_VERIFIED',
        },
      ],
    },
    capabilitiesSection: {
      eyebrow: 'Three Focused Disciplines',
      title: 'Core Expertise',
      subtitle:
        'We dedicate our studio exclusively to three engineering disciplines where we deliver category-leading craft.',
      deliverablesLabel: 'Scope & Deliverables',
      items: [
        {
          id: 'cap-web',
          icon: 'globe',
          code: '01',
          title: 'Web Platforms & E-Commerce',
          description:
            'From editorial corporate flagships to custom product configurators and live-inventory storefronts built from scratch.',
          deliverables: [
            'Bespoke Editorial & Corporate Brand Websites',
            'Interactive Product Customizer & Live-Stock E-Commerce',
            'Static Prerender, JSON-LD & Mobile-First SEO',
          ],
          stack: ['React 19', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Three.js'],
        },
        {
          id: 'cap-mobile',
          icon: 'smartphone',
          code: '02',
          title: 'iOS & Android Mobile Apps',
          description:
            'High-craft mobile applications built to feel fast and effortless across both iPhone and Android devices.',
          deliverables: [
            'Cross-Platform iOS & Android Consumer/B2B Apps',
            'Push Notifications, Auth, Maps & Secure Payments',
            'Real-Time Cloud API Synchronized With Your Web Platform',
          ],
          stack: ['React Native', 'Flutter', 'iOS', 'Android', 'TypeScript'],
        },
        {
          id: 'cap-saas',
          icon: 'layers',
          code: '03',
          title: 'Scalable Cloud SaaS',
          description:
            'Subscription-ready multi-tenant cloud platforms empowering teams and organizations from a unified console.',
          deliverables: [
            'Multi-Tenant Workspaces, CRM & Operations Portals',
            'Recurring Subscription Billing & Payment Gateways',
            'AI Assistants (LLM), WhatsApp & Automation APIs',
          ],
          stack: ['Next.js', 'Node.js', 'PostgreSQL', 'Redis', 'Stripe / iyzico'],
        },
      ],
    },
    faqSection: {
      eyebrow: '04 — Frequently Asked Questions',
      title: 'Process, Ownership & Engineering Standards',
      subtitle:
        'Clear, direct answers to the technical and operational questions founders ask before starting a build.',
      items: [
        {
          code: '01',
          question: 'Do you use pre-made themes or recycled agency templates?',
          answer:
            'Never. Every ESMORA build starts from a blank canvas—just as TwinsLED’s neon storefront, TUGON-X’s carbon hardware lab, Chetrefyl’s warm roastery, and Business System’s SaaS console each have their own tailored identity.',
        },
        {
          code: '02',
          question: 'What is the typical delivery timeline for Web, Mobile, or SaaS builds?',
          answer:
            'Bespoke corporate websites typically ship in 2–4 weeks, custom e-commerce & configurators in 4–6 weeks, and iOS & Android apps or multi-tenant SaaS platforms in 6–12 weeks with live milestone previews.',
        },
        {
          code: '03',
          question: 'Who owns the source code, domain, and cloud infrastructure?',
          answer:
            'You retain 100% ownership. Upon completion, all clean Git repositories, design assets, databases, and cloud/domain accounts are transferred directly to your organization.',
        },
        {
          code: '04',
          question: 'Do you handle App Store (iOS) and Google Play (Android) publishing?',
          answer:
            'Yes. We manage the entire release pipeline—from engineering and store review compliance to production rollout on both Apple App Store and Google Play.',
        },
        {
          code: '05',
          question: 'Do you provide post-launch support and feature scaling?',
          answer:
            'Absolutely. We stay on as your long-term engineering partner for security updates, new modules, and infrastructure scaling as your product grows.',
        },
        {
          code: '06',
          question: 'Where is ESMORA based and do you work with remote clients?',
          answer:
            'ESMORA is based in Kayseri, Turkey. We meet local clients in person and deliver end-to-end remote engineering across Turkey and internationally.',
        },
      ],
    },
    contactSection: {
      eyebrow: '05 — Start a Project',
      title: 'Let’s Architect Your Next Digital Product',
      subtitle:
        'Share your goals for a bespoke website, e-commerce store, mobile app, or cloud SaaS platform—we respond within 24 hours with a tailored roadmap.',
      availability: 'Booking New Projects',
      directEmailLabel: 'Studio Email',
      responseSlaLabel: 'Response Window',
      responseSlaValue: 'Architectural Review Within 24h',
      locationLabel: 'Location & Collaboration',
      locationValue: 'Kayseri (In-Person) & Worldwide Remote',
      form: {
        nameLabel: 'Your Name & Brand / Company',
        namePlaceholder: 'e.g. Claire Laurent — Atelier Nord',
        emailLabel: 'Email Address',
        emailPlaceholder: 'you@company.com',
        typeLabel: 'Project Discipline',
        types: [
          'Bespoke Website & E-Commerce',
          'iOS & Android Mobile App',
          'Cloud SaaS & Custom Software',
        ],
        timelineLabel: 'Target Timeline',
        timelines: ['Fast Track (2–4 Weeks)', 'Standard (1–2 Months)', 'Full Product (3+ Months)'],
        detailsLabel: 'Project Goals',
        detailsPlaceholder:
          'Tell us about your brand, the experience you envision, and your key goals...',
        submitBtn: 'Send Project Inquiry',
        successTitle: 'Inquiry Received by ESMORA',
        successMessage:
          'Your project brief has landed in our studio inbox. We will respond within 24 hours with a tailored roadmap.',
        sendAnother: 'Send Another Inquiry',
      },
    },
    footer: {
      tagline:
        'Independent software architecture studio building bespoke Web Platforms, E-Commerce, iOS & Android Apps, and Scalable Cloud SaaS Systems.',
      rights: '© 2026 ESMORA Studio. All rights reserved.',
      quickLinks: 'Index',
      status: 'Accepting New Builds',
    },
  },
};
