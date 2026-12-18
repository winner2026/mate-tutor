import { ensureSchema } from '../_lib/db.js';
import {
  SESSION_COOKIE,
  STATE_COOKIE,
  buildCookie,
  getBaseUrl,
  parseCookies,
  signToken
} from '../_lib/session.js';

export default async function handler(req, res) {
  const { code, state, error } = req.query || {};

  if (error || !code || !state) {
    res.writeHead(302, { Location: '/?auth_error=oauth_cancelled' });
    res.end();
    return;
  }

  const cookies = parseCookies(req);
  if (!cookies[STATE_COOKIE] || cookies[STATE_COOKIE] !== state) {
    res.writeHead(302, { Location: '/?auth_error=invalid_state' });
    res.end();
    return;
  }

  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    res.writeHead(302, { Location: '/?auth_error=missing_google_config' });
    res.end();
    return;
  }

  try {
    const redirectUri = `${getBaseUrl(req)}/api/auth/callback`;
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri,
        grant_type: 'authorization_code'
      })
    });

    if (!tokenRes.ok) {
      res.writeHead(302, { Location: '/?auth_error=token_exchange_failed' });
      res.end();
      return;
    }

    const tokenData = await tokenRes.json();
    const userRes = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
      headers: { Authorization: `Bearer ${tokenData.access_token}` }
    });

    if (!userRes.ok) {
      res.writeHead(302, { Location: '/?auth_error=userinfo_failed' });
      res.end();
      return;
    }

    const profile = await userRes.json();
    const sql = await ensureSchema();

    await sql`
      INSERT INTO users (id, email, name, picture, updated_at)
      VALUES (${profile.id}, ${profile.email}, ${profile.name || ''}, ${profile.picture || ''}, NOW())
      ON CONFLICT (id) DO UPDATE SET
        email = EXCLUDED.email,
        name = EXCLUDED.name,
        picture = EXCLUDED.picture,
        updated_at = NOW()
    `;

    const sessionPayload = {
      id: profile.id,
      email: profile.email,
      name: profile.name || '',
      picture: profile.picture || '',
      exp: Date.now() + 1000 * 60 * 60 * 24 * 30 // 30 days
    };

    const jwt = signToken(sessionPayload);
    res.setHeader('Set-Cookie', [
      buildCookie(SESSION_COOKIE, jwt, 60 * 60 * 24 * 30),
      buildCookie(STATE_COOKIE, '', 0)
    ]);
    res.writeHead(302, { Location: '/' });
    res.end();
  } catch (err) {
    console.error('OAuth callback error:', err);
    res.writeHead(302, { Location: '/?auth_error=server_error' });
    res.end();
  }
}
