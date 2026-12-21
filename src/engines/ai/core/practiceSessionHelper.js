import { validateExerciseResponse } from '../../math/adapters/exerciseAdapter.js';
import { diagnoseStudentResponse } from './tutorEngine.js';
import { generateExplanation } from '../strategies/conceptualExplanation.js';

export function createInitialPracticeSession() {
  return {
    interactionsByExerciseId: {}
  };
}

export function getExerciseInteraction(sessionState, exerciseId) {
  const map = sessionState?.interactionsByExerciseId || {};
  return (
    map[exerciseId] || {
      attempts: 0,
      hintsShown: 0,
      diagnoses: [],
      lastErrorCategory: null,
      comprehensionState: 'PENDING',
      solutionRevealed: false,
      lastStudentResponse: ''
    }
  );
}

/**
 * Evalúa un intento en un ejercicio abierto (con mathValidation):
 * 1. validateExerciseResponse (motor matemático determinista)
 * 2. diagnoseStudentResponse (Fase 5.1)
 * 3. generateExplanation (Fase 5.2)
 * Actualiza el estado de interacción del ejercicio sin mezclar errores de otros ejercicios.
 */
export function evaluateOpenAttempt({
  sessionState,
  exercise,
  topicId = null,
  levelId = null,
  studentResponse
}) {
  if (!exercise?.mathValidation) {
    throw new Error('evaluateOpenAttempt solo debe invocarse en ejercicios con mathValidation.');
  }

  const prev = getExerciseInteraction(sessionState, exercise.id);
  const nextAttempts = prev.attempts + 1;

  const validationResult = validateExerciseResponse(exercise, studentResponse);

  // Solo pasar historial del mismo ejercicio para no atribuir recurrencia falsa entre ejercicios distintos
  const exerciseHistory = prev.diagnoses.map(d => ({
    errorCategory: d.errorCategory,
    misconceptionId: d.misconception?.id || null
  }));

  const diagnosis = diagnoseStudentResponse({
    exercise,
    levelId,
    topicId,
    studentResponse,
    validationResult,
    history: exerciseHistory
  });

  const explanation = generateExplanation(diagnosis, {
    levelId,
    attemptCount: nextAttempts
  });

  const nextHintsShown = explanation.hint ? prev.hintsShown + 1 : prev.hintsShown;
  const comprehensionState = validationResult.valid
    ? 'RESOLVED'
    : diagnosis.status === 'UNKNOWN'
    ? 'UNKNOWN'
    : 'NEEDS_REVIEW';

  const updatedInteraction = {
    attempts: nextAttempts,
    hintsShown: nextHintsShown,
    diagnoses: [...prev.diagnoses, diagnosis],
    lastErrorCategory: diagnosis.errorCategory,
    comprehensionState,
    solutionRevealed: Boolean(prev.solutionRevealed || explanation.revealSolution || validationResult.valid),
    lastStudentResponse: studentResponse
  };

  const updatedSessionState = {
    ...sessionState,
    interactionsByExerciseId: {
      ...(sessionState?.interactionsByExerciseId || {}),
      [exercise.id]: updatedInteraction
    }
  };

  return {
    updatedSessionState,
    interaction: updatedInteraction,
    validationResult,
    diagnosis,
    explanation
  };
}

export function revealExerciseSolution(sessionState, exerciseId) {
  const prev = getExerciseInteraction(sessionState, exerciseId);
  return {
    ...sessionState,
    interactionsByExerciseId: {
      ...(sessionState?.interactionsByExerciseId || {}),
      [exerciseId]: {
        ...prev,
        solutionRevealed: true
      }
    }
  };
}
