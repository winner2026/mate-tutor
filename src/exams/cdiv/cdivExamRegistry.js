// Registro de Exámenes Universitarios Oficiales — Cálculo Diferencial e Integral en una Variable (CDIV)
// Fuente verificada: Prueba Inicial Fing/CÁLCULO DIFERENCIAL E INTEGRAL EN UNA VARIABLE/ (2017–2026)

export const CDIV_EXAMS = [
  {
    id: "cdiv-oficial-2017-2026",
    title: "Selección Oficial de Exámenes CDIV (2017–2026)",
    category: "CDIV",
    sourceFile: "CÁLCULO DIFERENCIAL E INTEGRAL EN UNA VARIABLE/",
    questions: [
      {
        id: "cdiv-ex-1",
        category: "CDIV",
        year: 2026,
        sourceLabel: "Examen CDIV Julio 2026 (V1 • Ej. 1)",
        sourceFile: "2026 Julio.pdf",
        difficulty: "🎓 OFICIAL CDIV",
        topic: "Sumas Inferiores de Darboux",
        question: "Sea $f : \\mathbb{R} \\to \\mathbb{R}$ la función definida por $f(x) = x^2 - 3$ y $P$ la partición del intervalo $[-2, 3]$ definida por $P = \\{-2, -1, 2, 3\\}$. La suma inferior $S_*(f, P)$ vale:",
        options: ["$-1$", "$-10$", "$10$", "$-7$"],
        correctAnswer: 1,
        solution: "1) En $[-2, -1]$, el mínimo de $x^2-3$ se alcanza en $x=-1$: $m_1 = -2$, longitud $1 \\implies -2$.\n2) En $[-1, 2]$, el mínimo se alcanza en $x=0$: $m_2 = -3$, longitud $3 \\implies -9$.\n3) En $[2, 3]$, el mínimo se alcanza en $x=2$: $m_3 = 1$, longitud $1 \\implies 1$.\nSuma inferior: $S_*(f,P) = -2 - 9 + 1 = -10$."
      },
      {
        id: "cdiv-ex-2",
        category: "CDIV",
        year: 2026,
        sourceLabel: "Examen CDIV Julio 2026 (V1 • Ej. 2)",
        sourceFile: "2026 Julio.pdf",
        difficulty: "🎓 OFICIAL CDIV",
        topic: "Límites y Continuidad",
        question: "Sean $f, g : \\mathbb{R} \\to \\mathbb{R}$ continuas tales que $\\lim_{x \\to 0} \\frac{f(x)}{x^3} = 3$ y $\\lim_{x \\to 0} (g(x))^3 = 27$. Entonces $\\lim_{x \\to 0} (f(x) + 2)g(x)$ es igual a:",
        options: ["$6$", "$0$", "$18$", "$3$"],
        correctAnswer: 0,
        solution: "1) Como $\\lim_{x\\to 0} \\frac{f(x)}{x^3} = 3$ y $f$ es continua, necesariamente $f(0) = 0$.\n2) De $\\lim_{x\\to 0} (g(x))^3 = 27$ y la continuidad de $g$, se obtiene $g(0) = 3$.\n3) Por tanto, $\\lim_{x\\to 0} (f(x)+2)g(x) = (0 + 2) \\cdot 3 = 6$."
      },
      {
        id: "cdiv-ex-3",
        category: "CDIV",
        year: 2026,
        sourceLabel: "Examen CDIV Julio 2026 (V1 • Ej. 3)",
        sourceFile: "2026 Julio.pdf",
        difficulty: "🎓 OFICIAL CDIV",
        topic: "Integrales Definidas",
        question: "La integral $$\\int_0^2 \\left(\\frac{1}{x^2 + 1} + \\frac{1}{(x + 1)^2}\\right) dx$$ es igual a:",
        options: [
          "$\\log(5) + \\log(9)$",
          "$\\arctan(2) - \\arctan(0) + \\frac{2}{3}$",
          "$2(\\arctan(2) - \\arctan(0))$",
          "$2\\log(3)$"
        ],
        correctAnswer: 1,
        solution: "1) $\\int_0^2 \\frac{1}{x^2+1}dx = [\\arctan(x)]_0^2 = \\arctan(2) - \\arctan(0)$.\n2) $\\int_0^2 \\frac{1}{(x+1)^2}dx = \\left[-\\frac{1}{x+1}\\right]_0^2 = -\\frac{1}{3} - (-1) = \\frac{2}{3}$."
      },
      {
        id: "cdiv-ex-4",
        category: "CDIV",
        year: 2026,
        sourceLabel: "Examen CDIV Julio 2026 (V1 • Ej. 4)",
        sourceFile: "2026 Julio.pdf",
        difficulty: "🎓 OFICIAL CDIV",
        topic: "Límites con Taylor / L'Hôpital",
        question: "El límite $$\\lim_{x \\to 0} \\frac{x\\cos(x) - \\sin(x)}{\\log(1 + x^3)}$$ es igual a:",
        options: ["$-\\frac{1}{3}$", "$0$", "$+\\infty$", "$1$"],
        correctAnswer: 0,
        solution: "Usando Taylor en $x=0$: $x\\cos(x) - \\sin(x) = x(1 - \\frac{x^2}{2} + \\dots) - (x - \\frac{x^3}{6} + \\dots) = -\\frac{x^3}{3} + o(x^3)$, y $\\log(1+x^3) \\sim x^3$. El límite vale $-\\frac{1}{3}$."
      },
      {
        id: "cdiv-ex-5",
        category: "CDIV",
        year: 2026,
        sourceLabel: "Examen CDIV Julio 2026 (V1 • Ej. 6)",
        sourceFile: "2026 Julio.pdf",
        difficulty: "🎓 OFICIAL CDIV",
        topic: "Teorema Fundamental del Cálculo",
        question: "Consideremos una función continua $f : [0, +\\infty) \\to \\mathbb{R}$, y la función $F : \\mathbb{R} \\to \\mathbb{R}$ dada por $$F(x) = \\int_1^{x^2} f(t)\\,dt.$$ Indicar cuál de las siguientes es la función $F'$ (derivada de $F$):",
        options: [
          "$F'(x) = f(x)2x$",
          "$F'(x) = f(x^2)2x - f(1)$",
          "$F'(x) = f(x^2)$",
          "$F'(x) = f(x^2)2x$"
        ],
        correctAnswer: 3,
        solution: "Por el Teorema Fundamental del Cálculo y la regla de la cadena, si $G(u) = \\int_1^u f(t)\\,dt$, entonces $F(x) = G(x^2) \\implies F'(x) = G'(x^2) \\cdot 2x = f(x^2)2x$."
      },
      {
        id: "cdiv-ex-6",
        category: "CDIV",
        year: 2026,
        sourceLabel: "Examen CDIV Julio 2026 (V1 • Ej. 8)",
        sourceFile: "2026 Julio.pdf",
        difficulty: "🎓 OFICIAL CDIV",
        topic: "Polinomio de Taylor",
        question: "Sea $P$ el polinomio de Taylor de orden 2 de la función $f : \\mathbb{R} \\to \\mathbb{R}$ dada por $f(x) = e^{(x^2 - 1)}$ en el punto $1$. Entonces:",
        options: [
          "$P(x) = 1 + x^2$",
          "$P(x) = 1 + (x-1) + \\frac{(x-1)^2}{2}$",
          "$P(x) = 1 + (x-1)^2$",
          "$P(x) = 1 + 2(x-1) + 3(x-1)^2$"
        ],
        correctAnswer: 3,
        solution: "$f(1)=1$, $f'(x)=2xe^{x^2-1} \\implies f'(1)=2$, $f''(x)=(2+4x^2)e^{x^2-1} \\implies f''(1)=6$. Luego $P(x) = 1 + 2(x-1) + \\frac{6}{2!}(x-1)^2 = 1 + 2(x-1) + 3(x-1)^2$."
      },
      {
        id: "cdiv-ex-7",
        category: "CDIV",
        year: 2025,
        sourceLabel: "Examen CDIV Julio 2025 (V1 • Ej. 9)",
        sourceFile: "2025 julio.pdf",
        difficulty: "🎓 OFICIAL CDIV",
        topic: "Optimización con Derivadas",
        question: "Se quiere construir una caja sin tapa a partir de una lámina de cartón de $40\\text{ cm}$ de largo por $20\\text{ cm}$ de ancho, cortando un cuadrado de lado $x$ en cada esquina. Determinar el valor de $x$ que hace máximo el volumen:",
        options: [
          "$10\\left(1 - \\frac{1}{\\sqrt{3}}\\right)$",
          "$10\\left(1 + \\frac{1}{\\sqrt{3}}\\right)$",
          "$10$",
          "$5$"
        ],
        correctAnswer: 0,
        solution: "$V(x) = x(40-2x)(20-2x) = 4x^3 - 120x^2 + 800x$ con $x \\in (0, 10)$. $V'(x) = 12(x^2 - 20x + \\frac{200}{3}) = 0 \\implies x = 10 \\pm \\frac{10}{\\sqrt{3}}$. Como $x < 10$, el máximo ocurre en $x = 10\\left(1 - \\frac{1}{\\sqrt{3}}\\right)$."
      },
      {
        id: "cdiv-ex-8",
        category: "CDIV",
        year: 2018,
        sourceLabel: "Examen CDIV Diciembre 2018 (Ej. 1)",
        sourceFile: "2018 diciembre.pdf",
        difficulty: "🎓 OFICIAL CDIV",
        topic: "Integral de Función Escalonada",
        question: "Sea $f : \\mathbb{R} \\to \\mathbb{R}$ tal que $f(x) = [\\sqrt{2}\\sin(x)]$, donde $[t]$ denota la parte entera de $t$. La integral $\\int_0^\\pi f(x)\\,dx$ vale:",
        options: ["$\\pi$", "$\\pi / 2$", "$\\sqrt{2}\\pi$", "$2\\sqrt{2}$"],
        correctAnswer: 1,
        solution: "En $[0,\\pi]$, $0 \\le \\sqrt{2}\\sin(x) \\le \\sqrt{2} < 2$. Luego $f(x)=1$ cuando $\\sqrt{2}\\sin(x) \\ge 1 \\iff x \\in [\\frac{\\pi}{4}, \\frac{3\\pi}{4}]$, y $0$ fuera. Por lo tanto, $\\int_0^\\pi f(x)\\,dx = \\frac{3\\pi}{4} - \\frac{\\pi}{4} = \\frac{\\pi}{2}$."
      },
      {
        id: "cdiv-ex-9",
        category: "CDIV",
        year: 2017,
        sourceLabel: "Examen CDIV Diciembre 2017 (V1 • Ej. 1)",
        sourceFile: "2017 Diciembre.pdf",
        difficulty: "🎓 OFICIAL CDIV",
        topic: "Supremo, Ínfimo, Máximo y Mínimo",
        question: "Sea un conjunto $A$ tal que $\\mathbb{N} \\subset A \\subset [0, +\\infty)$ (con $\\mathbb{N} = \\{0, 1, 2, \\dots\\}$). Indica la opción correcta:",
        options: [
          "$A$ tiene supremo e ínfimo, pero no tiene mínimo",
          "$A$ tiene supremo y mínimo",
          "$A$ tiene mínimo, pero no tiene supremo",
          "$A$ tiene ínfimo, pero no tiene ni mínimo ni supremo"
        ],
        correctAnswer: 2,
        solution: "Como $A \\subset [0,+\\infty)$ y $0 \\in \\mathbb{N} \\subset A$, $0$ es cota inferior y pertenece a $A$, por lo que $A$ tiene mínimo ($0$). Como $\\mathbb{N} \\subset A$ no está acotado superiormente, $A$ no tiene supremo."
      },
      {
        id: "cdiv-ex-10",
        category: "CDIV",
        year: 2017,
        sourceLabel: "Examen CDIV Diciembre 2017 (V1 • Ej. 2)",
        sourceFile: "2017 Diciembre.pdf",
        difficulty: "🎓 OFICIAL CDIV",
        topic: "Integrabilidad de Funciones Escalonadas",
        question: "Sea $f : \\mathbb{R}^+ \\to \\mathbb{R}$ la función definida por $f(x) = \\lfloor \\sqrt{x} \\rfloor$. La integral $\\int_2^6 f(x)\\,dx$ vale:",
        options: [
          "$(2/3)(6^{3/2} - 2^{3/2})$",
          "$\\lfloor (2/3)6^{3/2} \\rfloor - \\lfloor (2/3)2^{3/2} \\rfloor$",
          "$\\sqrt{2} + \\sqrt{3} + \\sqrt{4} + \\sqrt{5}$",
          "$6$"
        ],
        correctAnswer: 3,
        solution: "Para $x \\in [2,4)$, $1 < \\sqrt{x} < 2 \\implies f(x) = 1$. Para $x \\in [4,6]$, $2 \\le \\sqrt{x} < 3 \\implies f(x) = 2$. Luego $\\int_2^6 f(x)\\,dx = \\int_2^4 1\\,dx + \\int_4^6 2\\,dx = 2 + 4 = 6$."
      }
    ]
  }
];
