import React, { useState, useEffect, useRef } from 'react';
import { HelpCircle, CheckCircle, XCircle, ArrowRight, RotateCcw, Lightbulb, Trophy, Sparkles } from 'lucide-react';
import MathView from './MathView';
import FormattedText from './FormattedText';
import MathInput from './MathInput';
import TutorFeedback from './TutorFeedback';
import TutorDialogue from './practice/TutorDialogue';
import { validateExerciseResponse } from '../engines/math/adapters/exerciseAdapter';
import {
  createInitialPracticeSession,
  getExerciseInteraction,
  evaluateOpenAttempt,
  revealExerciseSolution
} from '../engines/ai/core/practiceSessionHelper';
import { createDialogueSessionStore, getExerciseDialogue } from '../engines/ai/dialogue/dialogueSession';
import {
  startSocraticDialogue,
  submitDialogueResponse,
  completeDialogueReturn
} from '../engines/ai/dialogue/dialogueEngine';
import { createPedagogicalMemoryManager } from '../engines/ai/memory/pedagogicalMemory';
import { LEARNING_EVENT_TYPES } from '../engines/ai/memory/learningEventRecorder';
import { recommendNextPractice } from '../engines/ai/adaptive/adaptiveReviewEngine';
import { ADAPTIVE_ACTIONS } from '../engines/ai/adaptive/adaptiveDecision';
import { createAnalyticsCollector } from '../engines/evaluation/analytics/learningEventCollector';
import { ANALYTICS_EVENT_TYPES, ASSISTANCE_LEVELS } from '../engines/evaluation/analytics/learningEventRegistry';
import { createRetentionManager } from '../engines/evaluation/retention/retentionRepository';
import { createTransferManager } from '../engines/evaluation/transfer/transferRepository';
import { recordPracticeEvaluation } from '../engines/evaluation/practiceEvolutionBridge';

export default function ExercisePractice({
  topic,
  levelId = null,
  requestedExerciseId = null,
  onReturnToEvolution = null,
  onCompleteTopic,
  onBackToTheory
}) {
  const [currentExIndex, setCurrentExIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [textResponse, setTextResponse] = useState('');
  const [validationResult, setValidationResult] = useState(null);
  const [openTutorResult, setOpenTutorResult] = useState(null);
  const [practiceSession, setPracticeSession] = useState(() => createInitialPracticeSession());
  const [dialogueStore, setDialogueStore] = useState(() => createDialogueSessionStore());
  const [isSubmitted, setIsSubmitted] = useState(false);
  const memoryManagerRef = useRef(null);
  if (!memoryManagerRef.current) {
    memoryManagerRef.current = createPedagogicalMemoryManager();
  }
  const analyticsRef = useRef(null);
  if (!analyticsRef.current) {
    analyticsRef.current = createAnalyticsCollector();
  }
  const retentionManagerRef = useRef(null);
  if (!retentionManagerRef.current) {
    retentionManagerRef.current = createRetentionManager();
  }
  const transferManagerRef = useRef(null);
  if (!transferManagerRef.current) {
    transferManagerRef.current = createTransferManager();
  }
  const [hintsUsed, setHintsUsed] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);
  const [isAllDone, setIsAllDone] = useState(false);

  useEffect(() => {
    let startIdx = 0;
    let initialCorrect = 0;
    try {
      const saved = JSON.parse(localStorage.getItem('fing_exercise_progress') || '{}');
      const topicProg = saved[topic?.id];
      if (topicProg) {
        if (typeof topicProg.lastIndex === 'number' && topicProg.lastIndex < (topic?.exercises?.length || 0)) {
          startIdx = topicProg.lastIndex;
        }
        if (Array.isArray(topicProg.correctIds)) {
          initialCorrect = topicProg.correctIds.length;
        }
      }
    } catch {}

    if (requestedExerciseId && topic?.exercises) {
      const reqIdx = topic.exercises.findIndex(e => e.id === requestedExerciseId);
      if (reqIdx >= 0) startIdx = reqIdx;
    }

    setCurrentExIndex(startIdx);
    setSelectedOption(null);
    setTextResponse('');
    setValidationResult(null);
    setOpenTutorResult(null);
    setIsSubmitted(false);
    setHintsUsed(0);
    setCompletedCount(initialCorrect);
    setIsAllDone(false);
  }, [topic?.id, requestedExerciseId]);

  if (!topic || !topic.exercises || topic.exercises.length === 0) {
    return (
      <div style={{ padding: '40px', textAlign: 'center', color: '#9CA3AF' }}>
        No hay ejercicios cargados para este tema.
      </div>
    );
  }

  const exercise = topic.exercises[currentExIndex];

  const TIER_META = {
    1: { label: 'Nivel 1 • Base', color: '#10B981', bg: 'rgba(16, 185, 129, 0.14)', border: 'rgba(16, 185, 129, 0.35)' },
    2: { label: 'Nivel 2 • Intermedio', color: '#3B82F6', bg: 'rgba(59, 130, 246, 0.14)', border: 'rgba(59, 130, 246, 0.35)' },
    3: { label: 'Nivel 3 • Prueba Inicial FING', color: '#F59E0B', bg: 'rgba(245, 158, 11, 0.14)', border: 'rgba(245, 158, 11, 0.35)' },
    4: { label: 'Nivel 4 • Universitario (Cálculo I / GAL 1)', color: '#C084FC', bg: 'rgba(168, 85, 247, 0.16)', border: 'rgba(168, 85, 247, 0.4)' }
  };

  const getTierForIndex = (idx, total) => {
    const ex = topic.exercises[idx];
    if (ex?.tier && TIER_META[ex.tier]) return ex.tier;
    if (total <= 1) return 3;
    const ratio = idx / (total - 1);
    if (ratio < 0.34) return 1;
    if (ratio < 0.67) return 2;
    if (idx < total - 1) return 3;
    return 4;
  };

  const currentTier = getTierForIndex(currentExIndex, topic.exercises.length);
  const tierInfo = TIER_META[currentTier];

  const handleSelectOption = (idx) => {
    if (isSubmitted) return;
    setSelectedOption(idx);
  };

  // Todos los ejercicios de la app se presentan como múltiple opción con 4 opciones
  const isOpenMath = false;
  const currentInteraction = getExerciseInteraction(practiceSession, exercise?.id);
  const currentDialogue = isOpenMath ? getExerciseDialogue(dialogueStore, exercise?.id) : null;
  const adaptiveRecommendation = isOpenMath
    ? recommendNextPractice({
        memory: memoryManagerRef.current.getMemory(),
        currentLevelId: levelId,
        currentTopicId: topic?.id,
        currentExerciseId: exercise?.id
      })
    : null;
  const recommendedExerciseIdx = adaptiveRecommendation?.recommendedExerciseId
    ? topic.exercises.findIndex(e => e.id === adaptiveRecommendation.recommendedExerciseId)
    : -1;

  const handleSubmit = () => {
    let res;
    if (isOpenMath) {
      if (!textResponse.trim()) return;
      const evalOut = evaluateOpenAttempt({
        sessionState: practiceSession,
        exercise,
        topicId: topic.id,
        levelId,
        studentResponse: textResponse
      });
      setPracticeSession(evalOut.updatedSessionState);
      setOpenTutorResult({ diagnosis: evalOut.diagnosis, explanation: evalOut.explanation });

      const wasAssisted = currentInteraction.attempts > 0 || currentInteraction.hintsShown > 0;
      const evalBridgeOut = recordPracticeEvaluation({
        memoryManager: memoryManagerRef.current,
        retentionManager: retentionManagerRef.current,
        transferManager: transferManagerRef.current,
        analyticsCollector: analyticsRef.current,
        exercise,
        topicId: topic.id,
        tier: currentTier,
        isOpenMath: true,
        studentResponse: textResponse,
        validationResult: evalOut.validationResult,
        diagnosis: evalOut.diagnosis,
        explanation: evalOut.explanation,
        assisted: wasAssisted
      });

      if (!evalOut.validationResult.valid) {
        const started = startSocraticDialogue({
          sessionStore: dialogueStore,
          exerciseId: exercise.id,
          diagnosis: evalOut.diagnosis
        });
        setDialogueStore(started.updatedStore);
        memoryManagerRef.current.record({
          type: LEARNING_EVENT_TYPES.SOCRATIC_DIALOGUE_STARTED,
          exerciseId: exercise.id,
          topicId: topic.id,
          competencyId: evalBridgeOut.competencyId,
          misconceptionId: evalOut.diagnosis.misconception?.id || null
        });
      }
      res = evalOut.validationResult;
    } else {
      if (selectedOption === null) return;
      res = validateExerciseResponse(exercise, selectedOption);
      recordPracticeEvaluation({
        memoryManager: memoryManagerRef.current,
        retentionManager: retentionManagerRef.current,
        transferManager: transferManagerRef.current,
        analyticsCollector: analyticsRef.current,
        exercise,
        topicId: topic.id,
        tier: currentTier,
        isOpenMath: false,
        studentResponse: selectedOption,
        validationResult: res,
        assisted: hintsUsed > 0
      });
    }

    setValidationResult(res);
    setIsSubmitted(true);
    const isCorrect = res.valid;
    if (isCorrect) {
      setCompletedCount(prev => prev + 1);
    }

    try {
      const all = JSON.parse(localStorage.getItem('fing_exercise_progress') || '{}');
      const prev = all[topic.id] || { answeredIds: [], correctIds: [], lastIndex: 0 };
      const answeredSet = new Set(prev.answeredIds || []);
      const correctSet = new Set(prev.correctIds || []);
      answeredSet.add(exercise.id);
      if (isCorrect) correctSet.add(exercise.id);

      all[topic.id] = {
        answeredIds: Array.from(answeredSet),
        correctIds: Array.from(correctSet),
        lastIndex: Math.min(currentExIndex + 1, topic.exercises.length - 1),
        updatedAt: new Date().toISOString()
      };
      localStorage.setItem('fing_exercise_progress', JSON.stringify(all));
    } catch {}
  };

  const handleRetryOpen = () => {
    setIsSubmitted(false);
  };

  const handleRevealOpenSolution = () => {
    setPracticeSession(prev => revealExerciseSolution(prev, exercise.id));
    analyticsRef.current.trackEvent({
      eventType: ANALYTICS_EVENT_TYPES.SOLUTION_REVEALED,
      competencyId: openTutorResult?.diagnosis?.concept || topic.id,
      exerciseId: exercise.id,
      assistanceLevel: ASSISTANCE_LEVELS.SOLUTION_REVEALED,
      result: 'REVEALED',
      source: 'OPEN_PRACTICE'
    });
  };

  const handleDialogueSubmit = (studentReply) => {
    const out = submitDialogueResponse({
      sessionStore: dialogueStore,
      exerciseId: exercise.id,
      studentInput: studentReply
    });
    setDialogueStore(out.updatedStore);
  };

  const handleReturnFromDialogue = () => {
    const out = completeDialogueReturn({
      sessionStore: dialogueStore,
      exerciseId: exercise.id
    });
    setDialogueStore(out.updatedStore);
    memoryManagerRef.current.record({
      type: LEARNING_EVENT_TYPES.SOCRATIC_DIALOGUE_COMPLETED,
      exerciseId: exercise.id,
      topicId: topic.id,
      competencyId: openTutorResult?.diagnosis?.concept || topic.id
    });
    setIsSubmitted(false);
  };

  const handleJumpToRecommended = (idx) => {
    if (idx < 0 || idx >= topic.exercises.length) return;
    const targetEx = topic.exercises[idx];
    const targetInt = getExerciseInteraction(practiceSession, targetEx?.id);
    setCurrentExIndex(idx);
    setSelectedOption(null);
    setTextResponse(targetInt.lastStudentResponse || '');
    setValidationResult(null);
    setOpenTutorResult(null);
    setIsSubmitted(false);
    setHintsUsed(0);
  };

  const handleNext = () => {
    if (currentExIndex < topic.exercises.length - 1) {
      const nextEx = topic.exercises[currentExIndex + 1];
      const nextInt = getExerciseInteraction(practiceSession, nextEx?.id);
      setCurrentExIndex(prev => prev + 1);
      setSelectedOption(null);
      setTextResponse(nextInt.lastStudentResponse || '');
      setValidationResult(null);
      setOpenTutorResult(null);
      setIsSubmitted(false);
      setHintsUsed(0);
    } else {
      setIsAllDone(true);
      onCompleteTopic(topic.id);
    }
  };

  const handleReset = () => {
    setCurrentExIndex(0);
    setSelectedOption(null);
    setTextResponse('');
    setValidationResult(null);
    setOpenTutorResult(null);
    setIsSubmitted(false);
    setHintsUsed(0);
    setCompletedCount(0);
    setIsAllDone(false);
  };

  if (isAllDone) {
    return (
      <div className="animate-fade-in" style={{ padding: '48px 24px', maxWidth: '640px', margin: '0 auto', textAlign: 'center' }}>
        <div className="glass-panel" style={{ padding: '40px' }}>
          <div style={{
            width: '72px',
            height: '72px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 20px',
            boxShadow: '0 8px 24px rgba(16, 185, 129, 0.4)'
          }}>
            <Trophy size={36} color="#FFFFFF" />
          </div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#F9FAFB', marginBottom: '8px' }}>
            ¡Tema Dominado con Éxito!
          </h2>
          <p style={{ color: '#9CA3AF', fontSize: '1rem', marginBottom: '28px' }}>
            Completaste los ejercicios prácticos de <strong><FormattedText text={topic.title} /></strong> ({completedCount} de {topic.exercises.length} aciertos en el primer intento).
          </p>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
            <button onClick={onBackToTheory} className="btn-secondary">
              Volver a la Teoría
            </button>
            <button onClick={handleReset} className="btn-primary">
              <RotateCcw size={16} /> Repetir Ejercicios
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in" style={{ padding: '32px', maxWidth: '840px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '4px' }}>
            <button onClick={onBackToTheory} style={{ background: 'none', border: 'none', color: '#818CF8', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
              ← Ver Teoría
            </button>
            {onReturnToEvolution && (
              <button onClick={onReturnToEvolution} style={{ background: 'none', border: 'none', color: '#34D399', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600 }}>
                ← Volver a Mi Evolución
              </button>
            )}
          </div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#F9FAFB' }}><FormattedText text={topic.title} /></h2>
        </div>
        <div style={{ fontSize: '0.85rem', color: '#9CA3AF', background: 'rgba(255, 255, 255, 0.05)', padding: '6px 14px', borderRadius: '20px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
          Ejercicio {currentExIndex + 1} de {topic.exercises.length}
        </div>
      </div>

      {/* Progressive Difficulty Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', marginBottom: '16px' }}>
        <span style={{
          fontSize: '0.8rem',
          fontWeight: 700,
          color: tierInfo.color,
          background: tierInfo.bg,
          border: `1px solid ${tierInfo.border}`,
          padding: '5px 12px',
          borderRadius: '999px'
        }}>
          {tierInfo.label}
        </span>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          {topic.exercises.map((ex, idx) => {
            const t = getTierForIndex(idx, topic.exercises.length);
            const isActive = idx === currentExIndex;
            const isPast = idx < currentExIndex;
            return (
              <div
                key={ex.id || idx}
                title={TIER_META[t].label}
                style={{
                  width: isActive ? '26px' : '14px',
                  height: '6px',
                  borderRadius: '999px',
                  background: isActive ? TIER_META[t].color : isPast ? 'rgba(16, 185, 129, 0.5)' : 'rgba(255, 255, 255, 0.12)',
                  transition: 'all 0.2s ease'
                }}
              />
            );
          })}
        </div>
      </div>

      {/* Question Card */}
      <div className="glass-panel" style={{ padding: '28px', marginBottom: '24px' }}>
        <div style={{ fontSize: '1.15rem', color: '#F9FAFB', lineHeight: 1.6, marginBottom: '24px' }}>
          <FormattedText text={exercise.question} />
        </div>

        {/* Open Math Input OR Multiple Choice Options */}
        {isOpenMath ? (
          <div>
            <div style={{ fontSize: '0.82rem', color: '#A5B4FC', fontWeight: 700, marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Respuesta Abierta (Validación Matemática Simbólica)
            </div>
            <MathInput
              value={textResponse}
              onChange={setTextResponse}
              disabled={isSubmitted}
              onSubmit={handleSubmit}
            />
          </div>
        ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {exercise.options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            let optionStyle = {
              background: 'rgba(31, 41, 55, 0.6)',
              borderColor: 'rgba(255, 255, 255, 0.08)',
              color: '#D1D5DB'
            };

            if (isSelected) {
              optionStyle = {
                background: 'rgba(99, 102, 241, 0.25)',
                borderColor: '#6366F1',
                color: '#FFFFFF'
              };
            }

            if (isSubmitted) {
              if (idx === exercise.correctAnswer) {
                optionStyle = {
                  background: 'rgba(16, 185, 129, 0.25)',
                  borderColor: '#10B981',
                  color: '#FFFFFF'
                };
              } else if (isSelected) {
                optionStyle = {
                  background: 'rgba(244, 63, 94, 0.25)',
                  borderColor: '#F43F5E',
                  color: '#FFFFFF'
                };
              }
            }

            return (
              <button
                key={idx}
                onClick={() => handleSelectOption(idx)}
                disabled={isSubmitted}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  padding: '18px 24px',
                  borderRadius: '14px',
                  border: `2px solid ${optionStyle.borderColor}`,
                  background: optionStyle.background,
                  color: optionStyle.color,
                  cursor: isSubmitted ? 'default' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  transition: 'all 0.2s ease',
                  fontSize: '1.05rem',
                  boxShadow: isSelected ? '0 4px 16px rgba(99, 102, 241, 0.3)' : 'none'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{
                    padding: '4px 12px',
                    borderRadius: '8px',
                    background: isSelected ? '#6366F1' : 'rgba(255, 255, 255, 0.1)',
                    color: isSelected ? '#FFFFFF' : '#9CA3AF',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    flexShrink: 0
                  }}>
                    Opción {String.fromCharCode(65 + idx)}
                  </div>
                  <div style={{ fontSize: '1.15rem', color: '#F9FAFB', fontWeight: 500 }}>
                    <FormattedText text={opt} />
                  </div>
                </div>
                {isSubmitted && idx === exercise.correctAnswer && (
                  <CheckCircle size={22} color="#10B981" />
                )}
                {isSubmitted && isSelected && idx !== exercise.correctAnswer && (
                  <XCircle size={22} color="#F43F5E" />
                )}
              </button>
            );
          })}
        </div>
        )}

        {/* Action Buttons & Hints */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '24px' }}>
          <div>
            {!isSubmitted && exercise.hints && (
              <button
                onClick={() => setHintsUsed(prev => Math.min(prev + 1, exercise.hints.length))}
                className="btn-secondary"
                style={{ padding: '8px 14px', fontSize: '0.85rem' }}
                disabled={hintsUsed >= exercise.hints.length}
              >
                <Lightbulb size={16} color="#F59E0B" />
                {hintsUsed < exercise.hints.length ? `Ver Pista (${hintsUsed + 1}/${exercise.hints.length})` : 'Pistas Agotadas'}
              </button>
            )}
          </div>

          <div>
            {!isSubmitted ? (
              <button
                onClick={handleSubmit}
                disabled={isOpenMath ? !textResponse.trim() : selectedOption === null}
                className="btn-primary"
                style={{ opacity: (isOpenMath ? !textResponse.trim() : selectedOption === null) ? 0.5 : 1 }}
              >
                Verificar Respuesta
              </button>
            ) : (
              <button onClick={handleNext} className="btn-success">
                Siguiente Ejercicio <ArrowRight size={18} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Hints Display Card */}
      {hintsUsed > 0 && !isSubmitted && (
        <div className="glass-card animate-fade-in" style={{ padding: '16px 20px', marginBottom: '20px', borderLeft: '4px solid #F59E0B' }}>
          <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#FBBF24', marginBottom: '8px' }}>
            Pistas del Profesor:
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {exercise.hints.slice(0, hintsUsed).map((hint, idx) => (
              <div key={idx} style={{ fontSize: '0.9rem', color: '#D1D5DB' }}>
                <strong style={{ color: '#F59E0B' }}>Pista {idx + 1}:</strong> {hint.split('$').map((part, pIdx) => pIdx % 2 === 1 ? <MathView key={pIdx} math={part} /> : part)}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tutor Feedback & Socratic Dialogue (Open Math) OR Legacy Explanation Feedback Card (MCQ) */}
      {isOpenMath && openTutorResult && (
        <>
          <TutorFeedback
            explanation={openTutorResult.explanation}
            diagnosis={openTutorResult.diagnosis}
            interaction={currentInteraction}
            studentResponse={currentInteraction.lastStudentResponse}
            fullExplanationText={exercise.explanation}
            onRetry={handleRetryOpen}
            onRevealSolution={handleRevealOpenSolution}
          />
          {openTutorResult.diagnosis.status !== 'CORRECT' && currentDialogue && (
            <TutorDialogue
              session={currentDialogue}
              onSubmitAnswer={handleDialogueSubmit}
              onReturnToExercise={handleReturnFromDialogue}
            />
          )}
          {adaptiveRecommendation && adaptiveRecommendation.recommendedAction !== ADAPTIVE_ACTIONS.NO_RECOMMENDATION && (
            <div
              className="glass-card animate-fade-in"
              style={{
                padding: '14px 18px',
                marginTop: '16px',
                borderLeft: '4px solid #34D399',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '12px'
              }}
            >
              <div style={{ flex: 1, minWidth: '220px' }}>
                <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#34D399', fontWeight: 700, marginBottom: '4px' }}>
                  Recomendación Adaptativa ({adaptiveRecommendation.recommendedAction})
                </div>
                <div style={{ fontSize: '0.88rem', color: '#D1D5DB', lineHeight: 1.5 }}>
                  {adaptiveRecommendation.reason}
                </div>
              </div>
              {recommendedExerciseIdx >= 0 && recommendedExerciseIdx !== currentExIndex && (
                <button
                  type="button"
                  onClick={() => handleJumpToRecommended(recommendedExerciseIdx)}
                  className="btn-secondary"
                  style={{ padding: '8px 14px', fontSize: '0.82rem', borderColor: 'rgba(16, 185, 129, 0.45)', color: '#34D399' }}
                >
                  Practicar recomendado (Ej. {recommendedExerciseIdx + 1})
                </button>
              )}
            </div>
          )}
        </>
      )}

      {!isOpenMath && isSubmitted && (
        <div className="glass-panel animate-fade-in" style={{
          padding: '24px',
          borderLeft: validationResult?.valid ? '4px solid #10B981' : '4px solid #F43F5E'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
            {validationResult?.valid ? (
              <>
                <CheckCircle size={22} color="#10B981" />
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#34D399' }}>
                  {validationResult?.title || '¡Excelente! Respuesta Correcta'}
                </h3>
              </>
            ) : (
              <>
                <XCircle size={22} color="#F43F5E" />
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#FB7185' }}>
                  {validationResult?.title || 'Respuesta Incorrecta'}
                </h3>
              </>
            )}
          </div>

          <p style={{ fontSize: '0.95rem', color: '#D1D5DB', lineHeight: 1.6 }}>
            {exercise.explanation.split('$').map((part, idx) => {
              if (idx % 2 === 1) {
                return <MathView key={idx} math={part} />;
              }
              return part;
            })}
          </p>
        </div>
      )}
    </div>
  );
}
