import { ensureSchema } from './_lib/db.js';
import { getSessionUser } from './_lib/session.js';

function computeNextStreak(prevStreak, prevDate, today) {
  if (!prevDate) return Math.max(1, prevStreak || 1);
  if (prevDate === today) return Math.max(1, prevStreak || 1);
  const prevMs = Date.parse(prevDate);
  const todayMs = Date.parse(today);
  const diffDays = Math.round((todayMs - prevMs) / (1000 * 60 * 60 * 24));
  if (diffDays === 1) return (prevStreak || 0) + 1;
  return 1;
}

export default async function handler(req, res) {
  const user = getSessionUser(req);
  if (!user) {
    res.status(401).json({ error: 'Not authenticated' });
    return;
  }

  try {
    const sql = await ensureSchema();

    if (req.method === 'GET') {
      const rows = await sql`
        SELECT completed_topics, exercise_progress, adaptive_state, post_study_history, last_post_study_ids, streak, last_active_date
        FROM user_progress
        WHERE user_id = ${user.id}
        LIMIT 1
      `;

      if (rows.length === 0) {
        res.status(200).json({
          completedTopics: [],
          exerciseProgress: {},
          adaptiveState: {},
          postStudyHistory: [],
          lastPostStudyIds: [],
          streak: 1,
          lastActiveDate: null
        });
        return;
      }

      const row = rows[0];
      res.status(200).json({
        completedTopics: row.completed_topics || [],
        exerciseProgress: row.exercise_progress || {},
        adaptiveState: row.adaptive_state || {},
        postStudyHistory: row.post_study_history || [],
        lastPostStudyIds: row.last_post_study_ids || [],
        streak: row.streak || 1,
        lastActiveDate: row.last_active_date || null
      });
      return;
    }

    if (req.method === 'POST') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
      const today = new Date().toISOString().slice(0, 10);

      const existing = await sql`
        SELECT streak, last_active_date
        FROM user_progress
        WHERE user_id = ${user.id}
        LIMIT 1
      `;

      const prevStreak = existing[0]?.streak || 0;
      const prevDate = existing[0]?.last_active_date || null;
      const nextStreak = computeNextStreak(prevStreak, prevDate, today);

      const completedTopics = JSON.stringify(Array.isArray(body.completedTopics) ? body.completedTopics : []);
      const exerciseProgress = JSON.stringify(body.exerciseProgress && typeof body.exerciseProgress === 'object' ? body.exerciseProgress : {});
      const adaptiveState = JSON.stringify(body.adaptiveState && typeof body.adaptiveState === 'object' ? body.adaptiveState : {});
      const postStudyHistory = JSON.stringify(Array.isArray(body.postStudyHistory) ? body.postStudyHistory : []);
      const lastPostStudyIds = JSON.stringify(Array.isArray(body.lastPostStudyIds) ? body.lastPostStudyIds : []);

      await sql`
        INSERT INTO user_progress (
          user_id, completed_topics, exercise_progress, adaptive_state,
          post_study_history, last_post_study_ids, streak, last_active_date, updated_at
        )
        VALUES (
          ${user.id}, ${completedTopics}::jsonb, ${exerciseProgress}::jsonb, ${adaptiveState}::jsonb,
          ${postStudyHistory}::jsonb, ${lastPostStudyIds}::jsonb, ${nextStreak}, ${today}, NOW()
        )
        ON CONFLICT (user_id) DO UPDATE SET
          completed_topics = EXCLUDED.completed_topics,
          exercise_progress = EXCLUDED.exercise_progress,
          adaptive_state = EXCLUDED.adaptive_state,
          post_study_history = EXCLUDED.post_study_history,
          last_post_study_ids = EXCLUDED.last_post_study_ids,
          streak = EXCLUDED.streak,
          last_active_date = EXCLUDED.last_active_date,
          updated_at = NOW()
      `;

      res.status(200).json({ ok: true, streak: nextStreak, lastActiveDate: today });
      return;
    }

    res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('Progress API error:', err);
    res.status(500).json({ error: 'Database error' });
  }
}
