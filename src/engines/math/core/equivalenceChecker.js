import { parseExpression, NODE_TYPES } from './expressionParser.js';
import { evaluateAst, extractVariables } from './expressionNormalizer.js';
import { compareDomains } from './domainValidator.js';

const DEFAULT_SAMPLE_POINTS = [
  -7.31, -3.7, -2.5, -1.73, -0.61,
  -10, -5, -3, -2, -1, -0.5,
  0,
  0.5, 1, 2, 3, 5, 10,
  0.61, 1.73, 2.5, 3.7, 7.31
];

function buildEnvironments(variables) {
  if (variables.length === 0) return [{}];
  if (variables.length === 1) {
    const v = variables[0];
    return DEFAULT_SAMPLE_POINTS.map(val => ({ [v]: val }));
  }
  // Para 2+ variables: combinaciones deterministas sin explosión combinatoria
  const baseVals = [-3.1, -1.5, -1, 0, 0.7, 1, 2.3, 4.1];
  const envs = [];
  for (let i = 0; i < 24; i++) {
    const env = {};
    variables.forEach((v, idx) => {
      env[v] = baseVals[(i + idx * 3) % baseVals.length];
    });
    envs.push(env);
  }
  return envs;
}

/**
 * Comprueba si dos expresiones son matemáticamente equivalentes.
 * Por defecto exige igualdad de dominio (requireSameDomain = true).
 */
export function checkEquivalence(exprA, exprB, options = {}) {
  const { requireSameDomain = true, tolerance = 1e-9 } = options;

  let astA, astB;
  try {
    astA = typeof exprA === 'string' ? parseExpression(exprA) : exprA;
    astB = typeof exprB === 'string' ? parseExpression(exprB) : exprB;
  } catch (err) {
    return {
      equivalent: false,
      reason: 'PARSE_ERROR',
      message: err.message
    };
  }

  if (astA.type === NODE_TYPES.RELATION || astB.type === NODE_TYPES.RELATION) {
    return {
      equivalent: false,
      reason: 'RELATION_NOT_EXPRESSION',
      message: 'Usa equationValidator o inequalityValidator para comparar relaciones.'
    };
  }

  const vars = Array.from(new Set([...extractVariables(astA), ...extractVariables(astB)])).sort();

  // 1. Verificar dominio cuando hay 1 variable (o más)
  if (requireSameDomain && vars.length >= 1) {
    const domCheck = compareDomains(astA, astB, vars);
    if (!domCheck.sameDomain) {
      return {
        equivalent: false,
        reason: 'DOMAIN_MISMATCH',
        message: 'Las expresiones no tienen el mismo dominio en ℝ.',
        domainMismatches: domCheck.mismatches,
        constraintsA: domCheck.constraintsA,
        constraintsB: domCheck.constraintsB
      };
    }
  }

  // 2. Probar equivalencia numérica en todos los puntos de muestreo
  const envs = buildEnvironments(vars);
  let validPointsChecked = 0;

  for (const env of envs) {
    const resA = evaluateAst(astA, env);
    const resB = evaluateAst(astB, env);

    if (resA.ok !== resB.ok) {
      if (requireSameDomain) {
        return {
          equivalent: false,
          reason: 'DOMAIN_MISMATCH',
          message: 'Una de las expresiones no está definida en un punto donde la otra sí lo está.',
          counterexample: { point: env, resA, resB }
        };
      }
      continue;
    }

    if (!resA.ok && !resB.ok) {
      continue;
    }

    validPointsChecked++;
    const diff = Math.abs(resA.value - resB.value);
    const scale = Math.max(1, Math.abs(resA.value), Math.abs(resB.value));
    if (diff > tolerance * scale) {
      return {
        equivalent: false,
        reason: 'VALUE_MISMATCH',
        message: 'Las expresiones arrojan valores distintos.',
        counterexample: {
          point: env,
          valueA: resA.value,
          valueB: resB.value
        }
      };
    }
  }

  if (validPointsChecked === 0) {
    return {
      equivalent: false,
      reason: 'NO_VALID_DOMAIN_POINTS',
      message: 'No se encontraron puntos reales válidos en común para verificar ambas expresiones.'
    };
  }

  return {
    equivalent: true,
    reason: 'EQUIVALENT',
    message: 'Las expresiones son matemáticamente equivalentes.',
    pointsChecked: validPointsChecked
  };
}
