// Versionado y migración del esquema de evidencias de retención (Fase 6.5)

export const RETENTION_SCHEMA_VERSION = 1;

export function createEmptyRetentionMemory(studentId = 'local-student') {
  return {
    schemaVersion: RETENTION_SCHEMA_VERSION,
    studentId: studentId || 'local-student',
    updatedAt: new Date().toISOString(),
    byCompetency: {}
  };
}

export function isValidRetentionObject(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return false;
  if (!data.byCompetency || typeof data.byCompetency !== 'object' || Array.isArray(data.byCompetency)) return false;
  return true;
}

export function migrateRetentionState(raw, studentId = 'local-student') {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return createEmptyRetentionMemory(studentId);
  }

  const version = typeof raw.schemaVersion === 'number' ? raw.schemaVersion : 0;

  if (version === 0) {
    const byComp = raw.byCompetency && typeof raw.byCompetency === 'object' && !Array.isArray(raw.byCompetency)
      ? raw.byCompetency
      : {};
    return {
      schemaVersion: RETENTION_SCHEMA_VERSION,
      studentId: raw.studentId || studentId || 'local-student',
      updatedAt: raw.updatedAt || new Date().toISOString(),
      byCompetency: byComp
    };
  }

  if (version === RETENTION_SCHEMA_VERSION) {
    if (!isValidRetentionObject(raw)) {
      return createEmptyRetentionMemory(studentId);
    }
    return {
      schemaVersion: RETENTION_SCHEMA_VERSION,
      studentId: raw.studentId || studentId || 'local-student',
      updatedAt: raw.updatedAt || new Date().toISOString(),
      byCompetency: raw.byCompetency
    };
  }

  return isValidRetentionObject(raw)
    ? { ...raw, schemaVersion: RETENTION_SCHEMA_VERSION }
    : createEmptyRetentionMemory(studentId);
}
