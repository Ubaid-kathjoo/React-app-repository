import { memo } from "react";

interface CanvasGridProps {
  width: number;
  height: number;
  step?: number;
}

export const CanvasGrid = memo(
  ({ width, height, step = 40 }: CanvasGridProps) => {
    const cols = Math.floor(width / step);
    const rows = Math.floor(height / step);

    return (
      <svg
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: 0.05,
        }}
        width={width}
        height={height}
      >
        {/* Vertical lines */}
        {Array.from({ length: cols }, (_, i) => (
          <line
            key={`v${i}`}
            x1={i * step}
            y1={0}
            x2={i * step}
            y2={height}
            stroke="#000"
            strokeWidth="0.5"
          />
        ))}

        {/* Horizontal lines */}
        {Array.from({ length: rows }, (_, i) => (
          <line
            key={`h${i}`}
            x1={0}
            y1={i * step}
            x2={width}
            y2={i * step}
            stroke="#000"
            strokeWidth="0.5"
          />
        ))}
      </svg>
    );
  },
);

CanvasGrid.displayName = "CanvasGrid";
