import fs from 'fs';
import { recommendNextPractice } from './adaptiveReviewEngine.js';
import { ADAPTIVE_ACTIONS } from './adaptiveDecision.js';
import { createEmptyMemory } from '../memory/memoryMigration.js';
import { applyLearningEvent } from '../memory/pedagogicalMemory.js';
import { LEARNING_EVENT_TYPES } from '../memory/learningEventRecorder.js';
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

const ALL_CONTRACT_KEYS = [
  'recommendedAction',
  'conceptId',
  'competencyId',
  'priority',
  'reason',
  'recommendedExerciseId',
  'alternativeExerciseIds',
  'masteryState',
  'misconceptionStatus',
  'requiresConceptualReview',
  'decisionEvidence'
];

function assertContract(d) {
  for (const k of ALL_CONTRACT_KEYS) {
    assert(Object.prototype.hasOwnProperty.call(d, k), `Falta clave obligatoria "${k}"`);
  }
}

// 1. NEEDS_REVIEW (máxima prioridad)
testCase('1. Prioriza NEEDS_REVIEW por encima de RECURRING y DEVELOPING', () => {
  const mem = createEmptyMemory('u1');
  mem.concepts['aritmetica-operatoria'] = {
    status: 'NEEDS_REVIEW',
    attempts: 6,
    errorsSinceConsolidation: 2,
    lastPracticedAt: '2026-12-10T00:00:00.000Z'
  };
  mem.concepts['factorizacion-ruffini'] = {
    status: 'DEVELOPING',
    attempts: 2,
    independentCorrectCount: 1,
    lastPracticedAt: '2026-12-15T00:00:00.000Z'
  };
  mem.misconceptions['SIGN_INVERSION'] = {
    status: 'RECURRING',
    occurrences: 2,
    resolvedOccurrences: 0,
    competencyIds: ['factorizacion-ruffini'],
    lastOccurrenceAt: '2026-12-18T00:00:00.000Z'
  };

  const dec = recommendNextPractice({
    memory: mem,
    completedTopics: ['aritmetica-operatoria'],
    currentLevelId: 'etapa-0',
    nowIso: '2026-12-20T00:00:00.000Z'
  });
  assertContract(dec);
  assert(dec.recommendedAction === ADAPTIVE_ACTIONS.REVIEW_CONCEPT);
  assert(dec.masteryState === 'NEEDS_REVIEW');
  assert(dec.requiresConceptualReview === true);
});

// 2. Dificultades RECURRING
testCase('2. Prioriza dificultad RECURRING sobre DEVELOPING', () => {
  const mem = createEmptyMemory('u2');
  mem.concepts['factorizacion-ruffini'] = {
    status: 'DEVELOPING',
    attempts: 2,
    independentCorrectCount: 1,
    lastPracticedAt: '2026-12-18T00:00:00.000Z'
  };
  mem.misconceptions['FACTORIZATION_ERROR'] = {
    status: 'RECURRING',
    occurrences: 3,
    resolvedOccurrences: 0,
    competencyIds: ['factorizacion-ruffini'],
    lastOccurrenceAt: '2026-12-19T00:00:00.000Z'
  };

  const dec = recommendNextPractice({
    memory: mem,
    completedTopics: ['aritmetica-operatoria'],
    currentLevelId: 'etapa-0',
    nowIso: '2026-12-20T00:00:00.000Z'
  });
  assertContract(dec);
  assert(dec.recommendedAction === ADAPTIVE_ACTIONS.RETRY_WITH_VARIATION);
  assert(dec.misconceptionStatus === 'RECURRING');
});

// 3. Conceptos DEVELOPING
testCase('3. Recomienda PRACTICE_CONCEPT para conceptos DEVELOPING', () => {
  const mem = createEmptyMemory('u3');
  mem.concepts['aritmetica-operatoria'] = {
    status: 'DEVELOPING',
    attempts: 2,
    independentCorrectCount: 1,
    lastPracticedAt: '2026-12-19T00:00:00.000Z'
  };
  const dec = recommendNextPractice({
    memory: mem,
    completedTopics: ['aritmetica-operatoria'],
    currentLevelId: 'etapa-0',
    nowIso: '2026-12-20T00:00:00.000Z'
  });
  assertContract(dec);
  assert(dec.recommendedAction === ADAPTIVE_ACTIONS.PRACTICE_CONCEPT && dec.masteryState === 'DEVELOPING');
});

// 4. Conceptos NOT_ASSESSED
testCase('4. Detecta competencias NOT_ASSESSED del tema actual', () => {
  const mem = createEmptyMemory('u4');
  const dec = recommendNextPractice({
    memory: mem,
    currentLevelId: 'etapa-0',
    currentTopicId: 'aritmetica-operatoria',
    nowIso: '2026-12-20T00:00:00.000Z'
  });
  assertContract(dec);
  assert(dec.recommendedAction === ADAPTIVE_ACTIONS.PRACTICE_CONCEPT && dec.masteryState === 'NOT_ASSESSED');
  assert(dec.recommendedExerciseId !== null);
});

// 5. Conceptos CONSOLIDATED recientes -> ADVANCE_TO_TRANSFER
testCase('5. Concepto CONSOLIDATED reciente propone ADVANCE_TO_TRANSFER', () => {
  const mem = createEmptyMemory('u5');
  mem.concepts['factorizacion-ruffini'] = {
    status: 'CONSOLIDATED',
    independentCorrectCount: 3,
    lastPracticedAt: '2026-12-19T00:00:00.000Z',
    lastDemonstratedAt: '2026-12-19T00:00:00.000Z'
  };
  const dec = recommendNextPractice({
    memory: mem,
    completedTopics: ['aritmetica-operatoria'],
    currentLevelId: 'etapa-0',
    nowIso: '2026-12-20T00:00:00.000Z'
  });
  assertContract(dec);
  assert(dec.recommendedAction === ADAPTIVE_ACTIONS.ADVANCE_TO_TRANSFER);
});

// 6. Recuperación espaciada
testCase('6. Concepto CONSOLIDATED tras >= 7 días dispara SPACED_RETRIEVAL', () => {
  const mem = createEmptyMemory('u6');
  mem.concepts['factorizacion-ruffini'] = {
    status: 'CONSOLIDATED',
    independentCorrectCount: 3,
    lastPracticedAt: '2026-12-01T00:00:00.000Z',
    lastDemonstratedAt: '2026-12-01T00:00:00.000Z'
  };
  const dec = recommendNextPractice({
    memory: mem,
    completedTopics: ['aritmetica-operatoria'],
    currentLevelId: 'etapa-0',
    nowIso: '2026-12-20T00:00:00.000Z'
  });
  assertContract(dec);
  assert(dec.recommendedAction === ADAPTIVE_ACTIONS.SPACED_RETRIEVAL);
  assert(dec.decisionEvidence.spacedRetrieval.daysSinceLastPractice === 19);
});

// 7. Selección de ejercicios compatibles existentes en currículo
testCase('7. Selección devuelve un exerciseId real existente en CURRICULUM', () => {
  const mem = createEmptyMemory('u7');
  mem.concepts['aritmetica-operatoria'] = { status: 'DEVELOPING', independentCorrectCount: 1, lastPracticedAt: '2026-12-19T00:00:00.000Z' };
  const dec = recommendNextPractice({ memory: mem, currentLevelId: 'etapa-0' });
  const allIds = new Set(CURRICULUM.flatMap(l => l.topics).flatMap(t => t.exercises).map(e => e.id));
  assert(allIds.has(dec.recommendedExerciseId), `ID no encontrado en currículo: ${dec.recommendedExerciseId}`);
});

// 8. Ausencia de ejercicios disponibles -> no inventa IDs
testCase('8. Si no hay ejercicios compatibles, devuelve recommendedExerciseId null sin inventar IDs', () => {
  const mem = createEmptyMemory('u8');
  mem.concepts['competencia-inexistente'] = { status: 'NEEDS_REVIEW', errorsSinceConsolidation: 2, lastPracticedAt: '2026-12-19T00:00:00.000Z' };
  const dec = recommendNextPractice({ memory: mem, currentLevelId: 'etapa-0' });
  assert(dec.recommendedExerciseId === null && dec.recommendedAction === ADAPTIVE_ACTIONS.REVIEW_CONCEPT);
});

// 9. Respeto de prerrequisitos y nivel actual
testCase('9. Respeta nivel curricular actual y no salta a niveles superiores', () => {
  const mem = createEmptyMemory('u9');
  // Competencia de etapa-6 (límites) mientras el estudiante está en etapa-0
  mem.concepts['limites-indeterminaciones'] = { status: 'DEVELOPING', independentCorrectCount: 1, lastPracticedAt: '2026-12-19T00:00:00.000Z' };
  const dec = recommendNextPractice({ memory: mem, currentLevelId: 'etapa-0' });
  assert(dec.recommendedExerciseId === null, 'No debe recomendar ejercicios de etapa-6 estando en etapa-0');
});

// 10. Prevención de recomendaciones duplicadas / recién resueltas
testCase('10. Evita recomendar el ejercicio actual o recién resuelto', () => {
  let mem = createEmptyMemory('u10');
  mem = applyLearningEvent(mem, {
    type: LEARNING_EVENT_TYPES.ANSWER_CORRECT,
    exerciseId: 'ex-0-1c',
    competencyId: 'aritmetica-operatoria',
    assisted: false
  }).memory;

  const dec = recommendNextPractice({
    memory: mem,
    currentLevelId: 'etapa-0',
    currentExerciseId: 'ex-0-1e'
  });
  assert(dec.recommendedExerciseId !== 'ex-0-1c' && dec.recommendedExerciseId !== 'ex-0-1e', JSON.stringify(dec));
});

// 11. Memoria vacía
testCase('11. Memoria vacía sin competencias devuelve NO_RECOMMENDATION', () => {
  const mem = createEmptyMemory('u11');
  const dec = recommendNextPractice({ memory: mem });
  assertContract(dec);
  assert(dec.recommendedAction === ADAPTIVE_ACTIONS.NO_RECOMMENDATION);
});

// 12. Datos corruptos o incompletos
testCase('12. Datos corruptos (null / {}) devuelven NO_RECOMMENDATION sin lanzar error', () => {
  const d1 = recommendNextPractice({ memory: null });
  const d2 = recommendNextPractice({ memory: {} });
  assert(d1.recommendedAction === ADAPTIVE_ACTIONS.NO_RECOMMENDATION);
  assert(d2.recommendedAction === ADAPTIVE_ACTIONS.NO_RECOMMENDATION);
});

// 13. Aislamiento por estudiante
testCase('13. Estudiantes distintos reciben recomendaciones independientes según su memoria', () => {
  const memA = createEmptyMemory('ana');
  memA.concepts['aritmetica-operatoria'] = { status: 'NEEDS_REVIEW', errorsSinceConsolidation: 2, lastPracticedAt: '2026-12-19T00:00:00.000Z' };

  const memB = createEmptyMemory('luis');
  memB.concepts['factorizacion-ruffini'] = { status: 'CONSOLIDATED', independentCorrectCount: 3, lastPracticedAt: '2026-12-19T00:00:00.000Z', lastDemonstratedAt: '2026-12-19T00:00:00.000Z' };

  const dA = recommendNextPractice({ memory: memA, currentLevelId: 'etapa-0', nowIso: '2026-12-20T00:00:00.000Z' });
  const dB = recommendNextPractice({ memory: memB, currentLevelId: 'etapa-0', nowIso: '2026-12-20T00:00:00.000Z' });
  assert(dA.competencyId === 'aritmetica-operatoria' && dB.competencyId === 'factorizacion-ruffini');
});

// 14. Evidencia insuficiente
testCase('14. Evidencia insuficiente devuelve NO_RECOMMENDATION', () => {
  const mem = createEmptyMemory('u14');
  const dec = recommendNextPractice({ memory: mem, availableCompetencies: [] });
  assert(dec.recommendedAction === ADAPTIVE_ACTIONS.NO_RECOMMENDATION);
});

// 15. Determinismo
testCase('15. Decisiones deterministas ante entradas idénticas', () => {
  const mem = createEmptyMemory('u15');
  mem.concepts['factorizacion-ruffini'] = { status: 'DEVELOPING', independentCorrectCount: 1, lastPracticedAt: '2026-12-18T00:00:00.000Z' };
  const input = { memory: mem, currentLevelId: 'etapa-0', nowIso: '2026-12-20T00:00:00.000Z' };
  const d1 = recommendNextPractice(input);
  const d2 = recommendNextPractice(input);
  assert(JSON.stringify(d1) === JSON.stringify(d2), 'La decisión debe ser 100% determinista');
});

fs.writeFileSync('scratch/adaptive-review-report.json', JSON.stringify(report, null, 2), 'utf8');
console.log(`\nAdaptive Review Phase 5.6 Tests: ${report.passed}/${report.total} passed.`);
if (report.status !== 'SUCCESS') process.exit(1);
