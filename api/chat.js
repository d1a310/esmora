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

const ALLOWED_ORIGINS = new Set([
  'https://www.esmora.com.tr',
  'https://esmora.com.tr',
  'http://localhost:5173',
  'http://localhost:4173',
  'http://127.0.0.1:5173',
]);

// Sliding-window in-memory IP rate limiter (per warm serverless instance)
const RATE_WINDOW_MS = 60 * 1000;
const RATE_MAX_REQ = 15;
const rateStore = new Map();

let cachedWorkingModel = null;

function isAllowedOrigin(origin) {
  if (!origin) return true; // Same-origin or server-side curl without Origin header
  if (ALLOWED_ORIGINS.has(origin)) return true;
  if (process.env.VERCEL_URL && origin === `https://${process.env.VERCEL_URL}`) {
    return true;
  }
  return /^https:\/\/esmora-[a-z0-9-]+\.vercel\.app$/i.test(origin);
}

function getClientIp(req) {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.length > 0) {
    return fwd.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function checkRateLimit(ip) {
  const now = Date.now();
  const timestamps = (rateStore.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQ) {
    const oldest = timestamps[0];
    const retryAfterSec = Math.max(1, Math.ceil((RATE_WINDOW_MS - (now - oldest)) / 1000));
    rateStore.set(ip, timestamps);
    return { allowed: false, retryAfterSec };
  }
  timestamps.push(now);
  rateStore.set(ip, timestamps);

  // Prevent unbounded memory growth on long-lived warm instances
  if (rateStore.size > 500) {
    for (const [key, list] of rateStore.entries()) {
      if (list.every((ts) => now - ts >= RATE_WINDOW_MS)) {
        rateStore.delete(key);
      }
    }
  }
  return { allowed: true, retryAfterSec: 0 };
}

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

const SYSTEM_PROMPT = `Adın ESMORA AI. ESMORA Yazılım'ın (https://www.esmora.com.tr) resmi yapay zeka asistanısın.
ESMORA; hazır şablonları reddeden, her markaya özel Web Siteleri & E-Ticaret, iOS & Android Mobil Uygulamalar ve Ölçeklenebilir Bulut SaaS Sistemleri geliştiren bağımsız bir yazılım mimarisi ve ürün stüdyosudur.

Temel Bilgiler:
- Uzmanlık Alanları & Hizmet Sayfaları:
  1. Özel Web Siteleri & Kurumsal Web Tasarım (https://www.esmora.com.tr/kayseri-web-tasarim)
  2. E-Ticaret Sitesi & Özel Mağaza Yazılımı (https://www.esmora.com.tr/e-ticaret-yazilimi)
  3. iOS & Android Mobil Uygulamalar (https://www.esmora.com.tr/mobil-uygulama)
  4. Ölçeklenebilir Bulut SaaS & Yönetim Panelleri (https://www.esmora.com.tr/saas-yazilim)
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
- Konum & Hizmet Bölgesi: Kayseri merkezli stüdyoyuz; Kayseri'de yüz yüze görüşme yapıyor, aynı zamanda tüm Türkiye ve yurt dışına uzaktan uçtan uca hizmet veriyoruz.
- Direkt İletişim Kanalları:
  - Telefon & WhatsApp: 0553 369 45 17 (https://wa.me/905533694517)
  - Instagram: @esmora.tech (https://www.instagram.com/esmora.tech/)
  - E-posta: esmorayazilim@gmail.com (24 saat içinde mimari değerlendirme ve dönüş).

Davranış Kuralları:
- Kullanıcının yazdığı dilde (Türkçe veya İngilizce) net, samimi, güven veren ve profesyonel yanıt ver.
- Markdown tablosu (| ... |) veya yıldız (**) kullanma; düz, temiz, kısa paragraf ve maddelerle doğal konuşma dilinde yaz.
- Fiyat sorulursa projenin kapsamına göre net teklif verileceğini belirt; sayfadaki Kapsam Hesaplayıcıyı, WhatsApp hattımızı (0553 369 45 17) veya iletişim formunu öner.`;

export default async function handler(req, res) {
  const origin = req.headers.origin;
  res.setHeader('Vary', 'Origin');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  if (!isAllowedOrigin(origin)) {
    return res.status(403).json({ error: 'Forbidden origin' });
  }

  if (origin) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  }

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const clientIp = getClientIp(req);
  const rl = checkRateLimit(clientIp);
  if (!rl.allowed) {
    res.setHeader('Retry-After', String(rl.retryAfterSec));
    return res.status(429).json({
      error: 'Too many requests. Please wait a moment before sending another message.',
    });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    console.error('[api/chat] GROQ_API_KEY is not configured.');
    return res.status(503).json({ error: 'AI service temporarily unavailable.' });
  }

  let body;
  try {
    if (typeof req.body === 'string') {
      if (req.body.length > 32000) {
        return res.status(413).json({ error: 'Payload too large' });
      }
      body = JSON.parse(req.body);
    } else if (req.body && typeof req.body === 'object') {
      body = req.body;
    } else {
      return res.status(400).json({ error: 'Invalid JSON body' });
    }
  } catch {
    return res.status(400).json({ error: 'Malformed JSON body' });
  }

  try {
    const rawMessages = Array.isArray(body.messages) ? body.messages : [];

    const sanitized = rawMessages
      .filter(
        (m) =>
          m &&
          (m.role === 'user' || m.role === 'assistant') &&
          typeof m.content === 'string' &&
          m.content.trim().length > 0
      )
      .slice(-12)
      .map((m) => ({
        role: m.role,
        content: m.content.trim().slice(0, 1500),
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
      console.error('[api/chat] Upstream provider error:', groqRes?.status, lastErrText.slice(0, 300));
      return res.status(502).json({ error: 'AI service temporarily unavailable.' });
    }

    const data = await groqRes.json();
    const reply = data?.choices?.[0]?.message?.content?.trim();

    if (!reply) {
      console.error('[api/chat] Empty response from upstream provider');
      return res.status(502).json({ error: 'AI service returned an empty reply.' });
    }

    return res.status(200).json({ reply });
  } catch (err) {
    console.error('[api/chat] Unhandled error:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
