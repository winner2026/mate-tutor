import { parseSolutionSet } from './equationValidator.js';

/**
 * Valida conjuntos finitos (ej. "{-1, 0, 1, 2}" vs "{2, 1, 0, -1}") ignorando orden y duplicados.
 */
export function validateFiniteSet(studentSetStr, expectedSetStr, tolerance = 1e-9) {
  try {
    const stu = parseSolutionSet(studentSetStr);
    const exp = parseSolutionSet(expectedSetStr);

    if (stu.length !== exp.length) {
      return {
        valid: false,
        code: 'SET_CARDINALITY_MISMATCH',
        message: `El conjunto tiene ${stu.length} elementos, pero se esperaban ${exp.length}.`
      };
    }

    for (let i = 0; i < exp.length; i++) {
      if (Math.abs(stu[i] - exp[i]) > tolerance) {
        return {
          valid: false,
          code: 'SET_ELEMENT_MISMATCH',
          message: `Los elementos del conjunto no coinciden (diferencia cerca de ${exp[i]}).`
        };
      }
    }

    return { valid: true, code: 'VALID_SET', message: 'Conjunto correcto.' };
  } catch (err) {
    return { valid: false, code: 'SYNTAX_ERROR', message: err.message };
  }
}
