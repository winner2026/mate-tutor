// Registro centralizado de concepciones erróneas (misconceptions) conocidas en Matemática Inicial (PI)
// No realiza validación matemática; solo cataloga dificultades conceptuales y procedimentales.

export const MISCONCEPTIONS = {
  RADICAL_ABS_OMITTED: {
    id: 'RADICAL_ABS_OMITTED',
    name: 'Omisión del valor absoluto en raíces pares',
    category: 'DOMAIN_MISMATCH',
    description: 'Asume que √(x²) = x para todo x ∈ ℝ, olvidando que la raíz principal es no negativa (√(x²) = |x|).',
    defaultConcept: 'Valor absoluto y propiedades de radicales',
    defaultStrategy: 'SOCRATIC_PROBE'
  },
  SIGN_INVERSION: {
    id: 'SIGN_INVERSION',
    name: 'Error de signos o inversión global',
    category: 'SIGN_ERROR',
    description: 'Invierte el signo de una expresión o no distribuye correctamente el signo negativo sobre un paréntesis.',
    defaultConcept: 'Operatoria algebraica y regla de signos',
    defaultStrategy: 'GUIDED_CORRECTION'
  },
  FACTORIZATION_ERROR: {
    id: 'FACTORIZATION_ERROR',
    name: 'Factorización incorrecta o incompleta',
    category: 'FACTORIZATION_ERROR',
    description: 'Aplica mal una identidad notable, confunde signos en factores o deja la factorización incompleta.',
    defaultConcept: 'Factorización y raíces de polinomios',
    defaultStrategy: 'GUIDED_CORRECTION'
  },
  DOMAIN_RESTRICTION_LOST: {
    id: 'DOMAIN_RESTRICTION_LOST',
    name: 'Pérdida de restricciones del dominio',
    category: 'DOMAIN_RESTRICTION_LOST',
    description: 'Simplifica o cancela factores sin conservar las exclusiones del denominador o condiciones de existencia.',
    defaultConcept: 'Dominio de expresiones racionales y radicales',
    defaultStrategy: 'CONCEPTUAL_EXPLANATION'
  },
  EXPRESSION_FUNCTION_CONFUSION: {
    id: 'EXPRESSION_FUNCTION_CONFUSION',
    name: 'Confusión entre expresión algebraica y función en su dominio',
    category: 'DOMAIN_MISMATCH',
    description: 'Considera idénticas dos funciones que coinciden algebraicamente salvo en puntos excluidos del dominio original.',
    defaultConcept: 'Igualdad de funciones y dominio real',
    defaultStrategy: 'CONCEPTUAL_EXPLANATION'
  },
  INTERVAL_BOUNDARY_ERROR: {
    id: 'INTERVAL_BOUNDARY_ERROR',
    name: 'Error en extremos o unión de intervalos',
    category: 'INTERVAL_ERROR',
    description: 'Confunde intervalos abiertos y cerrados (inclusión de raíces del denominador o exclusión de ceros válidos).',
    defaultConcept: 'Inecuaciones y notación de intervalos',
    defaultStrategy: 'GUIDED_CORRECTION'
  },
  ALGEBRAIC_EQUIVALENCE_ERROR: {
    id: 'ALGEBRAIC_EQUIVALENCE_ERROR',
    name: 'Error de cálculo o equivalencia algebraica',
    category: 'CALCULATION_ERROR',
    description: 'La expresión o resultado numérico no coincide con el esperado por un error aritmético, de despeje o raíz faltante.',
    defaultConcept: 'Equivalencia algebraica y resolución',
    defaultStrategy: 'GUIDED_CORRECTION'
  }
};

/**
 * Busca la concepción errónea más coherente con el código y categoría del motor matemático.
 * Devuelve null si no hay evidencia suficiente para atribuir una dificultad conocida.
 */
export function findMisconception(validatorCode, validatorCategory) {
  if (!validatorCode && !validatorCategory) return null;

  if (validatorCode === 'RADICAL_ABS_OMITTED') return MISCONCEPTIONS.RADICAL_ABS_OMITTED;
  if (validatorCode === 'SIGN_INVERSION') return MISCONCEPTIONS.SIGN_INVERSION;
  if (validatorCode === 'FACTORIZATION_ERROR') return MISCONCEPTIONS.FACTORIZATION_ERROR;
  if (validatorCode === 'DOMAIN_RESTRICTION_LOST') return MISCONCEPTIONS.DOMAIN_RESTRICTION_LOST;
  if (validatorCode === 'DOMAIN_MISMATCH') return MISCONCEPTIONS.EXPRESSION_FUNCTION_CONFUSION;
  if (validatorCode === 'INTERVAL_MISMATCH') return MISCONCEPTIONS.INTERVAL_BOUNDARY_ERROR;

  if (
    validatorCode === 'NUMERIC_MISMATCH' ||
    validatorCode === 'VALUE_MISMATCH' ||
    validatorCode === 'MISSING_SOLUTIONS' ||
    validatorCode === 'INVALID_SOLUTION' ||
    validatorCode === 'NON_EQUIVALENT_EQUATION' ||
    validatorCode === 'SET_CARDINALITY_MISMATCH' ||
    validatorCode === 'SET_ELEMENT_MISMATCH' ||
    validatorCode === 'MC_INCORRECT'
  ) {
    return MISCONCEPTIONS.ALGEBRAIC_EQUIVALENCE_ERROR;
  }

  if (validatorCategory === 'SIGN_ERROR') return MISCONCEPTIONS.SIGN_INVERSION;
  if (validatorCategory === 'FACTORIZATION_ERROR') return MISCONCEPTIONS.FACTORIZATION_ERROR;
  if (validatorCategory === 'DOMAIN_RESTRICTION_LOST') return MISCONCEPTIONS.DOMAIN_RESTRICTION_LOST;
  if (validatorCategory === 'DOMAIN_MISMATCH') return MISCONCEPTIONS.EXPRESSION_FUNCTION_CONFUSION;
  if (validatorCategory === 'CALCULATION_ERROR') return MISCONCEPTIONS.ALGEBRAIC_EQUIVALENCE_ERROR;

  return null;
}
