// Navegación centralizada y validación de destino/prerrequisitos (Fase 6.4)
// No desbloquea niveles automáticamente ni modifica el currículo.

import { CURRICULUM } from '../data/curriculum.js';
import { PI_CHAPTERS } from '../curriculum/piCalibration.js';
import { evaluatePrerequisites } from '../data/prerequisites.js';

export const NAVIGATION_DECISIONS = {
  NAVIGATE_TO_EXERCISE: 'NAVIGATE_TO_EXERCISE',
  NAVIGATE_TO_TOPIC: 'NAVIGATE_TO_TOPIC',
  NAVIGATE_TO_LEVEL: 'NAVIGATE_TO_LEVEL',
  PREREQUISITE_BLOCKED: 'PREREQUISITE_BLOCKED',
  DESTINATION_NOT_FOUND: 'DESTINATION_NOT_FOUND'
};

function findTopicAndLevelById(topicId, curriculum) {
  if (!topicId) return null;
  for (const level of curriculum) {
    for (const topic of level.topics || []) {
      if (topic.id === topicId) {
        return { level, topic };
      }
    }
  }
  return null;
}

function findExerciseLocation(exerciseId, curriculum) {
  if (!exerciseId) return null;
  for (const level of curriculum) {
    for (const topic of level.topics || []) {
      const ex = (topic.exercises || []).find(e => e.id === exerciseId);
      if (ex) {
        return { level, topic, exercise: ex };
      }
    }
  }
  return null;
}

function resolveTopicFromCompetency(competencyId, piChapters, curriculum) {
  if (!competencyId) return null;
  // 1. Coincidencia directa con topicId
  const direct = findTopicAndLevelById(competencyId, curriculum);
  if (direct) return direct;

  // 2. Búsqueda en PI_CHAPTERS
  for (const ch of piChapters) {
    const match = (ch.competencies || []).some(c => c.id === competencyId || c.name === competencyId);
    if (match || ch.id === competencyId) {
      for (const tid of ch.topicIds || []) {
        const found = findTopicAndLevelById(tid, curriculum);
        if (found) return found;
      }
    }
  }
  return null;
}

/**
 * Resuelve de manera determinista a dónde navegar a partir de una recomendación pedagógica.
 */
export function resolveNavigation({
  levelId = null,
  topicId = null,
  exerciseId = null,
  competencyId = null,
  source = 'UNKNOWN',
  reason = '',
  curriculum = CURRICULUM,
  piChapters = PI_CHAPTERS,
  completedTopics = []
} = {}) {
  const completedScoreMap = {};
  if (Array.isArray(completedTopics)) {
    for (const tid of completedTopics) {
      completedScoreMap[tid] = 100;
    }
  } else if (completedTopics && typeof completedTopics === 'object') {
    Object.assign(completedScoreMap, completedTopics);
  }

  // 1. Si hay exerciseId, verificar existencia y compatibilidad con topicId/levelId
  if (exerciseId) {
    const exLoc = findExerciseLocation(exerciseId, curriculum);
    if (!exLoc) {
      return {
        decision: NAVIGATION_DECISIONS.DESTINATION_NOT_FOUND,
        source,
        reason: `El ejercicio "${exerciseId}" no existe en el currículo.`,
        target: null,
        blockedBy: null
      };
    }
    if (topicId && exLoc.topic.id !== topicId) {
      return {
        decision: NAVIGATION_DECISIONS.DESTINATION_NOT_FOUND,
        source,
        reason: `El ejercicio "${exerciseId}" no pertenece al tema "${topicId}".`,
        target: null,
        blockedBy: null
      };
    }
    if (levelId && exLoc.level.id !== levelId) {
      return {
        decision: NAVIGATION_DECISIONS.DESTINATION_NOT_FOUND,
        source,
        reason: `El ejercicio "${exerciseId}" no pertenece al nivel "${levelId}".`,
        target: null,
        blockedBy: null
      };
    }

    const prereq = evaluatePrerequisites(exLoc.topic.id, completedScoreMap);
    if (prereq.isBlocked) {
      return {
        decision: NAVIGATION_DECISIONS.PREREQUISITE_BLOCKED,
        source,
        reason: prereq.warningMessage || 'Prerrequisitos pendientes para abordar este tema.',
        target: { levelId: exLoc.level.id, topicId: exLoc.topic.id, exerciseId: exLoc.exercise.id },
        blockedBy: prereq.weakPrerequisite
      };
    }

    return {
      decision: NAVIGATION_DECISIONS.NAVIGATE_TO_EXERCISE,
      source,
      reason,
      target: {
        levelId: exLoc.level.id,
        topicId: exLoc.topic.id,
        exerciseId: exLoc.exercise.id,
        level: exLoc.level,
        topic: exLoc.topic,
        exercise: exLoc.exercise
      },
      blockedBy: null
    };
  }

  // 2. Si hay topicId o competencyId, resolver tema
  const topicLoc = topicId
    ? findTopicAndLevelById(topicId, curriculum)
    : resolveTopicFromCompetency(competencyId, piChapters, curriculum);

  if (topicId && !topicLoc) {
    return {
      decision: NAVIGATION_DECISIONS.DESTINATION_NOT_FOUND,
      source,
      reason: `El tema "${topicId}" no existe en el currículo.`,
      target: null,
      blockedBy: null
    };
  }

  if (topicLoc) {
    if (levelId && topicLoc.level.id !== levelId) {
      return {
        decision: NAVIGATION_DECISIONS.DESTINATION_NOT_FOUND,
        source,
        reason: `El tema "${topicLoc.topic.id}" no pertenece al nivel "${levelId}".`,
        target: null,
        blockedBy: null
      };
    }

    const prereq = evaluatePrerequisites(topicLoc.topic.id, completedScoreMap);
    if (prereq.isBlocked) {
      return {
        decision: NAVIGATION_DECISIONS.PREREQUISITE_BLOCKED,
        source,
        reason: prereq.warningMessage || 'Prerrequisitos pendientes para abordar este tema.',
        target: { levelId: topicLoc.level.id, topicId: topicLoc.topic.id, exerciseId: null },
        blockedBy: prereq.weakPrerequisite
      };
    }

    return {
      decision: NAVIGATION_DECISIONS.NAVIGATE_TO_TOPIC,
      source,
      reason,
      target: {
        levelId: topicLoc.level.id,
        topicId: topicLoc.topic.id,
        exerciseId: null,
        level: topicLoc.level,
        topic: topicLoc.topic
      },
      blockedBy: null
    };
  }

  // 3. Si solo hay levelId
  if (levelId) {
    const level = curriculum.find(l => l.id === levelId);
    if (!level) {
      return {
        decision: NAVIGATION_DECISIONS.DESTINATION_NOT_FOUND,
        source,
        reason: `El nivel "${levelId}" no existe en el currículo.`,
        target: null,
        blockedBy: null
      };
    }
    return {
      decision: NAVIGATION_DECISIONS.NAVIGATE_TO_LEVEL,
      source,
      reason,
      target: {
        levelId: level.id,
        topicId: level.topics?.[0]?.id || null,
        exerciseId: null,
        level,
        topic: level.topics?.[0] || null
      },
      blockedBy: null
    };
  }

  return {
    decision: NAVIGATION_DECISIONS.DESTINATION_NOT_FOUND,
    source,
    reason: 'No se proporcionaron identificadores de destino válidos.',
    target: null,
    blockedBy: null
  };
}
