import React, { useState } from 'react';
import { useTemplateStore } from '../../store/templateStore';
import { BlockType } from '../../types/template';

const BLOCK_ITEMS: { type: BlockType; label: string; icon: React.ReactNode; color: string; bg: string }[] = [
  {
    type: 'text', label: 'Text Box', color: '#1d4ed8', bg: '#eff6ff',
    icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 6.1H3M21 12.1H3M15.1 18H3"/></svg>,
  },
  {
    type: 'image', label: 'Image', color: '#059669', bg: '#f0fdf4',
    icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>,
  },
  {
    type: 'chart', label: 'Chart', color: '#d97706', bg: '#fffbeb',
    icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>,
  },
  {
    type: 'table', label: 'Table', color: '#7c3aed', bg: '#faf5ff',
    icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="1"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/></svg>,
  },
  {
    type: 'metric', label: 'Metric Card', color: '#0284c7', bg: '#f0f9ff',
    icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>,
  },
  {
    type: 'divider', label: 'Divider', color: '#64748b', bg: '#f8fafc',
    icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12h18"/><circle cx="12" cy="12" r="1"/></svg>,
  },
];

export const Sidebar: React.FC = () => {
  const { schema, currentPageIndex, setCurrentPage, addPage, deletePage, renamePage, addBlock, setShowTemplateGallery } = useTemplateStore();
  const [editingPageId, setEditingPageId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');

  const onDragStart = (e: React.DragEvent, type: BlockType) => {
    e.dataTransfer.setData('blockType', type);
    e.dataTransfer.effectAllowed = 'copy';
  };

  return (
    <div style={{ width: 192, minWidth: 192, background: '#fff', borderRight: '1px solid #e8eaf0', display: 'flex', flexDirection: 'column', overflow: 'hidden', fontFamily: 'system-ui' }}>
      {/* Header */}
      <div style={{ padding: '12px 14px 10px', borderBottom: '1px solid #f1f5f9' }}>
        <div style={{ fontSize: 10, fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>Blocks</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {BLOCK_ITEMS.map(item => (
            <div
              key={item.type}
              draggable
              onDragStart={e => onDragStart(e, item.type)}
              onClick={() => addBlock(item.type)}
              style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '6px 8px', borderRadius: 6,
                border: '1px solid #f1f5f9', cursor: 'pointer',
                fontSize: 12, color: '#374151', background: '#fafafa',
                transition: 'all 0.1s',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = item.bg; (e.currentTarget as HTMLElement).style.borderColor = item.color + '40'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#fafafa'; (e.currentTarget as HTMLElement).style.borderColor = '#f1f5f9'; }}
            >
              <div style={{ width: 24, height: 24, borderRadius: 5, background: item.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: item.color, flexShrink: 0 }}>
                {item.icon}
              </div>
              {item.label}
            </div>
          ))}
        </div>
      </div>

      {/* Pages */}
      <div style={{ flex: 1, overflow: 'auto', padding: '10px 14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
          <div style={{ fontSize: 10, fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Pages</div>
          <button
            onClick={addPage}
            style={{ width: 20, height: 20, borderRadius: 4, border: '1px solid #e2e8f0', background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b', fontSize: 14, lineHeight: 1 }}
          >+</button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {schema.pages.map((page, i) => (
            <div
              key={page.id}
              onClick={() => setCurrentPage(i)}
              style={{
                padding: '6px 8px', borderRadius: 6, cursor: 'pointer', fontSize: 12,
                background: i === currentPageIndex ? '#eff6ff' : 'transparent',
                border: `1px solid ${i === currentPageIndex ? '#bfdbfe' : 'transparent'}`,
                color: i === currentPageIndex ? '#1d4ed8' : '#374151',
                display: 'flex', alignItems: 'center', gap: 6,
              }}
            >
              <div style={{ width: 14, height: 18, borderRadius: 2, border: `1px solid ${i === currentPageIndex ? '#93c5fd' : '#e2e8f0'}`, background: '#fff', flexShrink: 0 }} />
              {editingPageId === page.id ? (
                <input
                  value={editName}
                  autoFocus
                  onChange={e => setEditName(e.target.value)}
                  onBlur={() => { renamePage(page.id, editName || page.name); setEditingPageId(null); }}
                  onKeyDown={e => { if (e.key === 'Enter') { renamePage(page.id, editName || page.name); setEditingPageId(null); } }}
                  onClick={e => e.stopPropagation()}
                  style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', fontSize: 12, padding: 0, color: '#1d4ed8' }}
                />
              ) : (
                <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{page.name}</span>
              )}
              <div style={{ display: 'flex', gap: 2, flexShrink: 0, opacity: i === currentPageIndex ? 1 : 0 }}
                onMouseEnter={e => { const p = e.currentTarget.parentElement!; p.style.opacity = '1'; }}
              >
                <button onClick={e => { e.stopPropagation(); setEditingPageId(page.id); setEditName(page.name); }}
                  style={{ width: 16, height: 16, border: 'none', background: 'transparent', cursor: 'pointer', color: '#64748b', fontSize: 10, padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  title="Rename">✏</button>
                {schema.pages.length > 1 && (
                  <button onClick={e => { e.stopPropagation(); deletePage(page.id); }}
                    style={{ width: 16, height: 16, border: 'none', background: 'transparent', cursor: 'pointer', color: '#ef4444', fontSize: 10, padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    title="Delete">×</button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Template gallery button */}
      <div style={{ padding: '10px 14px', borderTop: '1px solid #f1f5f9' }}>
        <button
          onClick={() => setShowTemplateGallery(true)}
          style={{ width: '100%', padding: '7px 0', borderRadius: 7, border: '1.5px dashed #c7d2fe', background: '#fafbff', cursor: 'pointer', fontSize: 12, color: '#4f46e5', fontWeight: 500, transition: 'all 0.1s' }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#eff6ff'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#fafbff'; }}
        >
          ⊞ Load Template
        </button>
      </div>
    </div>
  );
};
