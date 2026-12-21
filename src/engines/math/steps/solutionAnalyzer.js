import { validateStepTransition } from './stepValidator.js';

/**
 * Analiza una secuencia completa de pasos escritos por el estudiante desde una expresión inicial.
 * Devuelve qué pasos son válidos, en qué paso exacto ocurrió el primer error y su diagnóstico.
 */
export function analyzeProcedure(initialExpr, studentSteps = [], expectedFinalExpr = null) {
  if (!Array.isArray(studentSteps) || studentSteps.length === 0) {
    return {
      valid: false,
      code: 'EMPTY_PROCEDURE',
      message: 'No se proporcionaron pasos intermedios para analizar.',
      stepResults: []
    };
  }

  const stepResults = [];
  let prev = initialExpr;
  let firstErrorStep = null;

  for (let i = 0; i < studentSteps.length; i++) {
    const curr = studentSteps[i];
    const transition = validateStepTransition(prev, curr);
    stepResults.push({
      stepNumber: i + 1,
      from: prev,
      to: curr,
      ...transition
    });
    if (!transition.valid && firstErrorStep === null) {
      firstErrorStep = { stepNumber: i + 1, ...transition };
    }
    prev = curr;
  }

  let matchesFinal = true;
  let finalCheck = null;
  if (expectedFinalExpr) {
    const lastStep = studentSteps[studentSteps.length - 1];
    finalCheck = validateStepTransition(expectedFinalExpr, lastStep);
    matchesFinal = finalCheck.valid;
  }

  const allStepsValid = firstErrorStep === null;
  return {
    valid: allStepsValid && matchesFinal,
    allStepsValid,
    matchesFinal,
    firstErrorStep,
    finalCheck,
    stepResults
  };
}
