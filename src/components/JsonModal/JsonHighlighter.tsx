import { memo, useMemo } from "react";

interface JsonHighlighterProps {
  json: string;
}

// Tokenize once per json string change
const tokenizeLine = (line: string): string =>
  line
    .replace(
      /("(?:[^"\\]|\\.)*")\s*:/g,
      '<span style="color:#818cf8">$1</span>:',
    )
    .replace(
      /:\s*("(?:[^"\\]|\\.)*")/g,
      ': <span style="color:#34d399">$1</span>',
    )
    .replace(/:\s*(\d+\.?\d*)/g, ': <span style="color:#f59e0b">$1</span>')
    .replace(
      /:\s*(true|false|null)/g,
      ': <span style="color:#f87171">$1</span>',
    );

export const JsonHighlighter = memo(({ json }: JsonHighlighterProps) => {
  const lines = useMemo(() => json.split("\n").map(tokenizeLine), [json]);

  return (
    <pre
      style={{
        fontFamily: "'JetBrains Mono','Fira Code','Cascadia Code',monospace",
        fontSize: 12,
        lineHeight: 1.7,
        color: "#cbd5e1",
        margin: 0,
      }}
    >
      {lines.map((html, i) => (
        <div key={i} style={{ display: "flex" }}>
          {/* Line number */}
          <span
            style={{
              color: "#475569",
              width: 40,
              textAlign: "right",
              paddingRight: 12,
              flexShrink: 0,
              userSelect: "none",
              fontSize: 11,
            }}
          >
            {i + 1}
          </span>
          {/* Highlighted line */}
          <span
            dangerouslySetInnerHTML={{ __html: html }}
            style={{ flex: 1 }}
          />
        </div>
      ))}
    </pre>
  );
});

JsonHighlighter.displayName = "JsonHighlighter";
