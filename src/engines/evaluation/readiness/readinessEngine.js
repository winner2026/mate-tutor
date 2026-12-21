// Orquestador del Índice de Preparación para la Prueba Inicial (Fase 6.3)

import { PI_CHAPTERS } from '../../../curriculum/piCalibration.js';
import { CURRICULUM } from '../../../data/curriculum.js';
import { DEFAULT_READINESS_POLICY } from './readinessPolicy.js';
import { collectCompetencyEvidence } from './readinessEvidenceCollector.js';
import { computeCompetencyReadiness, computeOverallReadiness } from './piReadinessCalculator.js';
import { buildReadinessReport } from './readinessReport.js';

/**
 * Evalúa la preparación PI por competencia y globalmente a partir de:
 * - memory (Fase 5.5)
 * - retentionState (Fase 6.1)
 * - transferStore (Fase 6.2)
 */
export function evaluatePIReadiness({
  studentId = 'local-student',
  memory = null,
  retentionState = null,
  transferStore = null,
  competencyIds = null,
  piChapters = PI_CHAPTERS,
  curriculum = CURRICULUM,
  nowIso = new Date().toISOString(),
  policy = DEFAULT_READINESS_POLICY
} = {}) {
  const targetCompetencies = Array.isArray(competencyIds)
    ? competencyIds
    : Object.keys(memory?.concepts || {});

  const competencyResults = targetCompetencies.map(compId => {
    const evidence = collectCompetencyEvidence({
      studentId,
      competencyId: compId,
      memory,
      retentionState,
      transferStore,
      piChapters,
      curriculum,
      nowIso
    });
    return computeCompetencyReadiness(evidence, policy);
  });

  const overall = computeOverallReadiness(competencyResults, policy);

  return buildReadinessReport({
    studentId,
    overall,
    competencyResults,
    generatedAt: nowIso
  });
}
