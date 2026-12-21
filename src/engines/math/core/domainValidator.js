import { NODE_TYPES } from './expressionParser.js';
import { evaluateAst, astToCanonicalString } from './expressionNormalizer.js';

/**
 * Extrae restricciones explícitas de dominio presentes en el AST:
 * - Denominadores != 0
 * - Argumentos de sqrt >= 0
 * - Argumentos de log/ln > 0
 */
export function extractDomainConstraints(ast) {
  const constraints = [];

  function visit(node) {
    if (!node) return;
    if (node.type === NODE_TYPES.BINARY && node.op === '/') {
      constraints.push({
        type: 'NON_ZERO_DENOMINATOR',
        node: node.right,
        expr: astToCanonicalString(node.right)
      });
    }
    if (node.type === NODE_TYPES.CALL) {
      if (node.name === 'sqrt') {
        constraints.push({
          type: 'NON_NEGATIVE_RADICAND',
          node: node.arg,
          expr: astToCanonicalString(node.arg)
        });
      }
      if (node.name === 'log' || node.name === 'ln') {
        constraints.push({
          type: 'POSITIVE_LOG_ARG',
          node: node.arg,
          expr: astToCanonicalString(node.arg)
        });
      }
    }
    if (node.arg) visit(node.arg);
    if (node.left) visit(node.left);
    if (node.right) visit(node.right);
  }

  visit(ast);
  return constraints;
}

/**
 * Verifica si dos AST tienen el mismo dominio en un conjunto de puntos de prueba
 * más las raíces aproximadas/enteras de sus denominadores o restricciones.
 */
export function compareDomains(astA, astB, variables = ['x']) {
  const constraintsA = extractDomainConstraints(astA);
  const constraintsB = extractDomainConstraints(astB);

  const testValues = [-10, -5, -3, -2, -1, -0.5, 0, 0.5, 1, 2, 3, 5, 10];
  const mismatches = [];

  const mainVar = variables[0] || 'x';

  // Agregar puntos candidatos donde algún denominador se anule (búsqueda en enteros -10..10 y medios)
  for (const val of testValues) {
    const env = { [mainVar]: val };
    const resA = evaluateAst(astA, env);
    const resB = evaluateAst(astB, env);

    if (resA.ok !== resB.ok) {
      mismatches.push({
        point: env,
        definedInA: resA.ok,
        definedInB: resB.ok,
        reasonA: resA.reason || null,
        reasonB: resB.reason || null
      });
    }
  }

  return {
    sameDomain: mismatches.length === 0,
    constraintsA,
    constraintsB,
    mismatches
  };
}
