// Calibración del Itinerario Complementario: Puente Universitario — CDIV
// Basado en la auditoría de los 10 exámenes oficiales de Cálculo Diferencial e Integral en una Variable (2017–2026)
// ubicados en Prueba Inicial Fing/CÁLCULO DIFERENCIAL E INTEGRAL EN UNA VARIABLE/

export const CDIV_MODULES = [
  {
    id: "cdiv-mod-1",
    title: "Sumas de Darboux e Integrabilidad",
    track: "CDIV",
    sourceExams: ["2023 Diciembre1.pdf", "2023 Diciembre2.pdf", "2025 julio.pdf", "2026 Julio.pdf"],
    curriculumBridges: ["etapa-7", "etapa-10"],
    competencies: [
      "Cálculo de suma inferior S_*(f,P) y suma superior S^*(f,P) dada una partición P",
      "Relación entre continuidad, monotonía, acotación e integrabilidad en [a,b]"
    ]
  },
  {
    id: "cdiv-mod-2",
    title: "Cálculo de Integrales y Teorema Fundamental",
    track: "CDIV",
    sourceExams: ["2017 Diciembre.pdf", "2018 diciembre.pdf", "2019 febrero.pdf", "2023 Diciembre1.pdf", "2025 julio.pdf", "2026 Julio.pdf"],
    curriculumBridges: ["etapa-8", "etapa-10"],
    competencies: [
      "Integrales definidas por sustitución, integración por partes y fracciones simples",
      "Integrales de funciones escalonadas / parte entera",
      "Derivación de F(x) = ∫_{a}^{g(x)} f(t) dt aplicando TFC y regla de la cadena"
    ]
  },
  {
    id: "cdiv-mod-3",
    title: "Polinomio de Taylor y Límites Avanzados",
    track: "CDIV",
    sourceExams: ["2017 Diciembre.pdf", "2018 diciembre.pdf", "2019 febrero.pdf", "2023 Diciembre1.pdf", "2025 julio.pdf", "2026 Julio.pdf"],
    curriculumBridges: ["etapa-6", "etapa-8"],
    competencies: [
      "Construcción del polinomio de Taylor de orden 2 y 3 centrado en x₀",
      "Cálculo de límites indeterminados mediante desarrollos de Taylor o L'Hôpital reiterado"
    ]
  },
  {
    id: "cdiv-mod-4",
    title: "Teoremas Formales, Demostraciones y Optimización",
    track: "CDIV",
    sourceExams: ["2017 Diciembre.pdf", "2018 diciembre.pdf", "2019 febrero.pdf", "2023 Diciembre1.pdf", "2025 julio.pdf", "2026 Julio.pdf"],
    curriculumBridges: ["etapa-2", "etapa-7", "etapa-8", "etapa-9"],
    competencies: [
      "Inducción completa en sumatorias e integrales paramétricas",
      "Aplicación de Bolzano, Weierstrass, Rolle y Lagrange",
      "Definición ε-δ de límite y continuidad; funciones k-lipschitzianas",
      "Optimización geométrica con derivadas en intervalos cerrados"
    ]
  }
];
