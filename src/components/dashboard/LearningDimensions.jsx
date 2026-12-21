import React from 'react';
import { Layers, Clock, Repeat, CheckSquare } from 'lucide-react';

export default function LearningDimensions({ dimensions }) {
  const cards = [
    { key: 'mastery', icon: Layers, color: '#818CF8', data: dimensions.mastery, subtitle: 'Resolución autónoma en práctica' },
    { key: 'retention', icon: Clock, color: '#34D399', data: dimensions.retention, subtitle: 'Recuperación tras intervalo' },
    { key: 'transfer', icon: Repeat, color: '#FBBF24', data: dimensions.transfer, subtitle: 'Aplicación en problemas distintos' },
    {
      key: 'coverage',
      icon: CheckSquare,
      color: '#60A5FA',
      data: {
        label: dimensions.coverage.label,
        solidCount: dimensions.coverage.fullyEvaluatedCompetencies,
        assessedCount: dimensions.coverage.assessedCompetencies,
        total: dimensions.coverage.total
      },
      subtitle: 'Competencias con 3 dimensiones'
    }
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '14px', marginBottom: '22px' }}>
      {cards.map(({ key, icon: Icon, color, data, subtitle }) => (
        <div
          key={key}
          className="glass-card"
          style={{ padding: '16px 18px', borderTop: `3px solid ${color}` }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <Icon size={17} color={color} />
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#F9FAFB' }}>{data.label}</span>
          </div>
          <div style={{ fontSize: '1.25rem', fontWeight: 800, color, marginBottom: '4px' }}>
            {data.solidCount} / {data.total} sólidas
          </div>
          <div style={{ fontSize: '0.76rem', color: '#9CA3AF' }}>
            Evaluadas: {data.assessedCount} • {subtitle}
          </div>
        </div>
      ))}
    </div>
  );
}
