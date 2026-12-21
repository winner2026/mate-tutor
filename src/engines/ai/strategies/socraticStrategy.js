import { DIALOGUE_STATES } from '../dialogue/dialogueStateMachine.js';

export const DEFAULT_MAX_ATTEMPTS_PER_QUESTION = 2;

/**
 * Decide la siguiente acción pedagógica y transición de estado en el diálogo socrático.
 */
export function decideSocraticStep({
  evaluation,
  questionObj,
  questionIndex,
  totalQuestions,
  attemptsOnQuestion,
  maxAttemptsPerQuestion = DEFAULT_MAX_ATTEMPTS_PER_QUESTION
}) {
  if (evaluation.status === 'AMBIGUOUS') {
    return {
      nextState: DIALOGUE_STATES.GUIDED_QUESTION,
      advanceQuestion: false,
      giveAdditionalHint: false,
      tutorMessage: `${evaluation.clarifyingPrompt} ${questionObj.question}`
    };
  }

  if (evaluation.status === 'CORRECT') {
    const hasMore = questionIndex < totalQuestions - 1;
    if (hasMore) {
      return {
        nextState: DIALOGUE_STATES.GUIDED_QUESTION,
        advanceQuestion: true,
        giveAdditionalHint: false,
        tutorMessage: `¡Correcto! ${questionObj.explanation}`
      };
    }
    return {
      nextState: DIALOGUE_STATES.RETURN_TO_EXERCISE,
      advanceQuestion: false,
      giveAdditionalHint: false,
      tutorMessage: `¡Exacto! ${questionObj.explanation} Has identificado el punto clave. Ahora vuelve al ejercicio y corrige tu respuesta.`
    };
  }

  if (evaluation.status === 'PARTIAL') {
    return {
      nextState: DIALOGUE_STATES.CONCEPT_REINFORCEMENT,
      advanceQuestion: false,
      giveAdditionalHint: false,
      tutorMessage: `Vas bien: ${evaluation.message} Pista: ${questionObj.initialHint}`
    };
  }

  // INCORRECT
  if (attemptsOnQuestion < maxAttemptsPerQuestion) {
    return {
      nextState: DIALOGUE_STATES.CONCEPT_REINFORCEMENT,
      advanceQuestion: false,
      giveAdditionalHint: false,
      tutorMessage: `No exactamente. Pista: ${questionObj.initialHint}`
    };
  }

  // Límite de intentos alcanzado en esta pregunta auxiliar -> pista adicional + explicación y avanzar o volver
  const hasMore = questionIndex < totalQuestions - 1;
  if (hasMore) {
    return {
      nextState: DIALOGUE_STATES.GUIDED_QUESTION,
      advanceQuestion: true,
      giveAdditionalHint: true,
      tutorMessage: `Pista adicional: ${questionObj.additionalHint} ${questionObj.explanation} Pasemos a la siguiente pregunta.`
    };
  }

  return {
    nextState: DIALOGUE_STATES.RETURN_TO_EXERCISE,
    advanceQuestion: false,
    giveAdditionalHint: true,
    tutorMessage: `Pista adicional: ${questionObj.additionalHint} ${questionObj.explanation} Ahora vuelve al ejercicio e intenta corregirlo.`
  };
}
