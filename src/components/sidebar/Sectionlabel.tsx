import { memo } from "react";
import { S } from "./Sidebartheme";

interface SectionLabelProps {
  children: React.ReactNode;
}

export const SectionLabel = memo(({ children }: SectionLabelProps) => (
  <div
    style={{
      fontSize: 10,
      fontWeight: 600,
      color: S.textMuted,
      textTransform: "uppercase",
      letterSpacing: "0.08em",
    }}
  >
    {children}
  </div>
));
SectionLabel.displayName = "SectionLabel";
