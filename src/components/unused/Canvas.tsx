import React, { useCallback, useRef, useEffect, useState } from "react";
import { useTemplateStore } from "../../store/templateStore";
import { BlockWrapper } from "../blocks/BlockWrapper";
import { BlockType } from "../../types/template";

const useCanvasScale = (canvasWidth: number) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const calculate = () => {
      const el = wrapperRef.current;
      if (!el) return;

      const available = el.getBoundingClientRect().width - 64;
      const next = parseFloat(Math.min(1, available / canvasWidth).toFixed(3));

      setScale((prev) => (Math.abs(prev - next) > 0.002 ? next : prev));
    };

    const timer = setTimeout(calculate, 50);
    window.addEventListener("resize", calculate);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", calculate);
    };
  }, [canvasWidth]);

  return { wrapperRef, scale };
};

export const Canvas: React.FC = () => {
  const {
    currentPage,
    selectBlock,
    zoom,
    addBlock,
    schema,
    currentPageSize, // ← from store
  } = useTemplateStore();

  const page = currentPage();

  if (!page || !schema) return null;

  const { width, height, label } = currentPageSize();

  const { wrapperRef, scale } = useCanvasScale(width);
  const effectiveScale = scale * zoom;

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
  }, []);

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const type = e.dataTransfer.getData("blockType") as BlockType;
      if (type) addBlock(type);
    },
    [addBlock],
  );

  const onCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) selectBlock(null);
  };

  const sortedBlocks = [...page.blocks].sort(
    (a, b) => (a.zIndex ?? 0) - (b.zIndex ?? 0),
  );

  return (
    <div
      ref={wrapperRef}
      style={{
        flex: 1,
        minHeight: 0,
        minWidth: 0,
        overflow: "hidden",
        background: "#e8eaf0",
      }}
    >
      {/* ── Inner scroll area ───────────────────────────────── */}
      <div
        style={{
          width: "100%",
          height: "100%",
          overflow: "auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "32px 0 64px",
          boxSizing: "border-box",
        }}
      >
        {/* ── Page size label ─────────────────────────────────── */}
        <div
          style={{
            marginBottom: 10,
            fontSize: 11,
            fontWeight: 500,
            color: "#94a3b8",
            letterSpacing: "0.05em",
            textTransform: "uppercase",
            userSelect: "none",
          }}
        >
          {label} — {width} × {height}px
          {zoom !== 1 && (
            <span style={{ marginLeft: 8, color: "#cbd5e1" }}>
              · {Math.round(effectiveScale * 100)}%
            </span>
          )}
        </div>

        {/* ── Size reservation wrapper ─────────────────────────── */}
        <div
          style={{
            width: width * effectiveScale,
            height: height * effectiveScale,
            flexShrink: 0,
            position: "relative",
          }}
        >
          {/* ── Real canvas at natural size, CSS scaled ─────────── */}
          <div
            onDragOver={onDragOver}
            onDrop={onDrop}
            onClick={onCanvasClick}
            style={{
              width,
              height,
              background: page.settings?.backgroundColor ?? "#ffffff",
              position: "absolute",
              top: 0,
              left: 0,
              transform: `scale(${effectiveScale})`,
              transformOrigin: "top left",
              boxShadow: "0 8px 40px rgba(0,0,0,0.12)",
              borderRadius: 6,
              overflow: "hidden",
            }}
          >
            {/* ── Grid ──────────────────────────────────────────── */}
            <svg
              style={{
                position: "absolute",
                inset: 0,
                pointerEvents: "none",
                opacity: 0.05,
              }}
              width={width}
              height={height}
            >
              {Array.from({ length: Math.floor(width / 40) }).map((_, i) => (
                <line
                  key={`v${i}`}
                  x1={i * 40}
                  y1={0}
                  x2={i * 40}
                  y2={height}
                  stroke="#000"
                  strokeWidth="0.5"
                />
              ))}
              {Array.from({ length: Math.floor(height / 40) }).map((_, i) => (
                <line
                  key={`h${i}`}
                  x1={0}
                  y1={i * 40}
                  x2={width}
                  y2={i * 40}
                  stroke="#000"
                  strokeWidth="0.5"
                />
              ))}
            </svg>

            {/* ── Empty state ────────────────────────────────────── */}
            {page.blocks.length === 0 && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 12,
                  color: "#94a3b8",
                  pointerEvents: "none",
                }}
              >
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <path d="M3 9h18M9 21V9" />
                </svg>
                <div style={{ fontSize: 14, fontWeight: 500 }}>
                  Drop blocks here
                </div>
                <div style={{ fontSize: 12 }}>
                  Drag from the sidebar or click a block type
                </div>
              </div>
            )}

            {/* ── Blocks ────────────────────────────────────────── */}
            <div style={{ position: "absolute", inset: 0 }}>
              {sortedBlocks.map((block) => (
                <BlockWrapper key={block.id} block={block} zoom={zoom} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
