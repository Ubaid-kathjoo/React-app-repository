import React, { useState } from "react";
import { TemplateSchema } from "../../types/template";
import { T, CAT, ACCENT_BY_CAT } from "./Tokens";

export const TemplateCard: React.FC<{
  template: TemplateSchema;
  onLoad: (t: TemplateSchema) => void;
  onDelete?: (id: string) => void;
}> = ({ template, onLoad, onDelete }) => {
  const [hovered, setHovered] = useState(false);
  const cat = CAT[template.category] ?? CAT.custom;
  const accent = ACCENT_BY_CAT[template.category] ?? T.accent;

  return (
    <div
      onClick={() => onLoad(template)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: T.bg,
        border: `1.5px solid ${hovered ? accent : T.border}`,
        borderRadius: T.rLg,
        overflow: "hidden",
        cursor: "pointer",
        transition: "border-color 0.15s, box-shadow 0.15s, transform 0.15s",
        boxShadow: hovered
          ? `0 8px 24px rgba(0,0,0,0.10), 0 0 0 3px ${accent}18`
          : "0 1px 4px rgba(0,0,0,0.05)",
        transform: hovered ? "translateY(-2px)" : "none",
        position: "relative",
      }}
    >
      {/* Delete button */}
      {onDelete && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(template.id);
          }}
          title="Remove template"
          style={{
            position: "absolute",
            top: "8px",
            right: "8px",
            zIndex: 10,
            width: "20px",
            height: "20px",
            border: "none",
            borderRadius: "50%",
            background: hovered ? "rgba(0,0,0,0.35)" : "transparent",
            color: "#fff",
            fontSize: "10px",
            fontWeight: 700,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "background 0.15s",
            pointerEvents: hovered ? "all" : "none",
          }}
        >
          ✕
        </button>
      )}

      {/* Thumbnail area */}
      <div
        style={{
          height: "100px",
          background: template.theme.surface,
          padding: "14px 14px 10px",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "10px",
          }}
        >
          <div
            style={{
              height: "6px",
              borderRadius: "3px",
              flex: 1,
              background: accent,
              marginRight: "10px",
            }}
          />
          <span
            style={{
              fontSize: "9px",
              fontWeight: 700,
              letterSpacing: "0.05em",
              padding: "2px 7px",
              borderRadius: "20px",
              background: cat.bg,
              color: cat.text,
              textTransform: "uppercase",
              whiteSpace: "nowrap",
            }}
          >
            {template.category}
          </span>
        </div>

        <div style={{ display: "flex", gap: "6px", marginBottom: "8px" }}>
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              style={{
                flex: 1,
                height: "18px",
                background: template.theme.border,
                borderLeft: `3px solid ${accent}`,
                borderRadius: "0 3px 3px 0",
              }}
            />
          ))}
        </div>

        <div style={{ display: "flex", gap: "6px" }}>
          <div
            style={{
              flex: 2,
              height: "24px",
              background: template.theme.border,
              borderRadius: "4px",
            }}
          />
          <div
            style={{
              flex: 1,
              height: "24px",
              background: template.theme.border,
              borderRadius: "4px",
            }}
          />
        </div>
      </div>

      {/* Card footer */}
      <div
        style={{
          padding: "10px 14px 11px",
          borderTop: `1px solid ${T.borderLight}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div>
          <div
            style={{
              fontSize: "13px",
              fontWeight: 600,
              color: T.text,
              marginBottom: "2px",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              maxWidth: "140px",
            }}
          >
            {template.name}
          </div>
          <div style={{ fontSize: "11px", color: T.textMuted }}>
            {template.pages.length} page{template.pages.length !== 1 ? "s" : ""}
            {" · "}
            {template.pages.reduce((s, p) => s + p.blocks.length, 0)} blocks
          </div>
        </div>
        <div
          style={{
            fontSize: "11px",
            fontWeight: 600,
            color: accent,
            opacity: hovered ? 1 : 0,
            transition: "opacity 0.15s",
            whiteSpace: "nowrap",
            marginLeft: "8px",
          }}
        >
          Open →
        </div>
      </div>
    </div>
  );
};
