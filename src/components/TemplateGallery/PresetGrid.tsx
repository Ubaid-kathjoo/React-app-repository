import React from "react";
import { TemplateSchema } from "../../types/template";
import { PRESET_TEMPLATES } from "../../utils/templateDefaults";
import { TemplateCard } from "./TemplateCard";

interface PresetGridProps {
  onLoad: (t: TemplateSchema) => void;
}

export const PresetGrid: React.FC<PresetGridProps> = ({ onLoad }) => {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "14px",
      }}
    >
      {PRESET_TEMPLATES.map((t) => (
        <TemplateCard key={t.id} template={t} onLoad={onLoad} />
      ))}
    </div>
  );
};
