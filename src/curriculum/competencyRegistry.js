import { PI_CHAPTERS } from './piCalibration.js';
import { CDIV_MODULES } from './cdivCalibration.js';

export const COMPETENCY_REGISTRY = {
  PI: PI_CHAPTERS,
  CDIV: CDIV_MODULES
};

/**
 * Devuelve todos los capítulos o módulos de un itinerario ('PI' | 'CDIV').
 */
export function getCompetenciesByTrack(track) {
  return COMPETENCY_REGISTRY[track] || [];
}

/**
 * Devuelve los capítulos PI asociados a un topicId del currículo.
 */
export function getPIChaptersForTopic(topicId) {
  return PI_CHAPTERS.filter(ch => ch.topicIds.includes(topicId));
}

/**
 * Verifica que todos los temas del currículo estén mapeados en piCalibration.js.
 */
export function validateCurriculumAlignment(curriculumLevels) {
  const unmappedTopics = [];
  for (const level of curriculumLevels) {
    for (const topic of level.topics || []) {
      const chapters = getPIChaptersForTopic(topic.id);
      // etapa-10 (entrenamiento-pi) es integrador transversal de los 8 capítulos
      if (chapters.length === 0 && topic.id !== 'entrenamiento-pi') {
        unmappedTopics.push({ levelId: level.id, topicId: topic.id, title: topic.title });
      }
    }
  }
  return {
    valid: unmappedTopics.length === 0,
    unmappedTopics
  };
}
