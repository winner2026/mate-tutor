// Versionado y migraciones del esquema de Memoria Pedagógica Persistente (Fase 5.5)

export const CURRENT_SCHEMA_VERSION = 1;

export function createEmptyMemory(studentId = 'local-student') {
  return {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    studentId: studentId || 'local-student',
    updatedAt: new Date().toISOString(),
    concepts: {},
    misconceptions: {},
    learningEvents: []
  };
}

export function isValidMemoryObject(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return false;
  if (typeof data.concepts !== 'object' || data.concepts === null || Array.isArray(data.concepts)) return false;
  if (typeof data.misconceptions !== 'object' || data.misconceptions === null || Array.isArray(data.misconceptions)) return false;
  if (!Array.isArray(data.learningEvents)) return false;
  return true;
}

/**
 * Migra datos de memoria pedagógica desde versiones anteriores o recupera
 * un estado limpio si los datos están corruptos.
 */
export function migrateMemory(raw, studentId = 'local-student') {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return createEmptyMemory(studentId);
  }

  const version = typeof raw.schemaVersion === 'number' ? raw.schemaVersion : 0;

  // Migración v0 -> v1 (formato legado sin schemaVersion o con campos parciales)
  if (version === 0) {
    return {
      schemaVersion: CURRENT_SCHEMA_VERSION,
      studentId: raw.studentId || studentId || 'local-student',
      updatedAt: raw.updatedAt || new Date().toISOString(),
      concepts: raw.concepts && typeof raw.concepts === 'object' && !Array.isArray(raw.concepts) ? raw.concepts : {},
      misconceptions:
        raw.misconceptions && typeof raw.misconceptions === 'object' && !Array.isArray(raw.misconceptions)
          ? raw.misconceptions
          : {},
      learningEvents: Array.isArray(raw.learningEvents) ? raw.learningEvents : []
    };
  }

  if (version === CURRENT_SCHEMA_VERSION) {
    if (!isValidMemoryObject(raw)) {
      return createEmptyMemory(studentId);
    }
    return {
      schemaVersion: CURRENT_SCHEMA_VERSION,
      studentId: raw.studentId || studentId || 'local-student',
      updatedAt: raw.updatedAt || new Date().toISOString(),
      concepts: raw.concepts,
      misconceptions: raw.misconceptions,
      learningEvents: raw.learningEvents
    };
  }

  // Versión futura desconocida: preservar estructura si es válida o inicializar segura
  return isValidMemoryObject(raw) ? { ...raw, schemaVersion: CURRENT_SCHEMA_VERSION } : createEmptyMemory(studentId);
}
