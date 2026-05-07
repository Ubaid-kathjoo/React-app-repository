import { useState, memo, type ButtonHTMLAttributes } from "react";
import { T } from "./Toolbartheme";

export const Sep = memo(() => (
  <div
    style={{
      width: "1px",
      height: "18px",
      background: T.border,
      flexShrink: 0,
      margin: "0 4px",
    }}
  />
));
Sep.displayName = "Sep";

export const InnerDivider = memo(() => (
  <div
    style={{
      width: "1px",
      height: "16px",
      background: T.border,
      flexShrink: 0,
    }}
  />
));
InnerDivider.displayName = "InnerDivider";

export const Group = memo(({ children }: { children: React.ReactNode }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      background: T.groupBg,
      borderRadius: T.r,
      padding: "2px",
      gap: "1px",
      flexShrink: 0,
    }}
  >
    {children}
  </div>
));
Group.displayName = "Group";

interface GBtnProps {
  onClick: () => void;
  title?: string;
  disabled?: boolean;
  danger?: boolean;
  children: React.ReactNode;
}

export const GBtn = memo(
  ({
    onClick,
    title,
    disabled = false,
    danger = false,
    children,
  }: GBtnProps) => {
    const [hov, setHov] = useState(false);

    return (
      <button
        onClick={onClick}
        title={title}
        disabled={disabled}
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "4px",
          height: "24px",
          padding: "0 8px",
          border: "none",
          borderRadius: "4px",
          cursor: disabled ? "not-allowed" : "pointer",
          fontSize: "12px",
          fontWeight: 500,
          whiteSpace: "nowrap",
          fontFamily: "inherit",
          background:
            hov && !disabled
              ? danger
                ? T.dangerBg
                : "#ffffff"
              : "transparent",
          color: disabled ? T.textDisabled : danger ? T.danger : T.text,
          boxShadow:
            hov && !disabled && !danger ? "0 1px 3px rgba(0,0,0,0.08)" : "none",
          transition: "all 0.1s",
        }}
      >
        {children}
      </button>
    );
  },
);
GBtn.displayName = "GBtn";

interface ToolbarBtnProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "accent";
}

export const ToolbarBtn = memo(
  ({ variant = "secondary", style, children, ...rest }: ToolbarBtnProps) => {
    const variantStyles: Record<string, React.CSSProperties> = {
      primary: {
        background: T.accent,
        color: "#fff",
        border: "none",
        boxShadow: "0 1px 3px rgba(79,70,229,0.35)",
      },
      secondary: {
        background: "#fff",
        color: T.text,
        border: `1px solid ${T.border}`,
      },
      accent: {
        background: T.accentBg,
        color: T.accent,
        border: `1px solid ${T.border}`,
      },
    };

    return (
      <button
        {...rest}
        style={{
          height: "28px",
          padding: "0 12px",
          borderRadius: T.r,
          fontSize: "12px",
          fontWeight: variant === "primary" ? 600 : 500,
          cursor: "pointer",
          fontFamily: "inherit",
          whiteSpace: "nowrap",
          flexShrink: 0,
          ...variantStyles[variant],
          ...style,
        }}
      >
        {children}
      </button>
    );
  },
);
ToolbarBtn.displayName = "ToolbarBtn";
