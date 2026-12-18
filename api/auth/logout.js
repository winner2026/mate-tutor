import { SESSION_COOKIE, buildCookie } from '../_lib/session.js';

export default function handler(req, res) {
  res.setHeader('Set-Cookie', buildCookie(SESSION_COOKIE, '', 0));
  res.status(200).json({ ok: true });
}
