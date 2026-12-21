import React from 'react';
import { ArrowRight } from 'lucide-react';

const DIMENSION_STATUS_LABELS = {
  NOT_ASSESSED: 'Sin evaluar',
  DEVELOPING: 'En desarrollo',
  SOLID: 'Sólido',
  WEAK: 'Débil',
  ASSISTED_ONLY: 'Solo con ayuda'
};

export default function CompetencyStatusList({ competencies, onSelectCompetency }) {
  return (
    <div className="glass-panel" style={{ padding: '22px 24px', marginBottom: '22px' }}>
      <h3 style={{ margin: '0 0 14px', fontSize: '1.1rem', fontWeight: 700, color: '#F9FAFB' }}>
        Estado de las Competencias
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {competencies.map((comp) => (
          <div
            key={comp.competencyId}
            style={{
              padding: '14px 16px',
              borderRadius: '12px',
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '12px'
            }}
          >
            <div style={{ flex: 1, minWidth: '240px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '4px' }}>
                <span style={{ fontWeight: 700, fontSize: '0.95rem', color: '#F9FAFB' }}>
                  {comp.label}
                </span>
                <span
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    color: comp.stateMeta.color,
                    background: comp.stateMeta.bg,
                    padding: '2px 9px',
                    borderRadius: '999px'
                  }}
                >
                  {comp.stateMeta.symbol} {comp.stateMeta.label}
                </span>
              </div>

              <div style={{ fontSize: '0.84rem', color: '#D1D5DB', marginBottom: '6px' }}>
                {comp.justification}
              </div>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', fontSize: '0.75rem', color: '#9CA3AF' }}>
                <span>Dominio: <strong style={{ color: '#E5E7EB' }}>{DIMENSION_STATUS_LABELS[comp.masteryStatus] || comp.masteryStatus}</strong></span>
                <span>Retención: <strong style={{ color: '#E5E7EB' }}>{DIMENSION_STATUS_LABELS[comp.retentionStatus] || comp.retentionStatus}</strong></span>
                <span>Transferencia: <strong style={{ color: '#E5E7EB' }}>{DIMENSION_STATUS_LABELS[comp.transferStatus] || comp.transferStatus}</strong></span>
              </div>

              {comp.missingEvidence.length > 0 && (
                <div style={{ fontSize: '0.75rem', color: '#FBBF24', marginTop: '4px' }}>
                  Evidencia faltante: {comp.missingEvidence.join(' • ')}
                </div>
              )}
            </div>

            {onSelectCompetency && comp.hasAvailableExercises && (
              <button
                type="button"
                onClick={() => onSelectCompetency(comp)}
                className="btn-secondary"
                style={{ padding: '8px 14px', fontSize: '0.82rem', whiteSpace: 'nowrap' }}
              >
                Practicar <ArrowRight size={14} />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
