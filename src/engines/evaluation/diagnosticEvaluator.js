// Evaluador puro de Perfil de Conocimientos Iniciales (24 preguntas, 8 áreas × 3 dimensiones: Fundamento, Ejecución, Aplicación)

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

const DIMENSION_LABELS = {
  fundamento: 'Fundamento',
  ejecucion: 'Ejecución',
  aplicacion: 'Aplicación'
};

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

function resolveDimension(item, entry) {
  if (item.dimension === 'fundamento' || item.sublevel === 'F') return 'fundamento';
  if (item.dimension === 'ejecucion' || item.sublevel === 'E') return 'ejecucion';
  if (item.dimension === 'aplicacion' || item.sublevel === 'A') return 'aplicacion';
  if (item.sublevel === 'B') return 'aplicacion';
  if (entry.dimensions.fundamento === null) return 'fundamento';
  if (entry.dimensions.ejecucion === null) return 'ejecucion';
  return 'aplicacion';
}

function classifyArea(dimensions, targets) {
  const f = Boolean(dimensions.fundamento);
  const e = dimensions.ejecucion === null ? f : Boolean(dimensions.ejecucion);
  const a = dimensions.aplicacion === null ? e : Boolean(dimensions.aplicacion);

  if (f && e && a) {
    return {
      status: 'FAVORABLE',
      statusLabel: 'Perfil inicial favorable en las 3 dimensiones',
      statusColor: '#34D399',
      bucket: null,
      target: null
    };
  }

  if (f && e && !a) {
    return {
      status: 'NEEDS_APPLICATION',
      statusLabel: 'Fundamento y ejecución sólidos; falta aplicación',
      statusColor: '#FBBF24',
      bucket: 'application',
      target: targets.aplicacion || targets.ejecucion || targets.fundamento
    };
  }

  if (f && !e && !a) {
    return {
      status: 'NEEDS_EXECUTION',
      statusLabel: 'Comprende el fundamento; falta práctica de ejecución y aplicación',
      statusColor: '#F59E0B',
      bucket: 'execution',
      target: targets.ejecucion || targets.aplicacion || targets.fundamento
    };
  }

  if (!f && !e && !a) {
    return {
      status: 'PRIORITY_GAP',
      statusLabel: 'Dificultad prioritaria: reforzar desde la base',
      statusColor: '#FB7185',
      bucket: 'priority',
      target: targets.fundamento || targets.ejecucion || targets.aplicacion
    };
  }

  // Patrones inconsistentes: falla Fundamento pero acierta Ejecución/Aplicación, o acierta Aplicación fallando Ejecución
  return {
    status: 'INCONSISTENT',
    statusLabel: 'Resultado inconsistente entre dimensiones (requiere validación en práctica)',
    statusColor: '#60A5FA',
    bucket: 'inconsistent',
    target: !f
      ? (targets.fundamento || targets.ejecucion || targets.aplicacion)
      : (targets.ejecucion || targets.aplicacion || targets.fundamento)
  };
}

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
        dimensions: {
          fundamento: null,
          ejecucion: null,
          aplicacion: null
        },
        targets: {
          fundamento: null,
          ejecucion: null,
          aplicacion: null
        },
        weakTopics: [],
        correctCount: 0,
        totalCount: 0
      });
    }

    const entry = byAreaMap.get(areaName);
    const dim = resolveDimension(item, entry);
    entry.totalCount += 1;
    if (isCorrect) {
      entry.correctCount += 1;
    } else if (item.topic) {
      entry.weakTopics.push(`${DIMENSION_LABELS[dim]}: ${item.topic}`);
    }

    entry.dimensions[dim] = isCorrect;
    entry.targets[dim] = item.levelTarget;
  });

  const buckets = {
    priority: [],
    execution: [],
    application: [],
    inconsistent: []
  };
  const areaBreakdown = [];
  const inconsistentAreas = [];
  const recommendedContents = [];

  for (const entry of byAreaMap.values()) {
    const classification = classifyArea(entry.dimensions, entry.targets);

    if (classification.bucket && classification.target) {
      buckets[classification.bucket].push(classification.target);
    }
    if (classification.status === 'INCONSISTENT') {
      inconsistentAreas.push(entry.area);
    }

    const itemResult = {
      area: entry.area,
      dimensions: entry.dimensions,
      targets: entry.targets,
      weakTopics: entry.weakTopics,
      correctCount: entry.correctCount,
      totalCount: entry.totalCount,
      status: classification.status,
      statusLabel: classification.statusLabel,
      statusColor: classification.statusColor,
      pct: entry.totalCount > 0 ? Math.round((entry.correctCount / entry.totalCount) * 100) : 0
    };

    areaBreakdown.push(itemResult);

    if (classification.status !== 'FAVORABLE') {
      recommendedContents.push({
        area: entry.area,
        levelTarget: classification.target,
        status: classification.status,
        reason: classification.statusLabel,
        topics: entry.weakTopics
      });
    }
  }

  const orderIndex = (levelId) => {
    const idx = PREREQUISITE_ORDER.indexOf(levelId);
    return idx === -1 ? 99 : idx;
  };

  const pickEarliestTarget = (targets) => {
    const valid = targets.filter(Boolean);
    if (valid.length === 0) return null;
    valid.sort((x, y) => orderIndex(x) - orderIndex(y));
    return valid[0];
  };

  recommendedContents.sort((a, b) => orderIndex(a.levelTarget) - orderIndex(b.levelTarget));

  const total = questions.length;
  const chosenTarget =
    pickEarliestTarget(buckets.priority) ||
    pickEarliestTarget(buckets.execution) ||
    pickEarliestTarget(buckets.application) ||
    pickEarliestTarget(buckets.inconsistent);

  if (!chosenTarget) {
    return {
      score,
      total,
      areaBreakdown,
      inconsistentAreas,
      recommendedContents,
      levelId: 'etapa-10',
      name: 'Nivel 10: Integración FING',
      desc: `¡Excelente perfil inicial (${score}/${total})! Evidencia favorable en las 3 dimensiones de los bloques PI; pasa directo al entrenamiento integrador y simulacros.`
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
    inconsistentAreas,
    recommendedContents,
    levelId: chosenTarget,
    name: chosen.name,
    desc: `${chosen.desc} (Resultado preliminar: ${score}/${total})`
  };
}
