import fs from 'fs';
import { evaluateTransferAttempt } from './transferEngine.js';
import { TRANSFER_TYPES } from './transferRegistry.js';
import { TRANSFER_RESULTS, TRANSFER_RECOMMENDED_ACTIONS } from './transferClassifier.js';
import { createTransferEvidenceStore, getStudentTransferEvidence } from './transferEvidence.js';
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

const REQUIRED_KEYS = [
  'transferType',
  'competenciesEvaluated',
  'competenciesDemonstrated',
  'result',
  'confidence',
  'assisted',
  'evidence',
  'recommendedNextAction'
];

function assertContract(res) {
  for (const k of REQUIRED_KEYS) {
    assert(Object.prototype.hasOwnProperty.call(res, k), `Falta clave obligatoria "${k}"`);
  }
}

// 1. Transferencia cercana
testCase('1. Transferencia cercana (NEAR_TRANSFER) en ex-0-2d', () => {
  const out = evaluateTransferAttempt({
    exerciseId: 'ex-0-2d',
    studentResponse: '(2t + 3s)(2t - 3s)',
    assisted: false
  });
  assertContract(out);
  assert(out.transferType === TRANSFER_TYPES.NEAR_TRANSFER && out.result === TRANSFER_RESULTS.TRANSFERRED);
});

// 2. Transferencia combinada
testCase('2. Transferencia combinada (COMBINED_TRANSFER) en ecuación racional (x^2-5x+6)/(x-2)=0', () => {
  const out = evaluateTransferAttempt({
    exerciseId: 'tr-comb-frac-eq',
    studentResponse: 'x = 3',
    assisted: false
  });
  assertContract(out);
  assert(out.transferType === TRANSFER_TYPES.COMBINED_TRANSFER && out.result === TRANSFER_RESULTS.TRANSFERRED);
});

// 3. Transferencia contextual
testCase('3. Transferencia contextual (CONTEXTUAL_TRANSFER) en fing-ex-24', () => {
  const out = evaluateTransferAttempt({
    exerciseId: 'fing-ex-24',
    studentResponse: '1000 * 0.9^3',
    assisted: false
  });
  assertContract(out);
  assert(out.transferType === TRANSFER_TYPES.CONTEXTUAL_TRANSFER && out.result === TRANSFER_RESULTS.TRANSFERRED);
});

// 4. Transferencia avanzada
testCase('4. Transferencia avanzada (ADVANCED_TRANSFER) en sqrt(x^2-6x+9) = |x-3|', () => {
  const out = evaluateTransferAttempt({
    exerciseId: 'tr-adv-abs-radical',
    studentResponse: 'abs(x - 3)',
    assisted: false
  });
  assertContract(out);
  assert(out.transferType === TRANSFER_TYPES.ADVANCED_TRANSFER && out.result === TRANSFER_RESULTS.TRANSFERRED);
});

// 5. Respuesta correcta autónoma
testCase('5. Respuesta correcta autónoma recomienda avanzar a transferencia superior', () => {
  const out = evaluateTransferAttempt({
    exerciseId: 'ex-0-1c',
    studentResponse: '4',
    assisted: false
  });
  assert(out.result === TRANSFER_RESULTS.TRANSFERRED);
  assert(out.recommendedNextAction === TRANSFER_RECOMMENDED_ACTIONS.ADVANCE_TO_HIGHER_TRANSFER);
});

// 6. Respuesta correcta asistida
testCase('6. Respuesta correcta asistida devuelve ASSISTED_TRANSFER y pide reintento autónomo', () => {
  const out = evaluateTransferAttempt({
    exerciseId: 'ex-0-2d',
    studentResponse: '(2t - 3s)(2t + 3s)',
    assisted: true
  });
  assert(out.result === TRANSFER_RESULTS.ASSISTED_TRANSFER && out.competenciesDemonstrated.length === 0);
  assert(out.recommendedNextAction === TRANSFER_RECOMMENDED_ACTIONS.RETRY_AUTONOMOUSLY);
});

// 7. Respuesta parcialmente correcta (ej. falta raíz o pierde restricción de dominio)
testCase('7. Respuesta parcialmente correcta devuelve PARTIAL_TRANSFER', () => {
  // Si en tr-adv-abs-radical responde x - 3 (pierde |...|) o en ecuación falta solución
  const out = evaluateTransferAttempt({
    exerciseId: 'tr-comb-frac-eq',
    studentResponse: 'x = 2, x = 3', // Incluye x = 2 que anula el denominador -> falla dominio -> FAILED o si falta raíz -> PARTIAL
    assisted: false
  });
  assert(out.result === TRANSFER_RESULTS.FAILED_TRANSFER, 'Incluir x=2 que anula denominador no es transferencia válida');

  // Probamos con ecuación donde pierde restricción de dominio en otro ítem o respuesta parcial:
  // En tr-comb-frac-eq si no hay otra raíz, simulamos un ítem con MISSING_SOLUTIONS o DOMAIN_RESTRICTION_LOST
  const outPartial = evaluateTransferAttempt({
    exerciseId: 'tr-comb-frac-eq',
    studentResponse: 'x = 3',
    memory: (() => {
      const m = createEmptyMemory('u-part');
      // Falta competencia requerida en memory -> PARTIAL_TRANSFER
      return m;
    })()
  });
  assert(outPartial.result === TRANSFER_RESULTS.PARTIAL_TRANSFER);
  assert(outPartial.recommendedNextAction === TRANSFER_RECOMMENDED_ACTIONS.REINFORCE_MISSING_COMPETENCY);
});

// 8. Respuesta incorrecta
testCase('8. Respuesta incorrecta devuelve FAILED_TRANSFER y recomienda revisión conceptual', () => {
  const out = evaluateTransferAttempt({
    exerciseId: 'tr-adv-abs-radical',
    studentResponse: 'x - 3',
    assisted: false
  });
  assert(out.result === TRANSFER_RESULTS.FAILED_TRANSFER);
  assert(out.recommendedNextAction === TRANSFER_RECOMMENDED_ACTIONS.REVIEW_CONCEPTUAL_FOUNDATION);
});

// 9. Competencias requeridas ausentes en memoria
testCase('9. Competencias requeridas ausentes en memoria impiden concluir transferencia completa', () => {
  const mem = createEmptyMemory('u-miss');
  const out = evaluateTransferAttempt({
    exerciseId: 'tr-comb-frac-eq',
    studentResponse: 'x = 3',
    memory: mem
  });
  assert(out.evidence.missingRequiredCompetencies.includes('pi-comp-alg-factorizacion'));
  assert(out.result === TRANSFER_RESULTS.PARTIAL_TRANSFER);
});

// 10. Evidencia insuficiente (error de sintaxis)
testCase('10. Error de sintaxis devuelve INSUFFICIENT_EVIDENCE', () => {
  const out = evaluateTransferAttempt({
    exerciseId: 'ex-0-2d',
    studentResponse: '(2t - 3s)(2t + 3s',
    assisted: false
  });
  assert(out.result === TRANSFER_RESULTS.INSUFFICIENT_EVIDENCE);
  assert(out.recommendedNextAction === TRANSFER_RECOMMENDED_ACTIONS.GATHER_MORE_EVIDENCE);
});

// 11. Múltiples competencias demostradas
testCase('11. Transferencia combinada demuestra múltiples competencias cuando todas se cumplen', () => {
  const mem = createEmptyMemory('u-multi');
  mem.concepts['pi-comp-alg-factorizacion'] = { status: 'CONSOLIDATED', independentCorrectCount: 3 };
  const out = evaluateTransferAttempt({
    exerciseId: 'tr-comb-frac-eq',
    studentResponse: 'x = 3',
    assisted: false,
    memory: mem
  });
  assert(out.result === TRANSFER_RESULTS.TRANSFERRED && out.competenciesDemonstrated.length === 2);
});

// 12. Ejercicios inexistentes
testCase('12. Ejercicio inexistente devuelve INSUFFICIENT_EVIDENCE sin fallar', () => {
  const out = evaluateTransferAttempt({ exerciseId: 'no-existe', studentResponse: '4' });
  assertContract(out);
  assert(out.result === TRANSFER_RESULTS.INSUFFICIENT_EVIDENCE);
});

// 13. Datos incompletos
testCase('13. Datos incompletos (respuesta vacía/null) devuelven INSUFFICIENT_EVIDENCE', () => {
  const out = evaluateTransferAttempt({ exerciseId: 'ex-0-1c', studentResponse: null });
  assertContract(out);
  assert(out.result === TRANSFER_RESULTS.INSUFFICIENT_EVIDENCE);
});

// 14. Determinismo
testCase('14. Decisiones 100% deterministas ante mismas entradas', () => {
  const fixedTime = '2026-12-20T00:00:00.000Z';
  const a = evaluateTransferAttempt({ exerciseId: 'ex-0-1c', studentResponse: '4', nowIso: fixedTime });
  const b = evaluateTransferAttempt({ exerciseId: 'ex-0-1c', studentResponse: '4', nowIso: fixedTime });
  assert(JSON.stringify(a) === JSON.stringify(b));
});

// 15. Aislamiento entre estudiantes
testCase('15. Evidencia de transferencia se mantiene aislada por estudiante', () => {
  let store = createTransferEvidenceStore();
  store = evaluateTransferAttempt({
    evidenceStore: store,
    studentId: 'ana',
    exerciseId: 'ex-0-1c',
    studentResponse: '4'
  }).updatedEvidenceStore;

  const evAna = getStudentTransferEvidence(store, 'ana');
  const evLuis = getStudentTransferEvidence(store, 'luis');
  assert(evAna.records.length === 1 && evAna.transferredByType.NEAR_TRANSFER === 1);
  assert(evLuis.records.length === 0 && evLuis.transferredByType.NEAR_TRANSFER === 0);
});

fs.writeFileSync('scratch/transfer-engine-report.json', JSON.stringify(report, null, 2), 'utf8');
console.log(`\nTransfer Engine Phase 6.2 Tests: ${report.passed}/${report.total} passed.`);
if (report.status !== 'SUCCESS') process.exit(1);
