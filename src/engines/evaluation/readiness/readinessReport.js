// Generador de síntesis y brechas críticas del Índice de Preparación PI (Fase 6.3)

import { READINESS_STATES } from './readinessPolicy.js';

export function buildReadinessReport({
  studentId,
  overall,
  competencyResults,
  generatedAt
}) {
  const total = competencyResults.length;
  const assessedCount = competencyResults.filter(r => r.state !== READINESS_STATES.NOT_ASSESSED).length;
  const fullyEvaluatedCount = competencyResults.filter(
    r => r.mastery.score !== null && r.retention.score !== null && r.transfer.score !== null
  ).length;

  const criticalGaps = competencyResults
    .filter(r => r.state === READINESS_STATES.AT_RISK)
    .map(r => ({
      competencyId: r.competencyId,
      justification: r.justification,
      recommendedNextAction: r.recommendedNextAction
    }));

  const recommendedActions = competencyResults
    .filter(r => r.state !== READINESS_STATES.READY)
    .map(r => ({
      competencyId: r.competencyId,
      state: r.state,
      action: r.recommendedNextAction,
      justification: r.justification
    }));

  const dimensionResults = {
    masterySolid: competencyResults.filter(r => r.mastery.status === 'SOLID').map(r => r.competencyId),
    retentionSolid: competencyResults.filter(r => r.retention.status === 'SOLID').map(r => r.competencyId),
    transferSolid: competencyResults.filter(r => r.transfer.status === 'SOLID').map(r => r.competencyId)
  };

  const evidenceCoverage = {
    totalCompetencies: total,
    assessedCompetencies: assessedCount,
    fullyEvaluatedCompetencies: fullyEvaluatedCount,
    coverageRatio: total > 0 ? Number((fullyEvaluatedCount / total).toFixed(2)) : 0
  };

  return {
    studentId,
    overallReadiness: overall.overallReadiness,
    overallStatus: overall.overallStatus,
    competencyResults,
    dimensionResults,
    evidenceCoverage,
    criticalGaps,
    recommendedActions,
    confidence: overall.confidence,
    generatedAt
  };
}
