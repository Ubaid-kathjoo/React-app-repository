import React from 'react';
import { useTemplateStore } from '../../store/templateStore';
import { Block, ChartType, TextAlign, FontWeight, TextVariant, BlockStyle } from '../../types/template';
import { THEMES } from '../../utils/templateDefaults';

/* ── Shared primitives ── */
const Row: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div style={{ marginBottom: 10 }}>
    <label style={{ display: 'block', fontSize: 10, fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>{label}</label>
    {children}
  </div>
);

const Inp: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
  <input {...props} style={{ width: '100%', padding: '5px 7px', border: '1px solid #e2e8f0', borderRadius: 5, fontSize: 12, color: '#374151', background: '#fafafa', outline: 'none', boxSizing: 'border-box', ...props.style }} />
);

const Sel: React.FC<React.SelectHTMLAttributes<HTMLSelectElement> & { options: { value: string; label: string }[] }> = ({ options, ...props }) => (
  <select {...props} style={{ width: '100%', padding: '5px 7px', border: '1px solid #e2e8f0', borderRadius: 5, fontSize: 12, color: '#374151', background: '#fafafa', outline: 'none', ...props.style }}>
    {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
  </select>
);

const ColorRow: React.FC<{ label: string; value: string; onChange: (v: string) => void }> = ({ label, value, onChange }) => (
  <Row label={label}>
    <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
      <input type="color" value={value || '#000000'} onChange={e => onChange(e.target.value)}
        style={{ width: 32, height: 28, border: '1px solid #e2e8f0', borderRadius: 5, cursor: 'pointer', padding: 2 }} />
      <Inp value={value || ''} onChange={e => onChange(e.target.value)} style={{ flex: 1 }} placeholder="#000000" />
    </div>
  </Row>
);

const Grid2: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>{children}</div>
);

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div style={{ marginBottom: 16 }}>
    <div style={{ fontSize: 10, fontWeight: 700, color: '#1e1b4b', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8, paddingBottom: 4, borderBottom: '1px solid #f1f5f9' }}>{title}</div>
    {children}
  </div>
);

/* ── Block panels ── */

const TextPanel: React.FC<{ block: Extract<Block, { type: 'text' }> }> = ({ block }) => {
  const { updateBlockData } = useTemplateStore();
  const d = block.data;
  const upd = (p: Record<string, unknown>) => updateBlockData(block.id, p);
  return (
    <>
      <Section title="Content">
        <Row label="Text">
          <textarea value={d.content} onChange={e => upd({ content: e.target.value })}
            style={{ width: '100%', minHeight: 80, padding: '5px 7px', border: '1px solid #e2e8f0', borderRadius: 5, fontSize: 12, color: '#374151', background: '#fafafa', resize: 'vertical', boxSizing: 'border-box' }} />
        </Row>
      </Section>
      <Section title="Typography">
        <Row label="Variant">
          <Sel value={d.variant} onChange={e => upd({ variant: e.target.value as TextVariant })}
            options={[{ value: 'h1', label: 'Heading 1' }, { value: 'h2', label: 'Heading 2' }, { value: 'h3', label: 'Heading 3' }, { value: 'body', label: 'Body' }, { value: 'caption', label: 'Caption' }, { value: 'label', label: 'Label' }]} />
        </Row>
        <Grid2>
          <div>
            <label style={{ fontSize: 10, color: '#94a3b8', display: 'block', marginBottom: 3 }}>SIZE</label>
            <Inp type="number" value={d.fontSize ?? 14} min={8} max={96} onChange={e => upd({ fontSize: +e.target.value })} />
          </div>
          <div>
            <label style={{ fontSize: 10, color: '#94a3b8', display: 'block', marginBottom: 3 }}>WEIGHT</label>
            <Sel value={d.fontWeight ?? 'normal'} onChange={e => upd({ fontWeight: e.target.value as FontWeight })}
              options={[{ value: 'normal', label: 'Normal' }, { value: 'medium', label: 'Medium' }, { value: 'bold', label: 'Bold' }]} />
          </div>
        </Grid2>
        <Row label="Align">
          <div style={{ display: 'flex', gap: 4 }}>
            {(['left', 'center', 'right'] as TextAlign[]).map(a => (
              <button key={a} onClick={() => upd({ align: a })}
                style={{ flex: 1, padding: '4px', border: `1px solid ${d.align === a ? '#4f46e5' : '#e2e8f0'}`, borderRadius: 4, background: d.align === a ? '#eff6ff' : '#fff', cursor: 'pointer', fontSize: 11, color: d.align === a ? '#4f46e5' : '#64748b' }}>
                {a === 'left' ? '⬅ L' : a === 'center' ? '↔ C' : '➡ R'}
              </button>
            ))}
          </div>
        </Row>
        <ColorRow label="Text Color" value={d.color || '#1a1a2e'} onChange={v => upd({ color: v })} />
        <ColorRow label="Background" value={d.backgroundColor || 'transparent'} onChange={v => upd({ backgroundColor: v })} />
      </Section>
    </>
  );
};

const ImagePanel: React.FC<{ block: Extract<Block, { type: 'image' }> }> = ({ block }) => {
  const { updateBlockData } = useTemplateStore();
  const d = block.data;
  const upd = (p: Record<string, unknown>) => updateBlockData(block.id, p);
  return (
    <Section title="Image">
      <Row label="URL"><Inp value={d.src} onChange={e => upd({ src: e.target.value })} placeholder="https://..." /></Row>
      <Row label="Alt Text"><Inp value={d.alt} onChange={e => upd({ alt: e.target.value })} /></Row>
      <Row label="Caption"><Inp value={d.caption || ''} onChange={e => upd({ caption: e.target.value })} placeholder="Optional caption" /></Row>
      <Row label="Fit">
        <Sel value={d.objectFit} onChange={e => upd({ objectFit: e.target.value })}
          options={[{ value: 'cover', label: 'Cover' }, { value: 'contain', label: 'Contain' }, { value: 'fill', label: 'Fill' }]} />
      </Row>
      <Row label="Border Radius">
        <input type="range" min={0} max={40} value={d.borderRadius ?? 6} onChange={e => upd({ borderRadius: +e.target.value })} style={{ width: '100%' }} />
        <span style={{ fontSize: 11, color: '#64748b' }}>{d.borderRadius ?? 6}px</span>
      </Row>
    </Section>
  );
};

const CHART_TYPE_OPTIONS: { value: ChartType; label: string }[] = [
  { value: 'bar',     label: '▦ Bar' },
  { value: 'line',    label: '⤴ Line' },
  { value: 'area',    label: '▲ Area' },
  { value: 'pie',     label: '◉ Pie' },
  { value: 'donut',   label: '◎ Donut' },
  { value: 'scatter', label: '⁘ Scatter' },
];

const ChartPanel: React.FC<{ block: Extract<Block, { type: 'chart' }> }> = ({ block }) => {
  const { updateBlockData } = useTemplateStore();
  const d = block.data;
  const upd = (p: Record<string, unknown>) => updateBlockData(block.id, p);

  const updateDataset = (di: number, patch: Record<string, unknown>) => {
    const datasets = d.datasets.map((ds, i) => i === di ? { ...ds, ...patch } : ds);
    upd({ datasets });
  };

  const addDataset = () => {
    upd({ datasets: [...d.datasets, { label: `Series ${d.datasets.length + 1}`, values: d.labels.map(() => Math.round(Math.random() * 80 + 20)), color: '#' + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0') }] });
  };

  return (
    <>
      <Section title="Chart Type">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 4 }}>
          {CHART_TYPE_OPTIONS.map(ct => (
            <button key={ct.value} onClick={() => upd({ chartType: ct.value })}
              style={{ padding: '5px 4px', border: `1px solid ${d.chartType === ct.value ? '#4f46e5' : '#e2e8f0'}`, borderRadius: 5, background: d.chartType === ct.value ? '#eff6ff' : '#fafafa', cursor: 'pointer', fontSize: 11, color: d.chartType === ct.value ? '#4f46e5' : '#374151', fontWeight: d.chartType === ct.value ? 600 : 400 }}>
              {ct.label}
            </button>
          ))}
        </div>
      </Section>

      <Section title="Labels & Data">
        <Row label="Title"><Inp value={d.title} onChange={e => upd({ title: e.target.value })} /></Row>
        <Row label="X Labels (comma-sep)">
          <Inp value={d.labels.join(', ')} onChange={e => upd({ labels: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })} />
        </Row>
        {d.datasets.map((ds, di) => (
          <div key={di} style={{ border: '1px solid #f1f5f9', borderRadius: 6, padding: 8, marginBottom: 6 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontSize: 11, fontWeight: 600, color: '#64748b' }}>Series {di + 1}</span>
              {d.datasets.length > 1 && (
                <button onClick={() => upd({ datasets: d.datasets.filter((_, i) => i !== di) })} style={{ fontSize: 10, color: '#ef4444', border: 'none', background: 'transparent', cursor: 'pointer' }}>✕</button>
              )}
            </div>
            <Row label="Label"><Inp value={ds.label} onChange={e => updateDataset(di, { label: e.target.value })} /></Row>
            <Row label="Values (comma-sep)">
              <Inp value={ds.values.join(', ')} onChange={e => updateDataset(di, { values: e.target.value.split(',').map(s => parseFloat(s.trim())).filter(v => !isNaN(v)) })} />
            </Row>
            <ColorRow label="Color" value={ds.color} onChange={v => updateDataset(di, { color: v })} />
          </div>
        ))}
        <button onClick={addDataset} style={{ width: '100%', padding: '5px', border: '1px dashed #c7d2fe', borderRadius: 5, background: '#fafbff', cursor: 'pointer', fontSize: 11, color: '#4f46e5' }}>+ Add Series</button>
      </Section>

      <Section title="Appearance">
        <ColorRow label="Title Color" value={d.titleColor || '#1e1b4b'} onChange={v => upd({ titleColor: v })} />
        <ColorRow label="Axis / Grid Color" value={d.axisColor || '#94a3b8'} onChange={v => upd({ axisColor: v })} />
        <ColorRow label="Background" value={d.backgroundColor || '#ffffff'} onChange={v => upd({ backgroundColor: v })} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {
            [['showGrid', 'Show Grid'], ['showLegend', 'Show Legend'], ['showValues', 'Show Values']].map(([key, lbl]) => (
              <label key={key} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#374151', cursor: 'pointer' }}>
                <input type="checkbox" checked={!!((d as unknown) as Record<string, unknown>)[key]} onChange={e => upd({ [key]: e.target.checked })} />
                {lbl}
              </label>
            ))
          }
        </div>
      </Section>
    </>
  );
};

const TablePanel: React.FC<{ block: Extract<Block, { type: 'table' }> }> = ({ block }) => {
  const { updateBlockData } = useTemplateStore();
  const d = block.data;
  const upd = (p: Record<string, unknown>) => updateBlockData(block.id, p);
  const updateRow = (ri: number, key: string, val: string) => {
    const rows = d.rows.map((r, i) => i === ri ? { ...r, [key]: val } : r);
    upd({ rows });
  };
  return (
    <>
      <Section title="Header Style">
        <ColorRow label="Header Background" value={d.headerBg || '#4f46e5'} onChange={v => upd({ headerBg: v })} />
        <ColorRow label="Header Text" value={d.headerTextColor || '#ffffff'} onChange={v => upd({ headerTextColor: v })} />
      </Section>
      <Section title="Row Style">
        <ColorRow label="Text Color" value={d.rowTextColor || '#374151'} onChange={v => upd({ rowTextColor: v })} />
        <ColorRow label="Row Background" value={d.rowBg || '#ffffff'} onChange={v => upd({ rowBg: v })} />
        <ColorRow label="Border Color" value={d.borderColor || '#e2e8f0'} onChange={v => upd({ borderColor: v })} />
        <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#374151', cursor: 'pointer', marginBottom: 6 }}>
          <input type="checkbox" checked={d.stripedRows ?? true} onChange={e => upd({ stripedRows: e.target.checked })} /> Striped Rows
        </label>
        {d.stripedRows && <ColorRow label="Stripe Color" value={d.stripedColor || '#f8f9ff'} onChange={v => upd({ stripedColor: v })} />}
        <Row label="Font Size"><Inp type="number" min={9} max={18} value={d.fontSize ?? 12} onChange={e => upd({ fontSize: +e.target.value })} /></Row>
      </Section>
      <Section title="Data">
        <div style={{ maxHeight: 200, overflow: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 11 }}>
            <thead>
              <tr>{d.columns.map(c => <th key={c.key} style={{ padding: '3px 4px', textAlign: 'left', background: '#f8fafc', fontWeight: 600, color: '#64748b', fontSize: 10 }}>{c.label}</th>)}</tr>
            </thead>
            <tbody>
              {d.rows.map((row, ri) => (
                <tr key={ri}>{d.columns.map(col => (
                  <td key={col.key} style={{ padding: '2px 3px' }}>
                    <input value={row[col.key] ?? ''} onChange={e => updateRow(ri, col.key, e.target.value)}
                      style={{ width: '100%', border: '1px solid #f1f5f9', borderRadius: 3, padding: '2px 4px', fontSize: 11, background: '#fff' }} />
                  </td>
                ))}</tr>
              ))}
            </tbody>
          </table>
        </div>
        <button onClick={() => upd({ rows: [...d.rows, Object.fromEntries(d.columns.map(c => [c.key, '']))] })}
          style={{ width: '100%', marginTop: 6, padding: '4px', border: '1px dashed #e2e8f0', borderRadius: 4, background: '#fafafa', cursor: 'pointer', fontSize: 11, color: '#64748b' }}>
          + Add Row
        </button>
      </Section>
    </>
  );
};

const MetricPanel: React.FC<{ block: Extract<Block, { type: 'metric' }> }> = ({ block }) => {
  const { updateBlockData } = useTemplateStore();
  const d = block.data;
  const upd = (p: Record<string, unknown>) => updateBlockData(block.id, p);
  return (
    <>
      <Section title="Content">
        <Row label="Label"><Inp value={d.label} onChange={e => upd({ label: e.target.value })} /></Row>
        <Row label="Value"><Inp value={d.value} onChange={e => upd({ value: e.target.value })} /></Row>
        <Row label="Change"><Inp value={d.change || ''} onChange={e => upd({ change: e.target.value })} /></Row>
        <Row label="Change Type">
          <Sel value={d.changeType || 'positive'} onChange={e => upd({ changeType: e.target.value })}
            options={[{ value: 'positive', label: '▲ Positive' }, { value: 'negative', label: '▼ Negative' }, { value: 'neutral', label: '— Neutral' }]} />
        </Row>
      </Section>
      <Section title="Colors">
        <ColorRow label="Accent Color" value={d.accentColor || '#4f46e5'} onChange={v => upd({ accentColor: v })} />
        <ColorRow label="Background" value={d.bgColor || '#f8f9ff'} onChange={v => upd({ bgColor: v })} />
        <ColorRow label="Value Text" value={d.textColor || '#1a1a2e'} onChange={v => upd({ textColor: v })} />
        <ColorRow label="Label Text" value={d.labelColor || '#6b7280'} onChange={v => upd({ labelColor: v })} />
        <ColorRow label="Border" value={d.borderColor || '#e0e7ff'} onChange={v => upd({ borderColor: v })} />
      </Section>
    </>
  );
};

const DividerPanel: React.FC<{ block: Extract<Block, { type: 'divider' }> }> = ({ block }) => {
  const { updateBlockData } = useTemplateStore();
  const d = block.data;
  const upd = (p: Record<string, unknown>) => updateBlockData(block.id, p);
  return (
    <Section title="Divider">
      <ColorRow label="Color" value={d.color} onChange={v => upd({ color: v })} />
      <Row label="Thickness"><Inp type="number" min={1} max={10} value={d.thickness} onChange={e => upd({ thickness: +e.target.value })} /></Row>
      <Row label="Style">
        <Sel value={d.style} onChange={e => upd({ style: e.target.value })}
          options={[{ value: 'solid', label: 'Solid' }, { value: 'dashed', label: 'Dashed' }, { value: 'dotted', label: 'Dotted' }]} />
      </Row>
    </Section>
  );
};

/* ── Position / Size / Style ── */
const PositionPanel: React.FC<{ block: Block }> = ({ block }) => {
  const { updateBlock, updateBlockStyle } = useTemplateStore();
  const s: BlockStyle = block.style ?? {};
  return (
    <Section title="Position & Size">
      <Grid2>
        {([['X', 'x', block.x], ['Y', 'y', block.y], ['W', 'w', block.w], ['H', 'h', block.h]] as [string, keyof Block, number][]).map(([lbl, key, val]) => (
          <div key={key}>
            <label style={{ fontSize: 10, color: '#94a3b8', display: 'block', marginBottom: 3 }}>{lbl}</label>
            <Inp type="number" value={val} onChange={e => updateBlock(block.id, { [key]: +e.target.value } as Partial<Block>)} />
          </div>
        ))}
      </Grid2>
      <div style={{ marginTop: 8 }}>
        <Grid2>
          <div>
            <label style={{ fontSize: 10, color: '#94a3b8', display: 'block', marginBottom: 3 }}>RADIUS</label>
            <Inp type="number" min={0} max={40} value={s.borderRadius ?? 0} onChange={e => updateBlockStyle(block.id, { borderRadius: +e.target.value })} />
          </div>
          <div>
            <label style={{ fontSize: 10, color: '#94a3b8', display: 'block', marginBottom: 3 }}>OPACITY</label>
            <Inp type="number" min={0} max={1} step={0.05} value={s.opacity ?? 1} onChange={e => updateBlockStyle(block.id, { opacity: +e.target.value })} />
          </div>
        </Grid2>
      </div>
    </Section>
  );
};

/* ── Theme ── */
const ThemePanel: React.FC = () => {
  const { schema, updateTheme } = useTemplateStore();
  const t = schema.theme;
  return (
    <Section title="Theme Colors">
      <div style={{ marginBottom: 8, display: 'flex', flexWrap: 'wrap', gap: 4 }}>
        {Object.entries(THEMES).map(([key, th]) => (
          <button key={key} onClick={() => updateTheme(th)} title={key}
            style={{ width: 28, height: 28, borderRadius: 6, border: '2px solid #fff', background: th.primary, cursor: 'pointer', boxShadow: '0 0 0 1px #e2e8f0', outline: 'none' }} />
        ))}
      </div>
      {([
        ['primary', 'Primary'], ['secondary', 'Secondary'], ['accent', 'Accent'],
        ['background', 'Background'], ['surface', 'Surface'],
        ['text', 'Text'], ['textMuted', 'Text Muted'], ['border', 'Border'],
      ] as [string, string][]).map(([key, lbl]) => (
        <ColorRow key={key} label={lbl} value={((t as unknown) as Record<string, string>)[key]} onChange={v => updateTheme({ [key]: v })} />
      ))}
    </Section>
  );
};

/* ── Main ── */
export const PropertiesPanel: React.FC = () => {
  const { selectedBlock, deleteBlock, duplicateBlock } = useTemplateStore();
  const block = selectedBlock();
  return (
    <div style={{ width: 224, minWidth: 224, background: '#fff', borderLeft: '1px solid #e8eaf0', overflow: 'auto', fontFamily: 'system-ui' }}>
      <div style={{ padding: '10px 14px' }}>
        {!block ? (
          <>
            <div style={{ fontSize: 10, fontWeight: 700, color: '#1e1b4b', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>Template Theme</div>
            <ThemePanel />
          </>
        ) : (
          <>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: '#1e1b4b', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                {block.type.toUpperCase()} BLOCK
              </div>
              <div style={{ display: 'flex', gap: 4 }}>
                <button onClick={() => duplicateBlock(block.id)} title="Duplicate"
                  style={{ width: 22, height: 22, border: '1px solid #e2e8f0', borderRadius: 4, background: '#fff', cursor: 'pointer', fontSize: 11, color: '#64748b' }}>⧉</button>
                <button onClick={() => deleteBlock(block.id)} title="Delete"
                  style={{ width: 22, height: 22, border: '1px solid #fee2e2', borderRadius: 4, background: '#fff', cursor: 'pointer', fontSize: 11, color: '#ef4444' }}>✕</button>
              </div>
            </div>
            <PositionPanel block={block} />
            {block.type === 'text'    && <TextPanel    block={block} />}
            {block.type === 'image'   && <ImagePanel   block={block} />}
            {block.type === 'chart'   && <ChartPanel   block={block} />}
            {block.type === 'table'   && <TablePanel   block={block} />}
            {block.type === 'metric'  && <MetricPanel  block={block} />}
            {block.type === 'divider' && <DividerPanel block={block} />}
          </>
        )}
      </div>
    </div>
  );
};
