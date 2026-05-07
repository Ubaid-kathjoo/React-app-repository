import { memo, useState } from "react";
import type { BlockType } from "../../types/template";
import { S } from "./Sidebartheme";
import type { BlockItem as BlockItemType } from "./Blockitems";

interface BlockItemRowProps {
  item: BlockItemType;
  onAdd: (type: BlockType) => void;
}

export const BlockItemRow = memo(({ item, onAdd }: BlockItemRowProps) => {
  const [hov, setHov] = useState(false);

  const onDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData("blockType", item.type);
    e.dataTransfer.effectAllowed = "copy";
  };

  return (
    <div
      draggable
      onDragStart={onDragStart}
      onClick={() => onAdd(item.type)}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        padding: "6px 8px",
        borderRadius: 6,
        border: `1px solid ${hov ? item.color + "40" : S.itemBorder}`,
        cursor: "pointer",
        fontSize: 12,
        color: S.text,
        background: hov ? item.bg : S.itemBg,
        transition: "all 0.1s",
        userSelect: "none",
      }}
    >
      {/* Icon badge */}
      <div
        style={{
          width: 24,
          height: 24,
          borderRadius: 5,
          background: item.bg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: item.color,
          flexShrink: 0,
        }}
      >
        {item.icon}
      </div>
      {item.label}
    </div>
  );
});
BlockItemRow.displayName = "BlockItemRow";
