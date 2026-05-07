import { memo, useRef } from "react";
import { T } from "./Toolbartheme";

interface TemplateNameInputProps {
  defaultValue: string;
  onCommit: (name: string) => void;
}

export const TemplateNameInput = memo(
  ({ defaultValue, onCommit }: TemplateNameInputProps) => {
    const ref = useRef<HTMLInputElement>(null);

    return (
      <input
        ref={ref}
        defaultValue={defaultValue}
        onKeyDown={(e) => {
          if (e.key === "Enter") ref.current?.blur();
        }}
        onFocus={(e) => (e.currentTarget.style.background = T.groupBg)}
        onBlur={(e) => {
          onCommit(e.target.value);
          e.currentTarget.style.background = "transparent";
        }}
        style={{
          border: "none",
          outline: "none",
          fontSize: "13px",
          fontWeight: 600,
          color: "#111827",
          background: "transparent",
          width: "140px",
          minWidth: 0,
          fontFamily: "inherit",
          padding: "4px 6px",
          borderRadius: "4px",
          flexShrink: 0,
          transition: "background 0.1s",
        }}
      />
    );
  },
);
TemplateNameInput.displayName = "TemplateNameInput";
