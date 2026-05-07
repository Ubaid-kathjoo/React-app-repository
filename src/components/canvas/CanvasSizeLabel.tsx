import { memo } from "react";
import { Ruler } from "lucide-react";

interface CanvasSizeLabelProps {
  label: string;
  width: number;
  height: number;
  effectiveScale: number;
  zoom: number;
}

export const CanvasSizeLabel = memo(
  ({ label, width, height, effectiveScale, zoom }: CanvasSizeLabelProps) => {
    return (
      <div
        style={{
          marginBottom: 10,
          display: "flex",
          alignItems: "center",
          gap: 6,
          fontSize: 11,
          fontWeight: 500,
          color: "#94a3b8",
          letterSpacing: "0.05em",
          textTransform: "uppercase",
          userSelect: "none",
        }}
      >
        <Ruler size={12} color="#94a3b8" />
        <span>
          {label} — {width} × {height}px
        </span>
        {zoom !== 1 && (
          <span
            style={{
              marginLeft: 4,
              color: "#cbd5e1",
              fontWeight: 400,
            }}
          >
            · {Math.round(effectiveScale * 100)}%
          </span>
        )}
      </div>
    );
  },
);

CanvasSizeLabel.displayName = "CanvasSizeLabel";
