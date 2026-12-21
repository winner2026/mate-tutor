// Motor determinista de explicaciones inteligentes (Fase 5.2)
// Transforma el diagnóstico de diagnoseStudentResponse() en explicaciones, pistas y preguntas socráticas
// adaptadas al nivel curricular, sin usar eval() ni delegar corrección a un LLM.

function resolveLevelTier(levelId) {
  if (!levelId || typeof levelId !== 'string') {
    return { levelId: null, tier: 'INITIAL_FOUNDATION', tone: 'directo y concreto', avoidsAdvancedJargon: true };
  }
  const match = levelId.match(/etapa-(\d+)/);
  const num = match ? Number(match[1]) : 0;
  if (num <= 3) {
    return { levelId, tier: 'INITIAL_FOUNDATION', tone: 'claro, guiado y con ejemplos numéricos', avoidsAdvancedJargon: true };
  }
  if (num <= 6) {
    return { levelId, tier: 'INTERMEDIATE_PI', tone: 'riguroso en dominios y equivalencias', avoidsAdvancedJargon: true };
  }
  return { levelId, tier: 'ADVANCED_PI_BRIDGE', tone: 'formal y preciso (nivel PI avanzado / puente)', avoidsAdvancedJargon: false };
}

const INTERVENTION_TEMPLATES = {
  RADICAL_ABS_OMITTED: {
    type: 'CONCEPTUAL_GUIDANCE',
    concept: 'Valor absoluto y raíz cuadrada',
    explanation: 'La raíz cuadrada principal nunca devuelve un valor negativo. Cuando $x$ es negativo, $\\sqrt{x^2}$ devuelve su opuesto positivo.',
    mathematicalRule: '\\sqrt{x^2} = |x|',
    workedExample: {
      problem: 'Evalúa $\\sqrt{(-5)^2}$',
      steps: ['$(-5)^2 = 25$', '$\\sqrt{25} = 5 = |-5|$']
    },
    hint: 'Comprueba qué sucede cuando $x$ toma un valor negativo.',
    guidingQuestion: 'Si $x = -3$, ¿cuánto vale $\\sqrt{x^2}$: $-3$ o $3$?'
  },
  SIGN_ERROR: {
    type: 'PROCEDURAL_CORRECTION',
    concept: 'Regla de signos y distribución',
    explanation: 'Un signo negativo delante de un paréntesis o fracción cambia el signo de todos los términos afectados.',
    mathematicalRule: '-(a + b) = -a - b \\quad \\text{y} \\quad -(a - b) = -a + b',
    workedExample: {
      problem: 'Reduce $-(2x - 4)$',
      steps: ['Cambiamos el signo de $2x$ y de $-4$', '$-(2x - 4) = -2x + 4$']
    },
    hint: 'Revisa los signos de cada término tras quitar paréntesis o multiplicar por $-1$.',
    guidingQuestion: 'Si evalúas tu expresión y la original en $x = 1$, ¿qué relación tienen sus signos?'
  },
  FACTORIZATION_ERROR: {
    type: 'PROCEDURAL_CORRECTION',
    concept: 'Estructura de la factorización',
    explanation: 'Al factorizar, el producto de los factores debe reproducir exactamente el polinomio original término a término.',
    mathematicalRule: 'a^2 - b^2 = (a - b)(a + b)',
    workedExample: {
      problem: 'Verifica $(2x - 3)(3x + 2)$',
      steps: ['$2x \\cdot 3x = 6x^2$', '$2x \\cdot 2 - 3 \\cdot 3x = 4x - 9x = -5x$', '$(-3) \\cdot 2 = -6$']
    },
    hint: 'Multiplica tus factores (propiedad distributiva) y compara el coeficiente del término lineal y el signo del término independiente.',
    guidingQuestion: 'Al multiplicar los términos independientes de tus factores, ¿obtienes el término independiente original con su signo?'
  },
  DOMAIN_RESTRICTION_LOST: {
    type: 'CONCEPTUAL_GUIDANCE',
    concept: 'Restricciones del dominio al simplificar',
    explanation: 'Cancelar un factor común en numerador y denominador solo es válido fuera de los valores que anulan el denominador original.',
    mathematicalRule: '\\frac{A(x) \\cdot C(x)}{B(x) \\cdot C(x)} = \\frac{A(x)}{B(x)} \\quad \\text{para } C(x) \\neq 0',
    workedExample: {
      problem: 'Analiza $\\frac{x^2 - 1}{x - 1}$ en $x = 1$',
      steps: ['En $x = 1$, el denominador es $1 - 1 = 0$', 'La expresión original no está definida en $x = 1$, aunque $x + 1$ sí valga $2$']
    },
    hint: 'Antes de simplificar, identifica qué valores hacen cero al denominador original.',
    guidingQuestion: '¿Qué valor de $x$ anula el denominador de la expresión original?'
  },
  DOMAIN_MISMATCH: {
    type: 'CONCEPTUAL_GUIDANCE',
    concept: 'Igualdad de funciones y dominio real',
    explanation: 'Dos expresiones representan la misma función en $\\mathbb{R}$ solo si coinciden en sus valores y tienen exactamente el mismo dominio de definición.',
    mathematicalRule: 'f = g \\iff D_f = D_g \\land \\forall x \\in D_f,\\ f(x) = g(x)',
    workedExample: {
      problem: 'Compara $\\frac{x^2 - 1}{x - 1}$ con $x + 1$',
      steps: ['Dominio de $\\frac{x^2-1}{x-1}$: $\\mathbb{R} \\setminus \\{1\\}$', 'Dominio de $x+1$: $\\mathbb{R}$', 'Como $D_f \\neq D_g$, no son equivalentes como funciones']
    },
    hint: 'Prueba un valor donde una de las expresiones tenga división por cero, raíz negativa o logaritmo no positivo.',
    guidingQuestion: '¿Existe algún número real $x$ donde una expresión esté definida y la otra no?'
  },
  INTERVAL_ERROR: {
    type: 'PROCEDURAL_CORRECTION',
    concept: 'Notación de intervalos y extremos',
    explanation: 'En una desigualdad, las raíces del denominador siempre quedan abiertas $($ o $)$, mientras que las del numerador se incluyen $[$ o $]$ solo si la desigualdad es $\\le$ o $\\ge$.',
    mathematicalRule: 'x \\in (a, b) \\iff a < x < b \\quad ; \\quad x \\in [a, b] \\iff a \\le x \\le b',
    workedExample: {
      problem: 'Borde de $\\frac{x - 1}{x + 3} \\ge 0$',
      steps: ['$x = 1$ anula el numerador y está permitido ($[1$)', '$x = -3$ anula el denominador y siempre se excluye ($(-3$)']
    },
    hint: 'Verifica cada extremo crítico por separado: ¿anula un denominador o cumple la desigualdad?',
    guidingQuestion: 'Si reemplazas el borde del intervalo en la inecuación original, ¿se cumple o produce división por cero?'
  },
  CALCULATION_ERROR: {
    type: 'PROCEDURAL_CORRECTION',
    concept: 'Revisión de cálculo numérico o despeje',
    explanation: 'Revisa las operaciones aritméticas o los pasos de despeje; el planteo requiere ajustar un valor o verificar si falta alguna solución.',
    mathematicalRule: null,
    workedExample: null, // Evitar teoría innecesaria en errores de cálculo
    hint: 'Sustituye tu resultado en la expresión o ecuación original para comprobar si se verifica.',
    guidingQuestion: 'Si reemplazas tu respuesta en el enunciado original, ¿se cumple la igualdad?'
  },
  SYNTAX_ERROR: {
    type: 'SYNTAX_HELP',
    concept: 'Escritura de expresiones matemáticas',
    explanation: 'La expresión no pudo interpretarse por un error de notación (paréntesis o barras sin cerrar, o un símbolo no reconocido).',
    mathematicalRule: '\\text{Usa } \\texttt{sqrt(x)} \\text{ para } \\sqrt{x},\\ \\texttt{|x|} \\text{ para valor absoluto y paréntesis balanceados } (\\dots)',
    workedExample: {
      problem: 'Ejemplos válidos',
      steps: ['2(x+3)', '(x-3)(x+3)', 'sqrt(x^2)', '(-inf, -1] U [5, +inf)']
    },
    hint: 'Revisa que cada "(" tenga su ")" y cada "|" tenga su barra de cierre.',
    guidingQuestion: '¿Falta cerrar algún paréntesis o barra de valor absoluto en tu escritura?'
  }
};

/**
 * Genera una explicación pedagógica estructurada a partir de un diagnóstico de Fase 5.1.
 */
export function generateExplanation(diagnosis, options = {}) {
  const levelAdaptation = resolveLevelTier(
    options.levelId || diagnosis?.contextSummary?.levelId || null
  );
  const attemptCount = typeof options.attemptCount === 'number' ? options.attemptCount : 1;

  // Diagnóstico nulo o UNKNOWN: no inventar causa
  if (!diagnosis || diagnosis.status === 'UNKNOWN' || diagnosis.errorCategory === 'UNKNOWN') {
    return {
      type: 'DIAGNOSTIC_PROBE',
      concept: diagnosis?.concept && diagnosis.concept !== 'UNIDENTIFIED_CONCEPT'
        ? diagnosis.concept
        : null,
      explanation: 'Con la información disponible no es posible determinar con certeza la causa exacta del error.',
      mathematicalRule: null,
      workedExample: null,
      hint: 'Escribe el primer paso intermedio que realizaste para poder analizar tu procedimiento.',
      guidingQuestion: '¿Cuál fue la primera transformación o propiedad que aplicaste para llegar a esa respuesta?',
      revealSolution: false,
      nextStep: 'WAIT_FOR_STUDENT_RESPONSE',
      levelAdaptation,
      sourceDiagnostic: {
        status: diagnosis?.status || 'UNKNOWN',
        errorCategory: diagnosis?.errorCategory || 'UNKNOWN',
        misconceptionId: null,
        confidence: diagnosis?.confidence ?? 0,
        validatorCode: diagnosis?.evidence?.validatorCode || null,
        isHypothesis: false
      }
    };
  }

  // Respuesta correcta: refuerzo breve
  if (diagnosis.status === 'CORRECT' || diagnosis.errorCategory === 'NONE') {
    const concept = diagnosis.concept && diagnosis.concept !== 'UNIDENTIFIED_CONCEPT'
      ? diagnosis.concept
      : 'Validación matemática';
    return {
      type: 'POSITIVE_REINFORCEMENT',
      concept,
      explanation: '¡Correcto! Tu respuesta es matemáticamente válida y respeta las condiciones del dominio.',
      mathematicalRule: null,
      workedExample: null,
      hint: null,
      guidingQuestion: null,
      revealSolution: false,
      nextStep: 'PROCEED_TO_NEXT',
      levelAdaptation,
      sourceDiagnostic: {
        status: diagnosis.status,
        errorCategory: diagnosis.errorCategory,
        misconceptionId: null,
        confidence: diagnosis.confidence ?? 1,
        validatorCode: diagnosis.evidence?.validatorCode || 'VALID',
        isHypothesis: false
      }
    };
  }

  // Seleccionar plantilla por misconception específico o por errorCategory
  const misconceptionId = diagnosis.misconception?.id || null;
  let template = null;
  if (misconceptionId === 'RADICAL_ABS_OMITTED') {
    template = INTERVENTION_TEMPLATES.RADICAL_ABS_OMITTED;
  } else {
    template = INTERVENTION_TEMPLATES[diagnosis.errorCategory] || INTERVENTION_TEMPLATES.CALCULATION_ERROR;
  }

  const isSyntax = diagnosis.errorCategory === 'SYNTAX_ERROR';
  const revealSolution = !isSyntax && Boolean(attemptCount >= 3 && diagnosis.isRecurring);

  return {
    type: template.type,
    concept: diagnosis.concept && diagnosis.concept !== 'UNIDENTIFIED_CONCEPT'
      ? diagnosis.concept
      : template.concept,
    explanation: template.explanation,
    mathematicalRule: template.mathematicalRule,
    workedExample: template.workedExample,
    hint: template.hint,
    guidingQuestion: template.guidingQuestion,
    revealSolution,
    nextStep: isSyntax
      ? 'FIX_SYNTAX_AND_RETRY'
      : diagnosis.isRecurring
      ? 'PRACTICE_REINFORCEMENT'
      : 'WAIT_FOR_STUDENT_RESPONSE',
    levelAdaptation,
    sourceDiagnostic: {
      status: diagnosis.status,
      errorCategory: diagnosis.errorCategory,
      misconceptionId,
      confidence: diagnosis.confidence,
      validatorCode: diagnosis.evidence?.validatorCode || null,
      // Diferencia entre lo que probó el validador y la hipótesis pedagógica
      isHypothesis: Boolean(misconceptionId)
    }
  };
}
