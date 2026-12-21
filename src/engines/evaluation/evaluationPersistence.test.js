import fs from 'fs';
import {
  createRetentionManager,
  loadRetentionState,
  saveRetentionState,
  getRetentionStorageKey
} from './retention/retentionRepository.js';
import { migrateRetentionState } from './retention/retentionMigration.js';
import {
  createTransferManager,
  loadTransferStore,
  saveTransferStore,
  getTransferStorageKey
} from './transfer/transferRepository.js';
import { migrateTransferStore } from './transfer/transferMigration.js';
import { createPedagogicalMemoryManager } from '../ai/memory/pedagogicalMemory.js';
import { LEARNING_EVENT_TYPES } from '../ai/memory/learningEventRecorder.js';
import { buildStudentEvolutionViewModel } from './dashboard/dashboardViewModel.js';
import { READINESS_STATES } from './readiness/readinessPolicy.js';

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

function createMockStorage() {
  const map = new Map();
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: (k) => map.delete(k)
  };
}

const NOW = '2026-12-20T00:00:00.000Z';
const CONSOL_DATE = '2026-12-10T00:00:00.000Z';
const CHECK_DATE = '2026-12-18T00:00:00.000Z';

// 1. Persistencia y recuperación de retención
testCase('1. Persistencia y recuperación de retención bajo fing_retention_memory_v1', () => {
  const storage = createMockStorage();
  const memMgr = createPedagogicalMemoryManager({ studentId: 'local-student', storage });
  ['ex-1', 'ex-2', 'ex-3'].forEach((eid, idx) => {
    memMgr.record({
      type: LEARNING_EVENT_TYPES.ANSWER_CORRECT,
      exerciseId: eid,
      competencyId: 'pi-comp-alg-factorizacion',
      assisted: false,
      isVariant: idx >= 1,
      timestamp: CONSOL_DATE
    });
  });

  const retMgr = createRetentionManager({ studentId: 'local-student', storage });
  retMgr.evaluateAndRecord({
    memory: memMgr.getMemory(),
    competencyId: 'pi-comp-alg-factorizacion',
    exerciseId: 'ex-0-2d',
    isCorrect: true,
    assisted: false,
    nowIso: CHECK_DATE
  });

  const reloaded = loadRetentionState('local-student', storage);
  assert(reloaded.byCompetency['pi-comp-alg-factorizacion'].lastOutcome === 'RETAINED');
  assert(reloaded.byCompetency['pi-comp-alg-factorizacion'].stageIndex === 1);
});

// 2. Persistencia y recuperación de transferencia
testCase('2. Persistencia y recuperación de transferencia bajo fing_transfer_memory_v1', () => {
  const storage = createMockStorage();
  const trMgr = createTransferManager({ studentId: 'local-student', storage });
  trMgr.evaluateAndRecord({
    exerciseId: 'ex-0-2d',
    studentResponse: '(2t - 3s)(2t + 3s)',
    assisted: false,
    nowIso: CHECK_DATE
  });

  const reloaded = loadTransferStore('local-student', storage);
  assert(reloaded.byStudentId['local-student'].records.length === 1);
  assert(reloaded.byStudentId['local-student'].transferredByType.NEAR_TRANSFER === 1);
});

// 3. Aislamiento entre estudiantes
testCase('3. Aislamiento entre estudiantes en retención y transferencia', () => {
  const storage = createMockStorage();
  const trAna = createTransferManager({ studentId: 'ana', storage });
  trAna.evaluateAndRecord({ exerciseId: 'ex-0-2d', studentResponse: '(2t-3s)(2t+3s)', nowIso: CHECK_DATE });

  const trLuis = loadTransferStore('luis', storage);
  assert(trLuis.byStudentId['luis'].records.length === 0);
  assert(loadRetentionState('luis', storage).byCompetency['pi-comp-alg-factorizacion'] === undefined);
});

// 4. Recuperación después de recarga simulada
testCase('4. Recuperación completa tras recarga simulada', () => {
  const storage = createMockStorage();
  const tr1 = createTransferManager({ studentId: 'u4', storage });
  tr1.evaluateAndRecord({ exerciseId: 'ex-0-1c', studentResponse: '4', nowIso: CHECK_DATE });

  // Simular recarga instanciando nuevo manager sobre el mismo storage
  const tr2 = createTransferManager({ studentId: 'u4', storage });
  assert(tr2.getStore().byStudentId['u4'].records.length === 1);
});

// 5. Datos corruptos
testCase('5. Recuperación segura ante JSON corrupto en retención y transferencia', () => {
  const storage = createMockStorage();
  storage.setItem(getRetentionStorageKey('u5'), '{bad_json');
  storage.setItem(getTransferStorageKey('u5'), '<<<corrupt>>>');

  const ret = loadRetentionState('u5', storage);
  const tr = loadTransferStore('u5', storage);
  assert(ret.schemaVersion === 1 && Object.keys(ret.byCompetency).length === 0);
  assert(tr.schemaVersion === 1 && tr.byStudentId['u5'].records.length === 0);
});

// 6. Almacenamiento no disponible
testCase('6. Manejo seguro cuando almacenamiento no está disponible (storage: null)', () => {
  const retSave = saveRetentionState({ byCompetency: {} }, 'u6', null);
  const trSave = saveTransferStore({ byStudentId: {} }, 'u6', null);
  assert(retSave.ok === false && retSave.reason === 'STORAGE_UNAVAILABLE');
  assert(trSave.ok === false && trSave.reason === 'STORAGE_UNAVAILABLE');
});

// 7. Migraciones de esquema v0 -> v1
testCase('7. Migración explícita de esquema v0 -> v1 en retención y transferencia', () => {
  const legacyRet = { byCompetency: { c1: { stageIndex: 1, checksTotal: 1, retainedCount: 1, lastOutcome: 'RETAINED' } } };
  const migRet = migrateRetentionState(legacyRet, 'u7');
  assert(migRet.schemaVersion === 1 && migRet.byCompetency.c1.stageIndex === 1);

  const legacyTr = { byStudentId: { u7: { studentId: 'u7', records: [{ exerciseId: 'ex-0-1c', result: 'TRANSFERRED', transferType: 'NEAR_TRANSFER' }] } } };
  const migTr = migrateTransferStore(legacyTr, 'u7');
  assert(migTr.schemaVersion === 1 && migTr.byStudentId.u7.records.length === 1);
});

// 8. Deduplicación de eventos/registros
testCase('8. Deduplicación al guardar registros repetidos en retención y transferencia', () => {
  const storage = createMockStorage();
  const dupRet = {
    byCompetency: {
      c1: {
        stageIndex: 1,
        history: [
          { timestamp: CHECK_DATE, exerciseId: 'e1', outcome: 'RETAINED' },
          { timestamp: CHECK_DATE, exerciseId: 'e1', outcome: 'RETAINED' }
        ]
      }
    }
  };
  saveRetentionState(dupRet, 'u8', storage);
  assert(loadRetentionState('u8', storage).byCompetency.c1.history.length === 1);

  const dupTr = {
    byStudentId: {
      u8: {
        studentId: 'u8',
        records: [
          { timestamp: CHECK_DATE, exerciseId: 'e1', result: 'TRANSFERRED', transferType: 'NEAR_TRANSFER' },
          { timestamp: CHECK_DATE, exerciseId: 'e1', result: 'TRANSFERRED', transferType: 'NEAR_TRANSFER' }
        ]
      }
    }
  };
  saveTransferStore(dupTr, 'u8', storage);
  assert(loadTransferStore('u8', storage).byStudentId.u8.records.length === 1);
});

// 9. Preservación de fechas e identificadores
testCase('9. Preserva fechas originales e identificadores tras guardar y recargar', () => {
  const storage = createMockStorage();
  const trMgr = createTransferManager({ studentId: 'u9', storage });
  trMgr.evaluateAndRecord({ exerciseId: 'ex-0-1c', studentResponse: '4', nowIso: CHECK_DATE });

  const reloaded = loadTransferStore('u9', storage);
  const rec = reloaded.byStudentId.u9.records[0];
  assert(rec.timestamp === CHECK_DATE && rec.exerciseId === 'ex-0-1c');
});

// 10. Reconstrucción consistente del dashboard antes y después de recargar
testCase('10. Dashboard presenta exactamente el mismo estado antes y después de recargar', () => {
  const storage = createMockStorage();
  const sid = 'u10';
  const memMgr = createPedagogicalMemoryManager({ studentId: sid, storage });
  ['ex-1', 'ex-2', 'ex-3'].forEach((eid, idx) => {
    memMgr.record({
      type: LEARNING_EVENT_TYPES.ANSWER_CORRECT,
      exerciseId: eid,
      competencyId: 'pi-comp-alg-factorizacion',
      assisted: false,
      isVariant: idx >= 1,
      timestamp: CHECK_DATE
    });
  });

  const retMgr = createRetentionManager({ studentId: sid, storage });
  retMgr.evaluateAndRecord({
    memory: memMgr.getMemory(),
    competencyId: 'pi-comp-alg-factorizacion',
    exerciseId: 'ex-0-2d',
    isCorrect: true,
    assisted: false,
    nowIso: CHECK_DATE
  });

  const trMgr = createTransferManager({ studentId: sid, storage });
  trMgr.evaluateAndRecord({
    exerciseId: 'ex-0-2d',
    studentResponse: '(2t - 3s)(2t + 3s)',
    assisted: false,
    memory: memMgr.getMemory(),
    nowIso: CHECK_DATE
  });

  const vmBefore = buildStudentEvolutionViewModel({
    studentId: sid,
    memory: memMgr.getMemory(),
    retentionState: retMgr.getState(),
    transferStore: trMgr.getStore(),
    nowIso: NOW
  });

  // Simular recarga completa leyendo únicamente desde `storage`
  const vmAfter = buildStudentEvolutionViewModel({
    studentId: sid,
    storage,
    nowIso: NOW
  });

  const compBefore = vmBefore.competencies.find(c => c.competencyId === 'pi-comp-alg-factorizacion');
  const compAfter = vmAfter.competencies.find(c => c.competencyId === 'pi-comp-alg-factorizacion');

  assert(compBefore.state === READINESS_STATES.READY && compAfter.state === READINESS_STATES.READY);
  assert(vmBefore.overall.status === vmAfter.overall.status);
  assert(JSON.stringify(vmBefore.dimensions) === JSON.stringify(vmAfter.dimensions));
});

// 11. Ausencia de duplicaciones tras cargar y volver a guardar
testCase('11. Cargar y volver a guardar no duplica registros', () => {
  const storage = createMockStorage();
  const trMgr = createTransferManager({ studentId: 'u11', storage });
  trMgr.evaluateAndRecord({ exerciseId: 'ex-0-1c', studentResponse: '4', nowIso: CHECK_DATE });

  const s1 = loadTransferStore('u11', storage);
  saveTransferStore(s1, 'u11', storage);
  const s2 = loadTransferStore('u11', storage);
  assert(s2.byStudentId.u11.records.length === 1);
});

// 12. Preservación de fing_exercise_progress
testCase('12. No modifica fing_exercise_progress existente', () => {
  const storage = createMockStorage();
  storage.setItem('fing_exercise_progress', JSON.stringify({ untouched: true }));
  const retMgr = createRetentionManager({ studentId: 'local-student', storage });
  retMgr.reload();
  saveRetentionState(retMgr.getState(), 'local-student', storage);
  assert(storage.getItem('fing_exercise_progress') === JSON.stringify({ untouched: true }));
});

fs.writeFileSync('scratch/evaluation-persistence-report.json', JSON.stringify(report, null, 2), 'utf8');
console.log(`\nEvaluation Persistence Phase 6.5 Tests: ${report.passed}/${report.total} passed.`);
if (report.status !== 'SUCCESS') process.exit(1);
