import React from 'react';
import { CheckCircle, AlertTriangle, HelpCircle, Lightbulb, BrainCircuit, RotateCcw, Eye } from 'lucide-react';
import MathView from './MathView';
import FormattedText from './FormattedText';

export default function TutorFeedback({
  explanation,
  diagnosis,
  interaction,
  studentResponse,
  fullExplanationText,
  onRetry,
  onRevealSolution
}) {
  if (!explanation || !diagnosis) return null;

  const isCorrect = diagnosis.status === 'CORRECT';
  const isUnknown = diagnosis.status === 'UNKNOWN';
  const isSyntax = diagnosis.status === 'SYNTAX_ERROR';

  const borderColor = isCorrect
    ? '#10B981'
    : isUnknown
    ? '#818CF8'
    : isSyntax
    ? '#F59E0B'
    : '#F43F5E';

  const statusBadge = isCorrect
    ? { label: 'Validación Correcta', color: '#34D399', bg: 'rgba(16, 185, 129, 0.15)' }
    : isUnknown
    ? { label: 'Diagnóstico Neutral', color: '#A5B4FC', bg: 'rgba(99, 102, 241, 0.15)' }
    : isSyntax
    ? { label: 'Revisar Notación', color: '#FBBF24', bg: 'rgba(245, 158, 11, 0.15)' }
    : { label: 'Necesita Revisión', color: '#FB7185', bg: 'rgba(244, 63, 94, 0.15)' };

  const showFullSolution = isCorrect || Boolean(interaction?.solutionRevealed) || Boolean(explanation.revealSolution);

  return (
    <div
      className="glass-panel animate-fade-in"
      style={{ padding: '24px', borderLeft: `4px solid ${borderColor}`, marginTop: '20px' }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', marginBottom: '14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {isCorrect ? (
            <CheckCircle size={22} color="#10B981" />
          ) : isUnknown ? (
            <HelpCircle size={22} color="#818CF8" />
          ) : (
            <BrainCircuit size={22} color={borderColor} />
          )}
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#F9FAFB', margin: 0 }}>
            Tutor FING
          </h3>
          <span
            style={{
              fontSize: '0.75rem',
              fontWeight: 700,
              color: statusBadge.color,
              background: statusBadge.bg,
              padding: '3px 10px',
              borderRadius: '999px'
            }}
          >
            {statusBadge.label}
          </span>
        </div>

        {interaction && (
          <div style={{ fontSize: '0.78rem', color: '#9CA3AF' }}>
            Intentos: <strong style={{ color: '#F9FAFB' }}>{interaction.attempts}</strong> • Pistas mostradas:{' '}
            <strong style={{ color: '#F9FAFB' }}>{interaction.hintsShown}</strong>
          </div>
        )}
      </div>

      {/* Student response */}
      {studentResponse && (
        <div
          style={{
            padding: '10px 14px',
            borderRadius: '10px',
            background: 'rgba(255, 255, 255, 0.04)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            marginBottom: '14px',
            fontSize: '0.9rem',
            color: '#D1D5DB'
          }}
        >
          <span style={{ fontSize: '0.72rem', textTransform: 'uppercase', color: '#9CA3AF', fontWeight: 700, marginRight: '8px' }}>
            Tu respuesta:
          </span>
          <code style={{ color: '#F9FAFB' }}>{studentResponse}</code>
        </div>
      )}

      {/* Concept & Explanation */}
      {explanation.concept && (
        <div style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: '#A5B4FC', fontWeight: 700, marginBottom: '6px' }}>
          Concepto: {explanation.concept}
        </div>
      )}

      <p style={{ fontSize: '0.98rem', color: '#E5E7EB', lineHeight: 1.6, marginBottom: '14px' }}>
        <FormattedText text={explanation.explanation} />
      </p>

      {/* Mathematical Rule */}
      {explanation.mathematicalRule && (
        <div
          style={{
            padding: '12px 16px',
            borderRadius: '10px',
            background: 'rgba(0, 0, 0, 0.35)',
            border: '1px solid rgba(99, 102, 241, 0.25)',
            marginBottom: '14px'
          }}
        >
          <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', color: '#818CF8', fontWeight: 700, marginBottom: '4px' }}>
            Regla Matemática
          </div>
          <MathView math={explanation.mathematicalRule} displayMode={true} />
        </div>
      )}

      {/* Worked Example (if any) */}
      {explanation.workedExample && (
        <div
          style={{
            padding: '12px 16px',
            borderRadius: '10px',
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            marginBottom: '14px'
          }}
        >
          <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#D1D5DB', marginBottom: '6px' }}>
            Ejemplo guía: <FormattedText text={explanation.workedExample.problem} />
          </div>
          <ul style={{ margin: 0, paddingLeft: '18px', color: '#9CA3AF', fontSize: '0.88rem', lineHeight: 1.5 }}>
            {explanation.workedExample.steps.map((s, idx) => (
              <li key={idx}><FormattedText text={s} /></li>
            ))}
          </ul>
        </div>
      )}

      {/* Hint */}
      {explanation.hint && !isCorrect && (
        <div
          style={{
            padding: '12px 16px',
            borderRadius: '10px',
            background: 'rgba(245, 158, 11, 0.1)',
            borderLeft: '3px solid #F59E0B',
            marginBottom: '12px',
            fontSize: '0.92rem',
            color: '#FDE68A'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, marginBottom: '4px', color: '#FBBF24' }}>
            <Lightbulb size={15} /> Pista
          </div>
          <FormattedText text={explanation.hint} />
        </div>
      )}

      {/* Guiding Question */}
      {explanation.guidingQuestion && !isCorrect && (
        <div
          style={{
            padding: '12px 16px',
            borderRadius: '10px',
            background: 'rgba(99, 102, 241, 0.12)',
            borderLeft: '3px solid #818CF8',
            marginBottom: '16px',
            fontSize: '0.92rem',
            color: '#E0E7FF'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, marginBottom: '4px', color: '#A5B4FC' }}>
            <AlertTriangle size={15} /> Pregunta orientadora
          </div>
          <FormattedText text={explanation.guidingQuestion} />
        </div>
      )}

      {/* Actions for Retry / Controlled Solution Reveal */}
      {!isCorrect && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', marginTop: '8px' }}>
          <button onClick={onRetry} className="btn-primary" style={{ padding: '9px 16px', fontSize: '0.88rem' }}>
            <RotateCcw size={15} /> Modificar respuesta e intentar de nuevo
          </button>

          {!showFullSolution && (interaction?.attempts || 0) >= 2 && onRevealSolution && (
            <button onClick={onRevealSolution} className="btn-secondary" style={{ padding: '8px 14px', fontSize: '0.82rem' }}>
              <Eye size={15} /> Ver explicación completa
            </button>
          )}
        </div>
      )}

      {/* Full Solution (only when valid, or explicitly revealed after attempts) */}
      {showFullSolution && fullExplanationText && (
        <div
          style={{
            marginTop: '16px',
            paddingTop: '14px',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            fontSize: '0.93rem',
            color: '#D1D5DB',
            lineHeight: 1.6
          }}
        >
          <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#34D399', fontWeight: 700, marginBottom: '6px' }}>
            Explicación completa
          </div>
          <FormattedText text={fullExplanationText} />
        </div>
      )}
    </div>
  );
}
