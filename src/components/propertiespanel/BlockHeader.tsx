import { memo } from "react";
import { CopyPlus, Trash2 } from "lucide-react";
import { P } from "./propertiesTheme";

interface BlockHeaderProps {
  blockType: string;
  onDuplicate: () => void;
  onDelete: () => void;
}

export const BlockHeader = memo(
  ({ blockType, onDuplicate, onDelete }: BlockHeaderProps) => (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 12,
      }}
    >
      <div
        style={{
          fontSize: 10,
          fontWeight: 700,
          color: P.textDark,
          textTransform: "uppercase",
          letterSpacing: "0.08em",
        }}
      >
        {blockType.toUpperCase()} BLOCK
      </div>

      <div style={{ display: "flex", gap: 4 }}>
        <button
          onClick={onDuplicate}
          title="Duplicate"
          style={actionBtnStyle(P.borderInput, P.textSlate)}
        >
          <CopyPlus size={11} />
        </button>
        <button
          onClick={onDelete}
          title="Delete"
          style={actionBtnStyle(P.borderDanger, P.danger)}
        >
          <Trash2 size={11} />
        </button>
      </div>
    </div>
  ),
);
BlockHeader.displayName = "BlockHeader";

const actionBtnStyle = (
  borderColor: string,
  color: string,
): React.CSSProperties => ({
  width: 22,
  height: 22,
  border: `1px solid ${borderColor}`,
  borderRadius: 4,
  background: "#fff",
  cursor: "pointer",
  color,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: 0,
});
