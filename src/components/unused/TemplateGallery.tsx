import React, { useState } from "react";
import { useTemplateStore } from "../../store/templateStore";
import { PRESET_TEMPLATES, THEMES } from "../../utils/templateDefaults";
import { TemplateSchema } from "../../types/template";

/* ────────────────────────────────────────────────────────────────────
   DESIGN TOKENS
──────────────────────────────────────────────────────────────────── */
const T = {
  accent: "#4f46e5",
  accentLight: "#eef2ff",
  accentHover: "#4338ca",
  border: "#e5e7eb",
  borderLight: "#f3f4f6",
  text: "#111827",
  textSub: "#6b7280",
  textMuted: "#9ca3af",
  bg: "#ffffff",
  surface: "#f9fafb",
  danger: "#ef4444",
  success: "#059669",
  r: "8px",
  rLg: "12px",
  rXl: "16px",
};

/* ── Category colours ──────────────────────────────────────────── */
const CAT: Record<string, { bg: string; text: string; dot: string }> = {
  sales: { bg: "#ede9fe", text: "#5b21b6", dot: "#7c3aed" },
  finance: { bg: "#d1fae5", text: "#065f46", dot: "#059669" },
  marketing: { bg: "#fce7f3", text: "#9d174d", dot: "#db2777" },
  report: { bg: "#dbeafe", text: "#1e40af", dot: "#2563eb" },
  custom: { bg: "#f1f5f9", text: "#475569", dot: "#64748b" },
};

const ACCENT_BY_CAT: Record<string, string> = {
  sales: "#7c3aed",
  finance: "#059669",
  marketing: "#db2777",
  report: "#2563eb",
  custom: "#64748b",
};

const CATEGORY_OPTIONS: { value: TemplateSchema["category"]; label: string }[] =
  [
    { value: "custom", label: "Custom" },
    { value: "sales", label: "Sales" },
    { value: "finance", label: "Finance" },
    { value: "marketing", label: "Marketing" },
    { value: "report", label: "Report" },
  ];

/* ════════════════════════════════════════════════════════════════════
   TEMPLATE CARD
════════════════════════════════════════════════════════════════════ */
const TemplateCard: React.FC<{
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
      {/* Delete button — top-right corner, only on hover */}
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

      {/* ── Thumbnail area ── */}
      <div
        style={{
          height: "100px",
          background: template.theme.surface,
          padding: "14px 14px 10px",
          position: "relative",
        }}
      >
        {/* Header row: accent bar + category pill */}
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

        {/* Metric bars mock — 3 columns, left accent line */}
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

        {/* Chart + sidebar mock */}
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

      {/* ── Card footer ── */}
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

/* ════════════════════════════════════════════════════════════════════
   SAVE MODAL  (shown as a nested modal on top of the gallery)
════════════════════════════════════════════════════════════════════ */
const SaveModal: React.FC<{
  defaultName: string;
  onSave: (name: string, category: TemplateSchema["category"]) => void;
  onClose: () => void;
}> = ({ defaultName, onSave, onClose }) => {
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
          fontFamily:
            "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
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

// Shown in My Templates tab when there are no saved templates yet
const EmptyState: React.FC<{ onSave: () => void }> = ({ onSave }) => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "48px 24px",
      textAlign: "center",
    }}
  >
    <div
      style={{
        width: "56px",
        height: "56px",
        borderRadius: "16px",
        background: T.accentLight,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "24px",
        marginBottom: "16px",
      }}
    >
      📁
    </div>
    <div
      style={{
        fontSize: "15px",
        fontWeight: 700,
        color: T.text,
        marginBottom: "6px",
      }}
    >
      No saved templates yet
    </div>
    <div
      style={{
        fontSize: "13px",
        color: T.textMuted,
        lineHeight: 1.6,
        maxWidth: "260px",
        marginBottom: "20px",
      }}
    >
      Build your layout on the canvas, then click{" "}
      <strong style={{ color: T.accent }}>"Save Current"</strong> to store it
      here.
    </div>
    <button
      onClick={onSave}
      style={{
        padding: "9px 20px",
        border: "none",
        borderRadius: T.r,
        background: T.accent,
        color: "#fff",
        fontSize: "13px",
        fontWeight: 600,
        cursor: "pointer",
        fontFamily: "inherit",
        boxShadow: "0 1px 4px rgba(79,70,229,0.35)",
      }}
    >
      Save Current Template
    </button>
  </div>
);

export const TemplateGallery: React.FC = () => {
  const {
    setShowTemplateGallery,
    loadTemplate,
    loadFromJson,
    savedTemplates,
    saveCurrentAsTemplate,
    deleteSavedTemplate,
    schema,
  } = useTemplateStore();

  const [tab, setTab] = useState<"presets" | "saved" | "import">("presets");
  const [jsonInput, setJsonInput] = useState("");
  const [jsonError, setJsonError] = useState("");
  const [jsonSuccess, setJsonSuccess] = useState("");
  const [showSaveModal, setShowSaveModal] = useState(false);
  const fileRef = React.useRef<HTMLInputElement>(null);

  const handleLoad = (t: TemplateSchema) => {
    loadTemplate(t);
    setShowTemplateGallery(false);
  };

  const handleImportJson = () => {
    setJsonError("");
    setJsonSuccess("");
    const result = loadFromJson(jsonInput);
    if (result instanceof Error) {
      setJsonError(result.message);
    } else {
      setJsonSuccess(
        `✓ Loaded "${result.name}" — ${result.pages.length} page(s)`,
      );
      setTimeout(() => setShowTemplateGallery(false), 800);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setJsonInput(ev.target?.result as string);
    reader.readAsText(file);
    e.target.value = "";
  };

  const tabs: { key: typeof tab; label: string; count?: number }[] = [
    { key: "presets", label: "Presets" },
    { key: "saved", label: "My Templates", count: savedTemplates.length },
    { key: "import", label: "Import JSON" },
  ];

  const ff = "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";

  return (
    <>
      {/* ── Backdrop ── */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 1000,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "rgba(0,0,0,0.45)",
          backdropFilter: "blur(4px)",
        }}
      >
        {/* ── Modal shell ── */}
        <div
          style={{
            width: "720px",
            maxHeight: "88vh",
            background: T.bg,
            borderRadius: "20px",
            boxShadow:
              "0 32px 80px rgba(0,0,0,0.22), 0 0 0 1px rgba(0,0,0,0.06)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            fontFamily: ff,
          }}
        >
          {/* ══ MODAL HEADER ══ */}
          <div
            style={{
              padding: "20px 24px 0",
              borderBottom: `1px solid ${T.border}`,
              flexShrink: 0,
            }}
          >
            {/* Title row */}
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
                  onClick={() => setShowSaveModal(true)}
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
                    fontFamily: ff,
                    whiteSpace: "nowrap",
                  }}
                >
                  <span style={{ fontSize: "13px" }}>💾</span> Save Current
                </button>

                {/* Close */}
                <button
                  onClick={() => setShowTemplateGallery(false)}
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

            {/* Tab strip */}
            <div style={{ display: "flex", gap: "0" }}>
              {tabs.map((t) => (
                <button
                  key={t.key}
                  onClick={() => setTab(t.key)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    padding: "9px 16px",
                    border: "none",
                    borderBottom: `2px solid ${tab === t.key ? T.accent : "transparent"}`,
                    background: "transparent",
                    fontSize: "13px",
                    fontWeight: tab === t.key ? 600 : 500,
                    color: tab === t.key ? T.accent : T.textMuted,
                    cursor: "pointer",
                    fontFamily: ff,
                    whiteSpace: "nowrap",
                    transition: "color 0.15s, border-color 0.15s",
                  }}
                >
                  {t.label}
                  {t.count !== undefined && (
                    <span
                      style={{
                        fontSize: "10px",
                        fontWeight: 700,
                        lineHeight: 1,
                        padding: "2px 6px",
                        borderRadius: "20px",
                        background: t.count > 0 ? T.accent : T.borderLight,
                        color: t.count > 0 ? "#fff" : T.textMuted,
                      }}
                    >
                      {t.count}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* ══ MODAL BODY ══ */}
          <div
            style={{
              flex: 1,
              overflowY: "auto",
              padding: "20px 24px 24px",
            }}
          >
            {/* ── PRESETS ── */}
            {tab === "presets" && (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: "14px",
                }}
              >
                {PRESET_TEMPLATES.map((t) => (
                  <TemplateCard key={t.id} template={t} onLoad={handleLoad} />
                ))}
              </div>
            )}

            {/* ── MY TEMPLATES ── */}
            {tab === "saved" &&
              (savedTemplates.length === 0 ? (
                <EmptyState onSave={() => setShowSaveModal(true)} />
              ) : (
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: "14px",
                  }}
                >
                  {savedTemplates.map((t) => (
                    <TemplateCard
                      key={t.id}
                      template={t}
                      onLoad={handleLoad}
                      onDelete={deleteSavedTemplate}
                    />
                  ))}
                </div>
              ))}

            {/* ── IMPORT JSON ── */}
            {tab === "import" && (
              <div style={{ maxWidth: "580px" }}>
                <p
                  style={{
                    margin: "0 0 12px",
                    fontSize: "13px",
                    color: T.textSub,
                    lineHeight: 1.6,
                  }}
                >
                  Paste your exported template JSON below, or upload a{" "}
                  <code
                    style={{
                      background: T.borderLight,
                      padding: "1px 6px",
                      borderRadius: "4px",
                      fontSize: "12px",
                      color: T.text,
                    }}
                  >
                    .json
                  </code>{" "}
                  file. Every block, color, chart and page will be restored
                  exactly.
                </p>

                <textarea
                  value={jsonInput}
                  onChange={(e) => {
                    setJsonInput(e.target.value);
                    setJsonError("");
                    setJsonSuccess("");
                  }}
                  placeholder={
                    '{\n  "id": "my-template",\n  "name": "My Template",\n  "version": "1.0",\n  ...\n}'
                  }
                  style={{
                    width: "100%",
                    height: "220px",
                    boxSizing: "border-box",
                    fontFamily: "monospace",
                    fontSize: "12px",
                    padding: "12px 14px",
                    border: `1.5px solid ${jsonError ? "#fca5a5" : T.border}`,
                    borderRadius: T.r,
                    resize: "vertical",
                    outline: "none",
                    color: T.text,
                    background: T.surface,
                    lineHeight: 1.6,
                    transition: "border-color 0.15s",
                  }}
                  onFocus={(e) => {
                    if (!jsonError) e.target.style.borderColor = T.accent;
                  }}
                  onBlur={(e) => {
                    if (!jsonError) e.target.style.borderColor = T.border;
                  }}
                />

                {jsonError && (
                  <div
                    style={{
                      marginTop: "8px",
                      padding: "9px 12px",
                      background: "#fef2f2",
                      border: "1px solid #fca5a5",
                      borderRadius: T.r,
                      fontSize: "12px",
                      color: "#dc2626",
                      display: "flex",
                      gap: "6px",
                      alignItems: "center",
                    }}
                  >
                    <span>⚠</span> {jsonError}
                  </div>
                )}
                {jsonSuccess && (
                  <div
                    style={{
                      marginTop: "8px",
                      padding: "9px 12px",
                      background: "#f0fdf4",
                      border: "1px solid #86efac",
                      borderRadius: T.r,
                      fontSize: "12px",
                      color: "#16a34a",
                      display: "flex",
                      gap: "6px",
                      alignItems: "center",
                    }}
                  >
                    {jsonSuccess}
                  </div>
                )}

                <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
                  <button
                    onClick={() => fileRef.current?.click()}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      padding: "8px 14px",
                      border: `1px solid ${T.border}`,
                      borderRadius: T.r,
                      background: T.bg,
                      fontSize: "13px",
                      color: T.text,
                      cursor: "pointer",
                      fontFamily: ff,
                      fontWeight: 500,
                      flexShrink: 0,
                    }}
                  >
                    📂 Upload File
                  </button>
                  <input
                    ref={fileRef}
                    type="file"
                    accept=".json"
                    onChange={handleFileUpload}
                    style={{ display: "none" }}
                  />
                  <button
                    onClick={handleImportJson}
                    disabled={!jsonInput.trim()}
                    style={{
                      flex: 1,
                      padding: "8px 0",
                      border: "none",
                      borderRadius: T.r,
                      fontSize: "13px",
                      fontWeight: 600,
                      cursor: jsonInput.trim() ? "pointer" : "not-allowed",
                      fontFamily: ff,
                      background: jsonInput.trim() ? T.accent : T.borderLight,
                      color: jsonInput.trim() ? "#fff" : T.textMuted,
                      boxShadow: jsonInput.trim()
                        ? "0 1px 4px rgba(79,70,229,0.3)"
                        : "none",
                      transition: "all 0.15s",
                    }}
                  >
                    Load Template
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Nested Save Modal ── */}
      {showSaveModal && (
        <SaveModal
          defaultName={schema.name}
          onSave={(name, category) => saveCurrentAsTemplate(name, category)}
          onClose={() => setShowSaveModal(false)}
        />
      )}
    </>
  );
};
