import fs from 'fs';
import { buildStudentEvolutionViewModel } from './dashboardViewModel.js';
import { READINESS_STATES } from '../readiness/readinessPolicy.js';
import { createEmptyMemory } from '../../ai/memory/memoryMigration.js';
import { createInitialRetentionState } from '../retention/retentionTracker.js';
import { createTransferEvidenceStore, recordTransferEvidence } from '../transfer/transferEvidence.js';
import { PI_CHAPTERS } from '../../../curriculum/piCalibration.js';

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

const NOW = '2026-12-20T00:00:00.000Z';
const RECENT = '2026-12-18T00:00:00.000Z';
const ALL_PI_COMPS = PI_CHAPTERS.flatMap(ch => ch.competencies.map(c => c.id));

function fillSolidForAll(studentId = 'u-ready') {
  const mem = createEmptyMemory(studentId);
  const ret = createInitialRetentionState();
  let tr = createTransferEvidenceStore();

  for (const cid of ALL_PI_COMPS) {
    mem.concepts[cid] = {
      status: 'CONSOLIDATED',
      attempts: 3,
      independentCorrectCount: 3,
      independentExerciseIds: ['ex-1', 'ex-2'],
      lastDemonstratedAt: RECENT,
      lastPracticedAt: RECENT
    };
    ret.byCompetency[cid] = {
      checksTotal: 1, retainedCount: 1, forgottenCount: 0, autonomyRate: 100, lastOutcome: 'RETAINED', lastCheckedAt: RECENT
    };
    tr = recordTransferEvidence(tr, {
      studentId, exerciseId: 'tr-1', transferType: 'NEAR_TRANSFER',
      competenciesEvaluated: [cid], competenciesDemonstrated: [cid], result: 'TRANSFERRED', assisted: false, timestamp: RECENT
    });
  }
  return { mem, ret, tr };
}

// 1. Estudiante sin historial
testCase('1. Estudiante sin historial muestra NOT_ASSESSED y score null', () => {
  const vm = buildStudentEvolutionViewModel({
    studentId: 'nuevo',
    memory: createEmptyMemory('nuevo'),
    retentionState: createInitialRetentionState(),
    transferStore: createTransferEvidenceStore(),
    nowIso: NOW
  });
  assert(vm.overall.status === READINESS_STATES.NOT_ASSESSED && vm.overall.descriptiveScore === null);
  assert(vm.hasEvidence === false && vm.overall.meta.symbol === '○');
});

// 2. Preparación READY
testCase('2. Preparación READY cuando todas las competencias tienen evidencia sólida en 3 dimensiones', () => {
  const { mem, ret, tr } = fillSolidForAll('u-ready');
  const vm = buildStudentEvolutionViewModel({
    studentId: 'u-ready', memory: mem, retentionState: ret, transferStore: tr, nowIso: NOW
  });
  assert(vm.overall.status === READINESS_STATES.READY && vm.overall.descriptiveScore === 100);
  assert(vm.overall.meta.symbol === '✓');
});

// 3. Preparación AT_RISK
testCase('3. Preparación AT_RISK expone criticalGaps y símbolo accesible', () => {
  const mem = createEmptyMemory('u-risk');
  mem.concepts['pi-comp-alg-operatoria'] = { status: 'NEEDS_REVIEW', attempts: 4, lastPracticedAt: RECENT };
  const vm = buildStudentEvolutionViewModel({
    studentId: 'u-risk', memory: mem, retentionState: createInitialRetentionState(), transferStore: createTransferEvidenceStore(), nowIso: NOW
  });
  assert(vm.overall.status === READINESS_STATES.AT_RISK);
  assert(vm.criticalGaps.length === 1 && vm.overall.meta.symbol === '!');
});

// 4. Evidencia insuficiente
testCase('4. Evidencia insuficiente muestra INSUFFICIENT_EVIDENCE sin inventar porcentajes', () => {
  const mem = createEmptyMemory('u-ins');
  mem.concepts['pi-comp-alg-operatoria'] = {
    status: 'CONSOLIDATED', attempts: 3, independentCorrectCount: 3, independentExerciseIds: ['ex-1', 'ex-2'], lastDemonstratedAt: RECENT
  };
  const vm = buildStudentEvolutionViewModel({
    studentId: 'u-ins', memory: mem, retentionState: createInitialRetentionState(), transferStore: createTransferEvidenceStore(), nowIso: NOW
  });
  assert(vm.overall.status === READINESS_STATES.INSUFFICIENT_EVIDENCE && vm.overall.descriptiveScore === null);
});

// 5. Competencias mixtas
testCase('5. Competencias mixtas mantienen estados independientes por competencia', () => {
  const { mem, ret, tr } = fillSolidForAll('u-mix');
  mem.concepts['pi-comp-func-composicion'] = { status: 'NEEDS_REVIEW', attempts: 3, lastPracticedAt: RECENT };
  const vm = buildStudentEvolutionViewModel({
    studentId: 'u-mix', memory: mem, retentionState: ret, transferStore: tr, nowIso: NOW
  });
  const op = vm.competencies.find(c => c.competencyId === 'pi-comp-alg-operatoria');
  const fn = vm.competencies.find(c => c.competencyId === 'pi-comp-func-composicion');
  assert(op.state === READINESS_STATES.READY && fn.state === READINESS_STATES.AT_RISK);
  assert(vm.overall.status === READINESS_STATES.AT_RISK);
});

// 6. Dimensiones parcialmente evaluadas
testCase('6. Dimensiones parcialmente evaluadas reflejan conteos exactos', () => {
  const mem = createEmptyMemory('u-dim');
  mem.concepts['pi-comp-alg-operatoria'] = {
    status: 'CONSOLIDATED', attempts: 3, independentCorrectCount: 3, independentExerciseIds: ['ex-1', 'ex-2'], lastDemonstratedAt: RECENT
  };
  const vm = buildStudentEvolutionViewModel({
    studentId: 'u-dim', memory: mem, retentionState: createInitialRetentionState(), transferStore: createTransferEvidenceStore(), nowIso: NOW
  });
  assert(vm.dimensions.mastery.solidCount === 1 && vm.dimensions.retention.solidCount === 0 && vm.dimensions.transfer.solidCount === 0);
});

// 7. Datos incompletos (nulls)
testCase('7. Datos incompletos (nulls) no rompen el ViewModel', () => {
  const vm = buildStudentEvolutionViewModel({
    studentId: 'u-null', memory: null, retentionState: null, transferStore: null, nowIso: NOW
  });
  assert(vm.overall.status === READINESS_STATES.NOT_ASSESSED && Array.isArray(vm.competencies));
});

// 8. Recomendaciones ausentes cuando todo está READY
testCase('8. Sin acciones de recuperación pendientes cuando todas las competencias están READY', () => {
  const { mem, ret, tr } = fillSolidForAll('u-all-ok');
  const vm = buildStudentEvolutionViewModel({
    studentId: 'u-all-ok', memory: mem, retentionState: ret, transferStore: tr, nowIso: NOW
  });
  assert(vm.criticalGaps.length === 0);
  assert(vm.overall.status === READINESS_STATES.READY);
});

fs.writeFileSync('scratch/dashboard-viewmodel-report.json', JSON.stringify(report, null, 2), 'utf8');
console.log(`\nDashboard ViewModel Phase 6.4 Tests: ${report.passed}/${report.total} passed.`);
if (report.status !== 'SUCCESS') process.exit(1);
