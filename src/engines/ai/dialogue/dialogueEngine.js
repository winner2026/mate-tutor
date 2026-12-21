import { DIALOGUE_STATES, transitionDialogueState } from './dialogueStateMachine.js';
import { getDialogueQuestionsForDiagnosis } from './dialogueQuestionBank.js';
import { evaluateDialogueAnswer } from './dialogueEvaluator.js';
import { decideSocraticStep, DEFAULT_MAX_ATTEMPTS_PER_QUESTION } from '../strategies/socraticStrategy.js';
import { getExerciseDialogue, saveExerciseDialogue } from './dialogueSession.js';

/**
 * Inicia un diálogo socrático asociado exclusivamente a `exerciseId`.
 */
export function startSocraticDialogue({ sessionStore, exerciseId, diagnosis }) {
  if (!exerciseId) {
    throw new Error('exerciseId es obligatorio para iniciar el diálogo socrático.');
  }

  const questions = getDialogueQuestionsForDiagnosis(diagnosis);
  const firstQ = questions[0];

  // Transición explícita DIAGNOSIS -> GUIDED_QUESTION
  const stateAfterDiag = transitionDialogueState(DIALOGUE_STATES.DIAGNOSIS, DIALOGUE_STATES.GUIDED_QUESTION);

  const session = {
    exerciseId,
    state: stateAfterDiag,
    questions,
    currentQuestionIndex: 0,
    attemptsOnCurrentQuestion: 0,
    totalDialogueAttempts: 0,
    hintsGiven: 0,
    lastEvaluation: null,
    messages: [
      {
        id: `tutor-${Date.now()}-0`,
        sender: 'tutor',
        text: firstQ.question,
        state: stateAfterDiag
      }
    ]
  };

  return {
    updatedStore: saveExerciseDialogue(sessionStore, exerciseId, session),
    session
  };
}

/**
 * Procesa una respuesta del estudiante dentro del diálogo socrático del ejercicio.
 */
export function submitDialogueResponse({
  sessionStore,
  exerciseId,
  studentInput,
  maxAttemptsPerQuestion = DEFAULT_MAX_ATTEMPTS_PER_QUESTION
}) {
  const session = getExerciseDialogue(sessionStore, exerciseId);
  if (!session) {
    throw new Error(`No existe diálogo activo para el ejercicio "${exerciseId}".`);
  }
  if (session.state === DIALOGUE_STATES.RETURN_TO_EXERCISE || session.state === DIALOGUE_STATES.COMPLETED) {
    return { updatedStore: sessionStore, session, evaluation: session.lastEvaluation };
  }

  // Transición válida hacia STUDENT_RESPONSE si veníamos de GUIDED_QUESTION
  let currentState = session.state;
  if (currentState === DIALOGUE_STATES.GUIDED_QUESTION) {
    currentState = transitionDialogueState(currentState, DIALOGUE_STATES.STUDENT_RESPONSE);
  } else if (currentState === DIALOGUE_STATES.CONCEPT_REINFORCEMENT) {
    currentState = transitionDialogueState(currentState, DIALOGUE_STATES.GUIDED_QUESTION);
    currentState = transitionDialogueState(currentState, DIALOGUE_STATES.STUDENT_RESPONSE);
  }

  const qIdx = session.currentQuestionIndex;
  const questionObj = session.questions[qIdx];
  const evaluation = evaluateDialogueAnswer(questionObj, studentInput);

  const isAmbiguous = evaluation.status === 'AMBIGUOUS';
  const nextAttemptsOnQ = isAmbiguous ? session.attemptsOnCurrentQuestion : session.attemptsOnCurrentQuestion + 1;

  const decision = decideSocraticStep({
    evaluation,
    questionObj,
    questionIndex: qIdx,
    totalQuestions: session.questions.length,
    attemptsOnQuestion: nextAttemptsOnQ,
    maxAttemptsPerQuestion
  });

  const nextState = transitionDialogueState(currentState, decision.nextState);
  const nextQIdx = decision.advanceQuestion ? qIdx + 1 : qIdx;
  const nextQuestionObj = session.questions[nextQIdx];

  const newMessages = [
    ...session.messages,
    {
      id: `student-${Date.now()}-${session.totalDialogueAttempts + 1}`,
      sender: 'student',
      text: String(studentInput ?? ''),
      evaluationStatus: evaluation.status
    },
    {
      id: `tutor-${Date.now()}-${session.totalDialogueAttempts + 1}`,
      sender: 'tutor',
      text: decision.advanceQuestion
        ? `${decision.tutorMessage}\n\n${nextQuestionObj.question}`
        : decision.tutorMessage,
      state: nextState
    }
  ];

  const updatedSession = {
    ...session,
    state: nextState,
    currentQuestionIndex: nextQIdx,
    attemptsOnCurrentQuestion: decision.advanceQuestion ? 0 : nextAttemptsOnQ,
    totalDialogueAttempts: session.totalDialogueAttempts + 1,
    hintsGiven:
      evaluation.status === 'INCORRECT' || evaluation.status === 'PARTIAL'
        ? session.hintsGiven + 1
        : session.hintsGiven,
    lastEvaluation: evaluation,
    messages: newMessages
  };

  return {
    updatedStore: saveExerciseDialogue(sessionStore, exerciseId, updatedSession),
    session: updatedSession,
    evaluation
  };
}

/**
 * Marca el diálogo como COMPLETED cuando el estudiante vuelve al ejercicio original.
 */
export function completeDialogueReturn({ sessionStore, exerciseId }) {
  const session = getExerciseDialogue(sessionStore, exerciseId);
  if (!session) return { updatedStore: sessionStore, session: null };

  let nextState = session.state;
  if (nextState === DIALOGUE_STATES.RETURN_TO_EXERCISE || nextState === DIALOGUE_STATES.GUIDED_QUESTION) {
    nextState = transitionDialogueState(nextState, DIALOGUE_STATES.COMPLETED);
  }

  const updatedSession = { ...session, state: nextState };
  return {
    updatedStore: saveExerciseDialogue(sessionStore, exerciseId, updatedSession),
    session: updatedSession
  };
}
