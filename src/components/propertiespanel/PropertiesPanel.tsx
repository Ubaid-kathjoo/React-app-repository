import { memo, useCallback } from "react";
import { useTemplateStore } from "../../store/templateStore";
import type { Block } from "../../types/template";
import { P } from "./propertiesTheme";
import { BlockHeader } from "./BlockHeader";
import { PositionPanel } from "./PositionPanel";
import { ThemePanel } from "./ThemePanel";
import { TextPanel } from "./TextPanel";
import { ImagePanel } from "./ImagePanel";
import { ChartPanel } from "./ChartPanel";
import { TablePanel } from "./TablePanel";
import { MetricPanel } from "./MetricPanel";
import { DividerPanel } from "./DividerPanel";

const BlockPanelSwitch = memo(({ block }: { block: Block }) => {
  switch (block.type) {
    case "text":
      return <TextPanel block={block} />;
    case "image":
      return <ImagePanel block={block} />;
    case "chart":
      return <ChartPanel block={block} />;
    case "table":
      return <TablePanel block={block} />;
    case "metric":
      return <MetricPanel block={block} />;
    case "divider":
      return <DividerPanel block={block} />;
    default:
      return null;
  }
});
BlockPanelSwitch.displayName = "BlockPanelSwitch";

export const PropertiesPanel = memo(() => {
  const { selectedBlock, deleteBlock, duplicateBlock } = useTemplateStore();
  const block = selectedBlock();

  const handleDelete = useCallback(
    () => block && deleteBlock(block.id),
    [block, deleteBlock],
  );
  const handleDuplicate = useCallback(
    () => block && duplicateBlock(block.id),
    [block, duplicateBlock],
  );

  return (
    <div
      style={{
        width: P.width,
        minWidth: P.width,
        background: P.bg,
        borderLeft: `1px solid ${P.border}`,
        overflow: "auto",
        fontFamily: P.fontFamily,
      }}
    >
      <div style={{ padding: "10px 14px" }}>
        {!block ? (
          <>
            <div
              style={{
                fontSize: 10,
                fontWeight: 700,
                color: P.textDark,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                marginBottom: 12,
              }}
            >
              Template Theme
            </div>
            <ThemePanel />
          </>
        ) : (
          <>
            <BlockHeader
              blockType={block.type}
              onDuplicate={handleDuplicate}
              onDelete={handleDelete}
            />
            <PositionPanel block={block} />
            <BlockPanelSwitch block={block} />
          </>
        )}
      </div>
    </div>
  );
});
PropertiesPanel.displayName = "PropertiesPanel";
