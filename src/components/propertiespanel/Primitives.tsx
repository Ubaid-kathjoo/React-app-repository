import { memo } from "react";
import { P } from "./propertiesTheme";

/* ── Field Row with label ────────────────────────────────────────── */
export const Row = memo(
  ({ label, children }: { label: string; children: React.ReactNode }) => (
    <div style={{ marginBottom: 10 }}>
      <label
        style={{
          display: "block",
          fontSize: 10,
          fontWeight: 600,
          color: P.textMuted,
          textTransform: "uppercase",
          letterSpacing: "0.06em",
          marginBottom: 4,
        }}
      >
        {label}
      </label>
      {children}
    </div>
  ),
);
Row.displayName = "Row";

/* ── Mini label (used in Grid2 cells) ───────────────────────────── */
export const MiniLabel = memo(({ children }: { children: React.ReactNode }) => (
  <label
    style={{
      fontSize: 10,
      color: P.textMuted,
      display: "block",
      marginBottom: 3,
    }}
  >
    {children}
  </label>
));
MiniLabel.displayName = "MiniLabel";

/* ── Styled input ────────────────────────────────────────────────── */
export const Inp = memo(
  (props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <input
      {...props}
      style={{
        width: "100%",
        padding: "5px 7px",
        border: `1px solid ${P.borderInput}`,
        borderRadius: 5,
        fontSize: 12,
        color: P.text,
        background: P.inputBg,
        outline: "none",
        boxSizing: "border-box",
        fontFamily: "inherit",
        ...props.style,
      }}
    />
  ),
);
Inp.displayName = "Inp";

/* ── Styled select ───────────────────────────────────────────────── */
interface SelProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  options: { value: string; label: string }[];
}

export const Sel = memo(({ options, ...props }: SelProps) => (
  <select
    {...props}
    style={{
      width: "100%",
      padding: "5px 7px",
      border: `1px solid ${P.borderInput}`,
      borderRadius: 5,
      fontSize: 12,
      color: P.text,
      background: P.inputBg,
      outline: "none",
      fontFamily: "inherit",
      ...props.style,
    }}
  >
    {options.map((o) => (
      <option key={o.value} value={o.value}>
        {o.label}
      </option>
    ))}
  </select>
));
Sel.displayName = "Sel";

/* ── Color Row (swatch + hex input) ─────────────────────────────── */
interface ColorRowProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
}

export const ColorRow = memo(({ label, value, onChange }: ColorRowProps) => (
  <Row label={label}>
    <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
      <input
        type="color"
        value={value || "#000000"}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          onChange(e.target.value)
        }
        style={{
          width: 32,
          height: 28,
          border: `1px solid ${P.borderInput}`,
          borderRadius: 5,
          cursor: "pointer",
          padding: 2,
          flexShrink: 0,
        }}
      />
      <Inp
        value={value || ""}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          onChange(e.target.value)
        }
        style={{ flex: 1 }}
        placeholder="#000000"
      />
    </div>
  </Row>
));
ColorRow.displayName = "ColorRow";

/* ── 2-column grid ───────────────────────────────────────────────── */
export const Grid2 = memo(({ children }: { children: React.ReactNode }) => (
  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
    {children}
  </div>
));
Grid2.displayName = "Grid2";

/* ── Section with divider title ──────────────────────────────────── */
export const Section = memo(
  ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div style={{ marginBottom: 16 }}>
      <div
        style={{
          fontSize: 10,
          fontWeight: 700,
          color: P.textDark,
          textTransform: "uppercase",
          letterSpacing: "0.08em",
          marginBottom: 8,
          paddingBottom: 4,
          borderBottom: `1px solid ${P.borderLight}`,
        }}
      >
        {title}
      </div>
      {children}
    </div>
  ),
);
Section.displayName = "Section";

/* ── Checkbox label row ──────────────────────────────────────────── */
export const CheckRow = memo(
  ({
    label,
    checked,
    onChange,
  }: {
    label: string;
    checked: boolean;
    onChange: (v: boolean) => void;
  }) => (
    <label
      style={{
        display: "flex",
        alignItems: "center",
        gap: 6,
        fontSize: 12,
        color: P.text,
        cursor: "pointer",
        marginBottom: 6,
      }}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          onChange(e.target.checked)
        }
      />
      {label}
    </label>
  ),
);
CheckRow.displayName = "CheckRow";

/* ── Dashed add button ───────────────────────────────────────────── */
export const AddBtn = memo(
  ({
    onClick,
    children,
  }: {
    onClick: () => void;
    children: React.ReactNode;
  }) => (
    <button
      onClick={onClick}
      style={{
        width: "100%",
        padding: "5px",
        border: `1px dashed ${P.borderAccent}`,
        borderRadius: 5,
        background: P.accentSoft,
        cursor: "pointer",
        fontSize: 11,
        color: P.accent,
        fontFamily: "inherit",
      }}
    >
      {children}
    </button>
  ),
);
AddBtn.displayName = "AddBtn";
