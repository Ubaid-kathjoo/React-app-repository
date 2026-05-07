import { memo, useState, useCallback } from "react";
import { Plus } from "lucide-react";
import { S } from "./Sidebartheme";
import { SectionLabel } from "./Sectionlabel";
import { PageRow } from "./Pagerow";

interface Page {
  id: string;
  name: string;
}

interface PagesPanelProps {
  pages: Page[];
  currentPageIndex: number;
  onSelectPage: (index: number) => void;
  onAddPage: () => void;
  onDeletePage: (id: string) => void;
  onRenamePage: (id: string, name: string) => void;
}

export const PagesPanel = memo(
  ({
    pages,
    currentPageIndex,
    onSelectPage,
    onAddPage,
    onDeletePage,
    onRenamePage,
  }: PagesPanelProps) => {
    const [editingPageId, setEditingPageId] = useState<string | null>(null);
    const [editName, setEditName] = useState("");

    const startEdit = useCallback((id: string, currentName: string) => {
      setEditingPageId(id);
      setEditName(currentName);
    }, []);

    const commitEdit = useCallback(
      (id: string, fallback: string) => {
        onRenamePage(id, editName.trim() || fallback);
        setEditingPageId(null);
      },
      [editName, onRenamePage],
    );

    return (
      <div style={{ flex: 1, overflow: "auto", padding: "10px 14px" }}>
        {/* Header row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 8,
          }}
        >
          <SectionLabel>Pages</SectionLabel>

          <button
            onClick={onAddPage}
            title="Add page"
            style={{
              width: 20,
              height: 20,
              borderRadius: 4,
              border: `1px solid ${S.borderInput}`,
              background: "#fff",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: S.textSlate,
              padding: 0,
            }}
          >
            <Plus size={12} />
          </button>
        </div>

        {/* Page list */}
        <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
          {pages.map((page, i) => (
            <PageRow
              key={page.id}
              id={page.id}
              name={page.name}
              index={i}
              isActive={i === currentPageIndex}
              isEditing={editingPageId === page.id}
              editName={editName}
              canDelete={pages.length > 1}
              onSelect={() => onSelectPage(i)}
              onEditStart={() => startEdit(page.id, page.name)}
              onEditChange={setEditName}
              onEditCommit={() => commitEdit(page.id, page.name)}
              onDelete={() => onDeletePage(page.id)}
            />
          ))}
        </div>
      </div>
    );
  },
);
PagesPanel.displayName = "PagesPanel";
