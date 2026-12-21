// Recolector de evidencias de Dominio, Retención y Transferencia (Fase 6.3)
// Solo lectura; no modifica memoria, retención, transferencia ni currículo.

import { PI_CHAPTERS } from '../../../curriculum/piCalibration.js';
import { CURRICULUM } from '../../../data/curriculum.js';
import { listTransferExercises } from '../transfer/transferRegistry.js';
import { computeDaysSince } from '../../ai/adaptive/spacedRepetition.js';

function checkAvailableExercises(competencyId, piChapters = PI_CHAPTERS, curriculum = CURRICULUM) {
  const transferCount = listTransferExercises({ competencyId }).length;
  let curriculumCount = 0;

  for (const ch of piChapters) {
    const matchComp = (ch.competencies || []).some(c => c.id === competencyId || c.name === competencyId);
    if (matchComp || ch.id === competencyId) {
      for (const lvl of curriculum) {
        for (const t of lvl.topics || []) {
          if ((ch.topicIds || []).includes(t.id)) {
            curriculumCount += (t.exercises || []).length;
          }
        }
      }
    }
  }

  // Coincidencia directa por topicId
  for (const lvl of curriculum) {
    for (const t of lvl.topics || []) {
      if (t.id === competencyId) {
        curriculumCount += (t.exercises || []).length;
      }
    }
  }

  return {
    hasCurriculumExercises: curriculumCount > 0,
    hasTransferExercises: transferCount > 0,
    curriculumCount,
    transferCount
  };
}

/**
 * Recolecta toda la evidencia disponible para una competencia y un estudiante.
 */
export function collectCompetencyEvidence({
  studentId = 'local-student',
  competencyId,
  memory = null,
  retentionState = null,
  transferStore = null,
  piChapters = PI_CHAPTERS,
  curriculum = CURRICULUM,
  nowIso = new Date().toISOString()
}) {
  const conceptEntry = memory?.concepts?.[competencyId] || null;

  // Dificultades asociadas a esta competencia
  const misconceptions = memory?.misconceptions && typeof memory.misconceptions === 'object'
    ? Object.entries(memory.misconceptions)
        .filter(([, m]) => Array.isArray(m?.competencyIds) && m.competencyIds.includes(competencyId))
        .map(([id, m]) => ({ id, ...m }))
    : [];

  const retentionRecord = retentionState?.byCompetency?.[competencyId] || null;

  const studentTransfer = transferStore?.byStudentId?.[studentId] || null;
  const transferRecords = Array.isArray(studentTransfer?.records)
    ? studentTransfer.records.filter(r => Array.isArray(r.competenciesEvaluated) && r.competenciesEvaluated.includes(competencyId))
    : [];

  // Calcular antigüedad de la evidencia más reciente
  const timestamps = [
    conceptEntry?.lastDemonstratedAt,
    conceptEntry?.lastPracticedAt,
    retentionRecord?.lastCheckedAt,
    ...transferRecords.map(r => r.timestamp)
  ].filter(Boolean);

  let minDaysAgo = null;
  for (const ts of timestamps) {
    const d = computeDaysSince(ts, nowIso);
    if (d !== null && (minDaysAgo === null || d < minDaysAgo)) {
      minDaysAgo = d;
    }
  }

  const availability = checkAvailableExercises(competencyId, piChapters, curriculum);

  return {
    competencyId,
    conceptEntry,
    misconceptions,
    retentionRecord,
    transferRecords,
    daysSinceLastEvidence: minDaysAgo,
    availability
  };
}
