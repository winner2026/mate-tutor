import fs from 'fs';
import { resolveNavigation, NAVIGATION_DECISIONS } from './navigationResolver.js';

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

// 9. Ejercicio existente
testCase('9. Resuelve ejercicio existente (NAVIGATE_TO_EXERCISE)', () => {
  const res = resolveNavigation({ exerciseId: 'ex-0-1c', source: 'TEST' });
  assert(res.decision === NAVIGATION_DECISIONS.NAVIGATE_TO_EXERCISE);
  assert(res.target.topicId === 'aritmetica-operatoria' && res.target.levelId === 'etapa-0');
});

// 10. Tema existente sin ejercicio
testCase('10. Resuelve tema existente sin ejercicio (NAVIGATE_TO_TOPIC)', () => {
  const res = resolveNavigation({ topicId: 'aritmetica-operatoria', source: 'TEST' });
  assert(res.decision === NAVIGATION_DECISIONS.NAVIGATE_TO_TOPIC);
  assert(res.target.topicId === 'aritmetica-operatoria' && res.target.exerciseId === null);
});

// 11. Nivel existente
testCase('11. Resuelve nivel existente cuando solo se pasa levelId (NAVIGATE_TO_LEVEL)', () => {
  const res = resolveNavigation({ levelId: 'etapa-0', source: 'TEST' });
  assert(res.decision === NAVIGATION_DECISIONS.NAVIGATE_TO_LEVEL);
  assert(res.target.levelId === 'etapa-0');
});

// 12. Prerrequisito incumplido
testCase('12. Bloquea navegación si falta prerrequisito (PREREQUISITE_BLOCKED)', () => {
  const res = resolveNavigation({
    topicId: 'factorizacion-ruffini',
    completedTopics: [],
    source: 'TEST'
  });
  assert(res.decision === NAVIGATION_DECISIONS.PREREQUISITE_BLOCKED);
  assert(res.blockedBy !== null);
});

// 13. Destino inexistente
testCase('13. Devuelve DESTINATION_NOT_FOUND ante IDs inexistentes', () => {
  const res = resolveNavigation({ exerciseId: 'ej-fantasma', source: 'TEST' });
  assert(res.decision === NAVIGATION_DECISIONS.DESTINATION_NOT_FOUND && res.target === null);
});

// 14. Identificadores incompletos
testCase('14. Devuelve DESTINATION_NOT_FOUND cuando no se pasan identificadores', () => {
  const res = resolveNavigation({ source: 'TEST' });
  assert(res.decision === NAVIGATION_DECISIONS.DESTINATION_NOT_FOUND);
});

// 15. Navegación desde refuerzo adaptativo
testCase('15. Navegación desde refuerzo adaptativo con completedTopics', () => {
  const res = resolveNavigation({
    exerciseId: 'ex-0-2c',
    completedTopics: ['aritmetica-operatoria'],
    source: 'ADAPTIVE_ENGINE',
    reason: 'Reforzar factor común'
  });
  assert(res.decision === NAVIGATION_DECISIONS.NAVIGATE_TO_EXERCISE && res.source === 'ADAPTIVE_ENGINE');
});

// 16. Navegación desde retención
testCase('16. Navegación desde motor de retención', () => {
  const res = resolveNavigation({
    exerciseId: 'ex-0-1e',
    source: 'RETENTION_ENGINE',
    reason: 'Verificación tras 7 días'
  });
  assert(res.decision === NAVIGATION_DECISIONS.NAVIGATE_TO_EXERCISE && res.source === 'RETENTION_ENGINE');
});

// 17. Navegación desde transferencia
testCase('17. Navegación desde motor de transferencia', () => {
  const res = resolveNavigation({
    exerciseId: 'ex-0-2d',
    completedTopics: ['aritmetica-operatoria'],
    source: 'TRANSFER_ENGINE',
    reason: 'Transferencia cercana'
  });
  assert(res.decision === NAVIGATION_DECISIONS.NAVIGATE_TO_EXERCISE && res.source === 'TRANSFER_ENGINE');
});

// 18. Navegación desde preparación PI por competencyId
testCase('18. Navegación desde preparación PI resolviendo competencyId', () => {
  const res = resolveNavigation({
    competencyId: 'pi-comp-alg-operatoria',
    source: 'PI_READINESS',
    reason: 'Recuperación conceptual'
  });
  assert(res.decision === NAVIGATION_DECISIONS.NAVIGATE_TO_TOPIC && res.target.topicId === 'aritmetica-operatoria');
});

fs.writeFileSync('scratch/navigation-resolver-report.json', JSON.stringify(report, null, 2), 'utf8');
console.log(`\nNavigation Resolver Phase 6.4 Tests: ${report.passed}/${report.total} passed.`);
if (report.status !== 'SUCCESS') process.exit(1);
