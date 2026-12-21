import { parseExpression } from '../core/expressionParser.js';
import { evaluateAst } from '../core/expressionNormalizer.js';

/**
 * Parsea un intervalo o unión de intervalos como "(-inf, -3) U [1, +inf)" o "(-1, 5)".
 */
export function parseIntervalUnion(input) {
  let s = String(input)
    .trim()
    .replace(/\\cup/g, 'U')
    .replace(/∪/g, 'U')
    .replace(/\\infty/g, 'inf')
    .replace(/∞/g, 'inf')
    .replace(/\\mathbb\{R\}|ℝ|R\b/g, '(-inf, +inf)')
    .replace(/\\emptyset|∅/g, 'EMPTY');

  if (s === 'EMPTY') return [];

  const parts = s.split(/\s*U\s*/i).map(p => p.trim()).filter(Boolean);
  const intervals = [];

  for (const part of parts) {
    const match = part.match(/^([(\[])\s*([^,]+)\s*,\s*([^)\]]+)\s*([)\]])$/);
    if (!match) {
      throw new Error(`Intervalo mal formado: "${part}"`);
    }
    const [, leftBracket, rawMin, rawMax, rightBracket] = match;

    const parseBound = (raw) => {
      const t = raw.trim().toLowerCase();
      if (t === '-inf' || t === '-infinity') return -Infinity;
      if (t === 'inf' || t === '+inf' || t === 'infinity' || t === '+infinity') return Infinity;
      const ev = evaluateAst(parseExpression(raw), {});
      if (!ev.ok) throw new Error(`Extremo de intervalo inválido: "${raw}"`);
      return ev.value;
    };

    const min = parseBound(rawMin);
    const max = parseBound(rawMax);
    intervals.push({
      min,
      max,
      includeMin: leftBracket === '[',
      includeMax: rightBracket === ']'
    });
  }

  return intervals;
}

function pointInIntervals(x, intervals, tol = 1e-9) {
  return intervals.some(({ min, max, includeMin, includeMax }) => {
    const aboveMin = min === -Infinity ? true : (includeMin ? x >= min - tol : x > min + tol);
    const belowMax = max === Infinity ? true : (includeMax ? x <= max + tol : x < max - tol);
    return aboveMin && belowMax;
  });
}

/**
 * Valida la respuesta de una inecuación comparando conjuntos de intervalos en una grilla de prueba
 * más los extremos críticos de ambos conjuntos.
 */
export function validateInequality(studentIntervalStr, expectedIntervalStr) {
  try {
    const stuIntervals = parseIntervalUnion(studentIntervalStr);
    const expIntervals = parseIntervalUnion(expectedIntervalStr);

    const probes = new Set([-100, -10, -5, -3, -2, -1, -0.5, 0, 0.5, 1, 2, 3, 5, 10, 100]);
    for (const iv of [...stuIntervals, ...expIntervals]) {
      if (Number.isFinite(iv.min)) {
        probes.add(iv.min - 0.01);
        probes.add(iv.min);
        probes.add(iv.min + 0.01);
      }
      if (Number.isFinite(iv.max)) {
        probes.add(iv.max - 0.01);
        probes.add(iv.max);
        probes.add(iv.max + 0.01);
      }
    }

    for (const x of probes) {
      const inS = pointInIntervals(x, stuIntervals);
      const inE = pointInIntervals(x, expIntervals);
      if (inS !== inE) {
        return {
          valid: false,
          code: 'INTERVAL_MISMATCH',
          counterexample: x,
          message: `El intervalo difiere en x = ${x} (${inS ? 'incluido en tu respuesta, no en la solución' : 'falta incluirlo en tu respuesta'}).`
        };
      }
    }

    return { valid: true, code: 'VALID_INTERVAL', message: 'Conjunto solución correcto.' };
  } catch (err) {
    return { valid: false, code: 'SYNTAX_ERROR', message: err.message };
  }
}
