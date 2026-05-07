import React, { useCallback } from "react";
import { useTemplateStore } from "../../store/templateStore";
import { useCanvasScale } from "../../hooks/useCanvasScale";
import { CanvasSizeLabel } from "./CanvasSizeLabel";
import { CanvasDropZone } from "./CanvasDropZone";
import { BlockType } from "../../types/template";

export const Canvas: React.FC = () => {
  const { currentPage, selectBlock, zoom, addBlock, schema, currentPageSize } =
    useTemplateStore();

  const page = currentPage();

  if (!page || !schema) return null;

  const { width, height, label } = currentPageSize();
  const { wrapperRef, scale } = useCanvasScale(width);
  const effectiveScale = scale * zoom;

  const handleCanvasClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (e.target === e.currentTarget) selectBlock(null);
    },
    [selectBlock],
  );

  return (
    // Outer wrapper — overflow:hidden prevents canvas
    // from pushing this wider (kills vibration loop)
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
      {/* Inner scroll area */}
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
        <CanvasSizeLabel
          label={label}
          width={width}
          height={height}
          effectiveScale={effectiveScale}
          zoom={zoom}
        />

        <CanvasDropZone
          width={width}
          height={height}
          effectiveScale={effectiveScale}
          backgroundColor={page.settings?.backgroundColor ?? "#ffffff"}
          blocks={page.blocks}
          zoom={zoom}
          onAddBlock={addBlock}
          onCanvasClick={handleCanvasClick}
        />
      </div>
    </div>
  );
};
