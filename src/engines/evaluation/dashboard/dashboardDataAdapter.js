// Adaptador de datos reales para el Panel de Evolución (Fase 6.4)
// Consume exclusivamente los motores existentes sin fabricar datos.

import { PI_CHAPTERS } from '../../../curriculum/piCalibration.js';
import { getPIChaptersForTopic } from '../../../curriculum/competencyRegistry.js';
import { CURRICULUM } from '../../../data/curriculum.js';
import { loadPedagogicalMemory, savePedagogicalMemory } from '../../ai/memory/memoryRepository.js';
import { applyLearningEvent } from '../../ai/memory/pedagogicalMemory.js';
import { LEARNING_EVENT_TYPES } from '../../ai/memory/learningEventRecorder.js';
import { loadRetentionState } from '../retention/retentionRepository.js';
import { loadTransferStore } from '../transfer/transferRepository.js';
import { evaluatePIReadiness } from '../readiness/readinessEngine.js';
import { recommendNextPractice } from '../../ai/adaptive/adaptiveReviewEngine.js';

function resolveLocalStorage(customStorage) {
  if (customStorage !== undefined) return customStorage;
  try {
    if (typeof globalThis !== 'undefined' && globalThis.localStorage) {
      return globalThis.localStorage;
    }
  } catch {
    return null;
  }
  return null;
}

function hydrateMemoryFromLegacyProgress(memory, studentId, customStorage) {
  const storage = resolveLocalStorage(customStorage);
  if (!storage) return memory;

  let progress = null;
  try {
    const raw = storage.getItem('fing_exercise_progress');
    if (!raw) return memory;
    progress = JSON.parse(raw);
  } catch {
    return memory;
  }

  if (!progress || typeof progress !== 'object') return memory;

  let nextMemory = memory;
  let changed = false;

  const findExerciseTier = (topicId, exId) => {
    for (const lvl of CURRICULUM || []) {
      const t = (lvl.topics || []).find(tp => tp.id === topicId);
      if (t) {
        const ex = (t.exercises || []).find(e => e.id === exId);
        if (ex?.tier) return ex.tier;
      }
    }
    return 1;
  };

  for (const [topicId, prog] of Object.entries(progress)) {
    if (!prog || typeof prog !== 'object') continue;
    const competencyId = getPIChaptersForTopic(topicId)?.[0]?.competencies?.[0]?.id;
    if (!competencyId) continue;

    const correctIds = Array.isArray(prog.correctIds) ? prog.correctIds : [];
    const answeredIds = Array.isArray(prog.answeredIds) ? prog.answeredIds : [];
    const correctSet = new Set(correctIds);
    const ts = prog.updatedAt || new Date().toISOString();

    for (const exId of correctIds) {
      const eventId = `backfill-ok-${topicId}-${exId}`;
      const tier = findExerciseTier(topicId, exId);
      const out = applyLearningEvent(nextMemory, {
        eventId,
        type: LEARNING_EVENT_TYPES.ANSWER_CORRECT,
        exerciseId: exId,
        topicId,
        competencyId,
        assisted: false,
        isVariant: tier >= 2,
        outcome: 'CORRECT',
        timestamp: ts
      });
      if (!out.duplicated) {
        nextMemory = out.memory;
        changed = true;
      }
    }

    for (const exId of answeredIds) {
      if (correctSet.has(exId)) continue;
      const eventId = `backfill-err-${topicId}-${exId}`;
      const out = applyLearningEvent(nextMemory, {
        eventId,
        type: LEARNING_EVENT_TYPES.ANSWER_INCORRECT,
        exerciseId: exId,
        topicId,
        competencyId,
        assisted: false,
        outcome: 'INCORRECT',
        timestamp: ts
      });
      if (!out.duplicated) {
        nextMemory = out.memory;
        changed = true;
      }
    }
  }

  if (changed) {
    savePedagogicalMemory(nextMemory, studentId, storage);
  }
  return nextMemory;
}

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
  const baseMemory = memory !== undefined ? memory : loadPedagogicalMemory(studentId, storage);
  const resolvedMemory =
    memory !== undefined ? baseMemory : hydrateMemoryFromLegacyProgress(baseMemory, studentId, storage);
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
