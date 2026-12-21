import fs from 'fs';
import {
  createInitialPracticeSession,
  getExerciseInteraction,
  evaluateOpenAttempt,
  revealExerciseSolution
} from '../core/practiceSessionHelper.js';
import { validateExerciseResponse } from '../../math/adapters/exerciseAdapter.js';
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

const openExercises = CURRICULUM.flatMap(l => l.topics).flatMap(t => t.exercises).filter(e => e.mathValidation);
const exNumeric = openExercises.find(e => e.id === 'ex-0-1c');
const exFactor = openExercises.find(e => e.id === 'ex-0-2c');

// 1. Respuesta abierta correcta
testCase('Respuesta abierta correcta en ex-0-1c', () => {
  const s0 = createInitialPracticeSession();
  const out = evaluateOpenAttempt({
    sessionState: s0,
    exercise: exNumeric,
    topicId: 'aritmetica-operatoria',
    levelId: 'etapa-0',
    studentResponse: '4'
  });
  assert(out.validationResult.valid === true);
  assert(out.diagnosis.status === 'CORRECT');
  assert(out.explanation.type === 'POSITIVE_REINFORCEMENT');
  assert(out.interaction.comprehensionState === 'RESOLVED');
  assert(out.interaction.solutionRevealed === true);
});

// 2. Error conceptual (RADICAL_ABS_OMITTED)
testCase('Error conceptual en ejercicio abierto de radicales', () => {
  const exRad = { id: 'open-rad', mathValidation: { type: 'algebraic', expected: '|x|' } };
  const s0 = createInitialPracticeSession();
  const out = evaluateOpenAttempt({
    sessionState: s0,
    exercise: exRad,
    topicId: 'inecuaciones-valor-absoluto',
    levelId: 'etapa-3',
    studentResponse: 'x'
  });
  assert(out.validationResult.valid === false);
  assert(out.diagnosis.misconception?.id === 'RADICAL_ABS_OMITTED');
  assert(out.explanation.type === 'CONCEPTUAL_GUIDANCE');
  assert(out.interaction.solutionRevealed === false, 'No debe revelar solución en primer error');
});

// 3. Error de cálculo
testCase('Error de cálculo en ex-0-1c (5 vs 4)', () => {
  const s0 = createInitialPracticeSession();
  const out = evaluateOpenAttempt({
    sessionState: s0,
    exercise: exNumeric,
    topicId: 'aritmetica-operatoria',
    levelId: 'etapa-0',
    studentResponse: '5'
  });
  assert(out.diagnosis.errorCategory === 'CALCULATION_ERROR');
  assert(out.explanation.workedExample === null && out.explanation.mathematicalRule === null);
  assert(out.interaction.solutionRevealed === false);
});

// 4. Error sintáctico
testCase('Error sintáctico en ex-0-2c ("2x(1 + 6x^2")', () => {
  const s0 = createInitialPracticeSession();
  const out = evaluateOpenAttempt({
    sessionState: s0,
    exercise: exFactor,
    topicId: 'factorizacion-ruffini',
    levelId: 'etapa-0',
    studentResponse: '2x(1 + 6x^2'
  });
  assert(out.diagnosis.status === 'SYNTAX_ERROR');
  assert(out.explanation.type === 'SYNTAX_HELP');
  assert(out.explanation.nextStep === 'FIX_SYNTAX_AND_RETRY');
});

// 5. Segundo intento y progresión de pistas + persistencia de estado
testCase('Segundo intento corrige el ejercicio manteniendo intentos, pistas e historial', () => {
  const s0 = createInitialPracticeSession();
  const attempt1 = evaluateOpenAttempt({
    sessionState: s0,
    exercise: exNumeric,
    topicId: 'aritmetica-operatoria',
    levelId: 'etapa-0',
    studentResponse: '5'
  });
  assert(attempt1.interaction.attempts === 1 && attempt1.interaction.hintsShown === 1);
  assert(attempt1.interaction.comprehensionState === 'NEEDS_REVIEW');

  const attempt2 = evaluateOpenAttempt({
    sessionState: attempt1.updatedSessionState,
    exercise: exNumeric,
    topicId: 'aritmetica-operatoria',
    levelId: 'etapa-0',
    studentResponse: '4'
  });
  assert(attempt2.interaction.attempts === 2);
  assert(attempt2.interaction.diagnoses.length === 2);
  assert(attempt2.interaction.comprehensionState === 'RESOLVED');
  assert(attempt2.validationResult.valid === true);
});

// 6. Progresión de pistas en múltiples errores
testCase('Progresión de pistas y revelación controlada tras solicitud explícita', () => {
  const s0 = createInitialPracticeSession();
  const a1 = evaluateOpenAttempt({
    sessionState: s0,
    exercise: exFactor,
    topicId: 'factorizacion-ruffini',
    levelId: 'etapa-0',
    studentResponse: '2x(6x^2)'
  });
  const a2 = evaluateOpenAttempt({
    sessionState: a1.updatedSessionState,
    exercise: exFactor,
    topicId: 'factorizacion-ruffini',
    levelId: 'etapa-0',
    studentResponse: '2(x + 6x^2)'
  });
  assert(a2.interaction.attempts === 2 && a2.interaction.hintsShown === 2);
  assert(a2.interaction.solutionRevealed === false);

  const revealed = revealExerciseSolution(a2.updatedSessionState, exFactor.id);
  assert(getExerciseInteraction(revealed, exFactor.id).solutionRevealed === true);
});

// 7. Navegación entre ejercicios: estado independiente sin mezclar recurrencia
testCase('Navegación entre ejercicios mantiene estados independientes y no mezcla recurrencia', () => {
  const s0 = createInitialPracticeSession();
  const a1 = evaluateOpenAttempt({
    sessionState: s0,
    exercise: exNumeric,
    topicId: 'aritmetica-operatoria',
    levelId: 'etapa-0',
    studentResponse: '-4'
  });
  const a2 = evaluateOpenAttempt({
    sessionState: a1.updatedSessionState,
    exercise: exFactor,
    topicId: 'factorizacion-ruffini',
    levelId: 'etapa-0',
    studentResponse: '2x(6x^2)'
  });
  assert(getExerciseInteraction(a2.updatedSessionState, exNumeric.id).attempts === 1);
  assert(getExerciseInteraction(a2.updatedSessionState, exFactor.id).attempts === 1);
  assert(a2.diagnosis.isRecurring === false, 'Un error en otro ejercicio no debe marcar recurrencia');
});

// 8. Compatibilidad con múltiple opción
testCase('Compatibilidad con múltiple opción sin mathValidation', () => {
  const mcq = CURRICULUM[0].topics[0].exercises.find(e => !e.mathValidation);
  assert(Boolean(mcq), 'Debe existir ejercicio MCQ');
  const ok = validateExerciseResponse(mcq, mcq.correctAnswer);
  const bad = validateExerciseResponse(mcq, (mcq.correctAnswer + 1) % mcq.options.length);
  assert(ok.mode === 'multiple-choice' && ok.valid === true);
  assert(bad.mode === 'multiple-choice' && bad.valid === false);
});

fs.writeFileSync('scratch/practice-integration-report.json', JSON.stringify(report, null, 2), 'utf8');
console.log(`\nPractice Integration Phase 5.3 Tests: ${report.passed}/${report.total} passed.`);
if (report.status !== 'SUCCESS') process.exit(1);
