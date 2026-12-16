import crypto from 'node:crypto';

export const SESSION_COOKIE_NAME = 'afrik_admin_session';
const SESSION_TTL_SECONDS = 60 * 60 * 8; // 8 heures

function getServerConfig() {
  const adminPassword = process.env.ADMIN_PASSWORD;
  const authSecret = process.env.AUTH_SECRET;
  if (!adminPassword || !authSecret) {
    return null;
  }
  return { adminPassword, authSecret };
}

export function isServerConfigured() {
  return Boolean(getServerConfig());
}

export function verifyAdminPassword(candidatePassword) {
  const cfg = getServerConfig();
  if (!cfg || typeof candidatePassword !== 'string' || !candidatePassword) {
    return false;
  }
  const candidateHash = crypto.createHash('sha256').update(candidatePassword).digest();
  const expectedHash = crypto.createHash('sha256').update(cfg.adminPassword).digest();
  return crypto.timingSafeEqual(candidateHash, expectedHash);
}

export function createSessionToken() {
  const cfg = getServerConfig();
  if (!cfg) return null;

  const payload = {
    role: 'admin',
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
    nonce: crypto.randomBytes(16).toString('hex')
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = crypto
    .createHmac('sha256', cfg.authSecret)
    .update(payloadB64)
    .digest('hex');
  return `${payloadB64}.${signature}`;
}

export function verifySessionToken(token) {
  const cfg = getServerConfig();
  if (!cfg || typeof token !== 'string') return false;

  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payloadB64, providedSig] = parts;

  const expectedSig = crypto
    .createHmac('sha256', cfg.authSecret)
    .update(payloadB64)
    .digest('hex');

  const sigA = Buffer.from(providedSig, 'utf8');
  const sigB = Buffer.from(expectedSig, 'utf8');
  if (sigA.length !== sigB.length || !crypto.timingSafeEqual(sigA, sigB)) {
    return false;
  }

  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
    if (parsed.role !== 'admin') return false;
    if (typeof parsed.exp !== 'number' || parsed.exp < Math.floor(Date.now() / 1000)) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export function parseCookies(cookieHeader = '') {
  return String(cookieHeader)
    .split(';')
    .reduce((acc, part) => {
      const idx = part.indexOf('=');
      if (idx === -1) return acc;
      const key = part.slice(0, idx).trim();
      const val = part.slice(idx + 1).trim();
      if (key) acc[key] = decodeURIComponent(val);
      return acc;
    }, {});
}

export function buildSessionCookie(req, value, maxAgeSeconds = SESSION_TTL_SECONDS) {
  const isHttps =
    req.headers['x-forwarded-proto'] === 'https' || process.env.NODE_ENV === 'production';
  const parts = [
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(value)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Strict',
    `Max-Age=${maxAgeSeconds}`
  ];
  if (isHttps) parts.push('Secure');
  return parts.join('; ');
}
