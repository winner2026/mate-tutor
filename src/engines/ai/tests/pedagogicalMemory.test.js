import fs from 'fs';
import { createPedagogicalMemoryManager, applyLearningEvent } from '../memory/pedagogicalMemory.js';
import { LEARNING_EVENT_TYPES, appendLearningEvent } from '../memory/learningEventRecorder.js';
import { MASTERY_STATES } from '../memory/conceptMasteryTracker.js';
import { createEmptyMemory, migrateMemory } from '../memory/memoryMigration.js';
import {
  loadPedagogicalMemory,
  savePedagogicalMemory,
  getMemoryStorageKey
} from '../memory/memoryRepository.js';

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
    removeItem: (k) => map.delete(k),
    _map: map
  };
}

// 1. Registro de eventos y prevención de duplicados
testCase('Registro de eventos y prevención de eventos duplicados por id', () => {
  let mem = createEmptyMemory('u1');
  const r1 = appendLearningEvent(mem, {
    id: 'evt-fixed-1',
    type: LEARNING_EVENT_TYPES.ANSWER_CORRECT,
    exerciseId: 'ex-1',
    competencyId: 'comp-alg'
  });
  const r2 = appendLearningEvent(r1.memory, {
    id: 'evt-fixed-1',
    type: LEARNING_EVENT_TYPES.ANSWER_CORRECT,
    exerciseId: 'ex-1',
    competencyId: 'comp-alg'
  });
  assert(r1.duplicated === false && r2.duplicated === true);
  assert(r2.memory.learningEvents.length === 1);
});

// 2. Persistencia y recuperación + clave independiente
testCase('Persistencia y recuperación usando clave independiente fing_pedagogical_memory_v1', () => {
  const storage = createMockStorage();
  storage.setItem('fing_exercise_progress', JSON.stringify({ keep: true }));

  const mgr = createPedagogicalMemoryManager({ studentId: 'local-student', storage });
  mgr.record({
    type: LEARNING_EVENT_TYPES.ANSWER_CORRECT,
    exerciseId: 'ex-0-1c',
    competencyId: 'comp-alg',
    assisted: false
  });

  const reloaded = loadPedagogicalMemory('local-student', storage);
  assert(reloaded.learningEvents.length === 1);
  assert(storage.getItem('fing_exercise_progress') === JSON.stringify({ keep: true }), 'No debe alterar fing_exercise_progress');
});

// 3. Datos corruptos
testCase('Recuperación segura ante JSON corrupto en almacenamiento', () => {
  const storage = createMockStorage();
  storage.setItem(getMemoryStorageKey('local-student'), '{corrupt_json:::');
  const loaded = loadPedagogicalMemory('local-student', storage);
  assert(loaded.schemaVersion === 1 && Array.isArray(loaded.learningEvents) && loaded.learningEvents.length === 0);
});

// 4. Migración de versiones v0 -> v1
testCase('Migración explícita desde esquema legado v0 a v1', () => {
  const legacy = {
    concepts: { 'comp-1': { status: 'DEVELOPING', attempts: 1 } },
    learningEvents: [{ id: 'old-1', type: 'ANSWER_CORRECT' }]
  };
  const migrated = migrateMemory(legacy, 'stu-1');
  assert(migrated.schemaVersion === 1 && migrated.studentId === 'stu-1');
  assert(migrated.concepts['comp-1'].attempts === 1);
  assert(migrated.learningEvents.length === 1);
});

// 5. Aislamiento por estudiante
testCase('Aislamiento completo entre estudiantes distintos', () => {
  const storage = createMockStorage();
  const mgrA = createPedagogicalMemoryManager({ studentId: 'ana', storage });
  const mgrB = createPedagogicalMemoryManager({ studentId: 'luis', storage });

  mgrA.record({ type: LEARNING_EVENT_TYPES.ANSWER_CORRECT, exerciseId: 'ex-1', competencyId: 'c1' });
  assert(mgrA.getMemory().learningEvents.length === 1);
  assert(mgrB.reload().learningEvents.length === 0);
});

// 6. Detección de recurrencia y superación de dificultades
testCase('Dificultad aislada -> recurrente -> superada tras aciertos sin ayuda', () => {
  const storage = createMockStorage();
  const mgr = createPedagogicalMemoryManager({ studentId: 's-rec', storage });

  // 1ra aparición -> ISOLATED
  mgr.record({
    type: LEARNING_EVENT_TYPES.MISCONCEPTION_DETECTED,
    exerciseId: 'ex-rad-1',
    competencyId: 'comp-rad',
    misconceptionId: 'RADICAL_ABS_OMITTED'
  });
  assert(mgr.getMemory().misconceptions.RADICAL_ABS_OMITTED.status === 'ISOLATED');

  // 2da aparición -> RECURRING
  mgr.record({
    type: LEARNING_EVENT_TYPES.MISCONCEPTION_DETECTED,
    exerciseId: 'ex-rad-2',
    competencyId: 'comp-rad',
    misconceptionId: 'RADICAL_ABS_OMITTED'
  });
  assert(mgr.getMemory().misconceptions.RADICAL_ABS_OMITTED.status === 'RECURRING');
  assert(mgr.getMemory().misconceptions.RADICAL_ABS_OMITTED.isRecurring === true);

  // 2 aciertos sin ayuda en la misma competencia -> RESOLVED
  mgr.record({ type: LEARNING_EVENT_TYPES.ANSWER_CORRECT, exerciseId: 'ex-rad-1', competencyId: 'comp-rad', assisted: false });
  mgr.record({ type: LEARNING_EVENT_TYPES.ANSWER_CORRECT, exerciseId: 'ex-rad-2', competencyId: 'comp-rad', assisted: false });
  const m = mgr.getMemory().misconceptions.RADICAL_ABS_OMITTED;
  assert(m.status === 'RESOLVED' && m.isRecurring === false && m.resolvedOccurrences === 2, JSON.stringify(m));
});

// 7. Consolidación conceptual y distinción entre respuestas con pista vs sin ayuda
testCase('Respuestas con pistas no consolidan; consolidación exige >=3 sin ayuda, >=2 ejercicios y variante', () => {
  let mem = createEmptyMemory('s-cons');

  // 3 aciertos CON ayuda -> sigue DEVELOPING
  for (let i = 1; i <= 3; i++) {
    mem = applyLearningEvent(mem, {
      type: LEARNING_EVENT_TYPES.ANSWER_CORRECT,
      exerciseId: `ex-${i}`,
      competencyId: 'comp-fact',
      assisted: true,
      isVariant: true
    }).memory;
  }
  assert(mem.concepts['comp-fact'].status === MASTERY_STATES.DEVELOPING, 'Con ayuda no debe consolidar');

  // 2 aciertos sin ayuda en el MISMO ejercicio -> sigue DEVELOPING
  mem = applyLearningEvent(mem, {
    type: LEARNING_EVENT_TYPES.ANSWER_CORRECT,
    exerciseId: 'ex-1',
    competencyId: 'comp-fact',
    assisted: false,
    isVariant: false
  }).memory;
  mem = applyLearningEvent(mem, {
    type: LEARNING_EVENT_TYPES.ANSWER_CORRECT,
    exerciseId: 'ex-1',
    competencyId: 'comp-fact',
    assisted: false,
    isVariant: false
  }).memory;
  assert(mem.concepts['comp-fact'].status === MASTERY_STATES.DEVELOPING, 'Falta ejercicio distinto y variante');

  // 3er acierto sin ayuda en ejercicio distinto + variante -> CONSOLIDATED
  mem = applyLearningEvent(mem, {
    type: LEARNING_EVENT_TYPES.ANSWER_CORRECT,
    exerciseId: 'ex-2',
    competencyId: 'comp-fact',
    assisted: false,
    isVariant: true
  }).memory;
  assert(mem.concepts['comp-fact'].status === MASTERY_STATES.CONSOLIDATED, JSON.stringify(mem.concepts['comp-fact']));
});

// 8. Deterioro del dominio -> NEEDS_REVIEW
testCase('Deterioro del dominio consolidado transiciona a NEEDS_REVIEW tras nuevos errores', () => {
  let mem = createEmptyMemory('s-rev');
  const okEvents = [
    { exerciseId: 'e1', isVariant: false },
    { exerciseId: 'e2', isVariant: true },
    { exerciseId: 'e3', isVariant: true }
  ];
  for (const ev of okEvents) {
    mem = applyLearningEvent(mem, {
      type: LEARNING_EVENT_TYPES.ANSWER_CORRECT,
      competencyId: 'comp-ineq',
      assisted: false,
      ...ev
    }).memory;
  }
  assert(mem.concepts['comp-ineq'].status === MASTERY_STATES.CONSOLIDATED);

  // 2 errores posteriores -> NEEDS_REVIEW
  mem = applyLearningEvent(mem, { type: LEARNING_EVENT_TYPES.ANSWER_INCORRECT, competencyId: 'comp-ineq', exerciseId: 'e4' }).memory;
  mem = applyLearningEvent(mem, { type: LEARNING_EVENT_TYPES.ANSWER_INCORRECT, competencyId: 'comp-ineq', exerciseId: 'e5' }).memory;
  assert(mem.concepts['comp-ineq'].status === MASTERY_STATES.NEEDS_REVIEW);
});

// 9. Historial vacío y almacenamiento no disponible + límite de historial
testCase('Historial vacío no asume dominio, tolera storage=null y acota tamaño de eventos', () => {
  const mgr = createPedagogicalMemoryManager({ studentId: 's-empty', storage: null });
  const summary = mgr.getSummary();
  assert(summary.totalEvents === 0 && summary.consolidatedConcepts.length === 0);

  const saveRes = savePedagogicalMemory(mgr.getMemory(), null);
  assert(saveRes.ok === false && saveRes.reason === 'STORAGE_UNAVAILABLE');

  // Límite de eventos
  let mem = createEmptyMemory('s-limit');
  for (let i = 0; i < 15; i++) {
    mem = appendLearningEvent(mem, { type: LEARNING_EVENT_TYPES.EXERCISE_STARTED, exerciseId: `e-${i}` }, 10).memory;
  }
  assert(mem.learningEvents.length === 10, `Esperado 10 eventos, obtenido ${mem.learningEvents.length}`);
});

fs.writeFileSync('scratch/pedagogical-memory-report.json', JSON.stringify(report, null, 2), 'utf8');
console.log(`\nPedagogical Memory Phase 5.5 Tests: ${report.passed}/${report.total} passed.`);
if (report.status !== 'SUCCESS') process.exit(1);
