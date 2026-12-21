// Repositorio local versionado de evidencias de retención (Fase 6.5)
// Independiente de fing_exercise_progress, fing_pedagogical_memory_v1 y cloudSync.

import { createEmptyRetentionMemory, migrateRetentionState, RETENTION_SCHEMA_VERSION } from './retentionMigration.js';
import { evaluateRetentionAttempt } from './retentionEngine.js';

export const RETENTION_STORAGE_KEY_PREFIX = 'fing_retention_memory_v1';

export function getRetentionStorageKey(studentId = 'local-student') {
  const safeId = (studentId || 'local-student').trim();
  if (safeId === 'local-student') return RETENTION_STORAGE_KEY_PREFIX;
  return `${RETENTION_STORAGE_KEY_PREFIX}:${safeId}`;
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

function deduplicateCompetencyHistory(byCompetency = {}) {
  const next = {};
  for (const [compId, rec] of Object.entries(byCompetency)) {
    if (!rec || typeof rec !== 'object') continue;
    const seen = new Set();
    const dedupedHistory = [];
    for (const h of Array.isArray(rec.history) ? rec.history : []) {
      const sig = `${h.timestamp || ''}|${h.exerciseId || ''}|${h.outcome || ''}`;
      if (seen.has(sig)) continue;
      seen.add(sig);
      dedupedHistory.push(h);
    }
    next[compId] = {
      ...rec,
      history: dedupedHistory.slice(-30)
    };
  }
  return next;
}

export function loadRetentionState(studentId = 'local-student', customStorage = undefined) {
  const storage = resolveStorage(customStorage);
  if (!storage) return createEmptyRetentionMemory(studentId);

  const key = getRetentionStorageKey(studentId);
  try {
    const raw = storage.getItem(key);
    if (!raw) return createEmptyRetentionMemory(studentId);
    const parsed = JSON.parse(raw);
    return migrateRetentionState(parsed, studentId);
  } catch {
    return createEmptyRetentionMemory(studentId);
  }
}

export function saveRetentionState(retentionState, studentId = 'local-student', customStorage = undefined) {
  const storage = resolveStorage(customStorage);
  const safeId = retentionState?.studentId || studentId || 'local-student';

  const payload = {
    schemaVersion: RETENTION_SCHEMA_VERSION,
    studentId: safeId,
    updatedAt: new Date().toISOString(),
    byCompetency: deduplicateCompetencyHistory(retentionState?.byCompetency || {})
  };

  if (!storage) {
    return { ok: false, reason: 'STORAGE_UNAVAILABLE', state: payload };
  }

  const key = getRetentionStorageKey(safeId);
  try {
    storage.setItem(key, JSON.stringify(payload));
    return { ok: true, key, state: payload };
  } catch (err) {
    return { ok: false, reason: 'STORAGE_WRITE_ERROR', error: err.message, state: payload };
  }
}

export function createRetentionManager({ studentId = 'local-student', storage = undefined } = {}) {
  let state = loadRetentionState(studentId, storage);

  return {
    getState() {
      return state;
    },
    evaluateAndRecord({ memory, competencyId, exerciseId = null, isCorrect, assisted = false, nowIso }) {
      const out = evaluateRetentionAttempt({
        memory,
        retentionState: state,
        competencyId,
        exerciseId,
        isCorrect,
        assisted,
        nowIso
      });
      state = {
        ...out.updatedRetentionState,
        schemaVersion: RETENTION_SCHEMA_VERSION,
        studentId
      };
      saveRetentionState(state, studentId, storage);
      return out;
    },
    reload() {
      state = loadRetentionState(studentId, storage);
      return state;
    }
  };
}
