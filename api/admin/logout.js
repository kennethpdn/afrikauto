import { buildSessionCookie } from '../_lib/auth.js';

export default function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Méthode non autorisée.' });
  }

  res.setHeader('Set-Cookie', buildSessionCookie(req, '', 0));
  return res.status(200).json({ authenticated: false });
}
