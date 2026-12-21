// Registro de evaluaciones de retención por competencia (Fase 6.1)
// Independiente de fing_pedagogical_memory_v1.

import { RETENTION_OUTCOMES } from './retentionPolicy.js';

export function createInitialRetentionState() {
  return {
    byCompetency: {}
  };
}

export function getCompetencyRetentionRecord(retentionState, competencyId) {
  return (
    retentionState?.byCompetency?.[competencyId] || {
      stageIndex: 0,
      checksTotal: 0,
      retainedCount: 0,
      assistedRecoveryCount: 0,
      forgottenCount: 0,
      lastCheckedAt: null,
      lastOutcome: null,
      retentionRate: null,
      autonomyRate: null,
      history: []
    }
  );
}

export function recordRetentionEvaluation(
  retentionState,
  {
    competencyId,
    exerciseId = null,
    evaluation,
    daysElapsed = null,
    timestamp = new Date().toISOString()
  }
) {
  if (!competencyId || !evaluation) return retentionState;
  if (
    evaluation.outcome === RETENTION_OUTCOMES.NOT_ELIGIBLE ||
    evaluation.outcome === RETENTION_OUTCOMES.INSUFFICIENT_EVIDENCE
  ) {
    return retentionState;
  }

  const prev = getCompetencyRetentionRecord(retentionState, competencyId);
  const checksTotal = prev.checksTotal + 1;
  const retainedCount = prev.retainedCount + (evaluation.outcome === RETENTION_OUTCOMES.RETAINED ? 1 : 0);
  const assistedRecoveryCount =
    prev.assistedRecoveryCount + (evaluation.outcome === RETENTION_OUTCOMES.ASSISTED_RECOVERY ? 1 : 0);
  const forgottenCount = prev.forgottenCount + (evaluation.outcome === RETENTION_OUTCOMES.FORGOTTEN ? 1 : 0);

  const retentionRate = Math.round(((retainedCount + assistedRecoveryCount) / checksTotal) * 100);
  const autonomyRate = Math.round((retainedCount / checksTotal) * 100);

  const history = [
    ...prev.history,
    {
      timestamp,
      exerciseId,
      outcome: evaluation.outcome,
      retained: evaluation.retained,
      autonomous: evaluation.autonomous,
      daysElapsed
    }
  ].slice(-30);

  return {
    ...retentionState,
    byCompetency: {
      ...(retentionState?.byCompetency || {}),
      [competencyId]: {
        stageIndex: evaluation.nextStageIndex,
        checksTotal,
        retainedCount,
        assistedRecoveryCount,
        forgottenCount,
        lastCheckedAt: timestamp,
        lastOutcome: evaluation.outcome,
        retentionRate,
        autonomyRate,
        history
      }
    }
  };
}
