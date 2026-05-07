import { memo, useState } from "react";
import { T, CATEGORY_OPTIONS } from "./Toolbartheme";
import { useTemplateStore } from "../../store/templateStore";
import type { TemplateSchema } from "../../types/template";

interface QuickSavePopoverProps {
  onClose: () => void;
}

const FieldLabel = ({ children }: { children: React.ReactNode }) => (
  <label
    style={{
      display: "block",
      fontSize: "11px",
      fontWeight: 600,
      color: T.textMuted,
      textTransform: "uppercase",
      letterSpacing: "0.06em",
      marginBottom: "6px",
    }}
  >
    {children}
  </label>
);

const sharedInputStyle: React.CSSProperties = {
  width: "100%",
  padding: "7px 10px",
  border: `1px solid ${T.border}`,
  borderRadius: "6px",
  fontSize: "13px",
  color: T.text,
  outline: "none",
  fontFamily: "inherit",
  boxSizing: "border-box",
  background: "#fafafa",
};

export const QuickSavePopover = memo(({ onClose }: QuickSavePopoverProps) => {
  const { schema, saveCurrentAsTemplate, setShowTemplateGallery } =
    useTemplateStore();

  const [name, setName] = useState(schema.name);
  const [category, setCategory] =
    useState<TemplateSchema["category"]>("custom");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    saveCurrentAsTemplate(name, category);
    setSaved(true);
    setTimeout(onClose, 900);
  };

  const handleOpenGallery = () => {
    setShowTemplateGallery(true);
    onClose();
  };

  return (
    // Backdrop
    <div
      style={{ position: "fixed", inset: 0, zIndex: 1500 }}
      onClick={onClose}
    >
      {/* Panel */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: "absolute",
          top: "48px",
          right: "72px",
          width: "260px",
          background: "#fff",
          border: `1px solid ${T.border}`,
          borderRadius: "12px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
          overflow: "hidden",
          fontFamily: "inherit",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "12px 16px",
            borderBottom: `1px solid ${T.border}`,
            fontSize: "13px",
            fontWeight: 600,
            color: T.text,
          }}
        >
          Save as Template
        </div>

        {saved ? (
          // Success state
          <div
            style={{
              padding: "24px 16px",
              textAlign: "center",
              fontSize: "13px",
              color: "#059669",
              fontWeight: 500,
            }}
          >
            ✓ Saved to My Templates!
          </div>
        ) : (
          // Form state
          <div
            style={{
              padding: "16px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            {/* Name field */}
            <div>
              <FieldLabel>Template Name</FieldLabel>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={sharedInputStyle}
                onFocus={(e) => (e.target.style.borderColor = T.accent)}
                onBlur={(e) => (e.target.style.borderColor = T.border)}
              />
            </div>

            {/* Category field */}
            <div>
              <FieldLabel>Category</FieldLabel>
              <select
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as TemplateSchema["category"])
                }
                style={{ ...sharedInputStyle, cursor: "pointer" }}
              >
                {CATEGORY_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Action buttons */}
            <div style={{ display: "flex", gap: "8px" }}>
              <button
                onClick={handleOpenGallery}
                style={{
                  flex: 1,
                  padding: "7px 0",
                  border: `1px solid ${T.border}`,
                  borderRadius: "6px",
                  background: "#fff",
                  fontSize: "12px",
                  color: T.text,
                  cursor: "pointer",
                  fontFamily: "inherit",
                  fontWeight: 500,
                }}
              >
                Open Gallery
              </button>
              <button
                onClick={handleSave}
                disabled={!name.trim()}
                style={{
                  flex: 1,
                  padding: "7px 0",
                  border: "none",
                  borderRadius: "6px",
                  fontSize: "12px",
                  fontWeight: 600,
                  cursor: name.trim() ? "pointer" : "not-allowed",
                  fontFamily: "inherit",
                  background: name.trim() ? T.accent : "#f1f5f9",
                  color: name.trim() ? "#fff" : T.textMuted,
                  transition: "background 0.15s",
                }}
              >
                Save
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
});
QuickSavePopover.displayName = "QuickSavePopover";
