import { useRef, useState } from "react";
import { useTemplateStore } from "../../store/templateStore";
import { TemplateSchema } from "../../types/template";

const CATEGORY_OPTIONS: { value: TemplateSchema["category"]; label: string }[] =
  [
    { value: "custom", label: "Custom" },
    { value: "sales", label: "Sales" },
    { value: "finance", label: "Finance" },
    { value: "marketing", label: "Marketing" },
    { value: "report", label: "Report" },
  ];

const T = {
  // heights
  toolbarH: "40px",
  btnH: "28px",

  // colours
  bg: "#ffffff",
  border: "#e5e7eb", // slate-200
  groupBg: "#f3f4f6", // slate-100
  groupHover: "#e5e7eb",
  text: "#374151", // slate-700
  textMuted: "#9ca3af", // slate-400
  textDisabled: "#d1d5db", // slate-300
  accent: "#4f46e5", // indigo-600
  accentBg: "#eef2ff", // indigo-50
  danger: "#ef4444",
  dangerBg: "#fef2f2",

  // radius
  r: "6px",
  rLg: "8px",
};

const IconUndo = () => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M3 9h13a5 5 0 0 1 0 10H7" />
    <polyline points="3 5 3 9 7 9" />
  </svg>
);
const IconRedo = () => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ transform: "scaleX(-1)" }}
  >
    <path d="M3 9h13a5 5 0 0 1 0 10H7" />
    <polyline points="3 5 3 9 7 9" />
  </svg>
);
const IconCopy = () => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="9" y="9" width="13" height="13" rx="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
);
const IconDup = () => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="1" y="7" width="13" height="13" rx="2" />
    <path d="M7 1h13a2 2 0 0 1 2 2v13" />
  </svg>
);
const IconTrash = () => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14H6L5 6" />
    <path d="M10 11v6M14 11v6" />
    <path d="M9 6V4h6v2" />
  </svg>
);
const IconUp = () => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
  >
    <path d="M12 19V5M5 12l7-7 7 7" />
  </svg>
);
const IconDown = () => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
  >
    <path d="M12 5v14M5 12l7 7 7-7" />
  </svg>
);
const IconPaste = () => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
    <rect x="8" y="2" width="8" height="4" rx="1" />
  </svg>
);

/* ── Separator ───────────────────────────────────────────────────── */
const Sep = () => (
  <div
    style={{
      width: "1px",
      height: "18px",
      background: T.border,
      flexShrink: 0,
      margin: "0 4px",
    }}
  />
);

/* ── Grouped button segment ──────────────────────────────────────── */
const Group = ({ children }: { children: React.ReactNode }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      background: T.groupBg,
      borderRadius: T.r,
      padding: "2px",
      gap: "1px",
      flexShrink: 0,
    }}
  >
    {children}
  </div>
);

/* ── Button inside a Group ───────────────────────────────────────── */
const GBtn = ({
  onClick,
  title,
  disabled = false,
  danger = false,
  children,
}: {
  onClick: () => void;
  title?: string;
  disabled?: boolean;
  danger?: boolean;
  children: React.ReactNode;
}) => {
  const [hov, setHov] = useState(false);
  return (
    <button
      onClick={onClick}
      title={title}
      disabled={disabled}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "4px",
        height: "24px",
        padding: "0 8px",
        border: "none",
        borderRadius: "4px",
        cursor: disabled ? "not-allowed" : "pointer",
        fontSize: "12px",
        fontWeight: 500,
        whiteSpace: "nowrap",
        fontFamily: "inherit",
        background:
          hov && !disabled ? (danger ? T.dangerBg : "#ffffff") : "transparent",
        color: disabled ? T.textDisabled : danger ? T.danger : T.text,
        boxShadow:
          hov && !disabled && !danger ? "0 1px 3px rgba(0,0,0,0.08)" : "none",
        transition: "all 0.1s",
      }}
    >
      {children}
    </button>
  );
};

/* ── Quick Save Popover ──────────────────────────────────────────── */
const QuickSavePopover: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { schema, saveCurrentAsTemplate, setShowTemplateGallery } =
    useTemplateStore();
  const [name, setName] = useState(schema.name);
  const [category, setCategory] =
    useState<TemplateSchema["category"]>("custom");
  const [saved, setSaved] = useState(false);

  return (
    <div
      style={{ position: "fixed", inset: 0, zIndex: 1500 }}
      onClick={onClose}
    >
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
          <div
            style={{
              padding: "16px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <div>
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
                Template Name
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{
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
                }}
                onFocus={(e) => (e.target.style.borderColor = T.accent)}
                onBlur={(e) => (e.target.style.borderColor = T.border)}
              />
            </div>

            <div>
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
                Category
              </label>
              <select
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as TemplateSchema["category"])
                }
                style={{
                  width: "100%",
                  padding: "7px 10px",
                  border: `1px solid ${T.border}`,
                  borderRadius: "6px",
                  fontSize: "13px",
                  color: T.text,
                  background: "#fafafa",
                  fontFamily: "inherit",
                  cursor: "pointer",
                  outline: "none",
                  boxSizing: "border-box",
                }}
              >
                {CATEGORY_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ display: "flex", gap: "8px" }}>
              <button
                onClick={() => {
                  setShowTemplateGallery(true);
                  onClose();
                }}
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
                onClick={() => {
                  saveCurrentAsTemplate(name, category);
                  setSaved(true);
                  setTimeout(onClose, 900);
                }}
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
};

/* ═══════════════════════════════════════════════════════════════════
   MAIN TOOLBAR
═══════════════════════════════════════════════════════════════════ */
export const Toolbar: React.FC = () => {
  const [showSavePopover, setShowSavePopover] = useState(false);
  const {
    schema,
    updateTemplateName,
    selectedBlock,
    undo,
    redo,
    historyIndex,
    history,
    deleteBlock,
    duplicateBlock,
    copyBlock,
    pasteBlock,
    clipboard,
    bringForward,
    sendBackward,
    setShowJson,
    setShowTemplateGallery,
    zoom,
    setZoom,
    currentPage,
    updatePageSettings,
  } = useTemplateStore();

  const nameRef = useRef<HTMLInputElement>(null);
  const block = selectedBlock();
  const page = currentPage();

  return (
    <div
      style={{
        height: T.toolbarH,
        flexShrink: 0,
        display: "flex",
        alignItems: "center",
        gap: "6px",
        padding: "0 12px",
        background: T.bg,
        borderBottom: `1px solid ${T.border}`,
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        overflowX: "auto",
        overflowY: "hidden",
      }}
    >
      {/* ── Template name ── */}
      <input
        ref={nameRef}
        defaultValue={schema.name}
        onKeyDown={(e) => {
          if (e.key === "Enter") nameRef.current?.blur();
        }}
        style={{
          border: "none",
          outline: "none",
          fontSize: "13px",
          fontWeight: 600,
          color: "#111827",
          background: "transparent",
          width: "140px",
          minWidth: 0,
          fontFamily: "inherit",
          padding: "4px 6px",
          borderRadius: "4px",
          flexShrink: 0,
        }}
        onFocus={(e) => (e.currentTarget.style.background = T.groupBg)}
        onBlur={(e) => {
          updateTemplateName(e.target.value);
          e.currentTarget.style.background = "transparent";
        }}
      />

      <Sep />

      {/* ── Undo / Redo ── */}
      <Group>
        <GBtn onClick={undo} title="Undo (Ctrl+Z)" disabled={historyIndex <= 0}>
          <IconUndo /> Undo
        </GBtn>
        <GBtn
          onClick={redo}
          title="Redo (Ctrl+Y)"
          disabled={historyIndex >= history.length - 1}
        >
          <IconRedo /> Redo
        </GBtn>
      </Group>

      {/* ── Block actions (only when block selected) ── */}
      {block && (
        <>
          <Sep />
          <Group>
            <GBtn onClick={() => copyBlock(block.id)} title="Copy (Ctrl+C)">
              <IconCopy /> Copy
            </GBtn>
            <GBtn
              onClick={() => duplicateBlock(block.id)}
              title="Duplicate (Ctrl+D)"
            >
              <IconDup /> Dup
            </GBtn>
            <GBtn
              onClick={() => deleteBlock(block.id)}
              title="Delete (Del)"
              danger
            >
              <IconTrash /> Delete
            </GBtn>
          </Group>
          <Sep />
          <Group>
            <GBtn onClick={() => bringForward(block.id)} title="Bring Forward">
              <IconUp /> Forward
            </GBtn>
            <GBtn onClick={() => sendBackward(block.id)} title="Send Backward">
              <IconDown /> Backward
            </GBtn>
          </Group>
        </>
      )}

      {/* ── Paste ── */}
      {clipboard && (
        <>
          <Sep />
          <Group>
            <GBtn onClick={pasteBlock} title="Paste (Ctrl+V)">
              <IconPaste /> Paste
            </GBtn>
          </Group>
        </>
      )}

      {/* ── Spacer ── */}
      <div style={{ flex: 1 }} />

      {/* ── Page bg + Zoom — one unified control group ── */}
      <Group>
        {/* Page background */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            padding: "0 8px",
            height: "24px",
          }}
        >
          <span
            style={{ fontSize: "11px", color: T.textMuted, fontWeight: 500 }}
          >
            Bg
          </span>
          <input
            type="color"
            value={page?.settings?.backgroundColor || "#ffffff"}
            onChange={(e) =>
              updatePageSettings(page!.id, { backgroundColor: e.target.value })
            }
            title="Page background"
            style={{
              width: "20px",
              height: "20px",
              border: `1px solid ${T.border}`,
              borderRadius: "4px",
              padding: "1px",
              cursor: "pointer",
              background: "none",
            }}
          />
        </div>

        {/* Divider */}
        <div
          style={{
            width: "1px",
            height: "16px",
            background: T.border,
            flexShrink: 0,
          }}
        />

        {/* Zoom */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0",
            height: "24px",
          }}
        >
          <button
            onClick={() =>
              setZoom(Math.max(0.4, parseFloat((zoom - 0.1).toFixed(1))))
            }
            title="Zoom out"
            style={{
              width: "24px",
              height: "24px",
              border: "none",
              background: "transparent",
              cursor: "pointer",
              fontSize: "14px",
              color: T.text,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "4px",
              fontFamily: "inherit",
            }}
          >
            −
          </button>
          <span
            style={{
              fontSize: "11px",
              color: T.text,
              fontWeight: 500,
              width: "36px",
              textAlign: "center",
              userSelect: "none",
            }}
          >
            {Math.round(zoom * 100)}%
          </span>
          <button
            onClick={() =>
              setZoom(Math.min(2, parseFloat((zoom + 0.1).toFixed(1))))
            }
            title="Zoom in"
            style={{
              width: "24px",
              height: "24px",
              border: "none",
              background: "transparent",
              cursor: "pointer",
              fontSize: "14px",
              color: T.text,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "4px",
              fontFamily: "inherit",
            }}
          >
            +
          </button>
          <button
            onClick={() => setZoom(1)}
            title="Reset zoom"
            style={{
              height: "24px",
              padding: "0 6px",
              border: "none",
              background: "transparent",
              cursor: "pointer",
              fontSize: "11px",
              color: T.textMuted,
              fontWeight: 500,
              borderRadius: "4px",
              fontFamily: "inherit",
            }}
          >
            Fit
          </button>
        </div>
      </Group>

      <Sep />

      {/* ── Gallery button ── */}
      <button
        onClick={() => setShowTemplateGallery(true)}
        title="Open Template Gallery"
        style={{
          height: "28px",
          padding: "0 12px",
          border: `1px solid ${T.border}`,
          borderRadius: T.r,
          background: "#fff",
          fontSize: "12px",
          fontWeight: 500,
          color: T.text,
          cursor: "pointer",
          fontFamily: "inherit",
          whiteSpace: "nowrap",
          flexShrink: 0,
        }}
      >
        Gallery
      </button>

      {/* ── Save button — primary action ── */}
      <button
        onClick={() => setShowSavePopover(true)}
        style={{
          height: "28px",
          padding: "0 14px",
          border: "none",
          borderRadius: T.r,
          background: T.accent,
          fontSize: "12px",
          fontWeight: 600,
          color: "#fff",
          cursor: "pointer",
          fontFamily: "inherit",
          whiteSpace: "nowrap",
          flexShrink: 0,
          boxShadow: "0 1px 3px rgba(79,70,229,0.35)",
        }}
      >
        Save
      </button>

      {/* ── JSON button ── */}
      <button
        onClick={() => setShowJson(true)}
        title="Export / View JSON"
        style={{
          height: "28px",
          padding: "0 12px",
          border: `1px solid ${T.border}`,
          borderRadius: T.r,
          background: T.accentBg,
          fontSize: "12px",
          fontWeight: 500,
          color: T.accent,
          cursor: "pointer",
          fontFamily: "inherit",
          whiteSpace: "nowrap",
          flexShrink: 0,
        }}
      >
        {"{ } JSON"}
      </button>

      {showSavePopover && (
        <QuickSavePopover onClose={() => setShowSavePopover(false)} />
      )}
    </div>
  );
};
