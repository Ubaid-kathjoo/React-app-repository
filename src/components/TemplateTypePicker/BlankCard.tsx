import { useState } from "react";

const BlankCard = ({
  color,
  onSelect,
}: {
  color: string;
  onSelect: () => void;
}) => {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      className="ttp-card"
      onClick={onSelect}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        border: `1.5px dashed ${hovered ? color : "#3a3760"}`,
        background: hovered ? `${color}08` : "#14121e",
        boxShadow: hovered ? `0 12px 40px ${color}18` : "none",
      }}
    >
      {/* Preview area */}
      <div
        style={{
          height: 130,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
          borderBottom: `1px dashed ${hovered ? color + "44" : "#2a2740"}`,
        }}
      >
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: 12,
            background: `${color}18`,
            border: `1.5px dashed ${color}55`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path
              d="M9 4V14M4 9H14"
              stroke={color}
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <span
          style={{
            fontSize: 11,
            color: hovered ? color : "#4a4770",
            fontWeight: 500,
            transition: "color 0.2s",
          }}
        >
          Blank canvas
        </span>
      </div>

      <div style={{ padding: "14px 16px 16px" }}>
        <p
          style={{
            color: "#eae8ff",
            fontSize: 14,
            fontWeight: 600,
            margin: 0,
          }}
        >
          Start from scratch
        </p>
        <p
          style={{
            color: "#6b6888",
            fontSize: 11,
            marginTop: 3,
            marginBottom: 0,
          }}
        >
          Empty canvas · 0 blocks
        </p>
        <div
          style={{
            marginTop: 12,
            padding: "8px 0",
            borderRadius: 9,
            fontSize: 12,
            fontWeight: 600,
            color: hovered ? "#0d0b18" : color,
            textAlign: "center",
            background: hovered ? color : `${color}15`,
            border: `1px solid ${color}33`,
            transition: "all 0.18s",
          }}
        >
          → Create blank
        </div>
      </div>
    </button>
  );
};

export default BlankCard;
