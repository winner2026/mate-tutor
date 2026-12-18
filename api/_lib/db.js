import { neon } from '@neondatabase/serverless';

let schemaReady = false;

export function getSql() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not configured');
  }
  return neon(process.env.DATABASE_URL);
}

export async function ensureSchema() {
  const sql = getSql();
  if (schemaReady) return sql;

  await sql`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      name TEXT,
      picture TEXT,
      created_at TIMESTAMPTZ DEFAULT NOW(),
      updated_at TIMESTAMPTZ DEFAULT NOW()
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS user_progress (
      user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
      completed_topics JSONB NOT NULL DEFAULT '[]'::jsonb,
      exercise_progress JSONB NOT NULL DEFAULT '{}'::jsonb,
      adaptive_state JSONB NOT NULL DEFAULT '{}'::jsonb,
      post_study_history JSONB NOT NULL DEFAULT '[]'::jsonb,
      last_post_study_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
      streak INTEGER NOT NULL DEFAULT 1,
      last_active_date TEXT,
      updated_at TIMESTAMPTZ DEFAULT NOW()
    )
  `;

  schemaReady = true;
  return sql;
}
