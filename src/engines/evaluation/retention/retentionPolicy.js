// Políticas e intervalos configurables para Evaluación de Retención (Fase 6.1)

export const DEFAULT_RETENTION_POLICY = {
  // Escalera de intervalos en días tras consolidación o retención verificada
  intervalLadderDays: [3, 7, 14, 30],
  // Mínimo de respuestas correctas sin ayuda previas para habilitar evaluación de retención
  minPriorIndependentCorrect: 3,
  // Ventana de tolerancia (días) antes de considerar atrasada la verificación
  overdueGraceDays: 3
};

export const RETENTION_OUTCOMES = {
  RETAINED: 'RETAINED',
  ASSISTED_RECOVERY: 'ASSISTED_RECOVERY',
  FORGOTTEN: 'FORGOTTEN',
  NOT_ELIGIBLE: 'NOT_ELIGIBLE',
  INSUFFICIENT_EVIDENCE: 'INSUFFICIENT_EVIDENCE'
};

export function getNextIntervalDays(currentStageIndex, policy = DEFAULT_RETENTION_POLICY) {
  const ladder = Array.isArray(policy.intervalLadderDays) && policy.intervalLadderDays.length > 0
    ? policy.intervalLadderDays
    : DEFAULT_RETENTION_POLICY.intervalLadderDays;
  const idx = Math.max(0, Math.min(currentStageIndex, ladder.length - 1));
  return ladder[idx];
}
