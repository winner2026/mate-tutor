// MOTOR ADAPTATIVO AVANZADO: MULTI-MÉTRICAS & CERTIFICACIÓN DE MAESTRÍA Y TRANSFERENCIA FING
// Separa: Dominio del Patrón, Capacidad de Transferencia (Nivel 5) y Preparación FING (Nivel 6)
import { EXTRA_ADAPTIVE_PATTERNS } from './adaptivePatternsExtra.js';
import { validateAllAdaptivePatterns } from '../engines/adaptive/levelValidator.js';
import { build12LevelPatternBank } from './adaptiveExerciseGenerator.js';

export const LEVEL_THRESHOLDS = {
  0: { name: "0. Diagnóstico del patrón", targetAccuracy: 1.0, requiredPass: 2, skipAllowed: true, targetCount: 10 },
  1: { name: "1. Reconocimiento Visual", targetAccuracy: 0.80, requiredPass: 8, label: "VER → RECONOCER", targetCount: 10 },
  2: { name: "2. Identificación Parámetros", targetAccuracy: 0.80, requiredPass: 8, label: "IDENTIFICAR", targetCount: 10 },
  3: { name: "3. Ejecución Guiada", targetAccuracy: 0.80, requiredPass: 8, label: "EJECUTAR PASO A PASO", targetCount: 10 },
  4: { name: "4. Ejecución Directa", targetAccuracy: 0.85, requiredPass: 8, label: "EJECUTAR", targetCount: 10 },
  5: { name: "5. Variaciones Coeficientes", targetAccuracy: 0.85, requiredPass: 8, label: "DESCOMPONER", targetCount: 10 },
  6: { name: "6. Simplificación", targetAccuracy: 0.80, requiredPass: 8, label: "SIMPLIFICAR", targetCount: 10 },
  7: { name: "7. Restricciones Dominio", targetAccuracy: 0.80, requiredPass: 8, label: "DOMINIO", targetCount: 10 },
  8: { name: "8. Integración Multi-Paso", targetAccuracy: 0.80, requiredPass: 8, label: "INTEGRAR", targetCount: 10 },
  9: { name: "9. Trampas y Contrastes", targetAccuracy: 0.80, requiredPass: 8, label: "EVITAR TRAMPAS", targetCount: 10 },
  10: { name: "10. Transferencia", targetAccuracy: 0.80, requiredPass: 8, label: "DESCUBRIR", targetCount: 10 },
  11: { name: "11. Estilo FING / PI", targetAccuracy: 0.75, requiredPass: 8, label: "ESTILO FING", targetCount: 10 },
  12: { name: "12. Maestría FING", targetAccuracy: 0.75, requiredPass: 8, label: "MAESTRÍA FING", targetCount: 10 }
};

export const DIFFICULTY_DIMENSIONS = [
  { id: "D1", name: "Complejidad Simbólica", desc: "x^2 - 9 → 4x^2 - 36 → x^4 - 81" },
  { id: "D2", name: "Número de Pasos", desc: "1 paso → 2 pasos → 3+ pasos combinados" },
  { id: "D3", name: "Patrones Simultáneos", desc: "Factor común + Diferencia + Dominio" },
  { id: "D4", name: "Visibilidad del Patrón", desc: "Evidente → Oculto → Muy Oculto" },
  { id: "D5", name: "Abstracción Parámetros", desc: "Números → Parámetros a,b → Funciones f(x)" },
  { id: "D6", name: "Presión de Decisión", desc: "Sin tiempo → Con tiempo → Distractores FING" }
];

export const BASE_ADAPTIVE_PATTERNS = [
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
    targetBankSize: 20,
    bank: [
      // Nivel 0 (2)
      {
        id: "va-0-1", level: 0, type: "diagnostic",
        question: "Para todo $x \\in \\mathbb{R}$, ¿a qué es igual $\\sqrt{x^2}$?",
        options: ["$|x|$", "$x$", "$-x$", "$x^2$"],
        correctAnswer: 0,
        explanation: "La raíz cuadrada principal siempre es no negativa: $\\sqrt{(-3)^2} = \\sqrt{9} = 3 = |-3|$."
      },
      {
        id: "va-0-2", level: 0, type: "diagnostic",
        question: "Resuelve $|x - 2| < 3$:",
        options: ["$(-1, 5)$", "$[-1, 5]$", "$(-\\infty, -1) \\cup (5, +\\infty)$", "$(-5, 1)$"],
        correctAnswer: 0,
        explanation: "$-3 < x - 2 < 3 \\implies -1 < x < 5$."
      },
      // Nivel 1 (3)
      {
        id: "va-1-1", level: 1, type: "recognition",
        question: "¿Qué equivalencia corresponde a $|A| \\ge k$ (con $k > 0$)?",
        options: ["$A \\ge k \\text{ o } A \\le -k$", "$-k \\le A \\le k$", "$A \\ge k$", "$A \\le -k$"],
        correctAnswer: 0,
        explanation: "Distancia al origen mayor o igual a $k$: hacia la derecha ($A \\ge k$) o hacia la izquierda ($A \\le -k$)."
      },
      {
        id: "va-1-2", level: 1, type: "recognition",
        question: "¿Qué representa geométricamente $|x - 4| < 1$ en la recta real?",
        options: [
          "Los puntos cuya distancia al $4$ es menor que $1$",
          "Los puntos mayores que $4$",
          "Los puntos cuya distancia a $1$ es $4$",
          "El único punto $x = 3$"
        ],
        correctAnswer: 0,
        explanation: "$|x - a|$ mide la distancia entre $x$ y $a$."
      },
      {
        id: "va-1-3", level: 1, type: "recognition",
        question: "Si $A < 0$, ¿a qué es igual $|A|$?",
        options: ["$-A$", "$A$", "$0$", "$A^2$"],
        correctAnswer: 0,
        explanation: "Por definición, si $A < 0$ entonces $|A| = -A > 0$."
      },
      // Nivel 2 (4)
      {
        id: "va-2-1", level: 2, type: "execution",
        question: "Resuelve $|2x + 1| = 5$:",
        options: ["$x = 2,\\ x = -3$", "$x = 2$ únicamente", "$x = 3,\\ x = -2$", "$x = \\pm 2$"],
        correctAnswer: 0,
        explanation: "$2x+1=5 \\implies x=2$; y $2x+1=-5 \\implies x=-3$."
      },
      {
        id: "va-2-2", level: 2, type: "execution",
        question: "Resuelve $|x - 4| < 1$:",
        options: ["$(3, 5)$", "$[3, 5]$", "$(-\\infty, 3) \\cup (5, +\\infty)$", "$(-5, -3)$"],
        correctAnswer: 0,
        explanation: "$-1 < x - 4 < 1 \\implies 3 < x < 5$."
      },
      {
        id: "va-2-3", level: 2, type: "execution",
        question: "Resuelve $|x + 5| \\ge 2$:",
        options: ["$(-\\infty, -7] \\cup [-3, +\\infty)$", "$[-7, -3]$", "$(-7, -3)$", "$[-3, +\\infty)$"],
        correctAnswer: 0,
        explanation: "$x+5 \\ge 2 \\implies x \\ge -3$, o $x+5 \\le -2 \\implies x \\le -7$."
      },
      {
        id: "va-2-4", level: 2, type: "execution",
        question: "Resuelve $|5x - 2| < 6$:",
        options: ["$(-4/5, 8/5)$", "$[-4/5, 8/5]$", "$(-8/5, 4/5)$", "$(4/5, 8/5)$"],
        correctAnswer: 0,
        explanation: "$-6 < 5x - 2 < 6 \\implies -4 < 5x < 8 \\implies -4/5 < x < 8/5$."
      },
      // Nivel 3 (4)
      {
        id: "va-3-1", level: 3, type: "variation",
        question: "Simplifica para $x < 1$: $\\sqrt{(x - 1)^2} + x$",
        options: ["$1$", "$2x - 1$", "$-1$", "$1 - 2x$"],
        correctAnswer: 0,
        explanation: "Como $x < 1$, $x - 1 < 0$, luego $|x - 1| = 1 - x$. Sumando $x$ queda $(1 - x) + x = 1$."
      },
      {
        id: "va-3-2", level: 3, type: "variation",
        question: "Resuelve $|2x - 3| \\le 0.4$:",
        options: ["$[1.3, 1.7]$", "$(1.3, 1.7)$", "$[1.1, 1.9]$", "$[-1.7, -1.3]$"],
        correctAnswer: 0,
        explanation: "$-0.4 \\le 2x - 3 \\le 0.4 \\implies 2.6 \\le 2x \\le 3.4 \\implies 1.3 \\le x \\le 1.7$."
      },
      {
        id: "va-3-3", level: 3, type: "contrast", isContrast: true,
        question: "⚡ CONTRASTE: Compara $|x| < -2$ y $|x| > -2$ en $\\mathbb{R}$:",
        options: [
          "La primera tiene solución $\\emptyset$; la segunda tiene solución $\\mathbb{R}$",
          "Ambas tienen solución $\\emptyset$",
          "Ambas tienen solución $\\mathbb{R}$",
          "La primera da $(-2, 2)$"
        ],
        correctAnswer: 0,
        explanation: "Como $|x| \\ge 0$ siempre, nunca es $< -2$ ($\\emptyset$) y siempre es $> -2$ ($\\mathbb{R}$)."
      },
      {
        id: "va-3-4", level: 3, type: "trap", isTrap: true,
        question: "⚠️ TRAMPA: ¿Para qué $x \\in \\mathbb{R}$ es cierta $\\sqrt{x^2 + 4} = |x| + 2$?",
        options: ["Solo para $x = 0$", "Para todo $x \\in \\mathbb{R}$", "Para todo $x \\ge 0$", "Nunca"],
        correctAnswer: 0,
        explanation: "Elevando al cuadrado: $x^2+4 = x^2 + 4|x| + 4 \\implies 4|x| = 0 \\implies x = 0$."
      },
      // Nivel 4 (3)
      {
        id: "va-4-1", level: 4, type: "integration",
        question: "¿Cuántos enteros $x \\in \\mathbb{Z}$ cumplen $|2x - 3| \\le 3$?",
        options: ["$4$", "$3$", "$5$", "$2$"],
        correctAnswer: 0,
        explanation: "$-3 \\le 2x - 3 \\le 3 \\implies 0 \\le x \\le 3$. Enteros: $\\{0, 1, 2, 3\\}$ (4 elementos)."
      },
      {
        id: "va-4-2", level: 4, type: "integration",
        question: "Resuelve la inecuación con doble valor absoluto $3|x| - |x - 2| > 2$:",
        options: [
          "$(-\\infty, -2) \\cup (1, +\\infty)$",
          "$(-1, 1)$",
          "$(0, +\\infty)$",
          "$(-\\infty, 0) \\cup (2, +\\infty)$"
        ],
        correctAnswer: 0,
        explanation: "Por tramos: si $x<0$, $-2x-2>2 \\iff x<-2$; si $0\\le x<2$, $4x-2>2 \\iff x>1$; si $x\\ge 2$, $2x+2>2$ siempre se cumple. Unión: $(-\\infty, -2) \\cup (1, +\\infty)$."
      },
      {
        id: "va-4-3", level: 4, type: "integration",
        question: "Calcula la suma de los enteros en $A = \\{x \\in \\mathbb{Z} : |2x - 1| < 5\\}$:",
        options: ["$2$", "$0$", "$1$", "$3$"],
        correctAnswer: 0,
        explanation: "$-5 < 2x - 1 < 5 \\implies -2 < x < 3$. Enteros: $\\{-1, 0, 1, 2\\}$, suma $= 2$."
      },
      // Nivel 5 (2)
      {
        id: "va-5-1", level: 5, type: "transfer",
        question: "Calcula el límite lateral izquierdo: $\\lim_{x \\to 0^-} \\frac{|x|}{x}$",
        options: ["$-1$", "$1$", "$0$", "No existe"],
        correctAnswer: 0,
        explanation: "Para $x < 0$, $|x| = -x$, así que $\\frac{|x|}{x} = -1$."
      },
      {
        id: "va-5-2", level: 5, type: "transfer",
        question: "Determina si existe $\\lim_{x \\to 3} \\frac{|x - 3|}{x - 3}$:",
        options: [
          "No existe, porque el límite por derecha es $1$ y por izquierda es $-1$",
          "Existe y vale $1$",
          "Existe y vale $0$",
          "Existe y vale $-1$"
        ],
        correctAnswer: 0,
        explanation: "Los límites laterales son $1$ (derecha) y $-1$ (izquierda); al ser distintos, el límite no existe."
      },
      // Nivel 6 (2)
      {
        id: "va-6-1", level: 6, type: "fing",
        question: "⭐ ESTILO PI: Determina el conjunto solución de $|x - 1| + 2 < 0$ en $\\mathbb{R}$:",
        options: ["$\\emptyset$", "$\\mathbb{R}$", "$(-\\infty, -1)$", "$(-1, 3)$"],
        correctAnswer: 0,
        explanation: "Como $|x - 1| \\ge 0$, siempre $|x - 1| + 2 \\ge 2 > 0$. No tiene solución ($\\emptyset$)."
      },
      {
        id: "va-6-2", level: 6, type: "fing",
        question: "⭐ ESTILO PI: Resuelve en $\\mathbb{R}$ la desigualdad $|x - 2| \\ge |x|$:",
        options: ["$(-\\infty, 1]$", "$[1, +\\infty)$", "$[0, 2]$", "$\\mathbb{R}$"],
        correctAnswer: 0,
        explanation: "Elevando al cuadrado: $(x-2)^2 \\ge x^2 \\iff x^2 - 4x + 4 \\ge x^2 \\iff 4 \\ge 4x \\iff x \\le 1$."
      }
    ]
  },
  {
    id: "patron-ruffini-factorizacion",
    title: "Ruffini y Raíces de Polinomios",
    category: "Polinomios & Límites",
    description: "Teorema del Resto, Ruffini y cancelación de indeterminaciones $0/0$ en Cálculo.",
    targetBankSize: 20,
    bank: [
      // Nivel 0 (2)
      {
        id: "rf-0-1", level: 0, type: "diagnostic",
        question: "Si $P(2) = 0$ para un polinomio $P(x)$, ¿qué factor divide exactamente a $P(x)$?",
        options: ["$(x - 2)$", "$(x + 2)$", "$2x$", "$(x^2 - 2)$"],
        correctAnswer: 0,
        explanation: "Por el Teorema del Factor, $P(a) = 0 \\iff (x - a)$ divide a $P(x)$."
      },
      {
        id: "rf-0-2", level: 0, type: "diagnostic",
        question: "¿Cuál es el resto de dividir $P(x) = x^3 - 2x + 5$ entre $(x - 1)$?",
        options: ["$4$", "$0$", "$6$", "$2$"],
        correctAnswer: 0,
        explanation: "Por Teorema del Resto: $P(1) = 1^3 - 2(1) + 5 = 4$."
      },
      // Nivel 1 (3)
      {
        id: "rf-1-1", level: 1, type: "recognition",
        question: "En $P(x) = x^3 - 4x + 3$, ¿qué fila de coeficientes debes escribir para aplicar Ruffini?",
        options: ["$1,\\ 0,\\ -4,\\ 3$", "$1,\\ -4,\\ 3$", "$1,\\ 1,\\ -4,\\ 3$", "$3,\\ -4,\\ 0,\\ 1$"],
        correctAnswer: 0,
        explanation: "Falta el término $x^2$, por lo que es obligatorio colocar un $0$ en su lugar."
      },
      {
        id: "rf-1-2", level: 1, type: "recognition",
        question: "Según el Teorema de Raíces Racionales, ¿qué forma tienen las posibles raíces racionales de $P(x) = 3x^3 - 5x^2 + 2x - 4$?",
        options: [
          "Divisores de $-4$ sobre divisores de $3$",
          "Divisores de $3$ sobre divisores de $-4$",
          "Solo divisores de $-4$",
          "Solo divisores de $3$"
        ],
        correctAnswer: 0,
        explanation: "Las raíces racionales $p/q$ cumplen que $p$ divide al término independiente ($-4$) y $q$ al coeficiente principal ($3$)."
      },
      {
        id: "rf-1-3", level: 1, type: "recognition",
        question: "Si $P(x)$ es un polinomio de grado $3$ con raíz $r = 2$, ¿de qué grado es el cociente $Q(x)$ al dividir por $(x - 2)$?",
        options: ["Grado $2$", "Grado $3$", "Grado $1$", "Grado $4$"],
        correctAnswer: 0,
        explanation: "Dividir por un factor lineal $(x - r)$ reduce el grado del polinomio en $1$."
      },
      // Nivel 2 (4)
      {
        id: "rf-2-1", level: 2, type: "execution",
        question: "Divide $x^3 - 1$ entre $(x - 1)$ usando Ruffini. ¿Cuál es el cociente?",
        options: ["$x^2 + x + 1$", "$x^2 - x + 1$", "$x^2 + 1$", "$x^2 - 1$"],
        correctAnswer: 0,
        explanation: "Coeficientes $[1, 0, 0, -1]$ con raíz $1$ dan $[1, 1, 1]$ y resto $0$: $x^2 + x + 1$."
      },
      {
        id: "rf-2-2", level: 2, type: "execution",
        question: "Factoriza $P(x) = x^3 - x^2 - 4x + 4$ sabiendo que $x = 2$ es raíz:",
        options: ["$(x - 2)(x + 2)(x - 1)$", "$(x - 2)^2(x + 1)$", "$(x + 2)(x - 1)^2$", "$(x - 2)(x^2 + 2)$"],
        correctAnswer: 0,
        explanation: "Por Ruffini con $2$: cociente $x^2 + x - 2 = (x + 2)(x - 1)$."
      },
      {
        id: "rf-2-3", level: 2, type: "execution",
        question: "Calcula todas las raíces reales de $P(x) = x^3 + 2x$:",
        options: ["$\\{0\\}$", "$\\{0, -2\\}$", "$\\{0, \\sqrt{2}, -\\sqrt{2}\\}$", "$\\{-2\\}$"],
        correctAnswer: 0,
        explanation: "$x(x^2 + 2) = 0$. Como $x^2 + 2 > 0$ en $\\mathbb{R}$, la única raíz real es $x = 0$."
      },
      {
        id: "rf-2-4", level: 2, type: "execution",
        question: "Factoriza $x^3 + 3x^2 - x - 3$:",
        options: ["$(x - 1)(x + 1)(x + 3)$", "$(x + 1)^2(x - 3)$", "$(x - 1)(x - 3)(x + 1)$", "$(x + 3)(x^2 + 1)$"],
        correctAnswer: 0,
        explanation: "$x^2(x+3) - (x+3) = (x+3)(x^2-1) = (x-1)(x+1)(x+3)$."
      },
      // Nivel 3 (4)
      {
        id: "rf-3-1", level: 3, type: "variation",
        question: "Halla $k$ para que $P(x) = x^3 + kx^2 - x + 2$ sea divisible entre $(x + 1)$:",
        options: ["$k = -2$", "$k = 2$", "$k = 0$", "$k = 4$"],
        correctAnswer: 0,
        explanation: "$P(-1) = -1 + k + 1 + 2 = k + 2 = 0 \\implies k = -2$."
      },
      {
        id: "rf-3-2", level: 3, type: "variation",
        question: "Factoriza completamente $P(x) = 8x^3 + 14x^2 - 5x - 2$ sabiendo que $x = 1/2$ es raíz:",
        options: [
          "$(2x - 1)(4x + 1)(x + 2)$",
          "$(2x + 1)(4x - 1)(x - 2)$",
          "$(2x - 1)(4x - 1)(x + 2)$",
          "$(x - 2)(4x + 1)(2x + 1)$"
        ],
        correctAnswer: 0,
        explanation: "Con $x=1/2$ por Ruffini el cociente es $8x^2 + 18x + 4 = 2(4x+1)(x+2)$. Multiplicando por $(x - 1/2)$ se obtiene $(2x - 1)(4x + 1)(x + 2)$."
      },
      {
        id: "rf-3-3", level: 3, type: "contrast", isContrast: true,
        question: "⚡ CONTRASTE: ¿Cuál es la diferencia entre $x^3 - 27$ y $x^3 + 27$?",
        options: [
          "$x^3 - 27 = (x-3)(x^2+3x+9)$ y $x^3 + 27 = (x+3)(x^2-3x+9)$",
          "$x^3 + 27$ no se puede factorizar en $\\mathbb{R}$",
          "Ambos tienen a $(x - 3)$ como factor",
          "Ambos tienen tres raíces reales"
        ],
        correctAnswer: 0,
        explanation: "Tanto la diferencia como la suma de cubos se factorizan en $\\mathbb{R}$ (a diferencia de la suma de cuadrados)."
      },
      {
        id: "rf-3-4", level: 3, type: "trap", isTrap: true,
        question: "⚠️ TRAMPA: Si $x = 2$ es raíz de $P(x) = x^3 - 4x^2 + 5x - 2$, ¿cuántas veces es raíz (multiplicidad)?",
        options: ["$1$ (raíz simple)", "$2$ (raíz doble)", "$3$ (raíz triple)", "No es raíz"],
        correctAnswer: 0,
        explanation: "$P(x) = (x-2)(x^2-2x+1) = (x-2)(x-1)^2$. Aquí $2$ es raíz simple y $1$ es raíz doble."
      },
      // Nivel 4 (3)
      {
        id: "rf-4-1", level: 4, type: "integration",
        question: "Factoriza completamente $P(x) = 2x^3 - 3x^2 - 8x + 12$ sabiendo que $x = 2$ es raíz:",
        options: ["$(x - 2)(x + 2)(2x - 3)$", "$(x - 2)^2(2x + 3)$", "$(x + 2)(2x + 3)(x - 2)$", "$(x - 2)(2x^2 + x + 6)$"],
        correctAnswer: 0,
        explanation: "Cociente $2x^2 + x - 6 = (x + 2)(2x - 3)$."
      },
      {
        id: "rf-4-2", level: 4, type: "integration",
        question: "Halla las raíces reales de $x^3 - 2x + 1 = 0$:",
        options: [
          "$1,\\ \\frac{-1 + \\sqrt{5}}{2},\\ \\frac{-1 - \\sqrt{5}}{2}$",
          "$1,\\ -1,\\ 2$",
          "$1$ únicamente",
          "$1,\\ \\frac{1 \\pm \\sqrt{5}}{2}$"
        ],
        correctAnswer: 0,
        explanation: "$x=1$ es raíz. Por Ruffini: $(x - 1)(x^2 + x - 1) = 0 \\implies x = \\frac{-1 \\pm \\sqrt{5}}{2}$."
      },
      {
        id: "rf-4-3", level: 4, type: "integration",
        question: "Simplifica $\\frac{x^3 - 4x}{x^2 - x - 2}$ para $x \\neq -1, 2$:",
        options: ["$\\frac{x(x + 2)}{x + 1}$", "$\\frac{x(x - 2)}{x + 1}$", "$\\frac{x + 2}{x + 1}$", "$x$"],
        correctAnswer: 0,
        explanation: "$\\frac{x(x-2)(x+2)}{(x-2)(x+1)} = \\frac{x(x+2)}{x+1}$."
      },
      // Nivel 5 (2)
      {
        id: "rf-5-1", level: 5, type: "transfer",
        question: "Evalúa $\\lim_{x \\to 1} \\frac{x^3 - 1}{x - 1}$:",
        options: ["$3$", "$1$", "$0$", "$2$"],
        correctAnswer: 0,
        explanation: "$\\frac{(x-1)(x^2+x+1)}{x-1} = x^2+x+1 \\to 3$."
      },
      {
        id: "rf-5-2", level: 5, type: "transfer",
        question: "Evalúa $\\lim_{x \\to 1} \\frac{x^2 - 1}{x^2 - 3x + 2}$:",
        options: ["$-2$", "$2$", "$0$", "$-1$"],
        correctAnswer: 0,
        explanation: "$\\frac{(x-1)(x+1)}{(x-1)(x-2)} = \\frac{x+1}{x-2} \\to \\frac{2}{-1} = -2$."
      },
      // Nivel 6 (2)
      {
        id: "rf-6-1", level: 6, type: "fing",
        question: "⭐ ESTILO PI: Evalúa $\\lim_{x \\to 2} \\frac{x^3 - 3x^2 + 4}{x^2 - 4}$:",
        options: ["$0$", "$1$", "$\\frac{3}{4}$", "No existe"],
        correctAnswer: 0,
        explanation: "$x^3-3x^2+4 = (x-2)^2(x+1)$. Cancelando un $(x-2)$ con $(x-2)(x+2)$ queda $\\frac{(x-2)(x+1)}{x+2} \\to 0$."
      },
      {
        id: "rf-6-2", level: 6, type: "fing",
        question: "⭐ ESTILO PI: ¿Para qué valor de $a$ el polinomio $P(x) = x^3 - ax + 6$ es divisible entre $(x - 2)$?",
        options: ["$a = 7$", "$a = 3$", "$a = -7$", "$a = 5$"],
        correctAnswer: 0,
        explanation: "$P(2) = 8 - 2a + 6 = 0 \\implies 2a = 14 \\implies a = 7$."
      }
    ]
  },
  ...EXTRA_ADAPTIVE_PATTERNS
];

export const ADAPTIVE_PATTERNS = BASE_ADAPTIVE_PATTERNS.map(pat => ({
  ...pat,
  targetBankSize: 130,
  bank: build12LevelPatternBank(pat.id)
}));

export function getInitialUserState() {
  const emptyProg = () => ({
    currentLevel: 0,
    diagnosticPassed: false,
    levelScores: { 0: [], 1: [], 2: [], 3: [], 4: [], 5: [], 6: [], 7: [], 8: [], 9: [], 10: [], 11: [], 12: [] },
    unlockedLevel: 0,
    history: [],
    patternMastery: 0,       // 🟢 Dominio del Patrón (Niveles 1-5)
    transferMastery: 0,      // 🔵 Capacidad de Transferencia (Nivel 10)
    fingPreparedness: 0,     // ⭐ Preparación Examen FING (Nivel 11)
    certifiedMastery: false, // 🏆 Certificación de Maestría Demostrada
    totalCorrect: 0
  });
  const patternProgress = {};
  for (const p of ADAPTIVE_PATTERNS) {
    patternProgress[p.id] = emptyProg();
  }
  return {
    completedPatterns: {},
    patternProgress
  };
}

export function validateAdaptiveEngine() {
  return validateAllAdaptivePatterns(ADAPTIVE_PATTERNS, LEVEL_THRESHOLDS);
}

export function processAnswer(userState, patternId, questionObj, isCorrect) {
  const newState = JSON.parse(JSON.stringify(userState));
  if (!newState.patternProgress[patternId]) {
    newState.patternProgress[patternId] = {
      currentLevel: 0,
      diagnosticPassed: false,
      levelScores: { 0: [], 1: [], 2: [], 3: [], 4: [], 5: [], 6: [], 7: [], 8: [], 9: [], 10: [], 11: [], 12: [] },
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

  const getLevelUniqueOutcomes = (levelNum) => {
    const map = new Map();
    for (const h of prog.history) {
      if (h.level === levelNum && h.questionId) {
        map.set(h.questionId, Boolean(h.correct));
      }
    }
    const total = map.size;
    let correct = 0;
    for (const ok of map.values()) {
      if (ok) correct += 1;
    }
    return { total, correct };
  };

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
    // Check level progression for Levels 1 to 11 using latest outcome per unique questionId
    const { total: uniqueTotal, correct: uniqueCorrect } = getLevelUniqueOutcomes(lvl);
    const accuracy = uniqueTotal > 0 ? uniqueCorrect / uniqueTotal : 0;
    const thresh = LEVEL_THRESHOLDS[lvl];

    if (thresh && uniqueTotal >= thresh.requiredPass && accuracy >= thresh.targetAccuracy) {
      if (prog.unlockedLevel <= lvl && lvl < 12) {
        prog.unlockedLevel = lvl + 1;
        prog.currentLevel = lvl + 1;
      }
    }
  }

  // 1. PATTERN MASTERY (🟢 Dominio del Patrón - Niveles 1 a 5, preguntas únicas)
  const lvl1to5Correct = [1, 2, 3, 4, 5].reduce((acc, l) => acc + getLevelUniqueOutcomes(l).correct, 0);
  prog.patternMastery = Math.min(100, Math.round((lvl1to5Correct / 40) * 100));

  // 2. TRANSFER MASTERY (🔵 Capacidad de Transferencia - Nivel 10, preguntas únicas)
  const lvl10Unique = getLevelUniqueOutcomes(10);
  const lvl10Correct = lvl10Unique.correct;
  prog.transferMastery = lvl10Unique.total > 0 ? Math.round((lvl10Correct / lvl10Unique.total) * 100) : 0;

  // 3. FING PREPAREDNESS (⭐ Preparación FING - Niveles 11 y 12, preguntas únicas)
  const lvl11Unique = getLevelUniqueOutcomes(11);
  const lvl12Unique = getLevelUniqueOutcomes(12);
  const lvl11Correct = lvl11Unique.correct;
  const lvl12Correct = lvl12Unique.correct;
  const fingTotal = lvl11Unique.total + lvl12Unique.total;
  const fingCorrect = lvl11Correct + lvl12Correct;
  prog.fingPreparedness = fingTotal > 0 ? Math.round((fingCorrect / fingTotal) * 100) : 0;

  // 4. RIGOROUS CERTIFICATION OF DEMONSTRATED MASTERY (100% CERTIFIED)
  const distinctLevelsMastered = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter(l => {
    const u = getLevelUniqueOutcomes(l);
    return u.total > 0 && (u.correct / u.total) >= 0.75;
  }).length;

  const hasTransferOrFingSuccess = (lvl10Correct >= 1) || (lvl11Correct >= 1) || (lvl12Correct >= 1);

  if (prog.unlockedLevel >= 10 && prog.totalCorrect >= 20 && distinctLevelsMastered >= 5 && hasTransferOrFingSuccess) {
    prog.certifiedMastery = true;
  } else {
    prog.certifiedMastery = false;
  }

  return newState;
}
