import { parseExpression, NODE_TYPES } from '../core/expressionParser.js';
import { evaluateAst, extractVariables } from '../core/expressionNormalizer.js';
import { checkEquivalence } from '../core/equivalenceChecker.js';

/**
 * Parsea un listado de soluciones como "x = 3, x = -3", "{-3, 3}", "3; -3"
 * y devuelve un array de valores numéricos evaluados.
 */
export function parseSolutionSet(input) {
  const cleaned = String(input)
    .trim()
    .replace(/^\{|\}$/g, '')
    .replace(/\\\{|\\\}$/g, '');

  if (!cleaned || cleaned === '\\emptyset' || cleaned === '∅' || cleaned.toLowerCase() === 'vacio') {
    return [];
  }

  const parts = cleaned.split(/[,;]|(?:\by\b)|(?:\bo\b)/i).map(p => p.trim()).filter(Boolean);
  const values = [];

  for (const part of parts) {
    let exprStr = part;
    if (part.includes('=')) {
      const sides = part.split('=');
      if (sides.length !== 2) throw new Error(`Asignación mal formada: "${part}"`);
      exprStr = sides[1].trim();
    }
    const ast = parseExpression(exprStr);
    if (extractVariables(ast).length > 0) {
      throw new Error(`La solución "${part}" aún contiene variables.`);
    }
    const res = evaluateAst(ast, {});
    if (!res.ok) throw new Error(res.reason);
    if (!values.some(v => Math.abs(v - res.value) < 1e-9)) {
      values.push(res.value);
    }
  }

  return values.sort((a, b) => a - b);
}

/**
 * Valida la respuesta a una ecuación (ej: "x^2 - 9 = 0"):
 * - Si el estudiante escribe una ecuación equivalente (ej: "(x-3)(x+3) = 0"), verifica equivalencia de A - B.
 * - Si el estudiante escribe soluciones (ej: "x = 3, x = -3" o "{-3, 3}"), verifica que todas satisfagan la ecuación
 *   y que coincidan con el conjunto de soluciones esperado (si se provee expectedSolutions).
 */
export function validateEquation(studentInput, equationStr, expectedSolutions = null) {
  try {
    const eqAst = parseExpression(equationStr);
    if (eqAst.type !== NODE_TYPES.RELATION || eqAst.op !== '=') {
      return { valid: false, code: 'INVALID_EQUATION', message: 'La referencia no es una ecuación válida.' };
    }

    const vars = extractVariables(eqAst);
    const mainVar = vars[0] || 'x';

    // Caso A: El estudiante escribió una ecuación (no una asignación simple "x = 3")
    let isEquivalentEquationCandidate = false;
    try {
      const stuAst = parseExpression(studentInput);
      const isSimpleAssignment =
        stuAst.type === NODE_TYPES.RELATION &&
        stuAst.op === '=' &&
        ((stuAst.left.type === NODE_TYPES.VARIABLE && extractVariables(stuAst.right).length === 0) ||
         (stuAst.right.type === NODE_TYPES.VARIABLE && extractVariables(stuAst.left).length === 0));

      if (!isSimpleAssignment && stuAst.type === NODE_TYPES.RELATION && stuAst.op === '=' && extractVariables(stuAst).length > 0) {
        isEquivalentEquationCandidate = true;
        // Verificar equivalencia de (L_s - R_s) vs k*(L_e - R_e)
        // Probamos que tengan exactamente las mismas raíces en el dominio y en puntos de prueba
        const diffStu = { type: NODE_TYPES.BINARY, op: '-', left: stuAst.left, right: stuAst.right };
        const diffEq = { type: NODE_TYPES.BINARY, op: '-', left: eqAst.left, right: eqAst.right };
        const directEq = checkEquivalence(diffStu, diffEq, { requireSameDomain: true });
        if (directEq.equivalent) {
          return { valid: true, code: 'EQUIVALENT_EQUATION', message: 'Ecuación equivalente válida.' };
        }
        // También aceptar múltiplos constantes no nulos: ej. 2(x^2-9)=0 vs x^2-9=0
        if (Array.isArray(expectedSolutions)) {
          const allRootsZero = expectedSolutions.every(r => {
            const ev = evaluateAst(diffStu, { [mainVar]: r });
            return ev.ok && Math.abs(ev.value) < 1e-8;
          });
          // Verificar que no introduzca raíces falsas en puntos de prueba no-raíz
          const nonRootsSafe = [-4.1, -2.3, -0.7, 0.7, 2.3, 4.1].every(pt => {
            if (expectedSolutions.some(r => Math.abs(r - pt) < 1e-6)) return true;
            const evS = evaluateAst(diffStu, { [mainVar]: pt });
            const evE = evaluateAst(diffEq, { [mainVar]: pt });
            return (!evS.ok && !evE.ok) || (evS.ok && Math.abs(evS.value) > 1e-8);
          });
          if (allRootsZero && nonRootsSafe) {
            return { valid: true, code: 'EQUIVALENT_EQUATION', message: 'Ecuación equivalente válida.' };
          }
        }
        return {
          valid: false,
          code: 'NON_EQUIVALENT_EQUATION',
          message: 'La ecuación escrita no es equivalente a la ecuación original.'
        };
      }
    } catch {
      // No es una relación simple, puede ser lista de soluciones "x = 3, x = -3"
    }

    if (!isEquivalentEquationCandidate) {
      const studentSols = parseSolutionSet(studentInput);
      const diffEq = { type: NODE_TYPES.BINARY, op: '-', left: eqAst.left, right: eqAst.right };

      // Comprobar que cada valor propuesto anule la ecuación
      const invalidRoots = [];
      for (const val of studentSols) {
        const res = evaluateAst(diffEq, { [mainVar]: val });
        if (!res.ok || Math.abs(res.value) > 1e-7) {
          invalidRoots.push(val);
        }
      }

      if (invalidRoots.length > 0) {
        return {
          valid: false,
          code: 'INVALID_SOLUTION',
          invalidRoots,
          message: `Los valores [${invalidRoots.join(', ')}] no satisfacen la ecuación.`
        };
      }

      if (Array.isArray(expectedSolutions)) {
        const sortedExp = [...expectedSolutions].sort((a, b) => a - b);
        const missing = sortedExp.filter(exp => !studentSols.some(s => Math.abs(s - exp) < 1e-7));
        if (missing.length > 0) {
          return {
            valid: false,
            code: 'MISSING_SOLUTIONS',
            missingSolutions: missing,
            message: `Faltan soluciones válidas de la ecuación (por ejemplo: ${missing.join(', ')}).`
          };
        }
      }

      return {
        valid: true,
        code: 'VALID_SOLUTIONS',
        solutions: studentSols,
        message: 'Conjunto solución correcto.'
      };
    }
  } catch (err) {
    return { valid: false, code: 'SYNTAX_ERROR', message: err.message };
  }
}
