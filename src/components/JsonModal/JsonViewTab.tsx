import { memo, useRef } from "react";
import { Lightbulb } from "lucide-react";
import { JsonHighlighter } from "./JsonHighlighter";

interface JsonViewTabProps {
  exportJson: string;
}

export const JsonViewTab = memo(({ exportJson }: JsonViewTabProps) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  return (
    <>
      {/* Scrollable code area */}
      <div style={{ flex: 1, overflow: "auto", padding: "16px 20px" }}>
        {/* Hidden textarea for copy fallback */}
        <textarea
          ref={textareaRef}
          value={exportJson}
          readOnly
          style={{
            position: "absolute",
            opacity: 0,
            pointerEvents: "none",
            width: 1,
            height: 1,
          }}
        />
        <JsonHighlighter json={exportJson} />
      </div>

      {/* Footer */}
      <div
        style={{
          padding: "10px 20px",
          borderTop: "1px solid #1e293b",
          background: "#0f172a",
          flexShrink: 0,
          display: "flex",
          alignItems: "flex-start",
          gap: 8,
        }}
      >
        <Lightbulb
          size={13}
          color="#475569"
          style={{ marginTop: 1, flexShrink: 0 }}
        />
        <p
          style={{ fontSize: 11, color: "#475569", lineHeight: 1.6, margin: 0 }}
        >
          This JSON is the complete template schema. Save it anywhere — file,
          database, localStorage, S3. When you import it back, every block,
          color, chart, table, and page will be restored{" "}
          <strong style={{ color: "#64748b" }}>exactly</strong> as-is.
        </p>
      </div>
    </>
  );
});

JsonViewTab.displayName = "JsonViewTab";
