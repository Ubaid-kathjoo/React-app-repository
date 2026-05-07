import React from "react";
import { TemplateSchema } from "../../types/template";
import { TemplateCard } from "./TemplateCard";
import { EmptyState } from "./EmptyState";

interface SavedGridProps {
  templates: TemplateSchema[];
  onLoad: (t: TemplateSchema) => void;
  onDelete: (id: string) => void;
  onSaveClick: () => void;
}

export const SavedGrid: React.FC<SavedGridProps> = ({
  templates,
  onLoad,
  onDelete,
  onSaveClick,
}) => {
  if (templates.length === 0) {
    return <EmptyState onSave={onSaveClick} />;
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "14px",
      }}
    >
      {templates.map((t) => (
        <TemplateCard
          key={t.id}
          template={t}
          onLoad={onLoad}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};
