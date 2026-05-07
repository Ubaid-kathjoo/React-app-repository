import { T } from "./Tokens";

export const EmptyState: React.FC<{ onSave: () => void }> = ({ onSave }) => (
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
