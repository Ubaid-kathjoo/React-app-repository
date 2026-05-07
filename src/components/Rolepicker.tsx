import { useState } from "react";
import { useTemplateStore } from "../store/templateStore";
import { UserRole } from "../types/template";
import { ROLES } from "../utils/templateDefaults";

interface RolePickerProps {
  onRoleSelected: () => void;
}

export const RolePicker = ({ onRoleSelected }: RolePickerProps) => {
  const setUserRole = useTemplateStore((s) => s.setUserRole);
  const [hovered, setHovered] = useState<UserRole | null>(null);

  const handleSelect = (role: UserRole) => {
    setUserRole(role);
    onRoleSelected();
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "#0d0b18",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "system-ui, sans-serif",
        overflow: "hidden",
        gap: 0,
      }}
    >
      {/* Background blobs */}
      {[
        { size: 500, color: "#6c3fc7", top: -160, left: -140 },
        { size: 380, color: "#0f62a8", bottom: -100, right: -80 },
        { size: 280, color: "#7c2d8e", top: "50%", left: "60%" },
      ].map((b, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            borderRadius: "50%",
            width: b.size,
            height: b.size,
            background: b.color,
            filter: "blur(100px)",
            opacity: 0.14,
            pointerEvents: "none",
            top: (b as any).top,
            left: (b as any).left,
            bottom: (b as any).bottom,
            right: (b as any).right,
          }}
        />
      ))}

      {/* Header */}
      <div
        style={{
          textAlign: "center",
          marginBottom: 48,
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Logo mark */}
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
            margin: "0 auto 20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <rect
              x="3"
              y="3"
              width="7"
              height="7"
              rx="2"
              fill="white"
              opacity="0.9"
            />
            <rect
              x="12"
              y="3"
              width="7"
              height="7"
              rx="2"
              fill="white"
              opacity="0.5"
            />
            <rect
              x="3"
              y="12"
              width="7"
              height="7"
              rx="2"
              fill="white"
              opacity="0.5"
            />
            <rect
              x="12"
              y="12"
              width="7"
              height="7"
              rx="2"
              fill="white"
              opacity="0.9"
            />
          </svg>
        </div>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            background: "#1e1a30",
            border: "1px solid #2e2a48",
            borderRadius: 20,
            padding: "4px 12px",
            marginBottom: 16,
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "#34d399",
              display: "inline-block",
            }}
          />
          <span
            style={{ fontSize: 11, color: "#6b7280", letterSpacing: "0.06em" }}
          >
            DEMO MODE — CHOOSE A ROLE
          </span>
        </div>
        <h1
          style={{
            fontSize: 34,
            fontWeight: 700,
            color: "#f0eeff",
            letterSpacing: "-0.8px",
            margin: "0 0 10px",
            lineHeight: 1.15,
          }}
        >
          Who are you today?
        </h1>
        <p style={{ fontSize: 14, color: "#6b6888", margin: 0 }}>
          Select a role to experience the right workflow
        </p>
      </div>

      {/* Role cards */}
      <div
        style={{
          display: "flex",
          gap: 16,
          position: "relative",
          zIndex: 1,
          flexWrap: "wrap",
          justifyContent: "center",
          padding: "0 24px",
        }}
      >
        {ROLES.map(({ role, label, badge, description, color, dot, perms }) => {
          const isHovered = hovered === role;
          return (
            <button
              key={role}
              onClick={() => handleSelect(role)}
              onMouseEnter={() => setHovered(role)}
              onMouseLeave={() => setHovered(null)}
              style={{
                width: 220,
                background: isHovered ? "#1a1730" : "#13111f",
                border: `1px solid ${isHovered ? color + "55" : "#2a2740"}`,
                borderRadius: 20,
                padding: "24px 22px",
                cursor: "pointer",
                textAlign: "left",
                transition: "all 0.2s ease",
                transform: isHovered ? "translateY(-6px)" : "translateY(0)",
                boxShadow: isHovered ? `0 16px 48px ${color}18` : "none",
                outline: "none",
              }}
            >
              {/* Avatar badge */}
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: `${color}18`,
                  border: `1px solid ${color}33`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 16,
                  fontSize: 13,
                  fontWeight: 700,
                  color: color,
                  letterSpacing: "0.04em",
                  transition: "background 0.2s",
                }}
              >
                {badge}
              </div>

              {/* Label + dot */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  marginBottom: 6,
                }}
              >
                <span
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    background: dot,
                    flexShrink: 0,
                    display: "inline-block",
                  }}
                />
                <span
                  style={{
                    fontSize: 15,
                    fontWeight: 650,
                    color: "#eae8ff",
                    letterSpacing: "-0.2px",
                  }}
                >
                  {label}
                </span>
              </div>

              {/* Description */}
              <p
                style={{
                  fontSize: 12,
                  color: "#6b6888",
                  margin: "0 0 18px",
                  lineHeight: 1.5,
                }}
              >
                {description}
              </p>

              {/* Permissions list */}
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {perms.map((p) => (
                  <div
                    key={p}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 7,
                      fontSize: 11,
                      color: "#9896b8",
                    }}
                  >
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                      style={{ flexShrink: 0 }}
                    >
                      <circle
                        cx="6"
                        cy="6"
                        r="5"
                        stroke={color}
                        strokeWidth="1"
                        opacity="0.4"
                      />
                      <path
                        d="M3.5 6L5.2 7.7L8.5 4.5"
                        stroke={color}
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {p}
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div
                style={{
                  marginTop: 20,
                  padding: "9px 0",
                  borderRadius: 10,
                  fontSize: 12,
                  fontWeight: 600,
                  color: isHovered ? "#0d0b18" : color,
                  textAlign: "center",
                  background: isHovered ? color : `${color}15`,
                  border: `1px solid ${color}33`,
                  transition: "all 0.18s",
                  letterSpacing: "0.1px",
                }}
              >
                Continue as {label} →
              </div>
            </button>
          );
        })}
      </div>

      {/* Footer note */}
      <p
        style={{
          position: "relative",
          zIndex: 1,
          marginTop: 40,
          fontSize: 11,
          color: "#3d3a55",
          textAlign: "center",
        }}
      >
        This role selector is for demo purposes only. In production, roles are
        assigned via authentication.
      </p>
    </div>
  );
};
