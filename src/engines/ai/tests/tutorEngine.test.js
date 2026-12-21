import fs from 'fs';
import { diagnoseStudentResponse } from '../core/tutorEngine.js';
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
  'status',
  'errorCategory',
  'misconception',
  'concept',
  'severity',
  'confidence',
  'evidence',
  'recommendedStrategy',
  'nextAction'
];

function assertContract(d) {
  for (const k of REQUIRED_KEYS) {
    assert(Object.prototype.hasOwnProperty.call(d, k), `Falta clave obligatoria "${k}" en contrato`);
  }
}

// 1. Respuesta correcta (integración real con motor matemático)
testCase('Respuesta correcta: (x-3)(x+3) para x^2-9', () => {
  const exercise = { id: 't-1', mathValidation: { type: 'algebraic', expected: 'x^2 - 9' } };
  const validationResult = validateExerciseResponse(exercise, '(x-3)(x+3)');
  const diag = diagnoseStudentResponse({
    exercise,
    levelId: 'etapa-0',
    topicId: 'factorizacion-ruffini',
    studentResponse: '(x-3)(x+3)',
    validationResult
  });
  assertContract(diag);
  assert(diag.status === 'CORRECT' && diag.errorCategory === 'NONE' && diag.confidence === 1, JSON.stringify(diag));
});

// 2. Categoría: Omisión del valor absoluto (RADICAL_ABS_OMITTED)
testCase('Error conceptual: sqrt(x^2) respondido como x (RADICAL_ABS_OMITTED)', () => {
  const exercise = { id: 't-rad', mathValidation: { type: 'algebraic', expected: '|x|' } };
  const validationResult = validateExerciseResponse(exercise, 'x');
  const diag = diagnoseStudentResponse({
    exercise,
    levelId: 'etapa-3',
    topicId: 'inecuaciones-valor-absoluto',
    studentResponse: 'x',
    validationResult
  });
  assertContract(diag);
  assert(diag.status === 'INCORRECT', 'Debe ser INCORRECT');
  assert(diag.misconception?.id === 'RADICAL_ABS_OMITTED', `Esperado RADICAL_ABS_OMITTED, got ${diag.misconception?.id}`);
  assert(diag.recommendedStrategy === 'SOCRATIC_PROBE', `Estrategia inesperada: ${diag.recommendedStrategy}`);
});

// 3. Categoría: Error de signos (SIGN_ERROR)
testCase('Error de signo: -(2x + 6) vs 2x + 6', () => {
  const exercise = { id: 't-sign', mathValidation: { type: 'algebraic', expected: '2x + 6' } };
  const validationResult = validateExerciseResponse(exercise, '-(2x + 6)');
  const diag = diagnoseStudentResponse({
    exercise,
    levelId: 'etapa-0',
    topicId: 'aritmetica-operatoria',
    studentResponse: '-(2x + 6)',
    validationResult
  });
  assertContract(diag);
  assert(diag.errorCategory === 'SIGN_ERROR' && diag.misconception?.id === 'SIGN_INVERSION', JSON.stringify(diag));
});

// 4. Categoría: Factorización incorrecta (FACTORIZATION_ERROR)
testCase('Error de factorización: (2x+3)(3x-2) vs (2x-3)(3x+2)', () => {
  const exercise = { id: 't-fact', mathValidation: { type: 'algebraic', expected: '(2x-3)(3x+2)' } };
  const validationResult = validateExerciseResponse(exercise, '(2x+3)(3x-2)');
  const diag = diagnoseStudentResponse({
    exercise,
    levelId: 'etapa-0',
    topicId: 'factorizacion-ruffini',
    studentResponse: '(2x+3)(3x-2)',
    validationResult
  });
  assertContract(diag);
  assert(diag.errorCategory === 'FACTORIZATION_ERROR' && diag.misconception?.id === 'FACTORIZATION_ERROR', JSON.stringify(diag));
});

// 5. Categoría: Pérdida de restricciones del dominio (DOMAIN_RESTRICTION_LOST)
testCase('Pérdida de dominio: (x^2 - 1)/(x - 1) vs x + 1', () => {
  const exercise = { id: 't-dom', mathValidation: { type: 'algebraic', expected: '(x^2 - 1)/(x - 1)' } };
  const validationResult = validateExerciseResponse(exercise, 'x + 1');
  const diag = diagnoseStudentResponse({
    exercise,
    levelId: 'etapa-4',
    topicId: 'funciones-composicion-inversa',
    studentResponse: 'x + 1',
    validationResult
  });
  assertContract(diag);
  assert(diag.errorCategory === 'DOMAIN_RESTRICTION_LOST' && diag.misconception?.id === 'DOMAIN_RESTRICTION_LOST', JSON.stringify(diag));
});

// 6. Categoría: Error de intervalos (INTERVAL_ERROR)
testCase('Error de intervalos: (-inf, -3] U [1, +inf) vs (-inf, -3) U [1, +inf)', () => {
  const exercise = { id: 't-int', mathValidation: { type: 'inequality', expected: '(-inf, -3) U [1, +inf)' } };
  const validationResult = validateExerciseResponse(exercise, '(-inf, -3] U [1, +inf)');
  const diag = diagnoseStudentResponse({
    exercise,
    levelId: 'etapa-3',
    topicId: 'inecuaciones-valor-absoluto',
    studentResponse: '(-inf, -3] U [1, +inf)',
    validationResult
  });
  assertContract(diag);
  assert(diag.errorCategory === 'INTERVAL_ERROR' && diag.misconception?.id === 'INTERVAL_BOUNDARY_ERROR', JSON.stringify(diag));
});

// 7. Categoría: Error de cálculo numérico (CALCULATION_ERROR)
testCase('Error de cálculo: 5 vs 4', () => {
  const exercise = { id: 't-calc', mathValidation: { type: 'numeric', expected: '4' } };
  const validationResult = validateExerciseResponse(exercise, '5');
  const diag = diagnoseStudentResponse({
    exercise,
    levelId: 'etapa-0',
    topicId: 'aritmetica-operatoria',
    studentResponse: '5',
    validationResult
  });
  assertContract(diag);
  assert(diag.errorCategory === 'CALCULATION_ERROR' && diag.misconception?.id === 'ALGEBRAIC_EQUIVALENCE_ERROR', JSON.stringify(diag));
});

// 8. Categoría: Error de sintaxis (SYNTAX_ERROR)
testCase('Error de sintaxis: 2(x + 3', () => {
  const exercise = { id: 't-syn', mathValidation: { type: 'algebraic', expected: '2x + 6' } };
  const validationResult = validateExerciseResponse(exercise, '2(x + 3');
  const diag = diagnoseStudentResponse({
    exercise,
    levelId: 'etapa-0',
    topicId: 'aritmetica-operatoria',
    studentResponse: '2(x + 3',
    validationResult
  });
  assertContract(diag);
  assert(diag.status === 'SYNTAX_ERROR' && diag.errorCategory === 'SYNTAX_ERROR' && diag.nextAction === 'FIX_NOTATION', JSON.stringify(diag));
});

// 9. Error desconocido -> UNKNOWN
testCase('Error desconocido devuelve UNKNOWN sin inventar diagnóstico', () => {
  const diag = diagnoseStudentResponse({
    studentResponse: 'algo',
    validationResult: { valid: false, code: 'SOME_UNKNOWN_CODE', category: 'MYSTERY_CAT', message: 'Fallo desconocido' }
  });
  assertContract(diag);
  assert(diag.status === 'UNKNOWN' && diag.errorCategory === 'UNKNOWN' && diag.misconception === null, JSON.stringify(diag));
});

// 10. Diagnósticos incompletos (null / {}) -> UNKNOWN
testCase('Diagnóstico incompleto o nulo devuelve UNKNOWN con confidence 0', () => {
  const diagNull = diagnoseStudentResponse({ validationResult: null });
  const diagEmpty = diagnoseStudentResponse({ validationResult: {} });
  assertContract(diagNull);
  assertContract(diagEmpty);
  assert(diagNull.status === 'UNKNOWN' && diagNull.confidence === 0, JSON.stringify(diagNull));
  assert(diagEmpty.status === 'UNKNOWN' && diagEmpty.confidence === 0, JSON.stringify(diagEmpty));
});

// 11. Ausencia de historial vs error recurrente
testCase('Distingue error aislado (sin historial) de dificultad recurrente (con historial)', () => {
  const exercise = { id: 't-rec', mathValidation: { type: 'algebraic', expected: '2x + 6' } };
  const validationResult = validateExerciseResponse(exercise, '-(2x + 6)');

  const isolated = diagnoseStudentResponse({
    exercise,
    topicId: 'aritmetica-operatoria',
    studentResponse: '-(2x + 6)',
    validationResult,
    history: []
  });
  assert(isolated.isRecurring === false && isolated.severity !== 'HIGH', 'Sin historial no debe marcarse recurrente');

  const recurring = diagnoseStudentResponse({
    exercise,
    topicId: 'aritmetica-operatoria',
    studentResponse: '-(2x + 6)',
    validationResult,
    history: [
      { errorCategory: 'SIGN_ERROR' },
      { errorCategory: 'SIGN_ERROR' }
    ]
  });
  assert(recurring.isRecurring === true && recurring.severity === 'HIGH' && recurring.recommendedStrategy === 'ADAPTIVE_REINFORCEMENT', JSON.stringify(recurring));
});

// 12. Competencias curriculares no identificadas
testCase('Competencias no identificadas devuelven UNIDENTIFIED_CONCEPT o concepto de respaldo sin fallar', () => {
  const diag = diagnoseStudentResponse({
    topicId: 'tema-inexistente',
    validationResult: { valid: true, code: 'VALID', category: 'CORRECT' }
  });
  assertContract(diag);
  assert(diag.contextSummary.competencyIdentified === false && diag.concept === 'UNIDENTIFIED_CONCEPT', JSON.stringify(diag));
});

// 13. Confianza insuficiente (ej. MC_INCORRECT sin historial) -> UNKNOWN
testCase('Confianza insuficiente (MC_INCORRECT sin historial) devuelve UNKNOWN en lugar de atribuir dificultad conceptual', () => {
  const validationResult = validateExerciseResponse({ correctAnswer: 0 }, 1);
  const diag = diagnoseStudentResponse({
    topicId: 'aritmetica-operatoria',
    studentResponse: 1,
    validationResult,
    history: null
  });
  assertContract(diag);
  assert(diag.status === 'UNKNOWN' && diag.errorCategory === 'UNKNOWN' && diag.confidence < 0.5 && diag.misconception === null, JSON.stringify(diag));
});

fs.writeFileSync('scratch/tutor-engine-report.json', JSON.stringify(report, null, 2), 'utf8');
console.log(`\nTutor Engine Phase 5.1 Tests: ${report.passed}/${report.total} passed.`);
if (report.status !== 'SUCCESS') process.exit(1);
