import React from 'react';
import { Block, TextVariant } from '../../types/template';
import { ChartRenderer } from './ChartRenderer';

interface Props { block: Block }

const fontWeightMap = { normal: 400, medium: 500, bold: 700 } as const;
const variantDefaults: Record<TextVariant, { fontSize: number; fontWeight: number; lineHeight: number }> = {
  h1:      { fontSize: 32, fontWeight: 700, lineHeight: 1.2 },
  h2:      { fontSize: 24, fontWeight: 600, lineHeight: 1.3 },
  h3:      { fontSize: 18, fontWeight: 600, lineHeight: 1.4 },
  body:    { fontSize: 14, fontWeight: 400, lineHeight: 1.7 },
  caption: { fontSize: 11, fontWeight: 400, lineHeight: 1.5 },
  label:   { fontSize: 11, fontWeight: 600, lineHeight: 1.4 },
};

export const BlockRenderer: React.FC<Props> = ({ block }) => {
  const style = block.style ?? {};

  if (block.type === 'text') {
    const d = block.data;
    const base = variantDefaults[d.variant] ?? variantDefaults.body;
    return (
      <div style={{
        width: '100%', height: '100%', overflow: 'hidden',
        textAlign: d.align,
        fontSize: d.fontSize ?? base.fontSize,
        fontWeight: d.fontWeight ? fontWeightMap[d.fontWeight] : base.fontWeight,
        lineHeight: d.lineHeight ?? base.lineHeight,
        color: d.color ?? '#1a1a2e',
        wordBreak: 'break-word', whiteSpace: 'pre-wrap',
        backgroundColor: d.backgroundColor || 'transparent',
        borderRadius: style.borderRadius,
        opacity: style.opacity,
        border: style.borderWidth ? `${style.borderWidth}px solid ${style.borderColor ?? '#e2e8f0'}` : undefined,
        padding: '4px',
      }}>
        {d.content}
      </div>
    );
  }

  if (block.type === 'image') {
    const d = block.data;
    return (
      <div style={{ width: '100%', height: '100%', overflow: 'hidden', borderRadius: d.borderRadius ?? 6 }}>
        {d.src ? (
          <>
            <img
              src={d.src} alt={d.alt}
              style={{ width: '100%', height: d.caption ? 'calc(100% - 22px)' : '100%', objectFit: d.objectFit, display: 'block' }}
            />
            {d.caption && (
              <div style={{ fontSize: 11, color: '#6b7280', textAlign: 'center', padding: '3px 4px' }}>{d.caption}</div>
            )}
          </>
        ) : (
          <div style={{ width: '100%', height: '100%', background: '#f1f5f9', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, color: '#94a3b8', fontSize: 12 }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/>
            </svg>
            <span>Image placeholder</span>
          </div>
        )}
      </div>
    );
  }

  if (block.type === 'chart') {
    const d = block.data;
    return (
      <div style={{
        width: '100%', height: '100%', overflow: 'hidden', padding: 8,
        backgroundColor: d.backgroundColor || '#ffffff',
        borderRadius: style.borderRadius ?? 4,
        border: d.borderWidth ? `${d.borderWidth}px solid ${d.borderColor}` : undefined,
      }}>
        <ChartRenderer data={d} width={block.w - 16} height={block.h - 16} />
      </div>
    );
  }

  if (block.type === 'table') {
    const d = block.data;
    return (
      <div style={{ width: '100%', height: '100%', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: d.fontSize ?? 12 }}>
          <thead>
            <tr>
              {d.columns.map(col => (
                <th key={col.key} style={{
                  padding: '6px 8px', textAlign: col.align || 'left',
                  background: d.headerBg || '#4f46e5', color: d.headerTextColor || '#ffffff',
                  fontWeight: 600, fontSize: d.fontSize ?? 12,
                  borderBottom: `1px solid ${d.borderColor || '#e2e8f0'}`, whiteSpace: 'nowrap',
                }}>
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {d.rows.map((row, ri) => (
              <tr key={ri} style={{ background: d.stripedRows && ri % 2 === 1 ? (d.stripedColor || '#f8f9ff') : (d.rowBg || '#ffffff') }}>
                {d.columns.map(col => (
                  <td key={col.key} style={{
                    padding: '5px 8px', textAlign: col.align || 'left',
                    borderBottom: `0.5px solid ${d.borderColor || '#e2e8f0'}`,
                    color: d.rowTextColor || '#374151', fontSize: d.fontSize ?? 12,
                  }}>
                    {row[col.key] ?? ''}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (block.type === 'divider') {
    const d = block.data;
    const isH = d.orientation === 'horizontal';
    const lineStyle: React.CSSProperties = isH
      ? { width: '100%', height: 0, borderTop: `${d.thickness}px ${d.style} ${d.color}` }
      : { height: '100%', width: 0, borderLeft: `${d.thickness}px ${d.style} ${d.color}` };
    return (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={lineStyle} />
      </div>
    );
  }

  if (block.type === 'metric') {
    const d = block.data;
    const changeColor = d.changeType === 'positive' ? '#059669' : d.changeType === 'negative' ? '#e11d48' : '#6b7280';
    const changeBg   = d.changeType === 'positive' ? '#f0fdf4' : d.changeType === 'negative' ? '#fff1f2' : '#f8fafc';
    return (
      <div style={{
        width: '100%', height: '100%', padding: '12px 14px',
        background: d.bgColor || '#f8f9ff',
        borderRadius: d.borderRadius ?? 8,
        borderLeft: `3px solid ${d.accentColor || '#4f46e5'}`,
        border: d.borderColor ? `1px solid ${d.borderColor}` : undefined,
        display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 4,
        boxSizing: 'border-box',
      }}>
        <div style={{ fontSize: 10, fontWeight: 500, color: d.labelColor || '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{d.label}</div>
        <div style={{ fontSize: 22, fontWeight: 700, color: d.textColor || '#1a1a2e', lineHeight: 1.1 }}>{d.value}</div>
        {d.change && (
          <span style={{ fontSize: 11, fontWeight: 600, color: changeColor, background: changeBg, padding: '1px 6px', borderRadius: 4, alignSelf: 'flex-start' }}>
            {d.changeType === 'positive' ? '▲' : d.changeType === 'negative' ? '▼' : '—'} {d.change}
          </span>
        )}
      </div>
    );
  }

  return null;
};
