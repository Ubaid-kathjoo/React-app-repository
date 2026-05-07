import { memo, useCallback } from "react";
import { AlignLeft, AlignCenter, AlignRight } from "lucide-react";
import { useTemplateStore } from "../../store/templateStore";
import type {
  Block,
  TextAlign,
  FontWeight,
  TextVariant,
} from "../../types/template";
import {
  Row,
  Inp,
  Sel,
  ColorRow,
  Grid2,
  Section,
  MiniLabel,
} from "./index";
import { P } from "./propertiesTheme";

type TextBlock = Extract<Block, { type: "text" }>;

const VARIANT_OPTIONS = [
  { value: "h1", label: "Heading 1" },
  { value: "h2", label: "Heading 2" },
  { value: "h3", label: "Heading 3" },
  { value: "body", label: "Body" },
  { value: "caption", label: "Caption" },
  { value: "label", label: "Label" },
];

const WEIGHT_OPTIONS = [
  { value: "normal", label: "Normal" },
  { value: "medium", label: "Medium" },
  { value: "bold", label: "Bold" },
];

const ALIGN_OPTIONS: {
  value: TextAlign;
  icon: React.ReactNode;
  label: string;
}[] = [
  { value: "left", icon: <AlignLeft size={12} />, label: "Left" },
  { value: "center", icon: <AlignCenter size={12} />, label: "Center" },
  { value: "right", icon: <AlignRight size={12} />, label: "Right" },
];

interface TextPanelProps {
  block: TextBlock;
}

export const TextPanel = memo(({ block }: TextPanelProps) => {
  const { updateBlockData } = useTemplateStore();
  const d = block.data;
  const upd = useCallback(
    (patch: Record<string, unknown>) => updateBlockData(block.id, patch),
    [block.id, updateBlockData],
  );

  return (
    <>
      <Section title="Content">
        <Row label="Text">
          <textarea
            value={d.content}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
              upd({ content: e.target.value })
            }
            style={{
              width: "100%",
              minHeight: 80,
              padding: "5px 7px",
              border: `1px solid ${P.borderInput}`,
              borderRadius: 5,
              fontSize: 12,
              color: P.text,
              background: P.inputBg,
              resize: "vertical",
              boxSizing: "border-box",
              fontFamily: "inherit",
              outline: "none",
            }}
          />
        </Row>
      </Section>

      <Section title="Typography">
        <Row label="Variant">
          <Sel
            value={d.variant}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
              upd({ variant: e.target.value as TextVariant })
            }
            options={VARIANT_OPTIONS}
          />
        </Row>

        <Grid2>
          <div>
            <MiniLabel>SIZE</MiniLabel>
            <Inp
              type="number"
              value={d.fontSize ?? 14}
              min={8}
              max={96}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                upd({ fontSize: +e.target.value })
              }
            />
          </div>
          <div>
            <MiniLabel>WEIGHT</MiniLabel>
            <Sel
              value={d.fontWeight ?? "normal"}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                upd({ fontWeight: e.target.value as FontWeight })
              }
              options={WEIGHT_OPTIONS}
            />
          </div>
        </Grid2>

        <Row label="Align">
          <div style={{ display: "flex", gap: 4 }}>
            {ALIGN_OPTIONS.map(({ value, icon, label }) => {
              const active = d.align === value;
              return (
                <button
                  key={value}
                  onClick={() => upd({ align: value })}
                  title={label}
                  style={{
                    flex: 1,
                    padding: "5px",
                    border: `1px solid ${active ? P.accent : P.borderInput}`,
                    borderRadius: 4,
                    background: active ? P.accentBg : "#fff",
                    cursor: "pointer",
                    color: active ? P.accent : P.textSlate,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {icon}
                </button>
              );
            })}
          </div>
        </Row>

        <ColorRow
          label="Text Color"
          value={d.color || "#1a1a2e"}
          onChange={(v: string) => upd({ color: v })}
        />
        <ColorRow
          label="Background"
          value={d.backgroundColor || "transparent"}
          onChange={(v: string) => upd({ backgroundColor: v })}
        />
      </Section>
    </>
  );
});
TextPanel.displayName = "TextPanel";
