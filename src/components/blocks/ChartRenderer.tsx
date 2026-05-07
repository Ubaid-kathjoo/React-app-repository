import React, { useEffect, useRef } from "react";
import { ChartBlockData, ChartDataset } from "../../types/template";

interface Props {
  data: ChartBlockData;
  width: number;
  height: number;
}

const PALETTE = [
  "#4f46e5",
  "#059669",
  "#d97706",
  "#e11d48",
  "#0284c7",
  "#7c3aed",
  "#0891b2",
  "#65a30d",
];
const hexToRgba = (hex: string, alpha: number) => {
  const r = parseInt(hex.slice(1, 3), 16),
    g = parseInt(hex.slice(3, 5), 16),
    b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
};

export const ChartRenderer: React.FC<Props> = ({ data, width, height }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    const titleH = data.title ? 22 : 0;
    const legendH = data.showLegend && data.datasets.length > 1 ? 22 : 0;
    const padLeft = 44,
      padRight = 12,
      padTop = titleH + 10,
      padBottom = 32 + legendH;
    const chartW = width - padLeft - padRight;
    const chartH = height - padTop - padBottom;

    const getColor = (ds: ChartDataset, i: number) =>
      ds.color || PALETTE[i % PALETTE.length];

    // Title
    if (data.title) {
      ctx.fillStyle = data.titleColor || "#1e1b4b";
      ctx.font = "500 12px system-ui";
      ctx.fillText(data.title, padLeft, 15);
    }

    const type = data.chartType;

    if (type === "bar" || type === "line" || type === "area") {
      const allVals = data.datasets.flatMap((d) => d.values);
      const maxVal = Math.max(...allVals, 1);
      const minVal = type === "bar" ? 0 : Math.min(...allVals, 0);
      const range = maxVal - minVal;

      // Grid
      if (data.showGrid) {
        const steps = 5;
        ctx.strokeStyle = data.axisColor || "#e2e8f0";
        ctx.lineWidth = 0.5;
        for (let i = 0; i <= steps; i++) {
          const y = padTop + chartH - (i / steps) * chartH;
          ctx.beginPath();
          ctx.moveTo(padLeft, y);
          ctx.lineTo(padLeft + chartW, y);
          ctx.stroke();
          ctx.fillStyle = data.axisColor || "#94a3b8";
          ctx.font = "10px system-ui";
          ctx.textAlign = "right";
          const label = (minVal + (range * i) / steps).toFixed(
            range < 5 ? 1 : 0,
          );
          ctx.fillText(label, padLeft - 4, y + 4);
        }
      }

      // X labels
      ctx.fillStyle = data.axisColor || "#94a3b8";
      ctx.font = "10px system-ui";
      ctx.textAlign = "center";
      const n = data.labels.length;
      const barGroupW = chartW / n;

      data.labels.forEach((lbl, i) => {
        const cx = padLeft + (i + 0.5) * barGroupW;
        ctx.fillText(
          lbl.length > 6 ? lbl.slice(0, 5) + "…" : lbl,
          cx,
          padTop + chartH + 14,
        );
      });

      if (type === "bar") {
        const dsCount = data.datasets.length;
        const barW = Math.max(4, (barGroupW * 0.8) / dsCount);
        data.datasets.forEach((ds, di) => {
          const color = getColor(ds, di);
          ds.values.forEach((val, i) => {
            const h = ((val - minVal) / range) * chartH;
            const x = padLeft + i * barGroupW + barGroupW * 0.1 + di * barW;
            const y = padTop + chartH - h;
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.roundRect(x, y, barW - 2, h, [3, 3, 0, 0]);
            ctx.fill();
            if (data.showValues) {
              ctx.fillStyle = data.axisColor || "#374151";
              ctx.font = "9px system-ui";
              ctx.textAlign = "center";
              ctx.fillText(String(val), x + barW / 2, y - 3);
            }
          });
        });
      } else {
        // Line / Area
        data.datasets.forEach((ds, di) => {
          const color = getColor(ds, di);
          const pts = ds.values.map((val, i) => ({
            x: padLeft + (i + 0.5) * barGroupW,
            y: padTop + chartH - ((val - minVal) / range) * chartH,
          }));

          if (type === "area") {
            ctx.beginPath();
            ctx.moveTo(pts[0].x, padTop + chartH);
            pts.forEach((p) => ctx.lineTo(p.x, p.y));
            ctx.lineTo(pts[pts.length - 1].x, padTop + chartH);
            ctx.closePath();
            ctx.fillStyle = hexToRgba(color, 0.15);
            ctx.fill();
          }

          ctx.beginPath();
          ctx.moveTo(pts[0].x, pts[0].y);
          pts.forEach((p, i) => {
            if (i === 0) return;
            const cp1x = (pts[i - 1].x + p.x) / 2;
            ctx.bezierCurveTo(cp1x, pts[i - 1].y, cp1x, p.y, p.x, p.y);
          });
          ctx.strokeStyle = color;
          ctx.lineWidth = 2;
          ctx.lineJoin = "round";
          ctx.stroke();

          pts.forEach((p) => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
            ctx.fillStyle = color;
            ctx.fill();
            ctx.strokeStyle = "#fff";
            ctx.lineWidth = 1.5;
            ctx.stroke();
          });
        });
      }
    }

    if (type === "pie" || type === "donut") {
      const ds = data.datasets[0];
      const total = ds.values.reduce((a, b) => a + b, 0);
      const cx = padLeft + chartW / 2;
      const cy = padTop + chartH / 2;
      const outerR = Math.min(chartW, chartH) / 2 - 8;
      const innerR = type === "donut" ? outerR * 0.52 : 0;

      let startAngle = -Math.PI / 2;
      ds.values.forEach((val, i) => {
        const sweep = (val / total) * Math.PI * 2;
        const color = PALETTE[i % PALETTE.length];
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, outerR, startAngle, startAngle + sweep);
        if (innerR > 0) {
          ctx.arc(cx, cy, innerR, startAngle + sweep, startAngle, true);
        }
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.fill();
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 2;
        ctx.stroke();

        if (data.showValues) {
          const mid = startAngle + sweep / 2;
          const r = innerR > 0 ? (innerR + outerR) / 2 : outerR * 0.6;
          const tx = cx + Math.cos(mid) * r;
          const ty = cy + Math.sin(mid) * r;
          ctx.fillStyle = "#fff";
          ctx.font = "500 10px system-ui";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(Math.round((val / total) * 100) + "%", tx, ty);
        }
        startAngle += sweep;
      });
      ctx.textBaseline = "alphabetic";

      // Center total for donut
      if (type === "donut") {
        ctx.fillStyle = data.titleColor || "#1e1b4b";
        ctx.font = "600 14px system-ui";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(total + "%", cx, cy - 6);
        ctx.font = "10px system-ui";
        ctx.fillStyle = data.axisColor || "#94a3b8";
        ctx.fillText("total", cx, cy + 9);
        ctx.textBaseline = "alphabetic";
      }
    }

    if ((type as string) === "radar") {
      const ds = data.datasets[0];
      const n = data.labels.length;
      if (n < 3) return;
      const maxVal = Math.max(...ds.values, 1);
      const cx = padLeft + chartW / 2;
      const cy = padTop + chartH / 2 + 4;
      const r = Math.min(chartW, chartH) / 2 - 20;
      const angleStep = (Math.PI * 2) / n;

      // Grid rings
      [0.25, 0.5, 0.75, 1].forEach((scale) => {
        ctx.beginPath();
        for (let i = 0; i < n; i++) {
          const a = -Math.PI / 2 + i * angleStep;
          const px = cx + Math.cos(a) * r * scale;
          const py = cy + Math.sin(a) * r * scale;
          i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.strokeStyle = data.axisColor || "#e2e8f0";
        ctx.lineWidth = 0.5;
        ctx.stroke();
      });

      // Axes
      for (let i = 0; i < n; i++) {
        const a = -Math.PI / 2 + i * angleStep;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
        ctx.strokeStyle = data.axisColor || "#e2e8f0";
        ctx.lineWidth = 0.5;
        ctx.stroke();

        const lx = cx + Math.cos(a) * (r + 16);
        const ly = cy + Math.sin(a) * (r + 16);
        ctx.fillStyle = data.axisColor || "#94a3b8";
        ctx.font = "10px system-ui";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(data.labels[i], lx, ly);
      }

      data.datasets.forEach((ds, di) => {
        const color = getColor(ds, di);
        ctx.beginPath();
        ds.values.forEach((val, i) => {
          const a = -Math.PI / 2 + i * angleStep;
          const dist = (val / maxVal) * r;
          const px = cx + Math.cos(a) * dist;
          const py = cy + Math.sin(a) * dist;
          i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
        });
        ctx.closePath();
        ctx.fillStyle = hexToRgba(color, 0.2);
        ctx.fill();
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.stroke();
      });
      ctx.textBaseline = "alphabetic";
    }

    // Legend
    if (data.showLegend && data.datasets.length > 1) {
      const y = height - legendH + 6;
      let x = padLeft;
      data.datasets.forEach((ds, i) => {
        const color = getColor(ds, i);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.roundRect(x, y, 8, 8, 2);
        ctx.fill();
        ctx.fillStyle = data.axisColor || "#6b7280";
        ctx.font = "10px system-ui";
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillText(ds.label, x + 11, y + 4);
        x += ctx.measureText(ds.label).width + 28;
      });
      ctx.textBaseline = "alphabetic";
    } else if (
      data.showLegend &&
      (data.chartType === "pie" || data.chartType === "donut")
    ) {
      const y = height - legendH + 6;
      let x = padLeft;
      data.labels.forEach((lbl, i) => {
        const color = PALETTE[i % PALETTE.length];
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.roundRect(x, y, 8, 8, 2);
        ctx.fill();
        ctx.fillStyle = data.axisColor || "#6b7280";
        ctx.font = "10px system-ui";
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillText(lbl, x + 11, y + 4);
        x += ctx.measureText(lbl).width + 28;
      });
      ctx.textBaseline = "alphabetic";
    }
  }, [data, width, height]);

  return <canvas ref={canvasRef} style={{ display: "block" }} />;
};
