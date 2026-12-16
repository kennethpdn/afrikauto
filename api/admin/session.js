import {
  SESSION_COOKIE_NAME,
  parseCookies,
  verifySessionToken
} from '../_lib/auth.js';

export default function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Méthode non autorisée.' });
  }

  const cookies = parseCookies(req.headers.cookie);
  const token = cookies[SESSION_COOKIE_NAME];
  const authenticated = verifySessionToken(token);

  return res.status(200).json({ authenticated });
}
