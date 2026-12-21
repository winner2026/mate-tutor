import { findMisconception } from './misconceptionRegistry.js';

const KNOWN_ERROR_CATEGORIES = new Set([
  'SYNTAX_ERROR',
  'CALCULATION_ERROR',
  'SIGN_ERROR',
  'FACTORIZATION_ERROR',
  'DOMAIN_RESTRICTION_LOST',
  'DOMAIN_MISMATCH',
  'INTERVAL_ERROR'
]);

/**
 * Interpreta la salida estructurada del Motor de Validación Matemática y la transforma
 * en un diagnóstico pedagógico accionable sin inventar certezas cuando falta evidencia.
 */
export function interpretMathDiagnosis(validationResult, context = {}) {
  // Diagnóstico nulo o incompleto: nunca asumir intención ni inventar causa
  if (!validationResult || typeof validationResult !== 'object' || typeof validationResult.valid !== 'boolean') {
    return {
      status: 'UNKNOWN',
      errorCategory: 'UNKNOWN',
      misconception: null,
      concept: context.primaryConcept || 'UNIDENTIFIED_CONCEPT',
      severity: 'UNKNOWN',
      confidence: 0,
      isRecurring: false,
      recommendedStrategy: 'NEUTRAL_DIAGNOSTIC_PROBE',
      nextAction: 'ASK_STEP_BY_STEP',
      evidence: {
        reason: 'Diagnóstico matemático ausente o incompleto.',
        hasHistory: Boolean(context.hasHistory)
      }
    };
  }

  const concept = context.primaryConcept || 'UNIDENTIFIED_CONCEPT';

  // Caso 1: Respuesta correcta
  if (validationResult.valid === true) {
    return {
      status: 'CORRECT',
      errorCategory: 'NONE',
      misconception: null,
      concept,
      severity: 'NONE',
      confidence: 1,
      isRecurring: false,
      recommendedStrategy: 'ADVANCE_OR_REINFORCE',
      nextAction: 'PROCEED_TO_NEXT',
      evidence: {
        validatorCode: validationResult.code || 'VALID',
        validatorCategory: validationResult.category || 'CORRECT',
        validatorMessage: validationResult.message || null,
        studentResponse: context.studentResponse ?? null
      }
    };
  }

  const code = validationResult.code || null;
  const rawCategory = validationResult.category || null;

  // Caso 2: Error de sintaxis
  if (code === 'SYNTAX_ERROR' || rawCategory === 'SYNTAX_ERROR') {
    return {
      status: 'SYNTAX_ERROR',
      errorCategory: 'SYNTAX_ERROR',
      misconception: null,
      concept,
      severity: 'LOW',
      confidence: 0.95,
      isRecurring: false,
      recommendedStrategy: 'SYNTAX_GUIDANCE',
      nextAction: 'FIX_NOTATION',
      evidence: {
        validatorCode: code,
        validatorCategory: rawCategory,
        validatorMessage: validationResult.message || 'Error de sintaxis en la expresión.',
        studentResponse: context.studentResponse ?? null
      }
    };
  }

  // Caso 3: Error matemático — buscar concepción errónea conocida
  const misconception = findMisconception(code, rawCategory);

  // Si el código y la categoría son desconocidos o insuficientes -> UNKNOWN
  if (!misconception || (!KNOWN_ERROR_CATEGORIES.has(misconception.category) && !KNOWN_ERROR_CATEGORIES.has(rawCategory))) {
    return {
      status: 'UNKNOWN',
      errorCategory: 'UNKNOWN',
      misconception: null,
      concept,
      severity: 'UNKNOWN',
      confidence: 0.2,
      isRecurring: false,
      recommendedStrategy: 'NEUTRAL_DIAGNOSTIC_PROBE',
      nextAction: 'ASK_STEP_BY_STEP',
      evidence: {
        validatorCode: code,
        validatorCategory: rawCategory,
        validatorMessage: validationResult.message || 'No hay evidencia suficiente para atribuir la causa.',
        studentResponse: context.studentResponse ?? null
      }
    };
  }

  const errorCategory = misconception.category;
  const recentSameErrors = context.historySummary?.errorCountsByCategory?.[errorCategory] || 0;
  const isRecurring = Boolean(context.hasHistory && recentSameErrors >= 2);

  // Confianza según especificidad de la evidencia
  let confidence = 0.75;
  if (code === 'RADICAL_ABS_OMITTED' || code === 'SIGN_INVERSION' || code === 'DOMAIN_RESTRICTION_LOST' || code === 'INTERVAL_MISMATCH') {
    confidence = 0.92;
  } else if (code === 'MC_INCORRECT') {
    // En múltiple opción sin procedimiento, la confianza conceptual es menor
    confidence = 0.45;
  } else if (code === 'FACTORIZATION_ERROR' || code === 'DOMAIN_MISMATCH') {
    confidence = 0.85;
  }

  // Si la confianza es muy baja (< 0.5) y no hay historial de respaldo, no atribuir dificultad conceptual firme
  if (confidence < 0.5 && !isRecurring) {
    return {
      status: 'UNKNOWN',
      errorCategory: 'UNKNOWN',
      misconception: null,
      concept,
      severity: 'LOW',
      confidence,
      isRecurring: false,
      recommendedStrategy: 'NEUTRAL_DIAGNOSTIC_PROBE',
      nextAction: 'ASK_STEP_BY_STEP',
      evidence: {
        validatorCode: code,
        validatorCategory: rawCategory,
        validatorMessage: validationResult.message || null,
        studentResponse: context.studentResponse ?? null,
        note: 'Evidencia insuficiente para atribuir una concepción errónea específica (por ejemplo, selección única sin desarrollo).'
      }
    };
  }

  const severity = isRecurring
    ? 'HIGH'
    : (errorCategory === 'DOMAIN_MISMATCH' || errorCategory === 'DOMAIN_RESTRICTION_LOST')
    ? 'MODERATE'
    : 'LOW';

  const recommendedStrategy = isRecurring ? 'ADAPTIVE_REINFORCEMENT' : misconception.defaultStrategy;
  const nextAction = isRecurring
    ? 'ASSIGN_REINFORCEMENT'
    : (errorCategory === 'DOMAIN_MISMATCH' || errorCategory === 'DOMAIN_RESTRICTION_LOST')
    ? 'CHECK_DOMAIN_CONCEPT'
    : 'RETRY_WITH_HINT';

  return {
    status: 'INCORRECT',
    errorCategory,
    misconception: {
      id: misconception.id,
      name: misconception.name,
      description: misconception.description
    },
    concept: concept !== 'UNIDENTIFIED_CONCEPT' ? concept : misconception.defaultConcept,
    severity,
    confidence,
    isRecurring,
    recommendedStrategy,
    nextAction,
    evidence: {
      validatorCode: code,
      validatorCategory: rawCategory,
      validatorMessage: validationResult.message || null,
      studentResponse: context.studentResponse ?? null,
      counterexample: validationResult.details?.counterexample || validationResult.counterexample || null,
      historySupport: {
        hasHistory: Boolean(context.hasHistory),
        recentSameErrors
      }
    }
  };
}
