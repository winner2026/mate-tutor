// Repositorio local versionado de analítica e instrumentación (Fase 7.0)
// Aislado por estudiante; no modifica fing_exercise_progress, api/progress.js ni cloudSync.js.

export const ANALYTICS_SCHEMA_VERSION = 1;
export const ANALYTICS_STORAGE_KEY_PREFIX = 'fing_learning_analytics_v1';
export const MAX_ANALYTICS_EVENTS = 1000;

export function getAnalyticsStorageKey(studentId = 'local-student') {
  const safeId = (studentId || 'local-student').trim();
  if (safeId === 'local-student') return ANALYTICS_STORAGE_KEY_PREFIX;
  return `${ANALYTICS_STORAGE_KEY_PREFIX}:${safeId}`;
}

export function createEmptyAnalyticsStore(studentId = 'local-student') {
  return {
    schemaVersion: ANALYTICS_SCHEMA_VERSION,
    studentId: studentId || 'local-student',
    updatedAt: new Date().toISOString(),
    truncatedEventsCount: 0,
    events: [],
    assessments: []
  };
}

function resolveStorage(customStorage) {
  if (customStorage !== undefined) return customStorage;
  try {
    if (typeof globalThis !== 'undefined' && globalThis.localStorage) {
      return globalThis.localStorage;
    }
  } catch {
    return null;
  }
  return null;
}

export function migrateAnalyticsStore(raw, studentId = 'local-student') {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return createEmptyAnalyticsStore(studentId);
  }
  const events = Array.isArray(raw.events) ? raw.events : [];
  const assessments = Array.isArray(raw.assessments) ? raw.assessments : [];
  return {
    schemaVersion: ANALYTICS_SCHEMA_VERSION,
    studentId: raw.studentId || studentId || 'local-student',
    updatedAt: raw.updatedAt || new Date().toISOString(),
    truncatedEventsCount: typeof raw.truncatedEventsCount === 'number' ? raw.truncatedEventsCount : 0,
    events,
    assessments
  };
}

export function loadAnalyticsStore(studentId = 'local-student', customStorage = undefined) {
  const storage = resolveStorage(customStorage);
  if (!storage) return createEmptyAnalyticsStore(studentId);

  const key = getAnalyticsStorageKey(studentId);
  try {
    const raw = storage.getItem(key);
    if (!raw) return createEmptyAnalyticsStore(studentId);
    return migrateAnalyticsStore(JSON.parse(raw), studentId);
  } catch {
    return createEmptyAnalyticsStore(studentId);
  }
}

export function saveAnalyticsStore(store, studentId = 'local-student', customStorage = undefined) {
  const storage = resolveStorage(customStorage);
  const safeId = store?.studentId || studentId || 'local-student';

  // Deduplicar eventos por eventId y evaluaciones por assessmentId
  const seenEvents = new Set();
  const dedupedEvents = [];
  for (const ev of Array.isArray(store?.events) ? store.events : []) {
    if (!ev?.eventId || seenEvents.has(ev.eventId)) continue;
    seenEvents.add(ev.eventId);
    dedupedEvents.push(ev);
  }

  const seenAsmts = new Set();
  const dedupedAsmts = [];
  for (const a of Array.isArray(store?.assessments) ? store.assessments : []) {
    if (!a?.assessmentId || seenAsmts.has(a.assessmentId)) continue;
    seenAsmts.add(a.assessmentId);
    dedupedAsmts.push(a);
  }

  const prevTruncated = typeof store?.truncatedEventsCount === 'number' ? store.truncatedEventsCount : 0;
  const overflow = Math.max(0, dedupedEvents.length - MAX_ANALYTICS_EVENTS);

  const payload = {
    schemaVersion: ANALYTICS_SCHEMA_VERSION,
    studentId: safeId,
    updatedAt: new Date().toISOString(),
    truncatedEventsCount: prevTruncated + overflow,
    events: dedupedEvents.slice(-MAX_ANALYTICS_EVENTS),
    assessments: dedupedAsmts.slice(-100)
  };

  if (!storage) {
    return { ok: false, reason: 'STORAGE_UNAVAILABLE', store: payload };
  }

  const key = getAnalyticsStorageKey(safeId);
  try {
    storage.setItem(key, JSON.stringify(payload));
    return { ok: true, key, store: payload };
  } catch (err) {
    return { ok: false, reason: 'STORAGE_WRITE_ERROR', error: err.message, store: payload };
  }
}
