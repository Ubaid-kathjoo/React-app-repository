import { memo, useCallback } from "react";
import { useTemplateStore } from "../../store/templateStore";
import type { Block } from "../../types/template";
import { Row, Inp, ColorRow, Section, CheckRow, AddBtn } from "./index";
import { P } from "./propertiesTheme";

type TableBlock = Extract<Block, { type: "table" }>;

interface TablePanelProps {
  block: TableBlock;
}

export const TablePanel = memo(({ block }: TablePanelProps) => {
  const { updateBlockData } = useTemplateStore();
  const d = block.data;
  const upd = useCallback(
    (patch: Record<string, unknown>) => updateBlockData(block.id, patch),
    [block.id, updateBlockData],
  );

  const updateRow = useCallback(
    (ri: number, key: string, val: string) => {
      upd({
        rows: d.rows.map((r, i) => (i === ri ? { ...r, [key]: val } : r)),
      });
    },
    [d.rows, upd],
  );

  const addRow = useCallback(() => {
    upd({
      rows: [...d.rows, Object.fromEntries(d.columns.map((c) => [c.key, ""]))],
    });
  }, [d.rows, d.columns, upd]);

  return (
    <>
      <Section title="Header Style">
        <ColorRow
          label="Header Background"
          value={d.headerBg || "#4f46e5"}
          onChange={(v: string) => upd({ headerBg: v })}
        />
        <ColorRow
          label="Header Text"
          value={d.headerTextColor || "#ffffff"}
          onChange={(v: string) => upd({ headerTextColor: v })}
        />
      </Section>

      <Section title="Row Style">
        <ColorRow
          label="Text Color"
          value={d.rowTextColor || "#374151"}
          onChange={(v: string) => upd({ rowTextColor: v })}
        />
        <ColorRow
          label="Row Background"
          value={d.rowBg || "#ffffff"}
          onChange={(v: string) => upd({ rowBg: v })}
        />
        <ColorRow
          label="Border Color"
          value={d.borderColor || "#e2e8f0"}
          onChange={(v: string) => upd({ borderColor: v })}
        />
        <CheckRow
          label="Striped Rows"
          checked={d.stripedRows ?? true}
          onChange={(val: boolean) => upd({ stripedRows: val })}
        />
        {d.stripedRows && (
          <ColorRow
            label="Stripe Color"
            value={d.stripedColor || "#f8f9ff"}
            onChange={(v: string) => upd({ stripedColor: v })}
          />
        )}
        <Row label="Font Size">
          <Inp
            type="number"
            min={9}
            max={18}
            value={d.fontSize ?? 12}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              upd({ fontSize: +e.target.value })
            }
          />
        </Row>
      </Section>

      <Section title="Data">
        <div style={{ maxHeight: 200, overflow: "auto" }}>
          <table
            style={{ width: "100%", borderCollapse: "collapse", fontSize: 11 }}
          >
            <thead>
              <tr>
                {d.columns.map((c) => (
                  <th
                    key={c.key}
                    style={{
                      padding: "3px 4px",
                      textAlign: "left",
                      background: "#f8fafc",
                      fontWeight: 600,
                      color: P.textSlate,
                      fontSize: 10,
                    }}
                  >
                    {c.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {d.rows.map((row, ri) => (
                <tr key={ri}>
                  {d.columns.map((col) => (
                    <td key={col.key} style={{ padding: "2px 3px" }}>
                      <input
                        value={row[col.key] ?? ""}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          updateRow(ri, col.key, e.target.value)
                        }
                        style={{
                          width: "100%",
                          border: `1px solid ${P.borderLight}`,
                          borderRadius: 3,
                          padding: "2px 4px",
                          fontSize: 11,
                          background: "#fff",
                          fontFamily: "inherit",
                          outline: "none",
                        }}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ marginTop: 6 }}>
          <AddBtn onClick={addRow}>+ Add Row</AddBtn>
        </div>
      </Section>
    </>
  );
});
TablePanel.displayName = "TablePanel";
