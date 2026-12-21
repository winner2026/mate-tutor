// Adaptador de datos reales para el Panel de Evolución (Fase 6.4)
// Consume exclusivamente los motores existentes sin fabricar datos.

import { PI_CHAPTERS } from '../../../curriculum/piCalibration.js';
import { loadPedagogicalMemory } from '../../ai/memory/memoryRepository.js';
import { loadRetentionState } from '../retention/retentionRepository.js';
import { loadTransferStore } from '../transfer/transferRepository.js';
import { evaluatePIReadiness } from '../readiness/readinessEngine.js';
import { recommendNextPractice } from '../../ai/adaptive/adaptiveReviewEngine.js';

export function getTrackedPICompetencyIds(memory = null, piChapters = PI_CHAPTERS) {
  const chapterComps = piChapters.flatMap(ch =>
    (ch.competencies || []).map(c => ({ id: c.id, name: c.name, chapterTitle: ch.title }))
  );
  const memoryKeys = Object.keys(memory?.concepts || {});
  const ids = new Set(chapterComps.map(c => c.id));
  for (const k of memoryKeys) ids.add(k);
  return {
    competencyIds: Array.from(ids),
    competencyLabels: Object.fromEntries(chapterComps.map(c => [c.id, `${c.chapterTitle}: ${c.name}`]))
  };
}

export function loadDashboardEvaluation({
  studentId = 'local-student',
  memory = undefined,
  retentionState = undefined,
  transferStore = undefined,
  storage = undefined,
  completedTopics = [],
  nowIso = new Date().toISOString()
} = {}) {
  const resolvedMemory = memory !== undefined ? memory : loadPedagogicalMemory(studentId, storage);
  const resolvedRetention = retentionState !== undefined ? retentionState : loadRetentionState(studentId, storage);
  const resolvedTransfer = transferStore !== undefined ? transferStore : loadTransferStore(studentId, storage);

  const { competencyIds, competencyLabels } = getTrackedPICompetencyIds(resolvedMemory);

  const readinessReport = evaluatePIReadiness({
    studentId,
    memory: resolvedMemory,
    retentionState: resolvedRetention,
    transferStore: resolvedTransfer,
    competencyIds,
    nowIso
  });

  const adaptiveDecision = recommendNextPractice({
    memory: resolvedMemory,
    completedTopics,
    nowIso
  });

  return {
    memory: resolvedMemory,
    readinessReport,
    adaptiveDecision,
    competencyLabels
  };
}
