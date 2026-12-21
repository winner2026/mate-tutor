import { checkEquivalence } from './equivalenceChecker.js';
import { parseExpression } from './expressionParser.js';
import { extractVariables } from './expressionNormalizer.js';

/**
 * Detecta errores conceptuales frecuentes de Matemática Inicial (PI) cuando
 * la respuesta del estudiante no es equivalente a la esperada.
 */
export function detectCommonError(studentExpr, expectedExpr) {
  const s = (studentExpr || '').replace(/\s+/g, '');
  const e = (expectedExpr || '').replace(/\s+/g, '');

  // Error 1: sqrt(x^2) = x (olvida valor absoluto)
  if ((e.includes('|x|') || e.includes('abs(x)')) && /\bx\b/.test(s) && !s.includes('|') && !s.includes('abs')) {
    return {
      code: 'RADICAL_ABS_OMITTED',
      category: 'DOMAIN_MISMATCH',
      title: 'Interpretación de dominio incorrecta en radicales',
      message: 'Error conceptual frecuente: para todo x ∈ ℝ, √(x²) = |x|, no x (falla para x < 0).'
    };
  }

  // Error 2: Inversión de signo global -(expr)
  const signCheck = checkEquivalence(studentExpr, `-(${expectedExpr})`, { requireSameDomain: false });
  if (signCheck.equivalent) {
    return {
      code: 'SIGN_INVERSION',
      category: 'SIGN_ERROR',
      title: 'Error de signo',
      message: 'Error de signo: tu expresión es exactamente la opuesta (-1×) de la respuesta correcta.'
    };
  }

  // Error 3: Pérdida de restricciones del dominio (ej. cancelar factor sin restricción)
  const onCommonDomain = checkEquivalence(studentExpr, expectedExpr, { requireSameDomain: false });
  if (onCommonDomain.equivalent) {
    return {
      code: 'DOMAIN_RESTRICTION_LOST',
      category: 'DOMAIN_RESTRICTION_LOST',
      title: 'Pérdida de restricciones del dominio',
      message: 'Tu expresión coincide algebraicamente en puntos comunes, pero difiere en el dominio original (ej. división por cero en un factor cancelado).'
    };
  }

  // Error 4: Error de factorización (ej. producto de factores distintos al esperado)
  if (e.includes(')(') || /^\d*[a-zA-Z]\(/.test(e)) {
    return {
      code: 'FACTORIZATION_ERROR',
      category: 'FACTORIZATION_ERROR',
      title: 'Error de factorización o desarrollo',
      message: 'La factorización o el desarrollo algebraico no es equivalente a la expresión esperada. Verifica los signos y factores.'
    };
  }

  return null;
}

/**
 * Validador simbólico de alto nivel: devuelve resultado estructurado con diagnóstico.
 */
export function validateSymbolicExpression(studentExpr, expectedExpr, options = {}) {
  try {
    const astStudent = parseExpression(studentExpr);
    const astExpected = parseExpression(expectedExpr);
    const eq = checkEquivalence(astStudent, astExpected, options);

    if (eq.equivalent) {
      return {
        valid: true,
        code: 'VALID_EQUIVALENCE',
        category: 'CORRECT',
        title: 'Respuesta correcta',
        message: 'Expresión matemáticamente equivalente y con dominio preservado.',
        variables: extractVariables(astExpected),
        details: eq
      };
    }

    const commonError = detectCommonError(studentExpr, expectedExpr);
    if (commonError) {
      return {
        valid: false,
        code: commonError.code,
        category: commonError.category,
        title: commonError.title,
        message: commonError.message,
        details: eq
      };
    }

    const isDomain = eq.reason === 'DOMAIN_MISMATCH';
    return {
      valid: false,
      code: eq.reason,
      category: isDomain ? 'DOMAIN_MISMATCH' : 'CALCULATION_ERROR',
      title: isDomain ? 'Dominio incompatible' : 'Error de cálculo o equivalencia',
      message: eq.message,
      details: eq
    };
  } catch (err) {
    return {
      valid: false,
      code: 'SYNTAX_ERROR',
      category: 'SYNTAX_ERROR',
      title: 'Error de sintaxis matemática',
      message: err.message
    };
  }
}
