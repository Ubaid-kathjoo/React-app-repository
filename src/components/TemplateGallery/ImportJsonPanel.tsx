import React from "react";
import { T } from "./Tokens";

interface ImportJsonPanelProps {
  jsonInput: string;
  setJsonInput: (v: string) => void;
  onImport: () => void;
  jsonError: string;
  jsonSuccess: string;
  setJsonError: (v: string) => void;
  setJsonSuccess: (v: string) => void;
}

export const ImportJsonPanel: React.FC<ImportJsonPanelProps> = ({
  jsonInput,
  setJsonInput,
  onImport,
  jsonError,
  jsonSuccess,
  setJsonError,
  setJsonSuccess,
}) => {
  const fileRef = React.useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setJsonInput(ev.target?.result as string);
    reader.readAsText(file);
    e.target.value = "";
  };

  return (
    <div style={{ maxWidth: "580px" }}>
      <p
        style={{
          margin: "0 0 12px",
          fontSize: "13px",
          color: T.textSub,
          lineHeight: 1.6,
        }}
      >
        Paste your exported template JSON below, or upload a{" "}
        <code
          style={{
            background: T.borderLight,
            padding: "1px 6px",
            borderRadius: "4px",
            fontSize: "12px",
            color: T.text,
          }}
        >
          .json
        </code>{" "}
        file. Every block, color, chart and page will be restored exactly.
      </p>

      <textarea
        value={jsonInput}
        onChange={(e) => {
          setJsonInput(e.target.value);
          setJsonError("");
          setJsonSuccess("");
        }}
        placeholder={
          '{\n  "id": "my-template",\n  "name": "My Template",\n  "version": "1.0",\n  ...\n}'
        }
        style={{
          width: "100%",
          height: "220px",
          boxSizing: "border-box",
          fontFamily: "monospace",
          fontSize: "12px",
          padding: "12px 14px",
          border: `1.5px solid ${jsonError ? "#fca5a5" : T.border}`,
          borderRadius: T.r,
          resize: "vertical",
          outline: "none",
          color: T.text,
          background: T.surface,
          lineHeight: 1.6,
          transition: "border-color 0.15s",
        }}
        onFocus={(e) => {
          if (!jsonError) e.target.style.borderColor = T.accent;
        }}
        onBlur={(e) => {
          if (!jsonError) e.target.style.borderColor = T.border;
        }}
      />

      {jsonError && (
        <div
          style={{
            marginTop: "8px",
            padding: "9px 12px",
            background: "#fef2f2",
            border: "1px solid #fca5a5",
            borderRadius: T.r,
            fontSize: "12px",
            color: "#dc2626",
            display: "flex",
            gap: "6px",
            alignItems: "center",
          }}
        >
          <span>⚠</span> {jsonError}
        </div>
      )}

      {jsonSuccess && (
        <div
          style={{
            marginTop: "8px",
            padding: "9px 12px",
            background: "#f0fdf4",
            border: "1px solid #86efac",
            borderRadius: T.r,
            fontSize: "12px",
            color: "#16a34a",
            display: "flex",
            gap: "6px",
            alignItems: "center",
          }}
        >
          {jsonSuccess}
        </div>
      )}

      <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
        <button
          onClick={() => fileRef.current?.click()}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            padding: "8px 14px",
            border: `1px solid ${T.border}`,
            borderRadius: T.r,
            background: T.bg,
            fontSize: "13px",
            color: T.text,
            cursor: "pointer",
            fontFamily: T.ff,
            fontWeight: 500,
            flexShrink: 0,
          }}
        >
          📂 Upload File
        </button>
        <input
          ref={fileRef}
          type="file"
          accept=".json"
          onChange={handleFileUpload}
          style={{ display: "none" }}
        />
        <button
          onClick={onImport}
          disabled={!jsonInput.trim()}
          style={{
            flex: 1,
            padding: "8px 0",
            border: "none",
            borderRadius: T.r,
            fontSize: "13px",
            fontWeight: 600,
            cursor: jsonInput.trim() ? "pointer" : "not-allowed",
            fontFamily: T.ff,
            background: jsonInput.trim() ? T.accent : T.borderLight,
            color: jsonInput.trim() ? "#fff" : T.textMuted,
            boxShadow: jsonInput.trim()
              ? "0 1px 4px rgba(79,70,229,0.3)"
              : "none",
            transition: "all 0.15s",
          }}
        >
          Load Template
        </button>
      </div>
    </div>
  );
};
