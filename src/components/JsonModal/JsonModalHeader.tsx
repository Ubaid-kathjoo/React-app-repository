import { memo } from "react";
import { X, Code2, Upload, Copy, Check, Download } from "lucide-react";
import { JsonModalTab } from "../../hooks/useJsonModal";

interface JsonModalHeaderProps {
  tab: JsonModalTab;
  copied: boolean;
  onTabChange: (tab: JsonModalTab) => void;
  onCopy: () => void;
  onDownload: () => void;
  onClose: () => void;
}

export const JsonModalHeader = memo(
  ({
    tab,
    copied,
    onTabChange,
    onCopy,
    onDownload,
    onClose,
  }: JsonModalHeaderProps) => {
    return (
      <div
        style={{
          padding: "14px 20px",
          borderBottom: "1px solid #1e293b",
          display: "flex",
          alignItems: "center",
          gap: 12,
          background: "#0f172a",
          flexShrink: 0,
        }}
      >
        {/* ── Tab switcher ──────────────────────────────────────── */}
        <div
          style={{
            display: "flex",
            background: "#1e293b",
            borderRadius: 7,
            padding: 2,
            gap: 2,
          }}
        >
          <TabButton
            active={tab === "view"}
            icon={<Code2 size={13} />}
            label="View JSON"
            onClick={() => onTabChange("view")}
          />
          <TabButton
            active={tab === "import"}
            icon={<Upload size={13} />}
            label="Import JSON"
            onClick={() => onTabChange("import")}
          />
        </div>

        <div style={{ flex: 1 }} />

        {/* ── View tab actions ───────────────────────────────────── */}
        {tab === "view" && (
          <>
            <ActionButton
              onClick={onCopy}
              style={{
                background: copied ? "#064e3b" : "#1e293b",
                border: `1px solid ${copied ? "#065f46" : "#334155"}`,
                color: copied ? "#34d399" : "#94a3b8",
              }}
            >
              {copied ? (
                <>
                  <Check size={13} /> Copied!
                </>
              ) : (
                <>
                  <Copy size={13} /> Copy JSON
                </>
              )}
            </ActionButton>

            <ActionButton
              onClick={onDownload}
              style={{
                background: "#4f46e5",
                border: "none",
                color: "#ffffff",
              }}
            >
              <Download size={13} />
              Download .json
            </ActionButton>
          </>
        )}

        {/* ── Close ─────────────────────────────────────────────── */}
        <button
          onClick={onClose}
          style={{
            width: 28,
            height: 28,
            borderRadius: 6,
            border: "1px solid #334155",
            background: "#1e293b",
            cursor: "pointer",
            color: "#94a3b8",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <X size={15} />
        </button>
      </div>
    );
  },
);

JsonModalHeader.displayName = "JsonModalHeader";

// ── Sub-components ─────────────────────────────────────────────
const TabButton = ({
  active,
  icon,
  label,
  onClick,
}: {
  active: boolean;
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}) => (
  <button
    onClick={onClick}
    style={{
      display: "flex",
      alignItems: "center",
      gap: 5,
      padding: "5px 12px",
      fontSize: 12,
      fontWeight: 500,
      background: active ? "#4f46e5" : "transparent",
      border: "none",
      borderRadius: 5,
      color: active ? "#ffffff" : "#94a3b8",
      cursor: "pointer",
      whiteSpace: "nowrap",
    }}
  >
    {icon}
    {label}
  </button>
);

const ActionButton = ({
  onClick,
  style,
  children,
}: {
  onClick: () => void;
  style: React.CSSProperties;
  children: React.ReactNode;
}) => (
  <button
    onClick={onClick}
    style={{
      display: "flex",
      alignItems: "center",
      gap: 6,
      padding: "7px 14px",
      borderRadius: 7,
      fontSize: 13,
      fontWeight: 500,
      cursor: "pointer",
      whiteSpace: "nowrap",
      ...style,
    }}
  >
    {children}
  </button>
);
