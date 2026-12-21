// Mapeo estable por ID entre tarjetas de Patrones PI (FAST_PATTERNS) y secciones de Dominio Adaptativo (ADAPTIVE_PATTERNS)
// No depende del texto visible.

export const FAST_PATTERN_TO_ADAPTIVE_ID = {
  // 1. Diferencia de cuadrados
  'patron-f4': 'patron-dif-cuadrados',
  'patron-f1': 'patron-dif-cuadrados',
  'patron-f5': 'patron-dif-cuadrados',
  'patron-f6': 'patron-dif-cuadrados',
  'patron-lim2': 'patron-dif-cuadrados',

  // 2. Valor absoluto e inecuaciones
  'patron-a5': 'patron-valor-absoluto',
  'patron-a6': 'patron-valor-absoluto',
  'patron-a7': 'patron-valor-absoluto',
  'patron-a8': 'patron-valor-absoluto',
  'patron-a9': 'patron-valor-absoluto',
  'patron-a10': 'patron-valor-absoluto',
  'patron-a11': 'patron-valor-absoluto',
  'patron-a12': 'patron-valor-absoluto',

  // 3. Ruffini y raíces de polinomios
  'patron-f2': 'patron-ruffini-factorizacion',
  'patron-e4': 'patron-ruffini-factorizacion',

  // 4. Conjuntos periódicos y subconjuntos
  'patron-c1': 'patron-conjuntos-periodicos',
  'patron-c2': 'patron-conjuntos-periodicos',
  'patron-c3': 'patron-conjuntos-periodicos',
  'patron-c4': 'patron-conjuntos-periodicos',
  'patron-c5': 'patron-conjuntos-periodicos',
  'patron-c6': 'patron-conjuntos-periodicos',
  'patron-c7': 'patron-conjuntos-periodicos',
  'patron-c8': 'patron-conjuntos-periodicos',
  'patron-c9': 'patron-conjuntos-periodicos',

  // 5. Conteo y combinatoria con restricciones
  'patron-com1': 'patron-conteo-restricciones',
  'patron-com4': 'patron-conteo-restricciones',
  'patron-com6': 'patron-conteo-restricciones',

  // 6. Inecuaciones racionales y tabla de signos
  'patron-a1': 'patron-inecuaciones-racionales',
  'patron-a2': 'patron-inecuaciones-racionales',
  'patron-a3': 'patron-inecuaciones-racionales',
  'patron-a4': 'patron-inecuaciones-racionales'
};

/**
 * Resuelve el ID estable de la sección de Dominio Adaptativo a partir del ID de un patrón rápido.
 */
export function resolveAdaptivePatternId(fastPatternId) {
  if (!fastPatternId || typeof fastPatternId !== 'string') return null;
  return FAST_PATTERN_TO_ADAPTIVE_ID[fastPatternId] || null;
}
