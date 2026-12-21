import { parseExpression } from '../core/expressionParser.js';
import { evaluateAst, extractVariables } from '../core/expressionNormalizer.js';

/**
 * Valida respuestas numéricas exactas o simbólicas constantes (fracciones, radicales, π, e).
 */
export function validateNumeric(studentInput, expectedInput, tolerance = 1e-9) {
  try {
    const astS = parseExpression(String(studentInput));
    const astE = parseExpression(String(expectedInput));

    const varsS = extractVariables(astS);
    if (varsS.length > 0) {
      return {
        valid: false,
        code: 'UNEXPECTED_VARIABLE',
        message: `Se esperaba un resultado numérico, pero contiene variables: ${varsS.join(', ')}`
      };
    }

    const resS = evaluateAst(astS, {});
    const resE = evaluateAst(astE, {});

    if (!resS.ok) {
      return { valid: false, code: 'EVAL_ERROR', message: resS.reason };
    }
    if (!resE.ok) {
      return { valid: false, code: 'EXPECTED_EVAL_ERROR', message: resE.reason };
    }

    const diff = Math.abs(resS.value - resE.value);
    const scale = Math.max(1, Math.abs(resE.value));
    const valid = diff <= tolerance * scale;

    return {
      valid,
      code: valid ? 'NUMERIC_MATCH' : 'NUMERIC_MISMATCH',
      studentValue: resS.value,
      expectedValue: resE.value,
      message: valid
        ? 'Valor numérico correcto.'
        : `Valor incorrecto: se obtuvo ${resS.value}, se esperaba ${resE.value}.`
    };
  } catch (err) {
    return { valid: false, code: 'SYNTAX_ERROR', message: err.message };
  }
}
