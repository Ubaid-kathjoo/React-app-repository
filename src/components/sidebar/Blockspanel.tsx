import { memo } from "react";
import type { BlockType } from "../../types/template";
import { S } from "./Sidebartheme";
import { BLOCK_ITEMS } from "./Blockitems";
import { BlockItemRow } from "./Blockitemrow";
import { SectionLabel } from "./Sectionlabel";

interface BlocksPanelProps {
  onAdd: (type: BlockType) => void;
}

export const BlocksPanel = memo(({ onAdd }: BlocksPanelProps) => (
  <div
    style={{
      padding: "12px 14px 10px",
      borderBottom: `1px solid ${S.borderLight}`,
    }}
  >
    <div style={{ marginBottom: 8 }}>
      <SectionLabel>Blocks</SectionLabel>
    </div>
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      {BLOCK_ITEMS.map((item) => (
        <BlockItemRow key={item.type} item={item} onAdd={onAdd} />
      ))}
    </div>
  </div>
));
BlocksPanel.displayName = "BlocksPanel";
