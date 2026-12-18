// MOTOR ADAPTATIVO AVANZADO: MULTI-MÉTRICAS & CERTIFICACIÓN DE MAESTRÍA Y TRANSFERENCIA FING
// Separa: Dominio del Patrón, Capacidad de Transferencia (Nivel 5) y Preparación FING (Nivel 6)

export const LEVEL_THRESHOLDS = {
  0: { name: "0. Diagnóstico", targetAccuracy: 1.0, requiredPass: 2, skipAllowed: true, targetCount: 2 },
  1: { name: "1. Reconocimiento", targetAccuracy: 0.80, requiredPass: 3, label: "VER → RECONOCER", targetCount: 3 },
  2: { name: "2. Ejecución Directa", targetAccuracy: 0.85, requiredPass: 4, label: "RECONOCER → EJECUTAR", targetCount: 4 },
  3: { name: "3. Variaciones", targetAccuracy: 0.85, requiredPass: 4, label: "DESCOMPONER", targetCount: 4 },
  4: { name: "4. Integración", targetAccuracy: 0.80, requiredPass: 3, label: "INTEGRAR", targetCount: 3 },
  5: { name: "5. Transferencia", targetAccuracy: 0.80, requiredPass: 2, label: "DESCUBRIR", targetCount: 2 },
  6: { name: "6. Estilo FING", targetAccuracy: 0.75, requiredPass: 2, label: "MAESTRÍA FING", targetCount: 2 }
};

export const DIFFICULTY_DIMENSIONS = [
  { id: "D1", name: "Complejidad Simbólica", desc: "x^2 - 9 → 4x^2 - 36 → x^4 - 81" },
  { id: "D2", name: "Número de Pasos", desc: "1 paso → 2 pasos → 3+ pasos combinados" },
  { id: "D3", name: "Patrones Simultáneos", desc: "Factor común + Diferencia + Dominio" },
  { id: "D4", name: "Visibilidad del Patrón", desc: "Evidente → Oculto → Muy Oculto" },
  { id: "D5", name: "Abstracción Parámetros", desc: "Números → Parámetros a,b → Funciones f(x)" },
  { id: "D6", name: "Presión de Decisión", desc: "Sin tiempo → Con tiempo → Distractores FING" }
];

export const ADAPTIVE_PATTERNS = [
  {
    id: "patron-dif-cuadrados",
    title: "Diferencia de Cuadrados $a^2 - b^2$",
    category: "Álgebra & Factorización",
    description: "Reconocimiento, ejecución y transferencia del patrón $a^2 - b^2 = (a-b)(a+b)$ en Cálculo FING.",
    targetBankSize: 20,
    bank: [
      // NIVEL 0: DIAGNÓSTICO (2 ejercicios)
      {
        id: "dc-0-1",
        level: 0,
        type: "diagnostic",
        question: "Simplifica la expresión elemental: $x^2 - 25$",
        options: ["$(x-5)(x+5)$", "$(x-5)^2$", "$(x+5)^2$", "$x(x-25)$"],
        correctAnswer: 0,
        explanation: "Es una diferencia de cuadrados directa con $a=x$ y $b=5$: $x^2-25 = (x-5)(x+5)$."
      },
      {
        id: "dc-0-2",
        level: 0,
        type: "diagnostic",
        question: "Simplifica la fracción algebraica: $$\\frac{x^2 - 25}{x - 5} \\quad (x \\neq 5)$$",
        options: ["$x + 5$", "$x - 5$", "1", "$x^2 + 5$"],
        correctAnswer: 0,
        explanation: "Factorizando el numerador: $\\frac{(x-5)(x+5)}{x-5} = x+5$."
      },

      // NIVEL 1: RECONOCIMIENTO (3 ejercicios - VER -> RECONOCER)
      {
        id: "dc-1-1",
        level: 1,
        type: "recognition",
        question: "¿Qué estructura algebraica representa la expresión $x^2 - 16$?",
        options: [
          "Factor común",
          "Diferencia de cuadrados ($a^2 - b^2$)",
          "Trinomio cuadrado perfecto",
          "Suma de cubos"
        ],
        correctAnswer: 1,
        explanation: "Es de la forma $x^2 - 4^2$, una clara diferencia de cuadrados."
      },
      {
        id: "dc-1-2",
        level: 1,
        type: "recognition",
        question: "Identifica la estructura de $9x^2 - 25$:",
        options: [
          "Diferencia de cuadrados con $a = 3x, b = 5$",
          "Diferencia de cuadrados con $a = 9x, b = 25$",
          "Trinomio no factorizable",
          "Factor común 9"
        ],
        correctAnswer: 0,
        explanation: "$9x^2 = (3x)^2$ y $25 = 5^2$, por lo que $a=3x$ y $b=5$."
      },
      {
        id: "dc-1-3",
        level: 1,
        type: "recognition",
        question: "Indica el patrón de la expresión $(2x)^2 - 3^2$:",
        options: [
          "Diferencia de cuadrados con $a = 2x$ y $b = 3$",
          "No es diferencia de cuadrados",
          "Cuadrado de un binomio",
          "Factor común"
        ],
        correctAnswer: 0,
        explanation: "Tiene la forma exacta $a^2 - b^2$ con bases $2x$ y $3$."
      },

      // NIVEL 2: EJECUCIÓN DIRECTA (4 ejercicios)
      {
        id: "dc-2-1",
        level: 2,
        type: "mechanic",
        question: "Factoriza directamente: $x^2 - 49$",
        options: ["$(x-7)(x+7)$", "$(x-7)^2$", "$(x+7)^2$", "$x(x-49)$"],
        correctAnswer: 0,
        explanation: "$x^2 - 49 = (x-7)(x+7)$."
      },
      {
        id: "dc-2-2",
        level: 2,
        type: "mechanic",
        question: "Factoriza directamente: $4x^2 - 9$",
        options: ["$(2x-3)(2x+3)$", "$(4x-3)(4x+3)$", "$(2x-9)(2x+9)$", "$(2x-3)^2$"],
        correctAnswer: 0,
        explanation: "$(2x)^2 - 3^2 = (2x-3)(2x+3)$."
      },
      {
        id: "dc-2-3",
        level: 2,
        type: "mechanic",
        question: "Factoriza directamente: $25x^2 - 16$",
        options: ["$(5x-4)(5x+4)$", "$(5x-16)(5x+16)$", "$(25x-4)(25x+4)$", "$(5x-4)^2$"],
        correctAnswer: 0,
        explanation: "$(5x)^2 - 4^2 = (5x-4)(5x+4)$."
      },
      {
        id: "dc-2-4",
        level: 2,
        type: "mechanic",
        question: "Factoriza la expresión de dos variables: $a^2 - 81b^2$",
        options: ["$(a-9b)(a+9b)$", "$(a-81b)(a+81b)$", "$(a-9b)^2$", "$a(a-81b)$"],
        correctAnswer: 0,
        explanation: "$a^2 - (9b)^2 = (a-9b)(a+9b)$."
      },

      // NIVEL 3: VARIACIONES (4 ejercicios)
      {
        id: "dc-3-1",
        level: 3,
        type: "variation",
        question: "Factoriza completamente: $4x^2 - 36$",
        options: ["$4(x-3)(x+3)$", "$(2x-6)(2x+6)$ pero incompleta", "$4(x-9)(x+9)$", "$(4x-6)(4x+6)$"],
        correctAnswer: 0,
        explanation: "1º Factor común: $4(x^2 - 9)$. 2º Diferencia de cuadrados: $4(x-3)(x+3)$."
      },
      {
        id: "dc-3-2",
        level: 3,
        type: "variation",
        question: "Factoriza totalmente la potencia par: $x^4 - 16$",
        options: ["$(x-2)(x+2)(x^2+4)$", "$(x^2-4)(x^2+4)$ pero incompleta", "$(x-2)^2(x+2)^2$", "$(x-4)(x+4)(x^2+4)$"],
        correctAnswer: 0,
        explanation: "1º $(x^2-4)(x^2+4)$. 2º Descomponer $x^2-4 = (x-2)(x+2)$."
      },
      {
        id: "dc-3-3",
        level: 3,
        type: "contrast",
        isContrast: true,
        question: "⚡ EJERCICIO DE CONTRASTE: Compara $A = x^2 - 9$ y $B = x^2 + 9$. ¿Por qué se resuelven distinto?",
        options: ["A es diferencia de cuadrados $(x-3)(x+3)$; B no se factoriza en Reales $\\mathbb{R}$", "Ambos se factorizan igual", "B es $(x+3)^2$", "A es primo y B compuesto"],
        correctAnswer: 0,
        explanation: "La resta $a^2-b^2$ tiene raíces reales, mientras que la suma de cuadrados $a^2+b^2$ no es reducible en $\\mathbb{R}$."
      },
      {
        id: "dc-3-4",
        level: 3,
        type: "trap",
        isTrap: true,
        question: "⚠️ EJERCICIO TRAMPA: ¿Es verdadero que $\\sqrt{x^2} = x$ para todo $x \\in \\mathbb{R}$?",
        options: ["Falso, la regla rigurosa en $\\mathbb{R}$ es $\\sqrt{x^2} = |x|$", "Verdadero siempre", "Verdadero solo si $x < 0$", "Falso, siempre da $-x$"],
        correctAnswer: 0,
        explanation: "¡Error clásico FING! Para $x = -5$, $\\sqrt{(-5)^2} = \\sqrt{25} = 5 = |-5|$."
      },

      // NIVEL 4: INTEGRACIÓN (3 ejercicios)
      {
        id: "dc-4-1",
        level: 4,
        type: "integration",
        question: "Simplifica al máximo la fracción: $$\\frac{x^2 - 9}{x^2 - 3x}$$",
        options: ["$\\frac{x + 3}{x}$", "$\\frac{x - 3}{x}$", "$\\frac{3}{x}$", "$\\frac{x + 3}{x - 3}$"],
        correctAnswer: 0,
        explanation: "Numerador: $(x-3)(x+3)$. Denominador: $x(x-3)$. Cancelando $(x-3)$: $\\frac{x+3}{x}$."
      },
      {
        id: "dc-4-2",
        level: 4,
        type: "integration",
        question: "Calcula el dominio de $f(x) = \\frac{1}{x^2 - 16}$:",
        options: ["$\\mathbb{R} \\setminus \\{-4, 4\\}$", "$\\mathbb{R} \\setminus \\{4\\}$", "$(4, +\\infty)$", "$\\mathbb{R} \\setminus \\{16\\}$"],
        correctAnswer: 0,
        explanation: "Denominador se anula en $x^2-16 = 0 \\implies x = \\pm 4$."
      },
      {
        id: "dc-4-3",
        level: 4,
        type: "integration",
        question: "Simplifica la fracción con radicales: $$\\frac{x - 9}{\\sqrt{x} - 3} \\quad (x \\ge 0, x \\neq 9)$$",
        options: ["$\\sqrt{x} + 3$", "$\\sqrt{x} - 3$", "$x + 3$", "$\\frac{1}{\\sqrt{x} + 3}$"],
        correctAnswer: 0,
        explanation: "$x - 9 = (\\sqrt{x}-3)(\\sqrt{x}+3)$, cancelando queda $\\sqrt{x}+3$."
      },

      // NIVEL 5: TRANSFERENCIA (2 ejercicios)
      {
        id: "dc-5-1",
        level: 5,
        type: "transfer",
        question: "Evalúa el límite indeterminado: $$\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}$$",
        options: ["$6$", "$0$", "$3$", "No existe"],
        correctAnswer: 0,
        explanation: "Indeterminación $\\frac{0}{0}$. Factorizando: $\\lim_{x \\to 3} (x+3) = 6$."
      },
      {
        id: "dc-5-2",
        level: 5,
        type: "transfer",
        question: "Calcula el límite indeterminado con constante $a \\neq 0$: $$\\lim_{x \\to a} \\frac{x^2 - a^2}{x - a}$$",
        options: ["$2a$", "$a$", "$0$", "$a^2$"],
        correctAnswer: 0,
        explanation: "$\\lim_{x \\to a} \\frac{(x-a)(x+a)}{x-a} = 2a$."
      },

      // NIVEL 6: ESTILO FING (2 ejercicios)
      {
        id: "dc-6-1",
        level: 6,
        type: "fing",
        question: "⭐ PARCIAL FING: Sea $f(x) = \\frac{x^4 - 81}{x^2 - 9}$. ¿Cuál es el valor del límite $\\lim_{x \\to 3} f(x)$?",
        options: ["$18$", "$0$", "$9$", "$36$", "No existe el límite"],
        correctAnswer: 0,
        explanation: "$x^4 - 81 = (x^2-9)(x^2+9)$. Cancelando queda $x^2+9 \\implies 3^2+9 = 18$."
      },
      {
        id: "dc-6-2",
        level: 6,
        type: "fing",
        question: "⭐ PARCIAL FING: ¿Para qué valores de $k \\in \\mathbb{R}$ es continua en $x = 2$ la función? $$h(x) = \\begin{cases} \\frac{x^2 - 4}{x - 2} & \\text{si } x \\neq 2 \\\\ k^2 & \\text{si } x = 2 \\end{cases}$$",
        options: ["$k = \\pm 2$", "$k = 4$", "$k = 2$ únicamente", "$k = 0$", "No existe"],
        correctAnswer: 0,
        explanation: "Límite en 2 es 4. $k^2 = 4 \\implies k = \\pm 2$."
      }
    ]
  },
  {
    id: "patron-valor-absoluto",
    title: "Valor Absoluto e Inecuaciones $|A| \\le k$",
    category: "Álgebra & Trampas PI",
    description: "Dominio de $|x|$, $\\sqrt{x^2} = |x|$ e inecuaciones con valor absoluto en $\\mathbb{R}$.",
    targetBankSize: 10,
    bank: [
      {
        id: "va-0-1",
        level: 0,
        type: "diagnostic",
        question: "Para todo $x \\in \\mathbb{R}$, ¿a qué es igual $\\sqrt{x^2}$?",
        options: ["$|x|$", "$x$", "$-x$", "$x^2$"],
        correctAnswer: 0,
        explanation: "La raíz cuadrada principal siempre es no negativa: $\\sqrt{(-3)^2} = \\sqrt{9} = 3 = |-3|$."
      },
      {
        id: "va-0-2",
        level: 0,
        type: "diagnostic",
        question: "Resuelve $|x - 2| < 3$:",
        options: ["$(-1, 5)$", "$[-1, 5]$", "$(-\\infty, -1) \\cup (5, +\\infty)$", "$(-5, 1)$"],
        correctAnswer: 0,
        explanation: "$-3 < x - 2 < 3 \\implies -1 < x < 5$."
      },
      {
        id: "va-1-1",
        level: 1,
        type: "recognition",
        question: "¿Qué equivalencia corresponde a $|A| \\ge k$ (con $k > 0$)?",
        options: ["$A \\ge k \\text{ o } A \\le -k$", "$-k \\le A \\le k$", "$A \\ge k$", "$A \\le -k$"],
        correctAnswer: 0,
        explanation: "Distancia al origen mayor o igual a $k$: hacia la derecha ($A \\ge k$) o hacia la izquierda ($A \\le -k$)."
      },
      {
        id: "va-2-1",
        level: 2,
        type: "execution",
        question: "Resuelve $|2x + 1| = 5$:",
        options: ["$x = 2,\\ x = -3$", "$x = 2$ únicamente", "$x = 3,\\ x = -2$", "$x = \\pm 2$"],
        correctAnswer: 0,
        explanation: "$2x+1=5 \\implies x=2$; y $2x+1=-5 \\implies x=-3$."
      },
      {
        id: "va-3-1",
        level: 3,
        type: "variation",
        question: "Simplifica para $x < 1$: $\\sqrt{(x - 1)^2} + x$",
        options: ["$1$", "$2x - 1$", "$-1$", "$1 - 2x$"],
        correctAnswer: 0,
        explanation: "Como $x < 1$, $x - 1 < 0$, luego $|x - 1| = -(x - 1) = 1 - x$. Sumando $x$ queda $(1 - x) + x = 1$."
      },
      {
        id: "va-4-1",
        level: 4,
        type: "integration",
        question: "¿Cuántos enteros $x \\in \\mathbb{Z}$ cumplen $|2x - 3| \\le 3$?",
        options: ["$4$", "$3$", "$5$", "$2$"],
        correctAnswer: 0,
        explanation: "$-3 \\le 2x - 3 \\le 3 \\implies 0 \\le 2x \\le 6 \\implies 0 \\le x \\le 3$. Enteros: $\\{0, 1, 2, 3\\}$ (4 elementos)."
      },
      {
        id: "va-5-1",
        level: 5,
        type: "transfer",
        question: "Calcula el límite lateral izquierdo: $\\lim_{x \\to 0^-} \\frac{|x|}{x}$",
        options: ["$-1$", "$1$", "$0$", "No existe"],
        correctAnswer: 0,
        explanation: "Para $x < 0$, $|x| = -x$, así que $\\frac{|x|}{x} = \\frac{-x}{x} = -1$."
      },
      {
        id: "va-6-1",
        level: 6,
        type: "fing",
        question: "⭐ PARCIAL FING: Determina el conjunto solución de $|x - 1| + 2 < 0$ en $\\mathbb{R}$:",
        options: ["$\\emptyset$", "$\\mathbb{R}$", "$(-\\infty, -1)$", "$(-1, 3)$"],
        correctAnswer: 0,
        explanation: "Como $|x - 1| \\ge 0$, siempre $|x - 1| + 2 \\ge 2 > 0$. Nunca puede ser menor que $0$, así que no tiene solución ($\\emptyset$)."
      }
    ]
  },
  {
    id: "patron-ruffini-factorizacion",
    title: "Ruffini y Raíces de Polinomios",
    category: "Polinomios & Límites",
    description: "Teorema del Resto, Ruffini y cancelación de indeterminaciones $0/0$ en Cálculo.",
    targetBankSize: 8,
    bank: [
      {
        id: "rf-0-1",
        level: 0,
        type: "diagnostic",
        question: "Si $P(2) = 0$ para un polinomio $P(x)$, ¿qué factor divide exactamente a $P(x)$?",
        options: ["$(x - 2)$", "$(x + 2)$", "$2x$", "$(x^2 - 2)$"],
        correctAnswer: 0,
        explanation: "Por el Teorema del Factor, $P(a) = 0 \\iff (x - a)$ divide a $P(x)$."
      },
      {
        id: "rf-0-2",
        level: 0,
        type: "diagnostic",
        question: "¿Cuál es el resto de dividir $P(x) = x^3 - 2x + 5$ entre $(x - 1)$?",
        options: ["$4$", "$0$", "$6$", "$2$"],
        correctAnswer: 0,
        explanation: "Por Teorema del Resto: $P(1) = 1^3 - 2(1) + 5 = 4$."
      },
      {
        id: "rf-1-1",
        level: 1,
        type: "recognition",
        question: "En $P(x) = x^3 - 4x + 3$, ¿qué fila de coeficientes debes escribir para aplicar Ruffini?",
        options: ["$1,\\ 0,\\ -4,\\ 3$", "$1,\\ -4,\\ 3$", "$1,\\ 1,\\ -4,\\ 3$", "$3,\\ -4,\\ 0,\\ 1$"],
        correctAnswer: 0,
        explanation: "Falta el término $x^2$, por lo que es obligatorio colocar un $0$ en su lugar."
      },
      {
        id: "rf-2-1",
        level: 2,
        type: "execution",
        question: "Divide $x^3 - 1$ entre $(x - 1)$ usando Ruffini. ¿Cuál es el cociente?",
        options: ["$x^2 + x + 1$", "$x^2 - x + 1$", "$x^2 + 1$", "$x^2 - 1$"],
        correctAnswer: 0,
        explanation: "Coeficientes $[1, 0, 0, -1]$ con raíz $1$ dan $[1, 1, 1]$ y resto $0$: $x^2 + x + 1$."
      },
      {
        id: "rf-3-1",
        level: 3,
        type: "variation",
        question: "Halla $k$ para que $P(x) = x^3 + kx^2 - x + 2$ sea divisible entre $(x + 1)$:",
        options: ["$k = -2$", "$k = 2$", "$k = 0$", "$k = 4$"],
        correctAnswer: 0,
        explanation: "Debe cumplirse $P(-1) = 0$: $(-1)^3 + k(-1)^2 - (-1) + 2 = -1 + k + 1 + 2 = k + 2 = 0 \\implies k = -2$."
      },
      {
        id: "rf-5-1",
        level: 5,
        type: "transfer",
        question: "Evalúa $\\lim_{x \\to 1} \\frac{x^3 - 1}{x - 1}$:",
        options: ["$3$", "$1$", "$0$", "$2$"],
        correctAnswer: 0,
        explanation: "$\\frac{(x-1)(x^2+x+1)}{x-1} = x^2+x+1 \\to 1+1+1 = 3$."
      },
      {
        id: "rf-6-1",
        level: 6,
        type: "fing",
        question: "⭐ PARCIAL FING: Evalúa $\\lim_{x \\to 2} \\frac{x^3 - 3x^2 + 4}{x^2 - 4}$:",
        options: ["$0$", "$1$", "$\\frac{3}{4}$", "No existe"],
        correctAnswer: 0,
        explanation: "En $x=2$, el numerador vale $8-12+4=0$. Por Ruffini: $x^3-3x^2+4 = (x-2)(x^2-x-2) = (x-2)^2(x+1)$. Cancelando un $(x-2)$ con $(x-2)(x+2)$ queda $\\frac{(x-2)(x+1)}{x+2} \\to \\frac{0 \\cdot 3}{4} = 0$."
      }
    ]
  }
];

export function getInitialUserState() {
  const emptyProg = () => ({
    currentLevel: 0,
    diagnosticPassed: false,
    levelScores: { 0: [], 1: [], 2: [], 3: [], 4: [], 5: [], 6: [] },
    unlockedLevel: 0,
    history: [],
    patternMastery: 0,       // 🟢 Dominio del Patrón (Niveles 1-3)
    transferMastery: 0,      // 🔵 Capacidad de Transferencia (Nivel 5)
    fingPreparedness: 0,     // ⭐ Preparación Examen FING (Nivel 6)
    certifiedMastery: false, // 🏆 Certificación de Maestría Demostrada
    totalCorrect: 0
  });
  return {
    completedPatterns: {},
    patternProgress: {
      "patron-dif-cuadrados": emptyProg(),
      "patron-valor-absoluto": emptyProg(),
      "patron-ruffini-factorizacion": emptyProg()
    }
  };
}

export function processAnswer(userState, patternId, questionObj, isCorrect) {
  const newState = JSON.parse(JSON.stringify(userState));
  if (!newState.patternProgress[patternId]) {
    newState.patternProgress[patternId] = {
      currentLevel: 0,
      diagnosticPassed: false,
      levelScores: { 0: [], 1: [], 2: [], 3: [], 4: [], 5: [], 6: [] },
      unlockedLevel: 0,
      history: [],
      patternMastery: 0,
      transferMastery: 0,
      fingPreparedness: 0,
      certifiedMastery: false,
      totalCorrect: 0
    };
  }

  const prog = newState.patternProgress[patternId];
  const lvl = questionObj.level;

  if (!prog.levelScores[lvl]) {
    prog.levelScores[lvl] = [];
  }
  prog.levelScores[lvl].push(isCorrect ? 1 : 0);
  if (isCorrect) prog.totalCorrect = (prog.totalCorrect || 0) + 1;

  prog.history.push({ questionId: questionObj.id, level: lvl, correct: isCorrect, time: new Date().toISOString() });

  // LEVEL 0 DIAGNOSTIC BRANCHING
  if (lvl === 0) {
    const diagScores = prog.levelScores[0];
    if (diagScores.length >= 2) {
      const allCorrect = diagScores.every(s => s === 1);
      if (allCorrect) {
        prog.diagnosticPassed = true;
        prog.unlockedLevel = 3; // Jump directly to Level 3
        prog.currentLevel = 3;
      } else {
        prog.diagnosticPassed = false;
        prog.unlockedLevel = 1;
        prog.currentLevel = 1;
      }
    }
  } else {
    // Check level progression for Levels 1 to 6
    const scores = prog.levelScores[lvl];
    const correctCount = scores.filter(s => s === 1).length;
    const accuracy = correctCount / scores.length;
    const thresh = LEVEL_THRESHOLDS[lvl];

    if (scores.length >= thresh.requiredPass && accuracy >= thresh.targetAccuracy) {
      if (prog.unlockedLevel <= lvl && lvl < 6) {
        prog.unlockedLevel = lvl + 1;
        prog.currentLevel = lvl + 1;
      }
    }
  }

  // 1. PATTERN MASTERY (🟢 Dominio del Patrón - Niveles 1 a 3)
  const lvl123Correct = [1, 2, 3].reduce((acc, l) => {
    const scores = prog.levelScores[l] || [];
    return acc + scores.filter(s => s === 1).length;
  }, 0);
  prog.patternMastery = Math.min(100, Math.round((lvl123Correct / 8) * 100));

  // 2. TRANSFER MASTERY (🔵 Capacidad de Transferencia - Nivel 5)
  const lvl5Scores = prog.levelScores[5] || [];
  const lvl5Correct = lvl5Scores.filter(s => s === 1).length;
  prog.transferMastery = lvl5Scores.length > 0 ? Math.round((lvl5Correct / lvl5Scores.length) * 100) : 0;

  // 3. FING PREPAREDNESS (⭐ Preparación FING - Nivel 6)
  const lvl6Scores = prog.levelScores[6] || [];
  const lvl6Correct = lvl6Scores.filter(s => s === 1).length;
  prog.fingPreparedness = lvl6Scores.length > 0 ? Math.round((lvl6Correct / lvl6Scores.length) * 100) : 0;

  // 4. RIGOROUS CERTIFICATION OF DEMONSTRATED MASTERY (100% CERTIFIED)
  // Criteria:
  // - Unlocked Level >= 5
  // - Total Correct >= 10
  // - At least 1 correct answer in Transfer (Level 5) or FING (Level 6)
  // - Demonstrated mastery across at least 3 distinct levels
  const distinctLevelsMastered = [1, 2, 3, 4, 5, 6].filter(l => {
    const s = prog.levelScores[l] || [];
    return s.length > 0 && (s.filter(x => x === 1).length / s.length) >= 0.75;
  }).length;

  const hasTransferOrFingSuccess = (lvl5Correct >= 1) || (lvl6Correct >= 1);

  if (prog.unlockedLevel >= 5 && prog.totalCorrect >= 10 && distinctLevelsMastered >= 3 && hasTransferOrFingSuccess) {
    prog.certifiedMastery = true;
  } else {
    prog.certifiedMastery = false;
  }

  return newState;
}
