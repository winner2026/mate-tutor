// Seguimiento de dificultades conceptuales, recurrencia y superación (Fase 5.5)

const MAX_EVOLUTION_LOG = 30;

function emptyMisconceptionEntry() {
  return {
    occurrences: 0,
    resolvedOccurrences: 0,
    status: 'ISOLATED', // 'ISOLATED' | 'RECURRING' | 'RESOLVED'
    isRecurring: false,
    competencyIds: [],
    lastOccurrenceAt: null,
    lastResolutionAt: null,
    evolution: []
  };
}

/**
 * Registra una aparición de una dificultad conceptual identificada.
 */
export function recordMisconceptionDetection(
  misconceptions = {},
  { misconceptionId, competencyId = null, exerciseId = null, timestamp = null }
) {
  if (!misconceptionId) return misconceptions;

  const ts = timestamp || new Date().toISOString();
  const prev = misconceptions[misconceptionId] || emptyMisconceptionEntry();

  const occurrences = prev.occurrences + 1;
  const activeCount = Math.max(0, occurrences - prev.resolvedOccurrences);
  const isRecurring = activeCount >= 2;
  const status = isRecurring ? 'RECURRING' : 'ISOLATED';

  const competencyIds =
    competencyId && !prev.competencyIds.includes(competencyId)
      ? [...prev.competencyIds, competencyId]
      : prev.competencyIds;

  const evolution = [
    ...prev.evolution,
    { timestamp: ts, action: 'DETECTED', exerciseId, competencyId }
  ].slice(-MAX_EVOLUTION_LOG);

  return {
    ...misconceptions,
    [misconceptionId]: {
      ...prev,
      occurrences,
      isRecurring,
      status,
      competencyIds,
      lastOccurrenceAt: ts,
      evolution
    }
  };
}

/**
 * Registra evidencia de superación cuando el estudiante resuelve sin ayuda
 * un ejercicio perteneciente a la misma competencia donde tenía una dificultad.
 */
export function recordMisconceptionResolution(
  misconceptions = {},
  { competencyId, exerciseId = null, timestamp = null }
) {
  if (!competencyId) return misconceptions;

  const ts = timestamp || new Date().toISOString();
  let changed = false;
  const next = { ...misconceptions };

  for (const [mId, entry] of Object.entries(misconceptions)) {
    if (!entry.competencyIds.includes(competencyId)) continue;
    if (entry.resolvedOccurrences >= entry.occurrences) continue;

    changed = true;
    const resolvedOccurrences = entry.resolvedOccurrences + 1;
    const activeCount = Math.max(0, entry.occurrences - resolvedOccurrences);
    const isRecurring = activeCount >= 2;
    const status = activeCount === 0 ? 'RESOLVED' : isRecurring ? 'RECURRING' : 'ISOLATED';

    const evolution = [
      ...entry.evolution,
      { timestamp: ts, action: 'RESOLVED', exerciseId, competencyId }
    ].slice(-MAX_EVOLUTION_LOG);

    next[mId] = {
      ...entry,
      resolvedOccurrences,
      isRecurring,
      status,
      lastResolutionAt: ts,
      evolution
    };
  }

  return changed ? next : misconceptions;
}
