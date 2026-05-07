import { memo, useState, useCallback } from "react";
import { useTemplateStore } from "../../store/templateStore";
import { T } from "./Toolbartheme";
import { TemplateNameInput } from "./Templatenameinput";
import { Sep, ToolbarBtn } from "./ToolbarPrimitives";
import { UndoRedoGroup } from "./Undoredogroup";
import { BlockActionsGroup } from "./Blockactionsgroup";
import { PasteGroup } from "./Pastegroup";
import { ZoomBgControl } from "./Zoombgcontrol";
import { QuickSavePopover } from "./Quicksavepopover";
import { PageSizePicker } from "./PageSizePicker";

export const Toolbar = memo(() => {
  const [showSavePopover, setShowSavePopover] = useState(false);

  const {
    schema,
    updateTemplateName,
    selectedBlock,
    undo,
    redo,
    historyIndex,
    history,
    deleteBlock,
    duplicateBlock,
    copyBlock,
    pasteBlock,
    clipboard,
    bringForward,
    sendBackward,
    setShowJson,
    setShowTemplateGallery,
    zoom,
    setZoom,
    currentPage,
    updatePageSettings,
  } = useTemplateStore();

  const block = selectedBlock();
  const page = currentPage();

  const handleBgColorChange = useCallback(
    (color: string) => {
      if (page) updatePageSettings(page.id, { backgroundColor: color });
    },
    [page, updatePageSettings],
  );

  const openGallery = useCallback(
    () => setShowTemplateGallery(true),
    [setShowTemplateGallery],
  );
  const openJson = useCallback(() => setShowJson(true), [setShowJson]);
  const openSave = useCallback(() => setShowSavePopover(true), []);
  const closeSave = useCallback(() => setShowSavePopover(false), []);

  return (
    <div
      style={{
        height: T.toolbarH,
        flexShrink: 0,
        display: "flex",
        alignItems: "center",
        gap: "6px",
        padding: "0 12px",
        background: T.bg,
        borderBottom: `1px solid ${T.border}`,
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        overflowX: "auto",
        overflowY: "hidden",
      }}
    >
      {/* ── Template name ── */}
      <TemplateNameInput
        defaultValue={schema.name}
        onCommit={updateTemplateName}
      />

      <Sep />

      {/* ── Undo / Redo ── */}
      <UndoRedoGroup
        onUndo={undo}
        onRedo={redo}
        canUndo={historyIndex > 0}
        canRedo={historyIndex < history.length - 1}
      />

      {/* ── Block actions (only when a block is selected) ── */}
      {block && (
        <BlockActionsGroup
          blockId={block.id}
          onCopy={copyBlock}
          onDuplicate={duplicateBlock}
          onDelete={deleteBlock}
          onBringForward={bringForward}
          onSendBackward={sendBackward}
        />
      )}

      {/* ── Paste (only when clipboard has content) ── */}
      {clipboard && <PasteGroup onPaste={pasteBlock} />}

      {/* ── Spacer ── */}
      <div style={{ flex: 1 }} />
      <PageSizePicker />
      <Sep />

      {/* ── Bg colour + Zoom ── */}
      <ZoomBgControl
        zoom={zoom}
        backgroundColor={page?.settings?.backgroundColor ?? "#ffffff"}
        onZoomChange={setZoom}
        onBgColorChange={handleBgColorChange}
      />

      <Sep />

      {/* ── Right-side action buttons ── */}
      <ToolbarBtn
        variant="secondary"
        onClick={openGallery}
        title="Open Template Gallery"
      >
        Gallery
      </ToolbarBtn>

      <ToolbarBtn
        variant="primary"
        onClick={openSave}
        style={{ padding: "0 14px" }}
      >
        Save
      </ToolbarBtn>

      <ToolbarBtn
        variant="accent"
        onClick={openJson}
        title="Export / View JSON"
      >
        {"{ } JSON"}
      </ToolbarBtn>

      {/* ── Save popover ── */}
      {showSavePopover && <QuickSavePopover onClose={closeSave} />}
    </div>
  );
});
Toolbar.displayName = "Toolbar";
