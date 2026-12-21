import React from 'react';
import MathView from './MathView';

const QUICK_TOKENS = [
  { label: '√()', insert: 'sqrt(' },
  { label: '| |', insert: '|x|' },
  { label: 'x²', insert: '^2' },
  { label: 'π', insert: 'pi' },
  { label: '∞', insert: 'inf' },
  { label: '∪', insert: ' U ' }
];

function toPreviewLatex(raw) {
  if (!raw || !raw.trim()) return '';
  return raw
    .replace(/sqrt\(([^)]+)\)/g, '\\sqrt{$1}')
    .replace(/<=?/g, (m) => (m === '<=' ? '\\le ' : '< '))
    .replace(/>=?/g, (m) => (m === '>=' ? '\\ge ' : '> '))
    .replace(/\bpi\b/gi, '\\pi ')
    .replace(/\binf\b/gi, '\\infty ')
    .replace(/\s+U\s+/gi, ' \\cup ')
    .replace(/\*/g, ' \\cdot ');
}

export default function MathInput({
  value,
  onChange,
  disabled = false,
  placeholder = 'Ej: 2(x+3), (x-3)(x+3), sqrt(x^2), |x|, (-1, 5)',
  onSubmit
}) {
  const handleInsert = (token) => {
    if (disabled) return;
    onChange((value || '') + token);
  };

  const previewLatex = toPreviewLatex(value);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' }}>
        <span style={{ fontSize: '0.75rem', color: '#9CA3AF', fontWeight: 600, marginRight: '4px' }}>
          Símbolos rápidos:
        </span>
        {QUICK_TOKENS.map((t) => (
          <button
            key={t.label}
            type="button"
            disabled={disabled}
            onClick={() => handleInsert(t.insert)}
            style={{
              padding: '4px 10px',
              borderRadius: '8px',
              border: '1px solid rgba(99, 102, 241, 0.35)',
              background: 'rgba(99, 102, 241, 0.12)',
              color: '#C7D2FE',
              fontSize: '0.8rem',
              fontWeight: 700,
              cursor: disabled ? 'default' : 'pointer'
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      <input
        type="text"
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && onSubmit && !disabled && value?.trim()) {
            onSubmit();
          }
        }}
        placeholder={placeholder}
        aria-label="Respuesta matemática abierta"
        style={{
          width: '100%',
          padding: '14px 16px',
          borderRadius: '12px',
          border: '1px solid rgba(99, 102, 241, 0.45)',
          background: 'rgba(17, 24, 39, 0.85)',
          color: '#F9FAFB',
          fontSize: '1.05rem',
          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
          outline: 'none'
        }}
      />

      {previewLatex && (
        <div
          style={{
            padding: '10px 14px',
            borderRadius: '10px',
            background: 'rgba(255, 255, 255, 0.04)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            flexWrap: 'wrap'
          }}
        >
          <span style={{ fontSize: '0.75rem', color: '#9CA3AF', fontWeight: 600 }}>
            Vista previa:
          </span>
          <MathView math={previewLatex} displayMode={false} />
        </div>
      )}
    </div>
  );
}
