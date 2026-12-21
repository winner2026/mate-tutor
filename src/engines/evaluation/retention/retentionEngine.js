// Orquestador del Motor de Evaluación de Retención (Fase 6.1)
// No modifica los motores existentes (pedagogicalMemory, adaptiveReviewEngine, math).

import { CURRICULUM } from '../../../data/curriculum.js';
import { PI_CHAPTERS } from '../../../curriculum/piCalibration.js';
import { selectCompatibleExercises } from '../../ai/adaptive/exerciseRecommendationEngine.js';
import { ADAPTIVE_ACTIONS } from '../../ai/adaptive/adaptiveDecision.js';
import { computeDaysSince } from '../../ai/adaptive/spacedRepetition.js';
import { DEFAULT_RETENTION_POLICY } from './retentionPolicy.js';
import { getDueRetentionChecks } from './retentionScheduler.js';
import { evaluateRetentionResult } from './retentionEvaluator.js';
import {
  createInitialRetentionState,
  getCompetencyRetentionRecord,
  recordRetentionEvaluation
} from './retentionTracker.js';

/**
 * Devuelve las verificaciones de retención pendientes con un ejercicio compatible sugerido.
 */
export function planRetentionEvaluations({
  memory,
  retentionState = createInitialRetentionState(),
  curriculum = CURRICULUM,
  piChapters = PI_CHAPTERS,
  completedTopics = [],
  currentLevelId = null,
  nowIso = new Date().toISOString(),
  policy = DEFAULT_RETENTION_POLICY
} = {}) {
  const dueChecks = getDueRetentionChecks({ memory, retentionState, nowIso, policy });

  return dueChecks.map(check => {
    const selection = selectCompatibleExercises({
      competencyId: check.competencyId,
      recommendedAction: ADAPTIVE_ACTIONS.SPACED_RETRIEVAL,
      curriculum,
      piChapters,
      completedTopics,
      memory,
      currentLevelId
    });

    return {
      ...check,
      recommendedExerciseId: selection.recommendedExerciseId,
      alternativeExerciseIds: selection.alternativeExerciseIds
    };
  });
}

/**
 * Evalúa y registra el resultado de una verificación de retención sin alterar `memory`.
 */
export function evaluateRetentionAttempt({
  memory,
  retentionState = createInitialRetentionState(),
  competencyId,
  exerciseId = null,
  isCorrect,
  assisted = false,
  nowIso = new Date().toISOString(),
  policy = DEFAULT_RETENTION_POLICY
} = {}) {
  const conceptEntry = memory?.concepts?.[competencyId] || null;
  const prevRecord = getCompetencyRetentionRecord(retentionState, competencyId);
  const refDate = prevRecord.lastCheckedAt || conceptEntry?.lastDemonstratedAt || conceptEntry?.lastPracticedAt;
  const daysElapsed = computeDaysSince(refDate, nowIso);

  const evaluation = evaluateRetentionResult({
    competencyId,
    conceptEntry,
    isCorrect,
    assisted,
    daysElapsed,
    currentStageIndex: prevRecord.stageIndex,
    policy
  });

  const updatedRetentionState = recordRetentionEvaluation(retentionState, {
    competencyId,
    exerciseId,
    evaluation,
    daysElapsed,
    timestamp: nowIso
  });

  return {
    evaluation,
    updatedRetentionState,
    record: getCompetencyRetentionRecord(updatedRetentionState, competencyId)
  };
}
