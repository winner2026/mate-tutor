import React, { useState, useEffect, useRef } from 'react';
import { ADAPTIVE_PATTERNS, LEVEL_THRESHOLDS, DIFFICULTY_DIMENSIONS, getInitialUserState, processAnswer } from '../data/adaptiveEngine';
import { Target, Zap, ShieldCheck, CheckCircle2, XCircle, ArrowRight, RotateCcw, AlertTriangle, HelpCircle, Award, Layers, Sparkles } from 'lucide-react';
import MathView from './MathView';
import FormattedText from './FormattedText';
import { createPedagogicalMemoryManager } from '../engines/ai/memory/pedagogicalMemory';
import { createRetentionManager } from '../engines/evaluation/retention/retentionRepository';
import { createTransferManager } from '../engines/evaluation/transfer/transferRepository';
import { createAnalyticsCollector } from '../engines/evaluation/analytics/learningEventCollector';
import { recordPracticeEvaluation } from '../engines/evaluation/practiceEvolutionBridge';

const PATTERN_TO_COMPETENCY = {
  'patron-dif-cuadrados': { competencyId: 'pi-comp-alg-factorizacion', topicId: 'factorizacion-ruffini' },
  'patron-valor-absoluto': { competencyId: 'pi-comp-alg-inecuaciones', topicId: 'inecuaciones-valor-absoluto' },
  'patron-ruffini-factorizacion': { competencyId: 'pi-comp-alg-factorizacion', topicId: 'factorizacion-ruffini' },
  'patron-conjuntos-periodicos': { competencyId: 'pi-comp-conj-periodicos', topicId: 'conjuntos-producto-cartesiano' },
  'patron-conteo-restricciones': { competencyId: 'pi-comp-comb-multiplicativo', topicId: 'combinatoria-conteo' },
  'patron-inecuaciones-racionales': { competencyId: 'pi-comp-alg-inecuaciones', topicId: 'inecuaciones-valor-absoluto' }
};

export default function AdaptiveMasteryView({ requestedPatternId = null }) {
  const [selectedPatternId, setSelectedPatternId] = useState(() => {
    if (requestedPatternId && ADAPTIVE_PATTERNS.some(p => p.id === requestedPatternId)) {
      return requestedPatternId;
    }
    return ADAPTIVE_PATTERNS[0].id;
  });
  const [userState, setUserState] = useState(() => {
    try {
      const saved = localStorage.getItem('fing_adaptive_user_state');
      return saved ? JSON.parse(saved) : getInitialUserState();
    } catch (e) {
      return getInitialUserState();
    }
  });

  const [selectedOption, setSelectedOption] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedQuestion, setSubmittedQuestion] = useState(null);
  const [feedbackMsg, setFeedbackMsg] = useState(null);

  const memoryManagerRef = useRef(null);
  if (!memoryManagerRef.current) memoryManagerRef.current = createPedagogicalMemoryManager();
  const retentionManagerRef = useRef(null);
  if (!retentionManagerRef.current) retentionManagerRef.current = createRetentionManager();
  const transferManagerRef = useRef(null);
  if (!transferManagerRef.current) transferManagerRef.current = createTransferManager();
  const analyticsRef = useRef(null);
  if (!analyticsRef.current) analyticsRef.current = createAnalyticsCollector();

  useEffect(() => {
    if (requestedPatternId && ADAPTIVE_PATTERNS.some(p => p.id === requestedPatternId)) {
      setSelectedPatternId(requestedPatternId);
      setSelectedOption(null);
      setIsSubmitted(false);
      setSubmittedQuestion(null);
      setFeedbackMsg(null);
    }
  }, [requestedPatternId]);

  useEffect(() => {
    try {
      localStorage.setItem('fing_adaptive_user_state', JSON.stringify(userState));
    } catch (e) {}
  }, [userState]);

  const activePattern = ADAPTIVE_PATTERNS.find(p => p.id === selectedPatternId) || ADAPTIVE_PATTERNS[0];
  const patternProg = userState.patternProgress[selectedPatternId] || {
    currentLevel: 0,
    diagnosticPassed: false,
    levelScores: { 0: [], 1: [], 2: [], 3: [], 4: [], 5: [], 6: [], 7: [], 8: [], 9: [], 10: [], 11: [], 12: [] },
    unlockedLevel: 0,
    history: [],
    masteryPercent: 0
  };

  const currentLevel = patternProg.currentLevel;
  const availableQuestions = activePattern.bank.filter(q => q.level === currentLevel);

  // Find unanswered, else retry missed question in level, else rotate
  const latestOutcomeByQ = new Map();
  for (const h of patternProg.history) {
    if (h.level === currentLevel && h.questionId) {
      latestOutcomeByQ.set(h.questionId, Boolean(h.correct));
    }
  }
  const answeredIds = Array.from(latestOutcomeByQ.keys());
  const levelAttemptsCount = (patternProg.levelScores?.[currentLevel] || []).length;
  const nextQuestion =
    availableQuestions.find(q => !answeredIds.includes(q.id)) ||
    availableQuestions.find(q => latestOutcomeByQ.get(q.id) === false) ||
    availableQuestions[levelAttemptsCount % Math.max(1, availableQuestions.length)] ||
    activePattern.bank[0];
  const currentQuestion = isSubmitted && submittedQuestion ? submittedQuestion : nextQuestion;
  const displayLevel = isSubmitted && submittedQuestion ? submittedQuestion.level : currentLevel;

  const handleSelectOption = (idx) => {
    if (isSubmitted) return;
    setSelectedOption(idx);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null || isSubmitted) return;
    const isCorrect = selectedOption === currentQuestion.correctAnswer;
    setSubmittedQuestion(currentQuestion);
    setIsSubmitted(true);

    const updatedState = processAnswer(userState, selectedPatternId, currentQuestion, isCorrect);
    const newProg = updatedState.patternProgress[selectedPatternId];

    if (currentLevel === 0 && newProg.diagnosticPassed) {
      setFeedbackMsg("🚀 ¡DIAGNÓSTICO SUPERADO! Has demostrado dominio básico. El motor adaptativo te ha saltado automáticamente al Nivel 3 (Variación).");
    } else if (newProg.unlockedLevel > currentLevel) {
      setFeedbackMsg(`🎉 ¡NIVEL COMPLETADO! Has alcanzado el umbral de dominio exigido. ¡Nivel ${newProg.unlockedLevel} (${LEVEL_THRESHOLDS[newProg.unlockedLevel]?.name}) desbloqueado!`);
    } else {
      setFeedbackMsg(isCorrect ? "¡Respuesta Correcta! Sigue así para subir de nivel." : "Respuesta Incorrecta. Revisa la explicación pedagógica a continuación.");
    }

    setUserState(updatedState);

    const mapping = PATTERN_TO_COMPETENCY[selectedPatternId] || {};
    const adaptiveTier =
      currentQuestion.level >= 10 ? 4 : currentQuestion.level >= 5 ? 3 : currentQuestion.level >= 2 ? 2 : 1;
    recordPracticeEvaluation({
      memoryManager: memoryManagerRef.current,
      retentionManager: retentionManagerRef.current,
      transferManager: transferManagerRef.current,
      analyticsCollector: analyticsRef.current,
      exercise: {
        id: currentQuestion.id,
        competencyId: mapping.competencyId,
        tier: adaptiveTier
      },
      topicId: mapping.topicId || selectedPatternId,
      tier: adaptiveTier,
      isOpenMath: false,
      studentResponse: selectedOption,
      validationResult: { valid: isCorrect },
      assisted: false
    });
  };

  const handleNextQuestion = () => {
    setSelectedOption(null);
    setIsSubmitted(false);
    setSubmittedQuestion(null);
    setFeedbackMsg(null);
  };

  const handleResetPattern = () => {
    const newState = JSON.parse(JSON.stringify(userState));
    newState.patternProgress[selectedPatternId] = {
      currentLevel: 0,
      diagnosticPassed: false,
      levelScores: { 0: [], 1: [], 2: [], 3: [], 4: [], 5: [], 6: [], 7: [], 8: [], 9: [], 10: [], 11: [], 12: [] },
      unlockedLevel: 0,
      history: [],
      masteryPercent: 0
    };
    setUserState(newState);
    setSelectedOption(null);
    setIsSubmitted(false);
    setSubmittedQuestion(null);
    setFeedbackMsg(null);
  };

  return (
    <div className="animate-fade-in" style={{ padding: '32px 24px', maxWidth: '1160px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: '28px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#6366F1', fontWeight: 700, fontSize: '0.85rem', marginBottom: '8px', background: 'rgba(99, 102, 241, 0.15)', padding: '6px 14px', borderRadius: '20px', border: '1px solid rgba(99, 102, 241, 0.3)' }}>
          <Target size={18} color="#818CF8" /> Motor de Aprendizaje Adaptativo por Dominio
        </div>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#F9FAFB', marginBottom: '10px', letterSpacing: '-0.02em' }}>
          Entrenamiento Adaptativo (Diagnóstico + Niveles 1 al 12 × 10 Ejercicios)
        </h1>
        <p style={{ fontSize: '1rem', color: '#9CA3AF', maxWidth: '880px', lineHeight: 1.6 }}>
          Cada patrón dispone de <strong>130 ejercicios secuenciados</strong> (Diagnóstico + Niveles 1 al 12, con 10 ejercicios en aumento gradual por nivel).
        </p>
      </div>

      {/* Pattern Selector */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '20px' }}>
        {ADAPTIVE_PATTERNS.map((pat) => {
          const isActive = pat.id === selectedPatternId;
          return (
            <button
              key={pat.id}
              onClick={() => {
                setSelectedPatternId(pat.id);
                setSelectedOption(null);
                setIsSubmitted(false);
                setSubmittedQuestion(null);
                setFeedbackMsg(null);
              }}
              style={{
                padding: '10px 16px',
                borderRadius: '12px',
                border: isActive ? '1.5px solid #6366F1' : '1px solid rgba(255, 255, 255, 0.1)',
                background: isActive ? 'rgba(99, 102, 241, 0.22)' : 'rgba(17, 24, 39, 0.65)',
                color: isActive ? '#FFFFFF' : '#D1D5DB',
                cursor: 'pointer',
                fontSize: '0.88rem',
                fontWeight: isActive ? 700 : 500,
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.15s ease'
              }}
            >
              <Layers size={15} color={isActive ? '#818CF8' : '#9CA3AF'} />
              <FormattedText text={pat.title} />
            </button>
          );
        })}
      </div>

      {/* Pattern Mastery Overview Bar */}
      <div className="glass-panel" style={{ padding: '20px 24px', marginBottom: '28px', borderLeft: '4px solid #6366F1' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#818CF8', fontWeight: 700, letterSpacing: '0.05em' }}>
              Patrón Seleccionado
            </span>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#F9FAFB', margin: '4px 0 0 0' }}>
              <FormattedText text={activePattern.title} />
            </h2>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', gap: '16px' }}>
              <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '6px 12px', borderRadius: '8px', border: '1px solid rgba(16, 185, 129, 0.3)', textAlign: 'center' }}>
                <div style={{ fontSize: '0.7rem', color: '#34D399', fontWeight: 700, textTransform: 'uppercase' }}>🟢 Dominio Patrón</div>
                <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#34D399' }}>{patternProg.patternMastery || 0}%</div>
              </div>

              <div style={{ background: 'rgba(59, 130, 246, 0.1)', padding: '6px 12px', borderRadius: '8px', border: '1px solid rgba(59, 130, 246, 0.3)', textAlign: 'center' }}>
                <div style={{ fontSize: '0.7rem', color: '#60A5FA', fontWeight: 700, textTransform: 'uppercase' }}>🔵 Transferencia</div>
                <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#60A5FA' }}>{patternProg.transferMastery || 0}%</div>
              </div>

              <div style={{ background: 'rgba(245, 158, 11, 0.1)', padding: '6px 12px', borderRadius: '8px', border: '1px solid rgba(245, 158, 11, 0.3)', textAlign: 'center' }}>
                <div style={{ fontSize: '0.7rem', color: '#FBBF24', fontWeight: 700, textTransform: 'uppercase' }}>⭐ Examen FING</div>
                <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#FBBF24' }}>{patternProg.fingPreparedness || 0}%</div>
              </div>
            </div>

            {patternProg.certifiedMastery && (
              <div style={{ background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.25) 0%, rgba(5, 150, 105, 0.2) 100%)', color: '#34D399', padding: '8px 14px', borderRadius: '12px', border: '1px solid #10B981', fontWeight: 800, fontSize: '0.82rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Award size={18} color="#34D399" /> 🏆 Maestría Demostrada
              </div>
            )}

            <button
              onClick={handleResetPattern}
              className="btn-secondary"
              style={{ padding: '8px 14px', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              <RotateCcw size={14} /> Reiniciar
            </button>
          </div>
        </div>

        {/* 12-Level Stepper Progress Bar */}
        <div style={{ marginTop: '20px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(115px, 1fr))', gap: '8px' }}>
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(lvl => {
            const isUnlocked = patternProg.unlockedLevel >= lvl;
            const isCurrent = currentLevel === lvl;
            const thresh = LEVEL_THRESHOLDS[lvl];

            return (
              <button
                key={lvl}
                disabled={!isUnlocked}
                onClick={() => {
                  if (isUnlocked) {
                    const newState = JSON.parse(JSON.stringify(userState));
                    newState.patternProgress[selectedPatternId].currentLevel = lvl;
                    setUserState(newState);
                    setSelectedOption(null);
                    setIsSubmitted(false);
                    setSubmittedQuestion(null);
                    setFeedbackMsg(null);
                  }
                }}
                style={{
                  padding: '10px 6px',
                  borderRadius: '10px',
                  border: isCurrent ? '2px solid #818CF8' : isUnlocked ? '1px solid rgba(16, 185, 129, 0.4)' : '1px solid rgba(255, 255, 255, 0.08)',
                  background: isCurrent ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.3) 0%, rgba(67, 56, 202, 0.2) 100%)' : isUnlocked ? 'rgba(16, 185, 129, 0.1)' : 'rgba(31, 41, 55, 0.4)',
                  color: isCurrent ? '#FFFFFF' : isUnlocked ? '#34D399' : '#6B7280',
                  cursor: isUnlocked ? 'pointer' : 'not-allowed',
                  textAlign: 'center',
                  transition: 'all 0.2s ease'
                }}
              >
                <div style={{ fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '2px' }}>
                  {lvl === 0 ? 'DIAG' : `NIVEL ${lvl}`}
                </div>
                <div style={{ fontSize: '0.72rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {thresh.name.split('.')[1] || thresh.name}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Adaptive Feedback Message Alert */}
      {feedbackMsg && (
        <div className="glass-card animate-fade-in" style={{ padding: '16px 20px', marginBottom: '24px', borderLeft: '4px solid #F59E0B', background: 'rgba(245, 158, 11, 0.12)', color: '#FBBF24', fontWeight: 600, fontSize: '0.95rem' }}>
          {feedbackMsg}
        </div>
      )}

      {/* Main Grid: Dimensions & Exercise Interface */}
      <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '28px', alignItems: 'start' }}>
        {/* Left Side: 6 Dimensions Indicator Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="glass-panel" style={{ padding: '20px' }}>
            <h3 style={{ fontSize: '0.9rem', fontWeight: 800, color: '#F9FAFB', textTransform: 'uppercase', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Layers size={16} color="#818CF8" /> 6 Dimensiones de Dificultad
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {DIFFICULTY_DIMENSIONS.map(dim => (
                <div key={dim.id} style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '10px 12px', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#818CF8', marginBottom: '2px' }}>
                    [{dim.id}] {dim.name}
                  </div>
                  <div style={{ fontSize: '0.73rem', color: '#9CA3AF' }}>
                    {dim.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Active Question Panel */}
        <div className="glass-panel" style={{ padding: '32px', borderLeft: '4px solid #10B981' }}>
          {/* Question Header & Special Badges */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span className="badge badge-nivel-0" style={{ background: 'rgba(16, 185, 129, 0.2)', color: '#34D399', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
                {LEVEL_THRESHOLDS[displayLevel]?.name}
              </span>
              {currentQuestion?.isContrast && (
                <span style={{ background: 'rgba(245, 158, 11, 0.2)', color: '#FBBF24', padding: '4px 10px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 700, border: '1px solid rgba(245, 158, 11, 0.4)' }}>
                  ⚡ EJERCICIO DE CONTRASTE
                </span>
              )}
              {currentQuestion?.isTrap && (
                <span style={{ background: 'rgba(244, 63, 94, 0.2)', color: '#FB7185', padding: '4px 10px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 700, border: '1px solid rgba(244, 63, 94, 0.4)' }}>
                  ⚠️ EJERCICIO TRAMPA FING
                </span>
              )}
            </div>
            <span style={{ fontSize: '0.8rem', color: '#9CA3AF', fontWeight: 600 }}>
              Objetivo: {LEVEL_THRESHOLDS[displayLevel]?.label}
            </span>
          </div>

          {/* Question Prompt */}
          <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#F9FAFB', marginBottom: '24px', lineHeight: 1.6 }}>
            <FormattedText text={currentQuestion?.question} />
          </div>

          {/* Options List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '28px' }}>
            {currentQuestion?.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              let btnBorder = '1px solid rgba(255, 255, 255, 0.1)';
              let btnBg = 'rgba(31, 41, 55, 0.5)';

              if (isSelected) {
                btnBorder = '2px solid #6366F1';
                btnBg = 'rgba(99, 102, 241, 0.2)';
              }
              if (isSubmitted) {
                if (idx === currentQuestion.correctAnswer) {
                  btnBorder = '2px solid #10B981';
                  btnBg = 'rgba(16, 185, 129, 0.25)';
                } else if (isSelected && idx !== currentQuestion.correctAnswer) {
                  btnBorder = '2px solid #F43F5E';
                  btnBg = 'rgba(244, 63, 94, 0.25)';
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  disabled={isSubmitted}
                  style={{
                    padding: '16px 20px',
                    borderRadius: '12px',
                    border: btnBorder,
                    background: btnBg,
                    color: '#F9FAFB',
                    textAlign: 'left',
                    cursor: isSubmitted ? 'default' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <span style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      background: isSelected ? '#6366F1' : 'rgba(255, 255, 255, 0.1)',
                      color: '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.85rem',
                      fontWeight: 700
                    }}>
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <div style={{ fontSize: '1.05rem', fontWeight: 500 }}>
                      <FormattedText text={opt} />
                    </div>
                  </div>

                  {isSubmitted && idx === currentQuestion.correctAnswer && (
                    <CheckCircle2 size={22} color="#10B981" />
                  )}
                  {isSubmitted && isSelected && idx !== currentQuestion.correctAnswer && (
                    <XCircle size={22} color="#F43F5E" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation Callout when submitted */}
          {isSubmitted && (
            <div className="glass-card animate-fade-in" style={{ padding: '20px', marginBottom: '24px', borderLeft: '4px solid #818CF8' }}>
              <div style={{ fontSize: '0.85rem', textTransform: 'uppercase', color: '#818CF8', fontWeight: 700, marginBottom: '6px' }}>
                Explicación Pedagógica FING:
              </div>
              <div style={{ fontSize: '0.95rem', color: '#D1D5DB', lineHeight: 1.6 }}>
                <FormattedText text={currentQuestion?.explanation} />
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '14px' }}>
            {!isSubmitted ? (
              <button
                onClick={handleSubmitAnswer}
                disabled={selectedOption === null}
                className="btn-primary"
                style={{ padding: '12px 28px', fontSize: '1rem', opacity: selectedOption === null ? 0.5 : 1 }}
              >
                Comprobar Respuesta <CheckCircle2 size={18} />
              </button>
            ) : (
              <button
                onClick={handleNextQuestion}
                className="btn-primary"
                style={{ padding: '12px 28px', fontSize: '1rem', background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)' }}
              >
                Siguiente Ejercicio <ArrowRight size={18} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
