// ViewModel accesible y explicable para StudentEvolutionDashboard (Fase 6.4)

import { READINESS_STATES } from '../readiness/readinessPolicy.js';
import { loadDashboardEvaluation } from './dashboardDataAdapter.js';
import {
  selectPrimaryOrientation,
  selectDimensionsSummary,
  hasAnyReadinessEvidence
} from './dashboardSelectors.js';

export const STATE_META = {
  [READINESS_STATES.READY]: {
    badge: 'READY',
    label: 'Preparado (Evidencia sólida)',
    description: 'Evidencia autónoma en dominio, retención y transferencia.',
    color: '#34D399',
    bg: 'rgba(16, 185, 129, 0.16)',
    symbol: '✓'
  },
  [READINESS_STATES.IN_PROGRESS]: {
    badge: 'IN_PROGRESS',
    label: 'En progreso',
    description: 'Avances registrados; algunas dimensiones aún requieren consolidación autónoma.',
    color: '#60A5FA',
    bg: 'rgba(59, 130, 246, 0.16)',
    symbol: '◐'
  },
  [READINESS_STATES.AT_RISK]: {
    badge: 'AT_RISK',
    label: 'En riesgo (Dificultades pendientes)',
    description: 'Se detectaron errores recurrentes, olvido o fallos de transferencia.',
    color: '#FB7185',
    bg: 'rgba(244, 63, 94, 0.16)',
    symbol: '!'
  },
  [READINESS_STATES.INSUFFICIENT_EVIDENCE]: {
    badge: 'INSUFFICIENT_EVIDENCE',
    label: 'Evidencia insuficiente',
    description: 'Faltan observaciones en retención, transferencia o ejercicios distintos.',
    color: '#FBBF24',
    bg: 'rgba(245, 158, 11, 0.16)',
    symbol: '◔'
  },
  [READINESS_STATES.NOT_ASSESSED]: {
    badge: 'NOT_ASSESSED',
    label: 'Todavía no evaluada',
    description: 'Aún no hay observaciones registradas para esta competencia.',
    color: '#9CA3AF',
    bg: 'rgba(156, 163, 175, 0.14)',
    symbol: '○'
  }
};

export function buildStudentEvolutionViewModel(options = {}) {
  const { readinessReport, adaptiveDecision, competencyLabels, memory } = loadDashboardEvaluation(options);

  const overallStatus = readinessReport?.overallStatus || READINESS_STATES.NOT_ASSESSED;
  const overallMeta = STATE_META[overallStatus] || STATE_META[READINESS_STATES.NOT_ASSESSED];

  const competencies = (readinessReport?.competencyResults || []).map(item => {
    const meta = STATE_META[item.state] || STATE_META[READINESS_STATES.NOT_ASSESSED];
    return {
      competencyId: item.competencyId,
      label: competencyLabels[item.competencyId] || item.competencyId,
      state: item.state,
      stateMeta: meta,
      masteryStatus: item.mastery?.status || 'NOT_ASSESSED',
      retentionStatus: item.retention?.status || 'NOT_ASSESSED',
      transferStatus: item.transfer?.status || 'NOT_ASSESSED',
      missingEvidence: item.missingEvidence || [],
      justification: item.justification,
      recommendedNextAction: item.recommendedNextAction,
      daysSinceLastEvidence: item.availableEvidence?.daysSinceLastEvidence ?? null,
      hasAvailableExercises: Boolean(item.availableEvidence?.hasAvailableExercises)
    };
  });

  const rawRecommendation = selectPrimaryOrientation(readinessReport, adaptiveDecision);
  const recLabel = rawRecommendation?.competencyId
    ? competencyLabels[rawRecommendation.competencyId] || rawRecommendation.competencyId
    : null;
  const primaryRecommendation =
    recLabel && rawRecommendation?.reason && rawRecommendation.competencyId
      ? {
          ...rawRecommendation,
          reason: rawRecommendation.reason.split(rawRecommendation.competencyId).join(recLabel)
        }
      : rawRecommendation;
  const dimensions = selectDimensionsSummary(readinessReport);

  return {
    studentId: readinessReport.studentId,
    generatedAt: readinessReport.generatedAt,
    lastUpdatedAt: memory?.updatedAt || null,
    hasEvidence: hasAnyReadinessEvidence(readinessReport),
    overall: {
      status: overallStatus,
      meta: overallMeta,
      descriptiveScore: readinessReport.overallReadiness?.score ?? null,
      scoreNote: readinessReport.overallReadiness?.note || '',
      confidence: readinessReport.confidence
    },
    evidenceCoverage: readinessReport.evidenceCoverage,
    criticalGaps: readinessReport.criticalGaps || [],
    dimensions,
    competencies,
    primaryRecommendation
  };
}
