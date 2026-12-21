import { validateSymbolicExpression } from '../core/symbolicValidator.js';

/**
 * Valida equivalencia de expresiones algebraicas con control de dominio.
 */
export function validateAlgebraic(studentExpr, expectedExpr, options = {}) {
  return validateSymbolicExpression(studentExpr, expectedExpr, {
    requireSameDomain: true,
    ...options
  });
}
