// Nuevos patrones adaptativos calibrados con el cuadernillo oficial de la Prueba Inicial
// Cada patrón cumple estrictamente L0:2, L1:3, L2:4, L3:4, L4:3, L5:2, L6:2 (20 preguntas c/u)

export const EXTRA_ADAPTIVE_PATTERNS = [
  {
    id: "patron-conjuntos-periodicos",
    title: "Conjuntos Periódicos y Subconjuntos",
    category: "Cap. 1 • Conjuntos PI",
    description: "Evaluación de conjuntos definidos por $\\sin(n\\pi/k)$, $\\cos(n\\pi/k)$ y conteo de subconjuntos con restricciones.",
    targetBankSize: 20,
    bank: [
      // Nivel 0 (2)
      {
        id: "cp-0-1", level: 0, type: "diagnostic",
        question: "Escribe por extensión el conjunto $A = \\{n \\in \\mathbb{N} : n^2 \\le 12\\}$ (con $\\mathbb{N} = \\{0, 1, 2, \\dots\\}$):",
        options: ["$\\{0, 1, 2, 3\\}$", "$\\{1, 2, 3\\}$", "$\\{0, 1, 2, 3, 4\\}$", "$\\{-3, -2, -1, 0, 1, 2, 3\\}$"],
        correctAnswer: 0,
        explanation: "Los naturales cuyo cuadrado es $\\le 12$ son $0, 1, 2, 3$ (ya que $4^2 = 16 > 12$)."
      },
      {
        id: "cp-0-2", level: 0, type: "diagnostic",
        question: "¿Cuántos elementos distintos tiene el conjunto $C = \\{(-1)^n : n \\in \\mathbb{N}\\}$?",
        options: ["$2$", "$1$", "Infinitos", "$0$"],
        correctAnswer: 0,
        explanation: "Para $n$ par vale $1$ y para $n$ impar vale $-1$. En un conjunto no se repiten elementos: $C = \\{-1, 1\\}$."
      },
      // Nivel 1 (3)
      {
        id: "cp-1-1", level: 1, type: "recognition",
        question: "¿Por qué un conjunto como $\\left\\{\\cos\\left(\\frac{n\\pi}{3}\\right) : n \\in \\mathbb{N}\\right\\}$ es finito aunque $n$ sea infinito?",
        options: [
          "Porque el coseno es periódico y los valores repetidos se cuentan una sola vez",
          "Porque $\\mathbb{N}$ es finito",
          "Porque $\\cos(n\\pi/3)$ siempre vale $0$ desde $n=6$",
          "Porque solo se evalúa $n=1$"
        ],
        correctAnswer: 0,
        explanation: "La periodicidad de $\\cos$ hace que los valores se repitan cíclicamente, y un conjunto no admite elementos duplicados."
      },
      {
        id: "cp-1-2", level: 1, type: "recognition",
        question: "¿Cuál es el período en $n$ de la sucesión $a_n = \\sin\\left(\\frac{n\\pi}{4}\\right)$?",
        options: ["$8$", "$4$", "$2$", "$\\pi$"],
        correctAnswer: 0,
        explanation: "$\\frac{(n+8)\\pi}{4} = \\frac{n\\pi}{4} + 2\\pi$, por lo que cada $8$ pasos el ciclo se repite."
      },
      {
        id: "cp-1-3", level: 1, type: "recognition",
        question: "Si $B \\cap D = \\{6, 8\\}$ y $B = \\{4, 6, 8\\}$, ¿qué información obligatoria obtenemos sobre $4$?",
        options: ["$4 \\notin D$", "$4 \\in D$", "$4$ es opcional en $D$", "$D = \\{4\\}$"],
        correctAnswer: 0,
        explanation: "Si $4$ perteneciera a $D$, entonces $4$ estaría en $B \\cap D$, contradiciendo que $B \\cap D = \\{6, 8\\}$."
      },
      // Nivel 2 (4)
      {
        id: "cp-2-1", level: 2, type: "mechanic",
        question: "Determina todos los elementos de $A = \\left\\{\\cos\\left(\\frac{n\\pi}{2}\\right) : n \\in \\mathbb{N}\\right\\}$:",
        options: ["$\\{-1, 0, 1\\}$", "$\\{0, 1\\}$", "$\\{-1, 1\\}$", "$\\{-1, -1/2, 0, 1/2, 1\\}$"],
        correctAnswer: 0,
        explanation: "Para $n=0,1,2,3$ se obtiene $1, 0, -1, 0$, luego se repite."
      },
      {
        id: "cp-2-2", level: 2, type: "mechanic",
        question: "Determina todos los elementos de $B = \\left\\{\\sin\\left(\\frac{n\\pi}{3}\\right) : n \\in \\mathbb{N}\\right\\}$:",
        options: [
          "$\\left\\{-\\frac{\\sqrt{3}}{2}, 0, \\frac{\\sqrt{3}}{2}\\right\\}$",
          "$\\left\\{-1, 0, 1\\right\\}$",
          "$\\left\\{-\\frac{1}{2}, 0, \\frac{1}{2}\\right\\}$",
          "$\\left\\{0, \\frac{\\sqrt{3}}{2}\\right\\}$"
        ],
        correctAnswer: 0,
        explanation: "Para $n=0,1,2,3,4,5$ se obtienen $0, \\frac{\\sqrt{3}}{2}, \\frac{\\sqrt{3}}{2}, 0, -\\frac{\\sqrt{3}}{2}, -\\frac{\\sqrt{3}}{2}$."
      },
      {
        id: "cp-2-3", level: 2, type: "mechanic",
        question: "Dados $A = \\{1, 2, 3, 4, 6, 8\\}$ y $B = \\{2, 3, 4, 5, 7, 9\\}$, calcula $A \\setminus B$:",
        options: ["$\\{1, 6, 8\\}$", "$\\{5, 7, 9\\}$", "$\\{2, 3, 4\\}$", "$\\{1, 5, 6, 7, 8, 9\\}$"],
        correctAnswer: 0,
        explanation: "$A \\setminus B$ contiene los elementos que están en $A$ pero no en $B$: $1, 6, 8$."
      },
      {
        id: "cp-2-4", level: 2, type: "mechanic",
        question: "Con los mismos $A = \\{1, 2, 3, 4, 6, 8\\}$ y $B = \\{2, 3, 4, 5, 7, 9\\}$, calcula $(A \\cup B) \\setminus \\{2, 3, 4\\}$:",
        options: ["$\\{1, 5, 6, 7, 8, 9\\}$", "$\\{1, 6, 8\\}$", "$\\{2, 3, 4\\}$", "$\\{1, 2, 3, 4, 5\\}$"],
        correctAnswer: 0,
        explanation: "$A \\cup B = \\{1,2,3,4,5,6,7,8,9\\}$. Al quitar $\\{2,3,4\\}$ queda $\\{1,5,6,7,8,9\\}$."
      },
      // Nivel 3 (4)
      {
        id: "cp-3-1", level: 3, type: "variation",
        question: "¿Cuántos elementos distintos tiene $A = \\left\\{\\sin\\left(\\frac{n\\pi}{4}\\right) : n \\in \\mathbb{N}\\right\\}$?",
        options: ["$5$", "$4$", "$8$", "$3$"],
        correctAnswer: 0,
        explanation: "Los valores posibles son $0, \\frac{\\sqrt{2}}{2}, 1, -\\frac{\\sqrt{2}}{2}, -1$: exactamente $5$ elementos distintos."
      },
      {
        id: "cp-3-2", level: 3, type: "variation",
        question: "Dados $B = \\{4, 6, 8\\}$ y $C = \\{4, 5, 6, 7, 8\\}$, ¿cuántos conjuntos $D$ cumplen $D \\subset C$, $\\{6, 7\\} \\subset D$ y $B \\cap D = \\{6, 8\\}$?",
        options: ["$2$", "$1$", "$4$", "$8$"],
        correctAnswer: 0,
        explanation: "$6, 7, 8 \\in D$ y $4 \\notin D$. El único elemento por decidir es $5$, dando $2$ conjuntos posibles: $\\{6,7,8\\}$ y $\\{5,6,7,8\\}$."
      },
      {
        id: "cp-3-3", level: 3, type: "contrast", isContrast: true,
        question: "⚡ CONTRASTE: ¿Cuántos elementos tiene $D = \\{x \\in \\mathbb{R} : x^2 - x + 2 = 0\\}$?",
        options: ["$0$ (conjunto vacío $\\emptyset$)", "$2$", "$1$", "Infinitos"],
        correctAnswer: 0,
        explanation: "El discriminante es $\\Delta = (-1)^2 - 4(1)(2) = -7 < 0$. No tiene raíces reales, por lo que $D = \\emptyset$."
      },
      {
        id: "cp-3-4", level: 3, type: "trap", isTrap: true,
        question: "⚠️ TRAMPA: ¿Cuántos elementos tiene $\\left\\{\\cos\\left(\\frac{n\\pi}{3}\\right) : n \\in \\mathbb{N}\\right\\}$?",
        options: ["$4$", "$6$", "$3$", "$5$"],
        correctAnswer: 0,
        explanation: "Los valores son $1, \\frac{1}{2}, -\\frac{1}{2}, -1$ (los demás se repiten). Son $4$ elementos distintos."
      },
      // Nivel 4 (3)
      {
        id: "cp-4-1", level: 4, type: "integration",
        question: "Si $U = \\{1, 2, 3, 4, 5, 6\\}$, $A = \\{1, 2, 3\\}$ y $A \\cap B = \\{2\\}$, ¿cuántos subconjuntos $B \\subset U$ cumplen esa condición?",
        options: ["$8$", "$4$", "$16$", "$2$"],
        correctAnswer: 0,
        explanation: "$2 \\in B$, mientras $1, 3 \\notin B$. Los elementos $\\{4, 5, 6\\}$ pueden estar o no: $2^3 = 8$ conjuntos."
      },
      {
        id: "cp-4-2", level: 4, type: "integration",
        question: "Sea $E = \\left\\{\\sin\\left(\\frac{n\\pi}{4}\\right) + \\cos\\left(\\frac{n\\pi}{4}\\right) : n \\in \\mathbb{N}\\right\\}$. ¿Cuál es el máximo elemento de $E$?",
        options: ["$\\sqrt{2}$", "$1$", "$2$", "$\\frac{\\sqrt{2}}{2}$"],
        correctAnswer: 0,
        explanation: "Para $n = 1$, $\\sin(\\pi/4) + \\cos(\\pi/4) = \\frac{\\sqrt{2}}{2} + \\frac{\\sqrt{2}}{2} = \\sqrt{2}$, que es el máximo posible."
      },
      {
        id: "cp-4-3", level: 4, type: "integration",
        question: "Determina la suma de los elementos de $A = \\{x \\in \\mathbb{Z} : x^2 - 4x \\le 0\\}$:",
        options: ["$10$", "$6$", "$4$", "$15$"],
        correctAnswer: 0,
        explanation: "$x(x-4) \\le 0 \\implies 0 \\le x \\le 4$. Enteros: $\\{0, 1, 2, 3, 4\\}$, cuya suma es $10$."
      },
      // Nivel 5 (2)
      {
        id: "cp-5-1", level: 5, type: "transfer",
        question: "¿Cuántos elementos tiene el conjunto imagen de $f(n) = \\cos\\left(\\frac{n\\pi}{6}\\right)$ para $n \\in \\mathbb{N}$?",
        options: ["$7$", "$12$", "$6$", "$5$"],
        correctAnswer: 0,
        explanation: "Los valores distintos de $\\cos(n\\pi/6)$ son $\\pm 1, \\pm \\frac{\\sqrt{3}}{2}, \\pm \\frac{1}{2}, 0$: en total $7$ valores."
      },
      {
        id: "cp-5-2", level: 5, type: "transfer",
        question: "Sean $A = \\{x \\in \\mathbb{R} : |x - 2| < 3\\}$ y $B = [0, 6]$. Determina $A \\cap B$:",
        options: ["$[0, 5)$", "$(-1, 6]$", "$[0, 5]$", "$(-1, 5)$"],
        correctAnswer: 0,
        explanation: "$A = (-1, 5)$. Intersectado con $[0, 6]$ da $[0, 5)$."
      },
      // Nivel 6 (2)
      {
        id: "cp-6-1", level: 6, type: "fing",
        question: "⭐ ESTILO PI: Dados $B = \\{x \\in \\mathbb{N} : 3 \\text{ divide a } x \\text{ y } 1 < x < 13\\}$ y $C = \\{x \\in \\mathbb{N} : 1 < x < 13\\}$, ¿cuántos $D \\subset C$ cumplen $\\{3, 4, 6\\} \\subset D$ y $B \\cap D = \\{3, 6\\}$?",
        options: ["$2^6 = 64$", "$2^8 = 256$", "$2^4 = 16$", "$2^7 = 128$"],
        correctAnswer: 0,
        explanation: "$B = \\{3,6,9,12\\}$ y $C = \\{2,3,\\dots,12\\}$ (11 elementos). $3,4,6 \\in D$ y $9,12 \\notin D$ (5 fijos). Quedan $11 - 5 = 6$ elementos libres: $2^6 = 64$."
      },
      {
        id: "cp-6-2", level: 6, type: "fing",
        question: "⭐ ESTILO PI: ¿Cuál es el conjunto $S = \\{x \\in \\mathbb{N} : \\text{múltiplos de } 3 < 17 \\text{ o múltiplos de } 5 < 16\\}$ (con $0 \\in \\mathbb{N}$)?",
        options: [
          "$\\{0, 3, 5, 6, 9, 10, 12, 15\\}$",
          "$\\{3, 5, 6, 9, 10, 12, 15\\}$",
          "$\\{0, 15\\}$",
          "$\\{0, 3, 5, 6, 9, 10, 12\\}$"
        ],
        correctAnswer: 0,
        explanation: "Múltiplos de 3 menores que 17: $\\{0,3,6,9,12,15\\}$. Múltiplos de 5 menores que 16: $\\{0,5,10,15\\}$. La unión es $\\{0,3,5,6,9,10,12,15\\}$."
      }
    ]
  },
  {
    id: "patron-conteo-restricciones",
    title: "Conteo y Combinatoria con Restricciones",
    category: "Cap. 4 • Combinatoria PI",
    description: "Principio multiplicativo, banderas, matrículas, restricciones de adyacencia y combinaciones.",
    targetBankSize: 20,
    bank: [
      // Nivel 0 (2)
      {
        id: "cr-0-1", level: 0, type: "diagnostic",
        question: "Se quiere colorear una bandera de 3 franjas usando 4 colores disponibles. Si se pueden repetir colores, ¿de cuántas formas puede hacerse?",
        options: ["$64$", "$24$", "$12$", "$16$"],
        correctAnswer: 0,
        explanation: "Por principio multiplicativo: $4 \\times 4 \\times 4 = 4^3 = 64$."
      },
      {
        id: "cr-0-2", level: 0, type: "diagnostic",
        question: "En la misma bandera de 3 franjas con 4 colores, si NO se pueden repetir colores, ¿cuántas banderas hay?",
        options: ["$24$", "$64$", "$12$", "$36$"],
        correctAnswer: 0,
        explanation: "$4 \\times 3 \\times 2 = 24$."
      },
      // Nivel 1 (3)
      {
        id: "cr-1-1", level: 1, type: "recognition",
        question: "¿Qué diferencia la restricción 'franjas contiguas distintas' de 'no repetir ningún color' en una bandera de 3 franjas?",
        options: [
          "En franjas contiguas distintas, la 1ª y la 3ª franja SÍ pueden tener el mismo color",
          "No hay ninguna diferencia",
          "En franjas contiguas distintas solo se usan 2 colores",
          "Se pueden repetir colores contiguos"
        ],
        correctAnswer: 0,
        explanation: "La franja 1 y la 3 no son contiguas, así que pueden coincidir."
      },
      {
        id: "cr-1-2", level: 1, type: "recognition",
        question: "En una pastelería hay 6 tipos de pasteles y se eligen 4 distintos para llevar en una caja sin importar el orden. ¿Qué herramienta corresponde?",
        options: ["Combinaciones $\\binom{6}{4}$", "Arreglos $6 \\times 5 \\times 4 \\times 3$", "Potencia $6^4$", "Permutaciones $4!$"],
        correctAnswer: 0,
        explanation: "Como no importa el orden en la caja, es una combinación $\\binom{6}{4} = 15$."
      },
      {
        id: "cr-1-3", level: 1, type: "recognition",
        question: "Al contar cadenas binarias de 6 bits donde el primer bit es 1 y los últimos dos son 0, ¿cuántos bits quedan libres?",
        options: ["$3$ bits", "$6$ bits", "$4$ bits", "$2$ bits"],
        correctAnswer: 0,
        explanation: "De 6 posiciones, 3 están fijas ($1, \\_, \\_, \\_, 0, 0$), quedan $3$ bits libres."
      },
      // Nivel 2 (4)
      {
        id: "cr-2-1", level: 2, type: "mechanic",
        question: "Bandera de 3 franjas con 4 colores, tal que franjas contiguas tengan distinto color:",
        options: ["$36$", "$24$", "$64$", "$48$"],
        correctAnswer: 0,
        explanation: "Franja 1: 4 opciones. Franja 2 (distinta de la 1): 3 opciones. Franja 3 (distinta de la 2): 3 opciones. Total: $4 \\times 3 \\times 3 = 36$."
      },
      {
        id: "cr-2-2", level: 2, type: "mechanic",
        question: "¿Cuántos números binarios de 6 bits tienen el primer dígito 1 y los últimos dos dígitos 0?",
        options: ["$8$", "$16$", "$4$", "$64$"],
        correctAnswer: 0,
        explanation: "Quedan 3 posiciones binarias libres: $2^3 = 8$."
      },
      {
        id: "cr-2-3", level: 2, type: "mechanic",
        question: "Calcula el valor de $\\frac{5!}{2! + 3!}$:",
        options: ["$15$", "$20$", "$10$", "$12$"],
        correctAnswer: 0,
        explanation: "$5! = 120$, $2! + 3! = 2 + 6 = 8$, y $120 / 8 = 15$."
      },
      {
        id: "cr-2-4", level: 2, type: "mechanic",
        question: "En una pastelería hay 6 tipos de pasteles distintos. ¿De cuántas formas se pueden elegir 4 tipos diferentes?",
        options: ["$15$", "$360$", "$24$", "$120$"],
        correctAnswer: 0,
        explanation: "$\\binom{6}{4} = \\frac{6 \\times 5}{2} = 15$."
      },
      // Nivel 3 (4)
      {
        id: "cr-3-1", level: 3, type: "variation",
        question: "Bandera de 3 franjas con 4 colores donde la primera y última franja deben ser diferentes:",
        options: ["$48$", "$36$", "$24$", "$64$"],
        correctAnswer: 0,
        explanation: "1ª franja: 4; 3ª franja (distinta de la 1ª): 3; 2ª franja (sin restricción): 4. Total: $4 \\times 4 \\times 3 = 48$."
      },
      {
        id: "cr-3-2", level: 3, type: "variation",
        question: "Una matrícula tiene 3 letras (de 26) y 4 dígitos (de 10), permitiendo repeticiones. ¿Cuántas tienen solo vocales (5) y dígitos pares (5)?",
        options: ["$5^7$", "$5^3 \\cdot 4^4$", "$26^3 \\cdot 10^4$", "$5! \\cdot 4!$"],
        correctAnswer: 0,
        explanation: "5 vocales en cada una de las 3 letras ($5^3$) y 5 pares $\\{0,2,4,6,8\\}$ en cada uno de los 4 dígitos ($5^4$): $5^3 \\cdot 5^4 = 5^7$."
      },
      {
        id: "cr-3-3", level: 3, type: "contrast", isContrast: true,
        question: "⚡ CONTRASTE: De 5 personas elegimos un comité de 3 (sin cargos) vs una terna (Presidente, Sec., Tes.). ¿Cuántas formas hay respectivamente?",
        options: ["$10$ y $60$", "$60$ y $10$", "$10$ y $10$", "$20$ y $60$"],
        correctAnswer: 0,
        explanation: "Sin orden: $\\binom{5}{3} = 10$. Con orden (cargos): $5 \\times 4 \\times 3 = 60$."
      },
      {
        id: "cr-3-4", level: 3, type: "trap", isTrap: true,
        question: "⚠️ TRAMPA: ¿Cuántos códigos de 3 dígitos distintos se pueden formar con $\\{0, 1, 2, 3, 4\\}$ si el primer dígito NO puede ser $0$?",
        options: ["$48$", "$60$", "$100$", "$36$"],
        correctAnswer: 0,
        explanation: "1er dígito: 4 opciones ($1,2,3,4$). 2do dígito (ya puede ser $0$): 4 opciones. 3er dígito: 3 opciones. Total: $4 \\times 4 \\times 3 = 48$."
      },
      // Nivel 4 (3)
      {
        id: "cr-4-1", level: 4, type: "integration",
        question: "¿Cuántas palabras de 4 letras distintas se pueden formar con $\{A, B, C, D, E\}$ que empiecen con vocal?",
        options: ["$48$", "$120$", "$24$", "$72$"],
        correctAnswer: 0,
        explanation: "1ª letra: 2 vocales ($A, E$). Quedan 4, 3, 2 letras: $2 \\times 4 \\times 3 \\times 2 = 48$."
      },
      {
        id: "cr-4-2", level: 4, type: "integration",
        question: "¿Cuántos subconjuntos de 2 elementos tiene un conjunto de 7 elementos?",
        options: ["$21$", "$42$", "$14$", "$49$"],
        correctAnswer: 0,
        explanation: "$\\binom{7}{2} = \\frac{7 \\times 6}{2} = 21$."
      },
      {
        id: "cr-4-3", level: 4, type: "integration",
        question: "Con los dígitos $\\{1, 2, 3, 4, 5\\}$ con repetición permitida, ¿cuántos números pares de 3 cifras existen?",
        options: ["$50$", "$60$", "$125$", "$24$"],
        correctAnswer: 0,
        explanation: "Último dígito par ($2$ o $4$): 2 opciones. Primeros dos dígitos: $5 \\times 5$. Total: $5 \\times 5 \\times 2 = 50$."
      },
      // Nivel 5 (2)
      {
        id: "cr-5-1", level: 5, type: "transfer",
        question: "¿Cuántos números de 3 dígitos (del 100 al 999) tienen al menos un dígito repetido?",
        options: ["$252$", "$648$", "$900$", "$180$"],
        correctAnswer: 0,
        explanation: "Total de 3 cifras: $900$. Sin repeticiones: $9 \\times 9 \\times 8 = 648$. Por complemento: $900 - 648 = 252$."
      },
      {
        id: "cr-5-2", level: 5, type: "transfer",
        question: "¿De cuántas formas se pueden sentar 4 personas en una fila si 2 de ellas (Ana y Luis) deben quedar juntas?",
        options: ["$12$", "$24$", "$6$", "$8$"],
        correctAnswer: 0,
        explanation: "Tratamos al bloque (Ana, Luis) como 1 unidad: $3! = 6$ ordenamientos, multiplicado por $2!$ formas internas $= 12$."
      },
      // Nivel 6 (2)
      {
        id: "cr-6-1", level: 6, type: "fing",
        question: "⭐ ESTILO PI: En una bandera de 4 franjas verticales con 4 colores disponibles, ¿cuántas banderas tienen franjas contiguas de distinto color?",
        options: ["$108$", "$24$", "$256$", "$81$"],
        correctAnswer: 0,
        explanation: "$4 \\times 3 \\times 3 \\times 3 = 108$."
      },
      {
        id: "cr-6-2", level: 6, type: "fing",
        question: "⭐ ESTILO PI: De un grupo de 5 hombres y 4 mujeres se elige un equipo de 3 personas con al menos 1 mujer. ¿Cuántos equipos hay?",
        options: ["$74$", "$84$", "$10$", "$60$"],
        correctAnswer: 0,
        explanation: "Total de equipos: $\\binom{9}{3} = 84$. Equipos sin mujeres (solo hombres): $\\binom{5}{3} = 10$. Con al menos 1 mujer: $84 - 10 = 74$."
      }
    ]
  },
  {
    id: "patron-inecuaciones-racionales",
    title: "Inecuaciones Racionales y Tabla de Signos",
    category: "Cap. 3 • Inecuaciones PI",
    description: "Pasaje a cero, estudio de signos en cocientes, exclusión de raíces del denominador e inecuaciones con raíces.",
    targetBankSize: 20,
    bank: [
      // Nivel 0 (2)
      {
        id: "ir-0-1", level: 0, type: "diagnostic",
        question: "Resuelve la inecuación lineal $4 - 3x \\ge 6$:",
        options: ["$x \\le -\\frac{2}{3}$", "$x \\ge -\\frac{2}{3}$", "$x \\le \\frac{2}{3}$", "$x \\ge \\frac{2}{3}$"],
        correctAnswer: 0,
        explanation: "$-3x \\ge 2 \\implies x \\le -\\frac{2}{3}$ (al dividir por $-3$ se invierte la desigualdad)."
      },
      {
        id: "ir-0-2", level: 0, type: "diagnostic",
        question: "¿Qué valor está siempre prohibido en el conjunto solución de $\\frac{2 - x}{1 + x} \\le 0$?",
        options: ["$x = -1$", "$x = 2$", "$x = 0$", "$x = 1$"],
        correctAnswer: 0,
        explanation: "El denominador $1 + x$ se anula en $x = -1$, por lo que $x = -1$ nunca pertenece al dominio."
      },
      // Nivel 1 (3)
      {
        id: "ir-1-1", level: 1, type: "recognition",
        question: "Para resolver $\\frac{x - 3}{x + 2} \\le 1$, ¿por qué es INCORRECTO multiplicar ambos lados por $(x + 2)$ directamente?",
        options: [
          "Porque $(x + 2)$ cambia de signo según el valor de $x$ y alteraría el sentido de $\\le$",
          "Porque $(x + 2)$ siempre es negativo",
          "Porque $1$ no puede multiplicarse por $(x + 2)$",
          "Sí es correcto multiplicar directamente"
        ],
        correctAnswer: 0,
        explanation: "Solo se puede multiplicar una desigualdad por una expresión si conocemos su signo con certeza. Debe pasarse el $1$ restando."
      },
      {
        id: "ir-1-2", level: 1, type: "recognition",
        question: "¿Cuál es el primer paso seguro para resolver $\\frac{x}{x - 1} < \\frac{2x + 1}{x}$?",
        options: [
          "Restar $\\frac{2x + 1}{x}$ para comparar con $0$ y sacar denominador común",
          "Multiplicar en cruz $x^2 < (2x + 1)(x - 1)$",
          "Cancelar $x$ en ambos miembros",
          "Elevar ambos miembros al cuadrado"
        ],
        correctAnswer: 0,
        explanation: "Pasar todo a un miembro $\\frac{x}{x-1} - \\frac{2x+1}{x} < 0$ permite estudiar el signo del cociente."
      },
      {
        id: "ir-1-3", level: 1, type: "recognition",
        question: "En una inecuación $\\frac{N(x)}{D(x)} \\le 0$, ¿cómo se incluyen o excluyen las raíces críticas?",
        options: [
          "Se incluyen las raíces de $N(x)$ (si $D(x)\\neq 0$) y siempre se excluyen las de $D(x)$",
          "Se incluyen todas las raíces",
          "Se excluyen todas las raíces",
          "Se incluyen solo las de $D(x)$"
        ],
        correctAnswer: 0,
        explanation: "El numerador puede valer $0$ (por el $\\le$), pero el denominador nunca puede ser $0$."
      },
      // Nivel 2 (4)
      {
        id: "ir-2-1", level: 2, type: "mechanic",
        question: "Resuelve $\\frac{2 - x}{1 + x} \\le 0$:",
        options: [
          "$(-\\infty, -1) \\cup [2, +\\infty)$",
          "$[-1, 2]$",
          "$(-1, 2]$",
          "$(-\\infty, -1] \\cup [2, +\\infty)$"
        ],
        correctAnswer: 0,
        explanation: "Raíces: $x=2$ (cerrado) y $x=-1$ (abierto). Probando $x=0$: $\\frac{2}{1} > 0$. Signo $\\le 0$ en $(-\\infty, -1) \\cup [2, +\\infty)$."
      },
      {
        id: "ir-2-2", level: 2, type: "mechanic",
        question: "Resuelve $x^2 + 4x + 1 \\ge 0$:",
        options: [
          "$(-\\infty, -2 - \\sqrt{3}] \\cup [-2 + \\sqrt{3}, +\\infty)$",
          "$[-2 - \\sqrt{3}, -2 + \\sqrt{3}]$",
          "$(-\\infty, -4] \\cup [-1, +\\infty)$",
          "$\\mathbb{R}$"
        ],
        correctAnswer: 0,
        explanation: "Raíces de $x^2+4x+1=0$: $x = -2 \\pm \\sqrt{3}$. Parábola cóncava positiva, luego $\\ge 0$ fuera de las raíces."
      },
      {
        id: "ir-2-3", level: 2, type: "mechanic",
        question: "Resuelve $0 \\le 1 - x < 1$:",
        options: ["$(0, 1]$", "$[0, 1)$", "$[0, 1]$", "$(-1, 0]$"],
        correctAnswer: 0,
        explanation: "Restando $1$: $-1 \\le -x < 0$. Multiplicando por $-1$: $0 < x \\le 1$, es decir $(0, 1]$."
      },
      {
        id: "ir-2-4", level: 2, type: "mechanic",
        question: "Resuelve $\\frac{1}{x} + \\frac{1}{x + 1} > 0$:",
        options: [
          "$(-1, -1/2) \\cup (0, +\\infty)$",
          "$(-\\infty, -1) \\cup (-1/2, 0)$",
          "$(-1/2, +\\infty)$",
          "$(0, +\\infty)$"
        ],
        correctAnswer: 0,
        explanation: "$\\frac{2x + 1}{x(x + 1)} > 0$. Puntos críticos: $-1, -1/2, 0$. Positivo en $(-1, -1/2) \\cup (0, +\\infty)$."
      },
      // Nivel 3 (4)
      {
        id: "ir-3-1", level: 3, type: "variation",
        question: "Resuelve $x(x - 1)(x - 2)(x - 3) < 0$:",
        options: [
          "$(0, 1) \\cup (2, 3)$",
          "$(-\\infty, 0) \\cup (1, 2) \\cup (3, +\\infty)$",
          "$(0, 3)$",
          "$[0, 1] \\cup [2, 3]$"
        ],
        correctAnswer: 0,
        explanation: "Cuatro raíces simples $0, 1, 2, 3$. Para $x > 3$ es positivo; alterna signos: negativo en $(0, 1) \\cup (2, 3)$."
      },
      {
        id: "ir-3-2", level: 3, type: "variation",
        question: "Resuelve $\\frac{x - 3}{x + 2} \\le 1$:",
        options: ["$(-2, +\\infty)$", "$(-\\infty, -2)$", "$[-2, 3]$", "$\\mathbb{R} \\setminus \\{-2\\}$"],
        correctAnswer: 0,
        explanation: "$\\frac{x-3}{x+2} - 1 = \\frac{-5}{x+2} \\le 0 \\iff x + 2 > 0 \\iff x \\in (-2, +\\infty)$."
      },
      {
        id: "ir-3-3", level: 3, type: "contrast", isContrast: true,
        question: "⚡ CONTRASTE: Compara $\\frac{x^2}{x - 1} \\ge 0$ con $\\frac{x}{x - 1} \\ge 0$. ¿En qué cambia la solución?",
        options: [
          "En la primera, $x=0$ es un punto aislado de solución y $( -\\infty, 0 ]$ no cambia el signo al cruzar $0$",
          "Tienen exactamente la misma solución",
          "En la primera $x=1$ está incluido",
          "En la primera el resultado es $[0, 1)$"
        ],
        correctAnswer: 0,
        explanation: "$x^2 \\ge 0$ siempre, así que $\\frac{x^2}{x-1} \\ge 0 \\iff x \\in \\{0\\} \\cup (1, +\\infty)$, mientras $\\frac{x}{x-1} \\ge 0 \\iff (-\\infty, 0] \\cup (1, +\\infty)$."
      },
      {
        id: "ir-3-4", level: 3, type: "trap", isTrap: true,
        question: "⚠️ TRAMPA: ¿Cuál es la solución de $\\frac{x^2 + 1}{x - 2} \\le 0$?",
        options: ["$(-\\infty, 2)$", "$(-\\infty, 2]$", "$\\emptyset$", "$(2, +\\infty)$"],
        correctAnswer: 0,
        explanation: "$x^2 + 1 > 0$ para todo $x \\in \\mathbb{R}$, por lo que el cociente es $\\le 0$ si y solo si $x - 2 < 0 \\iff x < 2$."
      },
      // Nivel 4 (3)
      {
        id: "ir-4-1", level: 4, type: "integration",
        question: "Resuelve la inecuación con radical: $\\sqrt{x + 4} < x$",
        options: [
          "$x > \\frac{1 + \\sqrt{17}}{2}$",
          "$x \\ge -4$",
          "$\\frac{1 - \\sqrt{17}}{2} < x < \\frac{1 + \\sqrt{17}}{2}$",
          "$x > 4$"
        ],
        correctAnswer: 0,
        explanation: "Exige $x > 0$ (pues $\\sqrt{x+4} \\ge 0$) y $x + 4 < x^2 \\iff x^2 - x - 4 > 0$. Con $x > 0$ queda $x > \\frac{1+\\sqrt{17}}{2}$."
      },
      {
        id: "ir-4-2", level: 4, type: "integration",
        question: "Halla el dominio real de $f(x) = \\sqrt{\\frac{x - 1}{x + 3}}$:",
        options: [
          "$(-\\infty, -3) \\cup [1, +\\infty)$",
          "$(-3, 1]$",
          "$[1, +\\infty)$",
          "$(-\\infty, -3] \\cup [1, +\\infty)$"
        ],
        correctAnswer: 0,
        explanation: "$\\frac{x-1}{x+3} \\ge 0$ con $x \\neq -3$ da $(-\\infty, -3) \\cup [1, +\\infty)$."
      },
      {
        id: "ir-4-3", level: 4, type: "integration",
        question: "Resuelve $\\frac{x + 1}{x - 2} < 2$:",
        options: [
          "$(-\\infty, 2) \\cup (5, +\\infty)$",
          "$(2, 5)$",
          "$(-\\infty, 2] \\cup [5, +\\infty)$",
          "$(5, +\\infty)$"
        ],
        correctAnswer: 0,
        explanation: "$\\frac{x+1}{x-2} - 2 < 0 \\iff \\frac{5 - x}{x - 2} < 0$. Raíces $2$ y $5$; negativo en $(-\\infty, 2) \\cup (5, +\\infty)$."
      },
      // Nivel 5 (2)
      {
        id: "ir-5-1", level: 5, type: "transfer",
        question: "Determina el conjunto donde $f(x) = \\log\\left(\\frac{x - 2}{x + 1}\\right)$ está definida en $\\mathbb{R}$:",
        options: [
          "$(-\\infty, -1) \\cup (2, +\\infty)$",
          "$(-1, 2)$",
          "$(-\\infty, -1) \\cup [2, +\\infty)$",
          "$(2, +\\infty)$"
        ],
        correctAnswer: 0,
        explanation: "El logaritmo exige argumento estrictamente positivo: $\\frac{x-2}{x+1} > 0 \\iff x \\in (-\\infty, -1) \\cup (2, +\\infty)$."
      },
      {
        id: "ir-5-2", level: 5, type: "transfer",
        question: "¿Para qué valores de $x \\in \\mathbb{R}$ se cumple $\\sqrt{x^2 + 1} > x - 1$?",
        options: [
          "$\\mathbb{R}$ (todos los reales)",
          "$x < 1$",
          "$x > 0$",
          "$(1, +\\infty)$"
        ],
        correctAnswer: 0,
        explanation: "Si $x < 1$, el lado izquierdo es $> 0$ y el derecho $< 0$ (siempre cierto). Si $x \\ge 1$, elevando al cuadrado queda $x^2+1 > x^2-2x+1 \\iff 2x > 0$, también cierto. Solución: $\\mathbb{R}$."
      },
      // Nivel 6 (2)
      {
        id: "ir-6-1", level: 6, type: "fing",
        question: "⭐ ESTILO PI: Resuelve en $\\mathbb{R}$ la inecuación $(x^2 - 4)(x - 1) \\ge 0$:",
        options: [
          "$[-2, 1] \\cup [2, +\\infty)$",
          "$(-\\infty, -2] \\cup [1, 2]$",
          "$[-2, 2]$",
          "$[1, +\\infty)$"
        ],
        correctAnswer: 0,
        explanation: "Raíces: $-2, 1, 2$. Para $x > 2$ es $>0$. Alterna signos: $\\ge 0$ en $[-2, 1] \\cup [2, +\\infty)$."
      },
      {
        id: "ir-6-2", level: 6, type: "fing",
        question: "⭐ ESTILO PI: ¿Cuál es el conjunto solución de $\\frac{|x| - 2}{x - 1} > 0$?",
        options: [
          "$(-2, 1) \\cup (2, +\\infty)$",
          "$(-\\infty, -2) \\cup (2, +\\infty)$",
          "$(1, 2)$",
          "$(-2, 2) \\setminus \\{1\\}$"
        ],
        correctAnswer: 0,
        explanation: "$|x|-2 > 0$ si $|x|>2$, y $<0$ en $(-2,2)$. Combinando signos con $x-1$: positivo en $(-2, 1) \\cup (2, +\\infty)$."
      }
    ]
  }
];
