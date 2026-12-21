// Pruebas de navegación Patrones PI -> Dominio Adaptativo para los 6 patrones
import { ADAPTIVE_PATTERNS, getInitialUserState, processAnswer } from '../data/adaptiveEngine.js';
import { FAST_PATTERNS } from '../data/patterns.js';
import { resolveAdaptivePatternId } from './patternNavigation.js';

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

const REPRESENTATIVE_CASES = [
  { fastId: 'patron-f4', expectedAdaptiveId: 'patron-dif-cuadrados', label: 'Diferencia de Cuadrados' },
  { fastId: 'patron-a10', expectedAdaptiveId: 'patron-valor-absoluto', label: 'Valor Absoluto e Inecuaciones' },
  { fastId: 'patron-f2', expectedAdaptiveId: 'patron-ruffini-factorizacion', label: 'Ruffini y Raíces' },
  { fastId: 'patron-c5', expectedAdaptiveId: 'patron-conjuntos-periodicos', label: 'Conjuntos Periódicos' },
  { fastId: 'patron-com1', expectedAdaptiveId: 'patron-conteo-restricciones', label: 'Conteo con Restricciones' },
  { fastId: 'patron-a1', expectedAdaptiveId: 'patron-inecuaciones-racionales', label: 'Inecuaciones Racionales' }
];

for (const c of REPRESENTATIVE_CASES) {
  runTest(`Navegación por ID estable: ${c.fastId} -> ${c.expectedAdaptiveId} (${c.label})`, () => {
    const fastExists = FAST_PATTERNS.some(p => p.id === c.fastId);
    assert(fastExists, `Debe existir ${c.fastId} en FAST_PATTERNS`);

    const resolved = resolveAdaptivePatternId(c.fastId);
    assert(resolved === c.expectedAdaptiveId, `Esperado ${c.expectedAdaptiveId}, recibido ${resolved}`);

    const adaptiveExists = ADAPTIVE_PATTERNS.some(p => p.id === resolved);
    assert(adaptiveExists, `Debe existir ${resolved} en ADAPTIVE_PATTERNS`);
  });
}

runTest('Conserva progreso existente (sin reiniciar a nivel 0) y arranca en nivel 0 si no hay progreso', () => {
  let state = getInitialUserState();
  const pat = ADAPTIVE_PATTERNS.find(p => p.id === 'patron-dif-cuadrados');
  const q0_1 = pat.bank.find(q => q.level === 0 && q.id.endsWith('-1'));
  const q0_2 = pat.bank.find(q => q.level === 0 && q.id.endsWith('-2'));

  state = processAnswer(state, 'patron-dif-cuadrados', q0_1, true);
  state = processAnswer(state, 'patron-dif-cuadrados', q0_2, true);

  const targetId = resolveAdaptivePatternId('patron-f4');
  assert(state.patternProgress[targetId].currentLevel === 3, 'Debe conservar currentLevel = 3');
  assert(state.patternProgress[targetId].unlockedLevel === 3, 'Debe conservar unlockedLevel = 3');
  assert(state.patternProgress[targetId].totalCorrect === 2, 'Debe conservar totalCorrect = 2');

  const unstartedId = resolveAdaptivePatternId('patron-com1');
  assert(state.patternProgress[unstartedId].currentLevel === 0, 'Patrón sin progreso debe iniciar en nivel 0');
});

const passed = results.filter(r => r.status === 'PASS').length;
const failed = results.filter(r => r.status === 'FAIL').length;
console.log(`Pattern Navigation Tests: ${passed}/${results.length} passed, ${failed} failed`);
for (const r of results) {
  console.log(`  [${r.status}] ${r.name}${r.error ? ` -> ${r.error}` : ''}`);
}
if (failed > 0) process.exit(1);
