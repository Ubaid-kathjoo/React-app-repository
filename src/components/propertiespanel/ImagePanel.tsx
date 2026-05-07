import { memo, useCallback } from "react";
import { useTemplateStore } from "../../store/templateStore";
import type { Block } from "../../types/template";
import { Row, Inp, Sel, Section } from "./index";

type ImageBlock = Extract<Block, { type: "image" }>;

const FIT_OPTIONS = [
  { value: "cover", label: "Cover" },
  { value: "contain", label: "Contain" },
  { value: "fill", label: "Fill" },
];

interface ImagePanelProps {
  block: ImageBlock;
}

export const ImagePanel = memo(({ block }: ImagePanelProps) => {
  const { updateBlockData } = useTemplateStore();
  const d = block.data;
  const upd = useCallback(
    (patch: Record<string, unknown>) => updateBlockData(block.id, patch),
    [block.id, updateBlockData],
  );

  return (
    <Section title="Image">
      <Row label="URL">
        <Inp
          value={d.src}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            upd({ src: e.target.value })
          }
          placeholder="https://..."
        />
      </Row>
      <Row label="Alt Text">
        <Inp
          value={d.alt}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            upd({ alt: e.target.value })
          }
        />
      </Row>
      <Row label="Caption">
        <Inp
          value={d.caption || ""}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            upd({ caption: e.target.value })
          }
          placeholder="Optional caption"
        />
      </Row>
      <Row label="Fit">
        <Sel
          value={d.objectFit}
          onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
            upd({ objectFit: e.target.value })
          }
          options={FIT_OPTIONS}
        />
      </Row>
      <Row label="Border Radius">
        <input
          type="range"
          min={0}
          max={40}
          value={d.borderRadius ?? 6}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            upd({ borderRadius: +e.target.value })
          }
          style={{ width: "100%" }}
        />
        <span style={{ fontSize: 11, color: "#64748b" }}>
          {d.borderRadius ?? 6}px
        </span>
      </Row>
    </Section>
  );
});
ImagePanel.displayName = "ImagePanel";
