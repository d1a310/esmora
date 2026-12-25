const ALLOWED_ORIGINS = new Set([
  'https://www.esmora.com.tr',
  'https://esmora.com.tr',
  'http://localhost:5173',
  'http://localhost:4173',
  'http://127.0.0.1:5173',
]);

const RATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_MAX_REQ = 5;
const rateStore = new Map();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function isAllowedOrigin(origin) {
  if (!origin) return true;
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
    const retryAfterSec = Math.max(1, Math.ceil((RATE_WINDOW_MS - (now - timestamps[0])) / 1000));
    rateStore.set(ip, timestamps);
    return { allowed: false, retryAfterSec };
  }
  timestamps.push(now);
  rateStore.set(ip, timestamps);
  return { allowed: true, retryAfterSec: 0 };
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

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

  const rl = checkRateLimit(getClientIp(req));
  if (!rl.allowed) {
    res.setHeader('Retry-After', String(rl.retryAfterSec));
    return res.status(429).json({ error: 'Too many submissions. Please try again shortly.' });
  }

  let body;
  try {
    if (typeof req.body === 'string') {
      if (req.body.length > 16000) {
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

  // Silent honeypot check for spam bots
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return res.status(200).json({ ok: true, delivered: true });
  }

  const name = typeof body.name === 'string' ? body.name.trim().slice(0, 120) : '';
  const email = typeof body.email === 'string' ? body.email.trim().slice(0, 160) : '';
  const projectType = typeof body.projectType === 'string' ? body.projectType.trim().slice(0, 120) : 'Belirtilmedi';
  const timeline = typeof body.timeline === 'string' ? body.timeline.trim().slice(0, 120) : 'Belirtilmedi';
  const details = typeof body.details === 'string' ? body.details.trim().slice(0, 3000) : '';

  if (name.length < 2) {
    return res.status(400).json({ error: 'Name is required' });
  }
  if (!EMAIL_RE.test(email)) {
    return res.status(400).json({ error: 'Valid email is required' });
  }
  if (details.length < 5) {
    return res.status(400).json({ error: 'Project details are required' });
  }

  const timestamp = new Date().toISOString();
  console.info('[ESMORA_LEAD]', JSON.stringify({ timestamp, name, email, projectType, timeline, details }));

  const deliveredChannels = [];

  // Channel 1: Resend Transactional Email
  if (process.env.RESEND_API_KEY) {
    try {
      const toEmail = process.env.CONTACT_TO_EMAIL || 'esmorayazilim@gmail.com';
      const fromEmail = process.env.CONTACT_FROM_EMAIL || 'ESMORA Web <onboarding@resend.dev>';
      const emailRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[ESMORA Yeni Talep] ${projectType} — ${name}`,
          html: `
            <div style="font-family:sans-serif;max-width:600px;margin:0 auto;color:#111">
              <h2 style="color:#ff2a7a;margin-bottom:8px">Yeni ESMORA Proje Talebi</h2>
              <p><strong>Ad / Marka:</strong> ${escapeHtml(name)}</p>
              <p><strong>E-Posta:</strong> ${escapeHtml(email)}</p>
              <p><strong>Proje Alanı:</strong> ${escapeHtml(projectType)}</p>
              <p><strong>Hedef Süre:</strong> ${escapeHtml(timeline)}</p>
              <hr style="border:none;border-top:1px solid #e5e7eb;margin:16px 0"/>
              <p style="white-space:pre-wrap">${escapeHtml(details)}</p>
            </div>
          `,
        }),
      });
      if (emailRes.ok) {
        deliveredChannels.push('email');
      } else {
        console.error('[api/contact] Resend failed:', emailRes.status);
      }
    } catch (err) {
      console.error('[api/contact] Resend error:', err);
    }
  }

  // Channel 2: Telegram Bot Instant Mobile Alert
  if (process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID) {
    try {
      const text = [
        '🚀 Yeni ESMORA Proje Talebi',
        `👤 Ad/Marka: ${name}`,
        `✉️ E-posta: ${email}`,
        `🧩 Alan: ${projectType}`,
        `⏱ Süre: ${timeline}`,
        '',
        details,
      ].join('\n');
      const tgRes = await fetch(
        `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: process.env.TELEGRAM_CHAT_ID,
            text: text.slice(0, 4000),
          }),
        }
      );
      if (tgRes.ok) {
        deliveredChannels.push('telegram');
      } else {
        console.error('[api/contact] Telegram failed:', tgRes.status);
      }
    } catch (err) {
      console.error('[api/contact] Telegram error:', err);
    }
  }

  // Channel 3: Optional Webhook (Discord / Slack / Make / Zapier)
  if (process.env.CONTACT_WEBHOOK_URL) {
    try {
      const whRes = await fetch(process.env.CONTACT_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: `🚀 **Yeni ESMORA Talebi**\n**Ad:** ${name}\n**E-posta:** ${email}\n**Alan:** ${projectType}\n**Süre:** ${timeline}\n\n${details}`,
          name,
          email,
          projectType,
          timeline,
          details,
          timestamp,
        }),
      });
      if (whRes.ok) {
        deliveredChannels.push('webhook');
      } else {
        console.error('[api/contact] Webhook failed:', whRes.status);
      }
    } catch (err) {
      console.error('[api/contact] Webhook error:', err);
    }
  }

  return res.status(200).json({
    ok: true,
    delivered: deliveredChannels.length > 0,
    channels: deliveredChannels,
  });
}
