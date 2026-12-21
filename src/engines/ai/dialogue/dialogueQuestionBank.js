// Banco de preguntas socráticas verificadas matemáticamente para cada dificultad de misconceptionRegistry.js

export const DIALOGUE_QUESTION_BANK = {
  RADICAL_ABS_OMITTED: [
    {
      id: 'soc-rad-1',
      concept: 'Valor absoluto y raíz cuadrada',
      levelTier: 'INITIAL_FOUNDATION',
      question: 'Probemos con un valor negativo. Si $x = -3$, ¿cuánto vale $x^2$?',
      answerType: 'numeric',
      expectedAnswer: '9',
      acceptedVariants: ['9', 'nueve', '+9'],
      partialVariants: [],
      explanation: 'Al elevar un número negativo al cuadrado: $(-3)^2 = (-3)\\cdot(-3) = 9$.',
      initialHint: 'Recuerda que negativo por negativo da positivo.',
      additionalHint: 'Calcula $(-3) \\times (-3)$.',
      completionCriteria: 'EVALUATE_NEGATIVE_SQUARE'
    },
    {
      id: 'soc-rad-2',
      concept: 'Valor absoluto y raíz cuadrada',
      levelTier: 'INITIAL_FOUNDATION',
      question: '¡Correcto! Ahora calcula $\\sqrt{9}$. ¿El resultado es positivo o negativo, y cuánto vale?',
      answerType: 'concept',
      expectedAnswer: 'positivo, es 3',
      acceptedVariants: ['positivo, es 3', 'positivo 3', '3', '+3', 'es 3'],
      partialVariants: ['positivo', 'no negativo'],
      explanation: 'La raíz cuadrada principal $\\sqrt{9}$ es siempre no negativa, por lo que $\\sqrt{(-3)^2} = \\sqrt{9} = 3 = |-3|$.',
      initialHint: 'La raíz cuadrada principal siempre devuelve un número $\\ge 0$. Indica el valor numérico.',
      additionalHint: '¿Qué número positivo multiplicado por sí mismo da $9$?',
      completionCriteria: 'RECOGNIZE_PRINCIPAL_ROOT'
    }
  ],

  SIGN_INVERSION: [
    {
      id: 'soc-sign-1',
      concept: 'Regla de signos y distribución',
      levelTier: 'INITIAL_FOUNDATION',
      question: 'Para revisar el signo, evalúa $-(2x - 4)$ cuando $x = 1$. ¿Cuánto da?',
      answerType: 'numeric',
      expectedAnswer: '2',
      acceptedVariants: ['2', 'dos', '+2'],
      partialVariants: ['-2'],
      explanation: 'Dentro del paréntesis: $2(1) - 4 = -2$. Con el signo menos delante: $-(-2) = 2$.',
      initialHint: 'Primero calcula $2(1) - 4$ y luego aplícale el signo menos delante.',
      additionalHint: '$-(-2) = +2$.',
      completionCriteria: 'EVALUATE_SIGN_DISTRIBUTION'
    }
  ],

  FACTORIZATION_ERROR: [
    {
      id: 'soc-fac-1',
      concept: 'Verificación de factorización',
      levelTier: 'INITIAL_FOUNDATION',
      question: 'Si factorizas $x^2 - 9$ como $(x - 3)(x + 3)$, ¿cuánto da el producto de los términos independientes $(-3) \\cdot (+3)$?',
      answerType: 'numeric',
      expectedAnswer: '-9',
      acceptedVariants: ['-9', 'menos nueve'],
      partialVariants: ['9'],
      explanation: '$(-3) \\cdot (+3) = -9$, que coincide con el término independiente de $x^2 - 9$.',
      initialHint: 'Multiplica $-3$ por $+3$ respetando la regla de signos.',
      additionalHint: 'Negativo por positivo da negativo: $-9$.',
      completionCriteria: 'CHECK_INDEPENDENT_TERM'
    }
  ],

  DOMAIN_RESTRICTION_LOST: [
    {
      id: 'soc-dom-1',
      concept: 'Restricciones del dominio',
      levelTier: 'INTERMEDIATE_PI',
      question: 'En la expresión $\\frac{x^2 - 1}{x - 1}$, ¿qué valor de $x$ hace que el denominador sea cero?',
      answerType: 'numeric',
      expectedAnswer: '1',
      acceptedVariants: ['1', 'uno', 'x=1', 'x = 1'],
      partialVariants: [],
      explanation: 'El denominador $x - 1$ se anula cuando $x = 1$, por lo que $x = 1$ está excluido del dominio original.',
      initialHint: 'Iguala el denominador $x - 1$ a $0$ y despeja $x$.',
      additionalHint: '$x - 1 = 0 \\implies x = 1$.',
      completionCriteria: 'IDENTIFY_EXCLUDED_POINT'
    }
  ],

  EXPRESSION_FUNCTION_CONFUSION: [
    {
      id: 'soc-func-1',
      concept: 'Igualdad de funciones y dominio',
      levelTier: 'INTERMEDIATE_PI',
      question: 'Si $f(x) = \\frac{x^2 - 1}{x - 1}$ y $g(x) = x + 1$, ¿está definida $f(1)$ en $\\mathbb{R}$? Responde sí o no.',
      answerType: 'concept',
      expectedAnswer: 'no',
      acceptedVariants: ['no', 'no esta definida', 'indefinida', 'no existe'],
      partialVariants: ['division por cero'],
      explanation: 'En $x = 1$, $f(1)$ produce división por cero ($0/0$), mientras $g(1) = 2$. Sus dominios son distintos.',
      initialHint: 'Sustituye $x = 1$ en el denominador de $f(x)$.',
      additionalHint: 'Como el denominador vale $1 - 1 = 0$, no está definida.',
      completionCriteria: 'DISTINGUISH_FUNCTION_DOMAIN'
    }
  ],

  INTERVAL_BOUNDARY_ERROR: [
    {
      id: 'soc-int-1',
      concept: 'Extremos de intervalos',
      levelTier: 'INITIAL_FOUNDATION',
      question: 'En una inecuación racional $\\frac{N(x)}{D(x)} \\le 0$, ¿una raíz del denominador $D(x) = 0$ va con paréntesis abierto o corchete cerrado?',
      answerType: 'concept',
      expectedAnswer: 'abierto',
      acceptedVariants: ['abierto', 'parentesis abierto', '(', 'se excluye'],
      partialVariants: ['no se incluye'],
      explanation: 'Las raíces del denominador nunca pertenecen al dominio, por lo que siempre se escriben con paréntesis abierto.',
      initialHint: 'Piensa si puedes dividir por cero en la inecuación.',
      additionalHint: 'Como no se puede dividir por cero, el punto se excluye (paréntesis abierto).',
      completionCriteria: 'DISTINGUISH_OPEN_BOUNDARY'
    }
  ],

  ALGEBRAIC_EQUIVALENCE_ERROR: [
    {
      id: 'soc-alg-1',
      concept: 'Comprobación por sustitución',
      levelTier: 'INITIAL_FOUNDATION',
      question: 'Para detectar si hubo un error de cálculo, ¿qué ocurre si sustituyes tu respuesta en el enunciado original: se cumple o no se cumple?',
      answerType: 'concept',
      expectedAnswer: 'no se cumple',
      acceptedVariants: ['no se cumple', 'no', 'falso', 'no da', 'distinto'],
      partialVariants: [],
      explanation: 'Al comprobar un valor candidato o evaluar en un punto de prueba, la desigualdad o igualdad muestra dónde falló el paso.',
      initialHint: 'Evalúa ambos lados con tu resultado.',
      additionalHint: 'Como los valores no coinciden, la respuesta no se cumple y conviene revisar el despeje.',
      completionCriteria: 'VERIFY_BY_SUBSTITUTION'
    }
  ],

  UNKNOWN: [
    {
      id: 'soc-unk-1',
      concept: 'Exploración diagnóstica',
      levelTier: 'INITIAL_FOUNDATION',
      question: '¿Qué operación o propiedad aplicaste en tu primer paso para llegar a esa respuesta?',
      answerType: 'concept',
      expectedAnswer: 'paso descrito',
      acceptedVariants: ['factorice', 'despeje', 'sume', 'reste', 'multiplique', 'dividi', 'simplifique', 'aplique'],
      partialVariants: [],
      explanation: 'Identificar el primer paso permite revisar exactamente dónde se originó la diferencia.',
      initialHint: 'Nombra la operación principal que hiciste (por ejemplo: factoricé, despejé, simplifiqué).',
      additionalHint: 'Vuelve al ejercicio e intenta escribir la expresión paso a paso.',
      completionCriteria: 'ELICIT_FIRST_STEP'
    }
  ]
};

export function getDialogueQuestionsForDiagnosis(diagnosis) {
  const misconceptionId = diagnosis?.misconception?.id;
  if (misconceptionId && DIALOGUE_QUESTION_BANK[misconceptionId]) {
    return DIALOGUE_QUESTION_BANK[misconceptionId];
  }
  return DIALOGUE_QUESTION_BANK.UNKNOWN;
}
