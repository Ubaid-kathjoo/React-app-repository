import { memo } from "react";
import { TemplateSchema } from "../../types/template";
import { FileText, Layers, LayoutGrid, Tag, GitBranch } from "lucide-react";

interface JsonModalInfoBarProps {
  schema: TemplateSchema;
}

export const JsonModalInfoBar = memo(({ schema }: JsonModalInfoBarProps) => {
  const totalBlocks = schema.pages.reduce(
    (sum, page) => sum + page.blocks.length,
    0,
  );

  const stats = [
    { icon: <FileText size={11} />, label: "Template", value: schema.name },
    { icon: <Layers size={11} />, label: "Pages", value: schema.pages.length },
    { icon: <LayoutGrid size={11} />, label: "Blocks", value: totalBlocks },
    { icon: <Tag size={11} />, label: "Category", value: schema.category },
    { icon: <GitBranch size={11} />, label: "Version", value: schema.version },
  ];

  return (
    <div
      style={{
        padding: "8px 20px",
        background: "#0f172a",
        borderBottom: "1px solid #1e293b",
        display: "flex",
        gap: 20,
        flexShrink: 0,
        flexWrap: "wrap",
      }}
    >
      {stats.map(({ icon, label, value }) => (
        <div
          key={label}
          style={{ display: "flex", alignItems: "center", gap: 5 }}
        >
          <span style={{ color: "#475569" }}>{icon}</span>
          <span
            style={{
              fontSize: 10,
              color: "#475569",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            {label}:
          </span>
          <span style={{ fontSize: 11, fontWeight: 600, color: "#94a3b8" }}>
            {value}
          </span>
        </div>
      ))}
    </div>
  );
});

JsonModalInfoBar.displayName = "JsonModalInfoBar";
