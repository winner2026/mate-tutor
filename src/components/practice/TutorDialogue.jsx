import React, { useState } from 'react';
import { MessageSquare, Send, ArrowUpLeft, CheckCircle2, HelpCircle } from 'lucide-react';
import FormattedText from '../FormattedText';
import { DIALOGUE_STATES } from '../../engines/ai/dialogue/dialogueStateMachine';

const EVAL_BADGE = {
  CORRECT: { label: 'Correcta', color: '#34D399', bg: 'rgba(16, 185, 129, 0.18)' },
  PARTIAL: { label: 'Parcial', color: '#FBBF24', bg: 'rgba(245, 158, 11, 0.18)' },
  AMBIGUOUS: { label: 'Ambigua', color: '#A5B4FC', bg: 'rgba(99, 102, 241, 0.18)' },
  INCORRECT: { label: 'Incorrecta', color: '#FB7185', bg: 'rgba(244, 63, 94, 0.18)' }
};

export default function TutorDialogue({ session, onSubmitAnswer, onReturnToExercise }) {
  const [reply, setReply] = useState('');

  if (!session) return null;

  const isWaitingReturn = session.state === DIALOGUE_STATES.RETURN_TO_EXERCISE;
  const isCompleted = session.state === DIALOGUE_STATES.COMPLETED;
  const canReply = !isWaitingReturn && !isCompleted;

  const handleSend = () => {
    if (!reply.trim() || !canReply) return;
    onSubmitAnswer(reply);
    setReply('');
  };

  return (
    <div
      className="glass-panel animate-fade-in"
      style={{
        padding: '20px 24px',
        marginTop: '16px',
        borderLeft: '4px solid #818CF8',
        background: 'rgba(17, 24, 39, 0.75)'
      }}
    >
      {/* Header & Progress */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <MessageSquare size={18} color="#818CF8" />
          <h4 style={{ margin: 0, fontSize: '0.98rem', fontWeight: 700, color: '#F9FAFB' }}>
            Diálogo Socrático Guiado
          </h4>
        </div>
        <div style={{ fontSize: '0.78rem', color: '#9CA3AF' }}>
          Pregunta <strong style={{ color: '#F9FAFB' }}>{session.currentQuestionIndex + 1}</strong> de{' '}
          <strong style={{ color: '#F9FAFB' }}>{session.questions.length}</strong> • Pistas: {session.hintsGiven}
        </div>
      </div>

      {/* Messages Thread */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '14px' }}>
        {session.messages.map((msg) => {
          const isTutor = msg.sender === 'tutor';
          const badge = !isTutor && msg.evaluationStatus ? EVAL_BADGE[msg.evaluationStatus] : null;
          return (
            <div
              key={msg.id}
              style={{
                alignSelf: isTutor ? 'flex-start' : 'flex-end',
                maxWidth: '90%',
                padding: '10px 14px',
                borderRadius: '12px',
                background: isTutor ? 'rgba(99, 102, 241, 0.14)' : 'rgba(31, 41, 55, 0.9)',
                border: isTutor ? '1px solid rgba(99, 102, 241, 0.3)' : '1px solid rgba(255, 255, 255, 0.12)',
                color: '#F9FAFB',
                fontSize: '0.92rem',
                lineHeight: 1.5
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <span style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: isTutor ? '#A5B4FC' : '#9CA3AF' }}>
                  {isTutor ? 'Tutor FING' : 'Tu respuesta'}
                </span>
                {badge && (
                  <span style={{ fontSize: '0.68rem', fontWeight: 700, color: badge.color, background: badge.bg, padding: '1px 7px', borderRadius: '999px' }}>
                    {badge.label}
                  </span>
                )}
              </div>
              <div style={{ whiteSpace: 'pre-line' }}>
                <FormattedText text={msg.text} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Input or Return CTA */}
      {canReply && (
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <input
            type="text"
            value={reply}
            onChange={(e) => setReply(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSend();
            }}
            placeholder="Responde al tutor (ej: 9, positivo es 3, abierto...)"
            aria-label="Respuesta al tutor socrático"
            style={{
              flex: 1,
              padding: '10px 14px',
              borderRadius: '10px',
              border: '1px solid rgba(99, 102, 241, 0.4)',
              background: 'rgba(17, 24, 39, 0.9)',
              color: '#F9FAFB',
              fontSize: '0.92rem',
              outline: 'none'
            }}
          />
          <button
            type="button"
            onClick={handleSend}
            disabled={!reply.trim()}
            className="btn-primary"
            style={{ padding: '10px 16px', fontSize: '0.88rem', opacity: reply.trim() ? 1 : 0.5 }}
          >
            <Send size={15} /> Responder
          </button>
        </div>
      )}

      {isWaitingReturn && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', paddingTop: '6px' }}>
          <span style={{ fontSize: '0.85rem', color: '#34D399', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600 }}>
            <CheckCircle2 size={16} /> Diálogo completado. Ahora aplica esto en el ejercicio original.
          </span>
          <button type="button" onClick={onReturnToExercise} className="btn-success" style={{ padding: '9px 16px', fontSize: '0.88rem' }}>
            <ArrowUpLeft size={16} /> Volver al ejercicio y corregir
          </button>
        </div>
      )}

      {isCompleted && (
        <div style={{ fontSize: '0.82rem', color: '#9CA3AF', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <HelpCircle size={14} /> Ya puedes editar tu respuesta arriba y volver a verificarla.
        </div>
      )}
    </div>
  );
}
