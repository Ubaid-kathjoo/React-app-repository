import { memo, useCallback } from "react";
import { T } from "./Toolbartheme";
import { Group, InnerDivider } from "./ToolbarPrimitives";

interface ZoomBgControlProps {
  zoom: number;
  backgroundColor: string;
  onZoomChange: (zoom: number) => void;
  onBgColorChange: (color: string) => void;
}

const zoomBtnStyle: React.CSSProperties = {
  width: "24px",
  height: "24px",
  border: "none",
  background: "transparent",
  cursor: "pointer",
  fontSize: "14px",
  color: T.text,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "4px",
  fontFamily: "inherit",
};

export const ZoomBgControl = memo(
  ({
    zoom,
    backgroundColor,
    onZoomChange,
    onBgColorChange,
  }: ZoomBgControlProps) => {
    const zoomOut = useCallback(
      () => onZoomChange(Math.max(0.4, parseFloat((zoom - 0.1).toFixed(1)))),
      [zoom, onZoomChange],
    );
    const zoomIn = useCallback(
      () => onZoomChange(Math.min(2, parseFloat((zoom + 0.1).toFixed(1)))),
      [zoom, onZoomChange],
    );
    const zoomReset = useCallback(() => onZoomChange(1), [onZoomChange]);

    return (
      <Group>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            padding: "0 8px",
            height: "24px",
          }}
        >
          <span
            style={{ fontSize: "11px", color: T.textMuted, fontWeight: 500 }}
          >
            Bg
          </span>
          <input
            type="color"
            value={backgroundColor}
            onChange={(e) => onBgColorChange(e.target.value)}
            title="Page background"
            style={{
              width: "20px",
              height: "20px",
              border: `1px solid ${T.border}`,
              borderRadius: "4px",
              padding: "1px",
              cursor: "pointer",
              background: "none",
            }}
          />
        </div>

        <InnerDivider />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            height: "24px",
          }}
        >
          <button onClick={zoomOut} title="Zoom out" style={zoomBtnStyle}>
            −
          </button>
          <span
            style={{
              fontSize: "11px",
              color: T.text,
              fontWeight: 500,
              width: "36px",
              textAlign: "center",
              userSelect: "none",
            }}
          >
            {Math.round(zoom * 100)}%
          </span>
          <button onClick={zoomIn} title="Zoom in" style={zoomBtnStyle}>
            +
          </button>
          <button
            onClick={zoomReset}
            title="Reset zoom"
            style={{
              height: "24px",
              padding: "0 6px",
              border: "none",
              background: "transparent",
              cursor: "pointer",
              fontSize: "11px",
              color: T.textMuted,
              fontWeight: 500,
              borderRadius: "4px",
              fontFamily: "inherit",
            }}
          >
            Fit
          </button>
        </div>
      </Group>
    );
  },
);
ZoomBgControl.displayName = "ZoomBgControl";
