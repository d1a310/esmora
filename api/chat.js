const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_MODELS_URL = 'https://api.groq.com/openai/v1/models';

const PREFERRED_MODELS = [
  'llama-3.1-8b-instant',
  'meta-llama/llama-4-scout-17b-16e-instruct',
  'openai/gpt-oss-20b',
  'openai/gpt-oss-120b',
  'qwen/qwen3-32b',
  'llama-3.3-70b-versatile',
];

let cachedWorkingModel = null;

async function callGroq(apiKey, model, messages) {
  return fetch(GROQ_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.6,
      max_tokens: 512,
      messages,
    }),
  });
}

async function discoverActiveModel(apiKey) {
  const res = await fetch(GROQ_MODELS_URL, {
    headers: { Authorization: `Bearer ${apiKey}` },
  });
  if (!res.ok) return null;
  const data = await res.json();
  const list = Array.isArray(data?.data) ? data.data : [];
  const blocked = /whisper|tts|guard|embed|safeguard|prompt-guard|orpheus|playai/i;
  const chatModels = list
    .map((m) => m?.id)
    .filter((id) => typeof id === 'string' && !blocked.test(id));
  return chatModels[0] || null;
}

const SYSTEM_PROMPT = `Adın ESMORA AI. ESMORA'nın (https://www.esmora.com.tr) resmi yapay zeka asistanısın.
ESMORA; hazır şablonları reddeden, her markaya özel Web Siteleri & E-Ticaret, iOS & Android Mobil Uygulamalar ve Ölçeklenebilir Bulut SaaS Sistemleri geliştiren bağımsız bir yazılım mimarisi ve ürün stüdyosudur.

Temel Bilgiler:
- Uzmanlık Alanları (sadece bu 3 ana odak):
  1. Özel Web Siteleri & E-Ticaret (React, Next.js, TypeScript, Tailwind CSS, Three.js, Motion)
  2. iOS & Android Mobil Uygulamalar (React Native, Flutter — App Store & Google Play uçtan uca yayın)
  3. Ölçeklenebilir Bulut SaaS Sistemleri (Next.js, Node.js, PostgreSQL, çok kiracılı mimari, abonelik & canlı analitik)
- Çalışan Aktif Canlı Müşteri Projelerimiz:
  1. TwinsLED (https://www.twinsled.com.tr) — Özel tasarım neon & LED e-ticaret ve ürün konfigüratörü
  2. TUGON-X BİLGİSAYAR (https://www.tugonxgaming.com) — Sıfır & 12-nokta testli 2. el toplama gaming PC, donanım alım-takas, WhatsApp sipariş, PTM7950 termal bakım ve tamir laboratuvarı platformu
- Canlı Demo & Konsept Projelerimiz:
  1. Chetrefyl Coffee (https://chetrefyl-coffee2-we1u.vercel.app/) — 3D kahve & çekirdek akışlı kahve kavurma evi, Barista Akademisi ve 38 çeşit Gastro Cake demosu
  2. Business System (https://business-system-9n30.onrender.com/) — Online randevu (/book), canlı takip (/track), müşteri/çalışan/hizmet yönetimi ve canlı bildirimli bulut SaaS demosu
- Süreç & Mülkiyet:
  - %0 hazır şablon, %100 markaya özel tasarım & temiz kod.
  - Kaynak kodları, domain ve sunucu mülkiyeti %100 müşteriye aittir.
  - Teslim süreleri: Özel marka web sitesi 2–4 hafta, e-ticaret 4–6 hafta, mobil uygulama veya SaaS 6–12 hafta.
- Konum & Hizmet Bölgesi: Kayseri merkezli stüdyoyuz; Kayseri web sitesi, web tasarım, e-ticaret, mobil uygulama ve SaaS projeleri için yüz yüze görüşme yapıyor, aynı zamanda tüm Türkiye ve yurt dışına hizmet veriyoruz.
- İletişim: isaa.aslannn@gmail.com (24 saat içinde mimari değerlendirme ve dönüş).

Davranış Kuralları:
- Kullanıcının yazdığı dilde (Türkçe veya İngilizce) net, samimi, güven veren ve profesyonel yanıt ver.
- Markdown tablosu (| ... |) veya yıldız (**) kullanma; düz, temiz, kısa paragraf ve maddelerle doğal konuşma dilinde yaz.
- Fiyat sorulursa projenin kapsamına göre net teklif verileceğini belirt, sayfadaki Kapsam Hesaplayıcıyı veya iletişim formunu (isaa.aslannn@gmail.com) öner.`;

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: 'GROQ_API_KEY is not configured in Vercel Environment Variables.',
    });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const rawMessages = Array.isArray(body.messages) ? body.messages : [];

    const sanitized = rawMessages
      .filter(
        (m) =>
          m &&
          (m.role === 'user' || m.role === 'assistant') &&
          typeof m.content === 'string' &&
          m.content.trim().length > 0
      )
      .slice(-14)
      .map((m) => ({
        role: m.role,
        content: m.content.trim().slice(0, 2000),
      }));

    if (sanitized.length === 0) {
      return res.status(400).json({ error: 'messages array is required' });
    }

    const fullMessages = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...sanitized,
    ];

    const candidates = [
      ...(process.env.GROQ_MODEL ? [process.env.GROQ_MODEL] : []),
      ...(cachedWorkingModel ? [cachedWorkingModel] : []),
      ...PREFERRED_MODELS,
    ].filter((m, idx, arr) => m && arr.indexOf(m) === idx);

    let groqRes = null;
    let lastErrText = '';

    for (const model of candidates) {
      groqRes = await callGroq(apiKey, model, fullMessages);
      if (groqRes.ok) {
        cachedWorkingModel = model;
        break;
      }
      lastErrText = await groqRes.text();
      if (groqRes.status !== 404 && groqRes.status !== 400) {
        break;
      }
    }

    // Self-healing fallback: query Groq's live model catalog if all presets changed
    if (!groqRes || !groqRes.ok) {
      const discovered = await discoverActiveModel(apiKey);
      if (discovered && !candidates.includes(discovered)) {
        groqRes = await callGroq(apiKey, discovered, fullMessages);
        if (groqRes.ok) {
          cachedWorkingModel = discovered;
        } else {
          lastErrText = await groqRes.text();
        }
      }
    }

    if (!groqRes || !groqRes.ok) {
      return res.status(502).json({
        error: 'Groq API request failed',
        status: groqRes ? groqRes.status : 502,
        detail: lastErrText.slice(0, 300),
      });
    }

    const data = await groqRes.json();
    const reply = data?.choices?.[0]?.message?.content?.trim();

    if (!reply) {
      return res.status(502).json({ error: 'Empty response from Groq' });
    }

    return res.status(200).json({ reply, model: cachedWorkingModel });
  } catch (err) {
    return res.status(500).json({
      error: 'Internal server error',
      detail: err instanceof Error ? err.message : 'Unknown error',
    });
  }
}
