import { getPIChaptersForTopic } from '../../../curriculum/competencyRegistry.js';

/**
 * Resume de forma segura el historial reciente de errores del estudiante.
 */
function summarizeHistory(history) {
  if (!Array.isArray(history) || history.length === 0) {
    return {
      hasHistory: false,
      recentAttempts: 0,
      errorCountsByCategory: {}
    };
  }

  const errorCountsByCategory = {};
  for (const entry of history) {
    if (entry && entry.errorCategory && entry.errorCategory !== 'NONE' && entry.errorCategory !== 'UNKNOWN') {
      errorCountsByCategory[entry.errorCategory] = (errorCountsByCategory[entry.errorCategory] || 0) + 1;
    }
  }

  return {
    hasHistory: true,
    recentAttempts: history.length,
    errorCountsByCategory
  };
}

/**
 * Construye el contexto pedagógico estructurado a partir del ejercicio,
 * nivel curricular, competencia evaluada, respuesta, diagnóstico e historial.
 */
export function buildTeachingContext({
  exercise = null,
  levelId = null,
  topicId = null,
  studentResponse = null,
  validationResult = null,
  history = null
} = {}) {
  const chapters = topicId ? getPIChaptersForTopic(topicId) : [];
  const competencies = chapters.flatMap(ch =>
    (ch.competencies || []).map(c => ({ id: c.id, name: c.name, chapterId: ch.id }))
  );

  const competencyIdentified = competencies.length > 0;
  const primaryConcept = competencyIdentified
    ? competencies[0].name
    : exercise?.topic || 'UNIDENTIFIED_CONCEPT';

  const historySummary = summarizeHistory(history);

  return {
    exerciseId: exercise?.id || null,
    exerciseTier: exercise?.tier || null,
    levelId: levelId || null,
    topicId: topicId || null,
    competencyIdentified,
    competencies,
    primaryConcept,
    studentResponse,
    hasValidationResult: Boolean(validationResult && typeof validationResult === 'object'),
    hasHistory: historySummary.hasHistory,
    historySummary
  };
}
