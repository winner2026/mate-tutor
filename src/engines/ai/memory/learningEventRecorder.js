// Catálogo tipado y registrador de acontecimientos de aprendizaje (Fase 5.5)

import { MAX_HISTORY_EVENTS } from './memoryRepository.js';

export const LEARNING_EVENT_TYPES = {
  EXERCISE_STARTED: 'EXERCISE_STARTED',
  ANSWER_SUBMITTED: 'ANSWER_SUBMITTED',
  ANSWER_CORRECT: 'ANSWER_CORRECT',
  ANSWER_INCORRECT: 'ANSWER_INCORRECT',
  MISCONCEPTION_DETECTED: 'MISCONCEPTION_DETECTED',
  HINT_USED: 'HINT_USED',
  SOCRATIC_DIALOGUE_STARTED: 'SOCRATIC_DIALOGUE_STARTED',
  SOCRATIC_DIALOGUE_COMPLETED: 'SOCRATIC_DIALOGUE_COMPLETED',
  EXERCISE_MASTERED: 'EXERCISE_MASTERED',
  CONCEPT_REVIEW_NEEDED: 'CONCEPT_REVIEW_NEEDED'
};

const VALID_TYPES = new Set(Object.values(LEARNING_EVENT_TYPES));

let eventSeq = 0;

export function createLearningEvent({
  id = null,
  type,
  timestamp = null,
  exerciseId = null,
  topicId = null,
  competencyId = null,
  errorCategory = null,
  misconceptionId = null,
  assisted = false,
  isVariant = false,
  outcome = null
}) {
  if (!VALID_TYPES.has(type)) {
    throw new Error(`Tipo de evento de aprendizaje no válido: "${type}"`);
  }

  eventSeq += 1;
  const ts = timestamp || new Date().toISOString();
  const generatedId = id || `evt-${ts}-${eventSeq}`;

  return {
    id: generatedId,
    type,
    timestamp: ts,
    exerciseId: exerciseId || null,
    topicId: topicId || null,
    competencyId: competencyId || null,
    errorCategory: errorCategory || null,
    misconceptionId: misconceptionId || null,
    assisted: Boolean(assisted),
    isVariant: Boolean(isVariant),
    outcome: outcome || null
  };
}

/**
 * Registra un evento en la memoria evitando duplicados por `id` y acotando el tamaño del historial.
 */
export function appendLearningEvent(memory, eventInput, maxEvents = MAX_HISTORY_EVENTS) {
  const event = createLearningEvent(eventInput);
  const existing = Array.isArray(memory.learningEvents) ? memory.learningEvents : [];

  if (existing.some(e => e.id === event.id)) {
    return { memory, event, duplicated: true };
  }

  const nextEvents = [...existing, event].slice(-maxEvents);
  return {
    memory: {
      ...memory,
      updatedAt: event.timestamp,
      learningEvents: nextEvents
    },
    event,
    duplicated: false
  };
}
