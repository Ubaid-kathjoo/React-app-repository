import React, { useState, useRef, useEffect } from 'react';
import { useTemplateStore } from '../../store/templateStore';
import { TemplateSchema } from '../../types/template';

export const JsonModal: React.FC = () => {
  const { schema, setShowJson, loadFromJson } = useTemplateStore();
  const [tab, setTab] = useState<'view' | 'import'>('view');
  const [importText, setImportText] = useState('');
  const [importError, setImportError] = useState('');
  const [importSuccess, setImportSuccess] = useState('');
  const [copied, setCopied] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Always produce deterministic, human-readable JSON — this is the exact schema
  const exportJson = JSON.stringify(schema, null, 2);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setShowJson(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setShowJson]);

  /* ── Copy to clipboard ── */
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(exportJson);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      if (textareaRef.current) {
        textareaRef.current.select();
        document.execCommand('copy');
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    }
  };

  /* ── Save as .json file — browser download ── */
  const handleDownload = () => {
    const blob = new Blob([exportJson], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${schema.name.replace(/\s+/g, '_').toLowerCase()}_template.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  /* ── Import from JSON text ── */
  const handleImport = () => {
    setImportError('');
    setImportSuccess('');
    if (!importText.trim()) { setImportError('Paste your JSON first.'); return; }
    const result = loadFromJson(importText);
    if (result instanceof Error) {
      setImportError(result.message);
    } else {
      const t = result as TemplateSchema;
      setImportSuccess(`✓ Loaded "${t.name}" — ${t.pages.length} page(s), ${t.pages.reduce((s, p) => s + p.blocks.length, 0)} blocks. Closing…`);
      setTimeout(() => setShowJson(false), 1200);
    }
  };

  /* ── File upload ── */
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.name.endsWith('.json')) { setImportError('Only .json files are supported.'); return; }
    const reader = new FileReader();
    reader.onload = ev => {
      const text = ev.target?.result as string;
      setImportText(text);
      setImportError('');
      setImportSuccess('');
    };
    reader.readAsText(file);
    // Reset input
    e.target.value = '';
  };

  // Syntax-highlighted JSON lines (simple tokenizer)
  const renderHighlighted = (json: string) => {
    return json.split('\n').map((line, i) => {
      const colored = line
        .replace(/("(?:[^"\\]|\\.)*")\s*:/g, '<span style="color:#818cf8">$1</span>:')
        .replace(/:\s*("(?:[^"\\]|\\.)*")/g, ': <span style="color:#34d399">$1</span>')
        .replace(/:\s*(\d+\.?\d*)/g, ': <span style="color:#f59e0b">$1</span>')
        .replace(/:\s*(true|false|null)/g, ': <span style="color:#f87171">$1</span>');
      return (
        <div key={i} style={{ display: 'flex' }}>
          <span style={{ color: '#475569', width: 40, textAlign: 'right', paddingRight: 12, flexShrink: 0, userSelect: 'none', fontSize: 11 }}>{i + 1}</span>
          <span dangerouslySetInnerHTML={{ __html: colored }} style={{ flex: 1 }} />
        </div>
      );
    });
  };

  const btnBase: React.CSSProperties = {
    padding: '7px 14px', borderRadius: 7, fontSize: 13, cursor: 'pointer',
    fontWeight: 500, display: 'flex', alignItems: 'center', gap: 6, whiteSpace: 'nowrap',
    transition: 'all 0.1s',
  };

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{
        width: 760, maxHeight: '90vh', background: '#0f172a',
        borderRadius: 14, overflow: 'hidden', display: 'flex', flexDirection: 'column',
        boxShadow: '0 32px 80px rgba(0,0,0,0.5)', border: '1px solid #1e293b',
        fontFamily: 'system-ui',
      }}>
        {/* Header */}
        <div style={{ padding: '14px 20px', borderBottom: '1px solid #1e293b', display: 'flex', alignItems: 'center', gap: 12, background: '#0f172a', flexShrink: 0 }}>
          <div style={{ display: 'flex', gap: 0, background: '#1e293b', borderRadius: 7, padding: 2 }}>
            {[['view', '{ } View JSON'], ['import', '⊕ Import JSON']].map(([t, lbl]) => (
              <button key={t} onClick={() => setTab(t as any)} style={{
                ...btnBase,
                padding: '5px 12px', fontSize: 12,
                background: tab === t ? '#4f46e5' : 'transparent',
                border: 'none',
                color: tab === t ? '#fff' : '#94a3b8',
                borderRadius: 5,
              }}>{lbl}</button>
            ))}
          </div>

          <div style={{ flex: 1 }} />

          {tab === 'view' && (
            <>
              <button onClick={handleCopy} style={{ ...btnBase, background: copied ? '#064e3b' : '#1e293b', border: '1px solid #334155', color: copied ? '#34d399' : '#94a3b8' }}>
                {copied ? '✓ Copied!' : '⧉ Copy JSON'}
              </button>
              <button onClick={handleDownload} style={{ ...btnBase, background: '#4f46e5', border: 'none', color: '#fff' }}>
                ↓ Download .json
              </button>
            </>
          )}

          <button onClick={() => setShowJson(false)} style={{ width: 28, height: 28, borderRadius: 6, border: '1px solid #334155', background: '#1e293b', cursor: 'pointer', color: '#94a3b8', fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✕</button>
        </div>

        {/* View tab */}
        {tab === 'view' && (
          <>
            {/* Info bar */}
            <div style={{ padding: '8px 20px', background: '#0f172a', borderBottom: '1px solid #1e293b', display: 'flex', gap: 16, flexShrink: 0 }}>
              {[
                ['Template', schema.name],
                ['Pages', String(schema.pages.length)],
                ['Blocks', String(schema.pages.reduce((s, p) => s + p.blocks.length, 0))],
                ['Category', schema.category],
                ['Version', schema.version],
              ].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                  <span style={{ fontSize: 10, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{k}:</span>
                  <span style={{ fontSize: 11, fontWeight: 600, color: '#94a3b8' }}>{v}</span>
                </div>
              ))}
            </div>

            {/* JSON code view */}
            <div style={{ flex: 1, overflow: 'auto', padding: '16px 20px' }}>
              {/* Hidden textarea for copy fallback */}
              <textarea ref={textareaRef} value={exportJson} readOnly style={{ position: 'absolute', opacity: 0, pointerEvents: 'none', width: 1, height: 1 }} />
              <pre style={{ fontFamily: "'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace", fontSize: 12, lineHeight: 1.7, color: '#cbd5e1', margin: 0 }}>
                {renderHighlighted(exportJson)}
              </pre>
            </div>

            {/* Footer note */}
            <div style={{ padding: '10px 20px', borderTop: '1px solid #1e293b', background: '#0f172a', flexShrink: 0 }}>
              <p style={{ fontSize: 11, color: '#475569', lineHeight: 1.6 }}>
                💡 This JSON is the complete template schema. Save it anywhere (file, database, localStorage, S3).
                When you import it back, every block, color, chart, table, and page will be restored <strong style={{ color: '#64748b' }}>exactly</strong> as-is.
              </p>
            </div>
          </>
        )}

        {/* Import tab */}
        {tab === 'import' && (
          <div style={{ flex: 1, overflow: 'auto', padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.6, flexShrink: 0 }}>
              Paste your exported template JSON, or upload a <code style={{ background: '#1e293b', padding: '1px 6px', borderRadius: 4, color: '#94a3b8' }}>.json</code> file.
              The template will be restored exactly — all pages, blocks, colors, charts, and data.
            </p>

            <textarea
              value={importText}
              onChange={e => { setImportText(e.target.value); setImportError(''); setImportSuccess(''); }}
              placeholder={'{\n  "id": "...",\n  "name": "My Template",\n  "version": "1.0",\n  "category": "custom",\n  "theme": { ... },\n  "pages": [ ... ]\n}'}
              style={{
                flex: 1, minHeight: 320, fontFamily: "'JetBrains Mono', monospace", fontSize: 12,
                padding: '12px 14px', border: `1px solid ${importError ? '#ef4444' : '#334155'}`,
                borderRadius: 8, resize: 'vertical', outline: 'none',
                background: '#1e293b', color: '#cbd5e1', boxSizing: 'border-box',
              }}
            />

            {importError && (
              <div style={{ padding: '8px 12px', background: '#450a0a', border: '1px solid #7f1d1d', borderRadius: 6, fontSize: 12, color: '#fca5a5', flexShrink: 0 }}>
                ⚠ {importError}
              </div>
            )}
            {importSuccess && (
              <div style={{ padding: '8px 12px', background: '#052e16', border: '1px solid #14532d', borderRadius: 6, fontSize: 12, color: '#86efac', flexShrink: 0 }}>
                {importSuccess}
              </div>
            )}

            <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
              <button
                onClick={() => fileRef.current?.click()}
                style={{ ...btnBase, background: '#1e293b', border: '1px solid #334155', color: '#94a3b8' }}
              >
                📂 Upload File
              </button>
              <input ref={fileRef} type="file" accept=".json" onChange={handleFileUpload} style={{ display: 'none' }} />
              <button
                onClick={handleImport}
                disabled={!importText.trim()}
                style={{
                  ...btnBase, flex: 1, justifyContent: 'center',
                  background: importText.trim() ? '#4f46e5' : '#1e293b',
                  border: importText.trim() ? 'none' : '1px solid #334155',
                  color: importText.trim() ? '#fff' : '#475569',
                  cursor: importText.trim() ? 'pointer' : 'not-allowed',
                }}
              >
                ⊕ Load Template
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
