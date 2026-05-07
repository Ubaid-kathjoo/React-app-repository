import { memo, useState } from "react";
import { LayoutTemplate } from "lucide-react";
import { S } from "./Sidebartheme";

interface LoadTemplateButtonProps {
  onClick: () => void;
}

export const LoadTemplateButton = memo(
  ({ onClick }: LoadTemplateButtonProps) => {
    const [hov, setHov] = useState(false);

    return (
      <div
        style={{
          padding: "10px 14px",
          borderTop: `1px solid ${S.borderLight}`,
        }}
      >
        <button
          onClick={onClick}
          onMouseEnter={() => setHov(true)}
          onMouseLeave={() => setHov(false)}
          style={{
            width: "100%",
            padding: "7px 0",
            borderRadius: 7,
            border: `1.5px dashed ${S.galleryBorder}`,
            background: hov ? S.galleryBgHover : S.galleryBg,
            cursor: "pointer",
            fontSize: 12,
            color: S.galleryColor,
            fontWeight: 500,
            fontFamily: "inherit",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
            transition: "background 0.1s",
          }}
        >
          <LayoutTemplate size={13} />
          Load Template
        </button>
      </div>
    );
  },
);
LoadTemplateButton.displayName = "LoadTemplateButton";
