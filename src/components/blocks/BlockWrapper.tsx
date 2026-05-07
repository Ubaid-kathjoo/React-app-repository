import React, { useRef, useCallback } from 'react';
import { Block } from '../../types/template';
import { BlockRenderer } from './BlockRenderer';
import { useTemplateStore } from '../../store/templateStore';
import { CANVAS_W, CANVAS_H } from '../../utils/templateDefaults';

interface Props { block: Block; zoom: number }

export const BlockWrapper: React.FC<Props> = ({ block, zoom }) => {
  const { selectedBlockId, selectBlock, moveBlock, resizeBlock, pushHistory } = useTemplateStore();
  const isSelected = selectedBlockId === block.id;
  const moveRef = useRef<{ startX: number; startY: number; origX: number; origY: number } | null>(null);
  const resizeRef = useRef<{ startX: number; startY: number; origW: number; origH: number } | null>(null);
  const didMoveRef = useRef(false);

  const onMouseDownMove = useCallback((e: React.MouseEvent) => {
    if ((e.target as HTMLElement).dataset.resize) return;
    if (block.locked) return;
    e.stopPropagation();
    selectBlock(block.id);
    didMoveRef.current = false;
    moveRef.current = { startX: e.clientX, startY: e.clientY, origX: block.x, origY: block.y };
    const onMove = (ev: MouseEvent) => {
      if (!moveRef.current) return;
      const dx = (ev.clientX - moveRef.current.startX) / zoom;
      const dy = (ev.clientY - moveRef.current.startY) / zoom;
      if (Math.abs(dx) > 2 || Math.abs(dy) > 2) didMoveRef.current = true;
      const nx = Math.max(0, Math.min(CANVAS_W - block.w, moveRef.current.origX + dx));
      const ny = Math.max(0, Math.min(CANVAS_H - block.h, moveRef.current.origY + dy));
      moveBlock(block.id, nx, ny);
    };
    const onUp = () => {
      if (didMoveRef.current) pushHistory();
      moveRef.current = null;
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  }, [block, zoom, selectBlock, moveBlock, pushHistory]);

  const onMouseDownResize = useCallback((e: React.MouseEvent) => {
    e.stopPropagation(); e.preventDefault();
    resizeRef.current = { startX: e.clientX, startY: e.clientY, origW: block.w, origH: block.h };
    const onMove = (ev: MouseEvent) => {
      if (!resizeRef.current) return;
      const dx = (ev.clientX - resizeRef.current.startX) / zoom;
      const dy = (ev.clientY - resizeRef.current.startY) / zoom;
      resizeBlock(block.id, resizeRef.current.origW + dx, resizeRef.current.origH + dy);
    };
    const onUp = () => {
      pushHistory();
      resizeRef.current = null;
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  }, [block, zoom, resizeBlock, pushHistory]);

  const blockStyle = block.style ?? {};

  return (
    <div
      onMouseDown={onMouseDownMove}
      style={{
        position: 'absolute',
        left: block.x, top: block.y,
        width: block.w, height: block.h,
        zIndex: block.zIndex ?? 0,
        cursor: block.locked ? 'default' : 'move',
        userSelect: 'none',
        outline: isSelected ? '1.5px solid #4f46e5' : 'none',
        outlineOffset: '1px',
        boxShadow: isSelected ? '0 0 0 3px rgba(79,70,229,0.15)' : 'none',
        borderRadius: blockStyle.borderRadius ?? 0,
        opacity: blockStyle.opacity ?? 1,
        boxSizing: 'border-box',
      }}
    >
      <BlockRenderer block={block} />

      {isSelected && !block.locked && (
        <>
          {[{ top: -4, left: -4 }, { top: -4, right: -4 }, { bottom: -4, left: -4 }, { bottom: -4, right: -4 }].map((pos, i) => (
            <div key={i} style={{ position: 'absolute', ...pos, width: 8, height: 8, borderRadius: '50%', background: '#4f46e5', border: '1.5px solid #fff', pointerEvents: 'none' }} />
          ))}
          <div
            data-resize="true"
            onMouseDown={onMouseDownResize}
            style={{ position: 'absolute', bottom: -5, right: -5, width: 14, height: 14, borderRadius: 3, background: '#4f46e5', border: '2px solid #fff', cursor: 'nwse-resize' }}
          />
        </>
      )}
    </div>
  );
};
