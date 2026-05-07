import { memo } from "react";
import {
  FolderOpen,
  UploadCloud,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";

interface JsonImportTabProps {
  importText: string;
  importError: string;
  importSuccess: string;
  fileRef: React.RefObject<HTMLInputElement>;
  onChange: (text: string) => void;
  onImport: () => void;
  onFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const JsonImportTab = memo(
  ({
    importText,
    importError,
    importSuccess,
    fileRef,
    onChange,
    onImport,
    onFileUpload,
  }: JsonImportTabProps) => {
    const hasText = importText.trim().length > 0;

    return (
      <div
        style={{
          flex: 1,
          overflow: "auto",
          padding: 20,
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        {/* Description */}
        <p
          style={{ fontSize: 13, color: "#64748b", lineHeight: 1.6, margin: 0 }}
        >
          Paste your exported template JSON, or upload a{" "}
          <code
            style={{
              background: "#1e293b",
              padding: "1px 6px",
              borderRadius: 4,
              color: "#94a3b8",
            }}
          >
            .json
          </code>{" "}
          file. The template will be restored exactly — all pages, blocks,
          colors, charts, and data.
        </p>

        {/* Textarea */}
        <textarea
          value={importText}
          onChange={(e) => onChange(e.target.value)}
          placeholder={
            '{\n  "id": "...",\n  "name": "My Template",\n  "version": "1.0",' +
            '\n  "category": "custom",\n  "theme": { ... },\n  "pages": [ ... ]\n}'
          }
          style={{
            flex: 1,
            minHeight: 320,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 12,
            padding: "12px 14px",
            border: `1px solid ${importError ? "#ef4444" : "#334155"}`,
            borderRadius: 8,
            resize: "vertical",
            outline: "none",
            background: "#1e293b",
            color: "#cbd5e1",
            boxSizing: "border-box",
          }}
        />

        {/* Error */}
        {importError && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "8px 12px",
              background: "#450a0a",
              border: "1px solid #7f1d1d",
              borderRadius: 6,
              fontSize: 12,
              color: "#fca5a5",
              flexShrink: 0,
            }}
          >
            <AlertTriangle size={13} />
            {importError}
          </div>
        )}

        {/* Success */}
        {importSuccess && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "8px 12px",
              background: "#052e16",
              border: "1px solid #14532d",
              borderRadius: 6,
              fontSize: 12,
              color: "#86efac",
              flexShrink: 0,
            }}
          >
            <CheckCircle2 size={13} />
            {importSuccess}
          </div>
        )}

        {/* Actions */}
        <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
          {/* Upload file */}
          <button
            onClick={() => fileRef.current?.click()}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "7px 14px",
              borderRadius: 7,
              fontSize: 13,
              fontWeight: 500,
              background: "#1e293b",
              border: "1px solid #334155",
              color: "#94a3b8",
              cursor: "pointer",
              whiteSpace: "nowrap",
            }}
          >
            <FolderOpen size={14} />
            Upload File
          </button>

          <input
            ref={fileRef}
            type="file"
            accept=".json"
            onChange={onFileUpload}
            style={{ display: "none" }}
          />

          {/* Load template */}
          <button
            onClick={onImport}
            disabled={!hasText}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
              padding: "7px 14px",
              borderRadius: 7,
              fontSize: 13,
              fontWeight: 500,
              flex: 1,
              background: hasText ? "#4f46e5" : "#1e293b",
              border: hasText ? "none" : "1px solid #334155",
              color: hasText ? "#ffffff" : "#475569",
              cursor: hasText ? "pointer" : "not-allowed",
              whiteSpace: "nowrap",
            }}
          >
            <UploadCloud size={14} />
            Load Template
          </button>
        </div>
      </div>
    );
  },
);

JsonImportTab.displayName = "JsonImportTab";
