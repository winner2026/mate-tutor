// Validador de eventos académicos y privacidad (Fase 7.0)

import { ANALYTICS_EVENT_TYPES, ASSISTANCE_LEVELS } from './learningEventRegistry.js';

const VALID_EVENT_TYPES = new Set(Object.values(ANALYTICS_EVENT_TYPES));
const VALID_ASSISTANCE = new Set(Object.values(ASSISTANCE_LEVELS));
const FORBIDDEN_KEYS = ['password', 'token', 'secret', 'email', 'fullConversation', 'rawTranscript'];

export function validateAnalyticsEvent(event) {
  if (!event || typeof event !== 'object' || Array.isArray(event)) {
    return { valid: false, reason: 'El evento debe ser un objeto.' };
  }

  for (const forbidden of FORBIDDEN_KEYS) {
    if (Object.prototype.hasOwnProperty.call(event, forbidden)) {
      return { valid: false, reason: `Campo prohibido por privacidad: "${forbidden}".` };
    }
  }

  if (!event.eventId || typeof event.eventId !== 'string') {
    return { valid: false, reason: 'Falta eventId válido.' };
  }
  if (!event.studentId || typeof event.studentId !== 'string') {
    return { valid: false, reason: 'Falta studentId válido.' };
  }
  if (!VALID_EVENT_TYPES.has(event.eventType)) {
    return { valid: false, reason: `eventType no reconocido: "${event.eventType}".` };
  }
  if (!VALID_ASSISTANCE.has(event.assistanceLevel)) {
    return { valid: false, reason: `assistanceLevel inválido: "${event.assistanceLevel}".` };
  }
  if (!event.timestamp || Number.isNaN(Date.parse(event.timestamp))) {
    return { valid: false, reason: 'timestamp ISO inválido.' };
  }
  if (!event.source || typeof event.source !== 'string') {
    return { valid: false, reason: 'Falta source válido.' };
  }

  return { valid: true };
}
