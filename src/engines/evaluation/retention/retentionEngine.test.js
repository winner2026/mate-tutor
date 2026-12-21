import fs from 'fs';
import { planRetentionEvaluations, evaluateRetentionAttempt } from './retentionEngine.js';
import { createInitialRetentionState } from './retentionTracker.js';
import { RETENTION_OUTCOMES } from './retentionPolicy.js';
import { createEmptyMemory } from '../../ai/memory/memoryMigration.js';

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

// 1. Concepto CONSOLIDATED vencido (>= 3 días) se programa con ejercicio real
testCase('Programa evaluación de retención para concepto CONSOLIDATED vencido (>= 3 días)', () => {
  const mem = createEmptyMemory('u1');
  mem.concepts['aritmetica-operatoria'] = {
    status: 'CONSOLIDATED',
    independentCorrectCount: 3,
    lastDemonstratedAt: '2026-12-10T00:00:00.000Z'
  };

  const checks = planRetentionEvaluations({
    memory: mem,
    currentLevelId: 'etapa-0',
    nowIso: '2026-12-15T00:00:00.000Z'
  });
  assert(checks.length === 1 && checks[0].competencyId === 'aritmetica-operatoria');
  assert(checks[0].daysElapsed === 5 && checks[0].recommendedExerciseId !== null);
});

// 2. Concepto reciente (< 3 días) no vence aún
testCase('Concepto CONSOLIDATED reciente (< 3 días) no se programa todavía', () => {
  const mem = createEmptyMemory('u2');
  mem.concepts['aritmetica-operatoria'] = {
    status: 'CONSOLIDATED',
    independentCorrectCount: 3,
    lastDemonstratedAt: '2026-12-19T00:00:00.000Z'
  };

  const checks = planRetentionEvaluations({
    memory: mem,
    nowIso: '2026-12-20T00:00:00.000Z'
  });
  assert(checks.length === 0);
});

// 3. Concepto no consolidado -> NOT_ELIGIBLE
testCase('Concepto DEVELOPING devuelve NOT_ELIGIBLE sin alterar estado', () => {
  const mem = createEmptyMemory('u3');
  mem.concepts['factorizacion-ruffini'] = { status: 'DEVELOPING', independentCorrectCount: 1 };
  const out = evaluateRetentionAttempt({
    memory: mem,
    competencyId: 'factorizacion-ruffini',
    isCorrect: true,
    assisted: false
  });
  assert(out.evaluation.outcome === RETENTION_OUTCOMES.NOT_ELIGIBLE);
  assert(out.record.checksTotal === 0);
});

// 4. Retención autónoma -> RETAINED y avanza intervalo (3 -> 7 días)
testCase('Acierto sin ayuda tras intervalo devuelve RETAINED y avanza escalera a 7 días', () => {
  const mem = createEmptyMemory('u4');
  mem.concepts['aritmetica-operatoria'] = {
    status: 'CONSOLIDATED',
    independentCorrectCount: 3,
    lastDemonstratedAt: '2026-12-10T00:00:00.000Z'
  };

  const out = evaluateRetentionAttempt({
    memory: mem,
    competencyId: 'aritmetica-operatoria',
    exerciseId: 'ex-0-1c',
    isCorrect: true,
    assisted: false,
    nowIso: '2026-12-14T00:00:00.000Z'
  });
  assert(out.evaluation.outcome === RETENTION_OUTCOMES.RETAINED);
  assert(out.evaluation.autonomous === true && out.evaluation.nextIntervalDays === 7);
  assert(out.record.stageIndex === 1 && out.record.autonomyRate === 100);
});

// 5. Recuperación asistida -> ASSISTED_RECOVERY (no avanza intervalo)
testCase('Acierto con ayuda devuelve ASSISTED_RECOVERY y no cuenta como autonomía', () => {
  const mem = createEmptyMemory('u5');
  mem.concepts['aritmetica-operatoria'] = {
    status: 'CONSOLIDATED',
    independentCorrectCount: 3,
    lastDemonstratedAt: '2026-12-10T00:00:00.000Z'
  };

  const out = evaluateRetentionAttempt({
    memory: mem,
    competencyId: 'aritmetica-operatoria',
    exerciseId: 'ex-0-1e',
    isCorrect: true,
    assisted: true,
    nowIso: '2026-12-14T00:00:00.000Z'
  });
  assert(out.evaluation.outcome === RETENTION_OUTCOMES.ASSISTED_RECOVERY);
  assert(out.evaluation.retained === false && out.evaluation.autonomous === false);
  assert(out.record.stageIndex === 0 && out.record.autonomyRate === 0);
});

// 6. Olvido -> FORGOTTEN y recomienda NEEDS_REVIEW
testCase('Error tras intervalo devuelve FORGOTTEN, recommendsNeedsReview y reinicia escalera', () => {
  const mem = createEmptyMemory('u6');
  mem.concepts['aritmetica-operatoria'] = {
    status: 'CONSOLIDATED',
    independentCorrectCount: 3,
    lastDemonstratedAt: '2026-12-01T00:00:00.000Z'
  };

  let state = createInitialRetentionState();
  // 1ra verificación exitosa -> stage 1
  state = evaluateRetentionAttempt({
    memory: mem,
    retentionState: state,
    competencyId: 'aritmetica-operatoria',
    isCorrect: true,
    assisted: false,
    nowIso: '2026-12-05T00:00:00.000Z'
  }).updatedRetentionState;

  // 2da verificación fallida -> reinicia a stage 0
  const failOut = evaluateRetentionAttempt({
    memory: mem,
    retentionState: state,
    competencyId: 'aritmetica-operatoria',
    isCorrect: false,
    assisted: false,
    nowIso: '2026-12-15T00:00:00.000Z'
  });
  assert(failOut.evaluation.outcome === RETENTION_OUTCOMES.FORGOTTEN);
  assert(failOut.evaluation.recommendsNeedsReview === true);
  assert(failOut.record.stageIndex === 0 && failOut.record.autonomyRate === 50);
});

// 7. Datos insuficientes e inmutabilidad de memoria
testCase('Datos insuficientes devuelven INSUFFICIENT_EVIDENCE y memory no se muta', () => {
  const mem = createEmptyMemory('u7');
  const snapshot = JSON.stringify(mem);
  const out = evaluateRetentionAttempt({ memory: mem, competencyId: null, isCorrect: null });
  assert(out.evaluation.outcome === RETENTION_OUTCOMES.INSUFFICIENT_EVIDENCE);
  assert(JSON.stringify(mem) === snapshot, 'No debe mutar memory');
});

fs.writeFileSync('scratch/retention-engine-report.json', JSON.stringify(report, null, 2), 'utf8');
console.log(`\nRetention Engine Phase 6.1 Tests: ${report.passed}/${report.total} passed.`);
if (report.status !== 'SUCCESS') process.exit(1);
