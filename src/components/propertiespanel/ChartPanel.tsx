import { memo, useCallback } from "react";
import { X } from "lucide-react";
import { useTemplateStore } from "../../store/templateStore";
import type { Block, ChartType } from "../../types/template";
import { Row, Inp, ColorRow, Section, CheckRow, AddBtn } from "./index";
import { P } from "./propertiesTheme";

type ChartBlock = Extract<Block, { type: "chart" }>;

const CHART_TYPES: { value: ChartType; label: string }[] = [
  { value: "bar", label: "▦ Bar" },
  { value: "line", label: "⤴ Line" },
  { value: "area", label: "▲ Area" },
  { value: "pie", label: "◉ Pie" },
  { value: "donut", label: "◎ Donut" },
  { value: "scatter", label: "⁘ Scatter" },
];

const TOGGLE_KEYS: [string, string][] = [
  ["showGrid", "Show Grid"],
  ["showLegend", "Show Legend"],
  ["showValues", "Show Values"],
];

interface ChartPanelProps {
  block: ChartBlock;
}

export const ChartPanel = memo(({ block }: ChartPanelProps) => {
  const { updateBlockData } = useTemplateStore();
  const d = block.data;
  const upd = useCallback(
    (patch: Record<string, unknown>) => updateBlockData(block.id, patch),
    [block.id, updateBlockData],
  );

  const updateDataset = useCallback(
    (di: number, patch: Record<string, unknown>) => {
      upd({
        datasets: d.datasets.map((ds, i) =>
          i === di ? { ...ds, ...patch } : ds,
        ),
      });
    },
    [d.datasets, upd],
  );

  const removeDataset = useCallback(
    (di: number) => upd({ datasets: d.datasets.filter((_, i) => i !== di) }),
    [d.datasets, upd],
  );

  const addDataset = useCallback(() => {
    upd({
      datasets: [
        ...d.datasets,
        {
          label: `Series ${d.datasets.length + 1}`,
          values: d.labels.map(() => Math.round(Math.random() * 80 + 20)),
          color:
            "#" +
            Math.floor(Math.random() * 0xffffff)
              .toString(16)
              .padStart(6, "0"),
        },
      ],
    });
  }, [d.datasets, d.labels, upd]);

  return (
    <>
      {/* Chart type picker */}
      <Section title="Chart Type">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3,1fr)",
            gap: 4,
          }}
        >
          {CHART_TYPES.map((ct) => {
            const active = d.chartType === ct.value;
            return (
              <button
                key={ct.value}
                onClick={() => upd({ chartType: ct.value })}
                style={{
                  padding: "5px 4px",
                  border: `1px solid ${active ? P.accent : P.borderInput}`,
                  borderRadius: 5,
                  background: active ? P.accentBg : P.inputBg,
                  cursor: "pointer",
                  fontSize: 11,
                  color: active ? P.accent : P.text,
                  fontWeight: active ? 600 : 400,
                  fontFamily: "inherit",
                }}
              >
                {ct.label}
              </button>
            );
          })}
        </div>
      </Section>

      {/* Labels & datasets */}
      <Section title="Labels & Data">
        <Row label="Title">
          <Inp
            value={d.title}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              upd({ title: e.target.value })
            }
          />
        </Row>
        <Row label="X Labels (comma-sep)">
          <Inp
            value={d.labels.join(", ")}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              upd({
                labels: e.target.value
                  .split(",")
                  .map((s: string) => s.trim())
                  .filter(Boolean),
              })
            }
          />
        </Row>

        {d.datasets.map((ds, di) => (
          <div
            key={di}
            style={{
              border: `1px solid ${P.borderLight}`,
              borderRadius: 6,
              padding: 8,
              marginBottom: 6,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 6,
              }}
            >
              <span
                style={{ fontSize: 11, fontWeight: 600, color: P.textSlate }}
              >
                Series {di + 1}
              </span>
              {d.datasets.length > 1 && (
                <button
                  onClick={() => removeDataset(di)}
                  style={{
                    border: "none",
                    background: "transparent",
                    cursor: "pointer",
                    color: P.danger,
                    padding: 0,
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <X size={12} />
                </button>
              )}
            </div>
            <Row label="Label">
              <Inp
                value={ds.label}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  updateDataset(di, { label: e.target.value })
                }
              />
            </Row>
            <Row label="Values (comma-sep)">
              <Inp
                value={ds.values.join(", ")}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  updateDataset(di, {
                    values: e.target.value
                      .split(",")
                      .map((s: string) => parseFloat(s.trim()))
                      .filter((v: number) => !isNaN(v)),
                  })
                }
              />
            </Row>
            <ColorRow
              label="Color"
              value={ds.color}
              onChange={(v: string) => updateDataset(di, { color: v })}
            />
          </div>
        ))}

        <AddBtn onClick={addDataset}>+ Add Series</AddBtn>
      </Section>

      {/* Appearance */}
      <Section title="Appearance">
        <ColorRow
          label="Title Color"
          value={d.titleColor || "#1e1b4b"}
          onChange={(v: string) => upd({ titleColor: v })}
        />
        <ColorRow
          label="Axis / Grid Color"
          value={d.axisColor || "#94a3b8"}
          onChange={(v: string) => upd({ axisColor: v })}
        />
        <ColorRow
          label="Background"
          value={d.backgroundColor || "#ffffff"}
          onChange={(v: string) => upd({ backgroundColor: v })}
        />
        <div style={{ display: "flex", flexDirection: "column" }}>
          {TOGGLE_KEYS.map(([key, label]) => (
            <CheckRow
              key={key}
              label={label}
              checked={!!(d as unknown as Record<string, unknown>)[key]}
              onChange={(val: boolean) => upd({ [key]: val })}
            />
          ))}
        </div>
      </Section>
    </>
  );
});
ChartPanel.displayName = "ChartPanel";
