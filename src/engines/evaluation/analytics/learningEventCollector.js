// Colector de eventos académicos y evaluaciones Pretest/Postest (Fase 7.0)

import {
  ANALYTICS_EVENT_TYPES,
  ASSESSMENT_MODES,
  ASSISTANCE_LEVELS,
  buildAnalyticsEvent,
  createAssessmentRecord
} from './learningEventRegistry.js';
import { validateAnalyticsEvent } from './learningEventValidator.js';
import { loadAnalyticsStore, saveAnalyticsStore } from './learningEventRepository.js';

export function createAnalyticsCollector({ studentId = 'local-student', storage = undefined } = {}) {
  let store = loadAnalyticsStore(studentId, storage);

  return {
    getSnapshot() {
      return store;
    },
    trackEvent(input) {
      const event = buildAnalyticsEvent({ ...input, studentId });
      const validation = validateAnalyticsEvent(event);
      if (!validation.valid) {
        return { ok: false, reason: validation.reason, event };
      }

      if (store.events.some(e => e.eventId === event.eventId)) {
        return { ok: true, duplicated: true, event };
      }

      store = {
        ...store,
        updatedAt: event.timestamp,
        events: [...store.events, event]
      };
      const saved = saveAnalyticsStore(store, studentId, storage);
      store = saved.store;
      return { ok: true, duplicated: false, event, persisted: saved.ok };
    },
    recordAssessment(assessmentInput) {
      const record = createAssessmentRecord({ ...assessmentInput, studentId });
      if (store.assessments.some(a => a.assessmentId === record.assessmentId)) {
        return { ok: true, duplicated: true, record };
      }

      const eventType =
        record.mode === ASSESSMENT_MODES.PRETEST
          ? ANALYTICS_EVENT_TYPES.DIAGNOSTIC_COMPLETED
          : ANALYTICS_EVENT_TYPES.PI_ASSESSMENT_COMPLETED;

      const event = buildAnalyticsEvent({
        studentId,
        eventType,
        timestamp: record.timestamp,
        assistanceLevel: ASSISTANCE_LEVELS.NONE,
        result: `${record.score}/${record.maxScore}`,
        source: record.instrumentVersion
      });

      store = {
        ...store,
        updatedAt: record.timestamp,
        assessments: [...store.assessments, record],
        events: [...store.events, event]
      };
      const saved = saveAnalyticsStore(store, studentId, storage);
      store = saved.store;
      return { ok: true, duplicated: false, record, event, persisted: saved.ok };
    },
    reload() {
      store = loadAnalyticsStore(studentId, storage);
      return store;
    }
  };
}
