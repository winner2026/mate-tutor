// Registro de ejercicios y metadatos de transferencia matemática (Fase 6.2)
// No modifica curriculum.js; referencia ejercicios existentes y variantes verificadas.

export const TRANSFER_TYPES = {
  NEAR_TRANSFER: 'NEAR_TRANSFER',
  COMBINED_TRANSFER: 'COMBINED_TRANSFER',
  CONTEXTUAL_TRANSFER: 'CONTEXTUAL_TRANSFER',
  ADVANCED_TRANSFER: 'ADVANCED_TRANSFER'
};

export const TRANSFER_EXERCISES = {
  // 1. NEAR_TRANSFER: mismo concepto, distinta representación o variables
  'ex-0-2d': {
    exerciseId: 'ex-0-2d',
    transferType: TRANSFER_TYPES.NEAR_TRANSFER,
    competenciesEvaluated: ['pi-comp-alg-factorizacion'],
    requiredCompetencies: ['pi-comp-alg-factorizacion'],
    mathValidation: { type: 'algebraic', expected: '(2t - 3s)(2t + 3s)' },
    description: 'Diferencia de cuadrados con dos variables y coeficientes distintos de 1.'
  },
  'ex-0-1c': {
    exerciseId: 'ex-0-1c',
    transferType: TRANSFER_TYPES.NEAR_TRANSFER,
    competenciesEvaluated: ['pi-comp-alg-operatoria'],
    requiredCompetencies: ['pi-comp-alg-operatoria'],
    mathValidation: { type: 'numeric', expected: '4' },
    description: 'Reducción algebraica con paréntesis y corchetes anidados.'
  },

  // 2. COMBINED_TRANSFER: combina dos o más competencias (ej. factorización + dominio)
  'tr-comb-frac-eq': {
    exerciseId: 'tr-comb-frac-eq',
    transferType: TRANSFER_TYPES.COMBINED_TRANSFER,
    competenciesEvaluated: ['pi-comp-alg-factorizacion', 'pi-comp-alg-inecuaciones'],
    requiredCompetencies: ['pi-comp-alg-factorizacion'],
    // (x^2 - 5x + 6)/(x - 2) = 0 -> x = 3 (x = 2 está excluido del dominio)
    mathValidation: { type: 'equation', equation: '(x^2 - 5*x + 6)/(x - 2) = 0', expectedSolutions: [3] },
    description: 'Ecuación racional que exige factorizar x^2-5x+6 y excluir x=2 del dominio.'
  },
  'ex-3-1': {
    exerciseId: 'ex-3-1',
    transferType: TRANSFER_TYPES.COMBINED_TRANSFER,
    competenciesEvaluated: ['pi-comp-alg-operatoria', 'pi-comp-alg-inecuaciones'],
    requiredCompetencies: ['pi-comp-alg-operatoria'],
    mathValidation: { type: 'inequality', expected: '(-2, +inf)' },
    description: 'Inecuación racional que combina pasaje a cero, denominador común y tabla de signos.'
  },

  // 3. CONTEXTUAL_TRANSFER: aplicación en situación contextualizada
  'fing-ex-24': {
    exerciseId: 'fing-ex-24',
    transferType: TRANSFER_TYPES.CONTEXTUAL_TRANSFER,
    competenciesEvaluated: ['pi-comp-apl-porcentajes'],
    requiredCompetencies: ['pi-comp-alg-operatoria'],
    mathValidation: { type: 'numeric', expected: '729' },
    description: 'Modelización de pérdida porcentual sucesiva en un depósito hidráulico.'
  },

  // 4. ADVANCED_TRANSFER: variante de mayor exigencia (puente universitario)
  'tr-adv-abs-radical': {
    exerciseId: 'tr-adv-abs-radical',
    transferType: TRANSFER_TYPES.ADVANCED_TRANSFER,
    competenciesEvaluated: ['pi-comp-alg-trampas', 'pi-comp-alg-factorizacion'],
    requiredCompetencies: ['pi-comp-alg-trampas'],
    mathValidation: { type: 'algebraic', expected: '|x - 3|' },
    description: 'Identidad √(x^2 - 6x + 9) = |x - 3| combinando trinomio cuadrado perfecto y valor absoluto.'
  }
};

export function getTransferExerciseSpec(exerciseId) {
  if (!exerciseId) return null;
  return TRANSFER_EXERCISES[exerciseId] || null;
}

export function listTransferExercises({ transferType = null, competencyId = null } = {}) {
  return Object.values(TRANSFER_EXERCISES).filter(spec => {
    if (transferType && spec.transferType !== transferType) return false;
    if (competencyId && !spec.competenciesEvaluated.includes(competencyId)) return false;
    return true;
  });
}
