import { checkEquivalence } from '../core/equivalenceChecker.js';
import { detectCommonError } from '../core/symbolicValidator.js';

/**
 * Valida una transición entre dos pasos algebraicos consecutivos (prevStep -> nextStep).
 * Comprueba si son equivalentes y si se preservó el dominio.
 */
export function validateStepTransition(prevStep, nextStep, options = {}) {
  const strict = checkEquivalence(prevStep, nextStep, { requireSameDomain: true, ...options });
  if (strict.equivalent) {
    return {
      valid: true,
      code: 'VALID_STEP',
      message: 'Paso algebraico equivalente y dominio preservado.'
    };
  }

  const commonErr = detectCommonError(nextStep, prevStep);
  return {
    valid: false,
    code: commonErr ? commonErr.code : strict.reason,
    message: commonErr ? commonErr.message : strict.message,
    details: strict
  };
}
