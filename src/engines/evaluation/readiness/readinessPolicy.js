// Políticas, estados y criterios explícitos del Índice de Preparación PI (Fase 6.3)

export const READINESS_STATES = {
  NOT_ASSESSED: 'NOT_ASSESSED',
  INSUFFICIENT_EVIDENCE: 'INSUFFICIENT_EVIDENCE',
  IN_PROGRESS: 'IN_PROGRESS',
  AT_RISK: 'AT_RISK',
  READY: 'READY'
};

export const DIMENSION_STATUS = {
  SOLID: 'SOLID',
  DEVELOPING: 'DEVELOPING',
  PARTIAL: 'PARTIAL',
  ASSISTED_ONLY: 'ASSISTED_ONLY',
  WEAK: 'WEAK',
  NOT_ASSESSED: 'NOT_ASSESSED'
};

export const READINESS_ACTIONS = {
  CONCEPTUAL_RECOVERY: 'CONCEPTUAL_RECOVERY',
  SPACED_RETRIEVAL: 'SPACED_RETRIEVAL',
  TRANSFER_PRACTICE: 'TRANSFER_PRACTICE',
  DIAGNOSTIC_ASSESSMENT: 'DIAGNOSTIC_ASSESSMENT',
  PI_EXAM_PRACTICE: 'PI_EXAM_PRACTICE'
};

export const DEFAULT_READINESS_POLICY = {
  minIndependentMasteryAttempts: 3,
  minDistinctExercises: 2,
  minRetentionChecks: 1,
  minTransferChecks: 1,
  staleEvidenceDays: 30,
  // Pesos descriptivos (no representan probabilidad de aprobar la PI ni pesos oficiales de examen)
  descriptiveWeights: {
    mastery: 0.40,
    retention: 0.30,
    transfer: 0.30
  }
};
