import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { useTemplateStore } from "../../store/templateStore";
import { PAGE_SIZES } from "../../utils/templateDefaults";
import { PageSizeKey } from "../../types/template";

export const PageSizePicker = () => {
  const schema = useTemplateStore((s) => s.schema);
  const changePageSize = useTemplateStore((s) => s.changePageSize);
  const currentPageSize = useTemplateStore((s) => s.currentPageSize);
  const [open, setOpen] = useState(false);
  const [dropdownPos, setDropdownPos] = useState({ top: 0, left: 0 });
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null); // ← ref on dropdown

  if (!schema) return null;

  const sizes = PAGE_SIZES[schema.templateType];
  const current = currentPageSize();

  const handleOpen = () => {
    if (triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      setDropdownPos({
        top: rect.bottom + 6,
        left: rect.left,
      });
    }
    setOpen((v) => !v);
  };

  // Outside click — check BOTH trigger and dropdown refs
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      const target = e.target as Node;
      const insideTrigger = triggerRef.current?.contains(target);
      const insideDropdown = dropdownRef.current?.contains(target);
      // Only close if click is outside BOTH
      if (!insideTrigger && !insideDropdown) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handler = () => setOpen(false);
    window.addEventListener("scroll", handler, true);
    return () => window.removeEventListener("scroll", handler, true);
  }, [open]);

  const handleSelect = (key: PageSizeKey) => {
    changePageSize(key);
    setOpen(false);
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={handleOpen}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          padding: "5px 10px",
          borderRadius: 6,
          border: "1px solid #e2e8f0",
          background: open ? "#f1f5f9" : "#ffffff",
          cursor: "pointer",
          fontSize: 13,
          color: "#374151",
          fontWeight: 500,
          whiteSpace: "nowrap",
          userSelect: "none",
          flexShrink: 0,
        }}
      >
        <SizePreviewIcon width={current.width} height={current.height} />
        <span>{current.label}</span>
        <span style={{ color: "#9ca3af", fontSize: 11 }}>
          {current.width}×{current.height}
        </span>
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          style={{
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.15s ease",
            color: "#6b7280",
          }}
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {open &&
        createPortal(
          <div
            ref={dropdownRef} // ← ref here, NO onMouseDown stopPropagation
            style={{
              position: "fixed",
              top: dropdownPos.top,
              left: dropdownPos.left,
              zIndex: 99999,
              background: "#ffffff",
              border: "1px solid #e2e8f0",
              borderRadius: 10,
              boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
              minWidth: 250,
              overflow: "hidden",
            }}
          >
            {/* Header */}
            <div
              style={{
                padding: "8px 12px",
                fontSize: 11,
                fontWeight: 600,
                color: "#9ca3af",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                borderBottom: "1px solid #f1f5f9",
                background: "#fafafa",
              }}
            >
              {schema.templateType === "pdf"
                ? "Paper Size"
                : schema.templateType === "ppt"
                  ? "Slide Size"
                  : "Dashboard Size"}
            </div>

            {/* Options */}
            {sizes.map((size) => {
              const isActive = size.key === schema.pageSizeKey;
              return (
                <button
                  key={size.key}
                  type="button"
                  onClick={() => handleSelect(size.key)} // ← clicks now reach here
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: "100%",
                    padding: "9px 12px",
                    border: "none",
                    borderLeft: isActive
                      ? "3px solid #0284c7"
                      : "3px solid transparent",
                    background: isActive ? "#f0f9ff" : "transparent",
                    cursor: "pointer",
                    textAlign: "left",
                    transition: "background 0.1s",
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive)
                      (e.currentTarget as HTMLButtonElement).style.background =
                        "#f8fafc";
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive)
                      (e.currentTarget as HTMLButtonElement).style.background =
                        "transparent";
                  }}
                >
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 10 }}
                  >
                    <SizePreviewIcon width={size.width} height={size.height} />
                    <span
                      style={{
                        fontSize: 13,
                        fontWeight: isActive ? 600 : 400,
                        color: isActive ? "#0284c7" : "#374151",
                      }}
                    >
                      {size.label}
                    </span>
                  </div>
                  <span style={{ fontSize: 11, color: "#9ca3af" }}>
                    {size.width}×{size.height}
                  </span>
                </button>
              );
            })}
          </div>,
          document.body,
        )}
    </>
  );
};

// ── Size preview icon ──────────────────────────────────────────
const SizePreviewIcon = ({
  width,
  height,
}: {
  width: number;
  height: number;
}) => {
  const MAX = 18;
  const isPortrait = height >= width;
  const pw = isPortrait ? Math.round(MAX * (width / height)) : MAX;
  const ph = isPortrait ? MAX : Math.round(MAX * (height / width));

  return (
    <div
      style={{
        width: pw,
        height: ph,
        border: "1.5px solid #94a3b8",
        borderRadius: 2,
        flexShrink: 0,
        background: "#f8fafc",
      }}
    />
  );
};
