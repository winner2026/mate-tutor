// Evaluador independiente de las tres dimensiones: Dominio, Retención y Transferencia (Fase 6.3)

import { DIMENSION_STATUS, DEFAULT_READINESS_POLICY } from './readinessPolicy.js';

export function evaluateMasteryDimension(evidence, policy = DEFAULT_READINESS_POLICY) {
  const entry = evidence?.conceptEntry;
  const hasRecurring = (evidence?.misconceptions || []).some(m => m.status === 'RECURRING');

  if (!entry || (entry.attempts || 0) === 0 && entry.status === 'NOT_ASSESSED') {
    return {
      status: DIMENSION_STATUS.NOT_ASSESSED,
      autonomousCount: 0,
      assistedCount: 0,
      distinctExercises: 0,
      hasRecurringError: hasRecurring,
      score: null
    };
  }

  const autonomousCount = entry.independentCorrectCount || 0;
  const assistedCount = entry.assistedCorrectCount || 0;
  const distinctExercises = Array.isArray(entry.independentExerciseIds) ? entry.independentExerciseIds.length : 0;

  if (entry.status === 'NEEDS_REVIEW' || hasRecurring) {
    return {
      status: DIMENSION_STATUS.WEAK,
      autonomousCount,
      assistedCount,
      distinctExercises,
      hasRecurringError: hasRecurring,
      score: 0.25
    };
  }

  if (
    entry.status === 'CONSOLIDATED' &&
    autonomousCount >= policy.minIndependentMasteryAttempts &&
    distinctExercises >= policy.minDistinctExercises
  ) {
    return {
      status: DIMENSION_STATUS.SOLID,
      autonomousCount,
      assistedCount,
      distinctExercises,
      hasRecurringError: false,
      score: 1
    };
  }

  // Si solo tiene aciertos asistidos o pocos intentos autónomos
  if (autonomousCount === 0 && assistedCount > 0) {
    return {
      status: DIMENSION_STATUS.ASSISTED_ONLY,
      autonomousCount,
      assistedCount,
      distinctExercises,
      hasRecurringError: false,
      score: 0.35
    };
  }

  return {
    status: DIMENSION_STATUS.DEVELOPING,
    autonomousCount,
    assistedCount,
    distinctExercises,
    hasRecurringError: false,
    score: 0.55
  };
}

export function evaluateRetentionDimension(evidence, policy = DEFAULT_READINESS_POLICY) {
  const rec = evidence?.retentionRecord;
  if (!rec || (rec.checksTotal || 0) < policy.minRetentionChecks) {
    return {
      status: DIMENSION_STATUS.NOT_ASSESSED,
      checksTotal: rec?.checksTotal || 0,
      autonomyRate: null,
      lastOutcome: null,
      score: null
    };
  }

  if (rec.lastOutcome === 'FORGOTTEN' || (rec.forgottenCount || 0) > (rec.retainedCount || 0)) {
    return {
      status: DIMENSION_STATUS.WEAK,
      checksTotal: rec.checksTotal,
      autonomyRate: rec.autonomyRate ?? 0,
      lastOutcome: rec.lastOutcome,
      score: 0.2
    };
  }

  if (rec.lastOutcome === 'ASSISTED_RECOVERY' && (rec.retainedCount || 0) === 0) {
    return {
      status: DIMENSION_STATUS.ASSISTED_ONLY,
      checksTotal: rec.checksTotal,
      autonomyRate: rec.autonomyRate ?? 0,
      lastOutcome: rec.lastOutcome,
      score: 0.45
    };
  }

  if (rec.lastOutcome === 'RETAINED' && (rec.autonomyRate ?? 0) >= 60) {
    return {
      status: DIMENSION_STATUS.SOLID,
      checksTotal: rec.checksTotal,
      autonomyRate: rec.autonomyRate,
      lastOutcome: rec.lastOutcome,
      score: 1
    };
  }

  return {
    status: DIMENSION_STATUS.DEVELOPING,
    checksTotal: rec.checksTotal,
    autonomyRate: rec.autonomyRate ?? 0,
    lastOutcome: rec.lastOutcome,
    score: 0.6
  };
}

export function evaluateTransferDimension(evidence, policy = DEFAULT_READINESS_POLICY) {
  const records = evidence?.transferRecords || [];
  const validRecords = records.filter(r => r.result !== 'INSUFFICIENT_EVIDENCE');

  if (validRecords.length < policy.minTransferChecks) {
    return {
      status: DIMENSION_STATUS.NOT_ASSESSED,
      totalChecks: validRecords.length,
      autonomousTransferred: 0,
      assistedOnly: false,
      score: null
    };
  }

  const autonomousTransferred = validRecords.filter(r => r.result === 'TRANSFERRED').length;
  const partialCount = validRecords.filter(r => r.result === 'PARTIAL_TRANSFER').length;
  const assistedCount = validRecords.filter(r => r.result === 'ASSISTED_TRANSFER').length;
  const failedCount = validRecords.filter(r => r.result === 'FAILED_TRANSFER').length;

  const last = validRecords[validRecords.length - 1];

  if (last.result === 'FAILED_TRANSFER' || (failedCount > autonomousTransferred && autonomousTransferred === 0)) {
    return {
      status: DIMENSION_STATUS.WEAK,
      totalChecks: validRecords.length,
      autonomousTransferred,
      assistedOnly: false,
      score: 0.2
    };
  }

  if (autonomousTransferred === 0 && assistedCount > 0 && partialCount === 0) {
    return {
      status: DIMENSION_STATUS.ASSISTED_ONLY,
      totalChecks: validRecords.length,
      autonomousTransferred: 0,
      assistedOnly: true,
      score: 0.4
    };
  }

  if (autonomousTransferred >= 1 && last.result === 'TRANSFERRED') {
    return {
      status: DIMENSION_STATUS.SOLID,
      totalChecks: validRecords.length,
      autonomousTransferred,
      assistedOnly: false,
      score: 1
    };
  }

  return {
    status: DIMENSION_STATUS.PARTIAL,
    totalChecks: validRecords.length,
    autonomousTransferred,
    assistedOnly: false,
    score: 0.55
  };
}
