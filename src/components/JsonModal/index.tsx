import React, { useEffect } from "react";
import { JsonModalHeader } from "./JsonModalHeader";
import { JsonModalInfoBar } from "./JsonModalInfoBar";
import { JsonViewTab } from "./JsonViewTab";
import { JsonImportTab } from "./JsonImportTab";
import { useJsonModal } from "../../hooks/useJsonModal";

export const JsonModal: React.FC = () => {
  const {
    schema,
    tab,
    importText,
    importError,
    importSuccess,
    copied,
    exportJson,
    fileRef,
    setTab,
    setImportText,
    setShowJson,
    handleCopy,
    handleDownload,
    handleImport,
    handleFileUpload,
    clearImportState,
  } = useJsonModal();

  // Escape key to close
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowJson(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [setShowJson]);

  return (
    // Backdrop
    <div
      onClick={() => setShowJson(false)}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.55)",
        zIndex: 2000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Modal — stop backdrop click propagating inside */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 760,
          maxHeight: "90vh",
          background: "#0f172a",
          borderRadius: 14,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          boxShadow: "0 32px 80px rgba(0,0,0,0.5)",
          border: "1px solid #1e293b",
          fontFamily: "system-ui",
        }}
      >
        <JsonModalHeader
          tab={tab}
          copied={copied}
          onTabChange={setTab}
          onCopy={handleCopy}
          onDownload={handleDownload}
          onClose={() => setShowJson(false)}
        />

        {tab === "view" && (
          <>
            <JsonModalInfoBar schema={schema} />
            <JsonViewTab exportJson={exportJson} />
          </>
        )}

        {tab === "import" && (
          <JsonImportTab
            importText={importText}
            importError={importError}
            importSuccess={importSuccess}
            fileRef={fileRef}
            onChange={(text) => {
              setImportText(text);
              clearImportState();
            }}
            onImport={handleImport}
            onFileUpload={handleFileUpload}
          />
        )}
      </div>
    </div>
  );
};
