export const CV_TEMPLATES = [
  // ATS Recruiter-Ready Templates (Clean, Photo-Free, 100% ATS-Parsed)
  {
    id: "ats-harvard",
    category: "ats",
    defaultColor: "#0F172A",
    key: "atsHarvard",
    fallbackName: "Harvard Classic ATS",
  },
  {
    id: "ats-executive",
    category: "ats",
    defaultColor: "#1D4ED8",
    key: "atsExecutive",
    fallbackName: "Executive Modern ATS",
  },
  {
    id: "ats-tech",
    category: "ats",
    defaultColor: "#0F766E",
    key: "atsTech",
    fallbackName: "Technical Matrix ATS",
  },

  // Creative Canva-Style Designer Templates (Distinct Visual Layouts)
  {
    id: "canva-sidebar",
    category: "creative",
    defaultColor: "#0F172A",
    key: "canvaSidebar",
    fallbackName: "Dark Sidebar Studio",
  },
  {
    id: "canva-banner",
    category: "creative",
    defaultColor: "#0F766E",
    key: "canvaBanner",
    fallbackName: "Modern Banner Split",
  },
  {
    id: "canva-ribbon",
    category: "creative",
    defaultColor: "#7C3AED",
    key: "canvaRibbon",
    fallbackName: "Creative Timeline",
  },
  {
    id: "canva-editorial",
    category: "creative",
    defaultColor: "#DB2777",
    key: "canvaEditorial",
    fallbackName: "Warm Editorial Card",
  },
  {
    id: "canva-split",
    category: "creative",
    defaultColor: "#15803D",
    key: "canvaSplit",
    fallbackName: "Executive Spine",
  },
];

export const CV_ACCENT_COLORS = [
  { id: "navy", hex: "#0F172A", soft: "#F1F5F9", border: "#CBD5E1" },
  { id: "slate", hex: "#475569", soft: "#F8FAFC", border: "#CBD5E1" },
  { id: "royal", hex: "#1D4ED8", soft: "#EFF6FF", border: "#BFDBFE" },
  { id: "sky", hex: "#0284C7", soft: "#F0F9FF", border: "#BAE6FD" },
  { id: "teal", hex: "#0F766E", soft: "#F0FDFA", border: "#99F6E4" },
  { id: "green", hex: "#15803D", soft: "#F0FDF4", border: "#BBF7D0" },
  { id: "yellow", hex: "#CA8A04", soft: "#FEFCE8", border: "#FEF08A" },
  { id: "orange", hex: "#EA580C", soft: "#FFF7ED", border: "#FED7AA" },
  { id: "red", hex: "#DC2626", soft: "#FEF2F2", border: "#FECACA" },
  { id: "pink", hex: "#DB2777", soft: "#FDF2F8", border: "#FBCFE8" },
  { id: "purple", hex: "#7C3AED", soft: "#F5F3FF", border: "#DDD6FE" },
  { id: "espresso", hex: "#78350F", soft: "#FFFBEB", border: "#FDE68A" },
];

// Mix any custom hex color with white so PDF viewers render crisp solid tints
function mixWithWhite(hex, whiteRatio) {
  const clean = String(hex || "").replace("#", "");
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return "#F1F5F9";
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const mr = Math.round(r + (255 - r) * whiteRatio);
  const mg = Math.round(g + (255 - g) * whiteRatio);
  const mb = Math.round(b + (255 - b) * whiteRatio);
  return `#${mr.toString(16).padStart(2, "0")}${mg.toString(16).padStart(2, "0")}${mb.toString(16).padStart(2, "0")}`;
}

export function getAccentPreset(hex) {
  const normalized = String(hex || "").trim();
  const exact = CV_ACCENT_COLORS.find((c) => c.hex.toLowerCase() === normalized.toLowerCase());
  if (exact) return exact;

  if (/^#[0-9a-fA-F]{6}$/.test(normalized)) {
    return {
      id: "custom",
      hex: normalized,
      soft: mixWithWhite(normalized, 0.92),
      border: mixWithWhite(normalized, 0.72),
    };
  }
  return CV_ACCENT_COLORS[0];
}
