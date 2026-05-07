import React from "react";
import { T } from "./Tokens";

interface GalleryHeaderProps {
  onClose: () => void;
  onSaveClick: () => void;
}

export const GalleryHeader: React.FC<GalleryHeaderProps> = ({
  onClose,
  onSaveClick,
}) => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        marginBottom: "16px",
      }}
    >
      <div>
        <h2
          style={{
            margin: 0,
            fontSize: "18px",
            fontWeight: 700,
            color: T.text,
            lineHeight: 1.2,
          }}
        >
          Template Gallery
        </h2>
        <p
          style={{
            margin: "4px 0 0",
            fontSize: "13px",
            color: T.textMuted,
            lineHeight: 1.4,
          }}
        >
          Choose a preset, load your saved templates, or import JSON
        </p>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          flexShrink: 0,
        }}
      >
        {/* Save Current */}
        <button
          onClick={onSaveClick}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            height: "32px",
            padding: "0 14px",
            border: `1.5px solid ${T.accent}`,
            borderRadius: "8px",
            background: T.accentLight,
            color: T.accent,
            fontSize: "12px",
            fontWeight: 600,
            cursor: "pointer",
            fontFamily: T.ff,
            whiteSpace: "nowrap",
          }}
        >
          <span style={{ fontSize: "13px" }}>💾</span> Save Current
        </button>

        {/* Close */}
        <button
          onClick={onClose}
          style={{
            width: "32px",
            height: "32px",
            border: `1px solid ${T.border}`,
            borderRadius: "8px",
            background: T.bg,
            cursor: "pointer",
            fontSize: "14px",
            color: T.textSub,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          ✕
        </button>
      </div>
    </div>
  );
};
