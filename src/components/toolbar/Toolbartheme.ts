export const T = {
  // heights
  toolbarH: "40px",
  btnH: "28px",

  // colours
  bg: "#ffffff",
  border: "#e5e7eb", // slate-200
  groupBg: "#f3f4f6", // slate-100
  groupHover: "#e5e7eb",
  text: "#374151", // slate-700
  textMuted: "#9ca3af", // slate-400
  textDisabled: "#d1d5db", // slate-300
  accent: "#4f46e5", // indigo-600
  accentBg: "#eef2ff", // indigo-50
  danger: "#ef4444",
  dangerBg: "#fef2f2",

  // radius
  r: "6px",
  rLg: "8px",
} as const;

export const CATEGORY_OPTIONS = [
  { value: "custom", label: "Custom" },
  { value: "sales", label: "Sales" },
  { value: "finance", label: "Finance" },
  { value: "marketing", label: "Marketing" },
  { value: "report", label: "Report" },
] as const;
