import { memo, useCallback } from "react";
import { useTemplateStore } from "../../store/templateStore";
import type { Block } from "../../types/template";
import { Row, Inp, Sel, ColorRow, Section } from "./index";

type DividerBlock = Extract<Block, { type: "divider" }>;

const STYLE_OPTIONS = [
  { value: "solid", label: "Solid" },
  { value: "dashed", label: "Dashed" },
  { value: "dotted", label: "Dotted" },
];

interface DividerPanelProps {
  block: DividerBlock;
}

export const DividerPanel = memo(({ block }: DividerPanelProps) => {
  const { updateBlockData } = useTemplateStore();
  const d = block.data;
  const upd = useCallback(
    (patch: Record<string, unknown>) => updateBlockData(block.id, patch),
    [block.id, updateBlockData],
  );

  return (
    <Section title="Divider">
      <ColorRow
        label="Color"
        value={d.color}
        onChange={(v: string) => upd({ color: v })}
      />
      <Row label="Thickness">
        <Inp
          type="number"
          min={1}
          max={10}
          value={d.thickness}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            upd({ thickness: +e.target.value })
          }
        />
      </Row>
      <Row label="Style">
        <Sel
          value={d.style}
          onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
            upd({ style: e.target.value })
          }
          options={STYLE_OPTIONS}
        />
      </Row>
    </Section>
  );
});
DividerPanel.displayName = "DividerPanel";
