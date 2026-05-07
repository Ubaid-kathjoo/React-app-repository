import { memo } from "react";
import { LayoutTemplate, MousePointerClick } from "lucide-react";

export const CanvasEmptyState = memo(() => {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        pointerEvents: "none",
        userSelect: "none",
      }}
    >
      {/* Icon */}
      <div
        style={{
          width: 64,
          height: 64,
          borderRadius: 16,
          background: "#f1f5f9",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: "1.5px dashed #cbd5e1",
        }}
      >
        <LayoutTemplate size={28} color="#94a3b8" strokeWidth={1.5} />
      </div>

      {/* Text */}
      <div
        style={{
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          gap: 6,
        }}
      >
        <span style={{ fontSize: 14, fontWeight: 600, color: "#64748b" }}>
          Drop blocks here
        </span>
        <span
          style={{
            fontSize: 12,
            color: "#94a3b8",
            display: "flex",
            alignItems: "center",
            gap: 4,
            justifyContent: "center",
          }}
        >
          <MousePointerClick size={12} color="#94a3b8" />
          Drag from the sidebar or click a block type
        </span>
      </div>
    </div>
  );
});

CanvasEmptyState.displayName = "CanvasEmptyState";
