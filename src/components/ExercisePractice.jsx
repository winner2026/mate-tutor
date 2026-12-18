import React, { useState, useEffect } from 'react';
import { HelpCircle, CheckCircle, XCircle, ArrowRight, RotateCcw, Lightbulb, Trophy, Sparkles } from 'lucide-react';
import MathView from './MathView';
import FormattedText from './FormattedText';

export default function ExercisePractice({ topic, onCompleteTopic, onBackToTheory }) {
  const [currentExIndex, setCurrentExIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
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

    setCurrentExIndex(startIdx);
    setSelectedOption(null);
    setIsSubmitted(false);
    setHintsUsed(0);
    setCompletedCount(initialCorrect);
    setIsAllDone(false);
  }, [topic?.id]);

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

  const handleSubmit = () => {
    if (selectedOption === null) return;
    setIsSubmitted(true);
    const isCorrect = selectedOption === exercise.correctAnswer;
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

  const handleNext = () => {
    if (currentExIndex < topic.exercises.length - 1) {
      setCurrentExIndex(prev => prev + 1);
      setSelectedOption(null);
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
          <button onClick={onBackToTheory} style={{ background: 'none', border: 'none', color: '#818CF8', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '4px' }}>
            ← Ver Teoría
          </button>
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

        {/* Options */}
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
                disabled={selectedOption === null}
                className="btn-primary"
                style={{ opacity: selectedOption === null ? 0.5 : 1 }}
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

      {/* Explanation Feedback Card */}
      {isSubmitted && (
        <div className="glass-panel animate-fade-in" style={{
          padding: '24px',
          borderLeft: selectedOption === exercise.correctAnswer ? '4px solid #10B981' : '4px solid #F43F5E'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
            {selectedOption === exercise.correctAnswer ? (
              <>
                <CheckCircle size={22} color="#10B981" />
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#34D399' }}>¡Excelente! Respuesta Correcta</h3>
              </>
            ) : (
              <>
                <XCircle size={22} color="#F43F5E" />
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#FB7185' }}>Respuesta Incorrecta</h3>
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
