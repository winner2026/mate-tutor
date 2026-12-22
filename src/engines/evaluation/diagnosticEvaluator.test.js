// Pruebas del Perfil de Conocimientos Iniciales (24 preguntas, 8 áreas × 3 dimensiones, balance de opciones y ubicación por prerrequisitos)
import { DIAGNOSTIC_QUESTIONS } from '../../data/curriculum.js';
import { evaluateDiagnosticPlacement } from './diagnosticEvaluator.js';

function assert(cond, msg) {
  if (!cond) throw new Error(msg || 'Assertion failed');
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

runTest('1. 24 preguntas distribuidas en 8 áreas con 3 dimensiones (fundamento, ejecucion, aplicacion)', () => {
  assert(DIAGNOSTIC_QUESTIONS.length === 24, `Esperado 24, recibido ${DIAGNOSTIC_QUESTIONS.length}`);
  const byArea = new Map();
  for (const q of DIAGNOSTIC_QUESTIONS) {
    if (!byArea.has(q.area)) byArea.set(q.area, []);
    byArea.get(q.area).push(q.dimension);
  }
  assert(byArea.size === 8, `Esperadas 8 áreas, recibidas ${byArea.size}`);
  for (const [area, dims] of byArea.entries()) {
    assert(
      dims.includes('fundamento') && dims.includes('ejecucion') && dims.includes('aplicacion') && dims.length === 3,
      `Área ${area} debe tener fundamento, ejecucion y aplicacion`
    );
  }
});

runTest('2. Distribución equilibrada de respuestas correctas entre A, B, C y D (6 de cada una)', () => {
  const counts = [0, 0, 0, 0];
  for (const q of DIAGNOSTIC_QUESTIONS) {
    assert(q.options.length === 4, `Pregunta ${q.id} debe tener 4 opciones`);
    assert(new Set(q.options).size === 4, `Pregunta ${q.id} tiene opciones duplicadas`);
    counts[q.correctAnswer] += 1;
  }
  assert(counts.every(c => c === 6), `Distribución esperada [6,6,6,6], recibida ${JSON.stringify(counts)}`);
});

runTest('3. Clasificación por 3 dimensiones, inconsistencia, recomendaciones y ubicación por prerrequisitos', () => {
  const answers = {};
  DIAGNOSTIC_QUESTIONS.forEach((q, idx) => {
    if (q.area === 'Conjuntos') {
      // F, E, A correctas -> FAVORABLE
      answers[idx] = q.correctAnswer;
    } else if (q.area === 'Lógica') {
      // F y E correctas, A incorrecta -> NEEDS_APPLICATION
      answers[idx] = q.dimension === 'aplicacion' ? (q.correctAnswer + 1) % 4 : q.correctAnswer;
    } else if (q.area === 'Funciones') {
      // F correcta, E y A incorrectas -> NEEDS_EXECUTION
      answers[idx] = q.dimension === 'fundamento' ? q.correctAnswer : (q.correctAnswer + 1) % 4;
    } else if (q.area === 'Álgebra') {
      // F, E, A incorrectas -> PRIORITY_GAP (etapa-0 es el prerrequisito más temprano)
      answers[idx] = (q.correctAnswer + 1) % 4;
    } else if (q.area === 'Combinatoria') {
      // F incorrecta, E y A correctas -> INCONSISTENT
      answers[idx] = q.dimension === 'fundamento' ? (q.correctAnswer + 1) % 4 : q.correctAnswer;
    } else {
      answers[idx] = q.correctAnswer;
    }
  });

  const out = evaluateDiagnosticPlacement(DIAGNOSTIC_QUESTIONS, answers);
  const getArea = (area) => out.areaBreakdown.find(a => a.area === area);

  assert(getArea('Conjuntos')?.status === 'FAVORABLE', 'Conjuntos debe ser FAVORABLE');
  assert(getArea('Lógica')?.status === 'NEEDS_APPLICATION', 'Lógica debe ser NEEDS_APPLICATION');
  assert(getArea('Funciones')?.status === 'NEEDS_EXECUTION', 'Funciones debe ser NEEDS_EXECUTION');
  assert(getArea('Álgebra')?.status === 'PRIORITY_GAP', 'Álgebra debe ser PRIORITY_GAP');
  assert(getArea('Combinatoria')?.status === 'INCONSISTENT', 'Combinatoria debe ser INCONSISTENT');
  assert(out.inconsistentAreas.includes('Combinatoria'), 'Combinatoria debe figurar en inconsistentAreas');
  assert(out.recommendedContents.length === 4, `Esperadas 4 recomendaciones, recibidas ${out.recommendedContents.length}`);
  assert(out.levelId === 'etapa-0', `Debe priorizar etapa-0 (Álgebra), recibido ${out.levelId}`);
});

runTest('4. 24/24 correctas recomienda Nivel 10 (Integración FING) sin recomendaciones de refuerzo', () => {
  const answers = {};
  DIAGNOSTIC_QUESTIONS.forEach((q, idx) => {
    answers[idx] = q.correctAnswer;
  });
  const out = evaluateDiagnosticPlacement(DIAGNOSTIC_QUESTIONS, answers);
  assert(out.score === 24 && out.total === 24, 'Puntaje debe ser 24/24');
  assert(out.levelId === 'etapa-10', `Esperado etapa-10, recibido ${out.levelId}`);
  assert(out.recommendedContents.length === 0, 'No debe haber contenidos recomendados cuando todo está favorable');
  assert(out.inconsistentAreas.length === 0, 'No debe haber áreas inconsistentes');
});

const passed = results.filter(r => r.status === 'PASS').length;
const failed = results.filter(r => r.status === 'FAIL').length;
console.log(`Diagnostic Evaluator 24Q Tests: ${passed}/${results.length} passed, ${failed} failed`);
for (const r of results) {
  console.log(`  [${r.status}] ${r.name}${r.error ? ` -> ${r.error}` : ''}`);
}
if (failed > 0) process.exit(1);
