import crypto from 'node:crypto';
import { STATE_COOKIE, buildCookie, getBaseUrl } from '../_lib/session.js';

export default function handler(req, res) {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  if (!clientId) {
    res.writeHead(302, { Location: '/?auth_error=missing_google_config' });
    res.end();
    return;
  }

  const state = crypto.randomBytes(24).toString('hex');
  const redirectUri = `${getBaseUrl(req)}/api/auth/callback`;

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: 'code',
    scope: 'openid email profile',
    state,
    prompt: 'select_account'
  });

  res.setHeader('Set-Cookie', buildCookie(STATE_COOKIE, state, 600));
  res.writeHead(302, { Location: `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}` });
  res.end();
}
