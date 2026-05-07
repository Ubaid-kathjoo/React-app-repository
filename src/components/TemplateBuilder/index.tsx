import React, { useEffect, useState } from "react";
import { useTemplateStore } from "../../store/templateStore";
import { Canvas } from "../canvas/Canvas";
import { JsonModal } from "../JsonModal/index";
import { TemplateGallery } from "../TemplateGallery/TemplateGallery";
import { Toolbar } from "../toolbar";
import { Sidebar } from "../sidebar";
import { PropertiesPanel } from "../propertiespanel";
import { TemplateTypePicker } from "../TemplateTypePicker/TemplateTypePicker";
import { RolePicker } from "../Rolepicker";

export const TemplateBuilder: React.FC = () => {
  const {
    showJson,
    showTemplateGallery,
    undo,
    redo,
    deleteBlock,
    copyBlock,
    pasteBlock,
    selectedBlockId,
    clipboard,
    userRole,
    schema,
  } = useTemplateStore();

  const [roleSelected, setRoleSelected] = useState(false);

  // Global keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const isMac = navigator.platform.includes("Mac");
      const ctrl = isMac ? e.metaKey : e.ctrlKey;
      const target = e.target as HTMLElement;
      const isInput =
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable;
      if (isInput) return;

      if (ctrl && e.key === "z" && !e.shiftKey) {
        e.preventDefault();
        undo();
      }
      if (ctrl && (e.key === "y" || (e.key === "z" && e.shiftKey))) {
        e.preventDefault();
        redo();
      }
      if (ctrl && e.key === "c" && selectedBlockId) {
        e.preventDefault();
        copyBlock(selectedBlockId);
      }
      if (ctrl && e.key === "v" && clipboard) {
        e.preventDefault();
        pasteBlock();
      }
      if ((e.key === "Delete" || e.key === "Backspace") && selectedBlockId) {
        e.preventDefault();
        deleteBlock(selectedBlockId);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [
    undo,
    redo,
    deleteBlock,
    copyBlock,
    pasteBlock,
    selectedBlockId,
    clipboard,
  ]);

  // ── Step 1: No role selected yet → show RolePicker ──────────────────────
  if (!roleSelected) {
    return <RolePicker onRoleSelected={() => setRoleSelected(true)} />;
  }

  // ── Step 2: Role selected but no schema → show TemplateTypePicker ────────
  // SuperAdmin: sees blank + existing templates
  // TenantAdmin / NormalUser: sees existing templates only
  if (!schema) {
    return (
      <div
        style={{
          position: "relative",
          width: "100vw",
          height: "100vh",
          overflow: "hidden",
        }}
      >
        <TemplateTypePicker />
      </div>
    );
  }

  // ── Step 3: Schema loaded → full canvas builder (all roles same for now) ──
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        width: "100vw",
        overflow: "hidden",
        fontFamily: "system-ui",
      }}
    >
      {/* Role indicator strip */}
      <div
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          zIndex: 9999,
          padding: "4px 12px",
          fontSize: 10,
          fontWeight: 600,
          letterSpacing: "0.06em",
          background:
            userRole === "superadmin"
              ? "#7c3aed22"
              : userRole === "tenant_admin"
                ? "#05966922"
                : "#2563eb22",
          color:
            userRole === "superadmin"
              ? "#a78bfa"
              : userRole === "tenant_admin"
                ? "#34d399"
                : "#60a5fa",
          borderBottomLeftRadius: 8,
          borderLeft: `2px solid ${
            userRole === "superadmin"
              ? "#7c3aed"
              : userRole === "tenant_admin"
                ? "#059669"
                : "#2563eb"
          }`,
          pointerEvents: "none",
        }}
      >
        {userRole === "superadmin"
          ? "SUPER ADMIN"
          : userRole === "tenant_admin"
            ? "TENANT ADMIN"
            : "NORMAL USER"}
      </div>

      <Toolbar />
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        <Sidebar />
        <Canvas />
        <PropertiesPanel />
      </div>
      {showTemplateGallery && <TemplateGallery />}
      {showJson && <JsonModal />}
    </div>
  );
};
