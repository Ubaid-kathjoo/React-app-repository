import { memo, useCallback } from "react";
import { Block, BlockType } from "../../types/template";
import { BlockWrapper } from "../blocks/BlockWrapper";
import { CanvasGrid } from "./CanvasGrid";
import { CanvasEmptyState } from "./CanvasEmptyState";

interface CanvasDropZoneProps {
  width: number;
  height: number;
  effectiveScale: number;
  backgroundColor: string;
  blocks: Block[];
  zoom: number;
  onAddBlock: (type: BlockType) => void;
  onCanvasClick: (e: React.MouseEvent<HTMLDivElement>) => void;
}

export const CanvasDropZone = memo(
  ({
    width,
    height,
    effectiveScale,
    backgroundColor,
    blocks,
    zoom,
    onAddBlock,
    onCanvasClick,
  }: CanvasDropZoneProps) => {
    const onDragOver = useCallback((e: React.DragEvent) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = "copy";
    }, []);

    const onDrop = useCallback(
      (e: React.DragEvent) => {
        e.preventDefault();
        const type = e.dataTransfer.getData("blockType") as BlockType;
        if (type) onAddBlock(type);
      },
      [onAddBlock],
    );

    // Sort once — stable order for z-index rendering
    const sortedBlocks = [...blocks].sort(
      (a, b) => (a.zIndex ?? 0) - (b.zIndex ?? 0),
    );

    return (
      // Size reservation wrapper — tells scroll container the true height
      <div
        style={{
          width: width * effectiveScale,
          height: height * effectiveScale,
          flexShrink: 0,
          position: "relative",
        }}
      >
        {/* Real canvas — natural size, scaled via CSS transform */}
        <div
          onDragOver={onDragOver}
          onDrop={onDrop}
          onClick={onCanvasClick}
          style={{
            width,
            height,
            background: backgroundColor,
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
          <CanvasGrid width={width} height={height} />

          {blocks.length === 0 && <CanvasEmptyState />}

          {/* Blocks layer */}
          <div style={{ position: "absolute", inset: 0 }}>
            {sortedBlocks.map((block) => (
              <BlockWrapper key={block.id} block={block} zoom={zoom} />
            ))}
          </div>
        </div>
      </div>
    );
  },
);

CanvasDropZone.displayName = "CanvasDropZone";
