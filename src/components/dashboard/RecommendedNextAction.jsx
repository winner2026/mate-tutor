import React from 'react';
import { Compass, ArrowRight, AlertTriangle } from 'lucide-react';

export default function RecommendedNextAction({ recommendation, navigationFeedback, onExecuteRecommendation }) {
  return (
    <div
      className="glass-panel"
      style={{
        padding: '22px 24px',
        borderLeft: '4px solid #6366F1',
        background: 'rgba(99, 102, 241, 0.08)'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '14px' }}>
        <div style={{ flex: 1, minWidth: '240px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.78rem', textTransform: 'uppercase', color: '#A5B4FC', fontWeight: 700, marginBottom: '6px' }}>
            <Compass size={16} /> Próxima Acción Recomendada
          </div>
          <p style={{ margin: 0, fontSize: '0.96rem', color: '#F9FAFB', lineHeight: 1.5 }}>
            {recommendation.reason}
          </p>
        </div>

        {recommendation.hasRecommendation && onExecuteRecommendation && (
          <button
            type="button"
            onClick={() => onExecuteRecommendation(recommendation)}
            className="btn-primary"
            style={{ padding: '10px 18px', fontSize: '0.9rem', whiteSpace: 'nowrap' }}
          >
            Ir a la actividad recomendada <ArrowRight size={16} />
          </button>
        )}
      </div>

      {navigationFeedback && (
        <div
          style={{
            marginTop: '12px',
            padding: '10px 14px',
            borderRadius: '10px',
            background: 'rgba(245, 158, 11, 0.14)',
            border: '1px solid rgba(245, 158, 11, 0.35)',
            color: '#FDE68A',
            fontSize: '0.85rem',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <AlertTriangle size={16} color="#FBBF24" />
          <span>{navigationFeedback}</span>
        </div>
      )}
    </div>
  );
}
