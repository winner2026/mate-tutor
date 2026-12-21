import fs from 'fs';
import {
  DIALOGUE_STATES,
  canTransition,
  transitionDialogueState
} from '../dialogue/dialogueStateMachine.js';
import { evaluateDialogueAnswer } from '../dialogue/dialogueEvaluator.js';
import { DIALOGUE_QUESTION_BANK } from '../dialogue/dialogueQuestionBank.js';
import { createDialogueSessionStore, getExerciseDialogue } from '../dialogue/dialogueSession.js';
import {
  startSocraticDialogue,
  submitDialogueResponse,
  completeDialogueReturn
} from '../dialogue/dialogueEngine.js';
import { diagnoseStudentResponse } from '../core/tutorEngine.js';
import { validateExerciseResponse } from '../../math/adapters/exerciseAdapter.js';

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

// 1. Transiciones de estado válidas e inválidas
testCase('StateMachine permite transiciones válidas y rechaza inválidas', () => {
  assert(canTransition(DIALOGUE_STATES.DIAGNOSIS, DIALOGUE_STATES.GUIDED_QUESTION) === true);
  assert(canTransition(DIALOGUE_STATES.COMPLETED, DIALOGUE_STATES.GUIDED_QUESTION) === false);
  let threw = false;
  try {
    transitionDialogueState(DIALOGUE_STATES.DIAGNOSIS, DIALOGUE_STATES.COMPLETED);
  } catch {
    threw = true;
  }
  assert(threw, 'Debe lanzar error en transición inválida DIAGNOSIS -> COMPLETED');
});

// 2. Flujo socrático completo (sqrt(x^2)=x -> 9 -> positivo, es 3 -> RETURN_TO_EXERCISE -> COMPLETED)
testCase('Diálogo socrático completo RADICAL_ABS_OMITTED hasta RETURN_TO_EXERCISE y COMPLETED', () => {
  const ex = { id: 'rad-1', mathValidation: { type: 'algebraic', expected: '|x|' } };
  const diag = diagnoseStudentResponse({
    exercise: ex,
    levelId: 'etapa-3',
    topicId: 'inecuaciones-valor-absoluto',
    studentResponse: 'x',
    validationResult: validateExerciseResponse(ex, 'x')
  });

  let store = createDialogueSessionStore();
  const s1 = startSocraticDialogue({ sessionStore: store, exerciseId: ex.id, diagnosis: diag });
  store = s1.updatedStore;
  assert(s1.session.state === DIALOGUE_STATES.GUIDED_QUESTION);

  // Pregunta 1: x=-3 -> x^2 = 9
  const r1 = submitDialogueResponse({ sessionStore: store, exerciseId: ex.id, studentInput: '9' });
  store = r1.updatedStore;
  assert(r1.evaluation.status === 'CORRECT');
  assert(r1.session.currentQuestionIndex === 1 && r1.session.state === DIALOGUE_STATES.GUIDED_QUESTION);

  // Pregunta 2: sqrt(9) -> "Positivo, es 3."
  const r2 = submitDialogueResponse({ sessionStore: store, exerciseId: ex.id, studentInput: 'Positivo, es 3.' });
  store = r2.updatedStore;
  assert(r2.evaluation.status === 'CORRECT');
  assert(r2.session.state === DIALOGUE_STATES.RETURN_TO_EXERCISE);

  // Retorno al ejercicio
  const ret = completeDialogueReturn({ sessionStore: store, exerciseId: ex.id });
  assert(ret.session.state === DIALOGUE_STATES.COMPLETED);
});

// 3. Variantes equivalentes matemáticas (ej. "(-3)^2" o "nueve" para 9)
testCase('Evaluador acepta variantes matemáticas equivalentes ("(-3)^2", "nueve")', () => {
  const q = DIALOGUE_QUESTION_BANK.RADICAL_ABS_OMITTED[0];
  assert(evaluateDialogueAnswer(q, '(-3)^2').status === 'CORRECT');
  assert(evaluateDialogueAnswer(q, 'nueve').status === 'CORRECT');
  assert(evaluateDialogueAnswer(q, '3^2').status === 'CORRECT');
});

// 4. Respuestas parciales
testCase('Evaluador reconoce respuesta parcial ("positivo" sin el valor 3)', () => {
  const q = DIALOGUE_QUESTION_BANK.RADICAL_ABS_OMITTED[1];
  const ev = evaluateDialogueAnswer(q, 'positivo');
  assert(ev.status === 'PARTIAL', `Esperado PARTIAL, obtenido ${ev.status}`);
});

// 5. Respuestas ambiguas no consumen intentos
testCase('Respuesta ambigua ("no sé") devuelve AMBIGUOUS y no quema intentos', () => {
  const ex = { id: 'sign-1', mathValidation: { type: 'algebraic', expected: '2x + 6' } };
  const diag = diagnoseStudentResponse({
    exercise: ex,
    studentResponse: '-(2x + 6)',
    validationResult: validateExerciseResponse(ex, '-(2x + 6)')
  });
  let store = createDialogueSessionStore();
  store = startSocraticDialogue({ sessionStore: store, exerciseId: ex.id, diagnosis: diag }).updatedStore;

  const rAmb = submitDialogueResponse({ sessionStore: store, exerciseId: ex.id, studentInput: 'no sé' });
  assert(rAmb.evaluation.status === 'AMBIGUOUS');
  assert(rAmb.session.attemptsOnCurrentQuestion === 0, 'Ambigua no debe incrementar attemptsOnCurrentQuestion');
});

// 6. Progresión de pistas y límite de intentos
testCase('Progresión de pistas y límite de intentos evitan bucle infinito', () => {
  const ex = { id: 'sign-2', mathValidation: { type: 'algebraic', expected: '2x + 6' } };
  const diag = diagnoseStudentResponse({
    exercise: ex,
    studentResponse: '-(2x + 6)',
    validationResult: validateExerciseResponse(ex, '-(2x + 6)')
  });
  let store = createDialogueSessionStore();
  store = startSocraticDialogue({ sessionStore: store, exerciseId: ex.id, diagnosis: diag }).updatedStore;

  const r1 = submitDialogueResponse({ sessionStore: store, exerciseId: ex.id, studentInput: '99' });
  store = r1.updatedStore;
  assert(r1.evaluation.status === 'INCORRECT');
  assert(r1.session.state === DIALOGUE_STATES.CONCEPT_REINFORCEMENT);
  assert(r1.session.hintsGiven === 1);

  const r2 = submitDialogueResponse({ sessionStore: store, exerciseId: ex.id, studentInput: '88' });
  assert(r2.session.hintsGiven === 2);
  assert(r2.session.state === DIALOGUE_STATES.RETURN_TO_EXERCISE, 'Tras límite de intentos debe pasar a RETURN_TO_EXERCISE');
});

// 7. Independencia de sesiones entre ejercicios distintos
testCase('Sesiones de diálogo son independientes por exerciseId', () => {
  const diagA = { misconception: { id: 'SIGN_INVERSION' }, status: 'INCORRECT' };
  const diagB = { misconception: { id: 'FACTORIZATION_ERROR' }, status: 'INCORRECT' };

  let store = createDialogueSessionStore();
  store = startSocraticDialogue({ sessionStore: store, exerciseId: 'ex-A', diagnosis: diagA }).updatedStore;
  store = startSocraticDialogue({ sessionStore: store, exerciseId: 'ex-B', diagnosis: diagB }).updatedStore;

  store = submitDialogueResponse({ sessionStore: store, exerciseId: 'ex-A', studentInput: '2' }).updatedStore;

  const sesA = getExerciseDialogue(store, 'ex-A');
  const sesB = getExerciseDialogue(store, 'ex-B');
  assert(sesA.state === DIALOGUE_STATES.RETURN_TO_EXERCISE);
  assert(sesB.state === DIALOGUE_STATES.GUIDED_QUESTION && sesB.totalDialogueAttempts === 0);
});

fs.writeFileSync('scratch/dialogue-engine-report.json', JSON.stringify(report, null, 2), 'utf8');
console.log(`\nDialogue Engine Phase 5.4 Tests: ${report.passed}/${report.total} passed.`);
if (report.status !== 'SUCCESS') process.exit(1);
