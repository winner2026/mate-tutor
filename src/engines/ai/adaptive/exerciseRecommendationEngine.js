// Selector determinista de ejercicios compatibles con competencia, prerrequisitos y nivel (Fase 5.6)

import { evaluatePrerequisites } from '../../../data/prerequisites.js';
import { ADAPTIVE_ACTIONS } from './adaptiveDecision.js';

function getLevelOrder(levelId) {
  if (!levelId || typeof levelId !== 'string') return Infinity;
  const m = levelId.match(/etapa-(\d+)/);
  return m ? Number(m[1]) : Infinity;
}

/**
 * Encuentra los topicIds del currículo que corresponden a `competencyId`
 * (por ID/nombre en PI_CHAPTERS, o coincidencia directa de topicId).
 */
function resolveTargetTopicIds(competencyId, piChapters = [], curriculum = [], fallbackTopicId = null) {
  const topicIds = new Set();

  if (competencyId) {
    for (const ch of piChapters) {
      const hasComp = (ch.competencies || []).some(
        c => c.id === competencyId || c.name === competencyId
      );
      if (hasComp || ch.id === competencyId) {
        (ch.topicIds || []).forEach(tid => topicIds.add(tid));
      }
    }
    for (const lvl of curriculum) {
      for (const t of lvl.topics || []) {
        if (t.id === competencyId) topicIds.add(t.id);
      }
    }
  }

  if (topicIds.size === 0 && fallbackTopicId) {
    topicIds.add(fallbackTopicId);
  }

  return Array.from(topicIds);
}

/**
 * Selecciona ejercicios compatibles sin inventar IDs y respetando prerrequisitos y nivel actual.
 */
export function selectCompatibleExercises({
  competencyId,
  recommendedAction,
  curriculum = [],
  piChapters = [],
  completedTopics = [],
  memory = null,
  currentLevelId = null,
  currentTopicId = null,
  currentExerciseId = null
}) {
  const targetTopicIds = resolveTargetTopicIds(competencyId, piChapters, curriculum, currentTopicId);
  const completedMap = {};
  if (Array.isArray(completedTopics)) {
    for (const tid of completedTopics) {
      completedMap[tid] = 100;
    }
  } else if (completedTopics && typeof completedTopics === 'object') {
    Object.assign(completedMap, completedTopics);
  }

  const maxLevelOrder = getLevelOrder(currentLevelId);
  const alreadyMasteredIds = new Set(
    memory?.concepts?.[competencyId]?.independentExerciseIds || []
  );

  // También evitar recomendar el ejercicio recién resuelto correctamente en el último evento
  const lastEvent = Array.isArray(memory?.learningEvents) && memory.learningEvents.length > 0
    ? memory.learningEvents[memory.learningEvents.length - 1]
    : null;
  const justSolvedId =
    lastEvent && lastEvent.type === 'ANSWER_CORRECT' ? lastEvent.exerciseId : null;

  const pool = [];
  let blockedByPrereq = false;

  for (const lvl of curriculum) {
    const lvlOrder = getLevelOrder(lvl.id);
    if (lvlOrder > maxLevelOrder) continue;

    for (const topic of lvl.topics || []) {
      if (!targetTopicIds.includes(topic.id)) continue;

      const prereq = evaluatePrerequisites(topic.id, completedMap);
      if (prereq.isBlocked) {
        blockedByPrereq = true;
        continue;
      }

      for (const ex of topic.exercises || []) {
        if (!ex?.id) continue;
        if (ex.id === currentExerciseId || ex.id === justSolvedId) continue;

        pool.push({
          ...ex,
          topicId: topic.id,
          levelId: lvl.id
        });
      }
    }
  }

  if (pool.length === 0) {
    return {
      recommendedExerciseId: null,
      alternativeExerciseIds: [],
      blockedByPrereq,
      selectionReason: blockedByPrereq
        ? 'Los temas compatibles tienen prerrequisitos pendientes.'
        : 'No hay ejercicios compatibles disponibles fuera del ejercicio actual.'
    };
  }

  // Preferir ejercicios no dominados aún
  const unmastered = pool.filter(ex => !alreadyMasteredIds.has(ex.id));
  const workingPool = unmastered.length > 0 ? unmastered : pool;

  const preferVariant =
    recommendedAction === ADAPTIVE_ACTIONS.RETRY_WITH_VARIATION ||
    recommendedAction === ADAPTIVE_ACTIONS.ADVANCE_TO_TRANSFER ||
    recommendedAction === ADAPTIVE_ACTIONS.SPACED_RETRIEVAL;

  const sorted = [...workingPool].sort((a, b) => {
    // Priorizar ejercicios con validación matemática abierta si existen
    const openA = a.mathValidation ? 1 : 0;
    const openB = b.mathValidation ? 1 : 0;
    if (openB !== openA) return openB - openA;

    const tierA = a.tier || 1;
    const tierB = b.tier || 1;
    if (preferVariant && tierB !== tierA) return tierB - tierA;
    if (!preferVariant && tierA !== tierB) return tierA - tierB;

    return String(a.id).localeCompare(String(b.id));
  });

  return {
    recommendedExerciseId: sorted[0].id,
    recommendedTopicId: sorted[0].topicId,
    alternativeExerciseIds: sorted.slice(1, 4).map(e => e.id),
    blockedByPrereq: false,
    selectionReason: preferVariant
      ? 'Se seleccionó una variante distinta para comprobar transferencia o retención.'
      : 'Se seleccionó un ejercicio compatible con la competencia y nivel actual.'
  };
}
