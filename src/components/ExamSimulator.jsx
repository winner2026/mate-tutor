import React, { useState, useEffect } from 'react';
import { Clock, CheckCircle2, ArrowRight, Zap, Flame, RefreshCw, Timer, Pause, Play, GraduationCap, BookOpen } from 'lucide-react';
import FormattedText from './FormattedText';
import { PI_EXAMS } from '../exams/pi/piExamRegistry';
import { CDIV_EXAMS } from '../exams/cdiv/cdivExamRegistry';

export default function ExamSimulator() {
  const [activeCategory, setActiveCategory] = useState('PI'); // 'PI' | 'CDIV'
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  // Dual Timer States: General Exam Timer & Per-Exercise Timer
  const [totalSeconds, setTotalSeconds] = useState(0);
  const [exerciseSeconds, setExerciseSeconds] = useState(0);
  const [timerMode, setTimerMode] = useState('general'); // 'general' | 'exercise' | 'both'
  const [isTimerActive, setIsTimerActive] = useState(true);

  const activeExam = activeCategory === 'PI' ? PI_EXAMS[0] : CDIV_EXAMS[0];
  const questions = activeExam.questions;

  // Interval effect: tick every second when active
  useEffect(() => {
    let interval = null;
    if (isTimerActive) {
      interval = setInterval(() => {
        setTotalSeconds(prev => prev + 1);
        setExerciseSeconds(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerActive]);

  // Reset exercise timer whenever current question or category changes
  useEffect(() => {
    setExerciseSeconds(0);
  }, [currentIdx, activeCategory]);

  const formatTime = (secs) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    if (h > 0) {
      return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    }
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const q = questions[currentIdx] || questions[0];

  const handleCategoryChange = (cat) => {
    if (cat === activeCategory) return;
    setActiveCategory(cat);
    setCurrentIdx(0);
    setSelectedOption(null);
    setSubmitted(false);
    setScore(0);
    setTotalSeconds(0);
    setExerciseSeconds(0);
    setIsTimerActive(true);
  };

  const handleSubmit = () => {
    if (selectedOption === null) return;
    setSubmitted(true);
    if (selectedOption === q.correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setSelectedOption(null);
      setSubmitted(false);
    }
  };

  const handleReset = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setSubmitted(false);
    setScore(0);
    setTotalSeconds(0);
    setExerciseSeconds(0);
    setIsTimerActive(true);
  };

  return (
    <div className="animate-fade-in" style={{ padding: '32px 24px', maxWidth: '920px', margin: '0 auto' }}>
      {/* Academic Track Tabs: PI vs CDIV */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <button
          onClick={() => handleCategoryChange('PI')}
          className={activeCategory === 'PI' ? 'btn-primary' : 'btn-secondary'}
          style={{
            padding: '10px 18px',
            fontSize: '0.9rem',
            borderColor: activeCategory === 'PI' ? '#F59E0B' : 'rgba(245, 158, 11, 0.35)',
            background: activeCategory === 'PI' ? 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)' : undefined
          }}
        >
          <BookOpen size={17} /> Prueba Inicial (PI) — {PI_EXAMS[0].questions.length} ej.
        </button>

        <button
          onClick={() => handleCategoryChange('CDIV')}
          className={activeCategory === 'CDIV' ? 'btn-primary' : 'btn-secondary'}
          style={{
            padding: '10px 18px',
            fontSize: '0.9rem',
            borderColor: activeCategory === 'CDIV' ? '#6366F1' : 'rgba(99, 102, 241, 0.35)'
          }}
        >
          <GraduationCap size={17} /> Exámenes Universitarios CDIV (2017–2026) — {CDIV_EXAMS[0].questions.length} ej.
        </button>
      </div>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: activeCategory === 'PI' ? '#F59E0B' : '#818CF8', fontWeight: 700, fontSize: '0.85rem', marginBottom: '4px' }}>
            <Flame size={18} fill={activeCategory === 'PI' ? '#F59E0B' : '#818CF8'} color={activeCategory === 'PI' ? '#F59E0B' : '#818CF8'} />
            {q.difficulty} • Itinerario {activeCategory}
          </div>
          <h1 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#F9FAFB', letterSpacing: '-0.02em', margin: 0 }}>
            {activeExam.title}
          </h1>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <div
            title={`Fuente: ${q.sourceFile}`}
            style={{
              background: activeCategory === 'PI' ? 'rgba(245, 158, 11, 0.15)' : 'rgba(99, 102, 241, 0.15)',
              color: activeCategory === 'PI' ? '#FBBF24' : '#A5B4FC',
              padding: '6px 14px',
              borderRadius: '20px',
              border: `1px solid ${activeCategory === 'PI' ? 'rgba(245, 158, 11, 0.3)' : 'rgba(99, 102, 241, 0.35)'}`,
              fontSize: '0.82rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Clock size={15} /> {q.sourceLabel}
          </div>

          <div style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#34D399', padding: '6px 14px', borderRadius: '20px', border: '1px solid rgba(16, 185, 129, 0.3)', fontSize: '0.85rem', fontWeight: 700 }}>
            Puntaje: {score}/{questions.length}
          </div>
        </div>
      </div>

      {/* Dual Timer Selector & Display Control Bar */}
      <div className="glass-card" style={{
        padding: '14px 20px',
        marginBottom: '20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px',
        background: 'rgba(31, 41, 55, 0.65)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '16px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.78rem', color: '#9CA3AF', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginRight: '4px' }}>
            Seleccionar Reloj:
          </span>

          <button
            onClick={() => setTimerMode('general')}
            style={{
              padding: '6px 14px',
              borderRadius: '20px',
              border: timerMode === 'general' ? '1px solid #3B82F6' : '1px solid rgba(255,255,255,0.1)',
              background: timerMode === 'general' ? 'rgba(59, 130, 246, 0.25)' : 'rgba(255,255,255,0.05)',
              color: timerMode === 'general' ? '#60A5FA' : '#9CA3AF',
              fontSize: '0.82rem',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.2s ease'
            }}
          >
            <Clock size={15} /> General Examen
          </button>

          <button
            onClick={() => setTimerMode('exercise')}
            style={{
              padding: '6px 14px',
              borderRadius: '20px',
              border: timerMode === 'exercise' ? '1px solid #F59E0B' : '1px solid rgba(255,255,255,0.1)',
              background: timerMode === 'exercise' ? 'rgba(245, 158, 11, 0.25)' : 'rgba(255,255,255,0.05)',
              color: timerMode === 'exercise' ? '#FBBF24' : '#9CA3AF',
              fontSize: '0.82rem',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.2s ease'
            }}
          >
            <Timer size={15} /> Por Ejercicio
          </button>

          <button
            onClick={() => setTimerMode('both')}
            style={{
              padding: '6px 14px',
              borderRadius: '20px',
              border: timerMode === 'both' ? '1px solid #10B981' : '1px solid rgba(255,255,255,0.1)',
              background: timerMode === 'both' ? 'rgba(16, 185, 129, 0.25)' : 'rgba(255,255,255,0.05)',
              color: timerMode === 'both' ? '#34D399' : '#9CA3AF',
              fontSize: '0.82rem',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.2s ease'
            }}
          >
            <Zap size={15} /> Ambos Relojes
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {(timerMode === 'general' || timerMode === 'both') && (
            <div style={{
              background: 'rgba(59, 130, 246, 0.15)',
              border: '1px solid rgba(59, 130, 246, 0.3)',
              color: '#60A5FA',
              padding: '6px 14px',
              borderRadius: '12px',
              fontSize: '0.85rem',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}>
              <Clock size={16} color="#60A5FA" />
              <span>Examen: {formatTime(totalSeconds)}</span>
            </div>
          )}

          {(timerMode === 'exercise' || timerMode === 'both') && (
            <div style={{
              background: 'rgba(245, 158, 11, 0.15)',
              border: '1px solid rgba(245, 158, 11, 0.3)',
              color: '#FBBF24',
              padding: '6px 14px',
              borderRadius: '12px',
              fontSize: '0.85rem',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}>
              <Timer size={16} color="#FBBF24" />
              <span>Ejercicio {currentIdx + 1}: {formatTime(exerciseSeconds)}</span>
            </div>
          )}

          <button
            onClick={() => setIsTimerActive(!isTimerActive)}
            title={isTimerActive ? "Pausar cronómetro" : "Reanudar cronómetro"}
            style={{
              background: isTimerActive ? 'rgba(239, 68, 68, 0.2)' : 'rgba(16, 185, 129, 0.2)',
              border: isTimerActive ? '1px solid rgba(239, 68, 68, 0.4)' : '1px solid rgba(16, 185, 129, 0.4)',
              color: isTimerActive ? '#F87171' : '#34D399',
              padding: '6px 12px',
              borderRadius: '10px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.82rem',
              fontWeight: 700,
              transition: 'all 0.2s ease'
            }}
          >
            {isTimerActive ? <Pause size={15} /> : <Play size={15} />}
            {isTimerActive ? "Pausar" : "Reanudar"}
          </button>
        </div>
      </div>

      {/* Question Stepper Grid */}
      <div style={{ display: 'flex', gap: '4px', marginBottom: '20px', overflowX: 'auto', paddingBottom: '4px' }}>
        {questions.map((item, idx) => (
          <div
            key={item.id}
            title={`Ejercicio ${idx + 1}: ${item.topic}`}
            onClick={() => {
              setCurrentIdx(idx);
              setSelectedOption(null);
              setSubmitted(false);
            }}
            style={{
              flex: 1,
              minWidth: '14px',
              height: '8px',
              borderRadius: '4px',
              background: idx === currentIdx ? (activeCategory === 'PI' ? '#F59E0B' : '#6366F1') : idx < currentIdx ? '#10B981' : 'rgba(255, 255, 255, 0.12)',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
          />
        ))}
      </div>

      {/* Main Question Card */}
      <div className="glass-panel" style={{ padding: '32px', marginBottom: '24px', borderLeft: `4px solid ${activeCategory === 'PI' ? '#F59E0B' : '#6366F1'}` }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: activeCategory === 'PI' ? '#FBBF24' : '#A5B4FC', fontWeight: 700, letterSpacing: '0.05em' }}>
            Ejercicio {currentIdx + 1} de {questions.length} — {q.topic}
          </span>
          <span style={{ background: 'rgba(244, 63, 94, 0.2)', color: '#FB7185', padding: '2px 8px', borderRadius: '8px', fontSize: '0.72rem', fontWeight: 700 }}>
            Fuente: {q.sourceFile}
          </span>
        </div>

        <div style={{ fontSize: '1.15rem', color: '#F9FAFB', lineHeight: 1.6, marginBottom: '24px', fontWeight: 600 }}>
          <FormattedText text={q.question} />
        </div>

        {/* Options */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '24px' }}>
          {q.options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            let borderStyle = '1px solid rgba(255, 255, 255, 0.1)';
            let bgStyle = 'rgba(31, 41, 55, 0.5)';

            if (isSelected) {
              borderStyle = `2px solid ${activeCategory === 'PI' ? '#F59E0B' : '#6366F1'}`;
              bgStyle = activeCategory === 'PI' ? 'rgba(245, 158, 11, 0.2)' : 'rgba(99, 102, 241, 0.2)';
            }
            if (submitted) {
              if (idx === q.correctAnswer) {
                borderStyle = '2px solid #10B981';
                bgStyle = 'rgba(16, 185, 129, 0.25)';
              } else if (isSelected && idx !== q.correctAnswer) {
                borderStyle = '2px solid #F43F5E';
                bgStyle = 'rgba(244, 63, 94, 0.25)';
              }
            }

            return (
              <button
                key={idx}
                onClick={() => !submitted && setSelectedOption(idx)}
                disabled={submitted}
                style={{
                  padding: '16px 20px',
                  borderRadius: '12px',
                  border: borderStyle,
                  background: bgStyle,
                  color: '#F9FAFB',
                  textAlign: 'left',
                  cursor: submitted ? 'default' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  transition: 'all 0.2s ease'
                }}
              >
                <div style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  background: isSelected ? (activeCategory === 'PI' ? '#F59E0B' : '#6366F1') : 'rgba(255, 255, 255, 0.1)',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  flexShrink: 0
                }}>
                  {String.fromCharCode(65 + idx)}
                </div>
                <div style={{ fontSize: '1.1rem', color: '#F9FAFB', fontWeight: 500 }}>
                  <FormattedText text={opt} />
                </div>
              </button>
            );
          })}
        </div>

        {/* Detailed Solution when submitted */}
        {submitted && (
          <div className="glass-card animate-fade-in" style={{ padding: '20px', marginBottom: '20px', borderLeft: '4px solid #10B981', background: 'rgba(16, 185, 129, 0.08)' }}>
            <div style={{ fontSize: '0.85rem', textTransform: 'uppercase', color: '#34D399', fontWeight: 700, marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <CheckCircle2 size={16} color="#34D399" /> Solución Rigurosa ({activeCategory}):
            </div>
            <div style={{ fontSize: '0.95rem', color: '#E5E7EB', lineHeight: 1.6 }}>
              <FormattedText text={q.solution} />
            </div>
          </div>
        )}

        {/* Actions */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
          {!submitted ? (
            <button
              onClick={handleSubmit}
              disabled={selectedOption === null}
              className="btn-primary"
              style={{ padding: '12px 24px', fontSize: '1rem', opacity: selectedOption === null ? 0.5 : 1 }}
            >
              Confirmar Respuesta <CheckCircle2 size={18} />
            </button>
          ) : (
            <>
              {currentIdx < questions.length - 1 ? (
                <button onClick={handleNext} className="btn-primary" style={{ padding: '12px 24px', fontSize: '1rem', background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)' }}>
                  Siguiente Ejercicio ({currentIdx + 2}/{questions.length}) <ArrowRight size={18} />
                </button>
              ) : (
                <button onClick={handleReset} className="btn-primary" style={{ padding: '12px 24px', fontSize: '1rem', background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)' }}>
                  Reiniciar ({questions.length}/{questions.length}) <RefreshCw size={18} />
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
