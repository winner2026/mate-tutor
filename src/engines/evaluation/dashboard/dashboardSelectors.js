// Selectores puros para el Panel de Evolución (Fase 6.4)

import { READINESS_STATES } from '../readiness/readinessPolicy.js';
import { ADAPTIVE_ACTIONS } from '../../ai/adaptive/adaptiveDecision.js';

export function selectPrimaryOrientation(readinessReport, adaptiveDecision) {
  if (
    adaptiveDecision &&
    adaptiveDecision.recommendedAction !== ADAPTIVE_ACTIONS.NO_RECOMMENDATION &&
    (adaptiveDecision.recommendedExerciseId || adaptiveDecision.competencyId)
  ) {
    return {
      hasRecommendation: true,
      source: 'ADAPTIVE_ENGINE',
      action: adaptiveDecision.recommendedAction,
      competencyId: adaptiveDecision.competencyId,
      exerciseId: adaptiveDecision.recommendedExerciseId || null,
      reason: adaptiveDecision.reason
    };
  }

  const firstAction = readinessReport?.recommendedActions?.[0];
  if (firstAction) {
    return {
      hasRecommendation: true,
      source: 'PI_READINESS',
      action: firstAction.action,
      competencyId: firstAction.competencyId,
      exerciseId: null,
      reason: firstAction.justification
    };
  }

  return {
    hasRecommendation: false,
    source: 'NONE',
    action: 'NONE',
    competencyId: null,
    exerciseId: null,
    reason: 'Realiza ejercicios prácticos para generar tu primera recomendación personalizada.'
  };
}

export function selectDimensionsSummary(readinessReport) {
  const results = readinessReport?.competencyResults || [];
  const total = results.length;

  const countSolid = (dimKey) => results.filter(r => r[dimKey]?.status === 'SOLID').length;
  const countAssessed = (dimKey) => results.filter(r => r[dimKey]?.status && r[dimKey].status !== 'NOT_ASSESSED').length;

  return {
    mastery: {
      label: 'Dominio Conceptual',
      assessedCount: countAssessed('mastery'),
      solidCount: countSolid('mastery'),
      total
    },
    retention: {
      label: 'Retención Temporal',
      assessedCount: countAssessed('retention'),
      solidCount: countSolid('retention'),
      total
    },
    transfer: {
      label: 'Transferencia Matemática',
      assessedCount: countAssessed('transfer'),
      solidCount: countSolid('transfer'),
      total
    },
    coverage: {
      label: 'Cobertura de Evidencia',
      assessedCompetencies: readinessReport?.evidenceCoverage?.assessedCompetencies || 0,
      fullyEvaluatedCompetencies: readinessReport?.evidenceCoverage?.fullyEvaluatedCompetencies || 0,
      total
    }
  };
}

export function hasAnyReadinessEvidence(readinessReport) {
  return readinessReport?.overallStatus !== READINESS_STATES.NOT_ASSESSED;
}
