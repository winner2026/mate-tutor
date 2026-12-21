// Pruebas obligatorias de Fase 7.0 — Instrumentación y Validación Empírica
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  ANALYTICS_EVENT_TYPES,
  ASSISTANCE_LEVELS,
  ASSESSMENT_MODES,
  buildAnalyticsEvent,
  createAssessmentRecord
} from './learningEventRegistry.js';
import { validateAnalyticsEvent } from './learningEventValidator.js';
import {
  ANALYTICS_SCHEMA_VERSION,
  MAX_ANALYTICS_EVENTS,
  getAnalyticsStorageKey,
  loadAnalyticsStore,
  saveAnalyticsStore
} from './learningEventRepository.js';
import { createAnalyticsCollector } from './learningEventCollector.js';
import {
  computeIndependentAccuracy,
  computeAssistedAccuracy,
  computePrePostGain,
  computeConsolidatedCompetenciesCount,
  computeRetentionMetrics,
  computeTransferMetrics,
  computeEvidenceCoverage,
  computeStudentAnalyticsReport
} from './learningMetrics.js';

function createMemoryStorage() {
  const map = new Map();
  return {
    getItem(k) {
      return map.has(k) ? map.get(k) : null;
    },
    setItem(k, v) {
      map.set(k, String(v));
    },
    removeItem(k) {
      map.delete(k);
    },
    _raw: map
  };
}

const results = [];

function runTest(name, fn) {
  try {
    fn();
    results.push({ name, status: 'PASS' });
  } catch (err) {
    results.push({ name, status: 'FAIL', error: err.message });
  }
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg || 'Assertion failed');
}

// 1. Registro de eventos
runTest('1. Registro de eventos académicos tipados', () => {
  const storage = createMemoryStorage();
  const collector = createAnalyticsCollector({ studentId: 's-1', storage });

  const r1 = collector.trackEvent({
    eventType: ANALYTICS_EVENT_TYPES.EXERCISE_STARTED,
    competencyId: 'comp-algebra',
    exerciseId: 'ex-1',
    source: 'PRACTICE'
  });
  const r2 = collector.trackEvent({
    eventType: ANALYTICS_EVENT_TYPES.EXERCISE_ATTEMPTED,
    competencyId: 'comp-algebra',
    exerciseId: 'ex-1',
    assistanceLevel: ASSISTANCE_LEVELS.NONE,
    result: 'CORRECT',
    source: 'PRACTICE'
  });

  assert(r1.ok && r2.ok, 'Ambos eventos deben registrarse');
  assert(collector.getSnapshot().events.length === 2, 'Deben existir 2 eventos');
});

// 2. Validación de eventos y rechazo de datos sensibles
runTest('2. Validación de eventos y protección de privacidad', () => {
  const validEvt = buildAnalyticsEvent({
    studentId: 's-2',
    eventType: ANALYTICS_EVENT_TYPES.HINT_USED,
    competencyId: 'comp-radicals',
    exerciseId: 'ex-rad-1',
    assistanceLevel: ASSISTANCE_LEVELS.HINT
  });
  assert(validateAnalyticsEvent(validEvt).valid === true, 'Evento válido debe aprobar');

  const invalidType = validateAnalyticsEvent({ ...validEvt, eventType: 'FAKE_EVENT' });
  assert(invalidType.valid === false, 'Tipo desconocido debe rechazarse');

  const withPassword = validateAnalyticsEvent({ ...validEvt, password: '123' });
  assert(withPassword.valid === false, 'Campo password debe rechazarse');

  const withTranscript = validateAnalyticsEvent({ ...validEvt, fullConversation: 'hola' });
  assert(withTranscript.valid === false, 'Campo fullConversation debe rechazarse');
});

// 3. Aislamiento entre estudiantes
runTest('3. Aislamiento de persistencia entre estudiantes', () => {
  const storage = createMemoryStorage();
  const cA = createAnalyticsCollector({ studentId: 'student-A', storage });
  const cB = createAnalyticsCollector({ studentId: 'student-B', storage });

  cA.trackEvent({
    eventType: ANALYTICS_EVENT_TYPES.EXERCISE_COMPLETED,
    competencyId: 'comp-alg',
    exerciseId: 'ex-1',
    result: 'CORRECT'
  });

  assert(cA.getSnapshot().events.length === 1, 'Estudiante A debe tener 1 evento');
  assert(cB.getSnapshot().events.length === 0, 'Estudiante B debe permanecer aislado con 0 eventos');
  assert(
    getAnalyticsStorageKey('student-A') !== getAnalyticsStorageKey('student-B'),
    'Las claves de almacenamiento deben ser distintas'
  );
});

// 4. Deduplicación de eventos y evaluaciones
runTest('4. Deduplicación por eventId y assessmentId', () => {
  const storage = createMemoryStorage();
  const collector = createAnalyticsCollector({ studentId: 's-dedup', storage });

  const first = collector.trackEvent({
    eventId: 'fixed-evt-1',
    eventType: ANALYTICS_EVENT_TYPES.EXERCISE_ATTEMPTED,
    competencyId: 'comp-1',
    exerciseId: 'ex-1',
    result: 'CORRECT'
  });
  const second = collector.trackEvent({
    eventId: 'fixed-evt-1',
    eventType: ANALYTICS_EVENT_TYPES.EXERCISE_ATTEMPTED,
    competencyId: 'comp-1',
    exerciseId: 'ex-1',
    result: 'CORRECT'
  });

  assert(first.duplicated === false && second.duplicated === true, 'Segundo evento debe marcarse duplicado');
  assert(collector.getSnapshot().events.length === 1, 'No debe duplicarse en el store');

  const a1 = collector.recordAssessment({
    assessmentId: 'pre-fixed-1',
    mode: ASSESSMENT_MODES.PRETEST,
    score: 6,
    maxScore: 10
  });
  const a2 = collector.recordAssessment({
    assessmentId: 'pre-fixed-1',
    mode: ASSESSMENT_MODES.PRETEST,
    score: 6,
    maxScore: 10
  });
  assert(a1.duplicated === false && a2.duplicated === true, 'Evaluación duplicada debe ignorarse');
  assert(collector.getSnapshot().assessments.length === 1, 'Solo debe guardarse una evaluación');
});

// 5. Recuperación después de recarga
runTest('5. Recuperación tras recarga desde almacenamiento local', () => {
  const storage = createMemoryStorage();
  const c1 = createAnalyticsCollector({ studentId: 's-reload', storage });
  c1.trackEvent({
    eventType: ANALYTICS_EVENT_TYPES.MASTERY_CONSOLIDATED,
    competencyId: 'comp-eq',
    result: 'CONSOLIDATED'
  });
  c1.recordAssessment({
    mode: ASSESSMENT_MODES.PRETEST,
    score: 7,
    maxScore: 10
  });

  const c2 = createAnalyticsCollector({ studentId: 's-reload', storage });
  const snap = c2.getSnapshot();
  assert(snap.assessments.length === 1, 'Debe recuperar 1 evaluación tras recarga');
  assert(snap.events.length === 2, 'Debe recuperar ambos eventos tras recarga');
});

// 6 y 7. Cálculo de métricas con denominadores explícitos y separación independiente vs asistido
runTest('6 y 7. Métricas con denominadores explícitos y separación independiente/asistido', () => {
  const events = [
    buildAnalyticsEvent({
      eventType: ANALYTICS_EVENT_TYPES.EXERCISE_ATTEMPTED,
      assistanceLevel: ASSISTANCE_LEVELS.NONE,
      result: 'CORRECT'
    }),
    buildAnalyticsEvent({
      eventType: ANALYTICS_EVENT_TYPES.EXERCISE_ATTEMPTED,
      assistanceLevel: ASSISTANCE_LEVELS.NONE,
      result: 'INCORRECT'
    }),
    buildAnalyticsEvent({
      eventType: ANALYTICS_EVENT_TYPES.EXERCISE_ATTEMPTED,
      assistanceLevel: ASSISTANCE_LEVELS.NONE,
      result: 'CORRECT'
    }),
    buildAnalyticsEvent({
      eventType: ANALYTICS_EVENT_TYPES.EXERCISE_ATTEMPTED,
      assistanceLevel: ASSISTANCE_LEVELS.HINT,
      result: 'CORRECT'
    }),
    buildAnalyticsEvent({
      eventType: ANALYTICS_EVENT_TYPES.EXERCISE_ATTEMPTED,
      assistanceLevel: ASSISTANCE_LEVELS.SOCRATIC_DIALOGUE,
      result: 'INCORRECT'
    })
  ];

  const indep = computeIndependentAccuracy(events);
  const assist = computeAssistedAccuracy(events);

  assert(indep.numerator === 2 && indep.denominator === 3, 'Independiente debe ser 2/3');
  assert(indep.rate === 67 && indep.hasEvidence === true, 'Tasa independiente debe ser 67%');
  assert(assist.numerator === 1 && assist.denominator === 2, 'Asistido debe ser 1/2');
  assert(assist.rate === 50 && assist.hasEvidence === true, 'Tasa asistida debe ser 50%');
});

// 8. Ausencia de evidencia no se confunde con fracaso (0%)
runTest('8. Ausencia de evidencia devuelve rate null y hasEvidence false', () => {
  const indep = computeIndependentAccuracy([]);
  const assist = computeAssistedAccuracy([]);
  const gain = computePrePostGain([]);
  const ret = computeRetentionMetrics(null);
  const trans = computeTransferMetrics(null, 's-empty');
  const cov = computeEvidenceCoverage(null);

  assert(indep.rate === null && indep.hasEvidence === false && indep.denominator === 0, 'Independiente sin datos');
  assert(assist.rate === null && assist.hasEvidence === false && assist.denominator === 0, 'Asistido sin datos');
  assert(gain.hasEvidence === false && gain.absoluteGainPct === null, 'Pre/Post sin datos');
  assert(ret.retentionRate.rate === null && ret.autonomyRate.hasEvidence === false, 'Retención sin datos');
  assert(trans.rate === null && trans.hasEvidence === false, 'Transferencia sin datos');
  assert(cov.rate === null && cov.hasEvidence === false, 'Cobertura sin datos');
});

// 9. Datos corruptos y almacenamiento no disponible
runTest('9. Recuperación segura ante JSON corrupto y storage null', () => {
  const storage = createMemoryStorage();
  const key = getAnalyticsStorageKey('s-corrupt');
  storage.setItem(key, '{broken-json');

  const recovered = loadAnalyticsStore('s-corrupt', storage);
  assert(recovered.studentId === 's-corrupt' && recovered.events.length === 0, 'Debe recuperar store vacío ante JSON corrupto');

  const nullSave = saveAnalyticsStore(recovered, 's-corrupt', null);
  assert(nullSave.ok === false && nullSave.reason === 'STORAGE_UNAVAILABLE', 'Debe operar seguro sin storage');
});

// 10. Contratos Pretest / Postest y ganancia descriptiva
runTest('10. Evaluaciones Pretest / Postest y cálculo de ganancia', () => {
  const pre = createAssessmentRecord({
    studentId: 's-gain',
    mode: ASSESSMENT_MODES.PRETEST,
    instrumentVersion: 'diagnostic-v1',
    competenciesEvaluated: ['algebra', 'funciones'],
    difficulty: 'DIAGNOSTIC',
    score: 5,
    maxScore: 10
  });
  const post = createAssessmentRecord({
    studentId: 's-gain',
    mode: ASSESSMENT_MODES.POSTTEST,
    instrumentVersion: 'post-study-25-v1',
    competenciesEvaluated: ['algebra', 'funciones'],
    difficulty: 'DIAGNOSTIC',
    score: 8,
    maxScore: 10
  });

  const gain = computePrePostGain([pre, post]);
  assert(gain.hasEvidence === true, 'Debe haber evidencia comparativa');
  assert(gain.preScorePct === 50 && gain.postScorePct === 80, 'Porcentajes deben ser 50 y 80');
  assert(gain.absoluteGainPct === 30, 'Ganancia absoluta debe ser +30');
  assert(gain.isComparable === true, 'Misma dificultad declarada debe marcar comparable');
});

// 11. Reporte consolidado integrando memoria, retención, transferencia y readiness
runTest('11. Reporte integrado computeStudentAnalyticsReport', () => {
  const storage = createMemoryStorage();
  const collector = createAnalyticsCollector({ studentId: 's-full', storage });
  collector.trackEvent({
    eventType: ANALYTICS_EVENT_TYPES.EXERCISE_ATTEMPTED,
    competencyId: 'comp-a',
    exerciseId: 'ex-1',
    assistanceLevel: ASSISTANCE_LEVELS.NONE,
    result: 'CORRECT'
  });
  collector.recordAssessment({
    mode: ASSESSMENT_MODES.PRETEST,
    score: 6,
    maxScore: 10
  });
  collector.recordAssessment({
    mode: ASSESSMENT_MODES.POSTTEST,
    score: 9,
    maxScore: 10
  });

  const report = computeStudentAnalyticsReport({
    studentId: 's-full',
    analyticsSnapshot: collector.getSnapshot(),
    memory: {
      concepts: {
        'comp-a': { status: 'CONSOLIDATED' },
        'comp-b': { status: 'DEVELOPING' }
      }
    },
    retentionState: {
      byCompetency: {
        'comp-a': { checksTotal: 4, retainedCount: 3, assistedRecoveryCount: 1 }
      }
    },
    transferStore: {
      byStudentId: {
        's-full': {
          records: [
            { result: 'TRANSFERRED' },
            { result: 'FAILED_TRANSFER' }
          ]
        }
      }
    },
    readinessReport: {
      evidenceCoverage: { fullyEvaluatedCompetencies: 2, totalCompetencies: 5 }
    }
  });

  assert(report.independentAccuracy.rate === 100, 'Independiente debe ser 100%');
  assert(report.prePostGain.absoluteGainPct === 30, 'Ganancia debe ser 30%');
  assert(report.consolidatedCompetencies.count === 1, '1 competencia consolidada');
  assert(report.retentionRate.rate === 100 && report.autonomyRate.rate === 75, 'Retención 100%, autonomía 75%');
  assert(report.transferRate.rate === 50, 'Transferencia 50%');
  assert(report.evidenceCoverage.rate === 40, 'Cobertura 40%');
  assert(report.dataIntegrity.isTruncated === false && report.dataIntegrity.truncatedEventsCount === 0, 'Sin truncamiento inicial');
});

// 12. Auditoría Fase 7.1: Límite de 1000 eventos registra truncamiento explícito
runTest('12. Fase 7.1: Truncamiento al superar MAX_ANALYTICS_EVENTS (1000) se registra explícitamente', () => {
  const storage = createMemoryStorage();
  const events = [];
  for (let i = 0; i < MAX_ANALYTICS_EVENTS + 15; i += 1) {
    events.push(
      buildAnalyticsEvent({
        eventId: `bulk-evt-${i}`,
        studentId: 's-overflow',
        eventType: ANALYTICS_EVENT_TYPES.EXERCISE_ATTEMPTED,
        competencyId: 'comp-a',
        exerciseId: `ex-${i % 10}`,
        assistanceLevel: ASSISTANCE_LEVELS.NONE,
        result: 'CORRECT'
      })
    );
  }

  const saved = saveAnalyticsStore(
    { schemaVersion: ANALYTICS_SCHEMA_VERSION, studentId: 's-overflow', events, assessments: [] },
    's-overflow',
    storage
  );
  assert(saved.ok === true, 'Debe persistir el lote truncado');
  assert(saved.store.events.length === MAX_ANALYTICS_EVENTS, 'Debe conservar exactamente 1000 eventos');
  assert(saved.store.truncatedEventsCount === 15, 'Debe registrar exactamente 15 eventos descartados');

  const report = computeStudentAnalyticsReport({
    studentId: 's-overflow',
    analyticsSnapshot: saved.store
  });
  assert(report.dataIntegrity.isTruncated === true, 'El reporte debe advertir truncamiento');
  assert(report.dataIntegrity.truncatedEventsCount === 15, 'El reporte debe exponer el conteo truncado');
});

// 13. Auditoría Fase 7.1: Instrumentos diagnostic-v1 (8p) vs post-study-25-v1 (25p) NO son comparables
runTest('13. Fase 7.1: diagnostic-v1 vs post-study-25-v1 marca isComparable = false y ordena por fecha', () => {
  const postFirstInArray = createAssessmentRecord({
    studentId: 's-comp',
    mode: ASSESSMENT_MODES.POSTTEST,
    instrumentVersion: 'post-study-25-v1',
    competenciesEvaluated: ['etapa-0', 'etapa-1', 'etapa-2', 'etapa-3', 'etapa-4', 'etapa-5', 'etapa-6', 'etapa-7', 'etapa-8', 'etapa-9'],
    score: 20,
    maxScore: 25,
    timestamp: '2026-12-20T12:00:00.000Z'
  });
  const preSecondInArray = createAssessmentRecord({
    studentId: 's-comp',
    mode: ASSESSMENT_MODES.PRETEST,
    instrumentVersion: 'diagnostic-v1',
    competenciesEvaluated: ['etapa-0', 'etapa-1', 'etapa-2', 'etapa-3', 'etapa-4', 'etapa-5', 'etapa-6', 'etapa-8'],
    score: 4,
    maxScore: 8,
    timestamp: '2026-12-10T12:00:00.000Z'
  });

  const gain = computePrePostGain([postFirstInArray, preSecondInArray]);
  assert(gain.hasEvidence === true, 'Debe calcular variación descriptiva');
  assert(gain.preScorePct === 50 && gain.postScorePct === 80, 'Debe respetar orden temporal real');
  assert(gain.isComparable === false, 'No debe declarar comparabilidad entre diagnostic-v1 y post-study-25-v1');
  assert(typeof gain.comparabilityWarning === 'string' && gain.comparabilityWarning.includes('8p'), 'Debe advertir diferencia de escala');
});

// 14. Auditoría Fase 7.1: Intentos repetidos en el mismo ejercicio se exponen en uniqueExercisesCount
runTest('14. Fase 7.1: Intentos repetidos no inflan uniqueExercisesCount', () => {
  const repeated = [
    buildAnalyticsEvent({
      eventType: ANALYTICS_EVENT_TYPES.EXERCISE_ATTEMPTED,
      exerciseId: 'ex-same',
      assistanceLevel: ASSISTANCE_LEVELS.NONE,
      result: 'INCORRECT'
    }),
    buildAnalyticsEvent({
      eventType: ANALYTICS_EVENT_TYPES.EXERCISE_ATTEMPTED,
      exerciseId: 'ex-same',
      assistanceLevel: ASSISTANCE_LEVELS.NONE,
      result: 'CORRECT'
    }),
    buildAnalyticsEvent({
      eventType: ANALYTICS_EVENT_TYPES.EXERCISE_ATTEMPTED,
      exerciseId: 'ex-same',
      assistanceLevel: ASSISTANCE_LEVELS.NONE,
      result: 'CORRECT'
    })
  ];

  const indep = computeIndependentAccuracy(repeated);
  assert(indep.denominator === 3 && indep.numerator === 2, 'Denominador explícito de intentos = 3');
  assert(indep.uniqueExercisesCount === 1, 'Debe exponer que los 3 intentos ocurrieron en 1 solo ejercicio');
});

const passed = results.filter(r => r.status === 'PASS').length;
const failed = results.filter(r => r.status === 'FAIL').length;

console.log(`Phase 7.0 Learning Analytics Tests: ${passed}/${results.length} passed, ${failed} failed`);
for (const r of results) {
  console.log(`  [${r.status}] ${r.name}${r.error ? ` -> ${r.error}` : ''}`);
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const reportPath = path.resolve(__dirname, '../../../../scratch/learning-analytics-report.json');
fs.mkdirSync(path.dirname(reportPath), { recursive: true });
fs.writeFileSync(
  reportPath,
  JSON.stringify(
    {
      phase: '7.0',
      generatedAt: new Date().toISOString(),
      total: results.length,
      passed,
      failed,
      results
    },
    null,
    2
  )
);

if (failed > 0) {
  process.exit(1);
}
