// Evaluador puro de Diagnóstico Inicial (16 preguntas, 8 áreas × niveles A y B)

const PREREQUISITE_ORDER = [
  'etapa-0',
  'etapa-1',
  'etapa-2',
  'etapa-3',
  'etapa-4',
  'etapa-5',
  'etapa-6',
  'etapa-7',
  'etapa-8',
  'etapa-9'
];

const LEVEL_MAP = {
  'etapa-0': {
    name: 'Nivel 0: Fundamentos Matemáticos',
    desc: 'Detectamos fallas en operatoria algebraica, radicales o factorización. Refuerza la base antes de avanzar.'
  },
  'etapa-1': {
    name: 'Nivel 1: Conjuntos, Conteo y Lenguaje',
    desc: 'Conviene consolidar conjuntos, intervalos, producto cartesiano y técnicas de conteo.'
  },
  'etapa-2': {
    name: 'Nivel 2: Lógica y Razonamiento',
    desc: 'Refuerza negación de cuantificadores, implicaciones y contrarrecíproco.'
  },
  'etapa-3': {
    name: 'Nivel 3: Álgebra, Inecuaciones y Geometría',
    desc: 'Necesitas afianzar ecuaciones con restricciones de dominio, inecuaciones y valor absoluto.'
  },
  'etapa-4': {
    name: 'Nivel 4: Funciones',
    desc: 'Refuerza dominio, composición, transformaciones gráficas e inversa.'
  },
  'etapa-5': {
    name: 'Nivel 5: Trigonometría',
    desc: 'Conviene repasar circunferencia trigonométrica, identidades y razones exactas.'
  },
  'etapa-6': {
    name: 'Nivel 6: Límites',
    desc: 'Tu base algebraica es sólida; tu punto de partida ideal es Límites e indeterminaciones.'
  },
  'etapa-8': {
    name: 'Nivel 8: Derivadas',
    desc: 'Gran dominio general. Solo falta afinar derivación, recta tangente y optimización.'
  },
  'etapa-9': {
    name: 'Nivel 9: Aplicaciones y Modelización',
    desc: 'Buen dominio técnico; conviene reforzar traducción algebraica y modelización contextualizada.'
  }
};

export function evaluateDiagnosticPlacement(questions = [], answers = {}) {
  let score = 0;
  const byAreaMap = new Map();

  questions.forEach((item, idx) => {
    const isCorrect = answers[idx] === item.correctAnswer;
    if (isCorrect) score += 1;

    const areaName = item.area || item.levelTarget || 'General';
    if (!byAreaMap.has(areaName)) {
      byAreaMap.set(areaName, {
        area: areaName,
        aCorrect: null,
        bCorrect: null,
        aTarget: null,
        bTarget: null,
        correctCount: 0,
        totalCount: 0
      });
    }

    const entry = byAreaMap.get(areaName);
    entry.totalCount += 1;
    if (isCorrect) entry.correctCount += 1;

    if (item.sublevel === 'A') {
      entry.aCorrect = isCorrect;
      entry.aTarget = item.levelTarget;
    } else if (item.sublevel === 'B') {
      entry.bCorrect = isCorrect;
      entry.bTarget = item.levelTarget;
    } else if (entry.aCorrect === null) {
      entry.aCorrect = isCorrect;
      entry.aTarget = item.levelTarget;
    } else {
      entry.bCorrect = isCorrect;
      entry.bTarget = item.levelTarget;
    }
  });

  const priorityTargets = [];
  const applicationTargets = [];
  const areaBreakdown = [];

  for (const entry of byAreaMap.values()) {
    const a = Boolean(entry.aCorrect);
    const b = entry.bCorrect === null ? a : Boolean(entry.bCorrect);

    let status;
    let statusLabel;
    let statusColor;

    if (a && b) {
      status = 'FAVORABLE';
      statusLabel = 'Evidencia inicial favorable';
      statusColor = '#34D399';
    } else if (a && !b) {
      status = 'NEEDS_APPLICATION';
      statusLabel = 'Fundamento sólido; falta aplicación';
      statusColor = '#FBBF24';
      applicationTargets.push(entry.bTarget || entry.aTarget);
    } else if (!a && b) {
      status = 'INCONSISTENT';
      statusLabel = 'Resultado inconsistente (evitar conclusión fuerte)';
      statusColor = '#60A5FA';
    } else {
      status = 'PRIORITY_GAP';
      statusLabel = 'Dificultad prioritaria (reforzar base)';
      statusColor = '#FB7185';
      priorityTargets.push(entry.aTarget || entry.bTarget);
    }

    areaBreakdown.push({
      ...entry,
      status,
      statusLabel,
      statusColor,
      pct: entry.totalCount > 0 ? Math.round((entry.correctCount / entry.totalCount) * 100) : 0
    });
  }

  const pickEarliestTarget = (targets) => {
    const valid = targets.filter(Boolean);
    if (valid.length === 0) return null;
    valid.sort((x, y) => {
      const ix = PREREQUISITE_ORDER.indexOf(x);
      const iy = PREREQUISITE_ORDER.indexOf(y);
      return (ix === -1 ? 99 : ix) - (iy === -1 ? 99 : iy);
    });
    return valid[0];
  };

  const total = questions.length;
  const chosenTarget = pickEarliestTarget(priorityTargets) || pickEarliestTarget(applicationTargets);

  if (!chosenTarget) {
    return {
      score,
      total,
      areaBreakdown,
      levelId: 'etapa-10',
      name: 'Nivel 10: Integración FING',
      desc: `¡Excelente desempeño (${score}/${total})! Tienes base sólida en los bloques PI; pasa directo al entrenamiento integrador y simulacros.`
    };
  }

  const chosen = LEVEL_MAP[chosenTarget] || {
    name: 'Nivel 0: Fundamentos Matemáticos',
    desc: `Obtuviste ${score}/${total}. Te recomendamos comenzar desde los fundamentos.`
  };

  return {
    score,
    total,
    areaBreakdown,
    levelId: chosenTarget,
    name: chosen.name,
    desc: `${chosen.desc} (Resultado global: ${score}/${total})`
  };
}
