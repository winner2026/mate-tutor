// Calibración oficial de la Prueba Inicial (PI) basada en:
// Prueba Inicial Fing/ejercicios_preparacion_prueba (2).pdf (Matemática Inicial - 8 capítulos)
// Nota metodológica: el cuadernillo de preparación define los contenidos oficiales de referencia,
// pero no permite determinar por sí solo la frecuencia estadística de cada tema en una prueba real.

export const PI_METHODOLOGICAL_NOTE =
  "El cuadernillo oficial de Matemática Inicial establece los contenidos y competencias de referencia de la Prueba Inicial. No se asignan pesos estadísticos artificiales sin disponer de pruebas PI oficiales comparables.";

export const PI_CHAPTERS = [
  {
    id: "pi-cap-1",
    chapterNumber: 1,
    title: "Conjuntos",
    track: "PI",
    sourceReference: "ejercicios_preparacion_prueba (2).pdf — Cap. 1 (Ej. 1.1–1.5)",
    curriculumLevelIds: ["etapa-1"],
    topicIds: ["conjuntos-producto-cartesiano"],
    prerequisites: [],
    competencies: [
      {
        id: "pi-comp-conj-ext-comp",
        name: "Descripción por extensión y comprensión",
        subcompetencies: ["Conjuntos numéricos N, Z, R", "Condiciones lógicas de pertenencia"]
      },
      {
        id: "pi-comp-conj-periodicos",
        name: "Conjuntos periódicos trigonométricos",
        subcompetencies: ["Evaluación de sin(nπ/k) y cos(nπ/k) para n∈N", "Eliminación de elementos repetidos"]
      },
      {
        id: "pi-comp-conj-ops",
        name: "Operaciones y subconjuntos con restricciones",
        subcompetencies: ["Unión, intersección y diferencia A\\B", "Conteo de subconjuntos posibles"]
      }
    ]
  },
  {
    id: "pi-cap-2",
    chapterNumber: 2,
    title: "Lógica",
    track: "PI",
    sourceReference: "ejercicios_preparacion_prueba (2).pdf — Cap. 2 (Ej. 2.1–2.4)",
    curriculumLevelIds: ["etapa-2"],
    topicIds: ["logica-demostraciones"],
    prerequisites: ["pi-comp-conj-ext-comp"],
    competencies: [
      {
        id: "pi-comp-log-negacion",
        name: "Negación de proposiciones y desigualdades",
        subcompetencies: ["Negación de cuantificadores (todos ↔ algún no)", "Negación de <, ≤, ∈, ="]
      },
      {
        id: "pi-comp-log-implicacion",
        name: "Implicación y contrarrecíproco",
        subcompetencies: ["Equivalencia (P ⇒ Q) ≡ (¬Q ⇒ ¬P)", "Identificación de recíproco vs contrarrecíproco"]
      },
      {
        id: "pi-comp-log-cuantificadores",
        name: "Uso de cuantificadores ∀ y ∃",
        subcompetencies: ["Distinción entre identidad algebraica (∀) y ecuación (∃)"]
      }
    ]
  },
  {
    id: "pi-cap-3",
    chapterNumber: 3,
    title: "Álgebra: Operatoria, Ecuaciones e Inecuaciones",
    track: "PI",
    sourceReference: "ejercicios_preparacion_prueba (2).pdf — Cap. 3 (Ej. 3.1–3.10)",
    curriculumLevelIds: ["etapa-0", "etapa-3"],
    topicIds: ["aritmetica-operatoria", "factorizacion-ruffini", "inecuaciones-valor-absoluto", "sistemas-circunferencia"],
    prerequisites: [],
    competencies: [
      {
        id: "pi-comp-alg-operatoria",
        name: "Operatoria básica sin calculadora",
        subcompetencies: ["Fracciones compuestas", "Potencias negativas", "Factoriales", "Simplificación de radicales"]
      },
      {
        id: "pi-comp-alg-factorizacion",
        name: "Factorización y raíces de polinomios",
        subcompetencies: ["Factor común y diferencia de cuadrados", "Trinomios y cubos", "Regla de Ruffini"]
      },
      {
        id: "pi-comp-alg-trampas",
        name: "Identidades y trampas algebraicas",
        subcompetencies: ["√(x²) = |x|", "Prohibición de distribuir inversos o cancelar divisores nulos"]
      },
      {
        id: "pi-comp-alg-inecuaciones",
        name: "Inecuaciones y valor absoluto",
        subcompetencies: ["Tabla de signos en cocientes/productos", "Inecuaciones con radicales", "Valor absoluto |A| < k, |A| ≥ k, doble valor absoluto"]
      },
      {
        id: "pi-comp-alg-sistemas",
        name: "Sistemas de ecuaciones lineales 2×2",
        subcompetencies: ["Resolución por sustitución/reducción", "Compatibilidad e incompatibilidad"]
      }
    ]
  },
  {
    id: "pi-cap-4",
    chapterNumber: 4,
    title: "Combinatoria",
    track: "PI",
    sourceReference: "ejercicios_preparacion_prueba (2).pdf — Cap. 4 (Ej. 4.1–4.3)",
    curriculumLevelIds: ["etapa-1"],
    topicIds: ["combinatoria-conteo"],
    prerequisites: ["pi-comp-conj-ops"],
    competencies: [
      {
        id: "pi-comp-comb-multiplicativo",
        name: "Principio multiplicativo y restricciones",
        subcompetencies: ["Con y sin repetición", "Restricciones de adyacencia o extremos", "Cadenas binarias"]
      },
      {
        id: "pi-comp-comb-seleccion",
        name: "Permutaciones y combinaciones",
        subcompetencies: ["Distinción de cuándo importa el orden", "Coeficiente binomial C(n,k)"]
      }
    ]
  },
  {
    id: "pi-cap-5",
    chapterNumber: 5,
    title: "Funciones",
    track: "PI",
    sourceReference: "ejercicios_preparacion_prueba (2).pdf — Cap. 5 (Ej. 5.1–5.6)",
    curriculumLevelIds: ["etapa-4"],
    topicIds: ["funciones-composicion-inversa"],
    prerequisites: ["pi-comp-alg-inecuaciones", "pi-comp-conj-ops"],
    competencies: [
      {
        id: "pi-comp-func-clasificacion",
        name: "Inyectividad, sobreyectividad y biyectividad",
        subcompetencies: ["Dependencia del dominio y codominio", "Existencia de función inversa"]
      },
      {
        id: "pi-comp-func-composicion",
        name: "Evaluación, tramos y composición",
        subcompetencies: ["Dominio de f∘g", "Funciones definidas por tramos", "Traducción a lenguaje formal"]
      },
      {
        id: "pi-comp-func-transformaciones",
        name: "Transformaciones gráficas",
        subcompetencies: ["f(x±a), f(x)±b, f(-x), -f(x), k·f(x)"]
      }
    ]
  },
  {
    id: "pi-cap-6",
    chapterNumber: 6,
    title: "Límites, Continuidad y Derivadas (Introductorio PI)",
    track: "PI",
    sourceReference: "ejercicios_preparacion_prueba (2).pdf — Cap. 6 (Ej. 6.1–6.14)",
    curriculumLevelIds: ["etapa-6", "etapa-7", "etapa-8"],
    topicIds: ["limites-indeterminaciones", "continuidad-empalmes", "derivadas-tangente-monotonia"],
    prerequisites: ["pi-comp-alg-factorizacion", "pi-comp-func-composicion"],
    competencies: [
      {
        id: "pi-comp-calc-limites",
        name: "Límites finitos, laterales e infinitos",
        subcompetencies: ["Indeterminaciones 0/0 por factorización/conjugado", "Límites con |x-a|/(x-a)", "Acotación x·sin(1/x)", "Límites en +∞"]
      },
      {
        id: "pi-comp-calc-continuidad",
        name: "Continuidad por tramos y acotación",
        subcompetencies: ["Parámetros en puntos de empalme", "Máximos, mínimos y acotación en intervalos"]
      },
      {
        id: "pi-comp-calc-derivadas",
        name: "Derivación, tangente y extremos",
        subcompetencies: ["Regla de la cadena (incluyendo funciones abstractas)", "Recta tangente", "Extremos en intervalos cerrados", "Signos de f' y f''"]
      }
    ]
  },
  {
    id: "pi-cap-7",
    chapterNumber: 7,
    title: "Trigonometría y Geometría Analítica",
    track: "PI",
    sourceReference: "ejercicios_preparacion_prueba (2).pdf — Cap. 7 (Ej. 7.1–7.4)",
    curriculumLevelIds: ["etapa-5", "etapa-3"],
    topicIds: ["trigonometria-fundamentos", "sistemas-circunferencia"],
    prerequisites: ["pi-comp-func-transformaciones"],
    competencies: [
      {
        id: "pi-comp-trig-graficas",
        name: "Gráficas trigonométricas a·sin(kx) y a·cos(kx)",
        subcompetencies: ["Amplitud |a|", "Período 2π/|k|", "Ángulos notables"]
      },
      {
        id: "pi-comp-geom-plano",
        name: "Rectas, semiplanos y circunferencia",
        subcompetencies: ["Ecuación de la recta y semiplanos ax+by≤c", "Ecuación de la circunferencia (x-h)²+(y-k)²=r²"]
      }
    ]
  },
  {
    id: "pi-cap-8",
    chapterNumber: 8,
    title: "Aplicaciones y Modelización Básica",
    track: "PI",
    sourceReference: "ejercicios_preparacion_prueba (2).pdf — Cap. 8 (Ej. 8.1–8.2)",
    curriculumLevelIds: ["etapa-9"],
    topicIds: ["modelizacion-optimizacion"],
    prerequisites: ["pi-comp-alg-operatoria"],
    competencies: [
      {
        id: "pi-comp-apl-porcentajes",
        name: "Porcentajes, descuentos sucesivos e IVA",
        subcompetencies: ["Factores multiplicativos sucesivos", "Margen sobre precio de venta vs costo", "Cálculo inverso de IVA"]
      },
      {
        id: "pi-comp-apl-mezclas",
        name: "Concentraciones y mezclas",
        subcompetencies: ["Balance de masa en soluciones"]
      }
    ]
  }
];
