import React from 'react';
import MathView from './MathView';

function renderInlineText(text, keyPrefix) {
  const lines = text.split('\n');
  return lines.map((line, lIdx) => (
    <React.Fragment key={`${keyPrefix}-l-${lIdx}`}>
      {lIdx > 0 && <br />}
      {line.split(/(\*\*[^*]+\*\*)/g).map((seg, sIdx) =>
        seg.startsWith('**') && seg.endsWith('**') && seg.length > 4
          ? <strong key={`${keyPrefix}-s-${lIdx}-${sIdx}`} style={{ color: '#F9FAFB', fontWeight: 700 }}>{seg.slice(2, -2)}</strong>
          : seg
      )}
    </React.Fragment>
  ));
}

export default function FormattedText({ text, className = '' }) {
  if (!text) return null;

  const str = String(text);

  // If there are no $ delimiters at all, check for raw LaTeX
  if (!str.includes('$')) {
    if (str.includes('\\') || str.includes('^') || str.includes('_')) {
      return <MathView math={str} className={className} />;
    }
    return <span className={className}>{renderInlineText(str, 'plain')}</span>;
  }

  // First split by $$...$$ (explicit display math blocks)
  const blockParts = str.split('$$');

  return (
    <span className={className}>
      {blockParts.map((blockPart, bIdx) => {
        if (!blockPart) return null;

        // Odd indices were enclosed in $$...$$ -> render in displayMode
        if (bIdx % 2 === 1) {
          return <MathView key={`b-${bIdx}`} math={blockPart} displayMode={true} />;
        }

        // Even indices are normal text + inline $...$ math
        const inlineParts = blockPart.split('$');
        return (
          <React.Fragment key={`b-${bIdx}`}>
            {inlineParts.map((part, iIdx) => {
              if (!part) return null;
              if (iIdx % 2 === 1) {
                return <MathView key={`i-${bIdx}-${iIdx}`} math={part} displayMode={false} />;
              }
              return (
                <React.Fragment key={`t-${bIdx}-${iIdx}`}>
                  {renderInlineText(part, `${bIdx}-${iIdx}`)}
                </React.Fragment>
              );
            })}
          </React.Fragment>
        );
      })}
    </span>
  );
}
