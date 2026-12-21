import React, { useState } from 'react';
import { DIAGNOSTIC_QUESTIONS } from '../data/curriculum';
import { CheckCircle2, AlertCircle, ArrowRight, BrainCircuit, RotateCcw } from 'lucide-react';
import MathView from './MathView';
import FormattedText from './FormattedText';
import { createAnalyticsCollector } from '../engines/evaluation/analytics/learningEventCollector';
import { ASSESSMENT_MODES } from '../engines/evaluation/analytics/learningEventRegistry';
import { evaluateDiagnosticPlacement } from '../engines/evaluation/diagnosticEvaluator';

export default function DiagnosticTest({ onFinishDiagnostic }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isCompleted, setIsCompleted] = useState(false);

  const q = DIAGNOSTIC_QUESTIONS[currentIdx];

  const handleSelect = (optionIdx) => {
    setAnswers(prev => ({ ...prev, [currentIdx]: optionIdx }));
  };

  const handleNext = () => {
    if (currentIdx < DIAGNOSTIC_QUESTIONS.length - 1) {
      setCurrentIdx(prev => prev + 1);
    } else {
      const score = DIAGNOSTIC_QUESTIONS.reduce(
        (acc, item, idx) => acc + (answers[idx] === item.correctAnswer ? 1 : 0),
        0
      );
      try {
        createAnalyticsCollector().recordAssessment({
          mode: ASSESSMENT_MODES.PRETEST,
          instrumentVersion: 'diagnostic-v2-16',
          competenciesEvaluated: Array.from(new Set(DIAGNOSTIC_QUESTIONS.map(d => d.area || d.levelTarget).filter(Boolean))),
          score,
          maxScore: DIAGNOSTIC_QUESTIONS.length
        });
      } catch {}
      setIsCompleted(true);
    }
  };

  const calculatePlacement = () => evaluateDiagnosticPlacement(DIAGNOSTIC_QUESTIONS, answers);

  if (isCompleted) {
    const result = calculatePlacement();

    return (
      <div className="animate-fade-in" style={{ padding: '48px 24px', maxWidth: '680px', margin: '0 auto' }}>
        <div className="glass-panel" style={{ padding: '40px', textAlign: 'center' }}>
          <div style={{
            width: '68px',
            height: '68px',
            borderRadius: '20px',
            background: 'linear-gradient(135deg, #6366F1 0%, #4338CA 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 20px',
            boxShadow: '0 8px 24px rgba(99, 102, 241, 0.4)'
          }}>
            <BrainCircuit size={36} color="#FFFFFF" />
          </div>

          <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#F9FAFB', marginBottom: '8px' }}>
            Resultado de tu Diagnóstico FING
          </h2>
          <p style={{ color: '#9CA3AF', fontSize: '0.95rem', marginBottom: '24px' }}>
            Hemos analizado tus respuestas algebraicas y razonamiento deductivo.
          </p>

          <div style={{
            background: 'rgba(99, 102, 241, 0.15)',
            border: '1px solid rgba(99, 102, 241, 0.3)',
            borderRadius: '16px',
            padding: '24px',
            marginBottom: '28px',
            textAlign: 'left'
          }}>
            <div style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: '#818CF8', fontWeight: 700, marginBottom: '6px' }}>
              Nivel Recomendado de Inicio:
            </div>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#F9FAFB', marginBottom: '6px' }}>
              {result.name}
            </h3>
            <p style={{ fontSize: '0.92rem', color: '#D1D5DB' }}>
              {result.desc}
            </p>
          </div>

          {result.areaBreakdown && result.areaBreakdown.length > 0 && (
            <div style={{ textAlign: 'left', marginBottom: '24px' }}>
              <div style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: '#9CA3AF', fontWeight: 700, marginBottom: '10px' }}>
                Desglose por Área (Nivel A: Fundamento · Nivel B: Aplicación)
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '10px' }}>
                {result.areaBreakdown.map((item) => (
                  <div
                    key={item.area}
                    style={{
                      padding: '10px 12px',
                      borderRadius: '10px',
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid rgba(255, 255, 255, 0.08)'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                      <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#F9FAFB' }}>{item.area}</span>
                      <span style={{ fontSize: '0.8rem', fontWeight: 700, color: item.statusColor }}>{item.pct}%</span>
                    </div>
                    <div style={{ fontSize: '0.75rem', color: item.statusColor }}>{item.statusLabel}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={() => onFinishDiagnostic(result.levelId)}
            className="btn-primary"
            style={{ width: '100%', justifyContent: 'center', padding: '14px', fontSize: '1.05rem' }}
          >
            Ir a Mi Nivel Recomendado <ArrowRight size={20} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in" style={{ padding: '32px', maxWidth: '720px', margin: '0 auto' }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#F9FAFB', marginBottom: '4px' }}>
          Prueba de Diagnóstico Inicial
        </h1>
        <p style={{ fontSize: '0.9rem', color: '#9CA3AF' }}>
          Pregunta {currentIdx + 1} de {DIAGNOSTIC_QUESTIONS.length} ({q.area} · Nivel {q.sublevel}) — Determina tu punto de partida en Aprender
        </p>
      </div>

      <div className="glass-panel" style={{ padding: '28px', marginBottom: '24px' }}>
        <div style={{ fontSize: '1.1rem', color: '#F9FAFB', marginBottom: '24px', lineHeight: 1.5 }}>
          <FormattedText text={q.question} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {q.options.map((opt, idx) => {
            const isSelected = answers[currentIdx] === idx;

            return (
              <button
                key={idx}
                onClick={() => handleSelect(idx)}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  padding: '16px 20px',
                  borderRadius: '12px',
                  border: isSelected ? '1.5px solid #6366F1' : '1.5px solid rgba(255, 255, 255, 0.08)',
                  background: isSelected ? 'rgba(99, 102, 241, 0.2)' : 'rgba(31, 41, 55, 0.5)',
                  color: isSelected ? '#FFFFFF' : '#D1D5DB',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  transition: 'all 0.2s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}
              >
                <span style={{
                  width: '26px',
                  height: '26px',
                  borderRadius: '50%',
                  background: isSelected ? 'rgba(99, 102, 241, 0.5)' : 'rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.85rem',
                  fontWeight: 600
                }}>
                  {String.fromCharCode(65 + idx)}
                </span>
                <FormattedText text={opt} />
              </button>
            );
          })}
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '24px' }}>
          <button
            onClick={handleNext}
            disabled={answers[currentIdx] === undefined}
            className="btn-primary"
            style={{ opacity: answers[currentIdx] === undefined ? 0.5 : 1 }}
          >
            {currentIdx < DIAGNOSTIC_QUESTIONS.length - 1 ? 'Siguiente Pregunta' : 'Finalizar Diagnóstico'} <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
