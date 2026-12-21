// Clasificador de evidencia de transferencia matemática (Fase 6.2)

export const TRANSFER_RESULTS = {
  TRANSFERRED: 'TRANSFERRED',
  PARTIAL_TRANSFER: 'PARTIAL_TRANSFER',
  ASSISTED_TRANSFER: 'ASSISTED_TRANSFER',
  FAILED_TRANSFER: 'FAILED_TRANSFER',
  INSUFFICIENT_EVIDENCE: 'INSUFFICIENT_EVIDENCE'
};

export const TRANSFER_RECOMMENDED_ACTIONS = {
  ADVANCE_TO_HIGHER_TRANSFER: 'ADVANCE_TO_HIGHER_TRANSFER',
  REINFORCE_MISSING_COMPETENCY: 'REINFORCE_MISSING_COMPETENCY',
  RETRY_AUTONOMOUSLY: 'RETRY_AUTONOMOUSLY',
  REVIEW_CONCEPTUAL_FOUNDATION: 'REVIEW_CONCEPTUAL_FOUNDATION',
  GATHER_MORE_EVIDENCE: 'GATHER_MORE_EVIDENCE'
};

/**
 * Clasifica el resultado de una evaluación de transferencia sin mezclar
 * respuestas asistidas con transferencia autónoma demostrada.
 */
export function classifyTransferResult({
  validationResult,
  assisted = false,
  competenciesEvaluated = [],
  missingRequiredCompetencies = []
}) {
  if (!validationResult || typeof validationResult.valid !== 'boolean') {
    return {
      result: TRANSFER_RESULTS.INSUFFICIENT_EVIDENCE,
      competenciesDemonstrated: [],
      confidence: 0,
      recommendedNextAction: TRANSFER_RECOMMENDED_ACTIONS.GATHER_MORE_EVIDENCE
    };
  }

  // Si faltan competencias requeridas previas, no concluir transferencia completa
  if (missingRequiredCompetencies.length > 0 && validationResult.valid) {
    return {
      result: TRANSFER_RESULTS.PARTIAL_TRANSFER,
      competenciesDemonstrated: competenciesEvaluated.filter(c => !missingRequiredCompetencies.includes(c)),
      confidence: 0.5,
      recommendedNextAction: TRANSFER_RECOMMENDED_ACTIONS.REINFORCE_MISSING_COMPETENCY
    };
  }

  if (validationResult.valid) {
    if (assisted) {
      return {
        result: TRANSFER_RESULTS.ASSISTED_TRANSFER,
        competenciesDemonstrated: [],
        confidence: 0.65,
        recommendedNextAction: TRANSFER_RECOMMENDED_ACTIONS.RETRY_AUTONOMOUSLY
      };
    }

    return {
      result: TRANSFER_RESULTS.TRANSFERRED,
      competenciesDemonstrated: [...competenciesEvaluated],
      confidence: 0.9,
      recommendedNextAction: TRANSFER_RECOMMENDED_ACTIONS.ADVANCE_TO_HIGHER_TRANSFER
    };
  }

  // Respuesta inválida pero con demostración parcial (ej. factorizó bien pero perdió dominio o le faltó una raíz)
  if (
    validationResult.code === 'DOMAIN_RESTRICTION_LOST' ||
    validationResult.code === 'MISSING_SOLUTIONS'
  ) {
    const partialDemo = competenciesEvaluated.length > 1 ? [competenciesEvaluated[0]] : [];
    return {
      result: TRANSFER_RESULTS.PARTIAL_TRANSFER,
      competenciesDemonstrated: partialDemo,
      confidence: 0.7,
      recommendedNextAction: TRANSFER_RECOMMENDED_ACTIONS.REINFORCE_MISSING_COMPETENCY
    };
  }

  if (validationResult.code === 'SYNTAX_ERROR') {
    return {
      result: TRANSFER_RESULTS.INSUFFICIENT_EVIDENCE,
      competenciesDemonstrated: [],
      confidence: 0.2,
      recommendedNextAction: TRANSFER_RECOMMENDED_ACTIONS.GATHER_MORE_EVIDENCE
    };
  }

  return {
    result: TRANSFER_RESULTS.FAILED_TRANSFER,
    competenciesDemonstrated: [],
    confidence: 0.85,
    recommendedNextAction: TRANSFER_RECOMMENDED_ACTIONS.REVIEW_CONCEPTUAL_FOUNDATION
  };
}
