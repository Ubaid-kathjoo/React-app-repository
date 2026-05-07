import React, { useState } from "react";
import { TemplateSchema } from "../../types/template";
import { useTemplateStore } from "../../store/templateStore";
import { T } from "./Tokens";

import { GalleryHeader } from "./GalleryHeader";
import { TabBar } from "./TabBar";
import { PresetGrid } from "./PresetGrid";
import { SavedGrid } from "./SavedGrid";
import { ImportJsonPanel } from "./ImportJsonPanel";
import { SaveModal } from "./SaveModal";

type Tab = "presets" | "saved" | "import";

export const TemplateGallery: React.FC = () => {
  const {
    setShowTemplateGallery,
    loadTemplate,
    savedTemplates,
    deleteSavedTemplate,
    saveCurrentAsTemplate,
    loadFromJson,
    schema,
  } = useTemplateStore();

  const [tab, setTab] = useState<Tab>("presets");
  const [jsonInput, setJsonInput] = useState("");
  const [jsonError, setJsonError] = useState("");
  const [jsonSuccess, setJsonSuccess] = useState("");
  const [showSaveModal, setShowSaveModal] = useState(false);

  const handleLoad = (t: TemplateSchema) => {
    loadTemplate(t);
    setShowTemplateGallery(false);
  };

  const handleImportJson = () => {
    setJsonError("");
    setJsonSuccess("");
    const result = loadFromJson(jsonInput);
    if (result instanceof Error) {
      setJsonError(result.message);
    } else {
      setJsonSuccess(
        `✓ Loaded "${result.name}" — ${result.pages.length} page(s)`,
      );
      setTimeout(() => setShowTemplateGallery(false), 800);
    }
  };

  return (
    <>
      {/* ── Backdrop ── */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 1000,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "rgba(0,0,0,0.45)",
          backdropFilter: "blur(4px)",
        }}
      >
        {/* ── Modal shell ── */}
        <div
          style={{
            width: "720px",
            maxHeight: "88vh",
            background: T.bg,
            borderRadius: "20px",
            boxShadow:
              "0 32px 80px rgba(0,0,0,0.22), 0 0 0 1px rgba(0,0,0,0.06)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            fontFamily: T.ff,
          }}
        >
          {/* ── Header section: title row + tab strip ── */}
          <div
            style={{
              padding: "20px 24px 0",
              borderBottom: `1px solid ${T.border}`,
              flexShrink: 0,
            }}
          >
            <GalleryHeader
              onClose={() => setShowTemplateGallery(false)}
              onSaveClick={() => setShowSaveModal(true)}
            />
            <TabBar
              tab={tab}
              setTab={setTab}
              savedCount={savedTemplates.length}
            />
          </div>

          {/* ── Scrollable body ── */}
          <div
            style={{
              flex: 1,
              overflowY: "auto",
              padding: "20px 24px 24px",
            }}
          >
            {tab === "presets" && <PresetGrid onLoad={handleLoad} />}

            {tab === "saved" && (
              <SavedGrid
                templates={savedTemplates}
                onLoad={handleLoad}
                onDelete={deleteSavedTemplate}
                onSaveClick={() => setShowSaveModal(true)}
              />
            )}

            {tab === "import" && (
              <ImportJsonPanel
                jsonInput={jsonInput}
                setJsonInput={setJsonInput}
                onImport={handleImportJson}
                jsonError={jsonError}
                jsonSuccess={jsonSuccess}
                setJsonError={setJsonError}
                setJsonSuccess={setJsonSuccess}
              />
            )}
          </div>
        </div>
      </div>

      {/* ── Nested Save Modal (z-index: 2100, above gallery 1000) ── */}
      {showSaveModal && (
        <SaveModal
          defaultName={schema.name}
          onSave={(name, cat) => saveCurrentAsTemplate(name, cat)}
          onClose={() => setShowSaveModal(false)}
        />
      )}
    </>
  );
};
