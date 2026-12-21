import fs from 'fs';
import { evaluatePIReadiness } from './readinessEngine.js';
import { READINESS_STATES, READINESS_ACTIONS } from './readinessPolicy.js';
import { createEmptyMemory } from '../../ai/memory/memoryMigration.js';
import { createInitialRetentionState } from '../retention/retentionTracker.js';
import { createTransferEvidenceStore, recordTransferEvidence } from '../transfer/transferEvidence.js';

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
  'studentId',
  'overallReadiness',
  'overallStatus',
  'competencyResults',
  'dimensionResults',
  'evidenceCoverage',
  'criticalGaps',
  'recommendedActions',
  'confidence',
  'generatedAt'
];

function assertContract(r) {
  for (const k of REQUIRED_KEYS) {
    assert(Object.prototype.hasOwnProperty.call(r, k), `Falta clave obligatoria "${k}"`);
  }
}

const NOW = '2026-12-20T00:00:00.000Z';
const RECENT = '2026-12-18T00:00:00.000Z';

function makeSolidSetup(compId, studentId = 'u1') {
  const mem = createEmptyMemory(studentId);
  mem.concepts[compId] = {
    status: 'CONSOLIDATED',
    attempts: 4,
    independentCorrectCount: 3,
    assistedCorrectCount: 0,
    independentExerciseIds: ['ex-1', 'ex-2'],
    lastDemonstratedAt: RECENT,
    lastPracticedAt: RECENT
  };
  const ret = createInitialRetentionState();
  ret.byCompetency[compId] = {
    checksTotal: 1,
    retainedCount: 1,
    forgottenCount: 0,
    autonomyRate: 100,
    lastOutcome: 'RETAINED',
    lastCheckedAt: RECENT
  };
  let tr = createTransferEvidenceStore();
  tr = recordTransferEvidence(tr, {
    studentId,
    exerciseId: 'tr-1',
    transferType: 'COMBINED_TRANSFER',
    competenciesEvaluated: [compId],
    competenciesDemonstrated: [compId],
    result: 'TRANSFERRED',
    assisted: false,
    timestamp: RECENT
  });
  return { mem, ret, tr };
}

// 1. Tres dimensiones sólidas -> READY
testCase('1. Tres dimensiones sólidas producen READY y recomiendan PI_EXAM_PRACTICE', () => {
  const { mem, ret, tr } = makeSolidSetup('pi-comp-alg-factorizacion');
  const out = evaluatePIReadiness({
    studentId: 'u1',
    memory: mem,
    retentionState: ret,
    transferStore: tr,
    competencyIds: ['pi-comp-alg-factorizacion'],
    nowIso: NOW
  });
  assertContract(out);
  assert(out.overallStatus === READINESS_STATES.READY);
  assert(out.competencyResults[0].recommendedNextAction === READINESS_ACTIONS.PI_EXAM_PRACTICE);
  assert(out.overallReadiness.score === 100 && out.overallReadiness.isDescriptiveOnly === true);
});

// 2. Dominio sólido y retención débil -> AT_RISK
testCase('2. Dominio sólido y retención débil producen AT_RISK con SPACED_RETRIEVAL', () => {
  const { mem, ret, tr } = makeSolidSetup('pi-comp-alg-factorizacion');
  ret.byCompetency['pi-comp-alg-factorizacion'] = {
    checksTotal: 1, retainedCount: 0, forgottenCount: 1, autonomyRate: 0, lastOutcome: 'FORGOTTEN', lastCheckedAt: RECENT
  };
  const out = evaluatePIReadiness({
    studentId: 'u1', memory: mem, retentionState: ret, transferStore: tr,
    competencyIds: ['pi-comp-alg-factorizacion'], nowIso: NOW
  });
  assert(out.overallStatus === READINESS_STATES.AT_RISK);
  assert(out.competencyResults[0].recommendedNextAction === READINESS_ACTIONS.SPACED_RETRIEVAL);
});

// 3. Dominio sólido y transferencia débil -> AT_RISK
testCase('3. Dominio sólido y transferencia débil producen AT_RISK con TRANSFER_PRACTICE', () => {
  const { mem, ret } = makeSolidSetup('pi-comp-alg-factorizacion');
  let tr = createTransferEvidenceStore();
  tr = recordTransferEvidence(tr, {
    studentId: 'u1', exerciseId: 'tr-1', transferType: 'COMBINED_TRANSFER',
    competenciesEvaluated: ['pi-comp-alg-factorizacion'], result: 'FAILED_TRANSFER', timestamp: RECENT
  });
  const out = evaluatePIReadiness({
    studentId: 'u1', memory: mem, retentionState: ret, transferStore: tr,
    competencyIds: ['pi-comp-alg-factorizacion'], nowIso: NOW
  });
  assert(out.overallStatus === READINESS_STATES.AT_RISK);
  assert(out.competencyResults[0].recommendedNextAction === READINESS_ACTIONS.TRANSFER_PRACTICE);
});

// 4. Retención no evaluada -> INSUFFICIENT_EVIDENCE
testCase('4. Retención no evaluada impide READY y devuelve INSUFFICIENT_EVIDENCE', () => {
  const { mem, tr } = makeSolidSetup('pi-comp-alg-factorizacion');
  const out = evaluatePIReadiness({
    studentId: 'u1', memory: mem, retentionState: createInitialRetentionState(), transferStore: tr,
    competencyIds: ['pi-comp-alg-factorizacion'], nowIso: NOW
  });
  assert(out.overallStatus === READINESS_STATES.INSUFFICIENT_EVIDENCE);
  assert(out.overallReadiness.score === null);
});

// 5. Transferencia no evaluada -> INSUFFICIENT_EVIDENCE
testCase('5. Transferencia no evaluada impide READY y devuelve INSUFFICIENT_EVIDENCE', () => {
  const { mem, ret } = makeSolidSetup('pi-comp-alg-factorizacion');
  const out = evaluatePIReadiness({
    studentId: 'u1', memory: mem, retentionState: ret, transferStore: createTransferEvidenceStore(),
    competencyIds: ['pi-comp-alg-factorizacion'], nowIso: NOW
  });
  assert(out.overallStatus === READINESS_STATES.INSUFFICIENT_EVIDENCE);
  assert(out.competencyResults[0].recommendedNextAction === READINESS_ACTIONS.TRANSFER_PRACTICE);
});

// 6. Competencia sin evidencia -> NOT_ASSESSED
testCase('6. Competencia sin observaciones devuelve NOT_ASSESSED', () => {
  const out = evaluatePIReadiness({
    memory: createEmptyMemory('u6'),
    competencyIds: ['pi-comp-alg-operatoria'],
    nowIso: NOW
  });
  assert(out.overallStatus === READINESS_STATES.NOT_ASSESSED);
  assert(out.competencyResults[0].state === READINESS_STATES.NOT_ASSESSED);
});

// 7. Evidencia insuficiente (pocos ejercicios distintos aunque haya intentos)
testCase('7. Muchos intentos repetidos en 1 solo ejercicio no consolidan ni dan READY', () => {
  const mem = createEmptyMemory('u7');
  mem.concepts['pi-comp-alg-operatoria'] = {
    status: 'DEVELOPING',
    attempts: 15,
    independentCorrectCount: 15,
    independentExerciseIds: ['ex-0-1c'],
    lastPracticedAt: RECENT
  };
  const { ret, tr } = makeSolidSetup('pi-comp-alg-operatoria', 'u7');
  const out = evaluatePIReadiness({
    studentId: 'u7', memory: mem, retentionState: ret, transferStore: tr,
    competencyIds: ['pi-comp-alg-operatoria'], nowIso: NOW
  });
  assert(out.competencyResults[0].state === READINESS_STATES.IN_PROGRESS);
});

// 8. Competencias críticas débiles arrastran estado global sin promediar
testCase('8. Competencia crítica débil marca overallStatus AT_RISK aunque otra esté READY', () => {
  const s1 = makeSolidSetup('pi-comp-alg-factorizacion', 'u8');
  s1.mem.concepts['pi-comp-func-composicion'] = { status: 'NEEDS_REVIEW', attempts: 4, lastPracticedAt: RECENT };
  const out = evaluatePIReadiness({
    studentId: 'u8', memory: s1.mem, retentionState: s1.ret, transferStore: s1.tr,
    competencyIds: ['pi-comp-alg-factorizacion', 'pi-comp-func-composicion'], nowIso: NOW
  });
  assert(out.overallStatus === READINESS_STATES.AT_RISK && out.criticalGaps.length === 1);
});

// 9. Datos contradictorios
testCase('9. Datos contradictorios (dominio sólido pero fallo en transferencia) detectan hasContradiction', () => {
  const { mem, ret } = makeSolidSetup('pi-comp-alg-factorizacion');
  let tr = createTransferEvidenceStore();
  tr = recordTransferEvidence(tr, {
    studentId: 'u1', exerciseId: 'tr-1', transferType: 'COMBINED_TRANSFER',
    competenciesEvaluated: ['pi-comp-alg-factorizacion'], result: 'FAILED_TRANSFER', timestamp: RECENT
  });
  const out = evaluatePIReadiness({
    studentId: 'u1', memory: mem, retentionState: ret, transferStore: tr,
    competencyIds: ['pi-comp-alg-factorizacion'], nowIso: NOW
  });
  assert(out.competencyResults[0].availableEvidence.hasContradiction === true);
});

// 10. Evidencia asistida
testCase('10. Evidencia exclusivamente asistida no produce READY', () => {
  const mem = createEmptyMemory('u10');
  mem.concepts['pi-comp-alg-operatoria'] = {
    status: 'DEVELOPING', attempts: 3, independentCorrectCount: 0, assistedCorrectCount: 3, lastPracticedAt: RECENT
  };
  const out = evaluatePIReadiness({
    studentId: 'u10', memory: mem, competencyIds: ['pi-comp-alg-operatoria'], nowIso: NOW
  });
  assert(out.competencyResults[0].state !== READINESS_STATES.READY);
  assert(out.competencyResults[0].mastery.status === 'ASSISTED_ONLY');
});

// 11. Evidencia antigua (>= 30 días)
testCase('11. Evidencia antigua (>= 30 días) marca isStale y evita READY', () => {
  const { mem, ret, tr } = makeSolidSetup('pi-comp-alg-factorizacion');
  const OLD = '2026-10-01T00:00:00.000Z';
  mem.concepts['pi-comp-alg-factorizacion'].lastDemonstratedAt = OLD;
  mem.concepts['pi-comp-alg-factorizacion'].lastPracticedAt = OLD;
  ret.byCompetency['pi-comp-alg-factorizacion'].lastCheckedAt = OLD;
  tr.byStudentId['u1'].records[0].timestamp = OLD;

  const out = evaluatePIReadiness({
    studentId: 'u1', memory: mem, retentionState: ret, transferStore: tr,
    competencyIds: ['pi-comp-alg-factorizacion'], nowIso: NOW
  });
  assert(out.competencyResults[0].availableEvidence.isStale === true);
  assert(out.competencyResults[0].state === READINESS_STATES.INSUFFICIENT_EVIDENCE);
});

// 12. Múltiples competencias reflejan cobertura exacta
testCase('12. Múltiples competencias calculan evidenceCoverage correctamente', () => {
  const { mem, ret, tr } = makeSolidSetup('pi-comp-alg-factorizacion');
  const out = evaluatePIReadiness({
    studentId: 'u1', memory: mem, retentionState: ret, transferStore: tr,
    competencyIds: ['pi-comp-alg-factorizacion', 'pi-comp-func-composicion'], nowIso: NOW
  });
  assert(out.evidenceCoverage.totalCompetencies === 2);
  assert(out.evidenceCoverage.fullyEvaluatedCompetencies === 1);
  assert(out.evidenceCoverage.coverageRatio === 0.5);
});

// 13. Memoria vacía
testCase('13. Memoria vacía devuelve NOT_ASSESSED sin errores', () => {
  const out = evaluatePIReadiness({ memory: createEmptyMemory('u13'), nowIso: NOW });
  assertContract(out);
  assert(out.overallStatus === READINESS_STATES.NOT_ASSESSED);
});

// 14. Estudiante sin historial (nulls)
testCase('14. Estudiante sin historial (nulls) devuelve NOT_ASSESSED con confidence 0', () => {
  const out = evaluatePIReadiness({ studentId: 'nuevo', memory: null, retentionState: null, transferStore: null, nowIso: NOW });
  assertContract(out);
  assert(out.overallStatus === READINESS_STATES.NOT_ASSESSED && out.confidence === 0);
});

// 15. Determinismo
testCase('15. Evaluación 100% determinista con entradas idénticas', () => {
  const { mem, ret, tr } = makeSolidSetup('pi-comp-alg-factorizacion');
  const a = evaluatePIReadiness({ studentId: 'u1', memory: mem, retentionState: ret, transferStore: tr, nowIso: NOW });
  const b = evaluatePIReadiness({ studentId: 'u1', memory: mem, retentionState: ret, transferStore: tr, nowIso: NOW });
  assert(JSON.stringify(a) === JSON.stringify(b));
});

// 16. Aislamiento por estudiante
testCase('16. Aislamiento por studentId en transferencia y estado global', () => {
  const { mem, ret, tr } = makeSolidSetup('pi-comp-alg-factorizacion', 'ana');
  const outAna = evaluatePIReadiness({
    studentId: 'ana', memory: mem, retentionState: ret, transferStore: tr,
    competencyIds: ['pi-comp-alg-factorizacion'], nowIso: NOW
  });
  const outLuis = evaluatePIReadiness({
    studentId: 'luis', memory: createEmptyMemory('luis'), retentionState: createInitialRetentionState(), transferStore: tr,
    competencyIds: ['pi-comp-alg-factorizacion'], nowIso: NOW
  });
  assert(outAna.overallStatus === READINESS_STATES.READY && outLuis.overallStatus === READINESS_STATES.NOT_ASSESSED);
});

// 17. Competencias sin ejercicios disponibles
testCase('17. Competencia sin ejercicios disponibles informa faltante sin inventar datos', () => {
  const out = evaluatePIReadiness({
    memory: createEmptyMemory('u17'),
    competencyIds: ['competencia-sin-banco-ni-ejercicios'],
    nowIso: NOW
  });
  assert(out.competencyResults[0].availableEvidence.hasAvailableExercises === false);
  assert(out.competencyResults[0].missingEvidence.includes('Sin ejercicios disponibles en el banco actual'));
});

fs.writeFileSync('scratch/readiness-engine-report.json', JSON.stringify(report, null, 2), 'utf8');
console.log(`\nPI Readiness Phase 6.3 Tests: ${report.passed}/${report.total} passed.`);
if (report.status !== 'SUCCESS') process.exit(1);
