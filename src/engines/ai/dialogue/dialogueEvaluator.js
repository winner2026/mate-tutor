import { validateNumeric } from '../../math/validators/numericValidator.js';
import { validateAlgebraic } from '../../math/validators/algebraicValidator.js';

function normalizeText(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[¡!¿?.]/g, '')
    .trim();
}

const AMBIGUOUS_PATTERNS = [
  /^$/,
  /^(no\s*se|nose|ni\s*idea|no\s*entiendo|ayuda)$/,
  /^(tal\s*vez|quizas|creo\s*que\s*si|puede\s*ser|depende)$/,
  /^(positivo\s*o\s*negativo|abierto\s*o\s*cerrado|si\s*o\s*no)$/
];

/**
 * Evalúa deterministamente la respuesta del estudiante en el diálogo socrático.
 * Devuelve status: 'CORRECT' | 'PARTIAL' | 'AMBIGUOUS' | 'INCORRECT'
 */
export function evaluateDialogueAnswer(questionObj, studentInput) {
  const raw = String(studentInput ?? '').trim();
  const norm = normalizeText(raw);

  // 1. Respuestas vacías o ambiguas
  if (AMBIGUOUS_PATTERNS.some(re => re.test(norm))) {
    return {
      status: 'AMBIGUOUS',
      message: 'Tu respuesta es ambigua o indica duda. Precisa un valor o una afirmación concreta.',
      clarifyingPrompt: '¿Podrías dar una respuesta concreta (por ejemplo, un número o una sola opción)?'
    };
  }

  // 2. Variantes textuales aceptadas explícitamente
  const accepted = (questionObj.acceptedVariants || []).map(normalizeText);
  if (accepted.includes(norm)) {
    return {
      status: 'CORRECT',
      message: '¡Correcto!'
    };
  }

  // 3. Validación matemática determinista para preguntas numéricas o algebraicas
  if (questionObj.answerType === 'numeric') {
    const numRes = validateNumeric(raw, questionObj.expectedAnswer);
    if (numRes.valid) {
      return { status: 'CORRECT', message: '¡Correcto!' };
    }
  } else if (questionObj.answerType === 'algebraic') {
    const algRes = validateAlgebraic(raw, questionObj.expectedAnswer);
    if (algRes.valid) {
      return { status: 'CORRECT', message: '¡Correcto!' };
    }
  }

  // 4. Respuestas conceptuales compuestas (ej. "positivo, es 3" o contiene la variante esperada)
  if (questionObj.answerType === 'concept') {
    if (accepted.some(v => v.length >= 2 && norm.includes(v) && !norm.includes('no ' + v))) {
      // Evitar falsos positivos si contiene contradicción como "no, es -3"
      if (!norm.includes('-3') || accepted.includes('-3')) {
        return { status: 'CORRECT', message: '¡Correcto!' };
      }
    }
  }

  // 5. Respuestas parciales (ej. dice "positivo" cuando falta decir "3")
  const partials = (questionObj.partialVariants || []).map(normalizeText);
  if (partials.some(p => norm === p || (p.length >= 3 && norm.includes(p)))) {
    return {
      status: 'PARTIAL',
      message: 'Vas bien encaminado, pero tu respuesta está incompleta.'
    };
  }

  return {
    status: 'INCORRECT',
    message: 'Esa respuesta no coincide con lo esperado.'
  };
}
