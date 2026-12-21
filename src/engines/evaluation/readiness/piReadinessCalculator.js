// Cálculo conservador y explicable de preparación por competencia y síntesis global (Fase 6.3)

import {
  READINESS_STATES,
  DIMENSION_STATUS,
  READINESS_ACTIONS,
  DEFAULT_READINESS_POLICY
} from './readinessPolicy.js';
import {
  evaluateMasteryDimension,
  evaluateRetentionDimension,
  evaluateTransferDimension
} from './readinessDimensionEvaluator.js';

export function computeCompetencyReadiness(evidence, policy = DEFAULT_READINESS_POLICY) {
  const cfg = { ...DEFAULT_READINESS_POLICY, ...policy };
  const mastery = evaluateMasteryDimension(evidence, cfg);
  const retention = evaluateRetentionDimension(evidence, cfg);
  const transfer = evaluateTransferDimension(evidence, cfg);

  const dims = [mastery.status, retention.status, transfer.status];
  const allNotAssessed = dims.every(s => s === DIMENSION_STATUS.NOT_ASSESSED);
  const anyNotAssessed = dims.some(s => s === DIMENSION_STATUS.NOT_ASSESSED);
  const anyWeak = dims.some(s => s === DIMENSION_STATUS.WEAK);

  const isStale =
    evidence.daysSinceLastEvidence !== null &&
    evidence.daysSinceLastEvidence >= cfg.staleEvidenceDays;

  const hasContradiction =
    mastery.status === DIMENSION_STATUS.SOLID &&
    (retention.status === DIMENSION_STATUS.WEAK || transfer.status === DIMENSION_STATUS.WEAK);

  const missingEvidence = [];
  if (mastery.status === DIMENSION_STATUS.NOT_ASSESSED) missingEvidence.push('Dominio conceptual sin evaluar');
  if (retention.status === DIMENSION_STATUS.NOT_ASSESSED) missingEvidence.push('Retención diferida sin evaluar');
  if (transfer.status === DIMENSION_STATUS.NOT_ASSESSED) missingEvidence.push('Transferencia sin evaluar');
  if (mastery.status === DIMENSION_STATUS.ASSISTED_ONLY) missingEvidence.push('Falta evidencia autónoma en dominio');
  if (retention.status === DIMENSION_STATUS.ASSISTED_ONLY) missingEvidence.push('Falta retención sin ayuda');
  if (transfer.status === DIMENSION_STATUS.ASSISTED_ONLY) missingEvidence.push('Falta transferencia sin ayuda');
  if (isStale) missingEvidence.push(`Evidencia antigua (${evidence.daysSinceLastEvidence} días)`);
  if (!evidence.availability?.hasCurriculumExercises && !evidence.availability?.hasTransferExercises) {
    missingEvidence.push('Sin ejercicios disponibles en el banco actual');
  }

  let state;
  let recommendedNextAction;
  let justification;
  let confidence = 0;

  if (allNotAssessed) {
    state = READINESS_STATES.NOT_ASSESSED;
    recommendedNextAction = READINESS_ACTIONS.DIAGNOSTIC_ASSESSMENT;
    justification = 'No existen observaciones registradas en dominio, retención ni transferencia.';
    confidence = 0;
  } else if (anyWeak || hasContradiction) {
    state = READINESS_STATES.AT_RISK;
    if (mastery.status === DIMENSION_STATUS.WEAK) {
      recommendedNextAction = READINESS_ACTIONS.CONCEPTUAL_RECOVERY;
      justification = 'Se detectaron dificultades en dominio conceptual o errores recurrentes activos.';
    } else if (retention.status === DIMENSION_STATUS.WEAK) {
      recommendedNextAction = READINESS_ACTIONS.SPACED_RETRIEVAL;
      justification = hasContradiction
        ? 'Datos contradictorios: dominio sólido previo pero fallo en retención diferida.'
        : 'La retención temporal mostró olvido tras el intervalo.';
    } else {
      recommendedNextAction = READINESS_ACTIONS.TRANSFER_PRACTICE;
      justification = hasContradiction
        ? 'Datos contradictorios: dominio sólido en ejercicios conocidos pero fallo al transferir.'
        : 'Dificultad para transferir el concepto a problemas distintos.';
    }
    confidence = 0.85;
  } else if (anyNotAssessed || isStale || dims.every(s => s === DIMENSION_STATUS.ASSISTED_ONLY || s === DIMENSION_STATUS.NOT_ASSESSED)) {
    state = READINESS_STATES.INSUFFICIENT_EVIDENCE;
    if (retention.status === DIMENSION_STATUS.NOT_ASSESSED && mastery.status === DIMENSION_STATUS.SOLID) {
      recommendedNextAction = READINESS_ACTIONS.SPACED_RETRIEVAL;
    } else if (transfer.status === DIMENSION_STATUS.NOT_ASSESSED && mastery.status === DIMENSION_STATUS.SOLID) {
      recommendedNextAction = READINESS_ACTIONS.TRANSFER_PRACTICE;
    } else {
      recommendedNextAction = READINESS_ACTIONS.DIAGNOSTIC_ASSESSMENT;
    }
    justification = `Evidencia incompleta para concluir preparación: ${missingEvidence.join('; ')}.`;
    confidence = 0.35;
  } else if (
    mastery.status === DIMENSION_STATUS.SOLID &&
    retention.status === DIMENSION_STATUS.SOLID &&
    transfer.status === DIMENSION_STATUS.SOLID
  ) {
    state = READINESS_STATES.READY;
    recommendedNextAction = READINESS_ACTIONS.PI_EXAM_PRACTICE;
    justification = 'Evidencia sólida y autónoma en dominio, retención diferida y transferencia.';
    confidence = 0.92;
  } else {
    state = READINESS_STATES.IN_PROGRESS;
    if (mastery.status !== DIMENSION_STATUS.SOLID) {
      recommendedNextAction = READINESS_ACTIONS.CONCEPTUAL_RECOVERY;
    } else if (retention.status !== DIMENSION_STATUS.SOLID) {
      recommendedNextAction = READINESS_ACTIONS.SPACED_RETRIEVAL;
    } else {
      recommendedNextAction = READINESS_ACTIONS.TRANSFER_PRACTICE;
    }
    justification = 'Todas las dimensiones tienen observaciones, pero al menos una requiere consolidación autónoma.';
    confidence = 0.72;
  }

  return {
    competencyId: evidence.competencyId,
    state,
    mastery,
    retention,
    transfer,
    availableEvidence: {
      daysSinceLastEvidence: evidence.daysSinceLastEvidence,
      isStale,
      hasContradiction,
      hasAvailableExercises: Boolean(evidence.availability?.hasCurriculumExercises || evidence.availability?.hasTransferExercises)
    },
    missingEvidence,
    justification,
    recommendedNextAction,
    confidence
  };
}

export function computeOverallReadiness(competencyResults = [], policy = DEFAULT_READINESS_POLICY) {
  const cfg = { ...DEFAULT_READINESS_POLICY, ...policy };
  const total = competencyResults.length;

  if (total === 0) {
    return {
      overallStatus: READINESS_STATES.NOT_ASSESSED,
      overallReadiness: {
        score: null,
        formula: '0.40*Dominio + 0.30*Retención + 0.30*Transferencia (requiere evidencia completa)',
        isDescriptiveOnly: true,
        note: 'Sin competencias evaluadas.'
      },
      confidence: 0
    };
  }

  const states = competencyResults.map(r => r.state);
  let overallStatus;

  if (states.every(s => s === READINESS_STATES.NOT_ASSESSED)) {
    overallStatus = READINESS_STATES.NOT_ASSESSED;
  } else if (states.some(s => s === READINESS_STATES.AT_RISK)) {
    overallStatus = READINESS_STATES.AT_RISK;
  } else if (states.some(s => s === READINESS_STATES.INSUFFICIENT_EVIDENCE || s === READINESS_STATES.NOT_ASSESSED)) {
    overallStatus = READINESS_STATES.INSUFFICIENT_EVIDENCE;
  } else if (states.some(s => s === READINESS_STATES.IN_PROGRESS)) {
    overallStatus = READINESS_STATES.IN_PROGRESS;
  } else {
    overallStatus = READINESS_STATES.READY;
  }

  // Calcular puntuación descriptiva SOLO para competencias con las 3 dimensiones medidas
  const fullyMeasured = competencyResults.filter(
    r => r.mastery.score !== null && r.retention.score !== null && r.transfer.score !== null
  );

  const w = cfg.descriptiveWeights;
  let score = null;
  if (fullyMeasured.length > 0 && fullyMeasured.length === total) {
    const sum = fullyMeasured.reduce((acc, r) => {
      return acc + (r.mastery.score * w.mastery + r.retention.score * w.retention + r.transfer.score * w.transfer) * 100;
    }, 0);
    score = Math.round(sum / fullyMeasured.length);
  }

  const avgConfidence = Number(
    (competencyResults.reduce((a, r) => a + r.confidence, 0) / total).toFixed(2)
  );

  return {
    overallStatus,
    overallReadiness: {
      score,
      formula: `${w.mastery}*Dominio + ${w.retention}*Retención + ${w.transfer}*Transferencia`,
      isDescriptiveOnly: true,
      note: score === null
        ? 'No se calcula puntuación global porque existen competencias sin evidencia en las 3 dimensiones.'
        : 'Indicador descriptivo basado en evidencia completa; no representa probabilidad de aprobar la PI.'
    },
    confidence: avgConfidence
  };
}
