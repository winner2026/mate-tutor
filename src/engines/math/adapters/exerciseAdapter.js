import { validateNumeric } from '../validators/numericValidator.js';
import { validateAlgebraic } from '../validators/algebraicValidator.js';
import { validateEquation } from '../validators/equationValidator.js';
import { validateInequality } from '../validators/inequalityValidator.js';
import { validateFiniteSet } from '../validators/setValidator.js';

function enrichCategory(res) {
  if (res.category && res.title) return res;
  if (res.valid) {
    return { ...res, category: 'CORRECT', title: 'Respuesta correcta' };
  }
  if (res.code === 'SYNTAX_ERROR') {
    return { ...res, category: 'SYNTAX_ERROR', title: 'Error de sintaxis matemática' };
  }
  if (res.code === 'INTERVAL_MISMATCH') {
    return { ...res, category: 'DOMAIN_RESTRICTION_LOST', title: 'Error en extremos o intervalos' };
  }
  return { ...res, category: 'CALCULATION_ERROR', title: 'Error de cálculo o planteo' };
}

/**
 * Adaptador no invasivo para validar respuestas abiertas cuando un ejercicio
 * define `mathValidation: { type, expected, ... }` sin afectar los ejercicios
 * existentes de múltiple opción.
 */
export function validateExerciseResponse(exercise, studentResponse) {
  // Modo legado (múltiple opción): se mantiene intacto
  if (!exercise?.mathValidation) {
    const isCorrect = studentResponse === exercise?.correctAnswer;
    return {
      mode: 'multiple-choice',
      valid: isCorrect,
      code: isCorrect ? 'MC_CORRECT' : 'MC_INCORRECT',
      category: isCorrect ? 'CORRECT' : 'CALCULATION_ERROR',
      title: isCorrect ? 'Opción correcta' : 'Opción incorrecta',
      message: isCorrect ? 'Opción correcta.' : 'Opción incorrecta.'
    };
  }

  const spec = exercise.mathValidation;
  let result;
  switch (spec.type) {
    case 'numeric':
      result = validateNumeric(studentResponse, spec.expected, spec.tolerance);
      break;
    case 'algebraic':
      result = validateAlgebraic(studentResponse, spec.expected, spec.options);
      break;
    case 'equation':
      result = validateEquation(studentResponse, spec.equation, spec.expectedSolutions);
      break;
    case 'inequality':
      result = validateInequality(studentResponse, spec.expected);
      break;
    case 'set':
      result = validateFiniteSet(studentResponse, spec.expected);
      break;
    default:
      result = {
        valid: false,
        code: 'UNSUPPORTED_VALIDATOR_TYPE',
        category: 'SYNTAX_ERROR',
        title: 'Validador no soportado',
        message: `Tipo de validación no soportado: ${spec.type}`
      };
  }

  return { mode: 'math-engine', ...enrichCategory(result) };
}
