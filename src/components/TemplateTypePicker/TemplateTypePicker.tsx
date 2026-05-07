import { useState } from "react";
import { TemplateType } from "../../types/template";
import { useTemplateStore } from "../../store/templateStore";
import {
  CANVAS_DIMENSIONS,
  TEMPLATES_BY_TYPE,
  makeBlankSchema,
} from "../../utils/templateDefaults";
import BlankCard from "./BlankCard";
import TemplateCard from "./TemplateCard";
import styles from "./template-picker.module.css";

const TABS: { type: TemplateType; label: string; color: string }[] = [
  { type: "pdf", label: "PDF", color: "#e05c7a" },
  { type: "ppt", label: "PowerPoint", color: "#f0a040" },
  { type: "powerbi", label: "Power BI", color: "#4ea8f0" },
];

const CARD_WIDTH = 200;

export const TemplateTypePicker = () => {
  const { loadTemplate, userRole, savedTemplates } = useTemplateStore((s) => ({
    loadTemplate: s.loadTemplate,
    userRole: s.userRole,
    savedTemplates: s.savedTemplates,
  }));

  const isSuperAdmin = userRole === "superadmin";
  const [active, setActive] = useState<TemplateType>("pdf");
  const activeColor = TABS.find((t) => t.type === active)!.color;

  const presetTemplates = TEMPLATES_BY_TYPE[active] ?? [];
  const userSavedForType = savedTemplates.filter(
    (t) => t.templateType === active,
  );
  const allTemplates = [...presetTemplates, ...userSavedForType];

  return (
    <>
      <div className={styles["ttp-root"]}>
        {/* Background blobs */}
        {[
          { size: 420, color: "#6c5ce7", top: -100, left: -80 },
          { size: 340, color: "#0984e3", bottom: -80, right: -60 },
          { size: 260, color: "#fd79a8", top: "60%", left: "55%" },
        ].map((b, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              borderRadius: "50%",
              width: b.size,
              height: b.size,
              background: b.color,
              filter: "blur(80px)",
              opacity: 0.18,
              pointerEvents: "none",
              top: (b as any).top,
              left: (b as any).left,
              bottom: (b as any).bottom,
              right: (b as any).right,
            }}
          />
        ))}

        {/* Header */}
        <div
          style={{
            textAlign: "center",
            position: "relative",
            zIndex: 1,
            maxWidth: 560,
            width: "100%",
          }}
        >
          {/* Role badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              background: "#1e1a30",
              border: "1px solid #2e2a48",
              borderRadius: 20,
              padding: "4px 12px",
              marginBottom: 14,
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: isSuperAdmin ? "#a78bfa" : "#34d399",
                display: "inline-block",
                flexShrink: 0,
              }}
            />
            <span
              style={{
                fontSize: 11,
                color: isSuperAdmin ? "#a78bfa" : "#34d399",
                letterSpacing: "0.06em",
                fontWeight: 600,
                whiteSpace: "nowrap",
              }}
            >
              {isSuperAdmin
                ? "SUPER ADMIN"
                : userRole === "tenant_admin"
                  ? "TENANT ADMIN"
                  : "NORMAL USER"}
            </span>
          </div>

          <h1
            style={{
              fontSize: "clamp(22px, 4vw, 32px)",
              fontWeight: 700,
              color: "#f0eeff",
              letterSpacing: "-0.7px",
              margin: 0,
            }}
          >
            {isSuperAdmin ? "Create a template" : "Choose a template"}
          </h1>
          <p
            style={{
              fontSize: 13,
              color: "#7b78a0",
              marginTop: 6,
              marginBottom: 0,
            }}
          >
            {isSuperAdmin
              ? "Start blank or pick a preset to customise"
              : "Select a type, then pick a template to get started"}
          </p>
        </div>

        {/* Type tabs */}
        <div className={styles["ttp-tabs"]}>
          {TABS.map(({ type, label, color }) => {
            const isActive = active === type;
            const dims = CANVAS_DIMENSIONS[type];
            return (
              <button
                key={type}
                className={styles["ttp-tab-btn"]}
                onClick={() => setActive(type)}
                style={{
                  background: isActive ? `${color}22` : "transparent",
                  color: isActive ? color : "#6a6888",
                }}
              >
                <span
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    background: color,
                    opacity: isActive ? 1 : 0.3,
                    flexShrink: 0,
                    display: "inline-block",
                  }}
                />
                {label}
                <span style={{ fontSize: 11, opacity: 0.4, fontWeight: 400 }}>
                  {dims.width}×{dims.height}
                </span>
              </button>
            );
          })}
        </div>

        {/* Template grid — uses CSS Grid auto-fill so cards wrap naturally */}
        <div
          className={styles["ttp-grid"]}
          style={{ "--card-width": "240px" } as React.CSSProperties}
        >
          {/* Blank canvas card — SuperAdmin only */}
          {isSuperAdmin && (
            <BlankCard
              color={activeColor}
              onSelect={() => loadTemplate(makeBlankSchema(active))}
            />
          )}

          {/* Preset + saved templates — all roles */}
          {allTemplates.map((tpl) => (
            <TemplateCard
              key={tpl.id}
              template={tpl}
              accentColor={activeColor}
              onSelect={() => loadTemplate(tpl)}
            />
          ))}

          {/* Empty state when no templates exist */}
          {!isSuperAdmin && allTemplates.length === 0 && (
            <div
              className={styles["ttp-empty-state"]}
              style={{
                gridColumn: "1 / -1",
                textAlign: "center",
                padding: "48px 0",
                color: "#4a4770",
                fontSize: 13,
              }}
            >
              No templates available for this type yet.
            </div>
          )}
        </div>
      </div>
    </>
  );
};
