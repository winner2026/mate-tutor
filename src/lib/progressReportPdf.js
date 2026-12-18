import { jsPDF } from 'jspdf';
import { CURRICULUM } from '../data/curriculum';

const TOPIC_COMPETENCIES = {
  'aritmetica-operatoria': {
    canDo: 'Operar con fracciones, potencias, factoriales y raíces cuadradas o cúbicas sin depender de la calculadora.',
    toLearn: 'Manejar con soltura fracciones compuestas, exponentes negativos y expresiones con valor absoluto.',
    zpdTip: 'Empieza resolviendo paso a paso los ejercicios de nivel Base e Intermedio antes de pasar a raíces con parámetros.'
  },
  'factorizacion-ruffini': {
    canDo: 'Sacar factor común, reconocer diferencias de cuadrados y factorizar trinomios y cubos.',
    toLearn: 'Encontrar raíces racionales y aplicar la regla de Ruffini en polinomios de grado 3 o mayor.',
    zpdTip: 'Cuando veas un polinomio cúbico, prueba primero los divisores del término independiente en P(x) = 0.'
  },
  'conjuntos-producto-cartesiano': {
    canDo: 'Describir conjuntos por extensión y comprensión, y calcular uniones, intersecciones y diferencias.',
    toLearn: 'Determinar cuántos elementos distintos tienen conjuntos periódicos (con seno o coseno) y trabajar con regiones en el plano.',
    zpdTip: 'Escribe los primeros valores a mano en una lista para evitar contar elementos repetidos.'
  },
  'combinatoria-conteo': {
    canDo: 'Contar posibilidades usando el principio multiplicativo y distinguir cuándo importa el orden y cuándo no.',
    toLearn: 'Resolver problemas con restricciones (elementos contiguos distintos, dígitos fijos o conteo por complemento).',
    zpdTip: 'Pregúntate siempre antes de calcular: si cambio el orden de los elegidos, ¿cambia el resultado?'
  },
  'logica-demostraciones': {
    canDo: 'Negar frases con cuantificadores ("todos", "algún") y escribir el contrarrecíproco de una implicación.',
    toLearn: 'Elegir el cuantificador correcto en ecuaciones reales y completar demostraciones por Inducción Completa.',
    zpdTip: 'Recuerda que negar "todos cumplen" no es "ninguno cumple", sino "al menos uno no cumple".'
  },
  'inecuaciones-valor-absoluto': {
    canDo: 'Resolver inecuaciones lineales, racionales simples y desigualdades básicas con valor absoluto.',
    toLearn: 'Estudiar signos de productos o cocientes por intervalos y resolver inecuaciones con raíces o doble valor absoluto.',
    zpdTip: 'Dibuja siempre la recta numérica con las raíces críticas y prueba un número en cada intervalo.'
  },
  'sistemas-circunferencia': {
    canDo: 'Resolver sistemas de 2 ecuaciones con 2 incógnitas y leer centro y radio de una circunferencia.',
    toLearn: 'Completar cuadrados para hallar centro/radio y analizar cuándo un sistema con parámetros no tiene solución.',
    zpdTip: 'Agrupa primero las x y las y por separado antes de completar cuadrados.'
  },
  'funciones-composicion-inversa': {
    canDo: 'Evaluar funciones (incluidas funciones por tramos) e identificar cuándo una función es inyectiva o sobreyectiva.',
    toLearn: 'Calcular el dominio real de una composición f(g(x)), aplicar traslaciones gráficas y despejar la inversa.',
    zpdTip: 'En f(g(x)), revisa tanto el dominio de g como que g(x) caiga dentro del dominio de f.'
  },
  'trigonometria-fundamentos': {
    canDo: 'Usar ángulos notables y reconocer amplitud y período en gráficos de seno y coseno.',
    toLearn: 'Resolver ecuaciones trigonométricas en [0, 2pi) usando identidades fundamentales y ángulo doble.',
    zpdTip: 'Nunca dividas ambos lados de una ecuación por cos(x) o sin(x) porque pierdes soluciones; factoriza.'
  },
  'limites-indeterminaciones': {
    canDo: 'Calcular límites directos y levantar indeterminaciones 0/0 factorizando polinomios.',
    toLearn: 'Resolver límites al infinito con raíces (multiplicando por el conjugado), límites laterales y funciones acotadas.',
    zpdTip: 'Cuando aparezca una resta de raíces cuadradas que tiende a infinito menos infinito, multiplica por el conjugado.'
  },
  'continuidad-empalmes': {
    canDo: 'Detectar dónde una función se corta o tiene un salto y aplicar la condición básica de continuidad.',
    toLearn: 'Hallar parámetros en funciones de 2 o 3 tramos y distinguir cuándo una función acotada alcanza máximo o mínimo.',
    zpdTip: 'Para que sea continua en un punto de empalme, los límites por izquierda y derecha deben coincidir con f(x0).'
  },
  'derivadas-tangente-monotonia': {
    canDo: 'Derivar potencias y funciones básicas, y calcular la recta tangente en un punto.',
    toLearn: 'Aplicar la regla de la cadena en funciones compuestas o abstractas y hallar máximos y mínimos en intervalos cerrados.',
    zpdTip: 'Al buscar extremos absolutos en [a, b], evalúa f tanto en los puntos críticos (f\'=0) como en los bordes a y b.'
  },
  'modelizacion-optimizacion': {
    canDo: 'Resolver problemas cotidianos de porcentajes, descuentos sucesivos, IVA y mezclas.',
    toLearn: 'Plantear funciones a partir de un enunciado geométrico o físico y usar derivadas para hallar el valor óptimo.',
    zpdTip: 'Lee el enunciado despacio y define primero con una letra qué cantidad quieres maximizar o minimizar.'
  },
  'entrenamiento-pi': {
    canDo: 'Combinar herramientas de distintos capítulos en un mismo problema sin pistas previas.',
    toLearn: 'Sostener precisión y velocidad bajo formato de examen completo (25 preguntas de múltiple opción).',
    zpdTip: 'Rinde una Prueba Final de 25 preguntas y usa el desglose por área para reforzar solo tus puntos débiles.'
  }
};

function safeParse(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function formatDuration(secs = 0) {
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

export function downloadRealProgressPdf({ completedTopics = [], streak = 1 } = {}) {
  const exerciseProgress = safeParse('fing_exercise_progress', {});
  const postStudyHistory = safeParse('fing_post_study_history', []);
  const adaptiveState = safeParse('fing_adaptive_user_state', {});
  const completedSet = new Set(completedTopics);

  let totalTopics = 0;
  let totalExercises = 0;
  let answeredExercises = 0;
  let correctExercises = 0;
  const topicRows = [];

  for (const level of CURRICULUM) {
    for (const topic of level.topics) {
      totalTopics += 1;
      const exCount = topic.exercises.length;
      totalExercises += exCount;

      const prog = exerciseProgress[topic.id] || {};
      const answeredCount = Array.isArray(prog.answeredIds) ? prog.answeredIds.length : 0;
      const correctCount = Array.isArray(prog.correctIds) ? prog.correctIds.length : 0;

      answeredExercises += answeredCount;
      correctExercises += correctCount;

      const isCompleted = completedSet.has(topic.id);
      const accuracy = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;
      const status = isCompleted
        ? 'Completado'
        : answeredCount > 0
          ? 'En curso'
          : 'Pendiente';

      topicRows.push({
        id: topic.id,
        levelTitle: level.title,
        title: topic.title.replace(/\$/g, ''),
        status,
        answeredCount,
        correctCount,
        exCount,
        accuracy,
        comp: TOPIC_COMPETENCIES[topic.id] || {
          canDo: 'Resolver ejercicios básicos de este tema.',
          toLearn: 'Completar los ejercicios progresivos hasta nivel universitario.',
          zpdTip: 'Avanza de forma gradual desde el Nivel 1 hasta el Nivel 4.'
        }
      });
    }
  }

  const topicPct = totalTopics > 0 ? Math.round((completedSet.size / totalTopics) * 100) : 0;
  const accuracyPct = answeredExercises > 0 ? Math.round((correctExercises / answeredExercises) * 100) : 0;

  const adaptivePatterns = adaptiveState?.patterns || {};
  const adaptiveMastered = Object.values(adaptivePatterns).filter((p) => (p.currentLevel || 0) >= 6).length;

  const examAttempts = postStudyHistory.length;
  const bestExam = examAttempts > 0
    ? postStudyHistory.reduce((best, cur) => (cur.score > best.score ? cur : best), postStudyHistory[0])
    : null;
  const lastExam = examAttempts > 0 ? postStudyHistory[examAttempts - 1] : null;

  // Pedagogical classification:
  // 1) What the student already knows how to do (completed OR >= 60% accuracy with >= 3 answered)
  const masteredTopics = topicRows.filter(
    (r) => r.status === 'Completado' || (r.answeredCount >= 3 && r.accuracy >= 60)
  );

  // 2) Zone of Proximal Development (ZPD):
  // Prioritize topics currently in progress or needing reinforcement (<60%), then the next 2-3 pending topics in curriculum order
  const inProgressOrWeak = topicRows.filter(
    (r) => r.status === 'En curso' || (r.status === 'Completado' && r.answeredCount > 0 && r.accuracy < 60)
  );
  const nextPending = topicRows.filter((r) => r.status === 'Pendiente');
  const zpdTopics = [...inProgressOrWeak, ...nextPending].slice(0, 3);

  // Build PDF
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 15;
  const contentWidth = pageWidth - margin * 2;
  let y = 18;

  const ensureSpace = (needed = 14) => {
    if (y + needed > pageHeight - 16) {
      doc.addPage();
      y = 18;
    }
  };

  const writeWrapped = (text, x, fontSize = 9.5, color = [31, 41, 55], bold = false, lineHeight = 5) => {
    doc.setFont('helvetica', bold ? 'bold' : 'normal');
    doc.setFontSize(fontSize);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(text, contentWidth - (x - margin));
    ensureSpace(lines.length * lineHeight + 2);
    doc.text(lines, x, y);
    y += lines.length * lineHeight;
  };

  // Header Banner
  doc.setFillColor(17, 24, 39);
  doc.rect(0, 0, pageWidth, 34, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('Informe Real de Avance - Tutor FING Udelar', margin, 15);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(180, 195, 220);
  const nowStr = new Date().toLocaleString('es-UY', { dateStyle: 'long', timeStyle: 'short' });
  doc.text(`Generado el: ${nowStr}`, margin, 23);
  doc.text('Diagnostico claro de logros y Zona Proxima de Desarrollo', margin, 28.5);

  y = 43;

  // 1. Resumen General
  doc.setTextColor(17, 24, 39);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12.5);
  doc.text('1. Tu Foto Actual (Datos Reales)', margin, y);
  y += 5;

  doc.setDrawColor(210, 218, 230);
  doc.setFillColor(246, 248, 252);
  doc.roundedRect(margin, y, contentWidth, 33, 2, 2, 'FD');

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(31, 41, 55);

  const summaryLines = [
    `• Temas completados: ${completedSet.size} de ${totalTopics} (${topicPct}% del programa).`,
    `• Ejercicios resueltos: ${answeredExercises} de ${totalExercises} (${correctExercises} aciertos, ${accuracyPct}% de precision).`,
    `• Prueba Final (25 preguntas): ${examAttempts} intento(s)` +
      (bestExam ? ` | Mejor nota: ${bestExam.score}/${bestExam.total} | Ultima: ${lastExam.score}/${lastExam.total}.` : ' | Aun no rendida.'),
    `• Patrones adaptativos en Maestria FING: ${adaptiveMastered} | Racha activa: ${streak} dia(s).`
  ];

  let sy = y + 7.5;
  for (const line of summaryLines) {
    doc.text(line, margin + 4, sy);
    sy += 6.8;
  }
  y += 41;

  // 2. Lo que ya sabes hacer
  ensureSpace(22);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12.5);
  doc.setTextColor(5, 120, 85);
  doc.text('2. Lo que ya sabes hacer (Fortalezas demostradas)', margin, y);
  y += 6;

  if (masteredTopics.length === 0) {
    writeWrapped(
      'Todavia estas en el punto de partida: aun no hay temas con suficiente practica registrada para confirmar fortalezas. Apenas completes tus primeros ejercicios en el Nivel 0, aqui veras exactamente que habilidades ya dominas.',
      margin,
      9.5,
      [75, 85, 99]
    );
    y += 4;
  } else {
    masteredTopics.forEach((t) => {
      ensureSpace(14);
      writeWrapped(`• ${t.title} (${t.correctCount}/${t.answeredCount || t.exCount} aciertos):`, margin + 1, 9.5, [17, 24, 39], true, 4.8);
      writeWrapped(`  Ya sabes: ${t.comp.canDo}`, margin + 3, 9.2, [55, 65, 81], false, 4.6);
      y += 2;
    });
    y += 3;
  }

  // 3. Zona Proxima de Desarrollo
  ensureSpace(26);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12.5);
  doc.setTextColor(67, 56, 202);
  doc.text('3. Tu Zona Proxima de Desarrollo (Que aprender ahora)', margin, y);
  y += 5.5;

  writeWrapped(
    'No necesitas estudiar todo a la vez. Estos son los proximos temas ideales para tu nivel actual, justo un paso mas adelante de lo que ya manejas:',
    margin,
    9.2,
    [75, 85, 99],
    false,
    4.6
  );
  y += 3;

  if (zpdTopics.length === 0) {
    writeWrapped(
      'Completaste todos los temas con buen nivel. Tu siguiente paso es rendir la Prueba Final renovable de 25 preguntas para mantener tus reflejos.',
      margin,
      9.5,
      [5, 120, 85],
      true
    );
    y += 4;
  } else {
    zpdTopics.forEach((t, idx) => {
      ensureSpace(26);
      doc.setDrawColor(199, 210, 254);
      doc.setFillColor(245, 247, 255);
      const boxStart = y;
      doc.roundedRect(margin, boxStart, contentWidth, 23, 2, 2, 'FD');

      y += 5.5;
      const progressNote = t.answeredCount > 0
        ? `llevas ${t.answeredCount}/${t.exCount} ejercicios (${t.correctCount} aciertos)`
        : 'pendiente de iniciar';
      writeWrapped(`${idx + 1}. ${t.title} [${progressNote}]`, margin + 3, 9.5, [49, 46, 129], true, 4.6);
      writeWrapped(`Que te falta aprender: ${t.comp.toLearn}`, margin + 3, 8.9, [31, 41, 55], false, 4.4);
      writeWrapped(`Como lograrlo: ${t.comp.zpdTip}`, margin + 3, 8.9, [67, 56, 202], false, 4.4);
      y = Math.max(y + 3, boxStart + 26);
    });
  }

  // 4. Historial de Pruebas Finales (25 preguntas)
  ensureSpace(20);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12.5);
  doc.setTextColor(17, 24, 39);
  doc.text('4. Historial de Pruebas Finales (25 Preguntas)', margin, y);
  y += 6;

  if (postStudyHistory.length === 0) {
    writeWrapped(
      'Aun no rendiste ninguna Prueba Final de 25 preguntas. Cuando termines los temas de tu Zona Proxima de Desarrollo, usala para medir tu nivel real de examen.',
      margin,
      9.2,
      [107, 114, 128],
      false,
      4.6
    );
    y += 4;
  } else {
    postStudyHistory.forEach((item, idx) => {
      ensureSpace(8);
      const pct = Math.round((item.score / item.total) * 100);
      const dateStr = new Date(item.date).toLocaleString('es-UY', { dateStyle: 'short', timeStyle: 'short' });
      const verdict = pct >= 60 ? 'Base solida' : 'Requiere repaso';
      writeWrapped(
        `• Intento #${idx + 1} (${dateStr}): ${item.score}/${item.total} (${pct}% - ${verdict}) | Tiempo: ${formatDuration(item.seconds)}`,
        margin + 2,
        9.2,
        [31, 41, 55],
        false,
        5
      );
    });
    y += 4;
  }

  // 5. Tabla completa de respaldo
  ensureSpace(22);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(17, 24, 39);
  doc.text('5. Mapa Completo de los 14 Temas', margin, y);
  y += 5;

  doc.setFillColor(30, 41, 59);
  doc.rect(margin, y, contentWidth, 7.5, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(8.5);
  doc.text('Tema', margin + 3, y + 5.2);
  doc.text('Estado', margin + 118, y + 5.2);
  doc.text('Practicados', margin + 144, y + 5.2);
  doc.text('Aciertos', margin + 167, y + 5.2);
  y += 7.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.3);

  topicRows.forEach((row, idx) => {
    ensureSpace(8);
    if (idx % 2 === 0) {
      doc.setFillColor(248, 250, 252);
      doc.rect(margin, y, contentWidth, 7, 'F');
    }

    doc.setTextColor(31, 41, 55);
    const shortTitle = row.title.length > 62 ? `${row.title.slice(0, 59)}...` : row.title;
    doc.text(shortTitle, margin + 3, y + 4.8);

    if (row.status === 'Completado') doc.setTextColor(5, 150, 105);
    else if (row.status === 'En curso') doc.setTextColor(217, 119, 6);
    else doc.setTextColor(107, 114, 128);
    doc.text(row.status, margin + 118, y + 4.8);

    doc.setTextColor(31, 41, 55);
    doc.text(`${row.answeredCount}/${row.exCount}`, margin + 147, y + 4.8);
    doc.text(`${row.correctCount}/${row.answeredCount || 0}`, margin + 169, y + 4.8);

    y += 7;
  });

  const fileDate = new Date().toISOString().slice(0, 10);
  doc.save(`Informe_Avance_FING_${fileDate}.pdf`);
}
