// Mecanismo configurable de recuperación espaciada (Fase 5.6)
// No asume que el paso del tiempo demuestra aprendizaje: dispara una verificación activa.

export const DEFAULT_SPACED_CONFIG = {
  retrievalIntervalDays: 7,
  urgentIntervalDays: 21
};

export function computeDaysSince(isoTimestamp, nowIso = new Date().toISOString()) {
  if (!isoTimestamp) return null;
  const past = Date.parse(isoTimestamp);
  const now = Date.parse(nowIso);
  if (Number.isNaN(past) || Number.isNaN(now)) return null;
  return Math.max(0, Math.floor((now - past) / (1000 * 60 * 60 * 24)));
}

/**
 * Evalúa si un concepto consolidado requiere una actividad de recuperación espaciada.
 */
export function evaluateSpacedRetrieval(
  conceptEntry,
  nowIso = new Date().toISOString(),
  config = DEFAULT_SPACED_CONFIG
) {
  const cfg = { ...DEFAULT_SPACED_CONFIG, ...config };
  if (!conceptEntry || conceptEntry.status !== 'CONSOLIDATED') {
    return { dueForRetrieval: false, daysSinceLastPractice: null, reason: 'No consolidado.' };
  }

  const refDate = conceptEntry.lastDemonstratedAt || conceptEntry.lastPracticedAt;
  const days = computeDaysSince(refDate, nowIso);

  if (days === null) {
    return { dueForRetrieval: false, daysSinceLastPractice: null, reason: 'Sin fecha previa de práctica.' };
  }

  const due = days >= cfg.retrievalIntervalDays;
  return {
    dueForRetrieval: due,
    isUrgent: days >= cfg.urgentIntervalDays,
    daysSinceLastPractice: days,
    reason: due
      ? `Han transcurrido ${days} días desde la última demostración; se recomienda verificar retención.`
      : `Practicado hace ${days} días (dentro de la ventana de ${cfg.retrievalIntervalDays} días).`
  };
}
