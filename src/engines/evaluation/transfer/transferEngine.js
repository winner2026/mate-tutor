// Orquestador del Motor de Transferencia Matemática (Fase 6.2)

import { getTransferExerciseSpec, listTransferExercises } from './transferRegistry.js';
import { TRANSFER_RESULTS, TRANSFER_RECOMMENDED_ACTIONS } from './transferClassifier.js';
import { evaluateTransferExercise } from './transferEvaluator.js';
import {
  createTransferEvidenceStore,
  getStudentTransferEvidence,
  recordTransferEvidence
} from './transferEvidence.js';

export function getAvailableTransferExercises(filter = {}) {
  return listTransferExercises(filter);
}

/**
 * Evalúa un intento de transferencia matemática y actualiza el almacén de evidencia
 * del estudiante si corresponde.
 */
export function evaluateTransferAttempt({
  evidenceStore = createTransferEvidenceStore(),
  studentId = 'local-student',
  exerciseId = null,
  studentResponse = null,
  assisted = false,
  memory = null,
  nowIso = new Date().toISOString()
} = {}) {
  const spec = getTransferExerciseSpec(exerciseId);

  if (!spec || studentResponse === null || studentResponse === undefined || String(studentResponse).trim() === '') {
    return {
      transferType: spec?.transferType || null,
      competenciesEvaluated: spec?.competenciesEvaluated || [],
      competenciesDemonstrated: [],
      result: TRANSFER_RESULTS.INSUFFICIENT_EVIDENCE,
      confidence: 0,
      assisted: Boolean(assisted),
      evidence: {
        reason: !spec ? `Ejercicio de transferencia no encontrado: "${exerciseId}"` : 'Respuesta vacía o ausente.'
      },
      recommendedNextAction: TRANSFER_RECOMMENDED_ACTIONS.GATHER_MORE_EVIDENCE,
      updatedEvidenceStore: evidenceStore
    };
  }

  const evalOut = evaluateTransferExercise({
    spec,
    studentResponse,
    assisted,
    memory
  });

  const updatedEvidenceStore = recordTransferEvidence(evidenceStore, {
    studentId,
    exerciseId: spec.exerciseId,
    transferType: spec.transferType,
    competenciesEvaluated: spec.competenciesEvaluated,
    competenciesDemonstrated: evalOut.competenciesDemonstrated,
    result: evalOut.result,
    assisted,
    validatorCode: evalOut.validationResult?.code || null,
    timestamp: nowIso
  });

  return {
    transferType: spec.transferType,
    competenciesEvaluated: spec.competenciesEvaluated,
    competenciesDemonstrated: evalOut.competenciesDemonstrated,
    result: evalOut.result,
    confidence: evalOut.confidence,
    assisted: Boolean(assisted),
    evidence: {
      exerciseId: spec.exerciseId,
      validatorCode: evalOut.validationResult?.code || null,
      validatorCategory: evalOut.validationResult?.category || null,
      missingRequiredCompetencies: evalOut.missingRequiredCompetencies,
      studentRecordCount: getStudentTransferEvidence(updatedEvidenceStore, studentId).records.length
    },
    recommendedNextAction: evalOut.recommendedNextAction,
    updatedEvidenceStore
  };
}
