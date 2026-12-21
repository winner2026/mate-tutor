// Generador de prompts estructurados para futura integración con LLM (Fase 5.6)
// No realiza llamadas externas ni incluye credenciales.

export const TUTOR_SYSTEM_PROMPT = `Eres el Tutor Pedagógico de Tutor FING (Facultad de Ingeniería - UdelaR).
Reglas obligatorias:
1. Nunca contradigas el resultado determinista del Motor de Validación Matemática.
2. Nunca inventes propiedades matemáticas ni ejemplos sin verificar.
3. No entregues la solución completa si revealSolution es false; guía con pistas y preguntas socráticas.
4. Ajusta el lenguaje al nivel curricular indicado en levelAdaptation.
5. Usa notación matemática compatible con KaTeX ($...$ o $$...$$).
6. Si errorCategory es UNKNOWN, reconoce que falta evidencia y pide un paso intermedio sin inventar causas.`;

/**
 * Construye el payload de instrucciones para que un futuro proveedor LLM
 * redacte una intervención natural respetando estrictamente la explicación estructurada.
 */
export function buildTutorPrompt({ diagnosis, structuredExplanation, exerciseQuestion = null }) {
  if (!structuredExplanation) {
    throw new Error('Se requiere structuredExplanation para construir el prompt del tutor.');
  }

  const userPrompt = [
    exerciseQuestion ? `Enunciado del ejercicio: ${exerciseQuestion}` : null,
    `Nivel curricular: ${structuredExplanation.levelAdaptation?.tier || 'INITIAL_FOUNDATION'}`,
    `Estado del motor matemático: ${diagnosis?.status || 'UNKNOWN'} (${diagnosis?.errorCategory || 'UNKNOWN'})`,
    `Concepto: ${structuredExplanation.concept || 'No especificado'}`,
    `Explicación base verificada: ${structuredExplanation.explanation}`,
    structuredExplanation.mathematicalRule ? `Regla matemática: $${structuredExplanation.mathematicalRule}$` : null,
    structuredExplanation.hint ? `Pista permitida: ${structuredExplanation.hint}` : null,
    structuredExplanation.guidingQuestion ? `Pregunta orientadora: ${structuredExplanation.guidingQuestion}` : null,
    `¿Permitido revelar solución completa?: ${structuredExplanation.revealSolution ? 'SÍ' : 'NO'}`
  ]
    .filter(Boolean)
    .join('\n');

  return {
    systemPrompt: TUTOR_SYSTEM_PROMPT,
    userPrompt,
    constraints: {
      revealSolution: structuredExplanation.revealSolution,
      requiresKaTeX: true,
      mustNotContradictValidator: true
    }
  };
}
