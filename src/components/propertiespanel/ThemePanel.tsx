import { memo } from "react";
import { useTemplateStore } from "../../store/templateStore";
import { THEMES } from "../../utils/templateDefaults";
import { ColorRow, Section } from "./index";

const THEME_COLOR_FIELDS: [string, string][] = [
  ["primary", "Primary"],
  ["secondary", "Secondary"],
  ["accent", "Accent"],
  ["background", "Background"],
  ["surface", "Surface"],
  ["text", "Text"],
  ["textMuted", "Text Muted"],
  ["border", "Border"],
];

export const ThemePanel = memo(() => {
  const { schema, updateTheme } = useTemplateStore();
  const t = schema.theme;

  return (
    <Section title="Theme Colors">
      {/* Preset swatches */}
      <div
        style={{ marginBottom: 8, display: "flex", flexWrap: "wrap", gap: 4 }}
      >
        {Object.entries(THEMES).map(([key, th]) => (
          <button
            key={key}
            onClick={() => updateTheme(th)}
            title={key}
            style={{
              width: 28,
              height: 28,
              borderRadius: 6,
              border: "2px solid #fff",
              background: th.primary,
              cursor: "pointer",
              boxShadow: "0 0 0 1px #e2e8f0",
              outline: "none",
            }}
          />
        ))}
      </div>

      {/* Individual colour controls */}
      {THEME_COLOR_FIELDS.map(([key, label]) => (
        <ColorRow
          key={key}
          label={label}
          value={(t as unknown as Record<string, string>)[key]}
          onChange={(v: string) => updateTheme({ [key]: v })}
        />
      ))}
    </Section>
  );
});
ThemePanel.displayName = "ThemePanel";
