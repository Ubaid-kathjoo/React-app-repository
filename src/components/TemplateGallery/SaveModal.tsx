import React, { useState } from "react";
import { TemplateSchema } from "../../types/template";
import { THEMES } from "../../utils/templateDefaults";
import { useTemplateStore } from "../../store/templateStore";
import { T, CAT } from "./Tokens";

const CATEGORY_OPTIONS: { value: TemplateSchema["category"]; label: string }[] =
  [
    { value: "custom", label: "Custom" },
    { value: "sales", label: "Sales" },
    { value: "finance", label: "Finance" },
    { value: "marketing", label: "Marketing" },
    { value: "report", label: "Report" },
  ];

interface SaveModalProps {
  defaultName: string;
  onSave: (name: string, category: TemplateSchema["category"]) => void;
  onClose: () => void;
}

export const SaveModal: React.FC<SaveModalProps> = ({
  defaultName,
  onSave,
  onClose,
}) => {
  const [name, setName] = useState(defaultName);
  const [category, setCategory] =
    useState<TemplateSchema["category"]>("custom");
  const [themePick, setThemePick] = useState("indigo");
  const { updateTheme } = useTemplateStore();

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 2100,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(0,0,0,0.45)",
        backdropFilter: "blur(3px)",
      }}
    >
      <div
        style={{
          width: "380px",
          background: T.bg,
          borderRadius: "16px",
          boxShadow: "0 24px 64px rgba(0,0,0,0.22)",
          overflow: "hidden",
          fontFamily: T.ff,
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "18px 20px 16px",
            borderBottom: `1px solid ${T.border}`,
          }}
        >
          <div>
            <div style={{ fontSize: "15px", fontWeight: 700, color: T.text }}>
              Save as Template
            </div>
            <div
              style={{ fontSize: "12px", color: T.textMuted, marginTop: "2px" }}
            >
              Reuse this layout in future projects
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              width: "28px",
              height: "28px",
              border: `1px solid ${T.border}`,
              borderRadius: "8px",
              background: T.bg,
              cursor: "pointer",
              fontSize: "13px",
              color: T.textSub,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div
          style={{
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          {/* Name */}
          <div>
            <label
              style={{
                display: "block",
                fontSize: "11px",
                fontWeight: 600,
                color: T.textMuted,
                textTransform: "uppercase",
                letterSpacing: "0.07em",
                marginBottom: "6px",
              }}
            >
              Template Name
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Q3 Sales Overview"
              style={{
                width: "100%",
                padding: "9px 12px",
                boxSizing: "border-box",
                border: `1.5px solid ${T.border}`,
                borderRadius: T.r,
                fontSize: "13px",
                color: T.text,
                outline: "none",
                fontFamily: "inherit",
                background: T.surface,
                transition: "border-color 0.15s",
              }}
              onFocus={(e) => (e.target.style.borderColor = T.accent)}
              onBlur={(e) => (e.target.style.borderColor = T.border)}
            />
          </div>

          {/* Category */}
          <div>
            <label
              style={{
                display: "block",
                fontSize: "11px",
                fontWeight: 600,
                color: T.textMuted,
                textTransform: "uppercase",
                letterSpacing: "0.07em",
                marginBottom: "8px",
              }}
            >
              Category
            </label>
            <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
              {CATEGORY_OPTIONS.map((opt) => {
                const c = CAT[opt.value] ?? CAT.custom;
                const active = category === opt.value;
                return (
                  <button
                    key={opt.value}
                    onClick={() => setCategory(opt.value)}
                    style={{
                      padding: "5px 12px",
                      border: "none",
                      borderRadius: "20px",
                      fontSize: "12px",
                      fontWeight: 600,
                      cursor: "pointer",
                      transition: "all 0.12s",
                      background: active ? c.dot : T.surface,
                      color: active ? "#fff" : T.textSub,
                      boxShadow: active ? `0 2px 6px ${c.dot}40` : "none",
                    }}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Theme colour */}
          <div>
            <label
              style={{
                display: "block",
                fontSize: "11px",
                fontWeight: 600,
                color: T.textMuted,
                textTransform: "uppercase",
                letterSpacing: "0.07em",
                marginBottom: "8px",
              }}
            >
              Theme Color
            </label>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {Object.entries(THEMES).map(([key, th]) => (
                <button
                  key={key}
                  title={key}
                  onClick={() => {
                    setThemePick(key);
                    updateTheme(th);
                  }}
                  style={{
                    width: "24px",
                    height: "24px",
                    border: "none",
                    borderRadius: "50%",
                    cursor: "pointer",
                    background: th.primary,
                    outline:
                      themePick === key ? `3px solid ${th.primary}` : "none",
                    outlineOffset: "2px",
                    boxShadow:
                      themePick === key ? "none" : "0 0 0 1.5px #e5e7eb",
                    transition: "all 0.12s",
                  }}
                />
              ))}
            </div>
          </div>

          {/* Info callout */}
          <div
            style={{
              display: "flex",
              gap: "8px",
              alignItems: "flex-start",
              padding: "10px 12px",
              background: T.accentLight,
              borderRadius: T.r,
            }}
          >
            <span style={{ fontSize: "14px", marginTop: "1px" }}>💡</span>
            <p
              style={{
                margin: 0,
                fontSize: "11px",
                color: "#4338ca",
                lineHeight: 1.5,
              }}
            >
              All pages, blocks and colors will be saved to{" "}
              <strong>My Templates</strong> and persist across sessions.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            gap: "8px",
            justifyContent: "flex-end",
            padding: "12px 20px 16px",
            borderTop: `1px solid ${T.border}`,
          }}
        >
          <button
            onClick={onClose}
            style={{
              padding: "8px 16px",
              border: `1px solid ${T.border}`,
              borderRadius: T.r,
              background: T.bg,
              fontSize: "13px",
              color: T.textSub,
              cursor: "pointer",
              fontFamily: "inherit",
              fontWeight: 500,
            }}
          >
            Cancel
          </button>
          <button
            onClick={() => {
              if (name.trim()) {
                onSave(name, category);
                onClose();
              }
            }}
            disabled={!name.trim()}
            style={{
              padding: "8px 20px",
              border: "none",
              borderRadius: T.r,
              fontSize: "13px",
              fontWeight: 600,
              fontFamily: "inherit",
              cursor: name.trim() ? "pointer" : "not-allowed",
              background: name.trim() ? T.accent : T.borderLight,
              color: name.trim() ? "#fff" : T.textMuted,
              boxShadow: name.trim()
                ? "0 1px 4px rgba(79,70,229,0.35)"
                : "none",
              transition: "all 0.15s",
            }}
          >
            Save Template
          </button>
        </div>
      </div>
    </div>
  );
};
