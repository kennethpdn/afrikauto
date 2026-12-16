import {
  isServerConfigured,
  verifyAdminPassword,
  createSessionToken,
  buildSessionCookie
} from '../_lib/auth.js';

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_ATTEMPTS = 5;
const attemptsByIp = new Map();

function getClientIp(req) {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function checkRateLimit(ip) {
  const now = Date.now();
  const entry = attemptsByIp.get(ip);
  if (!entry || now - entry.windowStart > RATE_LIMIT_WINDOW_MS) {
    return { allowed: true, entry: { count: 0, windowStart: now } };
  }
  if (entry.count >= MAX_ATTEMPTS) {
    return { allowed: false, entry };
  }
  return { allowed: true, entry };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Méthode non autorisée.' });
  }

  if (!isServerConfigured()) {
    return res.status(503).json({
      error: 'Authentification administrateur non configurée sur le serveur.'
    });
  }

  const ip = getClientIp(req);
  const { allowed, entry } = checkRateLimit(ip);
  if (!allowed) {
    return res.status(429).json({
      error: 'Trop de tentatives. Veuillez réessayer dans 15 minutes.'
    });
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
  const password = typeof body.password === 'string' ? body.password.trim() : '';

  if (!password || !verifyAdminPassword(password)) {
    attemptsByIp.set(ip, {
      count: entry.count + 1,
      windowStart: entry.windowStart
    });
    return res.status(401).json({ error: 'Identifiants invalides.' });
  }

  attemptsByIp.delete(ip);
  const token = createSessionToken();
  res.setHeader('Set-Cookie', buildSessionCookie(req, token));
  return res.status(200).json({ authenticated: true });
}
