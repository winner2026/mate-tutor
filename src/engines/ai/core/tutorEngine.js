import { buildTeachingContext } from './contextBuilder.js';
import { interpretMathDiagnosis } from '../diagnostics/errorInterpreter.js';

/**
 * Orquesta la construcción del contexto pedagógico y la interpretación
 * del diagnóstico determinista emitido por el Motor de Validación Matemática.
 *
 * Contrato de salida garantizado:
 * - status
 * - errorCategory
 * - misconception
 * - concept
 * - severity
 * - confidence
 * - isRecurring
 * - evidence
 * - recommendedStrategy
 * - nextAction
 * - contextSummary
 */
export function diagnoseStudentResponse(input = {}) {
  const context = buildTeachingContext(input);
  const diagnosis = interpretMathDiagnosis(input.validationResult, context);

  return {
    ...diagnosis,
    contextSummary: {
      exerciseId: context.exerciseId,
      levelId: context.levelId,
      topicId: context.topicId,
      competencyIdentified: context.competencyIdentified,
      competencyCount: context.competencies.length,
      hasHistory: context.hasHistory
    }
  };
}
