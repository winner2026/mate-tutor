import React from 'react';
import { ShieldCheck, Clock } from 'lucide-react';

export default function ReadinessOverview({ overall, evidenceCoverage, lastUpdatedAt }) {
  const { meta, descriptiveScore, scoreNote } = overall;

  return (
    <div
      className="glass-panel"
      style={{
        padding: '24px 28px',
        marginBottom: '20px',
        borderLeft: `4px solid ${meta.color}`
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
        <div style={{ flex: 1, minWidth: '240px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.78rem', textTransform: 'uppercase', color: '#9CA3AF', fontWeight: 700, marginBottom: '6px' }}>
            <ShieldCheck size={16} color={meta.color} /> Preparación para la Prueba Inicial (PI)
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '8px' }}>
            <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800, color: '#F9FAFB' }}>
              {meta.symbol} {meta.label}
            </h2>
            <span
              style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                color: meta.color,
                background: meta.bg,
                padding: '4px 10px',
                borderRadius: '999px'
              }}
            >
              {meta.badge}
            </span>
          </div>
          <p style={{ margin: 0, fontSize: '0.92rem', color: '#D1D5DB', lineHeight: 1.5 }}>
            {meta.description}
          </p>
          {scoreNote && (
            <p style={{ margin: '8px 0 0', fontSize: '0.82rem', color: '#9CA3AF' }}>
              {scoreNote}
            </p>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
          <div style={{
            padding: '10px 16px',
            borderRadius: '12px',
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            textAlign: 'right'
          }}>
            <div style={{ fontSize: '0.72rem', color: '#9CA3AF', textTransform: 'uppercase', fontWeight: 700 }}>
              Cobertura de evidencia
            </div>
            <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#F9FAFB' }}>
              {evidenceCoverage.assessedCompetencies} / {evidenceCoverage.totalCompetencies} competencias
            </div>
            {descriptiveScore !== null && (
              <div style={{ fontSize: '0.8rem', color: '#34D399', marginTop: '2px' }}>
                Índice descriptivo: {descriptiveScore}/100
              </div>
            )}
          </div>
          {lastUpdatedAt && (
            <div style={{ fontSize: '0.75rem', color: '#9CA3AF', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <Clock size={13} /> Última actualización: {new Date(lastUpdatedAt).toLocaleDateString()}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
