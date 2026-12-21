import React, { useState, useEffect, useMemo } from 'react';
import {
  GraduationCap,
  Clock,
  CheckCircle2,
  XCircle,
  Flag,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Award,
  AlertTriangle,
  BookOpen,
  Shuffle,
  BarChart3
} from 'lucide-react';
import MathView from './MathView';
import FormattedText from './FormattedText';
import { CURRICULUM } from '../data/curriculum';
import { saveCloudProgress } from '../lib/cloudSync';
import { createAnalyticsCollector } from '../engines/evaluation/analytics/learningEventCollector';
import { ASSESSMENT_MODES } from '../engines/evaluation/analytics/learningEventRegistry';

const POST_STUDY_QUESTIONS = [
  // 1-3: CONJUNTOS
  {
    id: 'ps-1',
    area: 'Conjuntos',
    targetLevelId: 'etapa-1',
    question: 'Dados $B = \\{x \\in \\mathbb{N} : 2 \\text{ divide a } x \\text{ y } 3 < x < 9\\}$ y $C = \\{x \\in \\mathbb{N} : 3 < x < 9\\}$, ¿cuántos conjuntos $D$ cumplen simultáneamente $D \\subset C$, $\\{6, 7\\} \\subset D$ y $B \\cap D = \\{6, 8\\}$?',
    options: [
      '1 solo conjunto',
      '2 conjuntos',
      '4 conjuntos',
      'Ninguno'
    ],
    correctAnswer: 1,
    explanation: 'Tenemos $B = \\{4, 6, 8\\}$ y $C = \\{4, 5, 6, 7, 8\\}$. Como $B \\cap D = \\{6, 8\\}$, $D$ debe contener a $6$ y $8$ pero NO a $4$. Además $\\{6,7\\} \\subset D$, así que $\\{6, 7, 8\\} \\subset D \\subset \\{5, 6, 7, 8\\}$. El elemento $5$ puede estar o no estar, dando $2$ conjuntos posibles: $\\{6,7,8\\}$ y $\\{5,6,7,8\\}$.'
  },
  {
    id: 'ps-2',
    area: 'Conjuntos',
    targetLevelId: 'etapa-1',
    question: '¿Cuántos elementos distintos tiene el conjunto $A = \\left\\{\\cos\\left(\\frac{n\\pi}{3}\\right) : n \\in \\mathbb{N}\\right\\}$?',
    options: [
      '3 elementos',
      '4 elementos',
      '5 elementos',
      '6 elementos'
    ],
    correctAnswer: 1,
    explanation: 'Al evaluar $\\cos(n\\pi/3)$ para $n = 1, 2, 3, 4, 5, 6, \\dots$ se obtienen $\\frac{1}{2}, -\\frac{1}{2}, -1, -\\frac{1}{2}, \\frac{1}{2}, 1$ (y para $n=0$, también $1$). Como en un conjunto no se repiten elementos, hay exactamente $4$ valores distintos: $\\left\\{-1, -\\frac{1}{2}, \\frac{1}{2}, 1\\right\\}$.'
  },
  {
    id: 'ps-3',
    area: 'Conjuntos',
    targetLevelId: 'etapa-1',
    question: 'Sean $A = \\{1, 2, 3, 4, 6, 8\\}$ y $B = \\{2, 3, 4, 5, 7, 9\\}$. Determina el conjunto $(A \\cup B) \\setminus \\{2, 3, 4\\}$:',
    options: [
      '$\\{1, 5, 6, 7, 8, 9\\}$',
      '$\\{1, 6, 8\\}$',
      '$\\{5, 7, 9\\}$',
      '$\\{1, 2, 3, 4, 5, 6, 7, 8, 9\\}$'
    ],
    correctAnswer: 0,
    explanation: '$A \\cup B = \\{1, 2, 3, 4, 5, 6, 7, 8, 9\\}$. Al quitar $\\{2, 3, 4\\}$ queda $\\{1, 5, 6, 7, 8, 9\\}$.'
  },

  // 4-6: LÓGICA
  {
    id: 'ps-4',
    area: 'Lógica',
    targetLevelId: 'etapa-2',
    question: '¿Cuál es la negación lógica de la proposición: *"Todos los domingos cocino pasta"*?',
    options: [
      'Ningún domingo cocino pasta.',
      'Todos los domingos no cocino pasta.',
      'Algún domingo no cocino pasta.',
      'Algún domingo cocino pasta.'
    ],
    correctAnswer: 2,
    explanation: 'La negación de $\\forall d, P(d)$ es $\\exists d : \\neg P(d)$, es decir: "Existe al menos un domingo en el que no cocino pasta".'
  },
  {
    id: 'ps-5',
    area: 'Lógica',
    targetLevelId: 'etapa-2',
    question: '¿Cuál es el **contrarrecíproco** de la afirmación: *"Si un triángulo $ABC$ es rectángulo en $A$, entonces $BC^2 = AC^2 + AB^2$"*?',
    options: [
      'Si $BC^2 = AC^2 + AB^2$, entonces $ABC$ es rectángulo en $A$.',
      'Si $ABC$ no es rectángulo en $A$, entonces $BC^2 \\neq AC^2 + AB^2$.',
      'Si $BC^2 \\neq AC^2 + AB^2$, entonces el triángulo $ABC$ no es rectángulo en $A$.',
      'Si $ABC$ es rectángulo en $B$, entonces $BC^2 \\neq AC^2 + AB^2$.'
    ],
    correctAnswer: 2,
    explanation: 'El contrarrecíproco de "Si $P$ entonces $Q$" es "Si no $Q$ entonces no $P$": si $BC^2 \\neq AC^2 + AB^2$, entonces no es rectángulo en $A$.'
  },
  {
    id: 'ps-6',
    area: 'Lógica',
    targetLevelId: 'etapa-2',
    question: '¿Para cuál de las siguientes proposiciones en $\\mathbb{R}$ es verdadero el cuantificador universal $\\forall x \\in \\mathbb{R}$?',
    options: [
      '$(x + 1)^2 = x^2 + 1$',
      '$\\sqrt{x^2} = x$',
      '$\\frac{1}{x^{-1} + 1} = x + 1$',
      '$(x + 1)^2 = x^2 + 2x + 1$'
    ],
    correctAnswer: 3,
    explanation: '$(x+1)^2 = x^2 + 2x + 1$ es una identidad algebraica válida para todo $x \\in \\mathbb{R}$. Las otras fallan para valores particulares (por ejemplo $x = 1$ en la primera, $x = -2$ en la segunda).'
  },

  // 7-11: ÁLGEBRA Y OPERATORIA
  {
    id: 'ps-7',
    area: 'Álgebra',
    targetLevelId: 'etapa-0',
    question: 'Calcula el valor numérico exacto de $\\frac{5!}{2! + 3!} + \\left(\\frac{1/3}{2/5}\\right)^{-2}$:',
    options: [
      '$15 + \\frac{36}{25}$',
      '$15 + \\frac{25}{36}$',
      '$10 + \\frac{36}{25}$',
      '$15 + \\frac{6}{5}$'
    ],
    correctAnswer: 0,
    explanation: '$\\frac{5!}{2!+3!} = \\frac{120}{2+6} = \\frac{120}{8} = 15$. Por otro lado, $\\frac{1/3}{2/5} = \\frac{5}{6}$, y elevado a $-2$ se invierte y eleva al cuadrado: $\\left(\\frac{6}{5}\\right)^2 = \\frac{36}{25}$.'
  },
  {
    id: 'ps-8',
    area: 'Álgebra',
    targetLevelId: 'etapa-0',
    question: 'Simplifica al máximo la expresión con radicales (con $a > 0$): $$\\frac{\\sqrt[5]{96 a^6}}{\\sqrt[5]{3a}}$$',
    options: [
      '$2a$',
      '$2\\sqrt[5]{a}$',
      '$32a^5$',
      '$4a$'
    ],
    correctAnswer: 0,
    explanation: 'Agrupando bajo la misma raíz quinta: $\\sqrt[5]{\\frac{96a^6}{3a}} = \\sqrt[5]{32a^5} = \\sqrt[5]{2^5 a^5} = 2a$.'
  },
  {
    id: 'ps-9',
    area: 'Álgebra',
    targetLevelId: 'etapa-0',
    question: 'Factoriza completamente en $\\mathbb{R}$ el polinomio $P(x) = x^3 - 4x^2 + 5x - 2$:',
    options: [
      '$(x - 1)(x + 1)(x - 2)$',
      '$(x - 1)^2(x - 2)$',
      '$(x + 1)^2(x - 2)$',
      '$(x - 2)^2(x - 1)$'
    ],
    correctAnswer: 1,
    explanation: 'Evaluando en $x=1$: $1 - 4 + 5 - 2 = 0$, así que $1$ es raíz. Por Ruffini queda $x^2 - 3x + 2 = (x - 1)(x - 2)$. Por lo tanto $P(x) = (x - 1)^2(x - 2)$.'
  },
  {
    id: 'ps-10',
    area: 'Álgebra',
    targetLevelId: 'etapa-3',
    question: 'Determina el conjunto solución en $\\mathbb{R}$ de la inecuación con radical: $$\\sqrt{x + 4} < x$$',
    options: [
      '$x \\in \\left(\\frac{1 - \\sqrt{17}}{2},\\; \\frac{1 + \\sqrt{17}}{2}\\right)$',
      '$x \\in [-4, +\\infty)$',
      '$x \\in \\left(\\frac{1 + \\sqrt{17}}{2},\\; +\\infty\\right)$',
      '$x \\in (0, 4)$'
    ],
    correctAnswer: 2,
    explanation: 'Exigimos $x + 4 \\ge 0$ y además $x > \\sqrt{x+4} \\ge 0 \\implies x > 0$. Elevando al cuadrado: $x + 4 < x^2 \\iff x^2 - x - 4 > 0$, cuyas raíces son $\\frac{1 \\pm \\sqrt{17}}{2}$. Intersectando con $x > 0$ resulta $x \\in \\left(\\frac{1 + \\sqrt{17}}{2}, +\\infty\\right)$.'
  },
  {
    id: 'ps-11',
    area: 'Álgebra',
    targetLevelId: 'etapa-3',
    question: 'Resuelve la inecuación con valor absoluto: $$|2x - 3| \\le 0{,}4$$',
    options: [
      '$x \\in [1{,}3,\\; 1{,}7]$',
      '$x \\in (-\\infty, 1{,}3] \\cup [1{,}7, +\\infty)$',
      '$x \\in [1{,}1,\\; 1{,}9]$',
      '$x \\in [-0{,}4,\\; 0{,}4]$'
    ],
    correctAnswer: 0,
    explanation: '$-0{,}4 \\le 2x - 3 \\le 0{,}4 \\iff 2{,}6 \\le 2x \\le 3{,}4 \\iff 1{,}3 \\le x \\le 1{,}7$.'
  },

  // 12-14: COMBINATORIA
  {
    id: 'ps-12',
    area: 'Combinatoria',
    targetLevelId: 'etapa-1',
    question: 'Se quiere colorear una bandera de 3 franjas usando los colores amarillo, verde, rojo y azul. ¿De cuántas formas puede hacerse si **las franjas contiguas deben tener colores distintos**?',
    options: [
      '$64$',
      '$24$',
      '$36$',
      '$48$'
    ],
    correctAnswer: 2,
    explanation: 'La 1.ª franja tiene $4$ opciones. La 2.ª no puede repetir la 1.ª, así que tiene $3$ opciones. La 3.ª solo debe ser distinta de la 2.ª (puede coincidir con la 1.ª), así que tiene $3$ opciones. Total: $4 \\times 3 \\times 3 = 36$.'
  },
  {
    id: 'ps-13',
    area: 'Combinatoria',
    targetLevelId: 'etapa-1',
    question: '¿Cuántos números binarios de $6$ bits pueden formarse si el **primer bit es $1$** y los **últimos $2$ bits son ceros**?',
    options: [
      '$6$',
      '$8$',
      '$16$',
      '$32$'
    ],
    correctAnswer: 1,
    explanation: 'La forma es $1 \\, b_2 \\, b_3 \\, b_4 \\, 0 \\, 0$. Solo quedan $3$ posiciones libres ($b_2, b_3, b_4$), cada una con $2$ opciones ($0$ o $1$). Total: $2^3 = 8$.'
  },
  {
    id: 'ps-14',
    area: 'Combinatoria',
    targetLevelId: 'etapa-1',
    question: 'En una pastelería hay $6$ tipos de pasteles distintos. ¿De cuántas formas pueden elegirse $4$ pasteles **diferentes** (sin importar el orden)?',
    options: [
      '$15$',
      '$24$',
      '$360$',
      '$1296$'
    ],
    correctAnswer: 0,
    explanation: 'Como no importa el orden y son distintos, usamos combinaciones: $\\binom{6}{4} = \\frac{6!}{4!2!} = \\frac{6 \\times 5}{2} = 15$.'
  },

  // 15-17: FUNCIONES
  {
    id: 'ps-15',
    area: 'Funciones',
    targetLevelId: 'etapa-4',
    question: 'Considera $g: \\mathbb{R} \\to \\mathbb{R}^+ \\cup \\{0\\}$ definida por $g(x) = x^2$. ¿Cuál de las siguientes afirmaciones es correcta?',
    options: [
      'Es inyectiva y sobreyectiva.',
      'Es inyectiva, pero no sobreyectiva.',
      'No es inyectiva, pero sí es sobreyectiva.',
      'No es ni inyectiva ni sobreyectiva.'
    ],
    correctAnswer: 2,
    explanation: 'Como $g(-2) = g(2) = 4$, no es inyectiva. Pero como todo $y \\ge 0$ tiene al menos una preimagen $\\sqrt{y} \\in \\mathbb{R}$, sí es sobreyectiva sobre $\\mathbb{R}^+ \\cup \\{0\\}$.'
  },
  {
    id: 'ps-16',
    area: 'Funciones',
    targetLevelId: 'etapa-4',
    question: 'Sean $j: \\mathbb{R} \\setminus \\{-3\\} \\to \\mathbb{R}$ con $j(x) = \\frac{x^2+x}{x+3}$ y $k: \\mathbb{R} \\setminus \\{0\\} \\to \\mathbb{R}$ con $k(x) = \\frac{1}{x}$. ¿Cuál es el dominio más amplio para la composición $(j \\circ k)(x)$?',
    options: [
      '$\\mathbb{R} \\setminus \\{0\\}$',
      '$\\mathbb{R} \\setminus \\{-3, 0\\}$',
      '$\\mathbb{R} \\setminus \\{0, -\\frac{1}{3}\\}$',
      '$\\mathbb{R} \\setminus \\{-\\frac{1}{3}\\}$'
    ],
    correctAnswer: 2,
    explanation: 'Debe cumplirse $x \\in \\text{Dom}(k) \\implies x \\neq 0$, y además $k(x) \\in \\text{Dom}(j) \\implies \\frac{1}{x} \\neq -3 \\implies x \\neq -\\frac{1}{3}$.'
  },
  {
    id: 'ps-17',
    area: 'Funciones',
    targetLevelId: 'etapa-4',
    question: 'El gráfico de $f: \\mathbb{R} \\to \\mathbb{R}$ tiene un máximo en $(3, 10)$. ¿Dónde tendrá su máximo la función $p(x) = 2f(x + 1)$?',
    options: [
      '$(4, 20)$',
      '$(2, 20)$',
      '$(2, 10)$',
      '$(4, 5)$'
    ],
    correctAnswer: 1,
    explanation: 'El argumento $x + 1$ traslada el gráfico $1$ unidad a la izquierda ($x + 1 = 3 \\implies x = 2$), y el factor $2$ multiplica las alturas por $2$ ($2 \\cdot 10 = 20$).'
  },

  // 18-22: LÍMITES, CONTINUIDAD Y DERIVADAS
  {
    id: 'ps-18',
    area: 'Cálculo',
    targetLevelId: 'etapa-6',
    question: 'Calcula el límite: $$\\lim_{x \\to 0} x \\sin\\left(\\frac{1}{x}\\right)$$',
    options: [
      '$1$',
      '$0$',
      '$+\\infty$',
      'No existe'
    ],
    correctAnswer: 1,
    explanation: 'Como $|\\sin(1/x)| \\le 1$ para todo $x \\neq 0$, se cumple $-|x| \\le x\\sin(1/x) \\le |x|$. Por el Teorema del Emparedado, cuando $x \\to 0$ el límite es $0$.'
  },
  {
    id: 'ps-19',
    area: 'Cálculo',
    targetLevelId: 'etapa-7',
    question: 'Halla $a, b \\in \\mathbb{R}$ para que sea continua en todo $\\mathbb{R}$ la función: $$f(x) = \\begin{cases} \\sin(\\pi x) & x < 1 \\\\ ax + b & 1 \\le x \\le 2 \\\\ x^2 & x > 2 \\end{cases}$$',
    options: [
      '$a = 4,\\; b = -4$',
      '$a = 2,\\; b = -2$',
      '$a = 4,\\; b = 0$',
      '$a = -4,\\; b = 4$'
    ],
    correctAnswer: 0,
    explanation: 'En $x=1$: $\\sin(\\pi) = 0 = a + b$. En $x=2$: $2a + b = 2^2 = 4$. Restando ambas ecuaciones: $a = 4$, y por lo tanto $b = -4$.'
  },
  {
    id: 'ps-20',
    area: 'Cálculo',
    targetLevelId: 'etapa-8',
    question: 'Si $f(x) = g(x + g(x))$, ¿cuál es la expresión de $f\'(x)$ en función de $g$ y $g\'$?',
    options: [
      '$g\'(x + g(x))$',
      '$g\'(1 + g\'(x))$',
      '$g\'(x + g(x)) \\cdot (1 + g\'(x))$',
      '$g\'(x) + g\'(g(x))$'
    ],
    correctAnswer: 2,
    explanation: 'Aplicando la regla de la cadena, derivamos la función exterior $g\'$ evaluada en $(x+g(x))$ y multiplicamos por la derivada del interior: $\\frac{d}{dx}(x + g(x)) = 1 + g\'(x)$.'
  },
  {
    id: 'ps-21',
    area: 'Cálculo',
    targetLevelId: 'etapa-8',
    question: 'Calcula el máximo absoluto y el mínimo absoluto de $f(x) = x^3 - x^2 - 8x + 1$ en el intervalo cerrado $[-2, 2]$:',
    options: [
      'Máximo $\\frac{203}{27}$ y mínimo $-11$',
      'Máximo $5$ y mínimo $-11$',
      'Máximo $\\frac{203}{27}$ y mínimo $5$',
      'Máximo $1$ y mínimo $-7$'
    ],
    correctAnswer: 0,
    explanation: '$f\'(x) = 3x^2 - 2x - 8 = 0 \\implies x = 2$ o $x = -4/3$. Evaluamos en puntos críticos y bordes: $f(-2) = 5$, $f(-4/3) = \\frac{203}{27} \\approx 7{,}52$, y $f(2) = -11$. Por lo tanto el máximo es $\\frac{203}{27}$ y el mínimo es $-11$.'
  },
  {
    id: 'ps-22',
    area: 'Cálculo',
    targetLevelId: 'etapa-8',
    question: 'Sea $g: \\mathbb{R} \\setminus \\{-4\\} \\to \\mathbb{R}$ tal que $g(x) = (a - x)\\ln|x + 4|$. Si la recta $8x + y = -24$ es tangente al gráfico de $g$ en $x = -3$, ¿cuánto vale $a$?',
    options: [
      '$a = 5$',
      '$a = -11$',
      '$a = 8$',
      '$a = 3$'
    ],
    correctAnswer: 1,
    explanation: 'La recta es $y = -8x - 24$, cuya pendiente es $m = -8$. Calculamos $g\'(x) = -\\ln|x+4| + \\frac{a-x}{x+4}$. En $x = -3$: $\\ln|1| = 0$, luego $g\'(-3) = \\frac{a - (-3)}{-3 + 4} = a + 3$. Igualando a la pendiente: $a + 3 = -8 \\implies a = -11$.'
  },

  // 23-24: TRIGONOMETRÍA Y GEOMETRÍA ANALÍTICA
  {
    id: 'ps-23',
    area: 'Trigonometría y Geometría',
    targetLevelId: 'etapa-5',
    question: '¿Cuál es el período de la función $y = 2\\cos\\left(\\frac{\\pi x}{2}\\right)$?',
    options: [
      '$2$',
      '$4$',
      '$2\\pi$',
      '$\\pi$'
    ],
    correctAnswer: 1,
    explanation: 'Para $y = a\\cos(kx)$, el período es $T = \\frac{2\\pi}{|k|} = \\frac{2\\pi}{\\pi/2} = 4$.'
  },
  {
    id: 'ps-24',
    area: 'Trigonometría y Geometría',
    targetLevelId: 'etapa-3',
    question: '¿Cuál es la ecuación de la circunferencia con centro en $(2, -3)$ que es **tangente al eje de abscisas** (eje $X$)?',
    options: [
      '$(x - 2)^2 + (y + 3)^2 = 4$',
      '$(x - 2)^2 + (y + 3)^2 = 9$',
      '$(x + 2)^2 + (y - 3)^2 = 9$',
      '$(x - 2)^2 + (y + 3)^2 = 3$'
    ],
    correctAnswer: 1,
    explanation: 'La distancia del centro $(2, -3)$ al eje $X$ ($y = 0$) es $|-3| = 3$, por lo que el radio es $r = 3$ y $r^2 = 9$. La ecuación es $(x - 2)^2 + (y + 3)^2 = 9$.'
  },

  // 25: APLICACIONES
  {
    id: 'ps-25',
    area: 'Aplicaciones',
    targetLevelId: 'etapa-9',
    question: 'Se tienen dos soluciones de salmuera: $A$ al $5\\%$ de sal y $B$ al $20\\%$. ¿Cuántos mililitros de $A$ y de $B$ deben mezclarse para obtener $1\\text{ litro}$ ($1000\\text{ mL}$) al $16\\%$ de sal?',
    options: [
      '$267\\text{ mL}$ de $A$ y $733\\text{ mL}$ de $B$ (aprox.)',
      '$200\\text{ mL}$ de $A$ y $800\\text{ mL}$ de $B$',
      '$300\\text{ mL}$ de $A$ y $700\\text{ mL}$ de $B$',
      '$400\\text{ mL}$ de $A$ y $600\\text{ mL}$ de $B$'
    ],
    correctAnswer: 0,
    explanation: 'Planteamos $x + y = 1000$ y $0{,}05x + 0{,}20y = 0{,}16(1000) = 160$. Sustituyendo $y = 1000 - x$: $0{,}05x + 200 - 0{,}20x = 160 \\implies 0{,}15x = 40 \\implies x = \\frac{800}{3} \\approx 266{,}7\\text{ mL}$ de $A$ y $y = \\frac{2200}{3} \\approx 733{,}3\\text{ mL}$ de $B$.'
  }
];

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const TOPIC_TO_AREA = {
  'aritmetica-operatoria': 'Álgebra',
  'factorizacion-ruffini': 'Álgebra',
  'inecuaciones-valor-absoluto': 'Álgebra',
  'sistemas-circunferencia': 'Trigonometría y Geometría',
  'conjuntos-producto-cartesiano': 'Conjuntos',
  'combinatoria-conteo': 'Combinatoria',
  'logica-demostraciones': 'Lógica',
  'funciones-composicion-inversa': 'Funciones',
  'trigonometria-fundamentos': 'Trigonometría y Geometría',
  'limites-indeterminaciones': 'Cálculo',
  'continuidad-empalmes': 'Cálculo',
  'derivadas-tangente-monotonia': 'Cálculo',
  'modelizacion-optimizacion': 'Aplicaciones',
  'entrenamiento-pi': 'Cálculo'
};

const AREA_QUOTAS = {
  'Conjuntos': 3,
  'Lógica': 3,
  'Álgebra': 5,
  'Combinatoria': 3,
  'Funciones': 3,
  'Cálculo': 5,
  'Trigonometría y Geometría': 2,
  'Aplicaciones': 1
};

function buildRenewablePool() {
  const curriculumPool = [];
  for (const level of CURRICULUM) {
    for (const topic of level.topics) {
      const area = TOPIC_TO_AREA[topic.id] || 'Álgebra';
      for (const ex of topic.exercises) {
        if ((ex.tier || 2) >= 2 && Array.isArray(ex.options) && ex.options.length === 4) {
          curriculumPool.push({
            id: `curr-${ex.id}`,
            area,
            targetLevelId: level.id,
            question: ex.question.replace(/^\*\*\[Nivel Universitario\]\*\*\s*/, ''),
            options: ex.options,
            correctAnswer: ex.correctAnswer,
            explanation: ex.explanation
          });
        }
      }
    }
  }
  return [...POST_STUDY_QUESTIONS, ...curriculumPool];
}

const RENEWABLE_POOL = buildRenewablePool();

function shuffleQuestionOptions(q) {
  const indexed = q.options.map((text, idx) => ({ text, isCorrect: idx === q.correctAnswer }));
  const shuffled = shuffleArray(indexed);
  return {
    ...q,
    options: shuffled.map((o) => o.text),
    correctAnswer: shuffled.findIndex((o) => o.isCorrect)
  };
}

function generateRenewableExam(previousIds = []) {
  const prevSet = new Set(previousIds);
  const freshPool = shuffleArray(RENEWABLE_POOL.filter((q) => !prevSet.has(q.id)));
  const fallbackPool = shuffleArray(RENEWABLE_POOL.filter((q) => prevSet.has(q.id)));

  const selected = [];
  const usedIds = new Set();

  // 1. Pick proportional quotas per area prioritizing questions not in previous attempt
  for (const [area, quota] of Object.entries(AREA_QUOTAS)) {
    const freshInArea = freshPool.filter((q) => q.area === area && !usedIds.has(q.id));
    let count = 0;
    for (const q of freshInArea) {
      if (count >= quota) break;
      selected.push(q);
      usedIds.add(q.id);
      count++;
    }
    if (count < quota) {
      const fallbackInArea = fallbackPool.filter((q) => q.area === area && !usedIds.has(q.id));
      for (const q of fallbackInArea) {
        if (count >= quota) break;
        selected.push(q);
        usedIds.add(q.id);
        count++;
      }
    }
  }

  // 2. Top up to 25 if needed from freshPool first
  for (const q of [...freshPool, ...fallbackPool]) {
    if (selected.length >= 25) break;
    if (!usedIds.has(q.id)) {
      selected.push(q);
      usedIds.add(q.id);
    }
  }

  // 3. Shuffle question order and shuffle the 4 options of every question
  return shuffleArray(selected).slice(0, 25).map(shuffleQuestionOptions);
}

const LAST_IDS_KEY = 'fing_last_post_study_ids';
const ATTEMPT_COUNT_KEY = 'fing_post_study_attempt';

export default function PostStudyTest({ completedTopicsCount = 0, totalTopicsCount = 14, onGoToLevel }) {
  const [phase, setPhase] = useState('intro'); // 'intro' | 'active' | 'results'
  const [attemptNumber, setAttemptNumber] = useState(() => {
    try {
      return Number(localStorage.getItem(ATTEMPT_COUNT_KEY) || '0');
    } catch {
      return 0;
    }
  });
  const [questions, setQuestions] = useState(() => POST_STUDY_QUESTIONS);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({}); // { [questionId]: optionIndex }
  const [flagged, setFlagged] = useState({}); // { [questionId]: boolean }
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    if (phase !== 'active') return;
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [phase]);

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const startTest = () => {
    let prevIds = [];
    try {
      prevIds = JSON.parse(localStorage.getItem(LAST_IDS_KEY) || '[]');
    } catch {
      prevIds = [];
    }

    const nextExam = generateRenewableExam(prevIds);
    const nextAttempt = attemptNumber + 1;

    try {
      localStorage.setItem(LAST_IDS_KEY, JSON.stringify(nextExam.map((q) => q.id)));
      localStorage.setItem(ATTEMPT_COUNT_KEY, String(nextAttempt));
    } catch {}

    setAttemptNumber(nextAttempt);
    setQuestions(nextExam);
    setAnswers({});
    setFlagged({});
    setCurrentIdx(0);
    setElapsedSeconds(0);
    setPhase('active');
  };

  const finishTest = () => {
    setPhase('results');
    try {
      const prevHist = JSON.parse(localStorage.getItem('fing_post_study_history') || '[]');
      const correctCount = questions.reduce((acc, q) => acc + (answers[q.id] === q.correctAnswer ? 1 : 0), 0);
      const nextHist = [
        ...prevHist.slice(-19),
        { date: new Date().toISOString(), score: correctCount, total: questions.length, seconds: elapsedSeconds }
      ];
      localStorage.setItem('fing_post_study_history', JSON.stringify(nextHist));
      saveCloudProgress({
        postStudyHistory: nextHist,
        lastPostStudyIds: questions.map((q) => q.id)
      });
      createAnalyticsCollector().recordAssessment({
        mode: ASSESSMENT_MODES.POSTTEST,
        instrumentVersion: 'post-study-25-v1',
        competenciesEvaluated: Array.from(new Set(questions.map((q) => q.area))),
        score: correctCount,
        maxScore: questions.length
      });
    } catch {}
  };

  const answeredCount = Object.keys(answers).length;

  const results = useMemo(() => {
    let correct = 0;
    const byArea = {};

    questions.forEach((q) => {
      if (!byArea[q.area]) {
        byArea[q.area] = { total: 0, correct: 0, targetLevelId: q.targetLevelId };
      }
      byArea[q.area].total += 1;
      if (answers[q.id] === q.correctAnswer) {
        correct += 1;
        byArea[q.area].correct += 1;
      }
    });

    const pct = Math.round((correct / questions.length) * 100);
    return { correct, total: questions.length, pct, byArea };
  }, [questions, answers]);

  // 1. INTRO SCREEN
  if (phase === 'intro') {
    return (
      <div className="animate-fade-in" style={{ maxWidth: '880px', margin: '0 auto', padding: '40px 24px 64px' }}>
        <div className="glass-panel" style={{ padding: '40px', borderRadius: '20px', borderTop: '4px solid #10B981' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
            <div style={{
              width: '56px',
              height: '56px',
              borderRadius: '14px',
              background: 'rgba(16, 185, 129, 0.15)',
              border: '1px solid rgba(16, 185, 129, 0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <GraduationCap size={30} color="#34D399" />
            </div>
            <div>
              <span className="badge" style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#34D399', border: '1px solid rgba(16, 185, 129, 0.3)', marginBottom: '6px' }}>
                EVALUACIÓN POST-ESTUDIO • FORMATO OFICIAL FING
              </span>
              <h1 style={{ fontSize: '1.9rem', fontWeight: 800, color: '#F9FAFB', margin: 0 }}>
                Prueba Final de Preparación (25 Preguntas)
              </h1>
            </div>
          </div>

          <p style={{ color: '#D1D5DB', fontSize: '1rem', lineHeight: 1.65, marginBottom: '24px' }}>
            Esta prueba simula la <strong>Prueba Inicial de la FING (Udelar)</strong> después de haber estudiado los temas.
            A diferencia de las prácticas guiadas, <strong>no te mostrará si acertaste hasta que entregues las 25 preguntas</strong>.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '14px', marginBottom: '28px' }}>
            <div style={{ padding: '16px', borderRadius: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ fontSize: '0.8rem', color: '#9CA3AF', marginBottom: '4px' }}>Estructura Oficial</div>
              <div style={{ fontSize: '1.15rem', fontWeight: 700, color: '#F9FAFB' }}>25 Preguntas • 4 Opciones</div>
            </div>
            <div style={{ padding: '16px', borderRadius: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ fontSize: '0.8rem', color: '#9CA3AF', marginBottom: '4px' }}>Cobertura IMERL</div>
              <div style={{ fontSize: '1.15rem', fontWeight: 700, color: '#F9FAFB' }}>8 Bloques Temáticos</div>
            </div>
            <div style={{ padding: '16px', borderRadius: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ fontSize: '0.8rem', color: '#9CA3AF', marginBottom: '4px' }}>Tu Avance de Estudio</div>
              <div style={{ fontSize: '1.15rem', fontWeight: 700, color: '#34D399' }}>
                {completedTopicsCount} / {totalTopicsCount} temas completados
              </div>
            </div>
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            color: '#A5B4FC',
            fontSize: '0.92rem',
            marginBottom: '28px',
            padding: '12px 16px',
            borderRadius: '10px',
            background: 'rgba(99, 102, 241, 0.1)',
            border: '1px solid rgba(99, 102, 241, 0.25)'
          }}>
            <Shuffle size={16} color="#818CF8" />
            <span>
              <strong>Prueba renovable:</strong> se seleccionan 25 preguntas distintas de un banco de <strong>{RENEWABLE_POOL.length} ejercicios</strong> (y se mezclan sus 4 opciones) para que nunca repitas el mismo examen.
              {attemptNumber > 0 ? ` Próximo intento: #${attemptNumber + 1}.` : ''}
            </span>
          </div>

          <button
            onClick={startTest}
            className="btn-primary"
            style={{
              padding: '14px 28px',
              fontSize: '1rem',
              background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
              boxShadow: '0 6px 20px rgba(16, 185, 129, 0.35)'
            }}
          >
            <GraduationCap size={20} /> Comenzar Prueba Final (25 preguntas)
          </button>
        </div>
      </div>
    );
  }

  // 2. ACTIVE EXAM SCREEN
  if (phase === 'active') {
    const q = questions[currentIdx];
    const selected = answers[q.id];
    const isFlagged = !!flagged[q.id];

    return (
      <div className="animate-fade-in" style={{ maxWidth: '980px', margin: '0 auto', padding: '28px 24px 64px' }}>
        {/* Header Bar */}
        <div className="glass-panel" style={{
          padding: '14px 20px',
          borderRadius: '14px',
          marginBottom: '20px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <span style={{ fontWeight: 700, color: '#34D399', fontSize: '0.95rem' }}>
              Pregunta {currentIdx + 1} / {questions.length}
            </span>
            <span style={{ fontSize: '0.85rem', color: '#9CA3AF' }}>
              Respondidas: <strong style={{ color: '#F9FAFB' }}>{answeredCount}/{questions.length}</strong>
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 12px',
              borderRadius: '8px',
              background: 'rgba(255,255,255,0.05)',
              color: '#FBBF24',
              fontWeight: 600,
              fontSize: '0.9rem'
            }}>
              <Clock size={16} /> {formatTime(elapsedSeconds)}
            </div>

            <button
              onClick={finishTest}
              className="btn-primary"
              style={{
                padding: '8px 16px',
                fontSize: '0.88rem',
                background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)'
              }}
            >
              <CheckCircle2 size={16} /> Finalizar y Corregir
            </button>
          </div>
        </div>

        {/* Question Number Grid */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '20px' }}>
          {questions.map((item, idx) => {
            const isCurrent = idx === currentIdx;
            const isAnswered = answers[item.id] !== undefined;
            const itemFlagged = !!flagged[item.id];
            return (
              <button
                key={item.id}
                onClick={() => setCurrentIdx(idx)}
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '8px',
                  border: isCurrent
                    ? '2px solid #34D399'
                    : itemFlagged
                      ? '1px solid #F59E0B'
                      : '1px solid rgba(255,255,255,0.1)',
                  background: isCurrent
                    ? 'rgba(16, 185, 129, 0.25)'
                    : isAnswered
                      ? 'rgba(99, 102, 241, 0.25)'
                      : 'rgba(255,255,255,0.04)',
                  color: '#F9FAFB',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  position: 'relative'
                }}
              >
                {idx + 1}
                {itemFlagged && (
                  <span style={{
                    position: 'absolute',
                    top: '-3px',
                    right: '-3px',
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: '#F59E0B'
                  }} />
                )}
              </button>
            );
          })}
        </div>

        {/* Question Card */}
        <div className="glass-panel" style={{ padding: '32px', borderRadius: '18px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <span className="badge" style={{ background: 'rgba(99, 102, 241, 0.15)', color: '#A5B4FC', border: '1px solid rgba(99, 102, 241, 0.3)' }}>
              {q.area}
            </span>

            <button
              onClick={() => setFlagged((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
              className="btn-secondary"
              style={{
                padding: '6px 12px',
                fontSize: '0.82rem',
                borderColor: isFlagged ? '#F59E0B' : 'rgba(255,255,255,0.12)',
                color: isFlagged ? '#FBBF24' : '#9CA3AF'
              }}
            >
              <Flag size={14} /> {isFlagged ? 'Marcada para revisar' : 'Marcar para revisar'}
            </button>
          </div>

          <div style={{ fontSize: '1.08rem', color: '#F9FAFB', lineHeight: 1.7, marginBottom: '24px' }}>
            <FormattedText text={q.question} />
          </div>

          {/* 4 Multiple Choice Options */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '28px' }}>
            {q.options.map((opt, idx) => {
              const isSelected = selected === idx;
              const letter = ['A', 'B', 'C', 'D'][idx];
              return (
                <button
                  key={idx}
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    padding: '15px 18px',
                    borderRadius: '12px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    background: isSelected ? 'rgba(16, 185, 129, 0.16)' : 'rgba(255,255,255,0.03)',
                    border: isSelected ? '2px solid #10B981' : '1px solid rgba(255,255,255,0.1)',
                    color: '#F9FAFB',
                    fontSize: '0.98rem',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <span style={{
                    minWidth: '28px',
                    height: '28px',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                    fontSize: '0.85rem',
                    background: isSelected ? '#10B981' : 'rgba(255,255,255,0.08)',
                    color: isSelected ? '#0B0F19' : '#D1D5DB'
                  }}>
                    {letter}
                  </span>
                  <div style={{ flex: 1 }}>
                    <FormattedText text={opt} />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Navigation Footer */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '16px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
            <button
              onClick={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
              disabled={currentIdx === 0}
              className="btn-secondary"
              style={{ opacity: currentIdx === 0 ? 0.45 : 1 }}
            >
              <ArrowLeft size={16} /> Anterior
            </button>

            {currentIdx < questions.length - 1 ? (
              <button
                onClick={() => setCurrentIdx((prev) => Math.min(questions.length - 1, prev + 1))}
                className="btn-primary"
              >
                Siguiente <ArrowRight size={16} />
              </button>
            ) : (
              <button
                onClick={finishTest}
                className="btn-primary"
                style={{ background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)' }}
              >
                <CheckCircle2 size={16} /> Entregar Prueba Final
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 3. RESULTS SCREEN
  const passed = results.pct >= 60;

  return (
    <div className="animate-fade-in" style={{ maxWidth: '960px', margin: '0 auto', padding: '32px 24px 64px' }}>
      {/* Score Summary */}
      <div className="glass-panel" style={{
        padding: '32px',
        borderRadius: '20px',
        marginBottom: '24px',
        borderTop: `4px solid ${passed ? '#10B981' : '#F59E0B'}`
      }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '20px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
              {passed ? <Award size={26} color="#34D399" /> : <AlertTriangle size={26} color="#FBBF24" />}
              <h1 style={{ margin: 0, fontSize: '1.75rem', fontWeight: 800, color: '#F9FAFB' }}>
                {passed ? '¡Buena base! Prueba Aprobada' : 'Sigue reforzando tu base'}
              </h1>
            </div>
            <p style={{ margin: 0, color: '#9CA3AF', fontSize: '0.95rem' }}>
              Tiempo total: <strong style={{ color: '#F9FAFB' }}>{formatTime(elapsedSeconds)}</strong> • Respondidas: <strong style={{ color: '#F9FAFB' }}>{answeredCount}/{results.total}</strong>
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '2.4rem', fontWeight: 800, color: passed ? '#34D399' : '#FBBF24', lineHeight: 1 }}>
                {results.correct} / {results.total}
              </div>
              <div style={{ fontSize: '0.9rem', color: '#9CA3AF', marginTop: '4px' }}>
                {results.pct}% de aciertos
              </div>
            </div>

            <button onClick={startTest} className="btn-secondary">
              <RotateCcw size={16} /> Nueva Prueba (25 distintas)
            </button>
          </div>
        </div>
      </div>

      {/* Breakdown by Area */}
      <div className="glass-panel" style={{ padding: '24px', borderRadius: '16px', marginBottom: '28px' }}>
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.15rem', color: '#F9FAFB', marginTop: 0, marginBottom: '16px' }}>
          <BarChart3 size={20} color="#818CF8" /> Rendimiento por Área Temática
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
          {Object.entries(results.byArea).map(([area, info]) => {
            const areaPct = Math.round((info.correct / info.total) * 100);
            const ok = areaPct >= 60;
            return (
              <div key={area} style={{
                padding: '14px',
                borderRadius: '12px',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.9rem', fontWeight: 600 }}>
                  <span style={{ color: '#F9FAFB' }}>{area}</span>
                  <span style={{ color: ok ? '#34D399' : '#FBBF24' }}>{info.correct}/{info.total} ({areaPct}%)</span>
                </div>
                <div style={{ height: '6px', borderRadius: '999px', background: 'rgba(255,255,255,0.08)', overflow: 'hidden', marginBottom: !ok && onGoToLevel ? '10px' : '0' }}>
                  <div style={{ width: `${areaPct}%`, height: '100%', background: ok ? '#10B981' : '#F59E0B' }} />
                </div>
                {!ok && onGoToLevel && (
                  <button
                    onClick={() => onGoToLevel(info.targetLevelId, 'practice')}
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      color: '#34D399',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}
                  >
                    <BookOpen size={13} /> Practicar este tema →
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Detailed Review of all 25 Questions */}
      <h2 style={{ fontSize: '1.2rem', color: '#F9FAFB', marginBottom: '16px' }}>
        Revisión Detallada (25 Preguntas)
      </h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {questions.map((q, idx) => {
          const userAns = answers[q.id];
          const isCorrect = userAns === q.correctAnswer;
          const letters = ['A', 'B', 'C', 'D'];
          return (
            <div key={q.id} className="glass-panel" style={{
              padding: '22px',
              borderRadius: '14px',
              borderLeft: `4px solid ${isCorrect ? '#10B981' : '#EF4444'}`
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <span style={{ fontWeight: 700, color: '#D1D5DB', fontSize: '0.9rem' }}>
                  Pregunta {idx + 1} • {q.area}
                </span>
                <span style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  color: isCorrect ? '#34D399' : '#F87171'
                }}>
                  {isCorrect ? <><CheckCircle2 size={16} /> Correcta</> : <><XCircle size={16} /> Incorrecta</>}
                </span>
              </div>

              <div style={{ color: '#F9FAFB', marginBottom: '14px', lineHeight: 1.6 }}>
                <FormattedText text={q.question} />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.9rem', marginBottom: '12px' }}>
                {userAns !== undefined ? (
                  <div style={{ color: isCorrect ? '#34D399' : '#F87171' }}>
                    <strong>Tu respuesta ({letters[userAns]}):</strong> <FormattedText text={q.options[userAns]} />
                  </div>
                ) : (
                  <div style={{ color: '#FBBF24' }}>
                    <strong>Sin responder</strong>
                  </div>
                )}
                {!isCorrect && (
                  <div style={{ color: '#34D399' }}>
                    <strong>Respuesta correcta ({letters[q.correctAnswer]}):</strong> <FormattedText text={q.options[q.correctAnswer]} />
                  </div>
                )}
              </div>

              <div style={{
                padding: '12px 14px',
                borderRadius: '10px',
                background: 'rgba(255,255,255,0.03)',
                color: '#D1D5DB',
                fontSize: '0.88rem',
                lineHeight: 1.6
              }}>
                <strong style={{ color: '#A5B4FC' }}>Explicación: </strong>
                <FormattedText text={q.explanation} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
