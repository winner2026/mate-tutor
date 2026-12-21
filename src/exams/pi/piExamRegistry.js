// Registro de Simulacros Calibrados para la Prueba Inicial (PI)
// Alineado con Prueba Inicial Fing/ejercicios_preparacion_prueba (2).pdf (8 capítulos)

export const PI_EXAMS = [
  {
    id: "pi-sim-25",
    title: "Simulacro Integral Prueba Inicial (25 Ejercicios)",
    category: "PI",
    sourceFile: "ejercicios_preparacion_prueba (2).pdf",
    questions: [
      {
        id: "fing-ex-1",
        category: "PI",
        sourceLabel: "PI • Cap. 3 Álgebra",
        sourceFile: "ejercicios_preparacion_prueba (2).pdf",
        difficulty: "🔥 SIMULACRO PI",
        topic: "Radicales y Operatoria Algebraica",
        question: "Simplifica al máximo la expresión racionalizada: $$\\frac{2}{\\sqrt{5} - 1} - \\frac{\\sqrt{5} + 1}{2}$$",
        options: ["$0$", "$\\sqrt{5}$", "$1$", "$\\frac{\\sqrt{5}}{2}$"],
        correctAnswer: 0,
        solution: "1) Racionalizamos $\\frac{2}{\\sqrt{5}-1}$ multiplicando numerador y denominador por el conjugado $(\\sqrt{5}+1)$:\n$$\\frac{2(\\sqrt{5}+1)}{(\\sqrt{5})^2 - 1^2} = \\frac{2(\\sqrt{5}+1)}{4} = \\frac{\\sqrt{5}+1}{2}$$\n2) Restamos las dos expresiones idénticas:\n$$\\frac{\\sqrt{5}+1}{2} - \\frac{\\sqrt{5}+1}{2} = 0$$"
      },
      {
        id: "fing-ex-2",
        category: "PI",
        sourceLabel: "PI • Cap. 3 Álgebra",
        sourceFile: "ejercicios_preparacion_prueba (2).pdf",
        difficulty: "🔥 SIMULACRO PI",
        topic: "Factorización y Regla de Ruffini",
        question: "Determina la factorización completa sobre $\\mathbb{R}$ del polinomio $P(x) = 2x^3 - 3x^2 - 8x + 12$ sabiendo que $x = 2$ es una raíz:",
        options: ["$(x - 2)(x + 2)(2x - 3)$", "$(x - 2)^2(2x + 3)$", "$(x - 2)(x - 3)(2x + 1)$", "$(x + 2)(x - 2)(x - 3)$"],
        correctAnswer: 0,
        solution: "1) Aplicamos Ruffini dividiendo entre $(x - 2)$: obtenemos $Q(x) = 2x^2 + x - 6$.\n2) Factorizamos $2x^2 + x - 6 = (x + 2)(2x - 3)$.\n3) La factorización completa es $(x - 2)(x + 2)(2x - 3)$."
      },
      {
        id: "fing-ex-3",
        category: "PI",
        sourceLabel: "PI • Cap. 3 Álgebra",
        sourceFile: "ejercicios_preparacion_prueba (2).pdf",
        difficulty: "🔥 SIMULACRO PI",
        topic: "Teorema de Raíces Racionales",
        question: "¿Cuál de los siguientes conjuntos contiene TODAS las posibles raíces racionales del polinomio $P(x) = 3x^3 - 5x^2 + 2x - 4$ según el Teorema del Cero Racional?",
        options: [
          "$\\left\\{ \\pm 1, \\pm 2, \\pm 4, \\pm \\frac{1}{3}, \\pm \\frac{2}{3}, \\pm \\frac{4}{3} \\right\\}$",
          "$\\left\\{ \\pm 1, \\pm 3, \\pm \\frac{1}{2}, \\pm \\frac{1}{4} \\right\\}$",
          "$\\left\\{ \\pm 1, \\pm 2, \\pm 3, \\pm 4 \\right\\}$",
          "$\\left\\{ \\pm 1, \\pm 4, \\pm \\frac{1}{3} \\right\\}$"
        ],
        correctAnswer: 0,
        solution: "1) Divisores de $a_0 = -4$: $p \\in \\{\\pm 1, \\pm 2, \\pm 4\\}$.\n2) Divisores de $a_n = 3$: $q \\in \\{\\pm 1, \\pm 3\\}$.\n3) Cocientes $p/q$: $\\left\\{ \\pm 1, \\pm 2, \\pm 4, \\pm \\frac{1}{3}, \\pm \\frac{2}{3}, \\pm \\frac{4}{3} \\right\\}$."
      },
      {
        id: "fing-ex-4",
        category: "PI",
        sourceLabel: "PI • Cap. 1 Conjuntos",
        sourceFile: "ejercicios_preparacion_prueba (2).pdf",
        difficulty: "🔥 SIMULACRO PI",
        topic: "Conjuntos por Comprensión y Extensión",
        question: "Sea el conjunto $A = \\{ x \\in \\mathbb{Z} : |2x - 1| < 5 \\}$. Determina la suma de todos los elementos de $A$ cuando se escribe por extensión:",
        options: ["$2$", "$0$", "$1$", "$3$"],
        correctAnswer: 0,
        solution: "1) $|2x - 1| < 5 \\iff -5 < 2x - 1 < 5 \\iff -2 < x < 3$.\n2) Como $x \\in \\mathbb{Z}$, $A = \\{-1, 0, 1, 2\\}$.\n3) La suma es $(-1) + 0 + 1 + 2 = 2$."
      },
      {
        id: "fing-ex-5",
        category: "PI",
        sourceLabel: "PI • Cap. 1 Conjuntos",
        sourceFile: "ejercicios_preparacion_prueba (2).pdf",
        difficulty: "🔥 SIMULACRO PI",
        topic: "Producto Cartesiano y Regiones en R2",
        question: "Dados los intervalos reales $A = [1, 4]$ y $B = [-2, 3]$, calcula el área geométrica del producto cartesiano $A \\times B \\subset \\mathbb{R}^2$:",
        options: ["$15$", "$12$", "$20$", "$9$"],
        correctAnswer: 0,
        solution: "La región $A \\times B$ es un rectángulo de base $\\Delta x = 4 - 1 = 3$ y altura $\\Delta y = 3 - (-2) = 5$. Área $= 3 \\times 5 = 15$."
      },
      {
        id: "fing-ex-6",
        category: "PI",
        sourceLabel: "PI • Cap. 2 Lógica",
        sourceFile: "ejercicios_preparacion_prueba (2).pdf",
        difficulty: "🔥 SIMULACRO PI",
        topic: "Lógica, Implicación y Contrarrecíproca",
        question: "Dada la implicación condicional: 'Si $f(x)$ es derivable en $x_0$, entonces $f(x)$ es continua en $x_0$'. ¿Cuál es su enunciado contrarrecíproco equivalente?",
        options: [
          "Si $f(x)$ no es continua en $x_0$, entonces $f(x)$ no es derivable en $x_0$",
          "Si $f(x)$ es continua en $x_0$, entonces $f(x)$ es derivable en $x_0$",
          "Si $f(x)$ no es derivable en $x_0$, entonces $f(x)$ no es continua en $x_0$",
          "No existe equivalencia lógica"
        ],
        correctAnswer: 0,
        solution: "La contrarrecíproca de $p \\implies q$ es $\\neg q \\implies \\neg p$: 'Si $f(x)$ no es continua en $x_0$, entonces $f(x)$ no es derivable en $x_0$'."
      },
      {
        id: "fing-ex-7",
        category: "PI",
        sourceLabel: "PI • Cap. 2 Lógica",
        sourceFile: "ejercicios_preparacion_prueba (2).pdf",
        difficulty: "🔥 SIMULACRO PI",
        topic: "Cuantificadores y Contraejemplos",
        question: "¿Cuál de las siguientes afirmaciones sobre cuantificadores en el universo de $\\mathbb{R}$ es FALSA?",
        options: [
          "$\\forall x \\in \\mathbb{R}, x^2 > x$",
          "$\\exists x \\in \\mathbb{R} : x^2 = x$",
          "$\\forall x \\in \\mathbb{R}, x^2 \\ge 0$",
          "$\\exists! x \\in \\mathbb{R} : x + 3 = 5$"
        ],
        correctAnswer: 0,
        solution: "Contraejemplo: para $x = 1/2 \\in \\mathbb{R}$, $(1/2)^2 = 1/4 \\ngtr 1/2$."
      },
      {
        id: "fing-ex-8",
        category: "PI",
        sourceLabel: "PI • Puente Lógica/Inducción",
        sourceFile: "ejercicios_preparacion_prueba (2).pdf",
        difficulty: "🔥 SIMULACRO PI",
        topic: "Inducción Completa en Sumatorias",
        question: "Mediante Inducción Completa, ¿a qué fórmula simplificada en función de $n$ equivale la suma de los primeros $n$ impares $S_n = \\sum_{k=1}^{n} (2k - 1)$?",
        options: ["$n^2$", "$\\frac{n(n+1)}{2}$", "$n(n+1)$", "$2n^2 - n$"],
        correctAnswer: 0,
        solution: "Paso base $n=1$: $1 = 1^2$. Paso inductivo: $h^2 + (2h+1) = (h+1)^2$. La fórmula es $n^2$."
      },
      {
        id: "fing-ex-9",
        category: "PI",
        sourceLabel: "PI • Cap. 7 Geometría",
        sourceFile: "ejercicios_preparacion_prueba (2).pdf",
        difficulty: "🔥 SIMULACRO PI",
        topic: "Rectas, Pendientes y Perpendicularidad",
        question: "Halla la ecuación implícita de la recta $r_2$ perpendicular a la recta $r_1: 3x - 2y + 6 = 0$ que contiene al punto $P(2, -1)$:",
        options: ["$2x + 3y - 1 = 0$", "$3x + 2y - 4 = 0$", "$2x - 3y - 7 = 0$", "$x + 2y = 0$"],
        correctAnswer: 0,
        solution: "Pendiente de $r_1$: $m_1 = 3/2$. Perpendicular: $m_2 = -2/3$. En $P(2,-1)$: $y+1 = -\\frac{2}{3}(x-2) \\implies 2x + 3y - 1 = 0$."
      },
      {
        id: "fing-ex-10",
        category: "PI",
        sourceLabel: "PI • Cap. 3 Inecuaciones",
        sourceFile: "ejercicios_preparacion_prueba (2).pdf",
        difficulty: "🔥 SIMULACRO PI",
        topic: "Inecuaciones Racionales y Tabla de Signos",
        question: "Determina el conjunto solución real $S \\subset \\mathbb{R}$ de la inecuación racional: $$\\frac{x - 3}{x + 2} \\le 1$$",
        options: ["$(-2, +\\infty)$", "$(-\\infty, -2)$", "$[-2, 3]$", "$\\mathbb{R} \\setminus \\{-2\\}$"],
        correctAnswer: 0,
        solution: "$\\frac{x - 3}{x + 2} - 1 \\le 0 \\iff \\frac{-5}{x + 2} \\le 0 \\iff x + 2 > 0 \\iff x \\in (-2, +\\infty)$."
      },
      {
        id: "fing-ex-11",
        category: "PI",
        sourceLabel: "PI • Cap. 3 Inecuaciones",
        sourceFile: "ejercicios_preparacion_prueba (2).pdf",
        difficulty: "🔥 SIMULACRO PI",
        topic: "Valor Absoluto e Inecuaciones",
        question: "Resuelve en $\\mathbb{R}$ la inecuación con valor absoluto $|3x - 6| < 9$:",
        options: ["$(-1, 5)$", "$(-5, 1)$", "$[0, 5]$", "$(-\\infty, -1) \\cup (5, +\\infty)$"],
        correctAnswer: 0,
        solution: "$-9 < 3x - 6 < 9 \\iff -3 < 3x < 15 \\iff -1 < x < 5$."
      },
      {
        id: "fing-ex-12",
        category: "PI",
        sourceLabel: "PI • Cap. 5 Funciones",
        sourceFile: "ejercicios_preparacion_prueba (2).pdf",
        difficulty: "🔥 SIMULACRO PI",
        topic: "Dominio de Funciones Racionales y Radicales",
        question: "Halla el dominio de definición real $D_f \\subset \\mathbb{R}$ de la función $f(x) = \\sqrt{\\frac{x - 1}{x + 3}}$:",
        options: ["$(-\\infty, -3) \\cup [1, +\\infty)$", "$(-3, 1]$", "$[1, +\\infty)$", "$\\mathbb{R} \\setminus \\{-3\\}$"],
        correctAnswer: 0,
        solution: "Se requiere $\\frac{x - 1}{x + 3} \\ge 0$ con $x \\neq -3$. Por tabla de signos, $D_f = (-\\infty, -3) \\cup [1, +\\infty)$."
      },
      {
        id: "fing-ex-13",
        category: "PI",
        sourceLabel: "PI • Cap. 5 Funciones",
        sourceFile: "ejercicios_preparacion_prueba (2).pdf",
        difficulty: "🔥 SIMULACRO PI",
        topic: "Inyectividad, Sobreyectividad y Función Inversa",
        question: "Sea la función biyectiva $f: \\mathbb{R} \\setminus \\{2\\} \\to \\mathbb{R} \\setminus \\{3\\}$ dada por $f(x) = \\frac{3x + 1}{x - 2}$. Halla su función inversa $f^{-1}(x)$:",
        options: [
          "$f^{-1}(x) = \\frac{2x + 1}{x - 3}$",
          "$f^{-1}(x) = \\frac{x - 2}{3x + 1}$",
          "$f^{-1}(x) = \\frac{3x - 1}{x + 2}$",
          "$f^{-1}(x) = \\frac{2x - 3}{x + 1}$"
        ],
        correctAnswer: 0,
        solution: "$y(x - 2) = 3x + 1 \\implies x(y - 3) = 2y + 1 \\implies f^{-1}(x) = \\frac{2x + 1}{x - 3}$."
      },
      {
        id: "fing-ex-14",
        category: "PI",
        sourceLabel: "PI • Cap. 5 Funciones",
        sourceFile: "ejercicios_preparacion_prueba (2).pdf",
        difficulty: "🔥 SIMULACRO PI",
        topic: "Composición de Funciones f(g(x))",
        question: "Dadas las funciones $f(x) = \\sqrt{x}$ y $g(x) = x^2 - 4$, halla el dominio de definición de la función compuesta $(f \\circ g)(x)$:",
        options: ["$(-\\infty, -2] \\cup [2, +\\infty)$", "$[-2, 2]$", "$[0, +\\infty)$", "$\\mathbb{R}$"],
        correctAnswer: 0,
        solution: "$(f \\circ g)(x) = \\sqrt{x^2 - 4}$ exige $x^2 - 4 \\ge 0 \\iff x \\in (-\\infty, -2] \\cup [2, +\\infty)$."
      },
      {
        id: "fing-ex-15",
        category: "PI",
        sourceLabel: "PI • Cap. 6 Continuidad",
        sourceFile: "ejercicios_preparacion_prueba (2).pdf",
        difficulty: "🔥 SIMULACRO PI",
        topic: "Funciones por Partes y Continuidad",
        question: "Halla el valor exacto del parámetro $a \\in \\mathbb{R}$ para que la función $g(x) = \\begin{cases} a x + 2 & \\text{si } x \\le 2 \\\\ x^2 - a & \\text{si } x > 2 \\end{cases}$ sea continua en todo $\\mathbb{R}$:",
        options: ["$a = \\frac{2}{3}$", "$a = 1$", "$a = 2$", "$a = 0$"],
        correctAnswer: 0,
        solution: "Igualamos límites laterales en $x=2$: $2a + 2 = 4 - a \\implies 3a = 2 \\implies a = 2/3$."
      },
      {
        id: "fing-ex-16",
        category: "PI",
        sourceLabel: "PI • Cap. 5 Funciones",
        sourceFile: "ejercicios_preparacion_prueba (2).pdf",
        difficulty: "🔥 SIMULACRO PI",
        topic: "Transformaciones Gráficas de Funciones",
        question: "Dada la parábola $y = f(x)$ con vértice en el punto $V(2, 3)$, determina las coordenadas del nuevo vértice tras aplicar la transformación $g(x) = 2 f(x - 1) + 4$:",
        options: ["$(3, 10)$", "$(1, 10)$", "$(3, 7)$", "$(2, 10)$"],
        correctAnswer: 0,
        solution: "Traslación $x \\to x-1$: $2+1=3$. Escala $2f$: $3\\times 2=6$. Traslación $+4$: $6+4=10$. Vértice $(3, 10)$."
      },
      {
        id: "fing-ex-17",
        category: "PI",
        sourceLabel: "PI • Cap. 6 Límites",
        sourceFile: "ejercicios_preparacion_prueba (2).pdf",
        difficulty: "🔥 SIMULACRO PI",
        topic: "Límites Indeterminados 0/0 por Factorización",
        question: "Calcula el valor exacto del límite indeterminado: $$\\lim_{x \\to 3} \\frac{x^2 - 9}{x^2 - 5x + 6}$$",
        options: ["$6$", "$3$", "$0$", "$+\\infty$"],
        correctAnswer: 0,
        solution: "$\\lim_{x \\to 3} \\frac{(x-3)(x+3)}{(x-3)(x-2)} = \\lim_{x \\to 3} \\frac{x+3}{x-2} = 6$."
      },
      {
        id: "fing-ex-18",
        category: "PI",
        sourceLabel: "PI • Cap. 6 Límites",
        sourceFile: "ejercicios_preparacion_prueba (2).pdf",
        difficulty: "🔥 SIMULACRO PI",
        topic: "Límites al Infinito y Conjugados",
        question: "Calcula el límite indeterminado $\\infty - \\infty$ al infinito: $$\\lim_{x \\to +\\infty} \\left( \\sqrt{x^2 + 4x} - x \\right)$$",
        options: ["$2$", "$0$", "$4$", "$+\\infty$"],
        correctAnswer: 0,
        solution: "Multiplicando por el conjugado: $\\lim_{x \\to +\\infty} \\frac{4x}{\\sqrt{x^2+4x}+x} = \\frac{4}{1+1} = 2$."
      },
      {
        id: "fing-ex-19",
        category: "PI",
        sourceLabel: "PI • Cap. 6 Límites",
        sourceFile: "ejercicios_preparacion_prueba (2).pdf",
        difficulty: "🔥 SIMULACRO PI",
        topic: "Límites Trigonométricos Notables",
        question: "Evalúa el límite trigonométrico fundamental indeterminado: $$\\lim_{x \\to 0} \\frac{1 - \\cos(x)}{x^2}$$",
        options: ["$\\frac{1}{2}$", "$0$", "$1$", "$2$"],
        correctAnswer: 0,
        solution: "$\\frac{1-\\cos^2(x)}{x^2(1+\\cos x)} = \\left(\\frac{\\sin x}{x}\\right)^2 \\frac{1}{1+\\cos x} \\to 1 \\cdot \\frac{1}{2} = \\frac{1}{2}$."
      },
      {
        id: "fing-ex-20",
        category: "PI",
        sourceLabel: "PI • Cap. 6 Límites",
        sourceFile: "ejercicios_preparacion_prueba (2).pdf",
        difficulty: "🔥 SIMULACRO PI",
        topic: "Límites Notables con Parámetro k",
        question: "Determina el valor constante de $k \\in \\mathbb{R}$ para que se cumpla la igualdad de límites notables: $$\\lim_{x \\to 0} \\frac{\\sin(k x)}{3x} = 4$$",
        options: ["$k = 12$", "$k = 4$", "$k = 3$", "$k = 7$"],
        correctAnswer: 0,
        solution: "$\\lim_{x \\to 0} \\frac{\\sin(kx)}{kx} \\cdot \\frac{k}{3} = \\frac{k}{3} = 4 \\implies k = 12$."
      },
      {
        id: "fing-ex-21",
        category: "PI",
        sourceLabel: "PI • Cap. 6 Derivadas",
        sourceFile: "ejercicios_preparacion_prueba (2).pdf",
        difficulty: "🔥 SIMULACRO PI",
        topic: "Recta Tangente",
        question: "Determina la ecuación de la recta tangente al gráfico de $f(x) = x^2 - 3x + 5$ en el punto de abscisa $x_0 = 2$:",
        options: ["$y = x + 1$", "$y = 2x - 1$", "$y = x - 1$", "$y = 3x - 3$"],
        correctAnswer: 0,
        solution: "$f(2) = 3$, $f'(x) = 2x - 3 \\implies f'(2) = 1$. Recta: $y - 3 = 1(x - 2) \\implies y = x + 1$."
      },
      {
        id: "fing-ex-22",
        category: "PI",
        sourceLabel: "PI • Cap. 6 Derivadas",
        sourceFile: "ejercicios_preparacion_prueba (2).pdf",
        difficulty: "🔥 SIMULACRO PI",
        topic: "Regla de la Cadena y Derivación Compuesta",
        question: "Dada la función $h(x) = \\ln(x^2 + 1)$, calcula el valor numérico de la derivada $h'(x)$ evaluada en $x = 1$:",
        options: ["$1$", "$\\frac{1}{2}$", "$2$", "$0$"],
        correctAnswer: 0,
        solution: "$h'(x) = \\frac{2x}{x^2+1} \\implies h'(1) = \\frac{2}{2} = 1$."
      },
      {
        id: "fing-ex-23",
        category: "PI",
        sourceLabel: "PI • Cap. 7 Trigonometría",
        sourceFile: "ejercicios_preparacion_prueba (2).pdf",
        difficulty: "🔥 SIMULACRO PI",
        topic: "Ecuaciones Trigonométricas",
        question: "Encuentra el conjunto de todas las soluciones reales de la ecuación $2\\sin^2(x) - \\sin(x) - 1 = 0$ restringidas al intervalo $[0, 2\\pi)$:",
        options: [
          "$\\left\\{ \\frac{\\pi}{2}, \\frac{7\\pi}{6}, \\frac{11\\pi}{6} \\right\\}$",
          "$\\left\\{ \\frac{\\pi}{6}, \\frac{5\\pi}{6} \\right\\}$",
          "$\\left\\{ \\frac{\\pi}{2}, \\pi \\right\\}$",
          "$\\left\\{ 0, \\pi, 2\\pi \\right\\}$"
        ],
        correctAnswer: 0,
        solution: "$2u^2 - u - 1 = 0 \\implies u=1$ o $u=-1/2$. En $[0, 2\\pi)$: $\\frac{\\pi}{2}, \\frac{7\\pi}{6}, \\frac{11\\pi}{6}$."
      },
      {
        id: "fing-ex-24",
        category: "PI",
        sourceLabel: "PI • Cap. 8 Aplicaciones",
        sourceFile: "ejercicios_preparacion_prueba (2).pdf",
        difficulty: "🔥 SIMULACRO PI",
        topic: "Modelización Matemática y Porcentajes Compuestos",
        question: "Un depósito hidráulico pierde el $10\\%$ de su volumen de líquido cada día por evaporación. Si al inicio del primer día cuenta con $1000\\text{ L}$, ¿cuál es el volumen exacto de agua al finalizar el tercer día?",
        options: ["$729\\text{ L}$", "$700\\text{ L}$", "$750\\text{ L}$", "$810\\text{ L}$"],
        correctAnswer: 0,
        solution: "$V(3) = 1000 \\cdot (0.9)^3 = 729\\text{ L}$."
      },
      {
        id: "fing-ex-25",
        category: "PI",
        sourceLabel: "PI • Integrador Transversal",
        sourceFile: "ejercicios_preparacion_prueba (2).pdf",
        difficulty: "🔥 INTEGRADOR PI",
        topic: "Límites e Infinitésimos Equivalentes",
        question: "Calcula el valor del límite integrador: $$\\lim_{x \\to 0} \\frac{e^{3x} - 1}{\\tan(2x)}$$",
        options: ["$\\frac{3}{2}$", "$1$", "$0$", "$\\frac{2}{3}$"],
        correctAnswer: 0,
        solution: "Con $e^{3x}-1 \\sim 3x$ y $\\tan(2x) \\sim 2x$ cuando $x \\to 0$, el límite es $\\frac{3}{2}$."
      }
    ]
  }
];
