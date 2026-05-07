import { useState, useRef, useCallback } from "react";
import { useTemplateStore } from "../store/templateStore";
import { TemplateSchema } from "../types/template";

export type JsonModalTab = "view" | "import";

export const useJsonModal = () => {
  const { schema, setShowJson, loadFromJson } = useTemplateStore();

  const [tab, setTab] = useState<JsonModalTab>("view");
  const [importText, setImportText] = useState("");
  const [importError, setImportError] = useState("");
  const [importSuccess, setImportSuccess] = useState("");
  const [copied, setCopied] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const exportJson = JSON.stringify(schema, null, 2);

  // Copy
  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(exportJson);
    } catch {
      if (textareaRef.current) {
        textareaRef.current.select();
        document.execCommand("copy");
      }
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [exportJson]);

  //  Download
  const handleDownload = useCallback(() => {
    const blob = new Blob([exportJson], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${schema.name.replace(/\s+/g, "_").toLowerCase()}_template.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [exportJson, schema.name]);

  //  Import text
  const handleImport = useCallback(() => {
    setImportError("");
    setImportSuccess("");

    if (!importText.trim()) {
      setImportError("Paste your JSON first.");
      return;
    }

    const result = loadFromJson(importText);

    if (result instanceof Error) {
      setImportError(result.message);
    } else {
      const t = result as TemplateSchema;
      setImportSuccess(
        `✓ Loaded "${t.name}" — ${t.pages.length} page(s), ` +
          `${t.pages.reduce((s, p) => s + p.blocks.length, 0)} blocks. Closing…`,
      );
      setTimeout(() => setShowJson(false), 1200);
    }
  }, [importText, loadFromJson, setShowJson]);

  //  File upload
  const handleFileUpload = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;

      if (!file.name.endsWith(".json")) {
        setImportError("Only .json files are supported.");
        return;
      }

      const reader = new FileReader();
      reader.onload = (ev) => {
        setImportText(ev.target?.result as string);
        setImportError("");
        setImportSuccess("");
      };
      reader.readAsText(file);
      e.target.value = "";
    },
    [],
  );

  const clearImportState = useCallback(() => {
    setImportError("");
    setImportSuccess("");
  }, []);

  return {
    // state
    schema,
    tab,
    importText,
    importError,
    importSuccess,
    copied,
    exportJson,
    // refs
    fileRef,
    textareaRef,
    // actions
    setTab,
    setImportText,
    setShowJson,
    handleCopy,
    handleDownload,
    handleImport,
    handleFileUpload,
    clearImportState,
  };
};
