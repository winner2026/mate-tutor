import { getSessionUser } from '../_lib/session.js';

export default function handler(req, res) {
  const configured = Boolean(
    process.env.GOOGLE_CLIENT_ID &&
    process.env.GOOGLE_CLIENT_SECRET &&
    process.env.DATABASE_URL
  );
  const user = getSessionUser(req);
  res.status(200).json({
    configured,
    user: user ? { id: user.id, email: user.email, name: user.name, picture: user.picture } : null
  });
}
