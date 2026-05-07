import { memo, useCallback } from "react";
import { useTemplateStore } from "../../store/templateStore";
import type { Block } from "../../types/template";
import { Row, Inp, Sel, ColorRow, Section } from "./index";

type MetricBlock = Extract<Block, { type: "metric" }>;

const CHANGE_TYPE_OPTIONS = [
  { value: "positive", label: "▲ Positive" },
  { value: "negative", label: "▼ Negative" },
  { value: "neutral", label: "— Neutral" },
];

interface MetricPanelProps {
  block: MetricBlock;
}

export const MetricPanel = memo(({ block }: MetricPanelProps) => {
  const { updateBlockData } = useTemplateStore();
  const d = block.data;
  const upd = useCallback(
    (patch: Record<string, unknown>) => updateBlockData(block.id, patch),
    [block.id, updateBlockData],
  );

  return (
    <>
      <Section title="Content">
        <Row label="Label">
          <Inp
            value={d.label}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              upd({ label: e.target.value })
            }
          />
        </Row>
        <Row label="Value">
          <Inp
            value={d.value}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              upd({ value: e.target.value })
            }
          />
        </Row>
        <Row label="Change">
          <Inp
            value={d.change || ""}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              upd({ change: e.target.value })
            }
          />
        </Row>
        <Row label="Change Type">
          <Sel
            value={d.changeType || "positive"}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
              upd({ changeType: e.target.value })
            }
            options={CHANGE_TYPE_OPTIONS}
          />
        </Row>
      </Section>

      <Section title="Colors">
        <ColorRow
          label="Accent Color"
          value={d.accentColor || "#4f46e5"}
          onChange={(v: string) => upd({ accentColor: v })}
        />
        <ColorRow
          label="Background"
          value={d.bgColor || "#f8f9ff"}
          onChange={(v: string) => upd({ bgColor: v })}
        />
        <ColorRow
          label="Value Text"
          value={d.textColor || "#1a1a2e"}
          onChange={(v: string) => upd({ textColor: v })}
        />
        <ColorRow
          label="Label Text"
          value={d.labelColor || "#6b7280"}
          onChange={(v: string) => upd({ labelColor: v })}
        />
        <ColorRow
          label="Border"
          value={d.borderColor || "#e0e7ff"}
          onChange={(v: string) => upd({ borderColor: v })}
        />
      </Section>
    </>
  );
});
MetricPanel.displayName = "MetricPanel";
