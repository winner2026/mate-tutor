// Contrato de decisiones y prioridades configurables del Motor de Refuerzo Adaptativo (Fase 5.6)

export const ADAPTIVE_ACTIONS = {
  REVIEW_CONCEPT: 'REVIEW_CONCEPT',
  PRACTICE_CONCEPT: 'PRACTICE_CONCEPT',
  RETRY_WITH_VARIATION: 'RETRY_WITH_VARIATION',
  SPACED_RETRIEVAL: 'SPACED_RETRIEVAL',
  ADVANCE_TO_TRANSFER: 'ADVANCE_TO_TRANSFER',
  NO_RECOMMENDATION: 'NO_RECOMMENDATION'
};

export const DEFAULT_PRIORITY_WEIGHTS = {
  NEEDS_REVIEW: 1000,
  RECURRING: 800,
  DEVELOPING: 600,
  NOT_ASSESSED: 400,
  CONSOLIDATED: 200
};

export function createAdaptiveDecision({
  recommendedAction = ADAPTIVE_ACTIONS.NO_RECOMMENDATION,
  conceptId = null,
  competencyId = null,
  priority = 0,
  reason = '',
  recommendedExerciseId = null,
  alternativeExerciseIds = [],
  masteryState = null,
  misconceptionStatus = null,
  requiresConceptualReview = false,
  decisionEvidence = {}
} = {}) {
  return {
    recommendedAction,
    conceptId,
    competencyId,
    priority,
    reason,
    recommendedExerciseId,
    alternativeExerciseIds,
    masteryState,
    misconceptionStatus,
    requiresConceptualReview: Boolean(requiresConceptualReview),
    decisionEvidence
  };
}
