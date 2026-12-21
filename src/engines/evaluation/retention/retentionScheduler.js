// Programador determinista de verificaciones diferidas de retención (Fase 6.1)
// Lee la memoria pedagógica sin mutarla.

import { computeDaysSince } from '../../ai/adaptive/spacedRepetition.js';
import { DEFAULT_RETENTION_POLICY, getNextIntervalDays } from './retentionPolicy.js';

/**
 * Determina qué conceptos consolidados requieren una verificación de retención en `nowIso`.
 */
export function getDueRetentionChecks({
  memory,
  retentionState = null,
  nowIso = new Date().toISOString(),
  policy = DEFAULT_RETENTION_POLICY
} = {}) {
  const cfg = { ...DEFAULT_RETENTION_POLICY, ...policy };
  const concepts = memory?.concepts && typeof memory.concepts === 'object' ? memory.concepts : {};
  const records = retentionState?.byCompetency || {};

  const dueChecks = [];

  for (const [competencyId, entry] of Object.entries(concepts)) {
    if (!entry || entry.status !== 'CONSOLIDATED') continue;
    if ((entry.independentCorrectCount || 0) < cfg.minPriorIndependentCorrect) continue;

    const tracker = records[competencyId] || { stageIndex: 0, lastCheckedAt: null };
    const refTimestamp = tracker.lastCheckedAt || entry.lastDemonstratedAt || entry.lastPracticedAt;
    const daysElapsed = computeDaysSince(refTimestamp, nowIso);
    if (daysElapsed === null) continue;

    const targetInterval = getNextIntervalDays(tracker.stageIndex || 0, cfg);
    if (daysElapsed >= targetInterval) {
      const overdueDays = Math.max(0, daysElapsed - targetInterval);
      dueChecks.push({
        competencyId,
        daysElapsed,
        targetIntervalDays: targetInterval,
        overdueDays,
        isUrgent: overdueDays >= cfg.overdueGraceDays,
        stageIndex: tracker.stageIndex || 0,
        referenceDate: refTimestamp
      });
    }
  }

  // Ordenar por urgencia/atraso descendente y luego alfabéticamente
  dueChecks.sort((a, b) => {
    if (b.overdueDays !== a.overdueDays) return b.overdueDays - a.overdueDays;
    if (b.daysElapsed !== a.daysElapsed) return b.daysElapsed - a.daysElapsed;
    return a.competencyId.localeCompare(b.competencyId);
  });

  return dueChecks;
}
