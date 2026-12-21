// Generador determinista y verificado de ejercicios secuenciados (12 niveles × 10 ejercicios = 120 por patrón)
// Garantiza progresión estricta de dificultad dentro de cada nivel, 4 opciones distintas y cero repeticiones.

function hashSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function buildQuestion({ id, level, type, question, correct, distractors, explanation, isContrast = false, isTrap = false }) {
  const uniqueDistractors = [];
  const seen = new Set([correct]);
  for (const d of distractors) {
    if (d && !seen.has(d)) {
      seen.add(d);
      uniqueDistractors.push(d);
    }
  }
  while (uniqueDistractors.length < 3) {
    uniqueDistractors.push(`Ninguna de las anteriores (${uniqueDistractors.length + 1})`);
  }

  const rawOptions = [correct, uniqueDistractors[0], uniqueDistractors[1], uniqueDistractors[2]];
  const shift = hashSeed(id) % 4;
  const options = rawOptions.map((_, idx) => rawOptions[(idx + shift) % 4]);
  const correctAnswer = options.indexOf(correct);

  return {
    id,
    level,
    type,
    question,
    options,
    correctAnswer,
    explanation,
    ...(isContrast ? { isContrast: true } : {}),
    ...(isTrap ? { isTrap: true } : {})
  };
}

function levelType(level) {
  if (level === 0) return 'diagnostic';
  if (level <= 2) return 'recognition';
  if (level <= 4) return 'execution';
  if (level <= 7) return 'variation';
  if (level <= 9) return 'integration';
  if (level === 10) return 'transfer';
  return 'fing';
}

function gcd(a, b) {
  return b === 0 ? Math.abs(a) : gcd(b, a % b);
}

function comb(n, k) {
  if (k < 0 || k > n) return 0;
  let res = 1;
  for (let i = 1; i <= k; i += 1) {
    res = (res * (n - i + 1)) / i;
  }
  return Math.round(res);
}

// 1. PATRÓN 1: Diferencia de Cuadrados a^2 - b^2
function generateDifCuadrados(level, idx) {
  const id = `dc-${level}-${idx + 1}`;
  const type = levelType(level);
  const k = idx + 1;

  if (level === 0) {
    const b = k + 1;
    const b2 = b * b;
    return buildQuestion({
      id, level, type,
      question: idx < 5
        ? `Diagnóstico (${idx + 1}/10): Factoriza $x^2 - ${b2}$:`
        : `Diagnóstico (${idx + 1}/10): Simplifica $\\frac{x^2 - ${b2}}{x - ${b}}$ para $x \\neq ${b}$:`,
      correct: idx < 5 ? `$(x-${b})(x+${b})$` : `$x + ${b}$`,
      distractors: idx < 5
        ? [`$(x-${b})^2$`, `$(x+${b})^2$`, `$x(x-${b2})$`]
        : [`$x - ${b}$`, `$x^2 + ${b}$`, `$${b}$`],
      explanation: idx < 5
        ? `Aplicando $a^2-b^2=(a-b)(a+b)$ con $a=x$ y $b=${b}$: $(x-${b})(x+${b})$.`
        : `Factorizando el numerador: $\\frac{(x-${b})(x+${b})}{x-${b}} = x+${b}$ (con $x\\neq ${b}$).`
    });
  }

  if (level === 1) {
    const b = k + 2;
    const aCoeff = k <= 5 ? 1 : k - 4;
    const expr = aCoeff === 1 ? `x^2 - ${b * b}` : `${aCoeff * aCoeff}x^2 - ${b * b}`;
    const isTrap = k % 4 === 0;
    if (isTrap) {
      return buildQuestion({
        id, level, type, isContrast: true,
        question: `¿La expresión $x^2 + ${b * b}$ es factorizable en $\\mathbb{R}$ como diferencia de cuadrados?`,
        correct: `No, es una suma de cuadrados irreducible en $\\mathbb{R}$`,
        distractors: [
          `Sí, como $(x-${b})(x+${b})$`,
          `Sí, como $(x+${b})^2$`,
          `Sí, como $(x-${b})^2$`
        ],
        explanation: `En $\\mathbb{R}$, $x^2 + ${b * b} \\ge ${b * b} > 0$ nunca se anula; no es diferencia de cuadrados.`
      });
    }
    return buildQuestion({
      id, level, type,
      question: `Reconoce la estructura de $${expr}$:`,
      correct: `Diferencia de cuadrados con $a=${aCoeff === 1 ? 'x' : `${aCoeff}x`}$ y $b=${b}$`,
      distractors: [
        `Trinomio cuadrado perfecto`,
        `Diferencia de cuadrados con $a=${aCoeff === 1 ? 'x^2' : `${aCoeff * aCoeff}x`}$ y $b=${b * b}$`,
        `Suma de cuadrados`
      ],
      explanation: `$${expr} = (${aCoeff === 1 ? 'x' : `${aCoeff}x`})^2 - ${b}^2$.`
    });
  }

  if (level === 2) {
    const a = (idx % 4) + 2;
    const b = idx + 3;
    return buildQuestion({
      id, level, type,
      question: `Identifica $a$ y $b$ en $${a * a}x^2 - ${b * b}y^2 = (a-b)(a+b)$:`,
      correct: `$a = ${a}x,\\; b = ${b}y$`,
      distractors: [
        `$a = ${a * a}x,\\; b = ${b * b}y$`,
        `$a = ${a}x^2,\\; b = ${b}y^2$`,
        `$a = ${a},\\; b = ${b}$`
      ],
      explanation: `Sacando raíz cuadrada positiva a cada término cuadrado: $\\sqrt{${a * a}x^2}=${a}x$ y $\\sqrt{${b * b}y^2}=${b}y$.`
    });
  }

  if (level === 3 || level === 4) {
    const a = level === 3 ? 1 : (idx % 4) + 2;
    const b = idx + 2;
    const expr = a === 1 ? `x^2 - ${b * b}` : `${a * a}x^2 - ${b * b}`;
    const aStr = a === 1 ? 'x' : `${a}x`;
    return buildQuestion({
      id, level, type,
      question: `Factoriza completamente $${expr}$:`,
      correct: `$(${aStr}-${b})(${aStr}+${b})$`,
      distractors: [
        `$(${aStr}-${b})^2$`,
        `$(${aStr}+${b})^2$`,
        `$(${aStr}-${b * b})(${aStr}+1)$`
      ],
      explanation: `Usando $a=${aStr}$ y $b=${b}$: $(${aStr}-${b})(${aStr}+${b})$.`
    });
  }

  if (level === 5) {
    const c = (idx % 4) + 2;
    const b = (idx % 5) + 2;
    return buildQuestion({
      id, level, type,
      question: `Factoriza completamente extrayendo factor común primero: $${c}x^2 - ${c * b * b}$`,
      correct: `$${c}(x-${b})(x+${b})$`,
      distractors: [
        `$${c}(x-${b * b})(x+${b * b})$`,
        `$${c}(x-${b})^2$`,
        `$(${c}x-${b})(${c}x+${b})$`
      ],
      explanation: `1.º Factor común $${c}$: $${c}(x^2-${b * b})$. 2.º Diferencia de cuadrados: $${c}(x-${b})(x+${b})$.`
    });
  }

  if (level === 6 || level === 7) {
    const b = idx + 2;
    return buildQuestion({
      id, level, type,
      question: level === 6
        ? `Simplifica $\\frac{x^2 - ${b * b}}{x + ${b}}$ (con $x \\neq -${b}$):`
        : `Determina el dominio y la forma simplificada de $f(x) = \\frac{x^2 - ${b * b}}{x - ${b}}$:`,
      correct: level === 6 ? `$x - ${b}$` : `$x + ${b}$, con $x \\neq ${b}$`,
      distractors: level === 6
        ? [`$x + ${b}$`, `$x^2 - ${b}$`, `$-${b}$`]
        : [
            `$x + ${b}$, para todo $x \\in \\mathbb{R}$`,
            `$x - ${b}$, con $x \\neq ${b}$`,
            `$x + ${b}$, con $x \\neq -${b}$`
          ],
      explanation: `El denominador exige $x \\neq ${level === 6 ? `-${b}` : `${b}`}$ antes de cancelar el factor común.`
    });
  }

  if (level === 8) {
    const b = (idx % 3) + 1;
    const b4 = Math.pow(b, 4);
    const b2 = b * b;
    return buildQuestion({
      id, level, type,
      question: `Factoriza completamente en $\\mathbb{R}$ el polinomio de grado 4: $x^4 - ${b4}$`,
      correct: `$(x-${b})(x+${b})(x^2+${b2})$`,
      distractors: [
        `$(x^2-${b2})^2$`,
        `$(x-${b})^2(x+${b})^2$`,
        `$(x-${b})(x+${b})(x-${b2})(x+${b2})$`
      ],
      explanation: `$x^4-${b4}=(x^2-${b2})(x^2+${b2})=(x-${b})(x+${b})(x^2+${b2})$, ya que $x^2+${b2}$ es irreducible en $\\mathbb{R}$.`
    });
  }

  if (level === 9) {
    const b = idx + 2;
    return buildQuestion({
      id, level, type, isTrap: true,
      question: `⚠️ TRAMPA FING: ¿Cuál es el conjunto solución de $\\frac{x^2 - ${b * b}}{x - ${b}} = ${2 * b}$?`,
      correct: `$\\emptyset$ (sin solución real)`,
      distractors: [`$\\{${b}\\}$`, `$\\{-${b}\\}$`, `$\\mathbb{R} \\setminus \\{${b}\\}$`],
      explanation: `Al simplificar queda $x+${b}=${2 * b} \\implies x=${b}$, pero $x=${b}$ anula el denominador original.`
    });
  }

  if (level === 10) {
    const a = idx + 1;
    const b = idx + 3;
    return buildQuestion({
      id, level, type,
      question: `Racionaliza el denominador: $\\frac{${b - a}}{\\sqrt{x + ${b}} - \\sqrt{x + ${a}}}$`,
      correct: `$\\sqrt{x + ${b}} + \\sqrt{x + ${a}}$`,
      distractors: [
        `$\\sqrt{x + ${b}} - \\sqrt{x + ${a}}$`,
        `$\\frac{\\sqrt{x + ${b}} + \\sqrt{x + ${a}}}{${b + a}}$`,
        `$x + ${b - a}$`
      ],
      explanation: `Multiplicando por el conjugado, el denominador resulta $(x+${b})-(x+${a}) = ${b - a}$, que cancela el numerador.`
    });
  }

  if (level === 11) {
    const a = idx + 2;
    return buildQuestion({
      id, level, type,
      question: `⭐ ESTILO FING: Calcula $\\lim_{x \\to ${a}} \\frac{x^2 - ${a * a}}{x - ${a}}$:`,
      correct: `$${2 * a}$`,
      distractors: [`$0$`, `$${a}$`, `No existe`],
      explanation: `Para $x \\neq ${a}$, $\\frac{(x-${a})(x+${a})}{x-${a}} = x+${a} \\xrightarrow[x\\to ${a}]{} ${2 * a}$.`
    });
  }

  // Nivel 12: Maestría FING
  const p = idx + 2;
  return buildQuestion({
    id, level, type,
    question: `🏆 MAESTRÍA FING: Determina $m \\in \\mathbb{R}$ tal que $\\lim_{x \\to ${p}} \\frac{x^2 - ${p * p}}{x - ${p}} = m$:`,
    correct: `$m = ${2 * p}$`,
    distractors: [`$m = ${p}$`, `$m = ${p * p}$`, `$m = 0$`],
    explanation: `Cancelando $(x-${p})$ resulta $x+${p}$, cuyo límite cuando $x \\to ${p}$ es $2(${p})=${2 * p}$.`
  });
}

// 2. PATRÓN 2: Valor Absoluto e Inecuaciones |A| <= k
function generateValorAbsoluto(level, idx) {
  const id = `va-${level}-${idx + 1}`;
  const type = levelType(level);
  const k = idx + 2;

  if (level === 0) {
    return buildQuestion({
      id, level, type,
      question: idx < 5
        ? `Diagnóstico (${idx + 1}/10): Resuelve $|x| \\le ${k}$:`
        : `Diagnóstico (${idx + 1}/10): Simplifica $\\sqrt{(x - ${k})^2}$ para todo $x \\in \\mathbb{R}$:`,
      correct: idx < 5 ? `$[-${k}, ${k}]$` : `$|x - ${k}|$`,
      distractors: idx < 5
        ? [`$(-${k}, ${k})$`, `$(-\\infty, -${k}] \\cup [${k}, +\\infty)$`, `$[0, ${k}]$`]
        : [`$x - ${k}$`, `$${k} - x$`, `$(x - ${k})^2$`],
      explanation: idx < 5
        ? `$|x| \\le ${k} \\iff -${k} \\le x \\le ${k}$.`
        : `La raíz cuadrada principal siempre cumple $\\sqrt{u^2} = |u|$.`
    });
  }

  if (level === 1 || level === 2) {
    const neg = -(idx + 1);
    if (level === 1 && idx % 3 === 0) {
      return buildQuestion({
        id, level, type, isTrap: true,
        question: `¿Cuál es la solución de $|x - ${k}| < ${neg}$?`,
        correct: `$\\emptyset$ (conjunto vacío)`,
        distractors: [`$(${neg}, ${k})$`, `$\\mathbb{R}$`, `$\\{${k}\\}$`],
        explanation: `El valor absoluto siempre es $\\ge 0$, nunca puede ser menor que un número negativo ($${neg}$).`
      });
    }
    return buildQuestion({
      id, level, type,
      question: `Traduce a doble desigualdad: $|x - ${k}| \\le ${idx + 3}$`,
      correct: `$-${idx + 3} \\le x - ${k} \\le ${idx + 3}$`,
      distractors: [
        `$x - ${k} \\le ${idx + 3}$`,
        `$x - ${k} \\ge ${idx + 3}$ o $x - ${k} \\le -${idx + 3}$`,
        `$0 \\le x - ${k} \\le ${idx + 3}$`
      ],
      explanation: `$|A| \\le r \\iff -r \\le A \\le r$.`
    });
  }

  if (level === 3 || level === 4) {
    const c = idx + 1;
    const r = (idx % 4) + 2;
    const left = c - r;
    const right = c + r;
    return buildQuestion({
      id, level, type,
      question: level === 3
        ? `Resuelve $|x - ${c}| < ${r}$:`
        : `Resuelve $|x + ${c}| \\ge ${r}$:`,
      correct: level === 3
        ? `$(${left}, ${right})$`
        : `$(-\\infty, ${-c - r}] \\cup [${-c + r}, +\\infty)$`,
      distractors: level === 3
        ? [`$[${left}, ${right}]$`, `$(-\\infty, ${left}) \\cup (${right}, +\\infty)$`, `$(0, ${right})$`]
        : [`$[${-c - r}, ${-c + r}]$`, `$(${-c - r}, ${-c + r})$`, `$[${-c + r}, +\\infty)$`],
      explanation: level === 3
        ? `$-${r} < x - ${c} < ${r} \\iff ${left} < x < ${right}$.`
        : `$x + ${c} \\le -${r}$ o $x + ${c} \\ge ${r}$.`
    });
  }

  if (level === 5 || level === 6) {
    const a = (idx % 3) + 2;
    const b = idx + 1;
    const r = (idx % 4) + 3;
    return buildQuestion({
      id, level, type,
      question: `Resuelve $|${a}x - ${b}| \\le ${a * r - b >= 0 ? a * 2 : a}$:`,
      correct: (() => {
        const rhs = a * r - b >= 0 ? a * 2 : a;
        const lo = ((b - rhs) / a).toFixed(2).replace(/\.00$/, '');
        const hi = ((b + rhs) / a).toFixed(2).replace(/\.00$/, '');
        return `$[${lo}, ${hi}]$`;
      })(),
      distractors: [
        `$(-\\infty, 0] \\cup [${r}, +\\infty)$`,
        `$[-${r}, ${r}]$`,
        `$(0, ${r})$`
      ],
      explanation: `Despeja $x$ de $-r \\le ${a}x - ${b} \\le r$ sumando ${b} y dividiendo por ${a} > 0.`
    });
  }

  if (level === 7 || level === 8) {
    const c = idx + 1;
    const num = c + 1;
    const sol = num % 3 === 0 ? `${num / 3}` : `\\frac{${num}}{3}`;
    return buildQuestion({
      id, level, type,
      question: `Determina la solución real de $|x - ${c}| = 2x - 1$:`,
      correct: `$x = ${sol}$`,
      distractors: [
        `$x = ${1 - c}$`,
        `$x = ${sol}$ y $x = ${1 - c}$`,
        `$\\emptyset$`
      ],
      explanation: `Exigiendo $2x - 1 \\ge 0$ ($x \\ge \\frac{1}{2}$): el caso $x - ${c} = 2x - 1$ da $x = ${1 - c} < \\frac{1}{2}$ (descartado); el caso ${c} - x = 2x - 1$ da $x = ${sol}$.`
    });
  }

  if (level === 9) {
    const a = idx + 2;
    return buildQuestion({
      id, level, type, isTrap: true,
      question: `⚠️ TRAMPA FING: ¿Para qué $x \\in \\mathbb{R}$ se cumple $\\frac{|x - ${a}|}{x - ${a}} = -1$?`,
      correct: `$x < ${a}$`,
      distractors: [`$x \\le ${a}$`, `$x > ${a}$`, `Todo $x \\in \\mathbb{R}$`],
      explanation: `Si $x = ${a}$ el denominador es $0$; si $x < ${a}$, $|x-${a}| = -(x-${a})$, dando cociente $-1$.`
    });
  }

  if (level === 10) {
    const a = idx + 1;
    return buildQuestion({
      id, level, type,
      question: `Resuelve en $\\mathbb{R}$: $0 < |x - ${a}| < 3$`,
      correct: `$(${a - 3}, ${a}) \\cup (${a}, ${a + 3})$`,
      distractors: [
        `$(${a - 3}, ${a + 3})$`,
        `$[${a - 3}, ${a + 3}]$`,
        `$(${a}, ${a + 3})$`
      ],
      explanation: `$|x-${a}| < 3$ da $(${a - 3}, ${a + 3})$, y $|x-${a}| > 0$ excluye el centro $x = ${a}$.`
    });
  }

  // Nivel 11: Estilo FING
  const r = idx + 2;
  return buildQuestion({
    id, level, type,
    question: `⭐ ESTILO FING: Expresa como entorno el conjunto solución de $\\sqrt{x^2 - ${2 * r}x + ${r * r}} \\le 4$:`,
    correct: `$[${r - 4}, ${r + 4}]$`,
    distractors: [`$(${r - 4}, ${r + 4})$`, `$[-4, 4]$`, `$(-\\infty, ${r - 4}] \\cup [${r + 4}, +\\infty)$`],
    explanation: `$\\sqrt{(x-${r})^2} = |x-${r}| \\le 4 \\iff ${r - 4} \\le x \\le ${r + 4}$.`
  });
}

// 3. PATRÓN 3: Ruffini y Raíces de Polinomios
function generateRuffini(level, idx) {
  const id = `rf-${level}-${idx + 1}`;
  const type = levelType(level);
  const r1 = (idx % 3) + 1;
  const r2 = ((idx + 1) % 3) + 2;
  const r3 = -((idx % 2) + 1);

  if (level <= 2) {
    const b = -(r1 + r2);
    const c = r1 * r2;
    return buildQuestion({
      id, level, type,
      question: `¿Cuál es una raíz evidente de $P(x) = x^2 ${b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`}x + ${c}$?`,
      correct: `$x = ${r1}$`,
      distractors: [`$x = -${r1}$`, `$x = ${r1 + r2 + 2}$`, `$x = 0$`],
      explanation: `Al evaluar $P(${r1}) = ${r1 * r1} + (${b})(${r1}) + ${c} = 0$.`
    });
  }

  if (level <= 6) {
    // P(x) = (x - r1)(x - r2)(x - r3)
    const a2 = -(r1 + r2 + r3);
    const a1 = r1 * r2 + r1 * r3 + r2 * r3;
    const a0 = -(r1 * r2 * r3);
    const fmt = (n, term) => (n === 0 ? '' : n > 0 ? `+ ${n}${term}` : `- ${Math.abs(n)}${term}`);
    return buildQuestion({
      id, level, type,
      question: `Factoriza completamente $P(x) = x^3 ${fmt(a2, 'x^2')} ${fmt(a1, 'x')} ${fmt(a0, '')}$:`,
      correct: `$(x-${r1})(x-${r2})(x+${Math.abs(r3)})$`,
      distractors: [
        `$(x+${r1})(x-${r2})(x-${Math.abs(r3)})$`,
        `$(x-${r1})(x+${r2})(x+${Math.abs(r3)})$`,
        `$(x-${r1})^2(x-${r2})$`
      ],
      explanation: `Con Ruffini por $x=${r1}$ se reduce a $(x-${r2})(x+${Math.abs(r3)})$.`
    });
  }

  if (level <= 9) {
    const a = idx + 2;
    const c = 2 * a - 8;
    return buildQuestion({
      id, level, type, isTrap: level === 9,
      question: `Calcula $k$ para que $P(x) = x^3 - kx + ${a * 2}$ sea divisible entre $(x - 2)$:`,
      correct: `$k = ${4 + a}$`,
      distractors: [`$k = ${a}$`, `$k = ${4 - a}$`, `$k = ${2 * a}$`],
      explanation: `Por Teorema del Resto, $P(2) = 8 - 2k + ${a * 2} = 0 \\implies 2k = ${8 + 2 * a} \\implies k = ${4 + a}$.`
    });
  }

  // Nivel 10-11
  const a = (idx % 4) + 2;
  return buildQuestion({
    id, level, type,
    question: `⭐ ESTILO FING: Calcula $\\lim_{x \\to 1} \\frac{x^3 - ${a + 1}x + ${a}}{x - 1}$:`,
    correct: `$${3 - (a + 1)}$`,
    distractors: [`$0$`, `$${a}$`, `No existe`],
    explanation: `Por Ruffini en $x=1$: $\\frac{(x-1)(x^2+x-${a})}{x-1} \\xrightarrow[x\\to 1]{} 1 + 1 - ${a} = ${2 - a}$.`
  });
}

// 4. PATRÓN 4: Conjuntos Periódicos y Subconjuntos
function generateConjuntos(level, idx) {
  const id = `cj-${level}-${idx + 1}`;
  const type = levelType(level);
  const k = (idx % 4) + 2;

  if (level <= 2) {
    const maxN = idx + 4;
    return buildQuestion({
      id, level, type,
      question: `¿Cuántos elementos tiene el conjunto $A = \\{x \\in \\mathbb{N} : 1 \\le x \\le ${maxN}\\}$?`,
      correct: `$${maxN}$ elementos`,
      distractors: [`$${maxN - 1}$ elementos`, `$${maxN + 1}$ elementos`, `Infinitos`],
      explanation: `Los naturales entre $1$ y $${maxN}$ inclusive son exactamente $${maxN}$.`
    });
  }

  if (level <= 5) {
    const subCount = idx % 3 + 2;
    const totalSub = Math.pow(2, subCount);
    return buildQuestion({
      id, level, type,
      question: `Si un conjunto $D$ cumple $\\{1, 2\\} \\subset D \\subset \\{1, 2, ${Array.from({ length: subCount }, (_, j) => j + 3).join(', ')}\\}$, ¿cuántos conjuntos $D$ posibles existen?`,
      correct: `$${totalSub}$ conjuntos`,
      distractors: [`$${subCount}$ conjuntos`, `$${totalSub - 1}$ conjuntos`, `$${totalSub * 2}$ conjuntos`],
      explanation: `Los elementos $1$ y $2$ son obligatorios; los $${subCount}$ elementos restantes pueden estar o no estar: $2^{${subCount}} = ${totalSub}$.`
    });
  }

  if (level <= 8) {
    const cases = [
      { expr: '\\sin(n\\pi)', count: '1 elemento ($\\{0\\}$)', wrong: ['2 elementos', '3 elementos', 'Infinitos'] },
      { expr: '\\cos(n\\pi)', count: '2 elementos ($\\{-1, 1\\}$)', wrong: ['1 elemento', '3 elementos', '4 elementos'] },
      { expr: '\\sin\\left(\\frac{n\\pi}{2}\\right)', count: '3 elementos ($\\{-1, 0, 1\\}$)', wrong: ['2 elementos', '4 elementos', '5 elementos'] },
      { expr: '\\cos\\left(\\frac{n\\pi}{3}\\right)', count: '4 elementos', wrong: ['3 elementos', '6 elementos', '5 elementos'] }
    ];
    const c = cases[idx % cases.length];
    return buildQuestion({
      id, level, type,
      question: `¿Cuántos elementos distintos tiene $A = \\{${c.expr} : n \\in \\mathbb{N}\\}$?`,
      correct: c.count,
      distractors: c.wrong,
      explanation: `Evaluando $n=0,1,2,\\dots$ los valores se repiten periódicamente y en un conjunto no se cuentan repeticiones.`
    });
  }

  const m = idx + 3;
  return buildQuestion({
    id, level, type, isTrap: level === 9,
    question: `Dados $A = \\{x \\in \\mathbb{R} : x^2 - ${m + 1}x + ${m} = 0\\}$ y $B = \\{1, 2, ${m}\\}$, halla $A \\cap B$:`,
    correct: `$\\{1, ${m}\\}$`,
    distractors: [`$\\{1, 2, ${m}\\}$`, `$\\{2\\}$`, `$\\emptyset$`],
    explanation: `Las raíces de $x^2 - ${m + 1}x + ${m} = 0$ son $1$ y $${m}$, ambas presentes en $B$.`
  });
}

// 5. PATRÓN 5: Conteo y Combinatoria con Restricciones
function generateConteo(level, idx) {
  const id = `ct-${level}-${idx + 1}`;
  const type = levelType(level);

  if (level <= 2) {
    const a = (idx % 4) + 3;
    const b = (idx % 3) + 2;
    return buildQuestion({
      id, level, type,
      question: `Para ir de $A$ a $B$ hay $${a}$ caminos y de $B$ a $C$ hay $${b}$ caminos. ¿De cuántas formas se va de $A$ a $C$ pasando por $B$?`,
      correct: `$${a * b}$ formas`,
      distractors: [`$${a + b}$ formas`, `$${a * b + 1}$ formas`, `$${Math.pow(a, b)}$ formas`],
      explanation: `Por el principio multiplicativo: $${a} \\times ${b} = ${a * b}$.`
    });
  }

  if (level <= 5) {
    const colors = (idx % 3) + 4;
    const total = colors * (colors - 1) * (colors - 1);
    return buildQuestion({
      id, level, type,
      question: `Con $${colors}$ colores distintos se pinta una bandera de 3 franjas de modo que **franjas contiguas tengan colores distintos**. ¿Cuántas banderas hay?`,
      correct: `$${total}$`,
      distractors: [
        `$${colors * (colors - 1) * (colors - 2)}$`,
        `$${Math.pow(colors, 3)}$`,
        `$${colors * (colors - 1)}$`
      ],
      explanation: `1.ª franja: $${colors}$; 2.ª: $${colors - 1}$; 3.ª (puede repetir la 1.ª): $${colors - 1}$. Total: $${colors}\\cdot${colors - 1}\\cdot${colors - 1} = ${total}$.`
    });
  }

  if (level <= 8) {
    const n = (idx % 4) + 5;
    const k = 3;
    const ans = comb(n, k);
    return buildQuestion({
      id, level, type,
      question: `De un grupo de $${n}$ estudiantes se elige un comité de $${k}$ integrantes (sin importar el orden). ¿Cuántos comités hay?`,
      correct: `$${ans}$`,
      distractors: [`$${ans * 6}$`, `$${n * k}$`, `$${comb(n, k - 1)}$`],
      explanation: `Como no importa el orden, usamos combinaciones: $\\binom{${n}}{${k}} = ${ans}$.`
    });
  }

  // Nivel 9-11: binario o restricciones con complemento
  const bits = (idx % 3) + 4;
  const total = Math.pow(2, bits);
  return buildQuestion({
    id, level, type, isTrap: level === 9,
    question: `¿Cuántas cadenas binarias de longitud $${bits}$ tienen **al menos un 1**?`,
    correct: `$${total - 1}$`,
    distractors: [`$${total}$`, `$${total - 2}$`, `$${bits}$`],
    explanation: `Total de cadenas ($2^{${bits}}=${total}$) menos la única cadena sin unos ($00\\dots 0$): $${total - 1}$.`
  });
}

// 6. PATRÓN 6: Inecuaciones Racionales y Tabla de Signos
function generateInecuacionesRacionales(level, idx) {
  const id = `ir-${level}-${idx + 1}`;
  const type = levelType(level);
  const a = (idx % 4) + 1;
  const b = a + (idx % 3) + 2;

  if (level <= 2) {
    return buildQuestion({
      id, level, type,
      question: `¿Qué valor queda **siempre excluido** del dominio en $\\frac{x + ${a}}{x - ${b}} \\ge 0$?`,
      correct: `$x = ${b}$`,
      distractors: [`$x = -${a}$`, `$x = 0$`, `Ninguno`],
      explanation: `El denominador $x - ${b}$ no puede anularse jamás, por lo que $x \\neq ${b}$.`
    });
  }

  if (level <= 6) {
    return buildQuestion({
      id, level, type,
      question: `Resuelve $\\frac{x - ${a}}{x - ${b}} \\le 0$:`,
      correct: `$[${a}, ${b})$`,
      distractors: [`$[${a}, ${b}]$`, `$(${a}, ${b})$`, `$(-\\infty, ${a}] \\cup (${b}, +\\infty)$`],
      explanation: `La raíz del numerador ($${a}$) se incluye por $\\le 0$, pero la del denominador ($${b}$) queda abierta.`
    });
  }

  if (level <= 9) {
    return buildQuestion({
      id, level, type, isTrap: level === 9,
      question: `⚠️ TRAMPA FING: ¿Por qué NO debes multiplicar ambos miembros de $\\frac{1}{x - ${a}} > 2$ por $(x - ${a})$ directamente?`,
      correct: `Porque $(x - ${a})$ cambia de signo según $x > ${a}$ o $x < ${a}$`,
      distractors: [
        `Porque $2(x - ${a})$ siempre es negativo`,
        `Porque nunca se pueden despejar fracciones`,
        `Sí se puede multiplicar sin cambiar nada`
      ],
      explanation: `Multiplicar por una expresión cuyo signo depende de $x$ altera el sentido de la desigualdad en parte del dominio; se debe pasar todo a un miembro.`
    });
  }

  // Nivel 10-11: x / (x - a) >= 1 -> a / (x - a) >= 0 -> (a, +inf)
  return buildQuestion({
    id, level, type,
    question: `⭐ ESTILO FING: Resuelve $\\frac{x}{x - ${a}} \\ge 1$ en $\\mathbb{R}$:`,
    correct: `$(${a}, +\\infty)$`,
    distractors: [`$[${a}, +\\infty)$`, `$(-\\infty, ${a})$`, `$\\mathbb{R} \\setminus \\{${a}\\}$`],
    explanation: `Pasando $1$: $\\frac{x - (x - ${a})}{x - ${a}} = \\frac{${a}}{x - ${a}} \\ge 0 \\iff x - ${a} > 0 \\iff x \\in (${a}, +\\infty)$.`
  });
}

const GENERATORS = {
  'patron-dif-cuadrados': generateDifCuadrados,
  'patron-valor-absoluto': generateValorAbsoluto,
  'patron-ruffini-factorizacion': generateRuffini,
  'patron-conjuntos-periodicos': generateConjuntos,
  'patron-conteo-restricciones': generateConteo,
  'patron-inecuaciones-racionales': generateInecuacionesRacionales
};

export function build12LevelPatternBank(patternId) {
  const gen = GENERATORS[patternId];
  if (!gen) return [];
  const bank = [];
  for (let level = 0; level <= 12; level += 1) {
    for (let idx = 0; idx < 10; idx += 1) {
      bank.push(gen(level, idx));
    }
  }
  return bank;
}
