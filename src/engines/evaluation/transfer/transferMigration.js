// Versionado y migración del esquema de evidencias de transferencia (Fase 6.5)

export const TRANSFER_SCHEMA_VERSION = 1;

export function createEmptyTransferMemory(studentId = 'local-student') {
  const safeId = studentId || 'local-student';
  return {
    schemaVersion: TRANSFER_SCHEMA_VERSION,
    studentId: safeId,
    updatedAt: new Date().toISOString(),
    byStudentId: {
      [safeId]: {
        studentId: safeId,
        records: [],
        transferredByType: {
          NEAR_TRANSFER: 0,
          COMBINED_TRANSFER: 0,
          CONTEXTUAL_TRANSFER: 0,
          ADVANCED_TRANSFER: 0
        }
      }
    }
  };
}

export function isValidTransferObject(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return false;
  if (!data.byStudentId || typeof data.byStudentId !== 'object' || Array.isArray(data.byStudentId)) return false;
  return true;
}

export function migrateTransferStore(raw, studentId = 'local-student') {
  const safeId = studentId || 'local-student';
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return createEmptyTransferMemory(safeId);
  }

  const version = typeof raw.schemaVersion === 'number' ? raw.schemaVersion : 0;

  if (version === 0) {
    const byStudent = raw.byStudentId && typeof raw.byStudentId === 'object' && !Array.isArray(raw.byStudentId)
      ? raw.byStudentId
      : {};
    return {
      schemaVersion: TRANSFER_SCHEMA_VERSION,
      studentId: raw.studentId || safeId,
      updatedAt: raw.updatedAt || new Date().toISOString(),
      byStudentId: byStudent
    };
  }

  if (version === TRANSFER_SCHEMA_VERSION) {
    if (!isValidTransferObject(raw)) {
      return createEmptyTransferMemory(safeId);
    }
    return {
      schemaVersion: TRANSFER_SCHEMA_VERSION,
      studentId: raw.studentId || safeId,
      updatedAt: raw.updatedAt || new Date().toISOString(),
      byStudentId: raw.byStudentId
    };
  }

  return isValidTransferObject(raw)
    ? { ...raw, schemaVersion: TRANSFER_SCHEMA_VERSION }
    : createEmptyTransferMemory(safeId);
}
