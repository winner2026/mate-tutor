// Pruebas del Diagnóstico Inicial (16 preguntas, 8 áreas × A/B, balance de opciones y ubicación por prerrequisitos)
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

runTest('1. 16 preguntas distribuidas en 8 áreas con Nivel A y Nivel B', () => {
  assert(DIAGNOSTIC_QUESTIONS.length === 16, `Esperado 16, recibido ${DIAGNOSTIC_QUESTIONS.length}`);
  const byArea = new Map();
  for (const q of DIAGNOSTIC_QUESTIONS) {
    if (!byArea.has(q.area)) byArea.set(q.area, []);
    byArea.get(q.area).push(q.sublevel);
  }
  assert(byArea.size === 8, `Esperadas 8 áreas, recibidas ${byArea.size}`);
  for (const [area, subs] of byArea.entries()) {
    assert(subs.includes('A') && subs.includes('B') && subs.length === 2, `Área ${area} debe tener A y B`);
  }
});

runTest('2. Distribución equilibrada de respuestas correctas entre A, B, C y D (4 de cada una)', () => {
  const counts = [0, 0, 0, 0];
  for (const q of DIAGNOSTIC_QUESTIONS) {
    assert(q.options.length === 4, `Pregunta ${q.id} debe tener 4 opciones`);
    assert(new Set(q.options).size === 4, `Pregunta ${q.id} tiene opciones duplicadas`);
    counts[q.correctAnswer] += 1;
  }
  assert(counts.every(c => c === 4), `Distribución esperada [4,4,4,4], recibida ${JSON.stringify(counts)}`);
});

runTest('3. Interpretación en 4 estados por área y ubicación por prerrequisitos', () => {
  const answers = {};
  DIAGNOSTIC_QUESTIONS.forEach((q, idx) => {
    if (q.area === 'Conjuntos') {
      // A y B correctas -> FAVORABLE
      answers[idx] = q.correctAnswer;
    } else if (q.area === 'Lógica') {
      // A correcta, B incorrecta -> NEEDS_APPLICATION
      answers[idx] = q.sublevel === 'A' ? q.correctAnswer : (q.correctAnswer + 1) % 4;
    } else if (q.area === 'Álgebra') {
      // A y B incorrectas -> PRIORITY_GAP (etapa-0 es el prerrequisito más temprano)
      answers[idx] = (q.correctAnswer + 1) % 4;
    } else if (q.area === 'Combinatoria') {
      // A incorrecta, B correcta -> INCONSISTENT
      answers[idx] = q.sublevel === 'B' ? q.correctAnswer : (q.correctAnswer + 1) % 4;
    } else {
      answers[idx] = q.correctAnswer;
    }
  });

  const out = evaluateDiagnosticPlacement(DIAGNOSTIC_QUESTIONS, answers);
  const getStatus = (area) => out.areaBreakdown.find(a => a.area === area)?.status;

  assert(getStatus('Conjuntos') === 'FAVORABLE', 'Conjuntos debe ser FAVORABLE');
  assert(getStatus('Lógica') === 'NEEDS_APPLICATION', 'Lógica debe ser NEEDS_APPLICATION');
  assert(getStatus('Álgebra') === 'PRIORITY_GAP', 'Álgebra debe ser PRIORITY_GAP');
  assert(getStatus('Combinatoria') === 'INCONSISTENT', 'Combinatoria debe ser INCONSISTENT');
  assert(out.levelId === 'etapa-0', `Debe priorizar etapa-0 (Álgebra), recibido ${out.levelId}`);
});

runTest('4. 16/16 correctas recomienda Nivel 10 (Integración FING)', () => {
  const answers = {};
  DIAGNOSTIC_QUESTIONS.forEach((q, idx) => {
    answers[idx] = q.correctAnswer;
  });
  const out = evaluateDiagnosticPlacement(DIAGNOSTIC_QUESTIONS, answers);
  assert(out.score === 16 && out.total === 16, 'Puntaje debe ser 16/16');
  assert(out.levelId === 'etapa-10', `Esperado etapa-10, recibido ${out.levelId}`);
});

const passed = results.filter(r => r.status === 'PASS').length;
const failed = results.filter(r => r.status === 'FAIL').length;
console.log(`Diagnostic Evaluator 16Q Tests: ${passed}/${results.length} passed, ${failed} failed`);
for (const r of results) {
  console.log(`  [${r.status}] ${r.name}${r.error ? ` -> ${r.error}` : ''}`);
}
if (failed > 0) process.exit(1);
