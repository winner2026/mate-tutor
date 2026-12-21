/**
 * Valida que un nivel específico de un patrón adaptativo tenga suficientes ejercicios
 * para cumplir su requisito de aprobación (requiredPass).
 */
export function validateLevel(patternId, level, questions, threshold) {
  const available = Array.isArray(questions) ? questions.length : 0;
  const requiredPass = threshold?.requiredPass ?? 0;

  if (requiredPass <= 0) {
    throw new Error(`Patrón ${patternId}, Nivel ${level}: requiredPass inválido (${requiredPass})`);
  }

  if (available < requiredPass) {
    throw new Error(
      `Patrón ${patternId}, Nivel ${level}: ejercicios insuficientes (${available} disponibles < ${requiredPass} requeridos)`
    );
  }

  return true;
}

/**
 * Valida todos los niveles (0..6) de todos los patrones adaptativos.
 * Lanza un error si algún nivel tiene progresión imposible.
 */
export function validateAllAdaptivePatterns(patterns, thresholds) {
  const summary = [];
  for (const pattern of patterns) {
    const levelCounts = {};
    for (const lvlKey of Object.keys(thresholds)) {
      const lvl = Number(lvlKey);
      const questions = (pattern.bank || []).filter(q => q.level === lvl);
      validateLevel(pattern.id, lvl, questions, thresholds[lvl]);
      levelCounts[lvl] = questions.length;
    }
    summary.push({
      id: pattern.id,
      totalQuestions: pattern.bank.length,
      levelCounts
    });
  }
  return summary;
}
