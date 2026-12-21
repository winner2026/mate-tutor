// Funciones puras para métricas empíricas con denominadores explícitos (Fase 7.0)
// Separan intentos independientes de asistidos y distinguen ausencia de evidencia de fracaso.

import { ANALYTICS_EVENT_TYPES, ASSISTANCE_LEVELS, ASSESSMENT_MODES } from './learningEventRegistry.js';

function makeRateResult(numerator, denominator, extra = {}) {
  if (denominator <= 0) {
    return { rate: null, numerator: 0, denominator: 0, hasEvidence: false, ...extra };
  }
  return {
    rate: Math.round((numerator / denominator) * 100),
    numerator,
    denominator,
    hasEvidence: true,
    ...extra
  };
}

function countUniqueExercises(events = []) {
  const ids = new Set();
  for (const e of events) {
    if (e?.exerciseId) ids.add(e.exerciseId);
  }
  return ids.size;
}

/**
 * Precisión de resolución independiente (assistanceLevel === 'NONE').
 */
export function computeIndependentAccuracy(events = []) {
  const attempts = (events || []).filter(
    e =>
      e.eventType === ANALYTICS_EVENT_TYPES.EXERCISE_ATTEMPTED &&
      e.assistanceLevel === ASSISTANCE_LEVELS.NONE &&
      (e.result === 'CORRECT' || e.result === 'INCORRECT')
  );
  const correct = attempts.filter(e => e.result === 'CORRECT').length;
  return makeRateResult(correct, attempts.length, {
    uniqueExercisesCount: countUniqueExercises(attempts)
  });
}

/**
 * Precisión con asistencia (HINT / SOCRATIC_DIALOGUE / SOLUTION_REVEALED).
 */
export function computeAssistedAccuracy(events = []) {
  const attempts = (events || []).filter(
    e =>
      e.eventType === ANALYTICS_EVENT_TYPES.EXERCISE_ATTEMPTED &&
      e.assistanceLevel !== ASSISTANCE_LEVELS.NONE &&
      (e.result === 'CORRECT' || e.result === 'INCORRECT')
  );
  const correct = attempts.filter(e => e.result === 'CORRECT').length;
  return makeRateResult(correct, attempts.length, {
    uniqueExercisesCount: countUniqueExercises(attempts)
  });
}

/**
 * Evolución descriptiva entre Pretest y Postest.
 */
export function computePrePostGain(assessments = []) {
  const sorted = [...(assessments || [])].sort(
    (a, b) => Date.parse(a?.timestamp || 0) - Date.parse(b?.timestamp || 0)
  );
  const pretests = sorted.filter(a => a.mode === ASSESSMENT_MODES.PRETEST);
  const posttests = sorted.filter(a => a.mode === ASSESSMENT_MODES.POSTTEST);

  if (pretests.length === 0 || posttests.length === 0) {
    return {
      hasEvidence: false,
      preScorePct: pretests.length > 0 ? pretests[pretests.length - 1].scorePct : null,
      postScorePct: posttests.length > 0 ? posttests[posttests.length - 1].scorePct : null,
      absoluteGainPct: null,
      isComparable: false,
      comparabilityWarning: 'Falta pretest o postest.',
      note: 'Se requiere al menos un pretest y un postest para calcular ganancia.'
    };
  }

  const pre = pretests[0]; // primer diagnóstico inicial por orden temporal
  const post = posttests[posttests.length - 1]; // evaluación final más reciente por orden temporal

  const sameDifficulty = pre.difficulty === post.difficulty;
  const sameScale = pre.maxScore === post.maxScore;
  const sameCompetencySet =
    Array.isArray(pre.competenciesEvaluated) &&
    Array.isArray(post.competenciesEvaluated) &&
    pre.competenciesEvaluated.length > 0 &&
    pre.competenciesEvaluated.length === post.competenciesEvaluated.length;
  const isComparable = Boolean(sameDifficulty && sameScale && sameCompetencySet);

  return {
    hasEvidence: true,
    preScorePct: pre.scorePct,
    postScorePct: post.scorePct,
    absoluteGainPct: post.scorePct - pre.scorePct,
    isComparable,
    comparabilityWarning: isComparable
      ? null
      : `Instrumentos no equivalentes (${pre.instrumentVersion || 'pre'} [${pre.maxScore}p] vs ${post.instrumentVersion || 'post'} [${post.maxScore}p]).`,
    note: 'Indicador descriptivo de variación entre evaluaciones; no demuestra causalidad por sí solo.'
  };
}

/**
 * Cantidad de competencias consolidadas según memoria pedagógica o eventos.
 */
export function computeConsolidatedCompetenciesCount(memory = null) {
  const concepts = memory?.concepts && typeof memory.concepts === 'object' ? memory.concepts : {};
  const entries = Object.values(concepts);
  const consolidated = entries.filter(c => c && c.status === 'CONSOLIDATED').length;
  return {
    count: consolidated,
    assessedCount: entries.filter(c => c && c.status !== 'NOT_ASSESSED').length,
    hasEvidence: entries.length > 0
  };
}

/**
 * Tasa de retención y tasa de autonomía desde retentionState.
 */
export function computeRetentionMetrics(retentionState = null) {
  const records = Object.values(retentionState?.byCompetency || {});
  let totalChecks = 0;
  let retainedOrRecovered = 0;
  let autonomousRetained = 0;

  for (const r of records) {
    totalChecks += r.checksTotal || 0;
    retainedOrRecovered += (r.retainedCount || 0) + (r.assistedRecoveryCount || 0);
    autonomousRetained += r.retainedCount || 0;
  }

  return {
    retentionRate: makeRateResult(retainedOrRecovered, totalChecks),
    autonomyRate: makeRateResult(autonomousRetained, totalChecks)
  };
}

/**
 * Tasa de transferencia autónoma desde transferStore.
 */
export function computeTransferMetrics(transferStore = null, studentId = 'local-student') {
  const records = (transferStore?.byStudentId?.[studentId]?.records || []).filter(
    r => r.result !== 'INSUFFICIENT_EVIDENCE'
  );
  const transferred = records.filter(r => r.result === 'TRANSFERRED').length;
  return makeRateResult(transferred, records.length);
}

/**
 * Cobertura de evidencia desde readinessReport.
 */
export function computeEvidenceCoverage(readinessReport = null) {
  const cov = readinessReport?.evidenceCoverage;
  if (!cov || !cov.totalCompetencies) {
    return { rate: null, numerator: 0, denominator: 0, hasEvidence: false };
  }
  return makeRateResult(cov.fullyEvaluatedCompetencies || 0, cov.totalCompetencies);
}

export function computeStudentAnalyticsReport({
  studentId = 'local-student',
  analyticsSnapshot = null,
  memory = null,
  retentionState = null,
  transferStore = null,
  readinessReport = null
} = {}) {
  const events = analyticsSnapshot?.events || [];
  const assessments = analyticsSnapshot?.assessments || [];
  const retention = computeRetentionMetrics(retentionState);

  const truncatedEventsCount = analyticsSnapshot?.truncatedEventsCount || 0;

  return {
    studentId,
    independentAccuracy: computeIndependentAccuracy(events),
    assistedAccuracy: computeAssistedAccuracy(events),
    prePostGain: computePrePostGain(assessments),
    consolidatedCompetencies: computeConsolidatedCompetenciesCount(memory),
    retentionRate: retention.retentionRate,
    autonomyRate: retention.autonomyRate,
    transferRate: computeTransferMetrics(transferStore, studentId),
    evidenceCoverage: computeEvidenceCoverage(readinessReport),
    totalEventsRecorded: events.length,
    totalAssessmentsRecorded: assessments.length,
    dataIntegrity: {
      truncatedEventsCount,
      isTruncated: truncatedEventsCount > 0
    }
  };
}
