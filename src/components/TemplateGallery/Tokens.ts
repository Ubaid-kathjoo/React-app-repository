export const T = {
  accent: "#4f46e5",
  accentLight: "#eef2ff",
  accentHover: "#4338ca",
  border: "#e5e7eb",
  borderLight: "#f3f4f6",
  text: "#111827",
  textSub: "#6b7280",
  textMuted: "#9ca3af",
  bg: "#ffffff",
  surface: "#f9fafb",
  danger: "#ef4444",
  success: "#059669",
  r: "8px",
  rLg: "12px",
  rXl: "16px",
  ff: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
};

export const CAT: Record<string, { bg: string; text: string; dot: string }> = {
  sales: { bg: "#ede9fe", text: "#5b21b6", dot: "#7c3aed" },
  finance: { bg: "#d1fae5", text: "#065f46", dot: "#059669" },
  marketing: { bg: "#fce7f3", text: "#9d174d", dot: "#db2777" },
  report: { bg: "#dbeafe", text: "#1e40af", dot: "#2563eb" },
  custom: { bg: "#f1f5f9", text: "#475569", dot: "#64748b" },
};

export const ACCENT_BY_CAT: Record<string, string> = {
  sales: "#7c3aed",
  finance: "#059669",
  marketing: "#db2777",
  report: "#2563eb",
  custom: "#64748b",
};
