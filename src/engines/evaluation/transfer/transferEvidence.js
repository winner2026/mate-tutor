// Registro acumulativo de evidencia de transferencia aislado por estudiante (Fase 6.2)
// Separado de retención y de dominio conceptual original.

export function createTransferEvidenceStore() {
  return {
    byStudentId: {}
  };
}

export function getStudentTransferEvidence(store, studentId = 'local-student') {
  const safeId = studentId || 'local-student';
  return (
    store?.byStudentId?.[safeId] || {
      studentId: safeId,
      records: [],
      transferredByType: {
        NEAR_TRANSFER: 0,
        COMBINED_TRANSFER: 0,
        CONTEXTUAL_TRANSFER: 0,
        ADVANCED_TRANSFER: 0
      }
    }
  );
}

/**
 * Registra evidencia estructurada de transferencia sin guardar respuestas crudas completas.
 */
export function recordTransferEvidence(
  store,
  {
    studentId = 'local-student',
    exerciseId,
    transferType,
    competenciesEvaluated = [],
    competenciesDemonstrated = [],
    result,
    assisted = false,
    validatorCode = null,
    timestamp = new Date().toISOString()
  }
) {
  const safeId = studentId || 'local-student';
  const prev = getStudentTransferEvidence(store, safeId);

  const entry = {
    timestamp,
    exerciseId,
    transferType,
    competenciesEvaluated,
    competenciesDemonstrated,
    result,
    assisted: Boolean(assisted),
    validatorCode
  };

  const nextCounts = { ...prev.transferredByType };
  if (result === 'TRANSFERRED' && transferType && Object.prototype.hasOwnProperty.call(nextCounts, transferType)) {
    nextCounts[transferType] += 1;
  }

  return {
    ...store,
    byStudentId: {
      ...(store?.byStudentId || {}),
      [safeId]: {
        studentId: safeId,
        records: [...prev.records, entry].slice(-200),
        transferredByType: nextCounts
      }
    }
  };
}
