// Consulta y resumen de historial pedagógico (solo lectura, Fase 5.5)

import { MASTERY_STATES } from './conceptMasteryTracker.js';

export function getEventsByExercise(memory, exerciseId) {
  if (!memory?.learningEvents || !exerciseId) return [];
  return memory.learningEvents.filter(e => e.exerciseId === exerciseId);
}

export function getEventsByCompetency(memory, competencyId) {
  if (!memory?.learningEvents || !competencyId) return [];
  return memory.learningEvents.filter(e => e.competencyId === competencyId);
}

export function getRecentEvents(memory, limit = 20) {
  if (!Array.isArray(memory?.learningEvents)) return [];
  return memory.learningEvents.slice(-limit);
}

export function summarizePedagogicalMemory(memory) {
  const concepts = memory?.concepts || {};
  const misconceptions = memory?.misconceptions || {};

  const consolidated = [];
  const developing = [];
  const needsReview = [];

  for (const [id, info] of Object.entries(concepts)) {
    if (info.status === MASTERY_STATES.CONSOLIDATED) consolidated.push(id);
    else if (info.status === MASTERY_STATES.NEEDS_REVIEW) needsReview.push(id);
    else if (info.status === MASTERY_STATES.DEVELOPING) developing.push(id);
  }

  const activeRecurringMisconceptions = Object.entries(misconceptions)
    .filter(([, m]) => m.status === 'RECURRING')
    .map(([id]) => id);

  const resolvedMisconceptions = Object.entries(misconceptions)
    .filter(([, m]) => m.status === 'RESOLVED')
    .map(([id]) => id);

  return {
    studentId: memory?.studentId || 'local-student',
    totalEvents: Array.isArray(memory?.learningEvents) ? memory.learningEvents.length : 0,
    consolidatedConcepts: consolidated,
    developingConcepts: developing,
    needsReviewConcepts: needsReview,
    activeRecurringMisconceptions,
    resolvedMisconceptions
  };
}
