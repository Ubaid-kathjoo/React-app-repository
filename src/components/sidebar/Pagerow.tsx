import { memo, useRef, useEffect } from "react";
import { Pencil, X } from "lucide-react";
import { S } from "./Sidebartheme";

interface PageRowProps {
  id: string;
  name: string;
  index: number;
  isActive: boolean;
  isEditing: boolean;
  editName: string;
  canDelete: boolean;
  onSelect: () => void;
  onEditStart: () => void;
  onEditChange: (val: string) => void;
  onEditCommit: () => void;
  onDelete: () => void;
}

export const PageRow = memo(
  ({
    id,
    name,
    index,
    isActive,
    isEditing,
    editName,
    canDelete,
    onSelect,
    onEditStart,
    onEditChange,
    onEditCommit,
    onDelete,
  }: PageRowProps) => {
    const inputRef = useRef<HTMLInputElement>(null);

    // Auto-focus when editing starts
    useEffect(() => {
      if (isEditing) inputRef.current?.focus();
    }, [isEditing]);

    return (
      <div
        onClick={onSelect}
        style={{
          padding: "6px 8px",
          borderRadius: 6,
          cursor: "pointer",
          fontSize: 12,
          background: isActive ? S.activeBg : "transparent",
          border: `1px solid ${isActive ? S.activeBorder : "transparent"}`,
          color: isActive ? S.activeColor : S.text,
          display: "flex",
          alignItems: "center",
          gap: 6,
        }}
      >
        {/* Page thumbnail icon */}
        <div
          style={{
            width: 14,
            height: 18,
            borderRadius: 2,
            border: `1px solid ${isActive ? S.activeIconBorder : S.borderInput}`,
            background: "#fff",
            flexShrink: 0,
          }}
        />

        {/* Name or inline input */}
        {isEditing ? (
          <input
            ref={inputRef}
            value={editName}
            onChange={(e) => onEditChange(e.target.value)}
            onBlur={onEditCommit}
            onKeyDown={(e) => {
              if (e.key === "Enter") onEditCommit();
            }}
            onClick={(e) => e.stopPropagation()}
            style={{
              flex: 1,
              border: "none",
              outline: "none",
              background: "transparent",
              fontSize: 12,
              padding: 0,
              color: S.activeColor,
              fontFamily: "inherit",
            }}
          />
        ) : (
          <span
            style={{
              flex: 1,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {name}
          </span>
        )}

        {/* Action buttons — visible only on active row */}
        <div
          style={{
            display: "flex",
            gap: 2,
            flexShrink: 0,
            opacity: isActive ? 1 : 0,
            transition: "opacity 0.1s",
          }}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEditStart();
            }}
            title="Rename"
            style={iconBtnStyle(S.textSlate)}
          >
            <Pencil size={10} />
          </button>

          {canDelete && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete();
              }}
              title="Delete"
              style={iconBtnStyle(S.danger)}
            >
              <X size={10} />
            </button>
          )}
        </div>
      </div>
    );
  },
);
PageRow.displayName = "PageRow";

// ── Helpers ───────────────────────────────────────────────────────
const iconBtnStyle = (color: string): React.CSSProperties => ({
  width: 16,
  height: 16,
  border: "none",
  background: "transparent",
  cursor: "pointer",
  color,
  padding: 0,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
});
