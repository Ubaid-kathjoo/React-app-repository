import { useState } from "react";
import { TemplateSchema } from "../../types/template";
import { useTemplateStore } from "../../store/templateStore";
import styles from "./template-picker.module.css";
const TemplateCard = ({
  template,
  accentColor,
  onSelect,
}: {
  template: TemplateSchema;
  accentColor: string;
  onSelect: () => void;
}) => {
  const [hovered, setHovered] = useState(false);
  const totalBlocks = template.pages.reduce((n, p) => n + p.blocks.length, 0);
  const { userRole } = useTemplateStore((s) => ({ userRole: s.userRole }));
  const isSuperAdmin = userRole === "superadmin";

  return (
    <button
      className={styles["ttp-card"]}
      onClick={onSelect}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        border: `1px solid ${hovered ? "#4a4780" : "#2c2a45"}`,
        background: "#1c1a2e",
        boxShadow: hovered ? "0 12px 40px rgba(108,92,231,0.15)" : "none",
      }}
    >
      {/* Preview thumbnail */}
      <div
        style={{
          height: 130,
          position: "relative",
          padding: 16,
          display: "flex",
          flexDirection: "column",
          gap: 7,
          backgroundColor: template.theme.surface,
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            height: 9,
            width: "60%",
            borderRadius: 4,
            backgroundColor: template.theme.primary,
            opacity: 0.95,
          }}
        />
        <div
          style={{
            height: 5,
            width: "38%",
            borderRadius: 4,
            backgroundColor: template.theme.secondary,
            opacity: 0.6,
          }}
        />
        <div
          style={{
            height: 22,
            width: "100%",
            borderRadius: 6,
            backgroundColor: template.theme.border,
            marginTop: 1,
          }}
        />
        <div style={{ display: "flex", gap: 6 }}>
          {[0.5, 0.78, 0.6].map((op, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                height: 28,
                borderRadius: 6,
                backgroundColor: template.theme.primary,
                opacity: op,
              }}
            />
          ))}
        </div>

        {/* Category pill */}
        <span
          style={{
            position: "absolute",
            bottom: 11,
            left: 13,
            fontSize: 10,
            fontWeight: 600,
            padding: "3px 9px",
            borderRadius: 20,
            textTransform: "capitalize",
            letterSpacing: "0.3px",
            background: `${accentColor}22`,
            color: accentColor,
            border: `1px solid ${accentColor}44`,
          }}
        >
          {template.category}
        </span>

        {/* Editable badge — non-superadmin */}
        {!isSuperAdmin && (
          <span
            style={{
              position: "absolute",
              top: 11,
              right: 13,
              fontSize: 9,
              fontWeight: 600,
              padding: "2px 7px",
              borderRadius: 20,
              background: "#34d39922",
              color: "#34d399",
              border: "1px solid #34d39944",
            }}
          >
            editable
          </span>
        )}
      </div>

      <div
        style={{ padding: "14px 16px 16px", borderTop: "1px solid #24223a" }}
      >
        <p
          style={{
            color: "#eae8ff",
            fontSize: 14,
            fontWeight: 600,
            margin: 0,
            /* prevent long names from breaking layout */
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {template.name}
        </p>
        <p
          style={{
            color: "#7b78a0",
            fontSize: 11,
            marginTop: 3,
            marginBottom: 0,
          }}
        >
          {template.pages.length}{" "}
          {template.templateType === "ppt" ? "slides" : "pages"} · {totalBlocks}{" "}
          blocks
        </p>
        <div
          style={{
            marginTop: 12,
            padding: "8px 0",
            borderRadius: 9,
            fontSize: 12,
            fontWeight: 600,
            color: "#fff",
            textAlign: "center",
            letterSpacing: "0.2px",
            backgroundColor: accentColor,
            opacity: hovered ? 1 : 0,
            transition: "opacity 0.15s",
          }}
        >
          {isSuperAdmin ? "→ Edit template" : "→ Use template"}
        </div>
      </div>
    </button>
  );
};

export default TemplateCard;
