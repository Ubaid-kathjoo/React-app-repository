import React from "react";
import { T } from "./Tokens";

type Tab = "presets" | "saved" | "import";

interface TabBarProps {
  tab: Tab;
  setTab: (t: Tab) => void;
  savedCount: number;
}

const tabs: { key: Tab; label: string }[] = [
  { key: "presets", label: "Presets" },
  { key: "saved", label: "My Templates" },
  { key: "import", label: "Import JSON" },
];

export const TabBar: React.FC<TabBarProps> = ({ tab, setTab, savedCount }) => {
  return (
    <div style={{ display: "flex", gap: "0" }}>
      {tabs.map((t) => (
        <button
          key={t.key}
          onClick={() => setTab(t.key)}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            padding: "9px 16px",
            border: "none",
            borderBottom: `2px solid ${tab === t.key ? T.accent : "transparent"}`,
            background: "transparent",
            fontSize: "13px",
            fontWeight: tab === t.key ? 600 : 500,
            color: tab === t.key ? T.accent : T.textMuted,
            cursor: "pointer",
            fontFamily: T.ff,
            whiteSpace: "nowrap",
            transition: "color 0.15s, border-color 0.15s",
          }}
        >
          {t.label}
          {t.key === "saved" && (
            <span
              style={{
                fontSize: "10px",
                fontWeight: 700,
                lineHeight: 1,
                padding: "2px 6px",
                borderRadius: "20px",
                background: savedCount > 0 ? T.accent : T.borderLight,
                color: savedCount > 0 ? "#fff" : T.textMuted,
              }}
            >
              {savedCount}
            </span>
          )}
        </button>
      ))}
    </div>
  );
};
