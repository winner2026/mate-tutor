// Catálogo tipado de eventos de instrumentación y contratos Pretest/Postest (Fase 7.0)

export const ANALYTICS_EVENT_TYPES = {
  DIAGNOSTIC_COMPLETED: 'DIAGNOSTIC_COMPLETED',
  EXERCISE_STARTED: 'EXERCISE_STARTED',
  EXERCISE_ATTEMPTED: 'EXERCISE_ATTEMPTED',
  EXERCISE_COMPLETED: 'EXERCISE_COMPLETED',
  HINT_USED: 'HINT_USED',
  SOLUTION_REVEALED: 'SOLUTION_REVEALED',
  MASTERY_CONSOLIDATED: 'MASTERY_CONSOLIDATED',
  RETENTION_EVALUATED: 'RETENTION_EVALUATED',
  TRANSFER_EVALUATED: 'TRANSFER_EVALUATED',
  PI_ASSESSMENT_COMPLETED: 'PI_ASSESSMENT_COMPLETED'
};

export const ASSISTANCE_LEVELS = {
  NONE: 'NONE',
  HINT: 'HINT',
  SOCRATIC_DIALOGUE: 'SOCRATIC_DIALOGUE',
  SOLUTION_REVEALED: 'SOLUTION_REVEALED'
};

export const ASSESSMENT_MODES = {
  PRETEST: 'PRETEST',
  POSTTEST: 'POSTTEST'
};

let seq = 0;

export function buildAnalyticsEvent({
  eventId = null,
  studentId = 'local-student',
  eventType,
  competencyId = null,
  exerciseId = null,
  timestamp = null,
  assistanceLevel = ASSISTANCE_LEVELS.NONE,
  result = null,
  source = 'APP'
}) {
  seq += 1;
  const ts = timestamp || new Date().toISOString();
  return {
    eventId: eventId || `aevt-${ts}-${seq}`,
    studentId: studentId || 'local-student',
    eventType,
    competencyId: competencyId || null,
    exerciseId: exerciseId || null,
    timestamp: ts,
    assistanceLevel,
    result: result || null,
    source: source || 'APP'
  };
}

export function createAssessmentRecord({
  assessmentId = null,
  studentId = 'local-student',
  mode,
  instrumentVersion = 'v1',
  competenciesEvaluated = [],
  difficulty = 'PI_CALIBRATED',
  score,
  maxScore,
  conditions = 'STANDARD_UNASSISTED',
  timestamp = null
}) {
  if (!Object.values(ASSESSMENT_MODES).includes(mode)) {
    throw new Error(`Modo de evaluación inválido: "${mode}"`);
  }
  if (typeof score !== 'number' || typeof maxScore !== 'number' || maxScore <= 0) {
    throw new Error('score y maxScore deben ser numéricos con maxScore > 0.');
  }

  seq += 1;
  const ts = timestamp || new Date().toISOString();
  return {
    assessmentId: assessmentId || `asmt-${mode}-${ts}-${seq}`,
    studentId: studentId || 'local-student',
    mode,
    instrumentVersion,
    competenciesEvaluated: Array.isArray(competenciesEvaluated) ? competenciesEvaluated : [],
    difficulty,
    score,
    maxScore,
    scorePct: Math.round((score / maxScore) * 100),
    conditions,
    timestamp: ts
  };
}
