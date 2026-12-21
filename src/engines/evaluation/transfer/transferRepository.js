// Repositorio local versionado de evidencias de transferencia (Fase 6.5)
// Independiente de fing_exercise_progress, fing_pedagogical_memory_v1 y cloudSync.

import { createEmptyTransferMemory, migrateTransferStore, TRANSFER_SCHEMA_VERSION } from './transferMigration.js';
import { evaluateTransferAttempt } from './transferEngine.js';

export const TRANSFER_STORAGE_KEY_PREFIX = 'fing_transfer_memory_v1';

export function getTransferStorageKey(studentId = 'local-student') {
  const safeId = (studentId || 'local-student').trim();
  if (safeId === 'local-student') return TRANSFER_STORAGE_KEY_PREFIX;
  return `${TRANSFER_STORAGE_KEY_PREFIX}:${safeId}`;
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

function deduplicateStudentRecords(byStudentId = {}) {
  const next = {};
  for (const [sid, entry] of Object.entries(byStudentId)) {
    if (!entry || typeof entry !== 'object') continue;
    const seen = new Set();
    const deduped = [];
    for (const r of Array.isArray(entry.records) ? entry.records : []) {
      const sig = `${r.timestamp || ''}|${r.exerciseId || ''}|${r.result || ''}|${r.transferType || ''}`;
      if (seen.has(sig)) continue;
      seen.add(sig);
      deduped.push(r);
    }
    const counts = {
      NEAR_TRANSFER: 0,
      COMBINED_TRANSFER: 0,
      CONTEXTUAL_TRANSFER: 0,
      ADVANCED_TRANSFER: 0
    };
    for (const r of deduped) {
      if (r.result === 'TRANSFERRED' && r.transferType && Object.prototype.hasOwnProperty.call(counts, r.transferType)) {
        counts[r.transferType] += 1;
      }
    }
    next[sid] = {
      studentId: entry.studentId || sid,
      records: deduped.slice(-200),
      transferredByType: counts
    };
  }
  return next;
}

export function loadTransferStore(studentId = 'local-student', customStorage = undefined) {
  const storage = resolveStorage(customStorage);
  if (!storage) return createEmptyTransferMemory(studentId);

  const key = getTransferStorageKey(studentId);
  try {
    const raw = storage.getItem(key);
    if (!raw) return createEmptyTransferMemory(studentId);
    const parsed = JSON.parse(raw);
    return migrateTransferStore(parsed, studentId);
  } catch {
    return createEmptyTransferMemory(studentId);
  }
}

export function saveTransferStore(transferStore, studentId = 'local-student', customStorage = undefined) {
  const storage = resolveStorage(customStorage);
  const safeId = transferStore?.studentId || studentId || 'local-student';

  const payload = {
    schemaVersion: TRANSFER_SCHEMA_VERSION,
    studentId: safeId,
    updatedAt: new Date().toISOString(),
    byStudentId: deduplicateStudentRecords(transferStore?.byStudentId || {})
  };

  if (!storage) {
    return { ok: false, reason: 'STORAGE_UNAVAILABLE', store: payload };
  }

  const key = getTransferStorageKey(safeId);
  try {
    storage.setItem(key, JSON.stringify(payload));
    return { ok: true, key, store: payload };
  } catch (err) {
    return { ok: false, reason: 'STORAGE_WRITE_ERROR', error: err.message, store: payload };
  }
}

export function createTransferManager({ studentId = 'local-student', storage = undefined } = {}) {
  let store = loadTransferStore(studentId, storage);

  return {
    getStore() {
      return store;
    },
    evaluateAndRecord({ exerciseId, studentResponse, assisted = false, memory = null, nowIso }) {
      const out = evaluateTransferAttempt({
        evidenceStore: store,
        studentId,
        exerciseId,
        studentResponse,
        assisted,
        memory,
        nowIso
      });
      store = {
        ...out.updatedEvidenceStore,
        schemaVersion: TRANSFER_SCHEMA_VERSION,
        studentId
      };
      saveTransferStore(store, studentId, storage);
      return out;
    },
    reload() {
      store = loadTransferStore(studentId, storage);
      return store;
    }
  };
}
