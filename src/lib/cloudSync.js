export async function fetchAuthStatus() {
  try {
    const res = await fetch('/api/auth/me', { credentials: 'include' });
    if (!res.ok) return { configured: false, user: null };
    return await res.json();
  } catch {
    return { configured: false, user: null };
  }
}

export async function fetchCloudProgress() {
  try {
    const res = await fetch('/api/progress', { credentials: 'include' });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export function readLocalProgressSnapshot() {
  const safeParse = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  };

  return {
    completedTopics: safeParse('fing_completed_topics', []),
    exerciseProgress: safeParse('fing_exercise_progress', {}),
    adaptiveState: safeParse('fing_adaptive_user_state', {}),
    postStudyHistory: safeParse('fing_post_study_history', []),
    lastPostStudyIds: safeParse('fing_last_post_study_ids', [])
  };
}

export async function saveCloudProgress(override = {}) {
  try {
    const snapshot = { ...readLocalProgressSnapshot(), ...override };
    const res = await fetch('/api/progress', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(snapshot)
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function logoutUser() {
  try {
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
  } catch {}
}
