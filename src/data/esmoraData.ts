// ESMORA Merkezi Veri ve TR/EN Dil Dosyası
// Mimari Kimlik: Mat Grafit, Platin Beyaz ve Saten Rose-Titanyum (İsviçre Mühendislik Izgarası)
// Her müşteriye bambaşka, terzi işi görsel kimlik kurduğumuzu kanıtlayan yapı.

export type Language = 'tr' | 'en';

export interface CapabilityItem {
  id: string;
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

export interface UpcomingProject {
  id: string;
  code: string;
  domain: 'web' | 'mobile' | 'saas';
  title: string;
  status: string;
  quarter: string;
  progress: number;
  description: string;
  highlights: string[];
  stack: string[];
}

export interface SiteContent {
  splashSkip: string;
  nav: {
    about: string;
    capabilities: string;
    completed: string;
    upcoming: string;
    contact: string;
    cta: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleHighlight: string;
    titleLine3: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    hudTitle: string;
    hudStatus: string;
  };
  stats: { value: string; label: string; detail: string }[];
  about: {
    eyebrow: string;
    title: string;
    subtitle: string;
    storyP1: string;
    storyP2: string;
    pillars: {
      code: string;
      title: string;
      description: string;
    }[];
    processTitle: string;
    processSteps: {
      step: string;
      title: string;
      desc: string;
    }[];
  };
  capabilitiesSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    deliverablesLabel: string;
    items: CapabilityItem[];
  };
  completedSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    versatilityBanner: string;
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
  upcomingSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    progressLabel: string;
    labBannerTitle: string;
    labBannerDesc: string;
    labBannerCta: string;
    items: UpcomingProject[];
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
    replayIntro: string;
  };
}

export const TECH_STACK_MARQUEE = [
  'Bespoke Web Architecture',
  'React 19 & Next.js',
  'iOS Native Feel',
  'Android Performance',
  'React Native & Flutter',
  'Multi-Tenant SaaS',
  'TypeScript Strict',
  'Node.js & PostgreSQL',
  'Design Systems',
  'Edge Cloud',
];

export const ESMORA_CONTENT: Record<Language, SiteContent> = {
  tr: {
    splashSkip: 'Geç',
    nav: {
      about: 'Yaklaşım',
      capabilities: 'Uzmanlık',
      completed: 'Seçkin İşler',
      upcoming: 'Gelecek',
      contact: 'İletişim',
      cta: 'Proje Başlat',
    },
    hero: {
      badge: 'ESMORA // KAYSERİ WEB TASARIM, MOBİL & SAAS STÜDYOSU',
      titleLine1: 'Her Markaya Özel,',
      titleHighlight: 'Kusursuz Mühendislik',
      titleLine3: 'İnşa Ediyoruz.',
      description:
        'Hazır kalıpları ve birbirine benzeyen şablonları reddediyoruz. Kayseri merkezli ve tüm Türkiye’ye hizmet veren Esmora; her markaya özel web siteleri, e-ticaret platformları, iOS & Android mobil uygulamalar ve ölçeklenebilir SaaS sistemleri tasarlar.',
      primaryCta: 'Canlı İşlerimizi İncele',
      secondaryCta: 'Gelecek Yol Haritası',
      hudTitle: 'ESMORA.ARCH // SYSTEM BLUEPRINT',
      hudStatus: 'OPERATIONAL',
    },
    stats: [
      {
        value: '0 Şablon',
        label: 'Terzi İşi Özgün Kimlik',
        detail: 'Her projede o markaya özel bambaşka görsel dünya',
      },
      {
        value: '<0.5s',
        label: 'Mühendislik Hızı',
        detail: 'Anında yüklenen modern ön yüz ve bulut mimarisi',
      },
      {
        value: 'iOS & Android',
        label: 'Çift Platform Mobil',
        detail: 'App Store ve Google Play için pürüzsüz uygulamalar',
      },
      {
        value: 'SaaS Core',
        label: 'Ölçeklenebilir Sistemler',
        detail: 'Abonelik ve çoklu kullanıcıya hazır yazılım altyapısı',
      },
    ],
    about: {
      eyebrow: '01 // MİMARİ YAKLAŞIMIMIZ',
      title: 'Tek Tip Tasarım Değil; Markanızın Karakterine Özel Yazılım',
      subtitle:
        'Bir aydınlatma markasının enerjisiyle nitelikli bir kahve evinin sıcaklığı aynı olamaz. Biz her projeye sıfır beyaz sayfa ve yüksek mühendislik disipliniyle başlarız.',
      storyP1:
        'Esmora olarak bizi ayıran en temel fark; hem tasarım dilinde hem de kod mimarisinde kopyala-yapıştır kültüründen tamamen uzak olmamızdır. Her müşterimiz için sektörüne, hedef kitlesine ve prestijine özel benzersiz bir dijital kimlik kurgularız.',
      storyP2:
        'Geliştirdiğimiz web sitelerinden iOS/Android mobil uygulamalara ve bulut tabanlı SaaS sistemlerine kadar her üründe hız, güvenlik ve zamansız estetik standarttır.',
      pillars: [
        {
          code: '01 / KİMLİK',
          title: 'Markaya Özel Görsel Dil',
          description:
            'Hiçbir projemiz diğerine benzemez; her markanın kendi hikayesine ve sektörüne özel tipografi, renk ve etkileşim dünyası kurarız.',
        },
        {
          code: '02 / PERFORMANS',
          title: 'Saf Mühendislik Hızı',
          description:
            'Gereksiz görsel karmaşadan arındırılmış, Google SEO ve hız testlerinde zirveye oynayan temiz kod mimarisi.',
        },
        {
          code: '03 / MOBİL',
          title: 'iOS & Android Kusursuzluğu',
          description:
            'Mobil ekranlarda ve uygulama mağazalarında 60 FPS akıcılığında çalışan sezgisel kullanıcı deneyimleri.',
        },
        {
          code: '04 / ÖLÇEK',
          title: 'Büyümeye Hazır SaaS Altyapısı',
          description:
            'Yüzlerce işletmeyi ve binlerce kullanıcıyı darboğaz olmadan taşıyan modüler bulut sistemleri.',
        },
      ],
      processTitle: 'Mühendislik Protokolümüz',
      processSteps: [
        {
          step: '01',
          title: 'Marka Analizi & Mimari',
          desc: 'Sektörünüzü analiz eder, rakiplerinizden ayrışacak özgün tasarım ve teknik planı çıkarırız.',
        },
        {
          step: '02',
          title: 'Özel UI/UX Tasarım Sistemi',
          desc: 'Sadece sizin markanıza ait olan renk, tipografi ve etkileşim dilini sıfırdan tasarlarız.',
        },
        {
          step: '03',
          title: 'Temiz Kod & Geliştirme',
          desc: 'Modern yazılım standartlarıyla hızlı, güvenli ve kolay yönetilebilir şekilde kodlarız.',
        },
        {
          step: '04',
          title: 'Test, Yayın & Ölçekleme',
          desc: 'Performans testlerini tamamlar, ürünü canlıya alır ve büyüme sürecinde destekleriz.',
        },
      ],
    },
    capabilitiesSection: {
      eyebrow: '02 // UZMANLIK ALANLARIMIZ',
      title: 'Üç Net Odak, Üst Düzey İşçilik',
      subtitle:
        'Enerjimizi yalnızca en yüksek kaliteyi ürettiğimiz üç ana mühendislik alanına odaklanarak koruyoruz.',
      deliverablesLabel: 'Kapsam & Çıktılar',
      items: [
        {
          id: 'cap-web',
          icon: 'globe',
          code: ' ALAN // 01 ',
          title: 'Modern Web Siteleri & E-Ticaret',
          description:
            'Kurumsal prestij sitelerinden kişiselleştirilebilir e-ticaret ve gastronomi platformlarına kadar her markaya özel web deneyimleri.',
          deliverables: [
            'Markaya Özgün Editöryal & Kurumsal Web Siteleri',
            'İnteraktif Ürün Kişiselleştiricili E-Ticaret Sistemleri',
            'Yüksek Hızlı, Mobil Öncelikli ve SEO Uyumlu Mimari',
          ],
          stack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Motion'],
        },
        {
          id: 'cap-mobile',
          icon: 'smartphone',
          code: ' ALAN // 02 ',
          title: 'iOS & Android Mobil Uygulama',
          description:
            'App Store ve Google Play standartlarında, kullanıcıların her gün keyifle kullandığı hızlı ve modern mobil uygulamalar.',
          deliverables: [
            'iOS (iPhone) ve Android Çapraz Platform Uygulamalar',
            'Anlık Bildirim, Üyelik, Harita & Güvenli Ödeme Akışları',
            'Yüksek Etkileşimli ve Akıcı Mobil Arayüz Mühendisliği',
          ],
          stack: ['React Native', 'Flutter', 'iOS', 'Android', 'TypeScript'],
        },
        {
          id: 'cap-saas',
          icon: 'layers',
          code: ' ALAN // 03 ',
          title: 'Ölçeklenebilir SaaS Sistemleri',
          description:
            'İşletmelerin abonelik modeliyle kullandığı, çok kullanıcılı yönetim panelleri ve bulut yazılım ürünleri.',
          deliverables: [
            'Çok Kiracılı (Multi-Tenant) Yönetim & Müşteri Panelleri',
            'Aylık/Yıllık Abonelik ve Online Ödeme Entegrasyonu',
            'Canlı Raporlama, Analitik ve Güvenli Veritabanı',
          ],
          stack: ['Next.js', 'Node.js', 'PostgreSQL', 'Stripe / Iyzico', 'Cloud'],
        },
      ],
    },
    completedSection: {
      eyebrow: '03 // ÇALIŞAN CANLI PROJELERİMİZ',
      title: 'Aktif Yayında Olan Gerçek Marka Platformlarımız',
      subtitle:
        'Her projemizde markanın kendi DNA’sına uygun bambaşka bir atmosfer kuruyoruz. Kendi alan adlarında aktif satış ve operasyon yürüten canlı projelerimizi inceleyin.',
      versatilityBanner:
        'Aktif Ticari Projeler: TwinsLED (twinsled.com.tr) • TUGON-X BİLGİSAYAR (tugonxgaming.com) — Aşağıda ise Canlı Demo & SaaS vitrinimiz yer alır.',
      liveGroupLabel: 'CANLI YAYINDA // AKTİF MÜŞTERİ PROJELERİ',
      demoEyebrow: 'CANLI DEMO & AR-GE VİTRİNİ',
      demoTitle: 'Etkileşimli Demo Sitelerimiz & Bulut SaaS Konseptlerimiz',
      demoSubtitle:
        'Farklı sektörler için sıfırdan geliştirdiğimiz, doğrudan tıklayıp deneyimleyebileceğiniz canlı gastronomi ve bulut yazılım demolarımız.',
      inspectBtn: 'Vaka Analizini Aç',
      identityTagTitle: 'Tasarım Kimliği:',
      modalLabels: {
        challenge: 'Proje Hedefi & İhtiyaç',
        solution: 'Esmora Mimari & Tasarım Çözümü',
        impact: 'Elde Edilen Çıktılar',
        techStack: 'Teknoloji Altyapısı',
        startSimilar: 'Markanız İçin Özel Proje Başlatın',
        visitLive: 'Canlı Siteyi Ziyaret Et',
        close: 'Kapat',
      },
      projects: [
        {
          id: 'proj-twinsled',
          index: '01',
          categoryLabel: 'E-Ticaret & Ürün Kişiselleştirme',
          designIdentityLabel: 'Enerjik Koyu Kontrast & Canlı Neon Ürün Vitrini',
          title: 'TwinsLED — Özel Tasarım Neon & LED Platformu',
          clientSector: 'twinsled.com.tr // Aydınlatma & Dekorasyon',
          year: 'CANLI YAYINDA',
          metricBadge: 'twinsled.com.tr',
          liveUrl: 'https://www.twinsled.com.tr',
          liveLabel: 'twinsled.com.tr',
          visitBtnLabel: 'twinsled.com.tr’yi Ziyaret Et',
          summary:
            'Müşterilerin kendi yazı, font, renk ve ölçülerini seçerek kişiye özel neon tabela tasarlayabildiği ve sektörel LED koleksiyonlarını inceleyebildiği aktif e-ticaret platformu.',
          challenge:
            'Fiziksel neon ışıklarının parlaklığını ve kişiselleştirme seçeneklerini dijital ekranda karmaşa yaratmadan, doğrudan satışa dönüşen bir akışla sunmak.',
          solution:
            'Ürünün kendi ışığını ön plana çıkaran özel vitrin kurgusu, adım adım neon tasarım akışı ve mobil öncelikli hızlı alışveriş deneyimi geliştirildi.',
          impact: [
            'Yazı, renk, font ve ölçü seçimiyle interaktif özel neon sipariş akışı',
            'Kafe, stüdyo, ofis, oyun odası ve ev kategorilerinde hızlı koleksiyon yapısı',
            'Mobil ve masaüstünde yüksek dönüşüm odaklı aktif e-ticaret mimarisi',
          ],
          stack: ['Web Mimarisi', 'Özel Ürün Konfigüratörü', 'E-Ticaret UX', 'Teknik SEO'],
          mockupType: 'twinsled',
        },
        {
          id: 'proj-tugonx',
          index: '02',
          categoryLabel: 'Donanım E-Ticaret & Teknik Servis Platformu',
          designIdentityLabel: 'Obsidyen Karbon, Alev Turuncu & Mühendislik Lab UI',
          title: 'TUGON-X — Toplama PC, Alım-Satım & Tamir Lab',
          clientSector: 'tugonxgaming.com // Gaming PC & Donanım',
          year: 'CANLI YAYINDA',
          metricBadge: 'tugonxgaming.com',
          liveUrl: 'https://www.tugonxgaming.com/',
          liveLabel: 'tugonxgaming.com',
          visitBtnLabel: 'tugonxgaming.com’u Ziyaret Et',
          summary:
            'Sıfır ve 12-nokta testli 2. el toplama gaming/iş istasyonu sistemleri, donanım nakit alım-takas, sepetten anında WhatsApp sipariş, PTM7950 termal bakım ve kart seviyesi tamir hizmetlerini tek merkezde sunan canlı platform.',
          challenge:
            'Yüksek bütçeli toplama bilgisayar ve 2. el donanım alışverişinde güven inşa etmek; stres testi, bakım ve hızlı WhatsApp sipariş süreçlerini tek akışta toplamak.',
          solution:
            'Obsidyen siyah ve alev turuncu yüksek kontrastlı donanım arayüzü, 12-nokta test şeffaflığı, sepetten tek tıkla WhatsApp sipariş entegrasyonu ve teknik SEO (ComputerStore JSON-LD) mimarisi kuruldu.',
          impact: [
            'Sıfır ve 12-nokta testli 2. el sistemler için yüksek dönüşümlü vitrin',
            'Sepetten anında WhatsApp sipariş ve nakit alım-takas akışı',
            'PTM7950 termal bakım, stres testi ve kart seviyesi tamir laboratuvarı sunumu',
          ],
          stack: ['React', 'Motion', 'Tailwind CSS', 'WhatsApp Sipariş', 'Teknik SEO'],
          mockupType: 'tugonx',
        },
      ],
      demos: [
        {
          id: 'proj-chetrefyl-coffee',
          index: 'D-01',
          categoryLabel: 'Gastronomi & Kahve Kavurma Evi Demosu',
          designIdentityLabel: 'Sıcak Espresso, Krem & 3D Artizan Editöryal Tipografi',
          title: 'Chetrefyl Coffee — Kavurma Evi, Barista Akademisi & Pasta',
          clientSector: 'CANLI DEMO // Kahve Kavurma & Artizan Gastronomi',
          year: 'CANLI DEMO',
          metricBadge: 'Canlı Demo',
          liveUrl: 'https://chetrefyl-coffee2-we1u.vercel.app/',
          liveLabel: 'chetrefyl-coffee2',
          visitBtnLabel: 'Demoyu İncele',
          summary:
            '3D kahve & çekirdek akışı, GOLDEN tambur kavurma kültürü, 12 ülke single origin çekirdekleri, Barista Akademisi ve 38 çeşit Gastro Cake vitriniyle tasarlanan artizan gastronomi demomuz.',
          challenge:
            'Nitelikli kahve kavurma kültürünü, Larante Coffee harmanlarını ve 38 çeşit artizan pastayı soğuk bir şablona sıkıştırmadan, iştah açıcı ve prestijli bir dijital deneyime dönüştürmek.',
          solution:
            'Sıcak espresso-krem renk paleti, editöryal serif tipografi, Three.js & Motion destekli 3D etkileşimli vitrin ve her mobil cihazda anında açılan modern Vercel ön yüz mimarisi geliştirildi.',
          impact: [
            '3D görsel hikâye anlatımı ve GOLDEN tambur kavurma için özgün marka dünyası',
            'Barista Akademisi ve 38 çeşit Gastro Cake koleksiyonunu öne çıkaran etkileşimli akış',
            'Mobil ve masaüstünde yüksek hızda açılan modern gastronomi deneyimi',
          ],
          stack: ['React', 'Three.js & Motion', 'Editöryal UI/UX', 'Tailwind CSS', 'Vercel'],
          mockupType: 'chetrefyl-coffee',
        },
        {
          id: 'proj-business-system',
          index: 'D-02',
          categoryLabel: 'Bulut Tabanlı SaaS Yönetim Demosu',
          designIdentityLabel: 'Kurumsal Lacivert & Canlı Operasyon SaaS Paneli',
          title: 'Business System — İşletme & Randevu Yönetim SaaS',
          clientSector: 'CANLI DEMO // B2B Bulut SaaS Platformu',
          year: 'CANLI DEMO',
          metricBadge: 'SaaS Demo',
          liveUrl: 'https://business-system-9n30.onrender.com/',
          liveLabel: 'business-system',
          visitBtnLabel: 'SaaS Demosunu Aç',
          summary:
            'İşletmelerin online randevularını, müşterilerini, çalışanlarını, hizmetlerini ve anlık bildirimlerini tek bir profesyonel bulut panelinden yönetmesini sağlayan uçtan uca SaaS demomuz.',
          challenge:
            'Randevu takibi, müşteri kayıtları, personel planlaması ve müşteri bildirimlerinin dağınık araçlarda kaybolmasını önleyip işletmelere saniyeler içinde yönetilebilir tek merkez sunmak.',
          solution:
            'Her işletmeye özel online randevu alma (`/book`) ve canlı randevu takip (`/track`) linkleri, otomatik güncellenen canlı bildirim merkezi ve tam kapsamlı yönetici dashboard’u geliştirdik.',
          impact: [
            'Müşteriler için tek linkle online randevu alma ve canlı takip ekranı',
            'Müşteriler, Hizmetler, Randevular ve Çalışanlar için eksiksiz yönetim modülleri',
            'Otomatik güncellenen gerçek zamanlı bildirim sistemi ve bulut altyapısı',
          ],
          stack: ['React', 'Node.js', 'REST API', 'Canlı Bildirimler', 'Bulut SaaS'],
          mockupType: 'business-system',
        },
      ],
    },
    upcomingSection: {
      eyebrow: '04 // YAPACAKLARIMIZ & YOL HARİTASI',
      title: 'Üretim Hattımızdaki Yeni Nesil Sistemler',
      subtitle:
        'Önümüzdeki dönemde odaklandığımız üç ana teknoloji sütununda yeni projeler ve ölçeklenebilir ürünler inşa etmeye devam ediyoruz.',
      progressLabel: 'Mimari İlerleme',
      labBannerTitle: 'Sıradaki Projenizde Markanıza Özel Bir Dünya Kuralım',
      labBannerDesc:
        'Başkalarına benzeyen hazır bir site değil; sadece sizin markanızı temsil eden Web, Mobil veya SaaS ürününüzü birlikte geliştirelim.',
      labBannerCta: 'Toplantı & Teklif Planla',
      items: [
        {
          id: 'up-web',
          code: 'HAT // 01',
          domain: 'web',
          title: 'Yeni Nesil Özel Marka & E-Ticaret Web Platformları',
          status: 'AKTİF ÜRETİM',
          quarter: 'Web Mimarisi',
          progress: 85,
          description:
            'Her markanın kendi sektörüne özel tasarlanan, yüksek hızlı ve etkileşimli kurumsal web siteleri ile özel e-ticaret deneyimleri.',
          highlights: [
            'Sıfır hazır şablon — tamamen markaya özel tasarım sistemi',
            'İnteraktif ürün inceleme ve dönüşüm odaklı kullanıcı akışları',
            'Maksimum Google Core Web Vitals ve SEO performansı',
          ],
          stack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
        },
        {
          id: 'up-mobile',
          code: 'HAT // 02',
          domain: 'mobile',
          title: 'iOS & Android Mobil Uygulama Ekosistemleri',
          status: 'GELİŞTİRME HATTI',
          quarter: 'Mobil Uygulama',
          progress: 68,
          description:
            'Girişimler ve markalar için hem iPhone hem Android mağazalarında yer alacak, yerel (native) akıcılıkta mobil uygulamalar.',
          highlights: [
            'App Store ve Google Play için tek merkezden yüksek performans',
            'Anlık bildirim, kullanıcı hesabı, harita ve güvenli ödeme altyapısı',
            'Uzun süreli kullanım alışkanlığı yaratan modern mobil UX',
          ],
          stack: ['React Native', 'Flutter', 'iOS', 'Android'],
        },
        {
          id: 'up-saas',
          code: 'HAT // 03',
          domain: 'saas',
          title: 'Bulut Tabanlı Ölçeklenebilir SaaS Sistemleri',
          status: 'MİMARİ & AR-GE',
          quarter: 'SaaS Sistemleri',
          progress: 54,
          description:
            'İşletmelerin operasyonlarını, ekiplerini ve aboneliklerini bulut üzerinden yönettiği gelir üreten SaaS yazılım platformları.',
          highlights: [
            'Aylık ve yıllık abonelik paketleri ile otomatik faturalandırma',
            'Çoklu organizasyon, rol bazlı yetkilendirme ve canlı analitik',
            'Yüksek güvenlikli ve kesintisiz çalışan bulut veritabanı',
          ],
          stack: ['Next.js', 'Node.js', 'PostgreSQL', 'Cloud'],
        },
      ],
    },
    faqSection: {
      eyebrow: '05 // SIKÇA SORULAN SORULAR',
      title: 'Süreç, Mülkiyet ve Mühendislik Standartlarımız',
      subtitle:
        'Bir projeye başlamadan önce markaların ve girişimcilerin en sık sorduğu teknik ve operasyonel soruların net yanıtları.',
      items: [
        {
          code: 'Q_01',
          question: 'Hazır tema veya birbirine benzeyen şablonlar kullanıyor musunuz?',
          answer:
            'Hayır. Esmora’da her proje sıfırdan başlar. TwinsLED’in canlı neon vitrini, Chetrefyl’in sıcak kavurma atmosferi ve Business System’in kurumsal SaaS paneli tamamen markalarının kendi DNA’sına özel tasarlanmış ve kodlanmıştır.',
        },
        {
          code: 'Q_02',
          question: 'Web, Mobil Uygulama veya SaaS projeleri ne kadar sürede teslim edilir?',
          answer:
            'Kapsama bağlı olarak özel marka web siteleri ortalama 2–4 hafta, e-ticaret & özel konfigüratörler 4–6 hafta, iOS & Android mobil uygulamalar ve çok kiracılı SaaS sistemleri ise 6–12 hafta içinde fazlı canlı testlerle teslim edilir.',
        },
        {
          code: 'Q_03',
          question: 'Kaynak kodları, domain ve sunucu mülkiyeti kime ait oluyor?',
          answer:
            '%100 size ait olur. Proje tamamlandığında tüm temiz Git kaynak kodları, tasarım varlıkları, veritabanı ve bulut/domain erişimleri eksiksiz olarak markanızın kendi hesaplarına devredilir.',
        },
        {
          code: 'Q_04',
          question: 'App Store (iOS) ve Google Play (Android) yayın süreçlerini siz mi yönetiyorsunuz?',
          answer:
            'Evet. Mobil uygulamaların geliştirilmesinden mağaza görsellerinin hazırlanmasına, Apple & Google inceleme süreçlerinden canlı yayına alınmasına kadar tüm teknik adımları uçtan uca yönetiyoruz.',
        },
        {
          code: 'Q_05',
          question: 'Proje canlıya alındıktan sonra teknik destek ve geliştirme devam ediyor mu?',
          answer:
            'Kesinlikle. Yayın sonrası performans izleme, güvenlik güncellemeleri, yeni modül/özellik ekleme ve ölçekleme süreçlerinde uzun vadeli teknoloji partneriniz olarak yanınızdayız.',
        },
        {
          code: 'Q_06',
          question: 'Kayseri’de web sitesi yaptırmak istiyorum; yüz yüze görüşme ve Türkiye geneli hizmet veriyor musunuz?',
          answer:
            'Evet. Kayseri merkezli yazılım stüdyomuzda Kayseri web sitesi, kurumsal web tasarım, e-ticaret, mobil uygulama ve SaaS projeleri için yüz yüze görüşme yapabiliyor; aynı zamanda tüm Türkiye ve yurt dışına uzaktan uçtan uca hizmet veriyoruz.',
        },
      ],
    },
    contactSection: {
      eyebrow: '06 // İLETİŞİM & PROJE BAŞLATMA',
      title: 'Markanıza Özel Dijital Mimarinizi Konuşalım',
      subtitle:
        'Kayseri ve Türkiye genelinde özel web sitesi, e-ticaret, iOS & Android mobil uygulama veya SaaS sistemi projeniz için bize yazın; markanıza en uygun özgün çözümü birlikte planlayalım.',
      availability: 'Yeni Projeler İçin Takvimimiz Açık',
      directEmailLabel: 'E-Posta Adresimiz',
      responseSlaLabel: 'Geri Dönüş Süresi',
      responseSlaValue: '24 Saat İçinde Değerlendirme',
      locationLabel: 'Hizmet Bölgesi & Odak',
      locationValue: 'Kayseri & Tüm Türkiye • Web • Mobil • SaaS',
      form: {
        nameLabel: 'Adınız & Marka / Şirket Adı',
        namePlaceholder: 'Örn: Ahmet Yılmaz — Marka Adı',
        emailLabel: 'E-Posta Adresiniz',
        emailPlaceholder: 'ornek@markaniz.com',
        typeLabel: 'Planladığınız Proje Alanı',
        types: [
          'Özel Web Sitesi & E-Ticaret',
          'iOS & Android Mobil Uygulama',
          'SaaS Sistemi Geliştirme',
        ],
        timelineLabel: 'Hedef Zaman Çizelgesi',
        timelines: ['Hızlı Başlangıç (2–4 Hafta)', 'Standart (1–2 Ay)', 'Kapsamlı Ürün (3+ Ay)'],
        detailsLabel: 'Proje Hedefleriniz',
        detailsPlaceholder:
          'Markanızdan, nasıl bir hissiyat aradığınızdan ve proje hedeflerinizden kısaca bahsedin...',
        submitBtn: 'Proje Talebini İlet',
        successTitle: 'Talebiniz Esmora Ekibine Ulaştı',
        successMessage:
          'Proje notlarınızı inceleyip 24 saat içinde size özel yol haritasıyla dönüş yapacağız.',
        sendAnother: 'Yeni Talep Oluştur',
      },
    },
    footer: {
      tagline:
        'Kayseri merkezli ve tüm Türkiye’ye hizmet veren; markaya özel Web Siteleri, E-Ticaret, iOS & Android Mobil Uygulamalar ve Ölçeklenebilir SaaS Sistemleri geliştiren bağımsız yazılım stüdyosu.',
      rights: '© 2026 ESMORA. Tüm hakları saklıdır.',
      quickLinks: 'Dizin',
      status: 'Tüm Sistemler Aktif',
      replayIntro: 'Açılış Sahnesini İzle',
    },
  },

  en: {
    splashSkip: 'Skip',
    nav: {
      about: 'Approach',
      capabilities: 'Expertise',
      completed: 'Selected Work',
      upcoming: 'Pipeline',
      contact: 'Contact',
      cta: 'Start a Project',
    },
    hero: {
      badge: 'ESMORA // SOFTWARE ARCHITECTURE & PRODUCT STUDIO',
      titleLine1: 'Tailored Identity,',
      titleHighlight: 'Precision Software',
      titleLine3: 'Engineered to Last.',
      description:
        'We reject cookie-cutter templates and repetitive layouts. Esmora architects bespoke web platforms, iOS & Android mobile applications, and scalable SaaS systems crafted uniquely around each brand’s DNA.',
      primaryCta: 'Explore Selected Work',
      secondaryCta: 'View Future Pipeline',
      hudTitle: 'ESMORA.ARCH // SYSTEM BLUEPRINT',
      hudStatus: 'OPERATIONAL',
    },
    stats: [
      {
        value: '0 Templates',
        label: 'Bespoke Visual DNA',
        detail: 'Every brand gets its own unmistakable visual world',
      },
      {
        value: '<0.5s',
        label: 'Sub-Second Engineering',
        detail: 'Instant edge delivery & clean frontend architecture',
      },
      {
        value: 'iOS & Android',
        label: 'Dual Mobile Native Feel',
        detail: 'Engineered for App Store & Google Play standards',
      },
      {
        value: 'SaaS Core',
        label: 'Scalable Cloud Systems',
        detail: 'Multi-tenant subscription & analytics foundations',
      },
    ],
    about: {
      eyebrow: '01 // ARCHITECTURAL PHILOSOPHY',
      title: 'Never One-Size-Fits-All — Software Shaped Around Your Brand',
      subtitle:
        'A custom lighting brand and an artisan coffee roastery should never look alike. We begin every engagement from a blank canvas backed by strict engineering discipline.',
      storyP1:
        'What sets Esmora apart is our refusal to recycle visual templates. For every client, we design a dedicated typographic, color, and interaction language tailored specifically to their industry and audience.',
      storyP2:
        'Across custom websites, iOS/Android mobile applications, and multi-tenant SaaS systems, speed, maintainability, and timeless design come standard.',
      pillars: [
        {
          code: '01 / IDENTITY',
          title: 'Tailor-Made Brand Worlds',
          description:
            'No two Esmora projects share a template—each product is art-directed around the client’s unique market positioning.',
        },
        {
          code: '02 / VELOCITY',
          title: 'Pure Engineering Speed',
          description:
            'Stripped of bloat and tuned for top-tier Core Web Vitals, technical SEO, and instant responsiveness.',
        },
        {
          code: '03 / MOBILE',
          title: 'iOS & Android Precision',
          description:
            'Silky 60fps mobile experiences engineered for daily retention across App Store and Google Play.',
        },
        {
          code: '04 / SCALE',
          title: 'Production-Grade SaaS Core',
          description:
            'Modular multi-tenant cloud foundations ready to scale smoothly across thousands of active users.',
        },
      ],
      processTitle: 'Our Engineering Protocol',
      processSteps: [
        {
          step: '01',
          title: 'Brand Audit & Architecture',
          desc: 'We study your market positioning and define a distinct visual and technical blueprint.',
        },
        {
          step: '02',
          title: 'Bespoke Design System',
          desc: 'We craft typography, color tokens, and interactions exclusive to your brand.',
        },
        {
          step: '03',
          title: 'Clean Full-Stack Build',
          desc: 'We engineer fast, secure, maintainable code with transparent milestone reviews.',
        },
        {
          step: '04',
          title: 'Launch & Long-Term Scale',
          desc: 'We verify performance benchmarks, deploy globally, and support your growth.',
        },
      ],
    },
    capabilitiesSection: {
      eyebrow: '02 // CORE EXPERTISE',
      title: 'Three Focused Disciplines, Uncompromising Craft',
      subtitle:
        'We dedicate 100% of our engineering focus to three core pillars where we deliver category-leading quality.',
      deliverablesLabel: 'Scope & Deliverables',
      items: [
        {
          id: 'cap-web',
          icon: 'globe',
          code: ' PILLAR // 01 ',
          title: 'Modern Websites & E-Commerce',
          description:
            'From editorial brand flagships to customizable e-commerce and hospitality platforms built uniquely per brand.',
          deliverables: [
            'Bespoke Editorial & Corporate Brand Websites',
            'Interactive Product Customizer & E-Commerce Flows',
            'Sub-Second Mobile-First & SEO-Engineered Builds',
          ],
          stack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Motion'],
        },
        {
          id: 'cap-mobile',
          icon: 'smartphone',
          code: ' PILLAR // 02 ',
          title: 'iOS & Android Mobile Applications',
          description:
            'High-velocity mobile applications built to feel effortless on both iPhone and Android devices.',
          deliverables: [
            'Cross-Platform iOS & Android Consumer/B2B Apps',
            'Push Notifications, Auth, Maps & In-App Payments',
            'Refined 60fps Gesture & Micro-Interaction UX',
          ],
          stack: ['React Native', 'Flutter', 'iOS', 'Android', 'TypeScript'],
        },
        {
          id: 'cap-saas',
          icon: 'layers',
          code: ' PILLAR // 03 ',
          title: 'Scalable SaaS Systems',
          description:
            'Subscription-ready cloud platforms empowering businesses and teams from a unified dashboard.',
          deliverables: [
            'Multi-Tenant Workspaces & Admin Portals',
            'Recurring Billing & Global Payment Gateways',
            'Real-Time Analytics & Resilient Cloud Databases',
          ],
          stack: ['Next.js', 'Node.js', 'PostgreSQL', 'Stripe', 'Cloud'],
        },
      ],
    },
    completedSection: {
      eyebrow: '03 // LIVE PRODUCTION PROJECTS',
      title: 'Active Commercial Platforms Running in Production',
      subtitle:
        'Every product we ship speaks its own brand language. Explore our active client websites operating live on their own domains.',
      versatilityBanner:
        'Live Client Productions: TwinsLED (twinsled.com.tr) • TUGON-X GAMING (tugonxgaming.com) — Plus our interactive Live Demos & SaaS showcase below.',
      liveGroupLabel: 'LIVE PRODUCTION // ACTIVE CLIENT BUILDS',
      demoEyebrow: 'LIVE DEMOS & R&D SHOWCASE',
      demoTitle: 'Interactive Concept Demos & Cloud SaaS Prototypes',
      demoSubtitle:
        'Hands-on live demos across hospitality and cloud SaaS that you can click, explore, and test directly in your browser.',
      inspectBtn: 'Read Case Study',
      identityTagTitle: 'Art Direction:',
      modalLabels: {
        challenge: 'Objective & Challenge',
        solution: 'Esmora Architecture & Craft',
        impact: 'Key Outcomes',
        techStack: 'Technology Stack',
        startSimilar: 'Start a Bespoke Project',
        visitLive: 'Visit Live Website',
        close: 'Close',
      },
      projects: [
        {
          id: 'proj-twinsled',
          index: '01',
          categoryLabel: 'E-Commerce & Customizer Platform',
          designIdentityLabel: 'High-Contrast Luminous Product Customizer',
          title: 'TwinsLED — Custom Neon & LED Lighting Platform',
          clientSector: 'twinsled.com.tr // Lighting & Custom Decor',
          year: 'LIVE PRODUCTION',
          metricBadge: 'twinsled.com.tr',
          liveUrl: 'https://www.twinsled.com.tr',
          liveLabel: 'twinsled.com.tr',
          visitBtnLabel: 'Visit twinsled.com.tr',
          summary:
            'Official e-commerce platform enabling customers to personalize custom neon signs by text, font, color, and dimensions while browsing curated LED collections.',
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
          categoryLabel: 'Gaming Hardware E-Commerce & Repair Lab',
          designIdentityLabel: 'Obsidian Carbon, Blaze Orange & Hardware Lab UI',
          title: 'TUGON-X — Custom Gaming PC, Trade-In & Repair Lab',
          clientSector: 'tugonxgaming.com // Custom PC & Hardware',
          year: 'LIVE PRODUCTION',
          metricBadge: 'tugonxgaming.com',
          liveUrl: 'https://www.tugonxgaming.com/',
          liveLabel: 'tugonxgaming.com',
          visitBtnLabel: 'Visit tugonxgaming.com',
          summary:
            'Live commercial platform for new and 12-point stress-tested custom gaming PCs, GPU/hardware trade-in, instant cart-to-WhatsApp checkout, PTM7950 thermal service, and board-level repair.',
          challenge:
            'Building immediate buyer trust for high-ticket custom PCs and pre-owned hardware while unifying diagnostics, thermal maintenance, and rapid WhatsApp ordering.',
          solution:
            'Engineered a high-contrast obsidian & blaze-orange hardware storefront featuring 12-point test transparency, one-tap WhatsApp cart ordering, and ComputerStore structured SEO.',
          impact: [
            'High-conversion showcase for new and 12-point tested custom PC rigs',
            'Frictionless cart-to-WhatsApp ordering and cash trade-in workflow',
            'Dedicated presentation for PTM7950 thermal care & board-level repair lab',
          ],
          stack: ['React', 'Motion', 'Tailwind CSS', 'WhatsApp Commerce', 'Technical SEO'],
          mockupType: 'tugonx',
        },
      ],
      demos: [
        {
          id: 'proj-chetrefyl-coffee',
          index: 'D-01',
          categoryLabel: 'Roastery & Artisan Gastronomy Demo',
          designIdentityLabel: 'Warm Espresso, Cream & 3D Editorial Gastronomy',
          title: 'Chetrefyl Coffee — Roastery, Barista Academy & Patisserie',
          clientSector: 'LIVE DEMO // Specialty Coffee & Artisan Pastry',
          year: 'LIVE DEMO',
          metricBadge: 'Live Demo',
          liveUrl: 'https://chetrefyl-coffee2-we1u.vercel.app/',
          liveLabel: 'chetrefyl-coffee2',
          visitBtnLabel: 'Explore Live Demo',
          summary:
            'Interactive gastronomy showcase featuring 3D coffee & bean motion storytelling, GOLDEN drum-roasted Larante blends, 12-country single origins, Barista Academy, and 38 Gastro Cake varieties.',
          challenge:
            'Translating tactile coffee roasting craftsmanship, academy training, and artisan pastry artistry into an appetizing digital flagship without generic tech templates.',
          solution:
            'Crafted a warm espresso-and-cream palette, editorial typography, interactive Three.js & Motion storytelling, and instant Vercel Edge delivery across mobile and desktop.',
          impact: [
            'Distinctive 3D brand world for GOLDEN drum roasting & 12-country single origin beans',
            'Interactive storytelling for Barista Academy & 38 Gastro Cake artisan varieties',
            'Sub-second mobile and desktop performance hosted on Vercel Edge',
          ],
          stack: ['React', 'Three.js & Motion', 'Editorial UI/UX', 'Tailwind CSS', 'Vercel'],
          mockupType: 'chetrefyl-coffee',
        },
        {
          id: 'proj-business-system',
          index: 'D-02',
          categoryLabel: 'Cloud SaaS Operations Demo',
          designIdentityLabel: 'Enterprise Slate-Blue & Live Operations SaaS UI',
          title: 'Business System — Smart Business & Booking SaaS',
          clientSector: 'LIVE DEMO // B2B Cloud SaaS',
          year: 'LIVE DEMO',
          metricBadge: 'SaaS Demo',
          liveUrl: 'https://business-system-9n30.onrender.com/',
          liveLabel: 'business-system',
          visitBtnLabel: 'Open SaaS Demo',
          summary:
            'An all-in-one cloud SaaS demo enabling businesses to manage online appointments, customers, staff schedules, services, and real-time notifications from a single dashboard.',
          challenge:
            'Eliminating fragmented appointment notebooks and manual coordination by unifying customer self-booking, live tracking, and staff operations in the cloud.',
          solution:
            'Engineered dedicated online booking (`/book`) and appointment tracking (`/track`) flows paired with an auto-updating notification center and modular admin suite.',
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
    upcomingSection: {
      eyebrow: '04 // UPCOMING PIPELINE',
      title: 'Next-Generation Systems in Production',
      subtitle:
        'Our upcoming engineering roadmap remains dedicated exclusively to Websites, iOS & Android Mobile Apps, and Scalable SaaS Systems.',
      progressLabel: 'Architecture Readiness',
      labBannerTitle: 'Let’s Craft an Unmistakable Digital World for Your Brand',
      labBannerDesc:
        'Skip recycled agency templates—partner with Esmora for a bespoke Website, Mobile App, or SaaS product.',
      labBannerCta: 'Schedule a Discovery Call',
      items: [
        {
          id: 'up-web',
          code: 'TRACK // 01',
          domain: 'web',
          title: 'Bespoke Brand Flagships & Interactive E-Commerce',
          status: 'ACTIVE PRODUCTION',
          quarter: 'Web Architecture',
          progress: 85,
          description:
            'Custom-art-directed brand websites and high-converting digital storefronts engineered from scratch.',
          highlights: [
            'Zero recycled templates — bespoke design systems per client',
            'Interactive product visualizers & high-conversion UX',
            'Top-percentile Core Web Vitals & technical SEO',
          ],
          stack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
        },
        {
          id: 'up-mobile',
          code: 'TRACK // 02',
          domain: 'mobile',
          title: 'iOS & Android Mobile Application Suites',
          status: 'IN PIPELINE',
          quarter: 'Mobile Engineering',
          progress: 68,
          description:
            'Native-smooth mobile applications engineered for simultaneous App Store and Google Play launches.',
          highlights: [
            'Unified high-frame-rate performance on iPhone & Android',
            'Push notifications, accounts, live maps & secure payments',
            'Retention-driven modern gesture & mobile UX',
          ],
          stack: ['React Native', 'Flutter', 'iOS', 'Android'],
        },
        {
          id: 'up-saas',
          code: 'TRACK // 03',
          domain: 'saas',
          title: 'Multi-Tenant Cloud SaaS Platforms',
          status: 'R&D & ARCHITECTURE',
          quarter: 'SaaS Systems',
          progress: 54,
          description:
            'Subscription software platforms enabling organizations to run workflows, teams, and analytics in the cloud.',
          highlights: [
            'Automated monthly/annual subscription & billing pipelines',
            'Role-based team workspaces & live telemetry dashboards',
            'Secure, resilient cloud database & API architecture',
          ],
          stack: ['Next.js', 'Node.js', 'PostgreSQL', 'Cloud'],
        },
      ],
    },
    faqSection: {
      eyebrow: '05 // FREQUENTLY ASKED QUESTIONS',
      title: 'Process, Ownership & Engineering Standards',
      subtitle:
        'Clear, direct answers to the technical and operational questions founders and brands ask before kicking off a build.',
      items: [
        {
          code: 'Q_01',
          question: 'Do you use pre-made themes or recycled agency templates?',
          answer:
            'Never. Every Esmora engagement starts from a blank canvas—just as TwinsLED’s luminous storefront, Chetrefyl’s warm roastery flagship, and Business System’s enterprise SaaS dashboard each have their own distinct architecture.',
        },
        {
          code: 'Q_02',
          question: 'What is the typical delivery timeline for Web, Mobile, or SaaS builds?',
          answer:
            'Bespoke brand websites typically ship in 2–4 weeks, custom e-commerce & configurators in 4–6 weeks, and iOS & Android mobile apps or multi-tenant SaaS platforms in 6–12 weeks with live milestone previews.',
        },
        {
          code: 'Q_03',
          question: 'Who owns the source code, domain, and cloud infrastructure?',
          answer:
            'You retain 100% ownership. Upon completion, all clean Git repositories, design assets, databases, and cloud/domain accounts are handed over directly to your organization.',
        },
        {
          code: 'Q_04',
          question: 'Do you handle App Store (iOS) and Google Play (Android) publishing?',
          answer:
            'Yes. We manage the entire mobile release pipeline—from engineering and store review compliance to production rollout on both Apple App Store and Google Play.',
        },
        {
          code: 'Q_05',
          question: 'Do you provide post-launch support and feature scaling?',
          answer:
            'Absolutely. We stay on as your long-term engineering partner for performance monitoring, security updates, new modules, and infrastructure scaling as your product grows.',
        },
        {
          code: 'Q_06',
          question: 'Where is ESMORA based and do you work with clients across Turkey & globally?',
          answer:
            'ESMORA is based in Kayseri, Turkey. We meet local clients in person for Kayseri web design & software builds and deliver end-to-end remote web, mobile, and SaaS engineering nationwide and internationally.',
        },
      ],
    },
    contactSection: {
      eyebrow: '06 // INITIATE A PROJECT',
      title: 'Let’s Architect Your Brand’s Next Flagship Product',
      subtitle:
        'Reach out for a bespoke website, iOS & Android mobile app, or SaaS platform—crafted exclusively around your brand.',
      availability: 'Currently Booking New Projects',
      directEmailLabel: 'Studio Email',
      responseSlaLabel: 'Response Window',
      responseSlaValue: 'Architectural Review Within 24h',
      locationLabel: 'Core Disciplines',
      locationValue: 'Websites • iOS & Android • SaaS',
      form: {
        nameLabel: 'Your Name & Brand / Company',
        namePlaceholder: 'e.g. Alex Mercer — Brand Name',
        emailLabel: 'Email Address',
        emailPlaceholder: 'you@company.com',
        typeLabel: 'Project Discipline',
        types: [
          'Bespoke Website & E-Commerce',
          'iOS & Android Mobile App',
          'SaaS System Engineering',
        ],
        timelineLabel: 'Target Timeline',
        timelines: ['Fast Track (2–4 Weeks)', 'Standard (1–2 Months)', 'Full Product (3+ Months)'],
        detailsLabel: 'Project Goals & Brand Vibe',
        detailsPlaceholder:
          'Tell us about your brand, the atmosphere you envision, and your target goals...',
        submitBtn: 'Submit Project Inquiry',
        successTitle: 'Inquiry Received by Esmora',
        successMessage:
          'We will review your brief and respond within 24 hours with a tailored roadmap.',
        sendAnother: 'Send Another Inquiry',
      },
    },
    footer: {
      tagline:
        'Independent software architecture studio building bespoke Web Platforms, iOS & Android Apps, and Scalable SaaS Systems.',
      rights: '© 2026 ESMORA. All rights reserved.',
      quickLinks: 'Index',
      status: 'All Systems Operational',
      replayIntro: 'Replay Intro Sequence',
    },
  },
};
