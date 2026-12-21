// Coordinador de Memoria Pedagógica Persistente (Fase 5.5)

import { appendLearningEvent, LEARNING_EVENT_TYPES } from './learningEventRecorder.js';
import { recordMisconceptionDetection, recordMisconceptionResolution } from './misconceptionTracker.js';
import { updateConceptMastery, DEFAULT_MASTERY_THRESHOLDS } from './conceptMasteryTracker.js';
import { loadPedagogicalMemory, savePedagogicalMemory } from './memoryRepository.js';
import { summarizePedagogicalMemory } from './learningHistory.js';

/**
 * Procesa un acontecimiento de aprendizaje de forma pura e inmutable sobre el objeto `memory`.
 */
export function applyLearningEvent(memory, eventInput, thresholds = DEFAULT_MASTERY_THRESHOLDS) {
  const { memory: withEvent, event, duplicated } = appendLearningEvent(memory, eventInput);
  if (duplicated) {
    return { memory: withEvent, event, duplicated: true };
  }

  let nextConcepts = withEvent.concepts;
  let nextMisconceptions = withEvent.misconceptions;

  if (event.type === LEARNING_EVENT_TYPES.ANSWER_CORRECT) {
    if (event.competencyId) {
      nextConcepts = updateConceptMastery(
        nextConcepts,
        {
          competencyId: event.competencyId,
          isCorrect: true,
          assisted: event.assisted,
          exerciseId: event.exerciseId,
          isVariant: event.isVariant,
          timestamp: event.timestamp
        },
        thresholds
      );

      if (!event.assisted) {
        nextMisconceptions = recordMisconceptionResolution(nextMisconceptions, {
          competencyId: event.competencyId,
          exerciseId: event.exerciseId,
          timestamp: event.timestamp
        });
      }
    }
  } else if (event.type === LEARNING_EVENT_TYPES.ANSWER_INCORRECT) {
    if (event.competencyId) {
      nextConcepts = updateConceptMastery(
        nextConcepts,
        {
          competencyId: event.competencyId,
          isCorrect: false,
          assisted: event.assisted,
          exerciseId: event.exerciseId,
          misconceptionId: event.misconceptionId,
          timestamp: event.timestamp
        },
        thresholds
      );
    }
  } else if (event.type === LEARNING_EVENT_TYPES.MISCONCEPTION_DETECTED) {
    nextMisconceptions = recordMisconceptionDetection(nextMisconceptions, {
      misconceptionId: event.misconceptionId,
      competencyId: event.competencyId,
      exerciseId: event.exerciseId,
      timestamp: event.timestamp
    });
  }

  return {
    memory: {
      ...withEvent,
      concepts: nextConcepts,
      misconceptions: nextMisconceptions
    },
    event,
    duplicated: false
  };
}

/**
 * Crea un administrador persistente de memoria pedagógica para un estudiante.
 */
export function createPedagogicalMemoryManager({
  studentId = 'local-student',
  storage = undefined,
  thresholds = DEFAULT_MASTERY_THRESHOLDS
} = {}) {
  let current = loadPedagogicalMemory(studentId, storage);

  return {
    getMemory() {
      return current;
    },
    getSummary() {
      return summarizePedagogicalMemory(current);
    },
    record(eventInput) {
      const res = applyLearningEvent(current, eventInput, thresholds);
      current = res.memory;
      if (!res.duplicated) {
        savePedagogicalMemory(current, storage);
      }
      return res;
    },
    reload() {
      current = loadPedagogicalMemory(studentId, storage);
      return current;
    }
  };
}
