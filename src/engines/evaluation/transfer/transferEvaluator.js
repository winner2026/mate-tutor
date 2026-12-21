// Evaluador de ejercicios de transferencia usando validadores matemáticos existentes (Fase 6.2)

import { validateExerciseResponse } from '../../math/adapters/exerciseAdapter.js';
import { classifyTransferResult } from './transferClassifier.js';

/**
 * Verifica qué competencias requeridas están ausentes o no demostradas en `memory`.
 * Si `memory` no se provee, devuelve [] (no bloquea evaluación pura, pero lo registra en evidencia).
 */
export function checkMissingRequiredCompetencies(requiredCompetencies = [], memory = null) {
  if (!memory || typeof memory !== 'object' || !memory.concepts) {
    return [];
  }
  const missing = [];
  for (const compId of requiredCompetencies) {
    const entry = memory.concepts[compId];
    if (!entry || entry.status === 'NOT_ASSESSED' || (entry.independentCorrectCount || 0) === 0) {
      missing.push(compId);
    }
  }
  return missing;
}

export function evaluateTransferExercise({
  spec,
  studentResponse,
  assisted = false,
  memory = null
}) {
  const validationResult = validateExerciseResponse(
    { id: spec.exerciseId, mathValidation: spec.mathValidation },
    studentResponse
  );

  const missingRequired = checkMissingRequiredCompetencies(spec.requiredCompetencies, memory);
  const classification = classifyTransferResult({
    validationResult,
    assisted,
    competenciesEvaluated: spec.competenciesEvaluated,
    missingRequiredCompetencies: missingRequired
  });

  return {
    validationResult,
    missingRequiredCompetencies: missingRequired,
    ...classification
  };
}
