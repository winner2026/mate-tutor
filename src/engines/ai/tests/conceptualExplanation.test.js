import fs from 'fs';
import { diagnoseStudentResponse } from '../core/tutorEngine.js';
import { generateExplanation } from '../strategies/conceptualExplanation.js';
import { buildTutorPrompt } from '../prompts/tutorPrompts.js';
import { validateExerciseResponse } from '../../math/adapters/exerciseAdapter.js';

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

const REQUIRED_KEYS = [
  'type',
  'concept',
  'explanation',
  'mathematicalRule',
  'workedExample',
  'hint',
  'guidingQuestion',
  'revealSolution',
  'nextStep',
  'levelAdaptation',
  'sourceDiagnostic'
];

function assertContract(exp) {
  for (const k of REQUIRED_KEYS) {
    assert(Object.prototype.hasOwnProperty.call(exp, k), `Falta clave "${k}" en explicación`);
  }
}

// 1. RADICAL_ABS_OMITTED (DOMAIN_MISMATCH)
testCase('Estrategia RADICAL_ABS_OMITTED: regla |x|, pregunta socrática, sin revelar solución', () => {
  const ex = { id: 'e-rad', mathValidation: { type: 'algebraic', expected: '|x|' } };
  const diag = diagnoseStudentResponse({
    exercise: ex,
    levelId: 'etapa-3',
    topicId: 'inecuaciones-valor-absoluto',
    studentResponse: 'x',
    validationResult: validateExerciseResponse(ex, 'x')
  });
  const exp = generateExplanation(diag);
  assertContract(exp);
  assert(exp.type === 'CONCEPTUAL_GUIDANCE', exp.type);
  assert(exp.mathematicalRule.includes('|x|'), exp.mathematicalRule);
  assert(exp.revealSolution === false, 'No debe revelar solución');
  assert(Boolean(exp.guidingQuestion), 'Debe incluir pregunta orientadora');
});

// 2. SIGN_ERROR
testCase('Estrategia SIGN_ERROR: corrección procedimental y ejemplo equivalente', () => {
  const ex = { id: 'e-sign', mathValidation: { type: 'algebraic', expected: '2x + 6' } };
  const diag = diagnoseStudentResponse({
    exercise: ex,
    levelId: 'etapa-0',
    topicId: 'aritmetica-operatoria',
    studentResponse: '-(2x + 6)',
    validationResult: validateExerciseResponse(ex, '-(2x + 6)')
  });
  const exp = generateExplanation(diag);
  assertContract(exp);
  assert(exp.type === 'PROCEDURAL_CORRECTION' && exp.workedExample !== null && exp.revealSolution === false);
});

// 3. FACTORIZATION_ERROR
testCase('Estrategia FACTORIZATION_ERROR: estructura de factorización y comprobación', () => {
  const ex = { id: 'e-fac', mathValidation: { type: 'algebraic', expected: '(2x-3)(3x+2)' } };
  const diag = diagnoseStudentResponse({
    exercise: ex,
    levelId: 'etapa-0',
    topicId: 'factorizacion-ruffini',
    studentResponse: '(2x+3)(3x-2)',
    validationResult: validateExerciseResponse(ex, '(2x+3)(3x-2)')
  });
  const exp = generateExplanation(diag);
  assertContract(exp);
  assert(exp.type === 'PROCEDURAL_CORRECTION' && exp.revealSolution === false && Boolean(exp.hint));
});

// 4. DOMAIN_RESTRICTION_LOST
testCase('Estrategia DOMAIN_RESTRICTION_LOST: recuperar restricciones antes de simplificar', () => {
  const ex = { id: 'e-drl', mathValidation: { type: 'algebraic', expected: '(x^2 - 1)/(x - 1)' } };
  const diag = diagnoseStudentResponse({
    exercise: ex,
    levelId: 'etapa-4',
    topicId: 'funciones-composicion-inversa',
    studentResponse: 'x + 1',
    validationResult: validateExerciseResponse(ex, 'x + 1')
  });
  const exp = generateExplanation(diag);
  assertContract(exp);
  assert(exp.type === 'CONCEPTUAL_GUIDANCE' && exp.sourceDiagnostic.errorCategory === 'DOMAIN_RESTRICTION_LOST');
});

// 5. DOMAIN_MISMATCH genérico (sin RADICAL_ABS_OMITTED)
testCase('Estrategia DOMAIN_MISMATCH: contraste de dominios con contraejemplo', () => {
  const diag = diagnoseStudentResponse({
    levelId: 'etapa-4',
    topicId: 'funciones-composicion-inversa',
    studentResponse: 'log(-x)',
    validationResult: { valid: false, code: 'DOMAIN_MISMATCH', category: 'DOMAIN_MISMATCH', message: 'Dominio distinto' }
  });
  const exp = generateExplanation(diag);
  assertContract(exp);
  assert(exp.type === 'CONCEPTUAL_GUIDANCE' && exp.mathematicalRule.includes('D_f = D_g'));
});

// 6. INTERVAL_ERROR
testCase('Estrategia INTERVAL_ERROR: revisión de extremos abiertos/cerrados', () => {
  const ex = { id: 'e-int', mathValidation: { type: 'inequality', expected: '(-inf, -3) U [1, +inf)' } };
  const diag = diagnoseStudentResponse({
    exercise: ex,
    levelId: 'etapa-3',
    topicId: 'inecuaciones-valor-absoluto',
    studentResponse: '(-inf, -3] U [1, +inf)',
    validationResult: validateExerciseResponse(ex, '(-inf, -3] U [1, +inf)')
  });
  const exp = generateExplanation(diag);
  assertContract(exp);
  assert(exp.type === 'PROCEDURAL_CORRECTION' && exp.revealSolution === false);
});

// 7. CALCULATION_ERROR: sin teoría innecesaria
testCase('Estrategia CALCULATION_ERROR: evita teoría innecesaria (workedExample y mathematicalRule null)', () => {
  const ex = { id: 'e-num', mathValidation: { type: 'numeric', expected: '4' } };
  const diag = diagnoseStudentResponse({
    exercise: ex,
    levelId: 'etapa-0',
    topicId: 'aritmetica-operatoria',
    studentResponse: '5',
    validationResult: validateExerciseResponse(ex, '5')
  });
  const exp = generateExplanation(diag);
  assertContract(exp);
  assert(exp.type === 'PROCEDURAL_CORRECTION' && exp.workedExample === null && exp.mathematicalRule === null);
});

// 8. SYNTAX_ERROR
testCase('Estrategia SYNTAX_ERROR: ayuda a corregir notación y pide reintentar', () => {
  const ex = { id: 'e-syn', mathValidation: { type: 'algebraic', expected: '2x + 6' } };
  const diag = diagnoseStudentResponse({
    exercise: ex,
    levelId: 'etapa-0',
    studentResponse: '2(x + 3',
    validationResult: validateExerciseResponse(ex, '2(x + 3')
  });
  const exp = generateExplanation(diag);
  assertContract(exp);
  assert(exp.type === 'SYNTAX_HELP' && exp.nextStep === 'FIX_SYNTAX_AND_RETRY' && exp.revealSolution === false);
});

// 9. UNKNOWN
testCase('Estrategia UNKNOWN: pregunta diagnóstica sin atribuir dificultad', () => {
  const diag = diagnoseStudentResponse({ validationResult: null });
  const exp = generateExplanation(diag);
  assertContract(exp);
  assert(exp.type === 'DIAGNOSTIC_PROBE' && exp.sourceDiagnostic.isHypothesis === false && exp.revealSolution === false);
});

// 10. CORRECT
testCase('Estrategia CORRECT: refuerzo positivo breve y avance', () => {
  const ex = { id: 'e-ok', mathValidation: { type: 'numeric', expected: '4' } };
  const diag = diagnoseStudentResponse({
    exercise: ex,
    levelId: 'etapa-0',
    topicId: 'aritmetica-operatoria',
    studentResponse: '4',
    validationResult: validateExerciseResponse(ex, '4')
  });
  const exp = generateExplanation(diag);
  assertContract(exp);
  assert(exp.type === 'POSITIVE_REINFORCEMENT' && exp.nextStep === 'PROCEED_TO_NEXT' && exp.revealSolution === false);
});

// 11. Adaptación curricular por niveles
testCase('Adaptación curricular diferencia etapa-0, etapa-5 y etapa-9', () => {
  const diag = diagnoseStudentResponse({ validationResult: { valid: true, code: 'VALID', category: 'CORRECT' } });
  const e0 = generateExplanation(diag, { levelId: 'etapa-0' });
  const e5 = generateExplanation(diag, { levelId: 'etapa-5' });
  const e9 = generateExplanation(diag, { levelId: 'etapa-9' });
  assert(e0.levelAdaptation.tier === 'INITIAL_FOUNDATION' && e0.levelAdaptation.avoidsAdvancedJargon === true);
  assert(e5.levelAdaptation.tier === 'INTERMEDIATE_PI' && e5.levelAdaptation.avoidsAdvancedJargon === true);
  assert(e9.levelAdaptation.tier === 'ADVANCED_PI_BRIDGE' && e9.levelAdaptation.avoidsAdvancedJargon === false);
});

// 12. Generador de prompts (tutorPrompts.js)
testCase('buildTutorPrompt genera systemPrompt y userPrompt respetando restricciones', () => {
  const ex = { id: 'e-p', question: 'Simplifica $\\sqrt{x^2}$', mathValidation: { type: 'algebraic', expected: '|x|' } };
  const diag = diagnoseStudentResponse({
    exercise: ex,
    levelId: 'etapa-3',
    topicId: 'inecuaciones-valor-absoluto',
    studentResponse: 'x',
    validationResult: validateExerciseResponse(ex, 'x')
  });
  const exp = generateExplanation(diag);
  const prompt = buildTutorPrompt({ diagnosis: diag, structuredExplanation: exp, exerciseQuestion: ex.question });
  assert(prompt.systemPrompt.includes('KaTeX'), 'Debe exigir KaTeX');
  assert(prompt.userPrompt.includes('NO'), 'Debe indicar que no revele la solución');
  assert(prompt.constraints.mustNotContradictValidator === true);
});

fs.writeFileSync('scratch/conceptual-explanation-report.json', JSON.stringify(report, null, 2), 'utf8');
console.log(`\nConceptual Explanation Phase 5.2 Tests: ${report.passed}/${report.total} passed.`);
if (report.status !== 'SUCCESS') process.exit(1);
