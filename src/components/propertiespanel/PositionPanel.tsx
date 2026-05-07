import { memo, useCallback } from "react";
import { useTemplateStore } from "../../store/templateStore";
import type { Block, BlockStyle } from "../../types/template";
import { Inp, Grid2, Section, MiniLabel } from "./index";

interface PositionPanelProps {
  block: Block;
}

type GeomKey = "x" | "y" | "w" | "h";
const GEOM_FIELDS: [string, GeomKey][] = [
  ["X", "x"],
  ["Y", "y"],
  ["W", "w"],
  ["H", "h"],
];

export const PositionPanel = memo(({ block }: PositionPanelProps) => {
  const { updateBlock, updateBlockStyle } = useTemplateStore();
  const s: BlockStyle = block.style ?? {};

  const handleGeom = useCallback(
    (key: GeomKey, val: number) =>
      updateBlock(block.id, { [key]: val } as Partial<Block>),
    [block.id, updateBlock],
  );

  const handleStyle = useCallback(
    (patch: Partial<BlockStyle>) => updateBlockStyle(block.id, patch),
    [block.id, updateBlockStyle],
  );

  return (
    <Section title="Position & Size">
      <Grid2>
        {GEOM_FIELDS.map(([lbl, key]) => (
          <div key={key}>
            <MiniLabel>{lbl}</MiniLabel>
            <Inp
              type="number"
              value={block[key] as number}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                handleGeom(key, +e.target.value)
              }
            />
          </div>
        ))}
      </Grid2>

      <div style={{ marginTop: 8 }}>
        <Grid2>
          <div>
            <MiniLabel>RADIUS</MiniLabel>
            <Inp
              type="number"
              min={0}
              max={40}
              value={s.borderRadius ?? 0}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                handleStyle({ borderRadius: +e.target.value })
              }
            />
          </div>
          <div>
            <MiniLabel>OPACITY</MiniLabel>
            <Inp
              type="number"
              min={0}
              max={1}
              step={0.05}
              value={s.opacity ?? 1}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                handleStyle({ opacity: +e.target.value })
              }
            />
          </div>
        </Grid2>
      </div>
    </Section>
  );
});
PositionPanel.displayName = "PositionPanel";
