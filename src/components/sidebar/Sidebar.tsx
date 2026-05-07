import { memo } from "react";
import { useTemplateStore } from "../../store/templateStore";
import { S } from "./Sidebartheme";
import { BlocksPanel } from "./Blockspanel";
import { PagesPanel } from "./Pagespanel";
import { LoadTemplateButton } from "./Loadtemplatebutton";

export const Sidebar = memo(() => {
  const {
    schema,
    currentPageIndex,
    setCurrentPage,
    addPage,
    deletePage,
    renamePage,
    addBlock,
    setShowTemplateGallery,
  } = useTemplateStore();

  return (
    <div
      style={{
        width: S.width,
        minWidth: S.width,
        background: S.bg,
        borderRight: `1px solid ${S.border}`,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        fontFamily: S.fontFamily,
      }}
    >
      <BlocksPanel onAdd={addBlock} />
      <PagesPanel
        pages={schema.pages}
        currentPageIndex={currentPageIndex}
        onSelectPage={setCurrentPage}
        onAddPage={addPage}
        onDeletePage={deletePage}
        onRenamePage={renamePage}
      />
      <LoadTemplateButton onClick={() => setShowTemplateGallery(true)} />
    </div>
  );
});
Sidebar.displayName = "Sidebar";
