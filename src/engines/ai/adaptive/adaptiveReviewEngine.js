// Motor coordinador de Refuerzo Adaptativo Basado en Memoria Pedagógica (Fase 5.6)

import { CURRICULUM } from '../../../data/curriculum.js';
import { PI_CHAPTERS } from '../../../curriculum/piCalibration.js';
import { isValidMemoryObject } from '../memory/memoryMigration.js';
import { ADAPTIVE_ACTIONS, createAdaptiveDecision } from './adaptiveDecision.js';
import { calculateReviewCandidates } from './reviewPriorityCalculator.js';
import { selectCompatibleExercises } from './exerciseRecommendationEngine.js';

/**
 * Genera una recomendación pedagógica determinista basada en la memoria del estudiante
 * sin modificar el nivel curricular ni desbloquear contenidos automáticamente.
 */
export function recommendNextPractice({
  memory,
  curriculum = CURRICULUM,
  piChapters = PI_CHAPTERS,
  availableCompetencies = null,
  completedTopics = [],
  currentLevelId = null,
  currentTopicId = null,
  currentExerciseId = null,
  nowIso = new Date().toISOString(),
  config = {}
} = {}) {
  // Validar integridad de memoria
  const validMemory = isValidMemoryObject(memory);
  if (!validMemory) {
    return createAdaptiveDecision({
      recommendedAction: ADAPTIVE_ACTIONS.NO_RECOMMENDATION,
      reason: 'La memoria pedagógica es inválida o no está disponible.',
      decisionEvidence: { validMemory: false }
    });
  }

  const hasAnyConcepts = Object.keys(memory.concepts).length > 0;
  const hasAnyMisconceptions = Object.keys(memory.misconceptions).length > 0;

  // Construir lista de competencias disponibles solo si se proveyeron o si hay contexto de tema actual
  const defaultComps = Array.isArray(availableCompetencies)
    ? availableCompetencies
    : currentTopicId
    ? piChapters
        .filter(ch => ch.topicIds.includes(currentTopicId))
        .flatMap(ch => (ch.competencies || []).map(c => ({ id: c.name, name: c.name, topicIds: ch.topicIds })))
    : [];

  if (!hasAnyConcepts && !hasAnyMisconceptions && defaultComps.length === 0) {
    return createAdaptiveDecision({
      recommendedAction: ADAPTIVE_ACTIONS.NO_RECOMMENDATION,
      masteryState: 'NOT_ASSESSED',
      reason: 'Aún no hay evidencia pedagógica suficiente para emitir una recomendación.',
      decisionEvidence: { totalEvents: memory.learningEvents.length }
    });
  }

  const candidates = calculateReviewCandidates({
    memory,
    availableCompetencies: defaultComps,
    nowIso,
    priorityWeights: config.priorityWeights,
    spacedConfig: config.spacedConfig
  });

  if (candidates.length === 0) {
    return createAdaptiveDecision({
      recommendedAction: ADAPTIVE_ACTIONS.NO_RECOMMENDATION,
      reason: 'No se identificaron necesidades de refuerzo pendientes.',
      decisionEvidence: { candidatesEvaluated: 0 }
    });
  }

  const top = candidates[0];
  const selection = selectCompatibleExercises({
    competencyId: top.competencyId,
    recommendedAction: top.action,
    curriculum,
    piChapters,
    completedTopics,
    memory,
    currentLevelId,
    currentTopicId,
    currentExerciseId
  });

  const finalAction =
    !selection.recommendedExerciseId && top.requiresConceptualReview
      ? ADAPTIVE_ACTIONS.REVIEW_CONCEPT
      : top.action;

  return createAdaptiveDecision({
    recommendedAction: finalAction,
    conceptId: top.conceptId,
    competencyId: top.competencyId,
    priority: top.priority,
    reason: selection.recommendedExerciseId
      ? `${top.reason} ${selection.selectionReason}`
      : `${top.reason} ${selection.selectionReason}`,
    recommendedExerciseId: selection.recommendedExerciseId,
    alternativeExerciseIds: selection.alternativeExerciseIds,
    masteryState: top.masteryState,
    misconceptionStatus: top.misconceptionStatus,
    requiresConceptualReview: top.requiresConceptualReview,
    decisionEvidence: {
      ...top.evidence,
      blockedByPrereq: selection.blockedByPrereq,
      candidatesCount: candidates.length
    }
  });
}
