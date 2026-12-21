// Repositorio de persistencia local versionada para la Memoria Pedagógica (Fase 5.5)
// Completamente independiente de `fing_exercise_progress` y de la sincronización backend.

import { createEmptyMemory, migrateMemory } from './memoryMigration.js';

export const PEDAGOGICAL_MEMORY_KEY_PREFIX = 'fing_pedagogical_memory_v1';
export const MAX_HISTORY_EVENTS = 500;

export function getMemoryStorageKey(studentId = 'local-student') {
  const safeId = (studentId || 'local-student').trim();
  if (safeId === 'local-student') return PEDAGOGICAL_MEMORY_KEY_PREFIX;
  return `${PEDAGOGICAL_MEMORY_KEY_PREFIX}:${safeId}`;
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

/**
 * Carga la memoria pedagógica del estudiante desde almacenamiento local.
 * Tolera JSON corrupto y almacenamiento no disponible sin lanzar excepciones.
 */
export function loadPedagogicalMemory(studentId = 'local-student', customStorage = undefined) {
  const storage = resolveStorage(customStorage);
  if (!storage) {
    return createEmptyMemory(studentId);
  }

  const key = getMemoryStorageKey(studentId);
  try {
    const raw = storage.getItem(key);
    if (!raw) return createEmptyMemory(studentId);
    const parsed = JSON.parse(raw);
    return migrateMemory(parsed, studentId);
  } catch {
    // JSON corrupto o error de lectura -> recuperación segura sin borrar otras claves
    return createEmptyMemory(studentId);
  }
}

/**
 * Guarda la memoria pedagógica aplicando límite de historial y marca de tiempo.
 */
export function savePedagogicalMemory(memory, customStorage = undefined, maxEvents = MAX_HISTORY_EVENTS) {
  const storage = resolveStorage(customStorage);
  const studentId = memory?.studentId || 'local-student';

  const trimmedEvents = Array.isArray(memory?.learningEvents)
    ? memory.learningEvents.slice(-maxEvents)
    : [];

  const payload = {
    ...memory,
    studentId,
    updatedAt: new Date().toISOString(),
    learningEvents: trimmedEvents
  };

  if (!storage) {
    return { ok: false, reason: 'STORAGE_UNAVAILABLE', memory: payload };
  }

  const key = getMemoryStorageKey(studentId);
  try {
    storage.setItem(key, JSON.stringify(payload));
    return { ok: true, key, memory: payload };
  } catch (err) {
    return { ok: false, reason: 'STORAGE_WRITE_ERROR', error: err.message, memory: payload };
  }
}
