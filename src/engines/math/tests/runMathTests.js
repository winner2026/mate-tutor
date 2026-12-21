import fs from 'fs';
import { checkEquivalence } from '../core/equivalenceChecker.js';
import { validateSymbolicExpression } from '../core/symbolicValidator.js';
import { validateNumeric } from '../validators/numericValidator.js';
import { validateEquation } from '../validators/equationValidator.js';
import { validateInequality } from '../validators/inequalityValidator.js';
import { validateFiniteSet } from '../validators/setValidator.js';
import { analyzeProcedure } from '../steps/solutionAnalyzer.js';
import { validateExerciseResponse } from '../adapters/exerciseAdapter.js';
import { CURRICULUM } from '../../../data/curriculum.js';

const report = {
  timestamp: new Date().toISOString(),
  status: 'SUCCESS',
  total: 0,
  passed: 0,
  failed: 0,
  cases: []
};

function testCase(name, fn) {
  report.total++;
  try {
    fn();
    report.passed++;
    report.cases.push({ name, status: 'PASS' });
    console.log(`PASS - ${name}`);
  } catch (err) {
    report.failed++;
    report.status = 'FAILED';
    report.cases.push({ name, status: 'FAIL', error: err.message });
    console.error(`FAIL - ${name}: ${err.message}`);
  }
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

// --- 1. CASOS DE ACEPTACIÓN OBLIGATORIOS (TABLA FASE 4) ---
testCase('Equivalencia: x^2 - 9 === (x - 3)(x + 3)', () => {
  const r = checkEquivalence('x^2 - 9', '(x - 3)(x + 3)');
  assert(r.equivalent === true, `Esperado true, obtenido ${JSON.stringify(r)}`);
});

testCase('Equivalencia: 2(x + 3) === 2x + 6', () => {
  const r = checkEquivalence('2(x + 3)', '2x + 6');
  assert(r.equivalent === true, `Esperado true, obtenido ${JSON.stringify(r)}`);
});

testCase('Equivalencia: x + x === 2x', () => {
  const r = checkEquivalence('x + x', '2x');
  assert(r.equivalent === true, `Esperado true, obtenido ${JSON.stringify(r)}`);
});

testCase('Dominio distinto: (x^2 - 1)/(x - 1) !== x + 1 en R', () => {
  const r = checkEquivalence('(x^2 - 1)/(x - 1)', 'x + 1', { requireSameDomain: true });
  assert(r.equivalent === false && r.reason === 'DOMAIN_MISMATCH', `Esperado DOMAIN_MISMATCH, obtenido ${JSON.stringify(r)}`);
});

testCase('Error clásico PI: sqrt(x^2) !== x en R', () => {
  const r = validateSymbolicExpression('x', 'sqrt(x^2)');
  assert(r.valid === false, `Esperado valid: false`);
  assert(r.details?.reason === 'VALUE_MISMATCH', `Esperado VALUE_MISMATCH, obtenido ${JSON.stringify(r)}`);
});

testCase('Equivalencia rigurosa: sqrt(x^2) === |x| en R', () => {
  const r = checkEquivalence('\\sqrt{x^2}', '|x|');
  assert(r.equivalent === true, `Esperado true, obtenido ${JSON.stringify(r)}`);
});

// --- 2. DETECCIÓN DE ERRORES FRECUENTES ---
testCase('Detección de error radical: estudiante responde x cuando es |x|', () => {
  const r = validateSymbolicExpression('x', '|x|');
  assert(r.valid === false && r.code === 'RADICAL_ABS_OMITTED', `Esperado RADICAL_ABS_OMITTED, obtenido ${JSON.stringify(r)}`);
});

testCase('Detección de error de signo: -(2x + 6) vs 2x + 6', () => {
  const r = validateSymbolicExpression('-(2x + 6)', '2x + 6');
  assert(r.valid === false && r.code === 'SIGN_INVERSION', `Esperado SIGN_INVERSION, obtenido ${JSON.stringify(r)}`);
});

// --- 3. VALIDACIÓN DE ECUACIONES (EJEMPLO x^2 - 9 = 0) ---
testCase('Ecuación x^2 - 9 = 0: acepta "x = 3, x = -3"', () => {
  const r = validateEquation('x = 3, x = -3', 'x^2 - 9 = 0', [-3, 3]);
  assert(r.valid === true, `Esperado valid: true, obtenido ${JSON.stringify(r)}`);
});

testCase('Ecuación x^2 - 9 = 0: acepta "(x - 3)(x + 3) = 0"', () => {
  const r = validateEquation('(x - 3)(x + 3) = 0', 'x^2 - 9 = 0', [-3, 3]);
  assert(r.valid === true, `Esperado valid: true, obtenido ${JSON.stringify(r)}`);
});

testCase('Ecuación x^2 - 9 = 0: detecta raíz faltante si solo responde "x = 3"', () => {
  const r = validateEquation('x = 3', 'x^2 - 9 = 0', [-3, 3]);
  assert(r.valid === false && r.code === 'MISSING_SOLUTIONS', `Esperado MISSING_SOLUTIONS, obtenido ${JSON.stringify(r)}`);
});

// --- 4. VALIDADORES NUMÉRICO, INECUACIONES Y CONJUNTOS ---
testCase('Numérico: 2/(sqrt(5)-1) - (sqrt(5)+1)/2 === 0', () => {
  const r = validateNumeric('\\frac{2}{\\sqrt{5}-1} - \\frac{\\sqrt{5}+1}{2}', '0');
  assert(r.valid === true, `Esperado valid: true, obtenido ${JSON.stringify(r)}`);
});

testCase('Inecuación: (-inf, -3) U [1, +inf) equivalente en extremos abiertos/cerrados', () => {
  const ok = validateInequality('(-inf, -3) \\cup [1, +inf)', '(-inf, -3) U [1, +inf)');
  const bad = validateInequality('(-inf, -3] U [1, +inf)', '(-inf, -3) U [1, +inf)');
  assert(ok.valid === true, 'Esperado válido');
  assert(bad.valid === false && bad.code === 'INTERVAL_MISMATCH', 'Debe detectar borde -3 cerrado vs abierto');
});

testCase('Conjunto finito: {-1, 0, 1, 2} === {2, 1, 0, -1}', () => {
  const r = validateFiniteSet('{-1, 0, 1, 2}', '{2, 1, 0, -1}');
  assert(r.valid === true, `Esperado valid: true, obtenido ${JSON.stringify(r)}`);
});

// --- 5. VALIDACIÓN DE PROCEDIMIENTOS PASO A PASO ---
testCase('Procedimiento válido: 2(x+3)-4 -> 2x+6-4 -> 2x+2', () => {
  const r = analyzeProcedure('2(x + 3) - 4', ['2x + 6 - 4', '2x + 2'], '2(x + 1)');
  assert(r.valid === true && r.allStepsValid && r.matchesFinal, `Esperado procedimiento válido, obtenido ${JSON.stringify(r)}`);
});

testCase('Procedimiento con error en paso 2: 2(x+3)-4 -> 2x+3-4', () => {
  const r = analyzeProcedure('2(x + 3) - 4', ['2x + 3 - 4', '2x - 1'], '2x + 2');
  assert(r.valid === false && r.firstErrorStep?.stepNumber === 1, `Esperado error en paso 1, obtenido ${JSON.stringify(r)}`);
});

// --- 6. ADAPTADOR NO INVASIVO ---
testCase('Adaptador preserva múltiple opción y soporta validación matemática', () => {
  const mc = validateExerciseResponse({ correctAnswer: 2 }, 2);
  const math = validateExerciseResponse({ mathValidation: { type: 'algebraic', expected: '(x-3)(x+3)' } }, 'x^2 - 9');
  assert(mc.valid === true && mc.mode === 'multiple-choice', 'MC falló');
  assert(math.valid === true && math.mode === 'math-engine', 'Math adapter falló');
});

// --- 7. CASOS LÍMITE: ANIDADOS, DIVISIÓN POR CERO, RADICALES, LOGARITMOS, SINTAXIS ---
testCase('Límite: expresiones anidadas ((x+1)^2 - 1)/x vs x + 2 (dominio distinto en x=0)', () => {
  const r = checkEquivalence('((x+1)^2 - 1)/x', 'x + 2', { requireSameDomain: true });
  assert(r.equivalent === false && r.reason === 'DOMAIN_MISMATCH', `Esperado DOMAIN_MISMATCH, obtenido ${JSON.stringify(r)}`);
});

testCase('Límite: división por cero numérica 1/(2 - 2)', () => {
  const r = validateNumeric('1/(2 - 2)', '0');
  assert(r.valid === false && r.code === 'EVAL_ERROR', `Esperado EVAL_ERROR, obtenido ${JSON.stringify(r)}`);
});

testCase('Límite: raíz de negativo sqrt(-4) rechazada', () => {
  const r = validateNumeric('sqrt(-4)', '2');
  assert(r.valid === false && r.code === 'EVAL_ERROR', `Esperado EVAL_ERROR, obtenido ${JSON.stringify(r)}`);
});

testCase('Límite: logaritmo de no positivo log(x) vs log(-x) no equivalentes', () => {
  const r = checkEquivalence('log(x)', 'log(-x)', { requireSameDomain: true });
  assert(r.equivalent === false && r.reason === 'DOMAIN_MISMATCH', `Esperado DOMAIN_MISMATCH, obtenido ${JSON.stringify(r)}`);
});

testCase('Límite: errores de sintaxis (paréntesis sin cerrar / carácter inválido)', () => {
  const r1 = validateSymbolicExpression('2(x + 3', '2x + 6');
  const r2 = validateSymbolicExpression('2x @ 3', '2x + 3');
  assert(r1.valid === false && r1.code === 'SYNTAX_ERROR' && r1.category === 'SYNTAX_ERROR', 'Debe detectar paréntesis abierto');
  assert(r2.valid === false && r2.code === 'SYNTAX_ERROR', 'Debe detectar carácter inválido');
});

testCase('Diagnóstico: error de factorización en (2x-3)(3x+2) vs (2x+3)(3x-2)', () => {
  const r = validateSymbolicExpression('(2x+3)(3x-2)', '(2x-3)(3x+2)');
  assert(r.valid === false && r.category === 'FACTORIZATION_ERROR', `Esperado FACTORIZATION_ERROR, obtenido ${JSON.stringify(r)}`);
});

// --- 8. INTEGRACIÓN CON EJERCICIOS REALES DE CURRICULUM.JS ---
testCase('Integración currículo: todos los ejercicios con mathValidation aceptan su respuesta esperada', () => {
  const openExercises = CURRICULUM.flatMap(l => l.topics).flatMap(t => t.exercises).filter(e => e.mathValidation);
  assert(openExercises.length >= 8, `Se esperaban >= 8 ejercicios abiertos, encontrados ${openExercises.length}`);
  for (const ex of openExercises) {
    const res = validateExerciseResponse(ex, ex.mathValidation.expected);
    assert(res.valid === true && res.category === 'CORRECT', `Falló ejercicio ${ex.id}: ${JSON.stringify(res)}`);
  }
});

fs.writeFileSync('scratch/math-engine-report.json', JSON.stringify(report, null, 2), 'utf8');
console.log(`\nMath Engine Tests: ${report.passed}/${report.total} passed.`);
if (report.status !== 'SUCCESS') process.exit(1);
