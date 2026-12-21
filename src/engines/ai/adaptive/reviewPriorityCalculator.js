// Cálculo determinista de prioridades de repaso y refuerzo (Fase 5.6)

import { DEFAULT_PRIORITY_WEIGHTS, ADAPTIVE_ACTIONS } from './adaptiveDecision.js';
import { evaluateSpacedRetrieval, computeDaysSince } from './spacedRepetition.js';

/**
 * Ordena las necesidades pedagógicas detectadas en la memoria según:
 * 1. NEEDS_REVIEW
 * 2. RECURRING (dificultades recurrentes activas)
 * 3. DEVELOPING
 * 4. NOT_ASSESSED
 * 5. CONSOLIDATED (recuperación espaciada o transferencia)
 */
export function calculateReviewCandidates({
  memory,
  availableCompetencies = [],
  nowIso = new Date().toISOString(),
  priorityWeights = DEFAULT_PRIORITY_WEIGHTS,
  spacedConfig = {}
} = {}) {
  const weights = { ...DEFAULT_PRIORITY_WEIGHTS, ...priorityWeights };
  const concepts = memory?.concepts && typeof memory.concepts === 'object' ? memory.concepts : {};
  const misconceptions = memory?.misconceptions && typeof memory.misconceptions === 'object' ? memory.misconceptions : {};

  const candidates = [];
  const seenCompetencies = new Set();

  // 1. Evaluar conceptos existentes en memoria
  for (const [competencyId, entry] of Object.entries(concepts)) {
    if (!entry || typeof entry !== 'object') continue;
    seenCompetencies.add(competencyId);

    const daysSince = computeDaysSince(entry.lastPracticedAt, nowIso) ?? 0;

    if (entry.status === 'NEEDS_REVIEW') {
      candidates.push({
        competencyId,
        conceptId: competencyId,
        masteryState: 'NEEDS_REVIEW',
        misconceptionStatus: null,
        action: ADAPTIVE_ACTIONS.REVIEW_CONCEPT,
        requiresConceptualReview: true,
        priority: weights.NEEDS_REVIEW + (entry.errorsSinceConsolidation || 0) * 20 + Math.min(30, daysSince),
        daysSinceLastPractice: daysSince,
        reason: `El concepto "${competencyId}" estaba consolidado pero registró errores posteriores (${entry.errorsSinceConsolidation || 0}). Requiere revisión.`,
        evidence: {
          attempts: entry.attempts || 0,
          errorsSinceConsolidation: entry.errorsSinceConsolidation || 0,
          lastPracticedAt: entry.lastPracticedAt || null
        }
      });
    } else if (entry.status === 'DEVELOPING') {
      const indepCount = entry.independentCorrectCount || 0;
      candidates.push({
        competencyId,
        conceptId: competencyId,
        masteryState: 'DEVELOPING',
        misconceptionStatus: null,
        action: ADAPTIVE_ACTIONS.PRACTICE_CONCEPT,
        requiresConceptualReview: false,
        priority: weights.DEVELOPING + Math.max(0, 3 - indepCount) * 15 + Math.min(30, daysSince),
        daysSinceLastPractice: daysSince,
        reason: `El concepto "${competencyId}" está en desarrollo (${indepCount} ${indepCount === 1 ? 'acierto independiente' : 'aciertos independientes'}). Conviene reforzarlo.`,
        evidence: {
          attempts: entry.attempts || 0,
          independentCorrectCount: indepCount,
          lastPracticedAt: entry.lastPracticedAt || null
        }
      });
    } else if (entry.status === 'CONSOLIDATED') {
      const spaced = evaluateSpacedRetrieval(entry, nowIso, spacedConfig);
      candidates.push({
        competencyId,
        conceptId: competencyId,
        masteryState: 'CONSOLIDATED',
        misconceptionStatus: null,
        action: spaced.dueForRetrieval ? ADAPTIVE_ACTIONS.SPACED_RETRIEVAL : ADAPTIVE_ACTIONS.ADVANCE_TO_TRANSFER,
        requiresConceptualReview: false,
        priority: weights.CONSOLIDATED + (spaced.dueForRetrieval ? 50 + Math.min(30, spaced.daysSinceLastPractice || 0) : 0),
        daysSinceLastPractice: spaced.daysSinceLastPractice ?? daysSince,
        reason: spaced.dueForRetrieval
          ? spaced.reason
          : `El concepto "${competencyId}" está consolidado. Se recomienda un ejercicio de transferencia.`,
        evidence: {
          independentCorrectCount: entry.independentCorrectCount || 0,
          lastDemonstratedAt: entry.lastDemonstratedAt || null,
          spacedRetrieval: spaced
        }
      });
    }
  }

  // 2. Evaluar dificultades recurrentes activas
  for (const [misconceptionId, mEntry] of Object.entries(misconceptions)) {
    if (!mEntry || mEntry.status !== 'RECURRING') continue;
    const activeCount = Math.max(0, (mEntry.occurrences || 0) - (mEntry.resolvedOccurrences || 0));
    const targetComp = Array.isArray(mEntry.competencyIds) && mEntry.competencyIds.length > 0
      ? mEntry.competencyIds[0]
      : null;

    const daysSince = computeDaysSince(mEntry.lastOccurrenceAt, nowIso) ?? 0;

    candidates.push({
      competencyId: targetComp,
      conceptId: misconceptionId,
      masteryState: targetComp && concepts[targetComp] ? concepts[targetComp].status : 'DEVELOPING',
      misconceptionStatus: 'RECURRING',
      action: ADAPTIVE_ACTIONS.RETRY_WITH_VARIATION,
      requiresConceptualReview: true,
      priority: weights.RECURRING + activeCount * 25 + Math.min(30, daysSince),
      daysSinceLastPractice: daysSince,
      reason: `Dificultad conceptual recurrente "${misconceptionId}" (${activeCount} apariciones activas sin superar).`,
      evidence: {
        misconceptionId,
        occurrences: mEntry.occurrences || 0,
        resolvedOccurrences: mEntry.resolvedOccurrences || 0,
        lastOccurrenceAt: mEntry.lastOccurrenceAt || null
      }
    });
  }

  // 3. Competencias disponibles aún no evaluadas (NOT_ASSESSED)
  for (const comp of availableCompetencies) {
    if (!comp?.id || seenCompetencies.has(comp.id)) continue;
    candidates.push({
      competencyId: comp.id,
      conceptId: comp.id,
      masteryState: 'NOT_ASSESSED',
      misconceptionStatus: null,
      action: ADAPTIVE_ACTIONS.PRACTICE_CONCEPT,
      requiresConceptualReview: false,
      priority: weights.NOT_ASSESSED,
      daysSinceLastPractice: null,
      reason: `Competencia "${comp.name || comp.id}" aún sin evaluar.`,
      evidence: {
        topicIds: comp.topicIds || []
      }
    });
  }

  // Ordenar por prioridad descendente, luego por antigüedad y nombre determinista
  candidates.sort((a, b) => {
    if (b.priority !== a.priority) return b.priority - a.priority;
    const daysA = a.daysSinceLastPractice ?? -1;
    const daysB = b.daysSinceLastPractice ?? -1;
    if (daysB !== daysA) return daysB - daysA;
    return String(a.conceptId || '').localeCompare(String(b.conceptId || ''));
  });

  return candidates;
}
