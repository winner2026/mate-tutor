// Seguimiento del dominio conceptual por competencia (Fase 5.5)

export const MASTERY_STATES = {
  NOT_ASSESSED: 'NOT_ASSESSED',
  DEVELOPING: 'DEVELOPING',
  CONSOLIDATED: 'CONSOLIDATED',
  NEEDS_REVIEW: 'NEEDS_REVIEW'
};

export const DEFAULT_MASTERY_THRESHOLDS = {
  minIndependentCorrect: 3,
  minDistinctExercises: 2,
  requireVariant: true,
  reviewTriggerErrors: 2
};

function createEmptyConceptEntry() {
  return {
    status: MASTERY_STATES.NOT_ASSESSED,
    attempts: 0,
    correctAttempts: 0,
    independentCorrectCount: 0,
    assistedCorrectCount: 0,
    independentExerciseIds: [],
    variantSolved: false,
    errorsSinceConsolidation: 0,
    recurringErrors: [],
    lastPracticedAt: null,
    lastDemonstratedAt: null,
    evidenceLog: []
  };
}

/**
 * Actualiza el estado de dominio de una competencia a partir de un evento validado.
 */
export function updateConceptMastery(
  concepts = {},
  {
    competencyId,
    isCorrect,
    assisted = false,
    exerciseId = null,
    isVariant = false,
    misconceptionId = null,
    timestamp = null
  },
  thresholds = DEFAULT_MASTERY_THRESHOLDS
) {
  if (!competencyId) return concepts;

  const cfg = { ...DEFAULT_MASTERY_THRESHOLDS, ...thresholds };
  const ts = timestamp || new Date().toISOString();
  const prev = concepts[competencyId] || createEmptyConceptEntry();

  const attempts = prev.attempts + 1;
  let correctAttempts = prev.correctAttempts;
  let independentCorrectCount = prev.independentCorrectCount;
  let assistedCorrectCount = prev.assistedCorrectCount;
  let independentExerciseIds = [...prev.independentExerciseIds];
  let variantSolved = prev.variantSolved;
  let errorsSinceConsolidation = prev.errorsSinceConsolidation;
  let recurringErrors = [...prev.recurringErrors];
  let lastDemonstratedAt = prev.lastDemonstratedAt;
  let nextStatus = prev.status === MASTERY_STATES.NOT_ASSESSED ? MASTERY_STATES.DEVELOPING : prev.status;
  const evidenceLog = [...prev.evidenceLog];

  if (isCorrect) {
    correctAttempts += 1;
    if (assisted) {
      // Respuesta correcta tras ayuda cuenta como progreso, nunca como dominio independiente
      assistedCorrectCount += 1;
      if (nextStatus === MASTERY_STATES.NOT_ASSESSED) {
        nextStatus = MASTERY_STATES.DEVELOPING;
      }
    } else {
      independentCorrectCount += 1;
      errorsSinceConsolidation = 0;
      if (exerciseId && !independentExerciseIds.includes(exerciseId)) {
        independentExerciseIds.push(exerciseId);
      }
      if (isVariant) {
        variantSolved = true;
      }
      lastDemonstratedAt = ts;

      const meetsIndependent = independentCorrectCount >= cfg.minIndependentCorrect;
      const meetsDistinct = independentExerciseIds.length >= cfg.minDistinctExercises;
      const meetsVariant = !cfg.requireVariant || variantSolved;

      if (meetsIndependent && meetsDistinct && meetsVariant && nextStatus !== MASTERY_STATES.CONSOLIDATED) {
        const fromStatus = nextStatus;
        nextStatus = MASTERY_STATES.CONSOLIDATED;
        evidenceLog.push({
          timestamp: ts,
          fromStatus,
          toStatus: nextStatus,
          reason: `Cumplidos umbrales: ${independentCorrectCount} aciertos sin ayuda en ${independentExerciseIds.length} ejercicios distintos (variante=${variantSolved}).`
        });
      }
    }
  } else {
    if (misconceptionId && !recurringErrors.includes(misconceptionId)) {
      recurringErrors.push(misconceptionId);
    }

    if (prev.status === MASTERY_STATES.CONSOLIDATED) {
      errorsSinceConsolidation += 1;
      if (errorsSinceConsolidation >= cfg.reviewTriggerErrors) {
        nextStatus = MASTERY_STATES.NEEDS_REVIEW;
        evidenceLog.push({
          timestamp: ts,
          fromStatus: MASTERY_STATES.CONSOLIDATED,
          toStatus: MASTERY_STATES.NEEDS_REVIEW,
          reason: `Nuevas dificultades detectadas (${errorsSinceConsolidation} errores posteriores a la consolidación).`
        });
      }
    }
  }

  return {
    ...concepts,
    [competencyId]: {
      ...prev,
      status: nextStatus,
      attempts,
      correctAttempts,
      independentCorrectCount,
      assistedCorrectCount,
      independentExerciseIds,
      variantSolved,
      errorsSinceConsolidation,
      recurringErrors,
      lastPracticedAt: ts,
      lastDemonstratedAt,
      evidenceLog: evidenceLog.slice(-20)
    }
  };
}
