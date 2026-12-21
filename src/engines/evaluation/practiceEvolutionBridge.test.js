// Pruebas de integración del puente Práctica -> Dominio, Retención, Transferencia y Mi Evolución
import { createPedagogicalMemoryManager } from '../ai/memory/pedagogicalMemory.js';
import { createRetentionManager } from './retention/retentionRepository.js';
import { createTransferManager } from './transfer/transferRepository.js';
import { createAnalyticsCollector } from './analytics/learningEventCollector.js';
import { loadDashboardEvaluation } from './dashboard/dashboardDataAdapter.js';
import { recordPracticeEvaluation, resolveExerciseCompetencyId } from './practiceEvolutionBridge.js';

function createMemoryStorage() {
  const map = new Map();
  return {
    getItem(k) {
      return map.has(k) ? map.get(k) : null;
    },
    setItem(k, v) {
      map.set(k, String(v));
    },
    removeItem(k) {
      map.delete(k);
    }
  };
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg || 'Assertion failed');
}

const results = [];
function runTest(name, fn) {
  try {
    fn();
    results.push({ name, status: 'PASS' });
  } catch (err) {
    results.push({ name, status: 'FAIL', error: err.message });
  }
}

runTest('1. Mapeo de topicId a competencia PI real (pi-comp-*)', () => {
  const compConj = resolveExerciseCompetencyId({
    exercise: { id: 'ex-1-1' },
    topicId: 'conjuntos-producto-cartesiano'
  });
  const compTransfer = resolveExerciseCompetencyId({
    exercise: { id: 'ex-0-2d' },
    topicId: 'operatoria-algebraica'
  });
  assert(compConj === 'pi-comp-conj-ext-comp', `Esperado pi-comp-conj-ext-comp, recibido ${compConj}`);
  assert(compTransfer === 'pi-comp-alg-factorizacion', `Esperado pi-comp-alg-factorizacion, recibido ${compTransfer}`);
});

runTest('2. Práctica de opción múltiple alimenta Dominio, Transferencia (tier >= 3), Retención y Mi Evolución', () => {
  const storage = createMemoryStorage();
  const memoryManager = createPedagogicalMemoryManager({ studentId: 'local-student', storage });
  const retentionManager = createRetentionManager({ studentId: 'local-student', storage });
  const transferManager = createTransferManager({ studentId: 'local-student', storage });
  const analyticsCollector = createAnalyticsCollector({ studentId: 'local-student', storage });

  const topicId = 'conjuntos-producto-cartesiano';

  // 1er acierto autónomo (tier 1)
  recordPracticeEvaluation({
    memoryManager,
    retentionManager,
    transferManager,
    analyticsCollector,
    exercise: { id: 'conj-1', tier: 1 },
    topicId,
    isOpenMath: false,
    studentResponse: 0,
    validationResult: { valid: true },
    assisted: false,
    storage
  });

  // 2do acierto autónomo en ejercicio distinto (tier 2 - variante)
  recordPracticeEvaluation({
    memoryManager,
    retentionManager,
    transferManager,
    analyticsCollector,
    exercise: { id: 'conj-2', tier: 2 },
    topicId,
    isOpenMath: false,
    studentResponse: 1,
    validationResult: { valid: true },
    assisted: false,
    storage
  });

  // 3er acierto autónomo (tier 3 -> consolida Dominio y registra Transferencia)
  const out3 = recordPracticeEvaluation({
    memoryManager,
    retentionManager,
    transferManager,
    analyticsCollector,
    exercise: { id: 'conj-3', tier: 3 },
    topicId,
    isOpenMath: false,
    studentResponse: 2,
    validationResult: { valid: true },
    assisted: false,
    storage
  });
  assert(out3.transferRecorded === true, 'Debe registrar transferencia en tier >= 3 con base previa');

  // 4to acierto autónomo tras consolidación -> registra Retención
  const out4 = recordPracticeEvaluation({
    memoryManager,
    retentionManager,
    transferManager,
    analyticsCollector,
    exercise: { id: 'conj-4', tier: 2 },
    topicId,
    isOpenMath: false,
    studentResponse: 0,
    validationResult: { valid: true },
    assisted: false,
    storage
  });
  assert(out4.retentionRecorded === true, 'Debe registrar retención cuando ya estaba CONSOLIDATED');

  const dash = loadDashboardEvaluation({ studentId: 'local-student', storage });
  const compResult = dash.readinessReport.competencyResults.find(
    r => r.competencyId === 'pi-comp-conj-ext-comp'
  );
  assert(compResult && compResult.state === 'READY', `Competencia debe estar READY, recibido ${compResult?.state}`);
  assert(dash.readinessReport.evidenceCoverage.fullyEvaluatedCompetencies >= 1, 'Debe aumentar cobertura en Mi Evolución');
  assert(analyticsCollector.getSnapshot().events.length >= 4, 'Debe registrar eventos en analítica');
});

runTest('3. Práctica abierta de ejercicio de transferencia (ex-0-2d) registra transferencia matemática', () => {
  const storage = createMemoryStorage();
  const memoryManager = createPedagogicalMemoryManager({ studentId: 'local-student', storage });
  const retentionManager = createRetentionManager({ studentId: 'local-student', storage });
  const transferManager = createTransferManager({ studentId: 'local-student', storage });
  const analyticsCollector = createAnalyticsCollector({ studentId: 'local-student', storage });

  const out = recordPracticeEvaluation({
    memoryManager,
    retentionManager,
    transferManager,
    analyticsCollector,
    exercise: { id: 'ex-0-2d', tier: 3 },
    topicId: 'operatoria-algebraica',
    isOpenMath: true,
    studentResponse: '(2t-3s)(2t+3s)',
    validationResult: { valid: true },
    assisted: false,
    storage
  });

  assert(out.competencyId === 'pi-comp-alg-factorizacion', 'Debe mapear ex-0-2d a pi-comp-alg-factorizacion');
  assert(out.transferRecorded === true, 'Debe registrar transferencia para ex-0-2d');
});

runTest('4. Hidratación automática desde fing_exercise_progress (perfil sincronizado) sin fabricar retención/transferencia', () => {
  const storage = createMemoryStorage();
  storage.setItem(
    'fing_exercise_progress',
    JSON.stringify({
      'aritmetica-operatoria': {
        answeredIds: ['ex-0-1', 'ex-0-2', 'ex-0-3'],
        correctIds: ['ex-0-1', 'ex-0-2'],
        lastIndex: 3,
        updatedAt: '2026-12-20T10:00:00.000Z'
      }
    })
  );

  const dash = loadDashboardEvaluation({ studentId: 'local-student', storage });
  const comp = dash.readinessReport.competencyResults.find(
    r => r.competencyId === 'pi-comp-alg-operatoria'
  );
  assert(comp && comp.state === 'INSUFFICIENT_EVIDENCE', `Esperado INSUFFICIENT_EVIDENCE, recibido ${comp?.state}`);
  assert(comp.mastery.status === 'DEVELOPING', `Dominio esperado DEVELOPING, recibido ${comp.mastery.status}`);
  assert(comp.retention.status === 'NOT_ASSESSED', 'No debe fabricar retención');
  assert(comp.transfer.status === 'NOT_ASSESSED', 'No debe fabricar transferencia');
  assert(dash.readinessReport.evidenceCoverage.assessedCompetencies >= 1, 'Debe reflejar al menos 1 competencia evaluada');
});

const passed = results.filter(r => r.status === 'PASS').length;
const failed = results.filter(r => r.status === 'FAIL').length;
console.log(`Practice Evolution Bridge Tests: ${passed}/${results.length} passed, ${failed} failed`);
for (const r of results) {
  console.log(`  [${r.status}] ${r.name}${r.error ? ` -> ${r.error}` : ''}`);
}
if (failed > 0) process.exit(1);
