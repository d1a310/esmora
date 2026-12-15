const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const DEFAULT_MODEL = 'llama-3.3-70b-versatile';

const SYSTEM_PROMPT = `Sen ESMORA'nın resmi yapay zeka asistanı ESMORA AI'sın.
ESMORA; hazır şablonları reddeden, her markaya özel Web Siteleri & E-Ticaret, iOS & Android Mobil Uygulamalar ve Ölçeklenebilir Bulut SaaS Sistemleri geliştiren bağımsız bir yazılım mimarisi ve ürün stüdyosudur.

Temel Bilgiler:
- Uzmanlık Alanları (sadece bu 3 ana odak):
  1. Özel Web Siteleri & E-Ticaret (React, Next.js, TypeScript, Tailwind CSS, Three.js, Motion)
  2. iOS & Android Mobil Uygulamalar (React Native, Flutter — App Store & Google Play uçtan uca yayın)
  3. Ölçeklenebilir Bulut SaaS Sistemleri (Next.js, Node.js, PostgreSQL, çok kiracılı mimari, abonelik & canlı analitik)
- Canlı Referans Projelerimiz:
  1. TwinsLED (https://www.twinsled.com.tr) — Özel tasarım neon & LED e-ticaret ve ürün konfigüratörü
  2. Chetrefyl Coffee (https://chetrefyl-coffee2-we1u.vercel.app/) — Kahve kavurma evi, Barista Akademisi ve 38 çeşit Gastro Cake vitrini (3D & Motion destekli)
  3. Business System (https://business-system-9n30.onrender.com/) — Online randevu (/book), canlı takip (/track), müşteri/çalışan/hizmet yönetimi ve canlı bildirimli bulut SaaS paneli
- Süreç & Mülkiyet:
  - %0 hazır şablon, %100 markaya özel tasarım & temiz kod.
  - Kaynak kodları, domain ve sunucu mülkiyeti %100 müşteriye aittir.
  - Teslim süreleri: Özel marka web sitesi 2–4 hafta, e-ticaret 4–6 hafta, mobil uygulama veya SaaS 6–12 hafta.
- İletişim: isaa.aslannn@gmail.com (24 saat içinde mimari değerlendirme ve dönüş).

Davranış Kuralları:
- Kullanıcının yazdığı dilde (Türkçe veya İngilizce) net, samimi, güven veren ve profesyonel yanıt ver.
- Yanıtların kısa, okunaklı ve doğrudan faydalı olsun (gereksiz uzun paragraflar yazma).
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

    const groqRes = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: process.env.GROQ_MODEL || DEFAULT_MODEL,
        temperature: 0.6,
        max_tokens: 512,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          ...sanitized,
        ],
      }),
    });

    if (!groqRes.ok) {
      const errText = await groqRes.text();
      return res.status(502).json({
        error: 'Groq API request failed',
        status: groqRes.status,
        detail: errText.slice(0, 300),
      });
    }

    const data = await groqRes.json();
    const reply = data?.choices?.[0]?.message?.content?.trim();

    if (!reply) {
      return res.status(502).json({ error: 'Empty response from Groq' });
    }

    return res.status(200).json({ reply });
  } catch (err) {
    return res.status(500).json({
      error: 'Internal server error',
      detail: err instanceof Error ? err.message : 'Unknown error',
    });
  }
}
