export const CURRICULUM = [
  {
    "id": "etapa-0",
    "title": "NIVEL 0: Fundamentos Matemáticos",
    "macroPillar": "Fundamentos",
    "badgeClass": "badge-nivel-0",
    "color": "#10B981",
    "description": "Aritmética, operatoria algebraica, potencias, raíces, fracciones algebraicas, factorización completa y Teorema de Ruffini.",
    "books": [
      "Repartido Oficial PI FING",
      "Álgebra de Baldor",
      "Precálculo Stewart Cap. 1"
    ],
    "topics": [
      {
        "id": "aritmetica-operatoria",
        "title": "0.1 & 0.2 Aritmética y Operatoria Algebraica",
        "subtitle": "Conjuntos numéricos (N, Z, Q, R), potencias, radicales y racionalización",
        "theory": {
          "concept": "Dominar la operatoria numérica y algebraica sin calculadora es obligatorio en la PI FING. Debes operar con comodidad expresiones con radicales, potencias de exponentes racionales y racionalización.",
          "formulas": [
            {
              "label": "Propiedad de Potencias",
              "latex": "a^n \\cdot a^m = a^{n+m}, \\quad (a^n)^m = a^{n \\cdot m}"
            },
            {
              "label": "Exponente Fraccionario",
              "latex": "a^{\\frac{m}{n}} = \\sqrt[n]{a^m}"
            },
            {
              "label": "Racionalización con Conjugado",
              "latex": "\\frac{1}{\\sqrt{a} - \\sqrt{b}} = \\frac{\\sqrt{a} + \\sqrt{b}}{a - b}"
            }
          ],
          "tips": "Nunca sumes raíces directamente: $\\sqrt{a} + \\sqrt{b} \\neq \\sqrt{a + b}$. Simplifica cada radical por separado extrayendo factores.",
          "pitfall": "Asumir que $\\sqrt{x^2} = x$. Lo correcto en los números reales es $\\sqrt{x^2} = |x|$."
        },
        "workedExamples": [
          {
            "problem": "Racionaliza el denominador de la expresión $\\frac{2}{\\sqrt{5} - 1}$.",
            "steps": [
              "Multiplicamos por el conjugado $(\\sqrt{5} + 1)$ arriba y abajo.",
              "Numerador: $2(\\sqrt{5} + 1)$.",
              "Denominador: $(\\sqrt{5} - 1)(\\sqrt{5} + 1) = (\\sqrt{5})^2 - 1^2 = 5 - 1 = 4$.",
              "Simplificamos entre 2: $\\frac{2(\\sqrt{5} + 1)}{4} = \\frac{\\sqrt{5} + 1}{2}$."
            ],
            "finalAnswer": "$\\frac{\\sqrt{5} + 1}{2}$"
          }
        ],
        "exercises": [
          {
            "id": "ex-0-1",
            "question": "Simplifica al máximo la expresión con radicales: $$\\frac{\\sqrt{18} + \\sqrt{50}}{\\sqrt{8}}$$",
            "type": "mcq",
            "options": [
              "4",
              "2",
              "$\\sqrt{17}$",
              "$\\frac{8}{2}$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Descompón en factores primos: $\\sqrt{18} = 3\\sqrt{2}$.",
              "Similarmente: $\\sqrt{50} = 5\\sqrt{2}$ y $\\sqrt{8} = 2\\sqrt{2}$.",
              "Suma en el numerador: $3\\sqrt{2} + 5\\sqrt{2} = 8\\sqrt{2}$ y divide entre $2\\sqrt{2}$."
            ],
            "explanation": "Sumando los radicales extraídos: $\\frac{3\\sqrt{2} + 5\\sqrt{2}}{2\\sqrt{2}} = \\frac{8\\sqrt{2}}{2\\sqrt{2}} = 4$.",
            "tier": 1
          },
          {
            "id": "ex-0-1b",
            "question": "¿Cuál de las siguientes igualdades es **VERDADERA** para todo $x \\in \\mathbb{R}$?",
            "type": "mcq",
            "options": [
              "$\\sqrt{x^2} = |x|$",
              "$\\sqrt{x^2 + 4} = |x| + 2$",
              "$(x^3)^4 = x^7$",
              "$\\frac{x + 1}{x} = 1 + 1 = 2$ (para $x \\neq 0$)"
            ],
            "correctAnswer": 0,
            "hints": [
              "Prueba con un número negativo (ej. $x = -3$) para descartar $\\sqrt{x^2}=x$.",
              "Recuerda que la raíz cuadrada no se distribuye respecto a la suma: $\\sqrt{a+b} \\neq \\sqrt{a}+\\sqrt{b}$."
            ],
            "explanation": "Por definición, la raíz principal es no negativa: $\\sqrt{x^2} = |x|$. En las demás: $\\sqrt{(-3)^2+4}=\\sqrt{13}\\neq 5$, $(x^3)^4 = x^{12}$ y $\\frac{x+1}{x} = 1 + \\frac{1}{x}$.",
            "tier": 1
          },
          {
            "id": "ex-0-1d",
            "tier": 1,
            "question": "Expresa en forma reducida la suma de fracciones: $$\\frac{1}{2} + \\frac{1}{3} + \\frac{1}{6}$$",
            "type": "mcq",
            "options": [
              "$1$",
              "$\\frac{3}{11}$",
              "$\\frac{5}{6}$",
              "$2$"
            ],
            "correctAnswer": 0,
            "hints": [
              "El mínimo común denominador entre $2, 3$ y $6$ es $6$."
            ],
            "explanation": "$\\frac{3}{6} + \\frac{2}{6} + \\frac{1}{6} = \\frac{6}{6} = 1$."
          },
          {
            "id": "ex-0-1c",
            "question": "Reduce correctamente la expresión respetando signos y paréntesis: $3x - [2x - (4 - x)]$",
            "type": "mcq",
            "mathValidation": { "type": "numeric", "expected": "4" },
            "options": [
              "$4$",
              "$2x - 4$",
              "$6x - 4$",
              "$-4$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Primero quita el paréntesis interno: $-(4 - x) = -4 + x$.",
              "Dentro del corchete queda $2x - 4 + x = 3x - 4$.",
              "Ahora aplica el signo menos delante del corchete: $3x - (3x - 4)$."
            ],
            "explanation": "$3x - [2x - 4 + x] = 3x - [3x - 4] = 3x - 3x + 4 = 4$. Olvidar cambiar el signo de todos los términos dentro del paréntesis es un error clásico en la PI.",
            "tier": 2
          },
          {
            "id": "ex-0-1e",
            "tier": 2,
            "question": "Calcula el valor reducido de la potencia con fracciones: $$\\left(\\frac{1/3}{2/5}\\right)^{-2}$$",
            "type": "mcq",
            "mathValidation": { "type": "numeric", "expected": "36/25" },
            "options": [
              "$\\frac{25}{36}$",
              "$\\frac{36}{25}$",
              "$\\frac{6}{5}$",
              "$-\\frac{36}{25}$"
            ],
            "correctAnswer": 1,
            "hints": [
              "Primero divide $\\frac{1/3}{2/5} = \\frac{5}{6}$, y luego recuerda que el exponente $-2$ invierte la base y la eleva al cuadrado."
            ],
            "explanation": "$\\left(\\frac{5}{6}\\right)^{-2} = \\left(\\frac{6}{5}\\right)^2 = \\frac{36}{25}$."
          },
          {
            "id": "ex-0-1f",
            "tier": 2,
            "question": "Simplifica la expresión con factoriales: $$\\frac{5!}{2! + 3!}$$",
            "type": "mcq",
            "options": [
              "$10$",
              "$15$",
              "$20$",
              "$1$"
            ],
            "correctAnswer": 1,
            "hints": [
              "Recuerda que $2! = 2$, $3! = 6$ y $5! = 120$."
            ],
            "explanation": "$\\frac{120}{2 + 6} = \\frac{120}{8} = 15$. No se pueden cancelar factoriales dentro de una suma."
          },
          {
            "id": "ex-0-1g",
            "tier": 2,
            "question": "Simplifica el cociente de raíces cúbicas: $$\\frac{\\sqrt[3]{-2}}{\\sqrt[3]{54}}$$",
            "type": "mcq",
            "options": [
              "$-\\frac{1}{3}$",
              "$\\frac{1}{3}$",
              "$-\\frac{1}{27}$",
              "$-3$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Agrupa bajo una sola raíz cúbica: $\\sqrt[3]{\\frac{-2}{54}} = \\sqrt[3]{-\\frac{1}{27}}$."
            ],
            "explanation": "$\\sqrt[3]{-\\frac{1}{27}} = -\\frac{1}{3}$ porque $(-1/3)^3 = -1/27$."
          },
          {
            "id": "ex-0-1h",
            "tier": 3,
            "question": "Expresa como una sola fracción reducida: $$\\frac{x + \\frac{y}{z}}{\\frac{y}{z} - z}$$",
            "type": "mcq",
            "options": [
              "$\\frac{xz + y}{y - z^2}$",
              "$\\frac{x + y}{y - z}$",
              "$\\frac{xz + y}{y - z}$",
              "$\\frac{x}{ -z}$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Multiplica numerador y denominador por $z$ para eliminar los denominadores internos."
            ],
            "explanation": "Multiplicando arriba y abajo por $z$: $\\frac{z(x + y/z)}{z(y/z - z)} = \\frac{xz + y}{y - z^2}$."
          },
          {
            "id": "ex-0-1i",
            "tier": 3,
            "question": "Para $a > 0$, simplifica al máximo: $$\\frac{\\sqrt[5]{96 a^6}}{\\sqrt[5]{3a}}$$",
            "type": "mcq",
            "options": [
              "$2a$",
              "$2\\sqrt[5]{a}$",
              "$32a^5$",
              "$4a$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Une bajo la raíz quinta: $\\frac{96 a^6}{3a} = 32 a^5 = (2a)^5$."
            ],
            "explanation": "$\\sqrt[5]{32a^5} = 2a$."
          },
          {
            "id": "ex-0-1j",
            "tier": 4,
            "question": "**[Nivel Universitario]** Si $0 < a < b$, simplifica la expresión usando propiedades de valor absoluto: $$\\sqrt{a^2 + 2ab + b^2} - \\sqrt{a^2 - 2ab + b^2}$$",
            "type": "mcq",
            "options": [
              "$2b$",
              "$2a$",
              "$0$",
              "$-2a$"
            ],
            "correctAnswer": 1,
            "hints": [
              "Factoriza ambos radicandos como cuadrados perfectos y recuerda que $\\sqrt{u^2} = |u|$. Como $a < b$, $a - b < 0$."
            ],
            "explanation": "$|a + b| - |a - b|$. Como $0 < a < b$, $a+b > 0$ y $a-b < 0$, luego $|a-b| = b-a$. Queda $(a+b) - (b-a) = 2a$."
          }
        ]
      },
      {
        "id": "factorizacion-ruffini",
        "title": "0.3 & 0.4 Factorización Completa y Teorema de Ruffini",
        "subtitle": "Factor común, cubos, regla de Ruffini, raíces racionales y Teorema del Factor",
        "theory": {
          "concept": "Factorizar es transformar una suma en producto. Para polinomios de grado 3 o superior, el Teorema del Factor establece que si $P(a) = 0$, entonces $(x - a)$ es un factor de $P(x)$, divisible por la regla de Ruffini.",
          "formulas": [
            {
              "label": "Teorema de las Raíces Racionales",
              "latex": "\\text{Si } P(x) = a_n x^n + \\dots + a_0, \\text{ las posibles raíces son } \\frac{p}{q} \\mid p \\text{ divide a } a_0 \\land q \\text{ divide a } a_n"
            }
          ],
          "tips": "Para encontrar raíces racionales rápidamente, prueba primero con los divisores del término independiente.",
          "pitfall": "Olvidar incluir ceros en coeficientes faltantes al armar la tabla de Ruffini."
        },
        "workedExamples": [
          {
            "problem": "Factoriza el polinomio $P(x) = x^3 - 4x^2 + x + 6$.",
            "steps": [
              "Término independiente = 6. Posibles raíces: $\\pm 1, \\pm 2, \\pm 3, \\pm 6$.",
              "Probamos $x = -1$: $P(-1) = 0$.",
              "Aplicamos Ruffini por $(x+1)$: resulta $x^2 - 5x + 6 = (x-2)(x-3)$.",
              "Resultado: $P(x) = (x + 1)(x - 2)(x - 3)$."
            ],
            "finalAnswer": "$P(x) = (x + 1)(x - 2)(x - 3)$"
          }
        ],
        "exercises": [
          {
            "id": "ex-0-2",
            "question": "Factoriza totalmente el polinomio $P(x) = 2x^3 - 3x^2 - 8x + 12$. ¿Cuáles son todas sus raíces reales?",
            "type": "mcq",
            "options": [
              "$x = \\frac{3}{2}, x = 2, x = -2$",
              "$x = 3, x = -2, x = 2$",
              "$x = -\\frac{3}{2}, x = 1, x = -4$",
              "$x = 0, x = 2, x = 3$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Agrupa por pares: $x^2(2x-3) - 4(2x-3) = (2x-3)(x^2-4)$."
            ],
            "explanation": "Factorizando por agrupación resulta $(2x-3)(x-2)(x+2)$, de donde las raíces son $x = \\frac{3}{2}, 2, -2$.",
            "tier": 1
          },
          {
            "id": "ex-0-2b",
            "question": "Simplifica la fracción algebraica para $x \\notin \\{-3, 3\\}$: $$\\frac{x^2 - 9}{x^2 + 6x + 9}$$",
            "type": "mcq",
            "options": [
              "$\\frac{x - 3}{x + 3}$",
              "$\\frac{x + 3}{x - 3}$",
              "$-1$",
              "$\\frac{-9}{6x + 9}$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Numerador: diferencia de cuadrados $x^2 - 9 = (x-3)(x+3)$.",
              "Denominador: cuadrado perfecto $x^2 + 6x + 9 = (x+3)^2$."
            ],
            "explanation": "Factorizando ambos términos y cancelando $(x+3)$ queda $\\frac{(x-3)(x+3)}{(x+3)^2} = \\frac{x-3}{x+3}$.",
            "tier": 1
          },
          {
            "id": "ex-0-2c",
            "tier": 1,
            "question": "Factoriza extrayendo el máximo factor común: $2x + 12x^3$",
            "type": "mcq",
            "mathValidation": { "type": "algebraic", "expected": "2x(1 + 6x^2)" },
            "options": [
              "$2x(1 + 6x^2)$",
              "$2x(6x^2)$",
              "$x(2 + 12x)$",
              "$2(x + 6x^2)$"
            ],
            "correctAnswer": 0,
            "hints": [
              "El factor común numérico es $2$ y la menor potencia de $x$ es $x^1$."
            ],
            "explanation": "$2x + 12x^3 = 2x(1 + 6x^2)$."
          },
          {
            "id": "ex-0-2d",
            "tier": 1,
            "question": "Factoriza la diferencia de cuadrados: $4t^2 - 9s^2$",
            "type": "mcq",
            "mathValidation": { "type": "algebraic", "expected": "(2t - 3s)(2t + 3s)" },
            "options": [
              "$(2t - 3s)^2$",
              "$(2t - 3s)(2t + 3s)$",
              "$(4t - 9s)(4t + 9s)$",
              "$(2t + 3s)^2$"
            ],
            "correctAnswer": 1,
            "hints": [
              "Identifica $a = 2t$ y $b = 3s$ en $a^2 - b^2 = (a-b)(a+b)$."
            ],
            "explanation": "$4t^2 - 9s^2 = (2t)^2 - (3s)^2 = (2t - 3s)(2t + 3s)$."
          },
          {
            "id": "ex-0-2e",
            "tier": 2,
            "question": "Factoriza el trinomio cuadrático: $6x^2 - 5x - 6$",
            "type": "mcq",
            "mathValidation": { "type": "algebraic", "expected": "(2x - 3)(3x + 2)" },
            "options": [
              "$(2x - 3)(3x + 2)$",
              "$(2x + 3)(3x - 2)$",
              "$(6x - 1)(x + 6)$",
              "$(3x - 3)(2x + 2)$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Halla las raíces con Bhaskara o busca dos números que sumen $-5$ y multipliquen $-36$ ($-9$ y $+4$)."
            ],
            "explanation": "$6x^2 - 9x + 4x - 6 = 3x(2x - 3) + 2(2x - 3) = (2x - 3)(3x + 2)$."
          },
          {
            "id": "ex-0-2f",
            "tier": 2,
            "question": "Factoriza la diferencia de cubos: $x^3 - 27$",
            "type": "mcq",
            "options": [
              "$(x - 3)^3$",
              "$(x - 3)(x^2 + 3x + 9)$",
              "$(x - 3)(x^2 - 3x + 9)$",
              "$(x + 3)(x^2 - 3x + 9)$"
            ],
            "correctAnswer": 1,
            "hints": [
              "Usa $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$ con $a = x$ y $b = 3$."
            ],
            "explanation": "$x^3 - 3^3 = (x - 3)(x^2 + 3x + 9)$."
          },
          {
            "id": "ex-0-2g",
            "tier": 3,
            "question": "Calcula todas las raíces reales de $P(x) = x^3 - x^2 - 4x + 4$, sabiendo que $x = 2$ es raíz:",
            "type": "mcq",
            "options": [
              "$2, 1, -1$",
              "$2, -2, 1$",
              "$2, 2, -1$",
              "$2, 4, -1$"
            ],
            "correctAnswer": 1,
            "hints": [
              "Divide $P(x)$ por $(x - 2)$ usando Ruffini para obtener el cociente $x^2 + x - 2$."
            ],
            "explanation": "$P(x) = (x - 2)(x^2 + x - 2) = (x - 2)(x + 2)(x - 1)$, por lo que las raíces son $2, -2, 1$."
          },
          {
            "id": "ex-0-2h",
            "tier": 3,
            "question": "Calcula todas las raíces de $P(x) = 8x^3 + 14x^2 - 5x - 2$, sabiendo que $x = \\frac{1}{2}$ es raíz:",
            "type": "mcq",
            "options": [
              "$\\frac{1}{2}, -2, -\\frac{1}{4}$",
              "$\\frac{1}{2}, 2, \\frac{1}{4}$",
              "$\\frac{1}{2}, -2, \\frac{1}{4}$",
              "$\\frac{1}{2}, -1, -\\frac{1}{2}$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Aplica Ruffini con $1/2$ sobre $[8, 14, -5, -2]$ para obtener $8x^2 + 18x + 4 = 0$."
            ],
            "explanation": "Simplificando $8x^2 + 18x + 4 = 2(4x^2 + 9x + 2) = 2(4x + 1)(x + 2)$, las otras raíces son $-\\frac{1}{4}$ y $-2$."
          },
          {
            "id": "ex-0-2i",
            "tier": 4,
            "question": "**[Nivel Universitario]** Simplifica como una única fracción irreducible (donde esté definida): $$\\frac{\\frac{x^2 - 4}{x + 1}}{\\frac{x + 2}{3x - 5}}$$",
            "type": "mcq",
            "options": [
              "$\\frac{(x - 2)(3x - 5)}{x + 1}$",
              "$\\frac{(x + 2)(3x - 5)}{x + 1}$",
              "$\\frac{x - 2}{(x + 1)(3x - 5)}$",
              "$\\frac{3x - 5}{x + 1}$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Factoriza $x^2 - 4 = (x-2)(x+2)$ y multiplica por el inverso de la fracción denominador."
            ],
            "explanation": "$\\frac{(x-2)(x+2)}{x+1} \\cdot \\frac{3x-5}{x+2} = \\frac{(x-2)(3x-5)}{x+1}$."
          },
          {
            "id": "ex-0-2j",
            "tier": 4,
            "question": "**[Nivel Universitario]** Halla $k \\in \\mathbb{R}$ para que el polinomio $P(x) = x^3 + kx^2 - x + 6$ sea divisible exactamente por $(x - 2)$:",
            "type": "mcq",
            "options": [
              "$k = 3$",
              "$k = -3$",
              "$k = -2$",
              "$k = 4$"
            ],
            "correctAnswer": 1,
            "hints": [
              "Por el Teorema del Resto, ser divisible por $(x - 2)$ equivale a que $P(2) = 0$."
            ],
            "explanation": "$P(2) = 8 + 4k - 2 + 6 = 12 + 4k = 0 \\implies k = -3$."
          }
        ]
      }
    ]
  },
  {
    "id": "etapa-1",
    "title": "NIVEL 1: Conjuntos y Lenguaje Matemático",
    "macroPillar": "Lenguaje",
    "badgeClass": "badge-nivel-0",
    "color": "#34D399",
    "description": "Inclusión, operaciones de conjuntos, producto cartesiano A x B, intervalos y representación geométrica en R^2.",
    "books": [
      "Repartido Oficial PI FING (Sección Conjuntos)"
    ],
    "topics": [
      {
        "id": "conjuntos-producto-cartesiano",
        "title": "1.1 - 1.4 Operaciones de Conjuntos, Producto Cartesiano e Intervalos",
        "subtitle": "Unión, intersección, producto cartesiano A x B e intervalos reales",
        "theory": {
          "concept": "El producto cartesiano $A \\times B = \\{ (a, b) \\mid a \\in A \\land b \\in B \\}$ define regiones rectangulares cerradas en $\\mathbb{R}^2$ que son evaluadas frecuentemente en FING.",
          "formulas": [
            {
              "label": "Producto Cartesiano",
              "latex": "A \\times B = \\{ (a, b) \\mid a \\in A \\land b \\in B \\}"
            }
          ],
          "tips": "Representa los intervalos de $A$ en el eje $X$ y los de $B$ en el eje $Y$ para visualizar la región plana.",
          "pitfall": "Confundir el producto cartesiano con la intersección de conjuntos."
        },
        "workedExamples": [
          {
            "problem": "Dado $A = [1, 4]$ y $B = [-2, 3]$, calcula el área de $A \\times B \\subset \\mathbb{R}^2$.",
            "steps": [
              "Ancho base: $\\Delta x = 4 - 1 = 3$.",
              "Altura: $\\Delta y = 3 - (-2) = 5$.",
              "Área $= 3 \\times 5 = 15$."
            ],
            "finalAnswer": "15"
          }
        ],
        "exercises": [
          {
            "id": "ex-1-1",
            "question": "Sean $A = [1, 3]$ y $B = [2, 5]$. En el plano $\\mathbb{R}^2$, ¿qué figura representa $A \\times B$?",
            "type": "mcq",
            "options": [
              "Un rectángulo lleno de base 2 y altura 3.",
              "Un segmento de recta de pendiente positiva.",
              "Un círculo de radio 3.",
              "Una región triangular."
            ],
            "correctAnswer": 0,
            "hints": [
              "Base en $x$: $3 - 1 = 2$. Altura en $y$: $5 - 2 = 3$."
            ],
            "explanation": "Representa la región rectangular cerrada $[1,3] \\times [2,5]$ de lados 2 y 3.",
            "tier": 1
          },
          {
            "id": "ex-1-2",
            "question": "Dados $A = \\{x \\in \\mathbb{Z} : |x| \\le 2\\}$ y $B = \\{x \\in \\mathbb{N} : x < 3\\}$ (con $0 \\in \\mathbb{N}$), halla $A \\setminus B$:",
            "type": "mcq",
            "options": [
              "$\\{-2, -1\\}$",
              "$\\{-2, -1, 0\\}$",
              "$\\{-1, -2, 3\\}$",
              "$\\emptyset$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Escribe por extensión: $A = \\{-2, -1, 0, 1, 2\\}$ y $B = \\{0, 1, 2\\}$.",
              "$A \\setminus B$ son los elementos que están en $A$ pero NO en $B$."
            ],
            "explanation": "Al quitar ${0, 1, 2}$ de $A$, quedan únicamente $\\{-2, -1\\}$.",
            "tier": 1
          },
          {
            "id": "ex-1-3",
            "tier": 1,
            "question": "Determina por extensión el conjunto $E = \\{x \\in \\mathbb{Z} : x^2 \\le 5\\}$:",
            "type": "mcq",
            "options": [
              "$\\{0, 1, 2\\}$",
              "$\\{-2, -1, 0, 1, 2\\}$",
              "$\\{-5, \\dots, 5\\}$",
              "$\\{1, 2\\}$"
            ],
            "correctAnswer": 1,
            "hints": [
              "Recuerda que $x \\in \\mathbb{Z}$ incluye enteros negativos cuyo cuadrado también es $\\le 5$."
            ],
            "explanation": "$(-2)^2 = 4 \\le 5$, $(-1)^2 = 1 \\le 5$, $0^2 = 0$, $1^2 = 1$, $2^2 = 4$. Luego $E = \\{-2, -1, 0, 1, 2\\}$."
          },
          {
            "id": "ex-1-4",
            "tier": 1,
            "question": "Determina los elementos del conjunto $D = \\{x \\in \\mathbb{R} : x^2 - x + 2 = 0\\}$:",
            "type": "mcq",
            "options": [
              "$\\{1, 2\\}$",
              "$\\{-1, 2\\}$",
              "$\\emptyset$ (conjunto vacío)",
              "$\\{0\\}$"
            ],
            "correctAnswer": 2,
            "hints": [
              "Calcula el discriminante $\\Delta = b^2 - 4ac$ de la ecuación cuadrática."
            ],
            "explanation": "$\\Delta = (-1)^2 - 4(1)(2) = -7 < 0$, por lo que no tiene raíces reales y $D = \\emptyset$."
          },
          {
            "id": "ex-1-5",
            "tier": 2,
            "question": "Considerando $A = \\{1, 2, 3, 4, 6, 8\\}$ y $B = \\{2, 3, 4, 5, 7, 9\\}$, halla $A \\cap B$:",
            "type": "mcq",
            "options": [
              "$\\{2, 3, 4\\}$",
              "$\\{1, 6, 8\\}$",
              "$\\{1, 2, 3, 4, 5, 6, 7, 8, 9\\}$",
              "$\\{5, 7, 9\\}$"
            ],
            "correctAnswer": 0,
            "hints": [
              "La intersección $A \\cap B$ contiene solo los elementos que pertenecen a ambos conjuntos a la vez."
            ],
            "explanation": "Los únicos elementos comunes a $A$ y $B$ son $2, 3$ y $4$."
          },
          {
            "id": "ex-1-6",
            "tier": 2,
            "question": "¿Cuántos elementos tiene el conjunto $C = \\{(-1)^n : n \\in \\mathbb{N}\\}$?",
            "type": "mcq",
            "options": [
              "Infinitos",
              "$2$",
              "$1$",
              "$0$"
            ],
            "correctAnswer": 1,
            "hints": [
              "Evalúa $(-1)^n$ para $n$ par y para $n$ impar. Un conjunto no repite elementos."
            ],
            "explanation": "Si $n$ es par da $1$; si $n$ es impar da $-1$. Así que $C = \\{-1, 1\\}$, con $2$ elementos."
          },
          {
            "id": "ex-1-7",
            "tier": 3,
            "question": "Dados $B = \\{x \\in \\mathbb{N} : 2 \\text{ divide } x \\text{ y } 3 < x < 9\\}$ y $C = \\{x \\in \\mathbb{N} : 3 < x < 9\\}$, ¿cuántos conjuntos $D$ verifican $D \\subset C$, $\\{6,7\\} \\subset D$ y $B \\cap D = \\{6,8\\}$?",
            "type": "mcq",
            "options": [
              "$1$",
              "$2$",
              "$4$",
              "$0$"
            ],
            "correctAnswer": 1,
            "hints": [
              "$B = \\{4,6,8\\}$ y $C = \\{4,5,6,7,8\\}$. Para que $B \\cap D = \\{6,8\\}$, $8 \\in D$ y $4 \\notin D$."
            ],
            "explanation": "$D$ debe contener a $\\{6,7,8\\}$ y no puede contener a $4$. Solo queda decidir si $5 \\in D$ o $5 \\notin D$, dando $2$ conjuntos."
          },
          {
            "id": "ex-1-8",
            "tier": 3,
            "question": "¿Cuántos elementos distintos tiene el conjunto $S = \\left\\{\\sin\\left(\\frac{n\\pi}{3}\\right) : n \\in \\mathbb{N}\\right\\}$?",
            "type": "mcq",
            "options": [
              "$3$",
              "$4$",
              "$6$",
              "Infinitos"
            ],
            "correctAnswer": 0,
            "hints": [
              "Calcula $\\sin(n\\pi/3)$ para $n = 0, 1, 2, 3, 4, 5, 6$."
            ],
            "explanation": "Solo toma los valores $\\{-\\frac{\\sqrt{3}}{2}, 0, \\frac{\\sqrt{3}}{2}\\}$, es decir, $3$ elementos."
          },
          {
            "id": "ex-1-9",
            "tier": 4,
            "question": "**[Nivel Universitario]** Determina el cardinal del conjunto $M = \\left\\{\\sin\\left(\\frac{n\\pi}{4}\\right) + \\cos\\left(\\frac{n\\pi}{4}\\right) : n \\in \\mathbb{N}\\right\\}$:",
            "type": "mcq",
            "options": [
              "$4$",
              "$5$",
              "$8$",
              "$3$"
            ],
            "correctAnswer": 1,
            "hints": [
              "Evalúa para $n = 0, 1, 2, 3, 4, 5, 6, 7$ y elimina los valores repetidos."
            ],
            "explanation": "Los valores posibles son $1, \\sqrt{2}, 1, 0, -1, -\\sqrt{2}, -1, 0$. El conjunto es $\\{-\\sqrt{2}, -1, 0, 1, \\sqrt{2}\\}$ ($5$ elementos)."
          },
          {
            "id": "ex-1-10",
            "tier": 4,
            "question": "**[Nivel Universitario]** Sean $A = \\{x \\in \\mathbb{R} : x^2 - 5x + 6 \\le 0\\}$ y $B = \\{x \\in \\mathbb{R} : |x - 1| < 2\\}$. Halla el conjunto diferencia $A \\setminus B$:",
            "type": "mcq",
            "options": [
              "$\\emptyset$",
              "$\\{3\\}$",
              "$[2, 3)$",
              "$(-1, 2)$"
            ],
            "correctAnswer": 1,
            "hints": [
              "$A = [2, 3]$ y $B = (-1, 3)$. Observa qué ocurre con el extremo $x = 3$."
            ],
            "explanation": "Todos los puntos de $[2, 3)$ están en $B = (-1, 3)$, pero $3 \\in A$ y $3 \\notin B$. Por lo tanto $A \\setminus B = \\{3\\}$."
          }
        ]
      },
      {
        "id": "combinatoria-conteo",
        "title": "1.5 Combinatoria y Técnicas de Conteo",
        "subtitle": "Principio multiplicativo, permutaciones, combinaciones y sistema binario (IMERL)",
        "theory": {
          "concept": "En la PI FING aparecen problemas de conteo sin calculadora: ¿importa el orden?, ¿se pueden repetir elementos? Si el orden importa y hay repetición (matrículas, códigos, binario) usas el principio multiplicativo $n^k$; si importa el orden sin repetición, variaciones/permutaciones; si NO importa el orden (elegir un comité o subconjunto), combinaciones $\\binom{n}{k}$.",
          "formulas": [
            {
              "label": "Permutaciones y Variaciones",
              "latex": "P_n = n!, \\qquad V_n^k = \\frac{n!}{(n-k)!}"
            },
            {
              "label": "Combinaciones (Sin orden)",
              "latex": "\\binom{n}{k} = \\frac{n!}{k!(n-k)!}"
            }
          ],
          "tips": "Pregúntate siempre: '¿Si intercambio dos elementos elegidos obtengo un resultado distinto?'. Si SÍ, importa el orden; si NO, usa combinaciones.",
          "pitfall": "Multiplicar o dividir por $k!$ al revés, o confundir 'al menos uno' (que suele resolverse mejor restando del total el caso complementario 'ninguno')."
        },
        "workedExamples": [
          {
            "problem": "¿Cuántas matrículas distintas se pueden formar con 3 letras (de 26) seguidas de 4 dígitos (del 0 al 9), permitiendo repetición?",
            "steps": [
              "Para cada una de las 3 letras hay 26 opciones: $26 \\times 26 \\times 26 = 26^3$.",
              "Para cada uno de los 4 dígitos hay 10 opciones: $10^4$.",
              "Por principio multiplicativo, el total es $26^3 \\cdot 10^4$."
            ],
            "finalAnswer": "$26^3 \\cdot 10^4$"
          }
        ],
        "exercises": [
          {
            "id": "ex-1-comb-1",
            "question": "¿Cuántas banderas de 3 franjas horizontales de **colores distintos** se pueden armar si disponemos de 5 colores?",
            "type": "mcq",
            "options": [
              "60",
              "125",
              "10",
              "15"
            ],
            "correctAnswer": 0,
            "hints": [
              "Aquí el orden de las franjas SÍ importa (arriba, medio, abajo) y NO se repiten colores.",
              "Primera franja: 5 opciones; segunda: 4; tercera: 3."
            ],
            "explanation": "Por principio multiplicativo sin repetición: $5 \\times 4 \\times 3 = 60$ banderas distintas.",
            "tier": 1
          },
          {
            "id": "ex-1-comb-2",
            "question": "De un grupo de 6 estudiantes se quiere elegir una comisión de 2 representantes (sin cargos diferenciados). ¿De cuántas formas se puede elegir?",
            "type": "mcq",
            "options": [
              "15",
              "30",
              "12",
              "36"
            ],
            "correctAnswer": 0,
            "hints": [
              "Como no hay cargos, elegir {Ana, Luis} es lo mismo que {Luis, Ana}: NO importa el orden.",
              "Calcula $\\binom{6}{2} = \\frac{6 \\cdot 5}{2 \\cdot 1}$."
            ],
            "explanation": "Son combinaciones de 6 tomados de a 2: $\\binom{6}{2} = \\frac{6 \\times 5}{2} = 15$.",
            "tier": 1
          },
          {
            "id": "ex-1-comb-4",
            "tier": 1,
            "question": "Se quiere colorear una bandera de 3 franjas usando 4 colores (amarillo, verde, rojo, azul), **permitiendo repetir colores**. ¿De cuántas formas puede hacerse?",
            "type": "mcq",
            "options": [
              "$12$",
              "$24$",
              "$64$",
              "$16$"
            ],
            "correctAnswer": 2,
            "hints": [
              "Cada una de las 3 franjas tiene $4$ opciones independientes."
            ],
            "explanation": "$4 \\times 4 \\times 4 = 4^3 = 64$."
          },
          {
            "id": "ex-1-comb-3",
            "question": "¿Cuántos números binarios (compuestos solo por dígitos $0$ y $1$) de exactamente 5 bits existen en total?",
            "type": "mcq",
            "options": [
              "32",
              "10",
              "25",
              "16"
            ],
            "correctAnswer": 0,
            "hints": [
              "Cada una de las 5 posiciones puede tomar 2 valores ($0$ o $1$)."
            ],
            "explanation": "$2 \\times 2 \\times 2 \\times 2 \\times 2 = 2^5 = 32$ secuencias binarias posibles.",
            "tier": 2
          },
          {
            "id": "ex-1-comb-5",
            "tier": 2,
            "question": "Con los mismos 4 colores y 3 franjas, ¿cuántas banderas existen si las **franjas contiguas deben tener colores distintos**?",
            "type": "mcq",
            "options": [
              "$24$",
              "$36$",
              "$48$",
              "$64$"
            ],
            "correctAnswer": 1,
            "hints": [
              "1.ª franja: 4 opciones; 2.ª: 3 opciones; 3.ª: solo debe ser distinta de la 2.ª (3 opciones)."
            ],
            "explanation": "$4 \\times 3 \\times 3 = 36$."
          },
          {
            "id": "ex-1-comb-6",
            "tier": 2,
            "question": "Con 4 colores y 3 franjas, ¿cuántas banderas tienen la **primera y la última franja de colores diferentes**?",
            "type": "mcq",
            "options": [
              "$48$",
              "$36$",
              "$24$",
              "$12$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Elige primero la 1.ª (4 opciones), luego la última (3 opciones, distinta de la 1.ª), y la del medio es libre (4 opciones)."
            ],
            "explanation": "$4 \\times 3 \\times 4 = 48$."
          },
          {
            "id": "ex-1-comb-7",
            "tier": 3,
            "question": "Una matrícula consta de 3 letras y 4 dígitos (con repetición). ¿Cuántas matrículas tienen **solo vocales** (5 opciones) y **dígitos pares** ($0,2,4,6,8$)?",
            "type": "mcq",
            "options": [
              "$5^7$",
              "$5^3 \\cdot 4^4$",
              "$3^5 \\cdot 4^5$",
              "$5! \\cdot 4!$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Hay 5 vocales y 5 dígitos pares ($0,2,4,6,8$)."
            ],
            "explanation": "$5^3 \\cdot 5^4 = 5^7$ matrículas posibles."
          },
          {
            "id": "ex-1-comb-8",
            "tier": 3,
            "question": "¿Cuántos números binarios de 6 bits existen si el **primer dígito es $1$** y los **últimos $2$ son ceros**?",
            "type": "mcq",
            "options": [
              "$6$",
              "$8$",
              "$16$",
              "$32$"
            ],
            "correctAnswer": 1,
            "hints": [
              "Quedan $6 - 3 = 3$ bits libres, cada uno con 2 opciones ($0$ o $1$)."
            ],
            "explanation": "$2^3 = 8$ números binarios."
          },
          {
            "id": "ex-1-comb-9",
            "tier": 4,
            "question": "**[Nivel Universitario]** ¿Cuántas manos de $5$ cartas de una baraja de $52$ contienen **exactamente $3$ ases**?",
            "type": "mcq",
            "options": [
              "$\\binom{4}{3} \\cdot \\binom{48}{2}$",
              "$\\binom{4}{3} + \\binom{48}{2}$",
              "$4^3 \\cdot 48^2$",
              "$\\binom{52}{3}$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Elige $3$ ases entre los $4$ disponibles y completa las $2$ cartas restantes entre las $48$ que no son ases."
            ],
            "explanation": "Por principio multiplicativo con combinaciones: $\\binom{4}{3}\\binom{48}{2} = 4 \\cdot 1128 = 4512$."
          },
          {
            "id": "ex-1-comb-10",
            "tier": 4,
            "question": "**[Nivel Universitario]** ¿Cuántos subconjuntos de un conjunto de $6$ elementos tienen **al menos $2$ elementos**?",
            "type": "mcq",
            "options": [
              "$57$",
              "$58$",
              "$63$",
              "$15$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Calcula el total de subconjuntos ($2^6$) y resta los que tienen $0$ o $1$ elemento."
            ],
            "explanation": "$2^6 - \\binom{6}{0} - \\binom{6}{1} = 64 - 1 - 6 = 57$."
          }
        ]
      }
    ]
  },
  {
    "id": "etapa-2",
    "title": "NIVEL 2: Lógica y Razonamiento",
    "macroPillar": "Razonamiento",
    "badgeClass": "badge-nivel-1",
    "color": "#F59E0B",
    "description": "Proposiciones, cuantificadores, implicación necesaria/suficiente, contrarrecíproca, contraejemplos e Inducción Completa.",
    "books": [
      "Repartido Oficial PI FING (Lógica e Inducción)"
    ],
    "topics": [
      {
        "id": "logica-demostraciones",
        "title": "2.1 - 2.6 Lógica, Cuantificadores e Inducción Completa",
        "subtitle": "Negación de cuantificadores, implicación contrarrecíproca, contraejemplo e inducción completa",
        "theory": {
          "concept": "La implicación $P \\implies Q$ es lógicamente equivalente a su contrarrecíproca $\\neg Q \\implies \\neg P$. Al negar cuantificadores, el universal ($\\forall$, 'todos') cambia a existencial ($\\exists$, 'algún') y viceversa: $\\neg(\\forall x, P(x)) \\equiv \\exists x : \\neg P(x)$ y $\\neg(\\exists x : P(x)) \\equiv \\forall x, \\neg P(x)$. Para refutar $\\forall x, P(x)$ basta un único contraejemplo.",
          "formulas": [
            {
              "label": "Equivalencia Contrarrecíproca",
              "latex": "(P \\implies Q) \\iff (\\neg Q \\implies \\neg P)"
            },
            {
              "label": "Negación de Cuantificadores",
              "latex": "\\neg(\\forall x, P(x)) \\equiv \\exists x : \\neg P(x), \\quad \\neg(\\exists x : P(x)) \\equiv \\forall x, \\neg P(x)"
            },
            {
              "label": "Negación de Desigualdades",
              "latex": "\\neg(x > 0) \\equiv (x \\le 0), \\quad \\neg(x \\le 1) \\equiv (x > 1)"
            }
          ],
          "tips": "En inducción completa, verifica explícitamente el Paso Base ($n=1$) antes de usar la Hipótesis Inductiva. Al negar 'Todos los domingos cocino pasta', la negación NO es 'Ningún domingo', sino 'Algún domingo no cocino pasta'.",
          "pitfall": "Confundir la implicación recíproca ($Q \\implies P$) o la inversa ($\\neg P \\implies \\neg Q$) con la contrarrecíproca ($\\neg Q \\implies \\neg P$), o olvidar invertir el signo de igualdad al negar $x > 0$ (su negación es $x \\le 0$, no $x < 0$)."
        },
        "workedExamples": [
          {
            "problem": "Niega la proposición: 'Todos los fines de semana voy a ver algún deporte' y determina el cuantificador correcto para $(x+1)^2 = x^2 + 1$ en $\\mathbb{R}$.",
            "steps": [
              "La frase tiene forma $\\forall \\text{ fin de semana}, \\exists \\text{ deporte}$.",
              "Al negar: 'Existe al menos un fin de semana en el que NO voy a ver ningún deporte'.",
              "Para $(x+1)^2 = x^2 + 1$: solo se cumple si $2x = 0 \\iff x = 0$, no para todo $x$. Por tanto es $\\exists x \\in \\mathbb{R}$."
            ],
            "finalAnswer": "Negación: 'Algún fin de semana no voy a ver ningún deporte'; Cuantificador: $\\exists x \\in \\mathbb{R}$"
          },
          {
            "problem": "Demuestra por inducción que $\\sum_{k=1}^n (2k-1) = n^2$.",
            "steps": [
              "Paso base ($n=1$): $S_1 = 1 = 1^2$.",
              "Hipótesis ($n=h$): $S_h = h^2$.",
              "Tesis ($n=h+1$): $S_{h+1} = h^2 + (2(h+1)-1) = h^2 + 2h + 1 = (h+1)^2$."
            ],
            "finalAnswer": "$S_n = n^2$"
          }
        ],
        "exercises": [
          {
            "id": "ex-2-1",
            "question": "¿Cuál es la proposición **contrarrecíproca** a: 'Si $f$ es derivable en $x_0$, entonces $f$ es continua en $x_0$'?",
            "type": "mcq",
            "options": [
              "Si $f$ no es continua en $x_0$, entonces $f$ no es derivable en $x_0$.",
              "Si $f$ es continua en $x_0$, entonces $f$ es derivable en $x_0$.",
              "Si $f$ no es derivable en $x_0$, entonces $f$ no es continua en $x_0$.",
              "Una función es derivable si y solo si es continua."
            ],
            "correctAnswer": 0,
            "hints": [
              "La contrarrecíproca de $P \\implies Q$ es $\\neg Q \\implies \\neg P$."
            ],
            "explanation": "La contrarrecíproca niega e invierte el condicional: $\\neg \\text{Continua} \\implies \\neg \\text{Derivable}$.",
            "tier": 1
          },
          {
            "id": "ex-2-2",
            "question": "¿Cuál es la negación lógica correcta de la frase: *'Algún jueves del año no voy a jugar al fútbol'*?",
            "type": "mcq",
            "options": [
              "Ningún jueves del año voy a jugar al fútbol.",
              "Todos los jueves del año voy a jugar al fútbol.",
              "Algún jueves del año voy a jugar al fútbol.",
              "Todos los jueves del año no voy a jugar al fútbol."
            ],
            "correctAnswer": 1,
            "hints": [
              "La frase equivale a $\\exists j : \\neg P(j)$. Al negar, $\\neg(\\exists j : \\neg P(j)) \\equiv \\forall j, P(j)$."
            ],
            "explanation": "Negar 'existe un jueves en que NO juego' equivale a afirmar 'todos los jueves del año SÍ voy a jugar al fútbol'.",
            "tier": 1
          },
          {
            "id": "ex-2-6",
            "tier": 1,
            "question": "¿Cuál es la negación de la frase: *'Todos los domingos cocino pasta'*?",
            "type": "mcq",
            "options": [
              "Ningún domingo cocino pasta.",
              "Algún domingo no cocino pasta.",
              "Todos los domingos no cocino pasta.",
              "Algún domingo cocino pasta."
            ],
            "correctAnswer": 1,
            "hints": [
              "Negar 'para todo $d$' equivale a 'existe algún $d$ tal que no...'."
            ],
            "explanation": "La negación de $\\forall d, P(d)$ es $\\exists d : \\neg P(d)$, es decir: 'Algún domingo no cocino pasta'."
          },
          {
            "id": "ex-2-7",
            "tier": 1,
            "question": "Si $\\mathcal{P}$ es la proposición '$x \\le 1$' en $\\mathbb{R}$, ¿cuál es su negación $\\neg \\mathcal{P}$?",
            "type": "mcq",
            "options": [
              "$x < 1$",
              "$x \\ge 1$",
              "$x > 1$",
              "$x \\neq 1$"
            ],
            "correctAnswer": 2,
            "hints": [
              "Si un número real NO es menor o igual que $1$, entonces es estrictamente mayor que $1$."
            ],
            "explanation": "$\\neg(x \\le 1) \\equiv (x > 1)$."
          },
          {
            "id": "ex-2-3",
            "question": "¿Qué cuantificador hace **verdadera** en $\\mathbb{R}$ la proposición: '$\\_\\_\\, a, b, c \\in \\mathbb{R},\\; a(b - c) + b(c - a) + c(a - b) = 0$'?",
            "type": "mcq",
            "options": [
              "Ningún cuantificador la hace verdadera.",
              "Solo $\\exists$ (existe al menos una terna).",
              "$\\forall$ (para todo $a, b, c \\in \\mathbb{R}$).",
              "Solo para $a = b = c = 0$."
            ],
            "correctAnswer": 2,
            "hints": [
              "Desarrolla los paréntesis: $ab - ac + bc - ba + ca - cb$."
            ],
            "explanation": "Al expandir todos los términos se cancelan dos a dos dando $0$ idénticamente, por lo que vale para todo ($\forall$) $a, b, c \\in \\mathbb{R}$.",
            "tier": 2
          },
          {
            "id": "ex-2-4",
            "question": "Si $\\mathcal{P}$ es la proposición '$x > 0 \\land x \\le 1$' (es decir, $0 < x \\le 1$), ¿cuál es su negación $\\neg \\mathcal{P}$ en $\\mathbb{R}$?",
            "type": "mcq",
            "options": [
              "$x < 0 \\land x > 1$",
              "$x \\le 0 \\lor x > 1$",
              "$x \\le 0 \\land x > 1$",
              "$x < 0 \\lor x \\ge 1$"
            ],
            "correctAnswer": 1,
            "hints": [
              "Aplica De Morgan: $\\neg(A \\land B) \\equiv \\neg A \\lor \\neg B$, y recuerda incluir el borde en $\\neg(x > 0)$."
            ],
            "explanation": "$\\neg(x > 0) \\equiv x \\le 0$ y $\\neg(x \\le 1) \\equiv x > 1$. Con De Morgan la conjunción pasa a disyunción: $x \\le 0 \\lor x > 1$.",
            "tier": 2
          },
          {
            "id": "ex-2-8",
            "tier": 2,
            "question": "Escribe el **contrarrecíproco** de: *'Si $x > 0$ entonces $x + 4 > 0$'*:",
            "type": "mcq",
            "options": [
              "Si $x + 4 \\le 0$ entonces $x \\le 0$.",
              "Si $x \\le 0$ entonces $x + 4 \\le 0$.",
              "Si $x + 4 > 0$ entonces $x > 0$.",
              "Si $x + 4 < 0$ entonces $x < 0$."
            ],
            "correctAnswer": 0,
            "hints": [
              "Invierte y niega: $\\neg(x+4 > 0) \\implies \\neg(x > 0)$."
            ],
            "explanation": "El contrarrecíproco es 'Si $x + 4 \\le 0$ entonces $x \\le 0$'."
          },
          {
            "id": "ex-2-9",
            "tier": 3,
            "question": "¿Qué cuantificador hace **verdadera** en $\\mathbb{R}$ la proposición: '$\\_\\_\\, x \\in \\mathbb{R},\\; x^3 - 2x^2 + 1 = 0$'? ",
            "type": "mcq",
            "options": [
              "$\\forall$ (para todo)",
              "$\\exists$ (existe al menos un)",
              "Ninguno, nunca es cero",
              "Solo $\\exists!$ (existe un único)"
            ],
            "correctAnswer": 1,
            "hints": [
              "Prueba si $x = 1$ cumple la ecuación, y también si $x = 0$ la cumple."
            ],
            "explanation": "Para $x = 1$ se cumple ($1 - 2 + 1 = 0$), pero para $x = 0$ no ($1 \\neq 0$). Además tiene más de una raíz real, por lo que el cuantificador verdadero es $\\exists$."
          },
          {
            "id": "ex-2-5",
            "tier": 4,
            "question": "**[Nivel Universitario]** Demuestra por Inducción Completa que $7^n - 2^n$ es divisible por $5$ para todo $n \\in \\mathbb{N}$. En el paso inductivo ($n = h + 1$), ¿qué reescritura permite aplicar directamente la hipótesis $7^h - 2^h = 5k$?",
            "type": "mcq",
            "options": [
              "$7^{h+1} - 2^{h+1} = 7(7^h - 2^h) + 5 \\cdot 2^h$",
              "$7^{h+1} - 2^{h+1} = (7 - 2)(7^h - 2^h)$",
              "$7^{h+1} - 2^{h+1} = 7 \\cdot 7^h - 2 \\cdot 2^h = 5(7^h - 2^h)$",
              "$7^{h+1} - 2^{h+1} = 2(7^h - 2^h) + 7 \\cdot 2^h$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Escribe $7^{h+1} - 2^{h+1} = 7\\cdot 7^h - 2\\cdot 2^h$ y suma y resta $7 \\cdot 2^h$."
            ],
            "explanation": "$7\\cdot 7^h - 7\\cdot 2^h + 7\\cdot 2^h - 2\\cdot 2^h = 7(7^h - 2^h) + 5\\cdot 2^h = 7(5k) + 5\\cdot 2^h = 5(7k + 2^h)$, que es múltiplo de $5$."
          },
          {
            "id": "ex-2-10",
            "tier": 4,
            "question": "**[Nivel Universitario]** En la demostración por inducción de la **Desigualdad de Bernoulli** $(1+x)^n \\ge 1 + nx$ (para $x > -1$, $n \\in \\mathbb{N}$), tras suponer $(1+x)^h \\ge 1 + hx$, ¿por qué $(1+x)^{h+1} \\ge 1 + (h+1)x$?",
            "type": "mcq",
            "options": [
              "Porque $(1+hx)(1+x) = 1 + (h+1)x + hx^2$ y el término $hx^2 \\ge 0$.",
              "Porque $(1+x) > 1$ para todo $x > -1$.",
              "Porque $hx^2$ siempre es negativo y se cancela.",
              "Porque $(1+x)^{h+1} = 1 + x^{h+1}$."
            ],
            "correctAnswer": 0,
            "hints": [
              "Multiplica ambos lados de la hipótesis por $(1+x) > 0$ y expande $(1+hx)(1+x)$."
            ],
            "explanation": "Como $1 + x > 0$, multiplicar conserva la desigualdad: $(1+x)^{h+1} \\ge (1+hx)(1+x) = 1 + (h+1)x + hx^2 \\ge 1 + (h+1)x$ pues $hx^2 \\ge 0$."
          }
        ]
      }
    ]
  },
  {
    "id": "etapa-3",
    "title": "NIVEL 3: Álgebra y Ecuaciones",
    "macroPillar": "Modelos & Álgebra",
    "badgeClass": "badge-nivel-2",
    "color": "#6366F1",
    "description": "Ecuaciones, inecuaciones racionales, valor absoluto |x-a|<r, sistemas lineales y regiones en R^2.",
    "books": [
      "Repartido Oficial PI FING (Inecuaciones y Sistemas)"
    ],
    "topics": [
      {
        "id": "inecuaciones-valor-absoluto",
        "title": "3.1 - 3.6 Inecuaciones Racionales, Valor Absoluto y Regiones",
        "subtitle": "Tabla de signos, $|x-a|<r$, sistemas 2x2/3x3 y regiones planas",
        "theory": {
          "concept": "Para inecuaciones racionales, traslada todo a un miembro para obtener la forma $N(x)/D(x) \\le 0$ y construye la tabla de signos. Las raíces del denominador son puntos de discontinuidad que nunca pertenecen a la solución.",
          "formulas": [
            {
              "label": "Inecuaciones con Valor Absoluto",
              "latex": "|x - a| < r \\iff a - r < x < a + r"
            }
          ],
          "tips": "Multiplicar inecuaciones por expresiones con variable sin conocer su signo invalida la desigualdad.",
          "pitfall": "Incluir las raíces del denominador como corchetes cerrados en el conjunto solución."
        },
        "workedExamples": [
          {
            "problem": "Resuelve $|2x - 1| < 5$.",
            "steps": [
              "$-5 < 2x - 1 < 5$.",
              "Sumamos 1: $-4 < 2x < 6$.",
              "Dividimos entre 2: $-2 < x < 3$."
            ],
            "finalAnswer": "$(-2, 3)$"
          }
        ],
        "exercises": [
          {
            "id": "ex-3-1",
            "question": "Resuelve la inecuación racional: $$\\frac{x - 3}{x + 2} \\le 1$$",
            "type": "mcq",
            "mathValidation": { "type": "inequality", "expected": "(-2, +inf)" },
            "options": [
              "$(-2, +\\infty)$",
              "$(-\\infty, -2)$",
              "$[-2, 3]$",
              "$\\mathbb{R} \\setminus \\{-2\\}$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Resta 1: $\\frac{x - 3 - (x + 2)}{x + 2} \\le 0 \\implies \\frac{-5}{x + 2} \\le 0$."
            ],
            "explanation": "Como el numerador es $-5 < 0$, se requiere $x + 2 > 0 \\iff x > -2$.",
            "tier": 1
          },
          {
            "id": "ex-3-2",
            "question": "Resuelve la inecuación con valor absoluto: $|3x - 6| \\ge 9$",
            "type": "mcq",
            "mathValidation": { "type": "inequality", "expected": "(-inf, -1] U [5, +inf)" },
            "options": [
              "$(-\\infty, -1] \\cup [5, +\\infty)$",
              "$[-1, 5]$",
              "$(-\\infty, -1) \\cup (5, +\\infty)$",
              "$[5, +\\infty)$"
            ],
            "correctAnswer": 0,
            "hints": [
              "$|A| \\ge k \\iff A \\ge k \\text{ o } A \\le -k$.",
              "Resuelve $3x - 6 \\ge 9$ y $3x - 6 \\le -9$."
            ],
            "explanation": "$3x - 6 \\ge 9 \\implies x \\ge 5$, y $3x - 6 \\le -9 \\implies 3x \\le -3 \\implies x \\le -1$.",
            "tier": 1
          },
          {
            "id": "ex-3-3",
            "tier": 1,
            "question": "Resuelve la inecuación lineal: $4 - 3x \\ge 6$",
            "type": "mcq",
            "options": [
              "$x \\le -\\frac{2}{3}$",
              "$x \\ge -\\frac{2}{3}$",
              "$x \\le \\frac{2}{3}$",
              "$x \\ge 2$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Al dividir entre $-3$, recuerda invertir el sentido de la desigualdad."
            ],
            "explanation": "$-3x \\ge 2 \\iff x \\le -\\frac{2}{3}$."
          },
          {
            "id": "ex-3-4",
            "tier": 1,
            "question": "Resuelve la desigualdad con valor absoluto: $|x| < 3$",
            "type": "mcq",
            "mathValidation": { "type": "inequality", "expected": "(-3, 3)" },
            "options": [
              "$(-3, 3)$",
              "$[-3, 3]$",
              "$(-\\infty, -3) \\cup (3, +\\infty)$",
              "$(0, 3)$"
            ],
            "correctAnswer": 0,
            "hints": [
              "$|x| < r \\iff -r < x < r$."
            ],
            "explanation": "La distancia al origen es menor que $3$, es decir, $x \\in (-3, 3)$."
          },
          {
            "id": "ex-3-5",
            "tier": 2,
            "question": "Determina el conjunto solución de la doble desigualdad: $0 \\le 1 - x < 1$",
            "type": "mcq",
            "options": [
              "$(0, 1]$",
              "$[0, 1)$",
              "$[-1, 0)$",
              "$[0, 1]$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Resta $1$ en los tres miembros: $-1 \\le -x < 0$, y luego multiplica por $-1$ invirtiendo los signos."
            ],
            "explanation": "$-1 \\le -x < 0 \\iff 0 < x \\le 1$, es decir $x \\in (0, 1]$."
          },
          {
            "id": "ex-3-6",
            "tier": 2,
            "question": "Resuelve la inecuación racional: $$\\frac{2 - x}{1 + x} \\le 0$$",
            "type": "mcq",
            "options": [
              "$(-\\infty, -1) \\cup [2, +\\infty)$",
              "$[-1, 2]$",
              "$(-1, 2]$",
              "$(-\\infty, -1] \\cup [2, +\\infty)$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Estudia el signo de $(2-x)$ y $(1+x)$. Recuerda que $x = -1$ anula el denominador y nunca puede incluirse."
            ],
            "explanation": "La fracción es $\\le 0$ fuera de $(-1, 2]$, excluyendo $-1$: $(-\\infty, -1) \\cup [2, +\\infty)$."
          },
          {
            "id": "ex-3-7",
            "tier": 3,
            "question": "Resuelve la inecuación polinómica: $$x(x - 1)(x - 2)(x - 3) < 0$$",
            "type": "mcq",
            "options": [
              "$(0, 1) \\cup (2, 3)$",
              "$(-\\infty, 0) \\cup (1, 2) \\cup (3, +\\infty)$",
              "$(0, 3)$",
              "$[0, 1] \\cup [2, 3]$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Las raíces son $0, 1, 2, 3$. Para $x > 3$ los 4 factores son positivos, y el signo alterna en cada raíz simple."
            ],
            "explanation": "Alternando signos desde $+\\infty$: $(+ )$ en $(3,+\\infty)$, $(-)$ en $(2,3)$, $(+)$ en $(1,2)$, $(-)$ en $(0,1)$. Solución: $(0,1) \\cup (2,3)$."
          },
          {
            "id": "ex-3-8",
            "tier": 3,
            "question": "Resuelve la inecuación racional: $$\\frac{1}{x} + \\frac{1}{x + 1} > 0$$",
            "type": "mcq",
            "options": [
              "$(-1, -\\frac{1}{2}) \\cup (0, +\\infty)$",
              "$(0, +\\infty)$",
              "$(-\\infty, -1) \\cup (0, +\\infty)$",
              "$(-1, 0)$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Lleva a común denominador: $\\frac{2x + 1}{x(x + 1)} > 0$ y estudia el signo."
            ],
            "explanation": "Las raíces críticas son $-1, -1/2, 0$. El cociente es positivo en $(-1, -1/2) \\cup (0, +\\infty)$."
          },
          {
            "id": "ex-3-9",
            "tier": 4,
            "question": "**[Nivel Universitario]** Determina el conjunto solución real de: $$\\sqrt{x^2 + 1} > 2x - 3$$",
            "type": "mcq",
            "options": [
              "$\\left(-\\infty,\\; \\frac{6 + 2\\sqrt{3}}{3}\\right)$",
              "$\\left(\\frac{6 - 2\\sqrt{3}}{3},\\; \\frac{6 + 2\\sqrt{3}}{3}\\right)$",
              "$\\left[\\frac{3}{2},\\; \\frac{6 + 2\\sqrt{3}}{3}\\right)$",
              "$\\mathbb{R}$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Separa en dos casos: si $2x - 3 < 0$ ($x < 3/2$), la raíz positiva siempre es mayor. Si $x \\ge 3/2$, eleva al cuadrado."
            ],
            "explanation": "Para $x < 3/2$ se cumple siempre. Para $x \\ge 3/2$: $x^2 + 1 > 4x^2 - 12x + 9 \\iff 3x^2 - 12x + 8 < 0$, válido hasta $\\frac{6 + 2\\sqrt{3}}{3}$. Uniendo ambos casos: $(-\\infty, \\frac{6+2\\sqrt{3}}{3})$."
          },
          {
            "id": "ex-3-10",
            "tier": 4,
            "question": "**[Nivel Universitario]** Resuelve la inecuación con doble valor absoluto: $$3|x| - |x - 2| > 2$$",
            "type": "mcq",
            "options": [
              "$(-\\infty, -2) \\cup (1, +\\infty)$",
              "$(1, +\\infty)$",
              "$(-\\infty, -1) \\cup (2, +\\infty)$",
              "$(-2, 1)$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Analiza por tramos según los ceros de los módulos ($x = 0$ y $x = 2$): $x < 0$, $0 \\le x < 2$ y $x \\ge 2$."
            ],
            "explanation": "En $x<0$: $-3x - (2-x) > 2 \\implies x < -2$. En $0 \\le x < 2$: $3x - (2-x) > 2 \\implies x > 1$. En $x \\ge 2$: $2x > 0$ (siempre). Unión: $(-\\infty, -2) \\cup (1, +\\infty)$."
          }
        ]
      },
      {
        "id": "sistemas-circunferencia",
        "title": "3.7 Sistemas Lineales y Ecuación de la Circunferencia",
        "subtitle": "Sistemas 2x2, rectas en el plano y circunferencias completando cuadrados",
        "theory": {
          "concept": "En la PI se evalúa tanto la resolución e interpretación geométrica de sistemas lineales $2\\times 2$ (rectas que se cortan, paralelas o coincidentes) como la ecuación de la circunferencia de centro $(h,k)$ y radio $r$.",
          "formulas": [
            {
              "label": "Ecuación Canónica de la Circunferencia",
              "latex": "(x - h)^2 + (y - k)^2 = r^2"
            },
            {
              "label": "Completar Cuadrados",
              "latex": "x^2 + bx = \\left(x + \\frac{b}{2}\\right)^2 - \\left(\\frac{b}{2}\\right)^2"
            }
          ],
          "tips": "Si te dan $x^2 + y^2 + Dx + Ey + F = 0$, agrupa las $x$ por un lado y las $y$ por otro, y completa cuadrados en ambas variables para leer el centro y el radio.",
          "pitfall": "Confundir los signos del centro: en $(x - 2)^2 + (y + 3)^2 = 16$, el centro es $(2, -3)$ (no $(-2, 3)$) y el radio es $\\sqrt{16} = 4$ (no $16$)."
        },
        "workedExamples": [
          {
            "problem": "Halla el centro y el radio de la circunferencia $x^2 + y^2 - 4x + 6y - 3 = 0$.",
            "steps": [
              "Agrupamos: $(x^2 - 4x) + (y^2 + 6y) = 3$.",
              "Completamos cuadrados: $(x - 2)^2 - 4 + (y + 3)^2 - 9 = 3$.",
              "Pasamos constantes: $(x - 2)^2 + (y + 3)^2 = 16 = 4^2$."
            ],
            "finalAnswer": "Centro $(2, -3)$, radio $r = 4$"
          }
        ],
        "exercises": [
          {
            "id": "ex-3-circ-1",
            "question": "¿Cuál es el centro $C$ y el radio $r$ de la circunferencia $x^2 + y^2 + 2x - 8y + 8 = 0$?",
            "type": "mcq",
            "options": [
              "$C = (-1, 4),\\ r = 3$",
              "$C = (1, -4),\\ r = 3$",
              "$C = (-1, 4),\\ r = 9$",
              "$C = (2, -8),\\ r = \\sqrt{8}$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Completa cuadrados: $(x^2 + 2x) = (x+1)^2 - 1$ y $(y^2 - 8y) = (y-4)^2 - 16$."
            ],
            "explanation": "$(x+1)^2 - 1 + (y-4)^2 - 16 + 8 = 0 \\implies (x+1)^2 + (y-4)^2 = 9 = 3^2$, por lo que $C=(-1,4)$ y $r=3$.",
            "tier": 1
          },
          {
            "id": "ex-3-sist-1",
            "question": "¿Para qué valor de $k$ el sistema $\\begin{cases} 2x + y = 5 \\\\ 4x + ky = 7 \\end{cases}$ **NO tiene solución** (rectas paralelas no coincidentes)?",
            "type": "mcq",
            "options": [
              "$k = 2$",
              "$k = -2$",
              "$k = 1$",
              "$k = 4$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Dos rectas son paralelas si sus coeficientes de $x$ e $y$ son proporcionales: $\\frac{4}{2} = \\frac{k}{1}$.",
              "Verifica que los términos independientes NO guarden la misma proporción ($\\frac{7}{5} \\neq 2$)."
            ],
            "explanation": "Si $k = 2$, la segunda ecuación tiene pendiente igual a la primera ($4x + 2y = 7$ vs $4x + 2y = 10$), lo cual es contradictorio ($7 \\neq 10$) y el sistema es incompatible.",
            "tier": 1
          },
          {
            "id": "ex-3-sist-2",
            "tier": 1,
            "question": "Resuelve el sistema lineal $\\begin{cases} x + y = 2 \\\\ x - y = 0 \\end{cases}$:",
            "type": "mcq",
            "options": [
              "$(1, 1)$",
              "$(2, 0)$",
              "$(0, 2)$",
              "$(-1, -1)$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Suma ambas ecuaciones directamente para eliminar $y$."
            ],
            "explanation": "$2x = 2 \\implies x = 1$, y sustituyendo en $x - y = 0$ resulta $y = 1$."
          },
          {
            "id": "ex-3-sist-3",
            "tier": 1,
            "question": "¿Cuál es la ecuación de la circunferencia centrada en el origen $(0,0)$ con radio $r = 5$?",
            "type": "mcq",
            "options": [
              "$x^2 + y^2 = 5$",
              "$x^2 + y^2 = 25$",
              "$(x-5)^2 + (y-5)^2 = 0$",
              "$x + y = 25$"
            ],
            "correctAnswer": 1,
            "hints": [
              "Usa $(x - h)^2 + (y - k)^2 = r^2$ con $h=0, k=0$ y $r=5$."
            ],
            "explanation": "$x^2 + y^2 = 5^2 = 25$."
          },
          {
            "id": "ex-3-sist-4",
            "tier": 2,
            "question": "Resuelve el sistema con coeficientes fraccionarios: $$\\begin{cases} \\frac{x}{2} + \\frac{2y}{3} = 2 \\\\ x - \\frac{y}{4} = 1 \\end{cases}$$",
            "type": "mcq",
            "options": [
              "$x = \\frac{28}{19},\\; y = \\frac{36}{19}$",
              "$x = 2,\\; y = 4$",
              "$x = \\frac{12}{19},\\; y = \\frac{18}{19}$",
              "$x = 1,\\; y = 0$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Despeja $x = 1 + \\frac{y}{4}$ de la segunda ecuación y sustitúyelo en la primera."
            ],
            "explanation": "$\\frac{1}{2} + \\frac{y}{8} + \\frac{2y}{3} = 2 \\implies \\frac{19y}{24} = \\frac{3}{2} \\implies y = \\frac{36}{19}$ y $x = 1 + \\frac{9}{19} = \\frac{28}{19}$."
          },
          {
            "id": "ex-3-circ-2",
            "tier": 2,
            "question": "Halla la ecuación de la circunferencia de centro $(2, -3)$ que es **tangente al eje de abscisas** (eje $X$):",
            "type": "mcq",
            "options": [
              "$(x - 2)^2 + (y + 3)^2 = 4$",
              "$(x - 2)^2 + (y + 3)^2 = 9$",
              "$(x + 2)^2 + (y - 3)^2 = 9$",
              "$(x - 2)^2 + (y + 3)^2 = 3$"
            ],
            "correctAnswer": 1,
            "hints": [
              "La distancia del centro $(2, -3)$ al eje $X$ ($y=0$) da el radio $r = |-3| = 3$."
            ],
            "explanation": "Con centro $(2,-3)$ y radio $r = 3$, la ecuación es $(x - 2)^2 + (y + 3)^2 = 9$."
          },
          {
            "id": "ex-3-semi-1",
            "tier": 3,
            "question": "¿Cuál de los siguientes puntos pertenece al semiplano definido por la inecuación $\\frac{x}{2} + \\frac{y}{3} \\ge 1$?",
            "type": "mcq",
            "options": [
              "$(0, 0)$",
              "$(1, 1)$",
              "$(2, 0)$",
              "$(0, 2)$"
            ],
            "correctAnswer": 2,
            "hints": [
              "Sustituye las coordenadas $(x, y)$ en $\\frac{x}{2} + \\frac{y}{3}$ y verifica cuál da $\\ge 1$."
            ],
            "explanation": "Para $(2,0)$: $\\frac{2}{2} + \\frac{0}{3} = 1 \\ge 1$ (verdadero). En los demás casos da $0$, $5/6$ y $2/3$, todos menores que $1$."
          },
          {
            "id": "ex-3-circ-3",
            "tier": 3,
            "question": "¿Para qué valor de $c$ la ecuación $x^2 + y^2 - 6x + 4y + c = 0$ representa una circunferencia de radio $r = 2$?",
            "type": "mcq",
            "options": [
              "$c = 9$",
              "$c = 4$",
              "$c = 13$",
              "$c = -4$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Completa cuadrados: $(x-3)^2 - 9 + (y+2)^2 - 4 + c = 0$."
            ],
            "explanation": "$(x-3)^2 + (y+2)^2 = 13 - c$. Para que $r^2 = 2^2 = 4$, debe ser $13 - c = 4 \\implies c = 9$."
          },
          {
            "id": "ex-3-sist-5",
            "tier": 4,
            "question": "**[Nivel Universitario]** Discute el sistema $\\begin{cases} ax + y = 1 \\\\ x + ay = 1 \\end{cases}$ según $a \\in \\mathbb{R}$. ¿Para qué valor de $a$ el sistema es **incompatible** (sin solución)?",
            "type": "mcq",
            "options": [
              "$a = 1$",
              "$a = -1$",
              "$a = 0$",
              "Para ningún $a$"
            ],
            "correctAnswer": 1,
            "hints": [
              "El determinante es $a^2 - 1$. Analiza por separado $a = 1$ y $a = -1$."
            ],
            "explanation": "Si $a = 1$, ambas ecuaciones son $x + y = 1$ (infinitas soluciones). Si $a = -1$, queda $-x+y=1$ y $x-y=1$, cuya suma da $0 = 2$ (incompatible)."
          },
          {
            "id": "ex-3-circ-4",
            "tier": 4,
            "question": "**[Nivel Universitario]** Halla los puntos de intersección de la recta $y = x$ con la circunferencia $(x - 1)^2 + (y - 1)^2 = 2$:",
            "type": "mcq",
            "options": [
              "$(0, 0)$ y $(2, 2)$",
              "$(1, 1)$ únicamente",
              "$(-1, -1)$ y $(1, 1)$",
              "No se intersecan"
            ],
            "correctAnswer": 0,
            "hints": [
              "Sustituye $y = x$ en la ecuación de la circunferencia: $2(x - 1)^2 = 2$."
            ],
            "explanation": "$(x - 1)^2 = 1 \\implies x - 1 = \\pm 1 \\implies x = 0$ o $x = 2$, dando $(0,0)$ y $(2,2)$."
          }
        ]
      }
    ]
  },
  {
    "id": "etapa-4",
    "title": "NIVEL 4: Funciones",
    "macroPillar": "Modelos & Álgebra",
    "badgeClass": "badge-nivel-2",
    "color": "#8B5CF6",
    "description": "Concepto de función, dominio real, composición f(g(x)), transformaciones gráficas, inyectividad e inversa f^-1(x).",
    "books": [
      "Precálculo Stewart Cap. 2 & 3"
    ],
    "topics": [
      {
        "id": "funciones-composicion-inversa",
        "title": "4.1 - 4.6 Dominio, Clasificación, Transformaciones e Inversa",
        "subtitle": "Inyectividad/sobreyectividad, composición $j \\circ k$, traslaciones gráficas e inversa",
        "theory": {
          "concept": "Una función $f: A \\to B$ queda definida por su regla, su dominio $A$ y su codominio $B$. Es **inyectiva** si $f(x_1)=f(x_2) \\implies x_1=x_2$, **sobreyectiva** si $\\text{Im}(f)=B$, y **biyectiva** si cumple ambas (condición necesaria y suficiente para admitir inversa $f^{-1}$). En composiciones $(j \\circ k)(x) = j(k(x))$, además de exigir $x \\in \\text{Dom}(k)$, debe cumplirse $k(x) \\in \\text{Dom}(j)$.",
          "formulas": [
            {
              "label": "Condición de Inversa",
              "latex": "f(f^{-1}(x)) = x \\quad \\text{y} \\quad f^{-1}(f(x)) = x"
            },
            {
              "label": "Transformaciones Gráficas",
              "latex": "f(x+c) \\text{ traslada } c \\text{ izq.}, \\quad f(x)+c \\text{ sube } c, \\quad f(-x) \\text{ refleja en } Y, \\quad -f(x) \\text{ refleja en } X"
            }
          ],
          "tips": "Un cambio de dominio o codominio cambia si la función es inyectiva o sobreyectiva (ej: $f(x)=x^2$ no es inyectiva en $\\mathbb{R}$, pero sí en $\\mathbb{R}^+ \\cup \\{0\\}$). En transformaciones horizontales $f(x+1)$, el gráfico se mueve hacia la *izquierda*, al revés del signo.",
          "pitfall": "Confundir la función inversa $f^{-1}(x)$ con la recíproca $\\frac{1}{f(x)}$, o calcular $(j \\circ k)(x)$ simplificando algebraicamente sin respetar el dominio original de $k$."
        },
        "workedExamples": [
          {
            "problem": "Sean $j: \\mathbb{R} \\setminus \\{-3\\} \\to \\mathbb{R}$, $j(x) = \\frac{x^2+x}{x+3}$ y $k: \\mathbb{R} \\setminus \\{0\\} \\to \\mathbb{R}$, $k(x) = \\frac{1}{x}$. Halla el dominio más amplio de $j \\circ k$.",
            "steps": [
              "Primero exigimos $x \\in \\text{Dom}(k) \\implies x \\neq 0$.",
              "Segundo exigimos $k(x) \\in \\text{Dom}(j) \\implies \\frac{1}{x} \\neq -3 \\implies x \\neq -\\frac{1}{3}$.",
              "Regla: $(j \\circ k)(x) = \\frac{(1/x)^2 + 1/x}{1/x + 3} = \\frac{1 + x}{x(1 + 3x)}$."
            ],
            "finalAnswer": "$\\text{Dom}(j \\circ k) = \\mathbb{R} \\setminus \\{0, -\\frac{1}{3}\\}$"
          },
          {
            "problem": "Halla la inversa de $f(x) = \\frac{3x + 1}{x - 2}$.",
            "steps": [
              "$y(x - 2) = 3x + 1 \\implies yx - 3x = 2y + 1$.",
              "$x(y - 3) = 2y + 1 \\implies x = \\frac{2y + 1}{y - 3}$.",
              "Resultado: $f^{-1}(x) = \\frac{2x + 1}{x - 3}$."
            ],
            "finalAnswer": "$f^{-1}(x) = \\frac{2x + 1}{x - 3}$"
          }
        ],
        "exercises": [
          {
            "id": "ex-4-1",
            "question": "Dada $f(x) = \\sqrt{x}$ y $g(x) = x^2 - 4$, halla el dominio de $(f \\circ g)(x)$:",
            "type": "mcq",
            "options": [
              "$(-\\infty, -2] \\cup [2, +\\infty)$",
              "$[-2, 2]$",
              "$[0, +\\infty)$",
              "$\\mathbb{R}$"
            ],
            "correctAnswer": 0,
            "hints": [
              "$(f \\circ g)(x) = \\sqrt{x^2 - 4}$. Condición: $x^2 - 4 \\ge 0$."
            ],
            "explanation": "$x^2 - 4 \\ge 0 \\iff (x-2)(x+2) \\ge 0 \\iff x \\in (-\\infty, -2] \\cup [2, +\\infty)$.",
            "tier": 1
          },
          {
            "id": "ex-4-2",
            "question": "Considera $h: \\mathbb{R}^+ \\cup \\{0\\} \\to \\mathbb{R}$ definida por $h(x) = x^2$. ¿Qué propiedades cumple?",
            "type": "mcq",
            "options": [
              "Es inyectiva y sobreyectiva (biyectiva).",
              "Es inyectiva, pero NO es sobreyectiva.",
              "No es inyectiva, pero sí sobreyectiva.",
              "No es ni inyectiva ni sobreyectiva."
            ],
            "correctAnswer": 1,
            "hints": [
              "El dominio restringido a $x \\ge 0$ evita que dos valores tengan el mismo cuadrado. ¿Pero qué pasa con los negativos del codominio $\\mathbb{R}$?"
            ],
            "explanation": "En $x \\ge 0$, $x_1^2 = x_2^2 \\implies x_1 = x_2$ (es inyectiva). Sin embargo, el codominio es todo $\\mathbb{R}$ y ningún $x$ tiene $x^2 = -1$, así que no es sobreyectiva.",
            "tier": 1
          },
          {
            "id": "ex-4-6",
            "tier": 1,
            "question": "Dada la función $g: \\mathbb{R} \\setminus \\{0, 2\\} \\to \\mathbb{R}$ definida por $g(x) = \\frac{(2x + 1)^2}{x^2 - 2x}$, calcula $g(1)$:",
            "type": "mcq",
            "options": [
              "$-9$",
              "$9$",
              "$-3$",
              "$3$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Sustituye $x = 1$ en el numerador y en el denominador."
            ],
            "explanation": "$g(1) = \\frac{(2(1)+1)^2}{1^2 - 2(1)} = \\frac{9}{-1} = -9$."
          },
          {
            "id": "ex-4-7",
            "tier": 1,
            "question": "Sean $f(x) = \\begin{cases} 2x + 1 & x \\le 0 \\\\ x - 1 & x > 0 \\end{cases}$ y $g(x) = \\begin{cases} x & x \\le 0 \\\\ 2x & x > 0 \\end{cases}$. Calcula $(f + g)(2)$:",
            "type": "mcq",
            "options": [
              "$5$",
              "$7$",
              "$3$",
              "$1$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Como $2 > 0$, evalúa $f(2)$ y $g(2)$ en sus segundas ramas."
            ],
            "explanation": "$f(2) = 2 - 1 = 1$ y $g(2) = 2(2) = 4$. Luego $(f+g)(2) = 1 + 4 = 5$."
          },
          {
            "id": "ex-4-3",
            "question": "Si el gráfico de $f(x)$ pasa por el punto $(2, 5)$, ¿por qué punto pasa necesariamente el gráfico de $r(x) = -f(-x)$?",
            "type": "mcq",
            "options": [
              "$(-2, 5)$",
              "$(2, -5)$",
              "$(-2, -5)$",
              "$(5, 2)$"
            ],
            "correctAnswer": 2,
            "hints": [
              "Evalúa $r(-2) = -f(-(-2)) = -f(2)$."
            ],
            "explanation": "Como $f(2) = 5$, al evaluar $r$ en $x = -2$ obtenemos $r(-2) = -f(2) = -5$. El gráfico se refleja respecto a ambos ejes (simetría central respecto al origen).",
            "tier": 2
          },
          {
            "id": "ex-4-4",
            "question": "Sea $k(x) = \\begin{cases} -5 & \\text{si } x = 1 \\\\ x^2 - 1 & \\text{si } x \\neq 1 \\end{cases}$. ¿Cuál es el valor de $k(1) + \\lim_{x \\to 1} k(x)$?",
            "type": "mcq",
            "options": [
              "$-5$",
              "$0$",
              "$-10$",
              "$-4$"
            ],
            "correctAnswer": 0,
            "hints": [
              "$k(1)$ usa la rama $x = 1$, mientras que el límite cuando $x \\to 1$ usa la rama $x \\neq 1$."
            ],
            "explanation": "$k(1) = -5$ y $\\lim_{x \\to 1} (x^2 - 1) = 0$, por lo tanto $k(1) + \\lim_{x \\to 1} k(x) = -5 + 0 = -5$.",
            "tier": 2
          },
          {
            "id": "ex-4-8",
            "tier": 2,
            "question": "¿Cuál de las siguientes definiciones de la regla $x \\mapsto x^2$ es **biyectiva** (inyectiva y sobreyectiva)?",
            "type": "mcq",
            "options": [
              "$f: \\mathbb{R} \\to \\mathbb{R}$",
              "$g: \\mathbb{R} \\to \\mathbb{R}^+ \\cup \\{0\\}$",
              "$h: \\mathbb{R}^+ \\cup \\{0\\} \\to \\mathbb{R}$",
              "$i: \\mathbb{R}^+ \\cup \\{0\\} \\to \\mathbb{R}^+ \\cup \\{0\\}$"
            ],
            "correctAnswer": 3,
            "hints": [
              "Restringir el dominio a $x \\ge 0$ da inyectividad; restringir el codominio a $y \\ge 0$ da sobreyectividad."
            ],
            "explanation": "Solo $i: \\mathbb{R}^+ \\cup \\{0\\} \\to \\mathbb{R}^+ \\cup \\{0\\}$ es a la vez inyectiva y sobreyectiva."
          },
          {
            "id": "ex-4-9",
            "tier": 3,
            "question": "Dadas $f(x) = |2x + 1|$ y $g(x) = x^2 + x + 1$, determina $(f \\circ g)(x)$:",
            "type": "mcq",
            "options": [
              "$|2x^2 + 2x + 3|$",
              "$|2x + 1|^2 + |2x + 1| + 1$",
              "$2x^2 + 2x + 2$",
              "$|2x^2 + x + 2|$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Sustituye $x$ por $g(x)$ dentro de $f(x) = |2(\\cdot) + 1|$."
            ],
            "explanation": "$f(g(x)) = |2(x^2 + x + 1) + 1| = |2x^2 + 2x + 3|$."
          },
          {
            "id": "ex-4-5",
            "tier": 4,
            "question": "**[Nivel Universitario]** Sean $j: \\mathbb{R} \\setminus \\{-3\\} \\to \\mathbb{R}$, $j(x) = \\frac{x^2+x}{x+3}$ y $k: \\mathbb{R} \\setminus \\{0\\} \\to \\mathbb{R}$, $k(x) = \\frac{1}{x}$. ¿Cuál es la regla simplificada y el dominio máximo de $(k \\circ j)(x)$?",
            "type": "mcq",
            "options": [
              "$\\frac{x+3}{x(x+1)}$ con dominio $\\mathbb{R} \\setminus \\{-3, -1, 0\\}$",
              "$\\frac{x+3}{x(x+1)}$ con dominio $\\mathbb{R} \\setminus \\{-1, 0\\}$",
              "$\\frac{x^2+x}{x+3}$ con dominio $\\mathbb{R} \\setminus \\{-3\\}$",
              "$\\frac{x+3}{x^2+x}$ con dominio $\\mathbb{R} \\setminus \\{0\\}$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Exige $x \\in \\text{Dom}(j)$ ($x \\neq -3$) y además $j(x) \\neq 0$ (es decir, $x^2 + x \\neq 0$)."
            ],
            "explanation": "Para $(k \\circ j)(x) = \\frac{1}{j(x)} = \\frac{x+3}{x(x+1)}$, debemos excluir $x = -3$ (dominio de $j$) y las raíces de $x^2+x=0$ ($x=0$ y $x=-1$, pues anulan el denominador de $k$)."
          },
          {
            "id": "ex-4-10",
            "tier": 4,
            "question": "**[Nivel Universitario]** Para $f: \\mathbb{R} \\setminus \\{2\\} \\to \\mathbb{R} \\setminus \\{3\\}$ dada por $f(x) = \\frac{3x + 1}{x - 2}$, determina su función inversa $f^{-1}$ y su dominio:",
            "type": "mcq",
            "options": [
              "$f^{-1}(x) = \\frac{2x + 1}{x - 3}$ con dominio $\\mathbb{R} \\setminus \\{3\\}$",
              "$f^{-1}(x) = \\frac{x - 2}{3x + 1}$ con dominio $\\mathbb{R} \\setminus \\{-1/3\\}$",
              "$f^{-1}(x) = \\frac{2x - 1}{x + 3}$ con dominio $\\mathbb{R} \\setminus \\{-3\\}$",
              "$f^{-1}(x) = \\frac{3x + 1}{x - 2}$ con dominio $\\mathbb{R} \\setminus \\{2\\}$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Despeja $x$ de $y = \\frac{3x+1}{x-2}$: $yx - 2y = 3x + 1 \\implies x(y-3) = 2y + 1$."
            ],
            "explanation": "$f^{-1}(x) = \\frac{2x + 1}{x - 3}$, cuyo dominio es el codominio/imagen de $f$: $\\mathbb{R} \\setminus \\{3\\}$."
          }
        ]
      }
    ]
  },
  {
    "id": "etapa-5",
    "title": "NIVEL 5: Trigonometría",
    "macroPillar": "Herramientas & Cálculo",
    "badgeClass": "badge-nivel-3",
    "color": "#06B6D4",
    "description": "Razones trigonométricas, circunferencia goniométrica, identidades fundamental y pitagórica, ecuaciones y funciones trigonométricas.",
    "books": [
      "Repartido Oficial PI FING (Trigonometría)",
      "Precálculo Stewart Cap. 5, 6 & 7"
    ],
    "topics": [
      {
        "id": "trigonometria-fundamentos",
        "title": "5.1 - 5.5 Circunferencia, Gráficas $a\\sin(kx)$ y Ecuaciones",
        "subtitle": "Circunferencia unitaria, amplitud/período, $\\sin^2 x + \\cos^2 x = 1$ y ecuaciones en $[0, 2\\pi)$",
        "theory": {
          "concept": "La circunferencia goniométrica define $\\sin(x)$ en el eje $Y$ y $\\cos(x)$ en el eje $X$. Para graficar $y = a\\sin(kx)$ o $y = a\\cos(kx)$, el parámetro $a$ escala la **amplitud** ($|a|$) y $k$ modifica el **período** ($T = \\frac{2\\pi}{|k|}$): al igualar $kx$ a los ángulos notables $0, \\pi/2, \\pi, 3\\pi/2, 2\\pi$ se obtienen al instante los puntos clave del gráfico.",
          "formulas": [
            {
              "label": "Identidad Pitagórica Fundamental",
              "latex": "\\sin^2(x) + \\cos^2(x) = 1"
            },
            {
              "label": "Amplitud y Período",
              "latex": "y = a\\sin(kx) \\implies \\text{Amplitud} = |a|, \\quad \\text{Período } T = \\frac{2\\pi}{|k|}"
            },
            {
              "label": "Ángulo Doble",
              "latex": "\\sin(2x) = 2\\sin(x)\\cos(x), \\quad \\cos(2x) = \\cos^2(x) - \\sin^2(x)"
            }
          ],
          "tips": "Para construir rápidamente la tabla de $y = 3\\sin(\\pi x)$, primero fija $\\pi x \\in \\{0, \\pi/2, \\pi, 3\\pi/2, 2\\pi\\}$ y luego despeja $x \\in \\{0, 1/2, 1, 3/2, 2\\}$.",
          "pitfall": "Creer que multiplicar el argumento por $k > 1$ (ej. $\\sin(2x)$) alarga el período; en realidad lo **divide** entre $k$, comprimiendo la onda horizontalmente."
        },
        "workedExamples": [
          {
            "problem": "Determina amplitud, período y el primer máximo positivo de $y = 2\\sin\\left(\\frac{\\pi x}{2}\\right)$.",
            "steps": [
              "Amplitud: $|a| = 2$, por lo que la imagen es $[-2, 2]$.",
              "Período: $T = \\frac{2\\pi}{\\pi/2} = 4$.",
              "Primer máximo positivo cuando $\\frac{\\pi x}{2} = \\frac{\\pi}{2} \\implies x = 1$, con $y = 2$."
            ],
            "finalAnswer": "Amplitud $2$, Período $4$, máximo en $(1, 2)$"
          },
          {
            "problem": "Resuelve $2\\sin^2(x) - \\sin(x) - 1 = 0$ en $[0, 2\\pi)$.",
            "steps": [
              "Hacemos $u = \\sin(x) \\implies 2u^2 - u - 1 = 0$.",
              "Raíces: $u_1 = 1$ y $u_2 = -1/2$.",
              "Para $\\sin(x) = 1 \\implies x = \\pi/2$.",
              "Para $\\sin(x) = -1/2 \\implies x = 7\\pi/6, 11\\pi/6$."
            ],
            "finalAnswer": "$\\{\\frac{\\pi}{2}, \\frac{7\\pi}{6}, \\frac{11\\pi}{6}\\}$"
          }
        ],
        "exercises": [
          {
            "id": "ex-5-1",
            "question": "Resuelve en $[0, 2\\pi)$ la ecuación: $$2\\cos^2(x) - 1 = 0$$",
            "type": "mcq",
            "options": [
              "$x = \\frac{\\pi}{4}, \\frac{3\\pi}{4}, \\frac{5\\pi}{4}, \\frac{7\\pi}{4}$",
              "$x = \\frac{\\pi}{3}, \\frac{2\\pi}{3}$",
              "$x = 0, \\pi$",
              "$x = \\frac{\\pi}{6}, \\frac{5\\pi}{6}$"
            ],
            "correctAnswer": 0,
            "hints": [
              "$\\cos^2(x) = 1/2 \\implies \\cos(x) = \\pm \\frac{\\sqrt{2}}{2}$."
            ],
            "explanation": "Abarca los ángulos notables con coseno $\\pm \\sqrt{2}/2$ en los 4 cuadrantes.",
            "tier": 1
          },
          {
            "id": "ex-5-2",
            "question": "¿Cuál es la amplitud y el período de la función $y = 3\\sin(\\pi x)$?",
            "type": "mcq",
            "options": [
              "Amplitud $3$, período $2\\pi$",
              "Amplitud $\\pi$, período $3$",
              "Amplitud $3$, período $2$",
              "Amplitud $3$, período $\\frac{1}{2}$"
            ],
            "correctAnswer": 2,
            "hints": [
              "Usa $T = \\frac{2\\pi}{|k|}$ con $k = \\pi$."
            ],
            "explanation": "El coeficiente $a = 3$ da amplitud $3$ y $k = \\pi$ da período $T = \\frac{2\\pi}{\\pi} = 2$.",
            "tier": 1
          },
          {
            "id": "ex-5-5",
            "tier": 1,
            "question": "Calcula el valor exacto de $\\sin\\left(\\frac{\\pi}{6}\\right) + \\cos\\left(\\frac{\\pi}{3}\\right)$:",
            "type": "mcq",
            "options": [
              "$1$",
              "$\\frac{\\sqrt{3}}{2}$",
              "$\\frac{1}{2}$",
              "$\\sqrt{2}$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Recuerda que $\\sin(\\pi/6) = 1/2$ y $\\cos(\\pi/3) = 1/2$."
            ],
            "explanation": "$\\frac{1}{2} + \\frac{1}{2} = 1$."
          },
          {
            "id": "ex-5-6",
            "tier": 1,
            "question": "¿Cuál es la amplitud y el período de $y = 2\\cos(\\pi x)$?",
            "type": "mcq",
            "options": [
              "Amplitud $2$, período $2$",
              "Amplitud $2$, período $2\\pi$",
              "Amplitud $\\pi$, período $2$",
              "Amplitud $1$, período $\\pi$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Amplitud $= |a| = 2$; período $T = \\frac{2\\pi}{|k|} = \\frac{2\\pi}{\\pi}$."
            ],
            "explanation": "Amplitud $2$ y período $T = \\frac{2\\pi}{\\pi} = 2$."
          },
          {
            "id": "ex-5-3",
            "question": "¿Cuántos elementos distintos tiene el conjunto $A = \\left\\{ \\sin\\left(\\frac{n\\pi}{4}\\right) : n \\in \\mathbb{N} \\right\\}$?",
            "type": "mcq",
            "options": [
              "Infinitos",
              "8",
              "5",
              "4"
            ],
            "correctAnswer": 2,
            "hints": [
              "Calcula $\\sin(n\\pi/4)$ para $n=1,2,3,4,5,6,7,8$ y elimina repetidos."
            ],
            "explanation": "Los valores posibles son $\\frac{\\sqrt{2}}{2}, 1, 0, -\\frac{\\sqrt{2}}{2}, -1$. Al ser un conjunto, los repetidos no se cuentan: tiene exactamente 5 elementos.",
            "tier": 2
          },
          {
            "id": "ex-5-7",
            "tier": 2,
            "question": "¿Cuál es la primera raíz positiva ($x > 0$) de la función $y = 2\\sin\\left(\\frac{\\pi x}{2}\\right)$?",
            "type": "mcq",
            "options": [
              "$x = 1$",
              "$x = 2$",
              "$x = \\pi$",
              "$x = 4$"
            ],
            "correctAnswer": 1,
            "hints": [
              "El seno se anula cuando su argumento vale $\\pi$: $\\frac{\\pi x}{2} = \\pi$."
            ],
            "explanation": "$\\frac{\\pi x}{2} = \\pi \\implies x = 2$."
          },
          {
            "id": "ex-5-8",
            "tier": 2,
            "question": "Si $\\sin(\\alpha) = \\frac{3}{5}$ y $\\alpha \\in \\left(\\frac{\\pi}{2}, \\pi\\right)$ (segundo cuadrante), ¿cuánto vale $\\cos(\\alpha)$?",
            "type": "mcq",
            "options": [
              "$\\frac{4}{5}$",
              "$-\\frac{4}{5}$",
              "$-\\frac{3}{5}$",
              "$\\frac{16}{25}$"
            ],
            "correctAnswer": 1,
            "hints": [
              "Usa $\\cos^2(\\alpha) = 1 - \\sin^2(\\alpha)$ y ten en cuenta que en el 2.º cuadrante el coseno es negativo."
            ],
            "explanation": "$\\cos^2(\\alpha) = 1 - \\frac{9}{25} = \\frac{16}{25}$. Como $\\alpha \\in (\\pi/2, \\pi)$, $\\cos(\\alpha) = -\\frac{4}{5}$."
          },
          {
            "id": "ex-5-9",
            "tier": 3,
            "question": "¿Cuántas soluciones tiene la ecuación $\\sin(2x) = \\cos(x)$ en el intervalo $[0, 2\\pi)$?",
            "type": "mcq",
            "options": [
              "$2$",
              "$3$",
              "$4$",
              "$1$"
            ],
            "correctAnswer": 2,
            "hints": [
              "Usa $\\sin(2x) = 2\\sin(x)\\cos(x)$ y factoriza $\\cos(x)(2\\sin(x) - 1) = 0$ sin dividir entre $\\cos(x)$."
            ],
            "explanation": "$\\cos(x) = 0 \\implies x = \\frac{\\pi}{2}, \\frac{3\\pi}{2}$, y $\\sin(x) = \\frac{1}{2} \\implies x = \\frac{\\pi}{6}, \\frac{5\\pi}{6}$. En total son $4$ soluciones."
          },
          {
            "id": "ex-5-4",
            "tier": 4,
            "question": "**[Nivel Universitario]** Determina el conjunto imagen de $f(x) = \\sin^2(x) + 2\\cos(x)$ en $\\mathbb{R}$:",
            "type": "mcq",
            "options": [
              "$[-2, 2]$",
              "$[-2, 3]$",
              "$[-1, 3]$",
              "$[0, 3]$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Usa $\\sin^2(x) = 1 - \\cos^2(x)$ y completa cuadrados en $u = \\cos(x) \\in [-1, 1]$."
            ],
            "explanation": "$f(x) = 1 - u^2 + 2u = 2 - (u - 1)^2$ con $u \\in [-1, 1]$. El máximo se alcanza en $u = 1$ ($f = 2$) y el mínimo en $u = -1$ ($f = -2$). La imagen exacta es $[-2, 2]$."
          },
          {
            "id": "ex-5-10",
            "tier": 4,
            "question": "**[Nivel Universitario]** Resuelve en $[0, 2\\pi)$ la ecuación: $$\\cos(2x) + \\cos(x) = 0$$",
            "type": "mcq",
            "options": [
              "$\\left\\{\\frac{\\pi}{3},\\; \\pi,\\; \\frac{5\\pi}{3}\\right\\}$",
              "$\\left\\{0,\\; \\frac{\\pi}{3},\\; \\frac{5\\pi}{3}\\right\\}$",
              "$\\left\\{\\frac{\\pi}{6},\\; \\pi,\\; \\frac{11\\pi}{6}\\right\\}$",
              "$\\left\\{\\frac{\\pi}{2},\\; \\frac{3\\pi}{2}\\right\\}$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Reemplaza $\\cos(2x) = 2\\cos^2(x) - 1$ para obtener una cuadrática en $u = \\cos(x)$."
            ],
            "explanation": "$2u^2 + u - 1 = 0 \\implies (2u - 1)(u + 1) = 0$, luego $\\cos(x) = \\frac{1}{2}$ ($x = \\frac{\\pi}{3}, \\frac{5\\pi}{3}$) o $\\cos(x) = -1$ ($x = \\pi$)."
          }
        ]
      }
    ]
  },
  {
    "id": "etapa-6",
    "title": "NIVEL 6: Límites",
    "macroPillar": "Herramientas & Cálculo",
    "badgeClass": "badge-nivel-3",
    "color": "#3B82F6",
    "description": "Concepto intuitivo, sustitución directa, indeterminaciones 0/0 e inf/inf, racionalización, límites infinitos y trigonométricos.",
    "books": [
      "Cálculo I FING / Stewart Cap. 2"
    ],
    "topics": [
      {
        "id": "limites-indeterminaciones",
        "title": "6.1 - 6.8 Límites Finitos, Laterales, al Infinito y Trigonométricos",
        "subtitle": "Indeterminaciones $0/0$, $\\infty-\\infty$, límites laterales con valor absoluto y acotados",
        "theory": {
          "concept": "Un límite $\\lim_{x \\to a} f(x)$ existe si y solo si ambos límites laterales existen y son iguales. En indeterminaciones $0/0$ se factoriza o racionaliza; en $\\infty - \\infty$ con raíces cuadradas se multiplica por el conjugado; y si un factor tiende a $0$ multiplicado por una función acotada (como $\\sin(1/x)$), el límite es $0$ por el Teorema del Emparedado.",
          "formulas": [
            {
              "label": "Límite Trigonométrico Notable",
              "latex": "\\lim_{x \\to 0} \\frac{\\sin(x)}{x} = 1, \\quad \\lim_{x \\to 0} \\frac{1 - \\cos(x)}{x^2} = \\frac{1}{2}"
            },
            {
              "label": "Cero por Acotado",
              "latex": "\\lim_{x \\to 0} x \\sin\\left(\\frac{1}{x}\\right) = 0 \\quad (\\text{pues } |\\sin(1/x)| \\le 1)"
            }
          ],
          "tips": "En $\\lim_{x \\to +\\infty} (\\log(x+1) - \\log(x))$, usa propiedades de logaritmos para escribirlo como $\\log\\left(\\frac{x+1}{x}\\right) \\to \\log(1) = 0$.",
          "pitfall": "Creer que $\\lim_{x \\to 3} \\frac{|x-3|}{x-3}$ existe (en realidad por derecha da $1$ y por izquierda $-1$, así que no existe), o afirmar que $\\lim_{x \\to +\\infty} \\sqrt{x^4 - x^3} - \\sqrt{x^4 + 15x^2}$ es $0$ sin racionalizar."
        },
        "workedExamples": [
          {
            "problem": "Calcula $\\lim_{x \\to +\\infty} \\left(\\sqrt{x^2 + x - 1} - x\\right)$.",
            "steps": [
              "Multiplicamos y dividimos por el conjugado $\\sqrt{x^2 + x - 1} + x$.",
              "Numerador: $(x^2 + x - 1) - x^2 = x - 1$.",
              "Dividimos numerador y denominador por $x$ (con $x > 0$): $\\frac{1 - 1/x}{\\sqrt{1 + 1/x - 1/x^2} + 1} \\to \\frac{1}{1+1} = \\frac{1}{2}$."
            ],
            "finalAnswer": "$\\frac{1}{2}$"
          },
          {
            "problem": "Calcula $\\lim_{x \\to 0} \\frac{1 - \\cos(x)}{x^2}$.",
            "steps": [
              "Multiplicamos por $(1 + \\cos x)$: $\\frac{1 - \\cos^2 x}{x^2(1 + \\cos x)} = \\frac{\\sin^2 x}{x^2(1 + \\cos x)}$.",
              "Como $\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$, resulta $1^2 \\cdot \\frac{1}{1 + 1} = \\frac{1}{2}$."
            ],
            "finalAnswer": "$\\frac{1}{2}$"
          }
        ],
        "exercises": [
          {
            "id": "ex-6-1",
            "question": "Calcula el límite indeterminado: $$\\lim_{x \\to 3} \\frac{x^2 - 9}{x^2 - 5x + 6}$$",
            "type": "mcq",
            "options": [
              "$6$",
              "$3$",
              "$0$",
              "$+\\infty$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Factoriza: $\\frac{(x-3)(x+3)}{(x-3)(x-2)} = \\frac{x+3}{x-2}$."
            ],
            "explanation": "Evaluando en $x=3$: $\\frac{3+3}{3-2} = 6$.",
            "tier": 1
          },
          {
            "id": "ex-6-2",
            "question": "¿Cuál es el valor de $\\lim_{x \\to +\\infty} \\left(\\sqrt{x + 1} - \\sqrt{x}\\right)$?",
            "type": "mcq",
            "options": [
              "$1$",
              "$\\frac{1}{2}$",
              "$0$",
              "No existe"
            ],
            "correctAnswer": 2,
            "hints": [
              "Multiplica y divide por el conjugado $(\\sqrt{x+1} + \\sqrt{x})$."
            ],
            "explanation": "Al racionalizar queda $\\frac{(x+1)-x}{\\sqrt{x+1}+\\sqrt{x}} = \\frac{1}{\\sqrt{x+1}+\\sqrt{x}} \\to 0$ cuando $x \\to +\\infty$.",
            "tier": 1
          },
          {
            "id": "ex-6-6",
            "tier": 1,
            "question": "Calcula por sustitución directa el límite: $$\\lim_{x \\to 1} (x^4 + x^3 + x^2 + x + 1)$$",
            "type": "mcq",
            "options": [
              "$5$",
              "$4$",
              "$1$",
              "$0$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Es un polinomio continuo: basta evaluar directamente en $x = 1$."
            ],
            "explanation": "$1 + 1 + 1 + 1 + 1 = 5$."
          },
          {
            "id": "ex-6-7",
            "tier": 1,
            "question": "Calcula el límite simplificando factores comunes: $$\\lim_{x \\to 0} \\frac{x^4 - 2x^3}{x^3 - x^2}$$",
            "type": "mcq",
            "options": [
              "$2$",
              "$0$",
              "$-2$",
              "No existe"
            ],
            "correctAnswer": 1,
            "hints": [
              "Saca factor común $x^2$ arriba y abajo: $\\frac{x^2(x^2 - 2x)}{x^2(x - 1)}$."
            ],
            "explanation": "Para $x \\neq 0$ queda $\\frac{x^2 - 2x}{x - 1}$, que al evaluar en $x = 0$ da $\\frac{0}{-1} = 0$."
          },
          {
            "id": "ex-6-3",
            "question": "Determina la existencia y el valor de $\\lim_{x \\to 3} \\frac{|x - 3|}{x - 3}$:",
            "type": "mcq",
            "options": [
              "Vale $1$",
              "Vale $0$",
              "No existe porque los límites laterales son $1$ y $-1$",
              "Vale $-1$"
            ],
            "correctAnswer": 2,
            "hints": [
              "Analiza por separado $x > 3$ (donde $|x-3| = x-3$) y $x < 3$ (donde $|x-3| = -(x-3)$)."
            ],
            "explanation": "Por derecha el cociente vale $1$, y por izquierda vale $-1$. Al ser distintos, el límite no existe.",
            "tier": 2
          },
          {
            "id": "ex-6-4",
            "question": "Calcula $\\lim_{x \\to +\\infty} (\\log(2x) - \\log(x))$:",
            "type": "mcq",
            "options": [
              "$0$",
              "$\\log(2)$",
              "$+\\infty$",
              "$2$"
            ],
            "correctAnswer": 1,
            "hints": [
              "Recuerda que $\\log(A) - \\log(B) = \\log(A/B)$."
            ],
            "explanation": "$\\log(2x) - \\log(x) = \\log\\left(\\frac{2x}{x}\\right) = \\log(2)$ para todo $x > 0$.",
            "tier": 2
          },
          {
            "id": "ex-6-8",
            "tier": 2,
            "question": "Calcula el límite con radicales: $$\\lim_{x \\to 1} \\frac{\\sqrt{x} - x}{x - 1}$$",
            "type": "mcq",
            "options": [
              "$0$",
              "$-\\frac{1}{2}$",
              "$\\frac{1}{2}$",
              "$-1$"
            ],
            "correctAnswer": 1,
            "hints": [
              "Factoriza el numerador como $\\sqrt{x}(1 - \\sqrt{x})$ y el denominador como $(\\sqrt{x} - 1)(\\sqrt{x} + 1)$."
            ],
            "explanation": "$\\frac{-\\sqrt{x}(\\sqrt{x}-1)}{(\\sqrt{x}-1)(\\sqrt{x}+1)} = \\frac{-\\sqrt{x}}{\\sqrt{x}+1} \\to -\\frac{1}{2}$ cuando $x \\to 1$."
          },
          {
            "id": "ex-6-9",
            "tier": 3,
            "question": "Calcula el límite al infinito racionalizando: $$\\lim_{x \\to +\\infty} \\left(\\sqrt{x^2 + x - 1} - x\\right)$$",
            "type": "mcq",
            "options": [
              "$0$",
              "$1$",
              "$\\frac{1}{2}$",
              "$+\\infty$"
            ],
            "correctAnswer": 2,
            "hints": [
              "Multiplica y divide por $\\sqrt{x^2 + x - 1} + x$ y divide numerador y denominador por $x$."
            ],
            "explanation": "$\\frac{x - 1}{\\sqrt{x^2+x-1}+x} = \\frac{1 - 1/x}{\\sqrt{1 + 1/x - 1/x^2} + 1} \\to \\frac{1}{2}$."
          },
          {
            "id": "ex-6-5",
            "tier": 4,
            "question": "**[Nivel Universitario]** Calcula el límite al infinito del Material IMERL: $$\\lim_{x \\to +\\infty} \\left(\\sqrt{x^4 - x^3 + 1} - \\sqrt{x^4 + 15x^2 - 5}\\right)$$",
            "type": "mcq",
            "options": [
              "$0$",
              "$-\\frac{1}{2}$",
              "$-\\infty$",
              "$+\\infty$"
            ],
            "correctAnswer": 2,
            "hints": [
              "Multiplica y divide por el conjugado $(\\sqrt{x^4-x^3+1} + \\sqrt{x^4+15x^2-5})$. El numerador queda de grado $3$ ($-x^3 - 15x^2 + 6$) y el denominador de grado $2$ ($\\sim 2x^2$)."
            ],
            "explanation": "Al racionalizar: $\\frac{-x^3 - 15x^2 + 6}{\\sqrt{x^4 - x^3 + 1} + \\sqrt{x^4 + 15x^2 - 5}}$. Dividiendo por $x^2$, el numerador tiende a $-\\infty$ ($-x$) y el denominador tiende a $2$, por lo que el límite es $-\\infty$."
          },
          {
            "id": "ex-6-10",
            "tier": 4,
            "question": "**[Nivel Universitario]** Para cualquier $n \\in \\mathbb{N}^+$ y $a \\in \\mathbb{R}$, ¿cuál es el valor de $$\\lim_{x \\to a} \\frac{x^n - a^n}{x - a}$$?",
            "type": "mcq",
            "options": [
              "$n a^{n-1}$",
              "$a^n$",
              "$n a^n$",
              "$0$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Factoriza $x^n - a^n = (x - a)(x^{n-1} + x^{n-2}a + \\dots + a^{n-1})$."
            ],
            "explanation": "Al cancelar $(x-a)$ quedan $n$ sumandos iguales a $a^{n-1}$ cuando $x \\to a$, dando $n a^{n-1}$ (que coincide con la derivada de $x^n$ en $a$)."
          }
        ]
      }
    ]
  },
  {
    "id": "etapa-7",
    "title": "NIVEL 7: Continuidad",
    "macroPillar": "Herramientas & Cálculo",
    "badgeClass": "badge-nivel-4",
    "color": "#10B981",
    "description": "Continuidad en un punto y en un intervalo, funciones por partes, puntos de empalme, parámetros k y Teorema de Bolzano.",
    "books": [
      "Cálculo I FING Cap. 2"
    ],
    "topics": [
      {
        "id": "continuidad-empalmes",
        "title": "7.1 - 7.4 Continuidad, Acotación, Máximos y Teoremas",
        "subtitle": "Puntos de empalme con parámetros $a, b$, acotación en intervalos abiertos/cerrados y Bolzano",
        "theory": {
          "concept": "Una función es continua en $x_0$ si $\\lim_{x \\to x_0^-} f(x) = \\lim_{x \\to x_0^+} f(x) = f(x_0)$. Además, estar **acotada** no implica alcanzar máximo o mínimo: en un intervalo abierto $(a,b)$ o con discontinuidades, una función acotada puede no alcanzar su supremo o ínfimo (el Teorema de Weierstrass requiere que sea continua en un intervalo **cerrado y acotado** $[a,b]$).",
          "formulas": [
            {
              "label": "Condición de Continuidad",
              "latex": "\\lim_{x \\to x_0^-} f(x) = \\lim_{x \\to x_0^+} f(x) = f(x_0)"
            },
            {
              "label": "Teorema de Bolzano",
              "latex": "f \\in C([a,b]) \\land f(a)\\cdot f(b) < 0 \\implies \\exists c \\in (a,b) : f(c) = 0"
            }
          ],
          "tips": "Para estudiar máximos/mínimos de $f(x) = \\frac{x^2-1}{x^2+1}$ en $\\mathbb{R}$, observa su límite en $\\pm\\infty$ (vale $1$) y compáralo con sus valores interiores: nunca llega a $1$ aunque esté acotada superiormente por $1$.",
          "pitfall": "Suponer que toda función acotada tiene máximo y mínimo, o estudiar solo uno de los puntos de empalme en funciones partidas de tres ramas."
        },
        "workedExamples": [
          {
            "problem": "Halla $a, b \\in \\mathbb{R}$ para que $f(x) = \\begin{cases} \\sin(\\pi x) & x < 1 \\\\ ax + b & 1 \\le x \\le 2 \\\\ x^2 & x > 2 \\end{cases}$ sea continua en $\\mathbb{R}$.",
            "steps": [
              "Empalme en $x=1$: $\\lim_{x\\to 1^-} \\sin(\\pi x) = \\sin(\\pi) = 0$, y $f(1) = a + b \\implies a + b = 0$.",
              "Empalme en $x=2$: $f(2) = 2a + b$, y $\\lim_{x\\to 2^+} x^2 = 4 \\implies 2a + b = 4$.",
              "Restando ambas ecuaciones: $a = 4$, y por lo tanto $b = -4$."
            ],
            "finalAnswer": "$a = 4, \\; b = -4$"
          },
          {
            "problem": "Halla $a$ para que $g(x) = \\begin{cases} ax + 2 & x \\le 2 \\\\ x^2 - a & x > 2 \\end{cases}$ sea continua en $x = 2$.",
            "steps": [
              "Límite por izquierda y valor: $g(2) = 2a + 2$.",
              "Límite por derecha: $4 - a$.",
              "Igualamos: $2a + 2 = 4 - a \\implies 3a = 2 \\implies a = 2/3$."
            ],
            "finalAnswer": "$a = 2/3$"
          }
        ],
        "exercises": [
          {
            "id": "ex-7-1",
            "question": "Halla el parámetro $a$ para que $g(x) = \\begin{cases} ax + 2 & x \\le 2 \\\\ x^2 - a & x > 2 \\end{cases}$ sea continua en todo $\\mathbb{R}$:",
            "type": "mcq",
            "options": [
              "$a = \\frac{2}{3}$",
              "$a = 1$",
              "$a = 2$",
              "$a = 0$"
            ],
            "correctAnswer": 0,
            "hints": [
              "$2a + 2 = 4 - a \\implies 3a = 2$."
            ],
            "explanation": "$a = 2/3$ garantiza la coincidencia de los límites laterales en $x=2$.",
            "tier": 1
          },
          {
            "id": "ex-7-2",
            "question": "Considera $f(x) = x^2$ en el intervalo abierto $(-1, 1)$. ¿Cuál de las siguientes afirmaciones es correcta?",
            "type": "mcq",
            "options": [
              "Alcanza máximo y mínimo en $(-1, 1)$.",
              "Está acotada, alcanza mínimo en $x=0$, pero NO alcanza máximo.",
              "No está acotada superiormente.",
              "Alcanza máximo en $x=1$, pero no alcanza mínimo."
            ],
            "correctAnswer": 1,
            "hints": [
              "En $(-1, 1)$, $0 \\le x^2 < 1$. ¿Pertenece $1$ o $-1$ al intervalo?"
            ],
            "explanation": "$f(0)=0$ es el mínimo absoluto. En cambio, $x^2$ se acerca a $1$ sin alcanzarlo porque los extremos $-1$ y $1$ no pertenecen al intervalo abierto.",
            "tier": 1
          },
          {
            "id": "ex-7-5",
            "tier": 1,
            "question": "¿En qué valor de $x \\in \\mathbb{R}$ presenta una discontinuidad la función racional $f(x) = \\frac{x + 1}{x - 3}$?",
            "type": "mcq",
            "options": [
              "$x = -1$",
              "$x = 3$",
              "$x = 0$",
              "Es continua en todo $\\mathbb{R}$"
            ],
            "correctAnswer": 1,
            "hints": [
              "Las funciones racionales son continuas en todo su dominio; busca dónde se anula el denominador."
            ],
            "explanation": "En $x = 3$ se anula el denominador y la función no está definida."
          },
          {
            "id": "ex-7-6",
            "tier": 1,
            "question": "Dada la función escalón $f(x) = \\begin{cases} -1 & \\text{si } x \\le 0 \\\\ 0 & \\text{si } x > 0 \\end{cases}$, ¿qué ocurre en $x = 0$?",
            "type": "mcq",
            "options": [
              "Es continua porque $f(0) = -1$.",
              "Tiene discontinuidad de salto porque $\\lim_{x\\to 0^-} f(x) = -1$ y $\\lim_{x\\to 0^+} f(x) = 0$.",
              "Tiene discontinuidad evitable.",
              "No existe $f(0)$."
            ],
            "correctAnswer": 1,
            "hints": [
              "Compara el límite por izquierda ($x < 0$) con el límite por derecha ($x > 0$)."
            ],
            "explanation": "Los límites laterales existen pero son distintos ($-1 \\neq 0$), por lo que presenta un salto en $x = 0$."
          },
          {
            "id": "ex-7-3",
            "question": "¿Cuál es la condición para que $f(x) = \\begin{cases} \\log(x + 1) & x > 0 \\\\ (x + a)^2 & x \\le 0 \\end{cases}$ sea continua en $x = 0$?",
            "type": "mcq",
            "options": [
              "$a = 1$",
              "$a = 0$",
              "$a = -1$",
              "No existe ningún $a$ real"
            ],
            "correctAnswer": 1,
            "hints": [
              "Evalúa $\\lim_{x\\to 0^+} \\log(x+1) = \\log(1) = 0$ e iguálalo a $f(0) = a^2$."
            ],
            "explanation": "Por la derecha tiende a $\\log(1) = 0$. Igualando $a^2 = 0$ se obtiene únicamente $a = 0$.",
            "tier": 2
          },
          {
            "id": "ex-7-7",
            "tier": 2,
            "question": "Considera $f(x) = x^2$ en el intervalo $[0, +\\infty)$. ¿Qué afirmación sobre acotación y extremos es verdadera?",
            "type": "mcq",
            "options": [
              "Está acotada inferiormente, alcanza mínimo en $x = 0$ y NO está acotada superiormente.",
              "Está acotada superior e inferiormente.",
              "No alcanza mínimo en $[0, +\\infty)$.",
              "Alcanza máximo en $+\\infty$."
            ],
            "correctAnswer": 0,
            "hints": [
              "En $[0, +\\infty)$, $x^2 \\ge 0$ siempre, pero crece sin tope cuando $x \\to +\\infty$."
            ],
            "explanation": "Su mínimo absoluto es $f(0) = 0$, pero no tiene cota superior."
          },
          {
            "id": "ex-7-8",
            "tier": 2,
            "question": "¿Por qué el **Teorema de Bolzano** garantiza que $f(x) = x^3 + x - 1$ tiene al menos una raíz en $(0, 1)$?",
            "type": "mcq",
            "options": [
              "Porque $f$ es continua en $[0, 1]$, $f(0) = -1 < 0$ y $f(1) = 1 > 0$.",
              "Porque $f(0) + f(1) = 0$.",
              "Porque es un polinomio de grado 3 y siempre tiene 3 raíces reales.",
              "Porque $f'(x) > 0$ en $(0, 1)$."
            ],
            "correctAnswer": 0,
            "hints": [
              "Verifica continuidad en $[0,1]$ y cambio de signo entre los extremos $f(0)$ y $f(1)$."
            ],
            "explanation": "Al ser continua en $[0,1]$ y cambiar de signo ($f(0)\\cdot f(1) = -1 < 0$), Bolzano asegura un cero en $(0,1)$."
          },
          {
            "id": "ex-7-9",
            "tier": 3,
            "question": "Halla $a$ y $b$ para que sea continua en $\\mathbb{R}$: $$f(x) = \\begin{cases} \\sin(\\pi x) & x < 1 \\\\ ax + b & 1 \\le x \\le 2 \\\\ x^2 & x > 2 \\end{cases}$$",
            "type": "mcq",
            "options": [
              "$a = 4,\\; b = -4$",
              "$a = 2,\\; b = -2$",
              "$a = -4,\\; b = 4$",
              "$a = 1,\\; b = -1$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Empalma en $x = 1$ ($0 = a + b$) y en $x = 2$ ($2a + b = 4$)."
            ],
            "explanation": "De $a + b = 0$ y $2a + b = 4$ se obtiene $a = 4$ y $b = -4$."
          },
          {
            "id": "ex-7-4",
            "tier": 4,
            "question": "**[Nivel Universitario]** Estudia la función $f(x) = \\frac{x^2 - 1}{x^2 + 1}$ en todo $\\mathbb{R}$. ¿Qué es cierto sobre sus extremos y acotación?",
            "type": "mcq",
            "options": [
              "Alcanza mínimo absoluto $-1$ en $x=0$ y está acotada superiormente por $1$, pero NO alcanza máximo.",
              "Alcanza máximo absoluto $1$ y mínimo absoluto $-1$.",
              "No está acotada superiormente porque $x^2 \\to +\\infty$.",
              "No tiene ni máximo ni mínimo en $\\mathbb{R}$."
            ],
            "correctAnswer": 0,
            "hints": [
              "Escribe $f(x) = 1 - \\frac{2}{x^2 + 1}$. Como $\\frac{2}{x^2+1} > 0$, siempre se cumple $f(x) < 1$, pero $\\lim_{x\\to\\pm\\infty} f(x) = 1$."
            ],
            "explanation": "$f(x) = 1 - \\frac{2}{x^2+1} \\ge 1 - 2 = -1$ (mínimo en $x=0$). Como $\\frac{2}{x^2+1} > 0$ siempre, $f(x) < 1$ para todo $x$, aunque se acerca arbitrariamente a $1$ en $\\pm\\infty$, por lo que no alcanza máximo."
          },
          {
            "id": "ex-7-10",
            "tier": 4,
            "question": "**[Nivel Universitario]** ¿Qué condición deben cumplir $a, b \\in \\mathbb{R}$ para que $f(x) = \\begin{cases} x\\sin(1/x) & x > 0 \\\\ a\\sin(x + b) & x \\le 0 \\end{cases}$ sea continua en $x = 0$?",
            "type": "mcq",
            "options": [
              "$a \\sin(b) = 0$ (es decir, $a = 0$ o $b = k\\pi$ con $k \\in \\mathbb{Z}$)",
              "$a = 1$ y $b = 0$ únicamente",
              "No existe ningún $a, b$ porque $\\sin(1/x)$ oscila",
              "$a \\cos(b) = 1$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Calcula $\\lim_{x\\to 0^+} x\\sin(1/x) = 0$ por emparedado e iguálalo a $f(0) = a\\sin(b)$."
            ],
            "explanation": "Como $\\lim_{x\\to 0^+} x\\sin(1/x) = 0$, la continuidad en $0$ exige $f(0) = a\\sin(b) = 0$."
          }
        ]
      }
    ]
  },
  {
    "id": "etapa-8",
    "title": "NIVEL 8: Derivadas",
    "macroPillar": "Herramientas & Cálculo",
    "badgeClass": "badge-nivel-4",
    "color": "#F59E0B",
    "description": "Interpretación geométrica, definición por límite, reglas de derivación, regla de la cadena, recta tangente, monotonía y extremoss.",
    "books": [
      "Cálculo I FING Cap. 3"
    ],
    "topics": [
      {
        "id": "derivadas-tangente-monotonia",
        "title": "8.1 - 8.9 Regla de la Cadena, Tangente, Extremos y Concavidad",
        "subtitle": "Regla de la cadena compuesta, derivación abstracta con $g'$, recta tangente, extremos en $[a,b]$ y signos de $f', f''$",
        "theory": {
          "concept": "La derivada $f'(x_0)$ mide la pendiente de la recta tangente en $(x_0, f(x_0))$ y la razón de cambio instantánea (como la velocidad $v(t) = h'(t)$). El signo de $f'$ determina monotonía (creciente/decreciente) y el de $f''$ determina concavidad. Para hallar **extremos absolutos** de una función continua en un intervalo cerrado $[a,b]$, se evalúa $f$ en los puntos críticos ($f'(x)=0$) **y en los bordes $a$ y $b$**.",
          "formulas": [
            {
              "label": "Regla de la Cadena",
              "latex": "(f \\circ g)'(x) = f'(g(x)) \\cdot g'(x)"
            },
            {
              "label": "Recta Tangente",
              "latex": "y - f(x_0) = f'(x_0)(x - x_0)"
            },
            {
              "label": "Signos de f' y f''",
              "latex": "f'>0 \\implies \\text{crece}, \\quad f''>0 \\implies \\text{cóncava hacia arriba}"
            }
          ],
          "tips": "En derivación abstracta como $f(x) = g(x + g(a))$, recuerda que $g(a)$ es una **constante** (su derivada es $0$), a diferencia de $g(x + g(x))$ donde $g(x)$ sí depende de $x$.",
          "pitfall": "Olvidar evaluar los extremos del intervalo $[a,b]$ al buscar máximos y mínimos absolutos, o tratar $g(a)$ como variable al derivar respecto a $x$."
        },
        "workedExamples": [
          {
            "problem": "Halla $f'(x)$ en función de $g$ y $g'$ si $f(x) = g(x + g(x))$ y si $f(x+3) = g(x^3)$.",
            "steps": [
              "Para $f(x) = g(x + g(x))$: derivamos de afuera hacia adentro: $f'(x) = g'(x + g(x)) \\cdot (1 + g'(x))$.",
              "Para $f(x+3) = g(x^3)$: derivamos ambos lados respecto a $x$: $f'(x+3) \\cdot 1 = g'(x^3) \\cdot 3x^2$."
            ],
            "finalAnswer": "$f'(x) = g'(x+g(x))(1+g'(x))$ y $f'(x+3) = 3x^2 g'(x^3)$"
          },
          {
            "problem": "Halla la recta tangente a $f(x) = x^2 - 3x + 5$ en $x_0 = 2$.",
            "steps": [
              "Punto de contacto: $f(2) = 4 - 6 + 5 = 3 \\implies (2, 3)$.",
              "Derivada: $f'(x) = 2x - 3 \\implies m = f'(2) = 1$.",
              "Ecuación: $y - 3 = 1(x - 2) \\implies y = x + 1$."
            ],
            "finalAnswer": "$y = x + 1$"
          }
        ],
        "exercises": [
          {
            "id": "ex-8-1",
            "question": "Dada la función $h(x) = \\ln(x^2 + 1)$, calcula la derivada $h'(x)$ evaluada en $x = 1$:",
            "type": "mcq",
            "options": [
              "$1$",
              "$\\frac{1}{2}$",
              "$2$",
              "$0$"
            ],
            "correctAnswer": 0,
            "hints": [
              "$h'(x) = \\frac{2x}{x^2 + 1}$. Evalúa en $x=1$."
            ],
            "explanation": "$h'(1) = \\frac{2(1)}{1^2+1} = \\frac{2}{2} = 1$.",
            "tier": 1
          },
          {
            "id": "ex-8-2",
            "question": "Se sabe que $f(2) = 1$, $g(2) = 3$, $f'(2) = -1$ y $g'(2) = 3$. ¿Cuánto vale $(f \\cdot g)'(2)$?",
            "type": "mcq",
            "options": [
              "$-3$",
              "$0$",
              "$2$",
              "$3$"
            ],
            "correctAnswer": 1,
            "hints": [
              "Regla del producto: $(f \\cdot g)'(2) = f'(2)g(2) + f(2)g'(2)$."
            ],
            "explanation": "$(f \\cdot g)'(2) = (-1)(3) + (1)(3) = -3 + 3 = 0$ (NO es $f'(2)\\cdot g'(2)$).",
            "tier": 1
          },
          {
            "id": "ex-8-6",
            "tier": 1,
            "question": "Calcula la derivada de $f(x) = \\frac{1}{x} + \\frac{2}{x^2} + \\frac{3}{x^3}$:",
            "type": "mcq",
            "options": [
              "$-\\frac{1}{x^2} - \\frac{4}{x^3} - \\frac{9}{x^4}$",
              "$\\frac{1}{x^2} + \\frac{4}{x^3} + \\frac{9}{x^4}$",
              "$-\\frac{1}{x^2} - \\frac{2}{x^3} - \\frac{3}{x^4}$",
              "$\\ln(x) - \\frac{4}{x} - \\frac{9}{x^2}$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Escribe $f(x) = x^{-1} + 2x^{-2} + 3x^{-3}$ y aplica $(x^n)' = nx^{n-1}$."
            ],
            "explanation": "$f'(x) = -x^{-2} - 4x^{-3} - 9x^{-4} = -\\frac{1}{x^2} - \\frac{4}{x^3} - \\frac{9}{x^4}$."
          },
          {
            "id": "ex-8-7",
            "tier": 1,
            "question": "Halla la ecuación de la recta tangente al gráfico de $f(x) = x^2$ en el punto $p = (3, 9)$:",
            "type": "mcq",
            "options": [
              "$y = 6x - 9$",
              "$y = 3x$",
              "$y = 6x + 9$",
              "$y = 2x + 3$"
            ],
            "correctAnswer": 0,
            "hints": [
              "La pendiente es $m = f'(3) = 2(3) = 6$. Luego usa $y - 9 = 6(x - 3)$."
            ],
            "explanation": "$y = 6(x - 3) + 9 = 6x - 9$."
          },
          {
            "id": "ex-8-3",
            "question": "Si $f(x) = g(x \\cdot g(a))$ con $a$ constante, ¿cuál es su derivada $f'(x)$?",
            "type": "mcq",
            "options": [
              "$g'(x \\cdot g(a)) \\cdot g'(a)$",
              "$g'(x \\cdot g(a)) \\cdot g(a)$",
              "$g'(x \\cdot g(a)) \\cdot (g(a) + x g'(a))$",
              "$g'(x) \\cdot g(a)$"
            ],
            "correctAnswer": 1,
            "hints": [
              "$g(a)$ es un número fijo (constante) respecto a $x$, así que la derivada de $x \\cdot g(a)$ es simplemente $g(a)$."
            ],
            "explanation": "Por regla de la cadena, $f'(x) = g'(x\\cdot g(a)) \\cdot \\frac{d}{dx}[x \\cdot g(a)] = g'(x\\cdot g(a)) \\cdot g(a)$.",
            "tier": 2
          },
          {
            "id": "ex-8-4",
            "question": "Un proyectil se lanza hacia arriba con altura $h(t) = 80t - 16t^2$ (en metros). ¿Cuál es su altura máxima?",
            "type": "mcq",
            "options": [
              "$80\\text{ m}$",
              "$100\\text{ m}$",
              "$160\\text{ m}$",
              "$64\\text{ m}$"
            ],
            "correctAnswer": 1,
            "hints": [
              "En la altura máxima la velocidad vertical es cero: $h'(t) = 80 - 32t = 0$."
            ],
            "explanation": "$h'(t) = 80 - 32t = 0 \\implies t = 2.5\\text{ s}$. Evaluando: $h(2.5) = 80(2.5) - 16(6.25) = 200 - 100 = 100\\text{ m}$.",
            "tier": 2
          },
          {
            "id": "ex-8-8",
            "tier": 2,
            "question": "Aplica la regla de la cadena para calcular la derivada de $f(x) = \\sin(\\cos(x))$:",
            "type": "mcq",
            "options": [
              "$-\\sin(x) \\cos(\\cos(x))$",
              "$\\cos(\\cos(x))$",
              "$-\\cos(\\sin(x))$",
              "$\\sin(x) \\cos(\\cos(x))$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Deriva el $\\sin$ exterior ($\\cos(\\cos x)$) y multiplica por la derivada de $\\cos(x)$ ($-\\sin x$)."
            ],
            "explanation": "$f'(x) = \\cos(\\cos(x)) \\cdot (-\\sin(x)) = -\\sin(x)\\cos(\\cos(x))$."
          },
          {
            "id": "ex-8-9",
            "tier": 3,
            "question": "Un proyectil tiene altura $h(t) = 80t - 16t^2$ (en metros). ¿Cuál es su velocidad cuando está a $96\\text{ m}$ de altura **subiendo**?",
            "type": "mcq",
            "options": [
              "$16\\text{ m/s}$",
              "$-16\\text{ m/s}$",
              "$32\\text{ m/s}$",
              "$0\\text{ m/s}$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Resuelve $80t - 16t^2 = 96 \\implies t = 2$ (subiendo) y $t = 3$ (bajando). Evalúa $h'(2)$."
            ],
            "explanation": "En $t = 2\\text{ s}$ está subiendo y su velocidad es $h'(2) = 80 - 32(2) = 16\\text{ m/s}$."
          },
          {
            "id": "ex-8-5",
            "tier": 4,
            "question": "**[Nivel Universitario]** Si $f(x^3) = g(x + g(x))$ con $f$ y $g$ derivables, ¿cuál es la expresión de $f'(x^3)$ en términos de $x, g$ y $g'$ (para $x \\neq 0$)?",
            "type": "mcq",
            "options": [
              "$\\frac{g'(x + g(x)) \\cdot (1 + g'(x))}{3x^2}$",
              "$3x^2 \\cdot g'(x + g(x)) \\cdot (1 + g'(x))$",
              "$\\frac{g'(x + g(x))}{3x^2}$",
              "$g'(x^3) \\cdot (1 + g'(x))$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Deriva ambos miembros respecto a $x$: a la izquierda obtienes $f'(x^3) \\cdot 3x^2$."
            ],
            "explanation": "Derivando ambos lados respecto a $x$: $f'(x^3) \\cdot 3x^2 = g'(x + g(x)) \\cdot (1 + g'(x))$. Despejando $f'(x^3)$ se divide entre $3x^2$."
          },
          {
            "id": "ex-8-10",
            "tier": 4,
            "question": "**[Nivel Universitario]** Si una función dos veces derivable cumple $f'(x) > 0$ y $f''(x) < 0$ en todo $\\mathbb{R}$, ¿qué describe su gráfico?",
            "type": "mcq",
            "options": [
              "Es estrictamente creciente y cóncava hacia abajo (crece cada vez más lento).",
              "Es estrictamente creciente y cóncava hacia arriba.",
              "Es estrictamente decreciente y cóncava hacia abajo.",
              "Tiene un máximo local en $x = 0$."
            ],
            "correctAnswer": 0,
            "hints": [
              "$f' > 0$ indica crecimiento; $f'' < 0$ indica que la pendiente $f'$ decrece (concavidad negativa)."
            ],
            "explanation": "$f'(x) > 0$ implica crecimiento estricto y $f''(x) < 0$ implica concavidad hacia abajo (como $\\ln(x)$ en $x > 0$)."
          }
        ]
      }
    ]
  },
  {
    "id": "etapa-9",
    "title": "NIVEL 9: Aplicaciones y Modelización",
    "macroPillar": "Modelización Matemáticas",
    "badgeClass": "badge-nivel-5",
    "color": "#EC4899",
    "description": "Pensamiento de Ingeniería: Porcentajes y variaciones, proporcionalidad, mezclas/conservación, movimiento, optimización e interpretación de gráficos.",
    "books": [
      "Repartido Oficial PI FING (Problemas de Aplicación)",
      "Modelos Matemáticos en Ingeniería FING"
    ],
    "topics": [
      {
        "id": "modelizacion-optimizacion",
        "title": "9.1 - 9.7 Modelización Matemática y Optimización para Ingeniería",
        "subtitle": "Situación real $\\to$ Función modelo $\\to$ Resolución $\\to$ Interpretación física",
        "theory": {
          "concept": "Modelar es traducir un problema de la realidad (físico, económico o geométrico) a lenguaje matemático. Se define la variable, se construye la función objetivo, se determina el dominio admisible y se optimiza o resuelve.",
          "formulas": [
            {
              "label": "Ecuación de Conservación",
              "latex": "Masa_{inicial} = Masa_{final}, \\quad V_1 C_1 + V_2 C_2 = V_t C_t"
            },
            {
              "label": "Variación Porcentual",
              "latex": "Factor_{neto} = (1 \\pm p_1/100)(1 \\pm p_2/100)"
            }
          ],
          "tips": "Verifica siempre que la solución matemática obtenida tenga sentido físico en el contexto del problema.",
          "pitfall": "Olvidar restringir el dominio de la función modelo a valores físicamente admisibles (ej: tiempos $t \\ge 0$ o dimensiones positivas)."
        },
        "workedExamples": [
          {
            "problem": "Un depósito pierde el 10% de su líquido cada día. Si inicia con 1000 L, ¿cuánto contiene al cabo de 3 días?",
            "steps": [
              "Factor diario de retención: $1 - 0.10 = 0.90$.",
              "Modelo exponencial de volumen: $V(t) = 1000 \\cdot (0.90)^t$.",
              "Para $t = 3$: $V(3) = 1000 \\cdot (0.90)^3 = 1000 \\cdot 0.729 = 729$ L."
            ],
            "finalAnswer": "729 L"
          }
        ],
        "exercises": [
          {
            "id": "ex-9-1",
            "question": "Un artículo sube un $10\\%$ su precio y luego sufre un descuento del $10\\%$. ¿Cuál es el precio final respecto al inicial?",
            "type": "mcq",
            "options": [
              "Se reduce un $1\\%$ (precio al $99\\%$ del inicial).",
              "Permanece igual al $100\\%$.",
              "Aumenta un $1\\%$.",
              "Se reduce un $2\\%$."
            ],
            "correctAnswer": 0,
            "hints": [
              "Factor total: $1.10 \\times 0.90 = 0.99$."
            ],
            "explanation": "El factor $0.99$ equivale al $99\\%$ del precio original, resultando en un descuento neto del $1\\%$.",
            "tier": 1
          },
          {
            "id": "ex-9-2",
            "question": "Un producto cuesta $\\$1220$ con el IVA del $22\\%$ incluido. ¿Cuál era el precio **sin IVA**?",
            "type": "mcq",
            "options": [
              "$\\$1000$",
              "$\\$951.60$",
              "$\\$1022$",
              "$\\$976$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Cuidado: NO restes el 22% a 1220. El precio con IVA es $P_{\\text{sin IVA}} \\cdot 1.22 = 1220$."
            ],
            "explanation": "Dividimos entre $1.22$: $\\frac{1220}{1.22} = 1000$. Restar el 22% de 1220 es un error clásico en la PI.",
            "tier": 1
          },
          {
            "id": "ex-9-4",
            "tier": 1,
            "question": "Un celular cuesta $\\$900$. La tienda Bravo aplica un $40\\%$ de descuento directo. La tienda Alfa aplica primero $20\\%$ y luego otro $20\\%$ sobre el precio ya rebajado. ¿Dónde es más barato?",
            "type": "mcq",
            "options": [
              "En Bravo ($\\$540$ vs $\\$576$ en Alfa)",
              "Cuestan exactamente lo mismo ($\\$540$)",
              "En Alfa ($\\$500$ vs $\\$540$ en Bravo)",
              "En Alfa ($\\$560$ vs $\\$540$ en Bravo)"
            ],
            "correctAnswer": 0,
            "hints": [
              "En Alfa pagas $900 \\times 0.80 \\times 0.80 = 900 \\times 0.64$."
            ],
            "explanation": "Dos descuentos sucesivos del $20\\%$ equivalen a $1 - 0.8^2 = 36\\%$ ($\\%576$), menor que el $40\\%$ directo de Bravo ($\\$540$)."
          },
          {
            "id": "ex-9-3",
            "question": "Se mezclan $4$ litros de una solución salina al $10\\%$ con $6$ litros de otra solución al $20\\%$. ¿Qué concentración tiene la mezcla final?",
            "type": "mcq",
            "options": [
              "$16\\%$",
              "$15\\%$",
              "$30\\%$",
              "$14\\%$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Calcula la cantidad total de sal: $4 \\cdot 0.10 + 6 \\cdot 0.20$.",
              "Divide entre el volumen total ($4 + 6 = 10$ litros)."
            ],
            "explanation": "Sal total: $0.4 + 1.2 = 1.6$ litros en $10$ litros totales, es decir $\\frac{1.6}{10} = 16\\%$.",
            "tier": 2
          },
          {
            "id": "ex-9-5",
            "tier": 2,
            "question": "Un mayorista compra un producto a $\\$20$. ¿A qué precio debe venderlo para obtener una ganancia del $15\\%$ **de su precio de venta**?",
            "type": "mcq",
            "options": [
              "$\\$23.00$",
              "$\\$23.53$ (aprox.)",
              "$\\$22.50$",
              "$\\$25.00$"
            ],
            "correctAnswer": 1,
            "hints": [
              "Si $P$ es el precio de venta, la ganancia es $0.15P$, luego $P - 0.15P = 20$."
            ],
            "explanation": "$0.85P = 20 \\implies P = \\frac{20}{0.85} \\approx \\$23.53$."
          },
          {
            "id": "ex-9-6",
            "tier": 2,
            "question": "Si un producto tiene un recargo de IVA del $23\\%$ sobre su costo base, ¿qué porcentaje exacto de descuento sobre el precio final devuelve al costo original?",
            "type": "mcq",
            "options": [
              "$23\\%$",
              "$\\frac{23}{123} \\approx 18.7\\%$",
              "$15\\%$",
              "$20\\%$"
            ],
            "correctAnswer": 1,
            "hints": [
              "El precio con IVA es $1.23 C$. Busca $d$ tal que $1.23 C (1 - d) = C$."
            ],
            "explanation": "$1 - d = \\frac{1}{1.23} \\implies d = \\frac{0.23}{1.23} \\approx 18.7\\%$."
          },
          {
            "id": "ex-9-7",
            "tier": 3,
            "question": "Un depósito de $1000\\text{ L}$ pierde el $10\\%$ de su volumen cada día. ¿Cuál es el volumen al finalizar el tercer día?",
            "type": "mcq",
            "options": [
              "$700\\text{ L}$",
              "$729\\text{ L}$",
              "$750\\text{ L}$",
              "$810\\text{ L}$"
            ],
            "correctAnswer": 1,
            "hints": [
              "Cada día conserva el $90\\%$ ($0.9$): $V(3) = 1000 \\cdot (0.9)^3$."
            ],
            "explanation": "$1000 \\cdot 0.729 = 729\\text{ L}$."
          },
          {
            "id": "ex-9-8",
            "tier": 3,
            "question": "Se quiere cercar un terreno rectangular de $200\\text{ m}^2$ junto a un río (usando alambre solo en 3 lados: $L = 2x + y$ con $xy = 200$). ¿Cuál es la mínima cantidad de alambre necesaria?",
            "type": "mcq",
            "options": [
              "$40\\text{ m}$",
              "$60\\text{ m}$",
              "$30\\text{ m}$",
              "$20\\sqrt{2}\\text{ m}$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Minimiza $L(x) = 2x + \\frac{200}{x}$ igualando $L'(x) = 2 - \\frac{200}{x^2} = 0$."
            ],
            "explanation": "$x^2 = 100 \\implies x = 10\\text{ m}$, $y = 20\\text{ m}$, luego $L_{\\min} = 2(10) + 20 = 40\\text{ m}$."
          },
          {
            "id": "ex-9-9",
            "tier": 4,
            "question": "**[Nivel Universitario]** Una población crece exponencialmente según $P(t) = P_0 e^{kt}$ y se duplica en $5$ horas. ¿Cuánto vale la tasa $k$?",
            "type": "mcq",
            "options": [
              "$k = \\frac{\\ln(2)}{5}$",
              "$k = \\frac{2}{5}$",
              "$k = 5\\ln(2)$",
              "$k = e^{2/5}$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Plantea $P(5) = 2P_0 \\implies e^{5k} = 2$ y aplica logaritmo natural."
            ],
            "explanation": "$e^{5k} = 2 \\implies 5k = \\ln(2) \\implies k = \\frac{\\ln(2)}{5}$."
          },
          {
            "id": "ex-9-10",
            "tier": 4,
            "question": "**[Nivel Universitario]** Se construye una lata cilíndrica cerrada de volumen $V = 16\\pi\\text{ cm}^3$ minimizando el área total $A = 2\\pi r^2 + 2\\pi r h$. ¿Qué radio $r$ minimiza el material?",
            "type": "mcq",
            "options": [
              "$r = 2\\text{ cm}$",
              "$r = 4\\text{ cm}$",
              "$r = 1\\text{ cm}$",
              "$r = 2\\sqrt{2}\\text{ cm}$"
            ],
            "correctAnswer": 0,
            "hints": [
              "De $\\pi r^2 h = 16\\pi$ despeja $h = \\frac{16}{r^2}$, sustituye en $A(r)$ y deriva."
            ],
            "explanation": "$A(r) = 2\\pi r^2 + \\frac{32\\pi}{r} \\implies A'(r) = 4\\pi r - \\frac{32\\pi}{r^2} = 0 \\implies r^3 = 8 \\implies r = 2\\text{ cm}$."
          }
        ]
      }
    ]
  },
  {
    "id": "etapa-10",
    "title": "NIVEL 10: Integración FING",
    "macroPillar": "Integración FING",
    "badgeClass": "badge-nivel-5",
    "color": "#F43F5E",
    "description": "Pensamiento de Sistema Integrado: Reconocimiento de patrones, Selección de herramientas, Integración multipatrón, Transferencia autónoma, Simulacro PI y Autopsia analítica post-simulacro.",
    "books": [
      "Repartido Oficial Completo PI FING",
      "Pruebas Iniciales FING 2020-2026"
    ],
    "topics": [
      {
        "id": "entrenamiento-pi",
        "title": "10.1 - 10.6 Sistema de Integración y Autopsia FING",
        "subtitle": "10.1 Patrones | 10.2 Herramientas | 10.3 Multipatrón | 10.4 Transferencia | 10.5 Simulacro | 10.6 Autopsia",
        "theory": {
          "concept": "En la FING los problemas no vienen etiquetados por capítulo. Debes ejecutar 6 habilidades integradas: 1) Reconocer el patrón, 2) Seleccionar la herramienta, 3) Combinar múltiples patrones, 4) Transferir a problemas no vistos, 5) Simular en tiempo real y 6) Realizar la autopsia analítica de tus errores.",
          "formulas": [
            {
              "label": "Clasificación de Errores (Autopsia)",
              "latex": "\\text{Error Total} = \\text{Error Conceptual} + \\text{Error Algebraico} + \\text{Error de Estrategia} + \\text{Tiempo Limitado}"
            }
          ],
          "tips": "En la autopsia post-simulacro, no te conformes con ver la respuesta correcta: identifica la causa raíz exacta por la que fallaste.",
          "pitfall": "Confundir un error de estrategia (elegir el método equivocado) con un error algebraico (despeje de signo)."
        },
        "workedExamples": [
          {
            "problem": "Un problema requiere calcular $\\lim_{x \\to 0} \\frac{\\sqrt{x^2+1}-1}{\\tan^2(3x)}$. ¿Qué secuencia multipatrón aplicas?",
            "steps": [
              "10.1 Reconocimiento: Indeterminación 0/0 con raíces e infinitésimos trigonométricos.",
              "10.2 Herramientas: Conjugado en numerador + equivalencias trigonométricas en denominador.",
              "10.3 Integración: Multiplicar por $(\\sqrt{x^2+1}+1) \\implies \\frac{x^2}{x^2+1-1...} = \\frac{x^2}{x^2(\\sqrt{x^2+1}+1)} = \\frac{1}{2}$.",
              "En el denominador: $\\tan^2(3x) \\sim (3x)^2 = 9x^2$.",
              "Resultado final: $\\frac{x^2/2}{9x^2} = \\frac{1}{18}$."
            ],
            "finalAnswer": "$\\frac{1}{18}$"
          }
        ],
        "exercises": [
          {
            "id": "ex-10-1",
            "question": "⭐ SIMULACRO FING (Multipatrón): Resuelve el sistema lineal sin calculadora: $$\\begin{cases} 2x - y = 5 \\\\ x + 3y = 6 \\end{cases}$$ ¿Cuánto vale la suma $x + y$?",
            "type": "mcq",
            "options": [
              "$4$",
              "$5$",
              "$3$",
              "$6$"
            ],
            "correctAnswer": 0,
            "hints": [
              "De $x = 6 - 3y$, sustituye en la 1ra ecuación: $2(6-3y) - y = 5 \\implies y = 1, x = 3$."
            ],
            "explanation": "$x = 3, y = 1 \\implies x + y = 4$.",
            "tier": 1
          },
          {
            "id": "ex-10-2",
            "tier": 1,
            "question": "Determina el dominio real máximo de $f(x) = \\frac{\\sqrt{x + 2}}{x - 1}$:",
            "type": "mcq",
            "options": [
              "$[-2, 1) \\cup (1, +\\infty)$",
              "$(-2, +\\infty)$",
              "$[-2, +\\infty)$",
              "$\\mathbb{R} \\setminus \\{1\\}$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Exige radicando $x + 2 \\ge 0$ y denominador $x - 1 \\neq 0$."
            ],
            "explanation": "$x \\ge -2$ y $x \\neq 1$, lo que da $[-2, 1) \\cup (1, +\\infty)$."
          },
          {
            "id": "ex-10-3",
            "tier": 1,
            "question": "¿Cuál es la negación lógica de la afirmación $\\forall x \\in \\mathbb{R},\\; x^2 > x$?",
            "type": "mcq",
            "options": [
              "$\\exists x \\in \\mathbb{R} : x^2 \\le x$",
              "$\\forall x \\in \\mathbb{R},\\; x^2 \\le x$",
              "$\\exists x \\in \\mathbb{R} : x^2 < x$",
              "$\\forall x \\in \\mathbb{R},\\; x^2 < x$"
            ],
            "correctAnswer": 0,
            "hints": [
              "El cuantificador $\\forall$ pasa a $\\exists$ y la desigualdad $>$ pasa a $\\le$."
            ],
            "explanation": "$\\neg(\\forall x, x^2 > x) \\equiv \\exists x \\in \\mathbb{R} : x^2 \\le x$ (por ejemplo $x = 1/2$)."
          },
          {
            "id": "ex-10-4",
            "tier": 2,
            "question": "Simplifica al máximo la expresión: $$\\frac{2}{\\sqrt{5} - 1} - \\frac{\\sqrt{5} + 1}{2}$$",
            "type": "mcq",
            "options": [
              "$0$",
              "$1$",
              "$\\sqrt{5}$",
              "$\\frac{\\sqrt{5}}{2}$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Racionaliza el primer término multiplicando por $(\\sqrt{5} + 1)$."
            ],
            "explanation": "$\\frac{2(\\sqrt{5}+1)}{5 - 1} = \\frac{\\sqrt{5}+1}{2}$, que al restar $\\frac{\\sqrt{5}+1}{2}$ da $0$."
          },
          {
            "id": "ex-10-5",
            "tier": 2,
            "question": "Factoriza completamente sobre $\\mathbb{R}$ el polinomio $P(x) = 2x^3 - 3x^2 - 8x + 12$ sabiendo que $x = 2$ es raíz:",
            "type": "mcq",
            "options": [
              "$(x - 2)(x + 2)(2x - 3)$",
              "$(x - 2)^2(2x + 3)$",
              "$(x - 2)(x - 3)(2x + 1)$",
              "$(x + 2)(x - 2)(x - 3)$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Por Ruffini con $x=2$ obtienes $2x^2 + x - 6$."
            ],
            "explanation": "$2x^2 + x - 6 = (x + 2)(2x - 3)$, luego $P(x) = (x - 2)(x + 2)(2x - 3)$."
          },
          {
            "id": "ex-10-6",
            "tier": 3,
            "question": "Calcula el límite usando equivalencias infinitésimas: $$\\lim_{x \\to 0} \\frac{e^{3x} - 1}{\\tan(2x)}$$",
            "type": "mcq",
            "options": [
              "$\\frac{3}{2}$",
              "$\\frac{2}{3}$",
              "$1$",
              "$0$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Cuando $x \\to 0$: $e^{3x} - 1 \\sim 3x$ y $\\tan(2x) \\sim 2x$."
            ],
            "explanation": "$\\lim_{x \\to 0} \\frac{3x}{2x} = \\frac{3}{2}$."
          },
          {
            "id": "ex-10-7",
            "tier": 3,
            "question": "Dados los intervalos $A = [1, 4]$ y $B = [-2, 3]$, calcula el área del rectángulo $A \\times B \\subset \\mathbb{R}^2$:",
            "type": "mcq",
            "options": [
              "$15$",
              "$12$",
              "$20$",
              "$9$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Base $= 4 - 1 = 3$; altura $= 3 - (-2) = 5$."
            ],
            "explanation": "$\\text{Área} = 3 \\times 5 = 15$."
          },
          {
            "id": "ex-10-8",
            "tier": 3,
            "question": "Sean $f(x) = \\ln(x^2 + 1)$ y $g(x) = e^x$. Calcula $(f \\circ g)'(0)$:",
            "type": "mcq",
            "options": [
              "$1$",
              "$2$",
              "$\\frac{1}{2}$",
              "$0$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Por regla de la cadena, $(f \\circ g)'(0) = f'(g(0)) \\cdot g'(0)$."
            ],
            "explanation": "$g(0) = 1$, $g'(0) = 1$, y $f'(x) = \\frac{2x}{x^2+1} \\implies f'(1) = 1$. Luego $1 \\cdot 1 = 1$."
          },
          {
            "id": "ex-10-9",
            "tier": 4,
            "question": "**[Nivel Universitario]** Calcula el límite multipatrón: $$\\lim_{x \\to 0} \\frac{\\sqrt{x^2 + 1} - 1}{\\tan^2(3x)}$$",
            "type": "mcq",
            "options": [
              "$\\frac{1}{18}$",
              "$\\frac{1}{9}$",
              "$\\frac{1}{6}$",
              "$0$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Racionaliza el numerador ($\to \\frac{x^2}{\\sqrt{x^2+1}+1} \\sim \\frac{x^2}{2}$) y usa $\\tan(3x) \\sim 3x$."
            ],
            "explanation": "$\\frac{x^2 / (\\sqrt{x^2+1}+1)}{9x^2} \\to \\frac{1/2}{9} = \\frac{1}{18}$."
          },
          {
            "id": "ex-10-10",
            "tier": 4,
            "question": "**[Nivel Universitario]** Determina el parámetro $a \\in \\mathbb{R}$ para que se cumpla: $$\\lim_{x \\to 0} \\frac{\\sin(ax) - 2x}{x} = 3$$",
            "type": "mcq",
            "options": [
              "$a = 5$",
              "$a = 3$",
              "$a = 1$",
              "$a = 6$"
            ],
            "correctAnswer": 0,
            "hints": [
              "Separa la fracción en $\\frac{\\sin(ax)}{x} - 2$ y recuerda que $\\lim_{x\\to 0} \\frac{\\sin(ax)}{x} = a$."
            ],
            "explanation": "$a - 2 = 3 \\implies a = 5$."
          }
        ]
      }
    ]
  }
];

export const DIAGNOSTIC_QUESTIONS = [
  // 1. CONJUNTOS (etapa-1)
  {
    "id": "diag-1f",
    "area": "Conjuntos",
    "dimension": "fundamento",
    "sublevel": "F",
    "topic": "Relación de pertenencia e inclusión",
    "question": "Dado $A = \\{2, 4, 6\\}$, ¿cuál de las siguientes afirmaciones es **VERDADERA**?",
    "options": [
      "$\\{2\\} \\in A$",
      "$\\{2, 6\\} \\subset A$",
      "$4 \\subset A$",
      "$A \\subset \\{2, 4\\}$"
    ],
    "correctAnswer": 1,
    "levelTarget": "etapa-1",
    "explanation": "Un subconjunto se relaciona mediante inclusión ($\\subset$): $\\{2, 6\\} \\subset A$. Los elementos pertenecen ($4 \\in A$), no se incluyen."
  },
  {
    "id": "diag-1e",
    "area": "Conjuntos",
    "dimension": "ejecucion",
    "sublevel": "E",
    "topic": "Operaciones con intervalos reales",
    "question": "Dados los intervalos $I = [1, 5)$ y $J = (3, 7]$, determina $I \\cap J$:",
    "options": [
      "$[1, 7]$",
      "$[3, 5]$",
      "$(3, 5)$",
      "$[3, 5)$"
    ],
    "correctAnswer": 2,
    "levelTarget": "etapa-1",
    "explanation": "La intersección toma los valores simultáneos: $x > 3$ (abierto en 3 por $J$) y $x < 5$ (abierto en 5 por $I$), resultando $(3, 5)$."
  },
  {
    "id": "diag-1a",
    "area": "Conjuntos",
    "dimension": "aplicacion",
    "sublevel": "A",
    "topic": "Cardinalidad y principio de inclusión-exclusión",
    "question": "En una encuesta a $30$ estudiantes de primer año, $18$ cursan Cálculo, $15$ cursan Álgebra Lineal y $7$ cursan ambas. ¿Cuántos estudiantes **no** cursan ninguna de las dos materias?",
    "options": [
      "$3$",
      "$11$",
      "$7$",
      "$4$"
    ],
    "correctAnswer": 3,
    "levelTarget": "etapa-1",
    "explanation": "Quienes cursan al menos una son $|C \\cup A| = 18 + 15 - 7 = 26$. Por lo tanto, $30 - 26 = 4$ no cursan ninguna."
  },

  // 2. LÓGICA (etapa-2)
  {
    "id": "diag-2f",
    "area": "Lógica",
    "dimension": "fundamento",
    "sublevel": "F",
    "topic": "Negación de cuantificadores",
    "question": "¿Cuál es la negación lógica de: *«Todos los números primos son impares»*?",
    "options": [
      "Existe al menos un número primo que no es impar.",
      "Ningún número primo es impar.",
      "Todos los números primos son pares.",
      "Si un número es impar, entonces es primo."
    ],
    "correctAnswer": 0,
    "levelTarget": "etapa-2",
    "explanation": "La negación de $\\forall x, P(x)$ es $\\exists x : \\neg P(x)$."
  },
  {
    "id": "diag-2e",
    "area": "Lógica",
    "dimension": "ejecucion",
    "sublevel": "E",
    "topic": "Implicación y contrarrecíproco",
    "question": "¿Cuál proposición es lógicamente **equivalente** a *«Si $n^2$ es impar, entonces $n$ es impar»*?",
    "options": [
      "Si $n$ es impar, entonces $n^2$ es impar.",
      "Si $n^2$ es par, entonces $n$ es par.",
      "Si $n$ es impar, entonces $n^2$ es par.",
      "Si $n$ no es impar (es par), entonces $n^2$ no es impar."
    ],
    "correctAnswer": 3,
    "levelTarget": "etapa-2",
    "explanation": "Una implicación $P \\implies Q$ equivale siempre a su contrarrecíproco $\\neg Q \\implies \\neg P$."
  },
  {
    "id": "diag-2a",
    "area": "Lógica",
    "dimension": "aplicacion",
    "sublevel": "A",
    "topic": "Inferencia deductiva (modus tollens)",
    "question": "Se sabe que la afirmación *«Si el sistema es estable, entonces la respuesta es acotada»* es **verdadera**, y se observa que la respuesta **no es acotada**. ¿Qué se puede concluir con certeza?",
    "options": [
      "El sistema es estable.",
      "El sistema no es estable.",
      "Si la respuesta es acotada, el sistema es estable.",
      "Falta información para decidir."
    ],
    "correctAnswer": 1,
    "levelTarget": "etapa-2",
    "explanation": "Por modus tollens (contrarrecíproco): si $P \\implies Q$ es verdadera y $\\neg Q$ ocurre, necesariamente se cumple $\\neg P$."
  },

  // 3. ÁLGEBRA (etapa-0 / etapa-3)
  {
    "id": "diag-3f",
    "area": "Álgebra",
    "dimension": "fundamento",
    "sublevel": "F",
    "topic": "Factorización de expresiones algebraicas",
    "question": "Factoriza completamente en $\\mathbb{R}$ la expresión $9x^2 - 16$:",
    "options": [
      "$(9x - 4)(9x + 4)$",
      "$(3x - 4)^2$",
      "$(3x - 4)(3x + 4)$",
      "$(3x - 8)(3x + 2)$"
    ],
    "correctAnswer": 2,
    "levelTarget": "etapa-0",
    "explanation": "Es una diferencia de cuadrados con $a = 3x$ y $b = 4$: $(3x-4)(3x+4)$."
  },
  {
    "id": "diag-3e",
    "area": "Álgebra",
    "dimension": "ejecucion",
    "sublevel": "E",
    "topic": "Ecuaciones con restricciones de dominio",
    "question": "Determina el conjunto solución en $\\mathbb{R}$ de la ecuación $\\frac{x^2 - 9}{x - 3} = 6$:",
    "options": [
      "$\\{3\\}$",
      "$\\emptyset$ (sin solución real)",
      "$\\{-3, 3\\}$",
      "$\\{6\\}$"
    ],
    "correctAnswer": 1,
    "levelTarget": "etapa-3",
    "explanation": "Al simplificar con $x \\neq 3$ queda $x + 3 = 6 \\implies x = 3$, pero $x = 3$ anula el denominador original y queda excluido del dominio."
  },
  {
    "id": "diag-3a",
    "area": "Álgebra",
    "dimension": "aplicacion",
    "sublevel": "A",
    "topic": "Inecuaciones con valor absoluto",
    "question": "¿Para qué valores reales de $x$ se cumple la inecuación $|2x - 4| \\le 6$?",
    "options": [
      "$[-1, 5]$",
      "$(-1, 5)$",
      "$(-\\infty, -1] \\cup [5, +\\infty)$",
      "$[1, 5]$"
    ],
    "correctAnswer": 0,
    "levelTarget": "etapa-3",
    "explanation": "Equivale a $-6 \\le 2x - 4 \\le 6 \\implies -2 \\le 2x \\le 10 \\implies -1 \\le x \\le 5$, es decir, $x \\in [-1, 5]$."
  },

  // 4. COMBINATORIA (etapa-1)
  {
    "id": "diag-4f",
    "area": "Combinatoria",
    "dimension": "fundamento",
    "sublevel": "F",
    "topic": "Principio multiplicativo",
    "question": "Si dispones de $4$ camisas distintas y $3$ pantalones distintos, ¿de cuántas formas puedes elegir un conjunto de camisa y pantalón?",
    "options": [
      "$7$",
      "$64$",
      "$24$",
      "$12$"
    ],
    "correctAnswer": 3,
    "levelTarget": "etapa-1",
    "explanation": "Por el principio multiplicativo: $4 \\times 3 = 12$ combinaciones."
  },
  {
    "id": "diag-4e",
    "area": "Combinatoria",
    "dimension": "ejecucion",
    "sublevel": "E",
    "topic": "Permutaciones con restricciones",
    "question": "¿Cuántos números de $3$ cifras **distintas** pueden formarse con los dígitos $\\{1, 2, 3, 4, 5\\}$ si la **primera cifra debe ser par**?",
    "options": [
      "$24$",
      "$60$",
      "$50$",
      "$12$"
    ],
    "correctAnswer": 0,
    "levelTarget": "etapa-1",
    "explanation": "La 1.ª cifra tiene $2$ opciones pares ($2$ o $4$), la 2.ª tiene $4$ restantes y la 3.ª tiene $3$: $2 \\times 4 \\times 3 = 24$."
  },
  {
    "id": "diag-4a",
    "area": "Combinatoria",
    "dimension": "aplicacion",
    "sublevel": "A",
    "topic": "Combinaciones sin repetición",
    "question": "Un equipo de laboratorio debe elegir $2$ representantes entre $6$ estudiantes (sin importar el orden). ¿De cuántas maneras distintas puede formarse la dupla?",
    "options": [
      "$12$",
      "$30$",
      "$15$",
      "$36$"
    ],
    "correctAnswer": 2,
    "levelTarget": "etapa-1",
    "explanation": "Como el orden no importa, se calcula $\\binom{6}{2} = \\frac{6 \\times 5}{2} = 15$."
  },

  // 5. FUNCIONES (etapa-4)
  {
    "id": "diag-5f",
    "area": "Funciones",
    "dimension": "fundamento",
    "sublevel": "F",
    "topic": "Dominio real de funciones",
    "question": "Si $f(x) = \\sqrt{x - 3}$, ¿cuál es su dominio real máximo?",
    "options": [
      "$(3, +\\infty)$",
      "$\\mathbb{R} \\setminus \\{3\\}$",
      "$[3, +\\infty)$",
      "$[0, +\\infty)$"
    ],
    "correctAnswer": 2,
    "levelTarget": "etapa-4",
    "explanation": "El radicando debe ser no negativo: $x - 3 \\ge 0 \\iff x \\in [3, +\\infty)$."
  },
  {
    "id": "diag-5e",
    "area": "Funciones",
    "dimension": "ejecucion",
    "sublevel": "E",
    "topic": "Composición de funciones",
    "question": "Dadas $f(x) = x^2 + 1$ y $g(x) = 2x - 5$, calcula $(f \\circ g)(2)$:",
    "options": [
      "$5$",
      "$2$",
      "$0$",
      "$-1$"
    ],
    "correctAnswer": 1,
    "levelTarget": "etapa-4",
    "explanation": "Primero $g(2) = 2(2) - 5 = -1$, y luego $f(-1) = (-1)^2 + 1 = 2$."
  },
  {
    "id": "diag-5a",
    "area": "Funciones",
    "dimension": "aplicacion",
    "sublevel": "A",
    "topic": "Función inversa y lectura gráfica",
    "question": "Una función $f$ tiene inversa $f^{-1}$. Si el punto $(2, 5)$ pertenece a la gráfica de $f$ y $f(x) = 3x - 1$, ¿cuál es el valor de $f^{-1}(5)$?",
    "options": [
      "$5$",
      "$\\frac{1}{5}$",
      "$14$",
      "$2$"
    ],
    "correctAnswer": 3,
    "levelTarget": "etapa-4",
    "explanation": "Por definición de función inversa, $f(2) = 5 \\iff f^{-1}(5) = 2$."
  },

  // 6. CÁLCULO (etapa-0 / etapa-6 / etapa-8)
  {
    "id": "diag-6f",
    "area": "Cálculo",
    "dimension": "fundamento",
    "sublevel": "F",
    "topic": "Operatoria con radicales",
    "question": "Simplifica la expresión con radicales: $$\\frac{\\sqrt{18} + \\sqrt{50}}{\\sqrt{8}}$$",
    "options": [
      "$4$",
      "$2$",
      "$\\sqrt{17}$",
      "$\\frac{8}{2}$"
    ],
    "correctAnswer": 0,
    "levelTarget": "etapa-0",
    "explanation": "$\\frac{3\\sqrt{2} + 5\\sqrt{2}}{2\\sqrt{2}} = \\frac{8\\sqrt{2}}{2\\sqrt{2}} = 4$."
  },
  {
    "id": "diag-6e",
    "area": "Cálculo",
    "dimension": "ejecucion",
    "sublevel": "E",
    "topic": "Límites e indeterminaciones",
    "question": "Evalúa el límite: $$\\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2}$$",
    "options": [
      "$0$",
      "$2$",
      "No existe",
      "$4$"
    ],
    "correctAnswer": 3,
    "levelTarget": "etapa-6",
    "explanation": "Para $x \\neq 2$, $\\frac{(x-2)(x+2)}{x-2} = x + 2 \\xrightarrow[x\\to 2]{} 4$."
  },
  {
    "id": "diag-6a",
    "area": "Cálculo",
    "dimension": "aplicacion",
    "sublevel": "A",
    "topic": "Derivada como razón de cambio",
    "question": "La posición de un móvil viene dada por $s(t) = t^2 + 3t$ (en metros, $t$ en segundos). ¿Cuál es su velocidad instantánea en $t = 2\\text{ s}$?",
    "options": [
      "$7\\text{ m/s}$",
      "$10\\text{ m/s}$",
      "$4\\text{ m/s}$",
      "$5\\text{ m/s}$"
    ],
    "correctAnswer": 0,
    "levelTarget": "etapa-8",
    "explanation": "La velocidad instantánea es la derivada $v(t) = s'(t) = 2t + 3$. En $t = 2$, $v(2) = 2(2) + 3 = 7\\text{ m/s}$."
  },

  // 7. TRIGONOMETRÍA Y GEOMETRÍA (etapa-5)
  {
    "id": "diag-7f",
    "area": "Trigonometría y Geometría",
    "dimension": "fundamento",
    "sublevel": "F",
    "topic": "Razones trigonométricas exactas",
    "question": "¿Cuál es el valor exacto de $\\sin\\left(\\frac{\\pi}{3}\\right)$?",
    "options": [
      "$\\frac{1}{2}$",
      "$\\frac{\\sqrt{3}}{2}$",
      "$\\frac{\\sqrt{2}}{2}$",
      "$1$"
    ],
    "correctAnswer": 1,
    "levelTarget": "etapa-5",
    "explanation": "$\\frac{\\pi}{3}$ rad equivale a $60^\\circ$, cuyo seno exacto es $\\frac{\\sqrt{3}}{2}$."
  },
  {
    "id": "diag-7e",
    "area": "Trigonometría y Geometría",
    "dimension": "ejecucion",
    "sublevel": "E",
    "topic": "Identidad pitagórica y cuadrantes",
    "question": "Si $\\alpha \\in \\left(0, \\frac{\\pi}{2}\\right)$ y $\\cos(\\alpha) = \\frac{3}{5}$, ¿cuánto vale $\\sin(\\alpha)$?",
    "options": [
      "$\\frac{2}{5}$",
      "$\\frac{3}{4}$",
      "$\\frac{4}{5}$",
      "$-\\frac{4}{5}$"
    ],
    "correctAnswer": 2,
    "levelTarget": "etapa-5",
    "explanation": "Por $\\sin^2(\\alpha) + \\cos^2(\\alpha) = 1$: $\\sin^2(\\alpha) = 1 - \\frac{9}{25} = \\frac{16}{25}$, y como $\\alpha$ está en el primer cuadrante, $\\sin(\\alpha) = \\frac{4}{5}$."
  },
  {
    "id": "diag-7a",
    "area": "Trigonometría y Geometría",
    "dimension": "aplicacion",
    "sublevel": "A",
    "topic": "Resolución de triángulos rectángulos",
    "question": "Una escalera de $10\\text{ m}$ apoyada en una pared forma un ángulo de $30^\\circ$ con el suelo horizontal. ¿A qué altura de la pared llega la escalera?",
    "options": [
      "$5\\sqrt{3}\\text{ m}$",
      "$5\\text{ m}$",
      "$10\\sqrt{3}\\text{ m}$",
      "$\\frac{10}{\\sqrt{3}}\\text{ m}$"
    ],
    "correctAnswer": 1,
    "levelTarget": "etapa-5",
    "explanation": "La altura es el cateto opuesto al ángulo de $30^\\circ$: $h = 10 \\cdot \\sin(30^\\circ) = 10 \\cdot \\frac{1}{2} = 5\\text{ m}$."
  },

  // 8. APLICACIONES (etapa-9)
  {
    "id": "diag-8f",
    "area": "Aplicaciones",
    "dimension": "fundamento",
    "sublevel": "F",
    "topic": "Traducción algebraica de porcentajes",
    "question": "Un producto de precio $x$ recibe un descuento del $20\\%$. ¿Qué expresión representa su precio final?",
    "options": [
      "$0{,}8x$",
      "$x - 0{,}2$",
      "$0{,}2x$",
      "$1{,}2x$"
    ],
    "correctAnswer": 0,
    "levelTarget": "etapa-9",
    "explanation": "Descontar el $20\\%$ equivale a conservar el $80\\%$: $x - 0{,}2x = 0{,}8x$."
  },
  {
    "id": "diag-8e",
    "area": "Aplicaciones",
    "dimension": "ejecucion",
    "sublevel": "E",
    "topic": "Variaciones porcentuales sucesivas",
    "question": "A un artículo de $\\$1000$ se le aplica primero un descuento del $20\\%$ y luego otro descuento del $10\\%$ sobre el nuevo precio. ¿Cuánto cuesta al final?",
    "options": [
      "$\\$700$",
      "$\\$750$",
      "$\\$680$",
      "$\\$720$"
    ],
    "correctAnswer": 3,
    "levelTarget": "etapa-9",
    "explanation": "Tras el $20\\%$ queda $\\$800$; el $10\\%$ de $\\$800$ es $\\$80$, por lo que el precio final es $\\$720$ (no $\\$700$)."
  },
  {
    "id": "diag-8a",
    "area": "Aplicaciones",
    "dimension": "aplicacion",
    "sublevel": "A",
    "topic": "Modelización lineal en contexto",
    "question": "Un tanque tiene $120\\text{ L}$ de agua y pierde $15\\text{ L}$ por hora de forma constante. ¿Al cabo de cuántas horas quedará exactamente un cuarto de su capacidad inicial?",
    "options": [
      "$2\\text{ h}$",
      "$4\\text{ h}$",
      "$6\\text{ h}$",
      "$8\\text{ h}$"
    ],
    "correctAnswer": 2,
    "levelTarget": "etapa-9",
    "explanation": "Un cuarto de $120\\text{ L}$ son $30\\text{ L}$. Debe perder $120 - 30 = 90\\text{ L}$, lo que toma $\\frac{90}{15} = 6\\text{ h}$."
  }
];
