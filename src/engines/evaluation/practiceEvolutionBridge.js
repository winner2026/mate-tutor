// Puente entre la práctica de ejercicios y los motores de evolución (Dominio, Retención, Transferencia y Analítica)
import { getPIChaptersForTopic } from '../../curriculum/competencyRegistry.js';
import { LEARNING_EVENT_TYPES } from '../ai/memory/learningEventRecorder.js';
import { ANALYTICS_EVENT_TYPES, ASSISTANCE_LEVELS } from './analytics/learningEventRegistry.js';
import { getTransferExerciseSpec, TRANSFER_TYPES } from './transfer/transferRegistry.js';
import { TRANSFER_RESULTS } from './transfer/transferClassifier.js';
import { recordTransferEvidence } from './transfer/transferEvidence.js';
import { loadTransferStore, saveTransferStore } from './transfer/transferRepository.js';

/**
 * Resuelve el ID de competencia PI real a partir del ejercicio, registro de transferencia o capítulo del tema.
 */
export function resolveExerciseCompetencyId({
  exercise = null,
  topicId = null,
  diagnosisConcept = null
} = {}) {
  if (exercise?.competencyId) return exercise.competencyId;

  const transferSpec = exercise?.id ? getTransferExerciseSpec(exercise.id) : null;
  if (transferSpec?.competenciesEvaluated?.length > 0) {
    return transferSpec.competenciesEvaluated[0];
  }

  if (topicId) {
    const chapters = getPIChaptersForTopic(topicId);
    const firstComp = chapters?.[0]?.competencies?.[0]?.id;
    if (firstComp) return firstComp;
  }

  if (diagnosisConcept && diagnosisConcept !== 'UNIDENTIFIED_CONCEPT') {
    return diagnosisConcept;
  }

  return topicId || 'general';
}

/**
 * Registra una respuesta de práctica (abierta o múltiple opción) en:
 * 1. Memoria Pedagógica (Dominio Conceptual)
 * 2. Retención Temporal (si la competencia ya estaba consolidada)
 * 3. Transferencia Matemática (si es ejercicio de transferencia o nivel PI/Universitario con base previa)
 * 4. Colector Analítico (Fase 7.0)
 */
export function recordPracticeEvaluation({
  studentId = 'local-student',
  memoryManager,
  retentionManager = null,
  transferManager = null,
  analyticsCollector = null,
  exercise,
  topicId,
  tier = 1,
  isOpenMath = false,
  studentResponse = null,
  validationResult,
  diagnosis = null,
  explanation = null,
  assisted = false,
  storage = undefined
} = {}) {
  if (!memoryManager || !exercise || !validationResult) {
    return { competencyId: topicId || 'general', retentionRecorded: false, transferRecorded: false };
  }

  const competencyId = resolveExerciseCompetencyId({
    exercise,
    topicId,
    diagnosisConcept: diagnosis?.concept
  });
  const isCorrect = Boolean(validationResult.valid);
  const effectiveTier = exercise.tier || tier || 1;
  const isVariant = effectiveTier >= 2;
  const sourceTag = isOpenMath ? 'OPEN_PRACTICE' : 'MULTIPLE_CHOICE_PRACTICE';
  const assistanceLevel = assisted ? ASSISTANCE_LEVELS.HINT : ASSISTANCE_LEVELS.NONE;

  // Verificar si ya estaba consolidada ANTES de registrar este nuevo intento para evaluar retención
  const prevConceptEntry = memoryManager.getMemory()?.concepts?.[competencyId] || null;
  const wasConsolidated = prevConceptEntry?.status === 'CONSOLIDATED';
  const hadIndependentBase = (prevConceptEntry?.independentCorrectCount || 0) >= 1;

  if (isCorrect) {
    memoryManager.record({
      type: LEARNING_EVENT_TYPES.ANSWER_CORRECT,
      exerciseId: exercise.id,
      topicId,
      competencyId,
      assisted,
      isVariant,
      outcome: 'CORRECT'
    });
    analyticsCollector?.trackEvent({
      eventType: ANALYTICS_EVENT_TYPES.EXERCISE_ATTEMPTED,
      competencyId,
      exerciseId: exercise.id,
      assistanceLevel,
      result: 'CORRECT',
      source: sourceTag
    });
    analyticsCollector?.trackEvent({
      eventType: ANALYTICS_EVENT_TYPES.EXERCISE_COMPLETED,
      competencyId,
      exerciseId: exercise.id,
      assistanceLevel,
      result: 'COMPLETED',
      source: sourceTag
    });
  } else {
    memoryManager.record({
      type: LEARNING_EVENT_TYPES.ANSWER_INCORRECT,
      exerciseId: exercise.id,
      topicId,
      competencyId,
      errorCategory: diagnosis?.errorCategory || null,
      misconceptionId: diagnosis?.misconception?.id || null,
      assisted,
      outcome: diagnosis?.status || 'INCORRECT'
    });
    analyticsCollector?.trackEvent({
      eventType: ANALYTICS_EVENT_TYPES.EXERCISE_ATTEMPTED,
      competencyId,
      exerciseId: exercise.id,
      assistanceLevel,
      result: 'INCORRECT',
      source: sourceTag
    });
    if (diagnosis?.misconception?.id) {
      memoryManager.record({
        type: LEARNING_EVENT_TYPES.MISCONCEPTION_DETECTED,
        exerciseId: exercise.id,
        topicId,
        competencyId,
        errorCategory: diagnosis.errorCategory,
        misconceptionId: diagnosis.misconception.id
      });
    }
    if (explanation?.hint) {
      memoryManager.record({
        type: LEARNING_EVENT_TYPES.HINT_USED,
        exerciseId: exercise.id,
        topicId,
        competencyId
      });
      analyticsCollector?.trackEvent({
        eventType: ANALYTICS_EVENT_TYPES.HINT_USED,
        competencyId,
        exerciseId: exercise.id,
        assistanceLevel: ASSISTANCE_LEVELS.HINT,
        result: 'SHOWN',
        source: sourceTag
      });
    }
  }

  // 2. Retención Temporal: si ya estaba consolidada, evaluar recuperación
  let retentionRecorded = false;
  if (retentionManager && wasConsolidated) {
    retentionManager.evaluateAndRecord({
      memory: memoryManager.getMemory(),
      competencyId,
      exerciseId: exercise.id,
      isCorrect,
      assisted
    });
    retentionRecorded = true;
  }

  // 3. Transferencia Matemática
  let transferRecorded = false;
  const spec = getTransferExerciseSpec(exercise.id);
  if (transferManager && spec) {
    transferManager.evaluateAndRecord({
      exerciseId: exercise.id,
      studentResponse: studentResponse !== null && studentResponse !== undefined ? String(studentResponse) : '',
      assisted,
      memory: memoryManager.getMemory()
    });
    transferRecorded = true;
  } else if (effectiveTier >= 3 && hadIndependentBase) {
    const currentStore = transferManager ? transferManager.getStore() : loadTransferStore(studentId, storage);
    const transferType = effectiveTier >= 4 ? TRANSFER_TYPES.ADVANCED_TRANSFER : TRANSFER_TYPES.NEAR_TRANSFER;
    const result = isCorrect
      ? assisted
        ? TRANSFER_RESULTS.ASSISTED_TRANSFER
        : TRANSFER_RESULTS.TRANSFERRED
      : TRANSFER_RESULTS.FAILED_TRANSFER;

    const updatedStore = recordTransferEvidence(currentStore, {
      studentId,
      exerciseId: exercise.id,
      transferType,
      competenciesEvaluated: [competencyId],
      competenciesDemonstrated: isCorrect ? [competencyId] : [],
      result,
      assisted,
      validatorCode: validationResult.code || (isOpenMath ? 'OPEN_MATH' : 'MULTIPLE_CHOICE')
    });
    saveTransferStore(updatedStore, studentId, storage);
    transferRecorded = true;
  }

  return {
    competencyId,
    retentionRecorded,
    transferRecorded
  };
}
