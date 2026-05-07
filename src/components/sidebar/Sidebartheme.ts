// ── Sidebar Design Tokens ─────────────────────────────────────────
export const S = {
  width: "192px",

  // colours
  bg: "#ffffff",
  border: "#e8eaf0",
  borderLight: "#f1f5f9",
  borderInput: "#e2e8f0",

  text: "#374151",
  textMuted: "#94a3b8",
  textSlate: "#64748b",

  activeBg: "#eff6ff",
  activeBorder: "#bfdbfe",
  activeColor: "#1d4ed8",
  activeIconBorder: "#93c5fd",

  itemBg: "#fafafa",
  itemBorder: "#f1f5f9",

  galleryBg: "#fafbff",
  galleryBgHover: "#eff6ff",
  galleryBorder: "#c7d2fe",
  galleryColor: "#4f46e5",

  danger: "#ef4444",

  fontFamily: "system-ui",
} as const;

export type BlockColor = {
  color: string;
  bg: string;
};

export const BLOCK_COLORS: Record<string, BlockColor> = {
  text: { color: "#1d4ed8", bg: "#eff6ff" },
  image: { color: "#059669", bg: "#f0fdf4" },
  chart: { color: "#d97706", bg: "#fffbeb" },
  table: { color: "#7c3aed", bg: "#faf5ff" },
  metric: { color: "#0284c7", bg: "#f0f9ff" },
  divider: { color: "#64748b", bg: "#f8fafc" },
};
