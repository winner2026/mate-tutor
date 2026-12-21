// Evaluador determinista de resultados de retención y autonomía (Fase 6.1)

import { RETENTION_OUTCOMES, DEFAULT_RETENTION_POLICY, getNextIntervalDays } from './retentionPolicy.js';

/**
 * Evalúa una actividad de verificación de retención separando:
 * - Retención (acierto tras el intervalo)
 * - Autonomía (resolución sin pistas ni asistencia)
 */
export function evaluateRetentionResult({
  competencyId,
  conceptEntry,
  isCorrect,
  assisted = false,
  daysElapsed = null,
  currentStageIndex = 0,
  policy = DEFAULT_RETENTION_POLICY
} = {}) {
  const cfg = { ...DEFAULT_RETENTION_POLICY, ...policy };

  if (!competencyId || !conceptEntry || typeof isCorrect !== 'boolean') {
    return {
      outcome: RETENTION_OUTCOMES.INSUFFICIENT_EVIDENCE,
      retained: false,
      autonomous: false,
      nextStageIndex: currentStageIndex,
      nextIntervalDays: getNextIntervalDays(currentStageIndex, cfg),
      recommendsNeedsReview: false,
      reason: 'Datos insuficientes para evaluar retención.'
    };
  }

  if (conceptEntry.status !== 'CONSOLIDATED') {
    return {
      outcome: RETENTION_OUTCOMES.NOT_ELIGIBLE,
      retained: false,
      autonomous: false,
      nextStageIndex: currentStageIndex,
      nextIntervalDays: getNextIntervalDays(currentStageIndex, cfg),
      recommendsNeedsReview: false,
      reason: `La competencia "${competencyId}" no está consolidada (estado actual: ${conceptEntry.status}).`
    };
  }

  if (isCorrect && !assisted) {
    const maxIdx = cfg.intervalLadderDays.length - 1;
    const nextStageIndex = Math.min(maxIdx, currentStageIndex + 1);
    return {
      outcome: RETENTION_OUTCOMES.RETAINED,
      retained: true,
      autonomous: true,
      nextStageIndex,
      nextIntervalDays: getNextIntervalDays(nextStageIndex, cfg),
      recommendsNeedsReview: false,
      reason: `Retención autónoma demostrada tras ${daysElapsed ?? '?'} días sin ayuda.`
    };
  }

  if (isCorrect && assisted) {
    // Acertar con pista/ayuda es recuperación asistida, NO retención autónoma
    return {
      outcome: RETENTION_OUTCOMES.ASSISTED_RECOVERY,
      retained: false,
      autonomous: false,
      nextStageIndex: currentStageIndex,
      nextIntervalDays: getNextIntervalDays(currentStageIndex, cfg),
      recommendsNeedsReview: false,
      reason: 'Resolvió tras recibir ayuda; se requiere nueva verificación sin pistas para confirmar retención.'
    };
  }

  // Incorrecto -> olvido / deterioro de retención
  return {
    outcome: RETENTION_OUTCOMES.FORGOTTEN,
    retained: false,
    autonomous: false,
    nextStageIndex: 0,
    nextIntervalDays: getNextIntervalDays(0, cfg),
    recommendsNeedsReview: true,
    reason: `No se demostró retención tras ${daysElapsed ?? '?'} días; se recomienda repaso (NEEDS_REVIEW).`
  };
}
