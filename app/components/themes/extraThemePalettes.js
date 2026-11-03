// Helper to create harmonious ProThemeEngine configs (IDs 101-120)
const mkPro = (layout, isLight, bg, cardBg, cardBorder, surfaceBg, textPrimary, textSecondary, textMuted, accent, accent2, accentSoft, accentBorder, btnBg, btnText, glow1, glow2) => ({
  layout,
  isLight,
  isMono: false,
  bg,
  cardBg,
  cardBorder,
  surfaceBg,
  textPrimary,
  textSecondary,
  textMuted,
  accent,
  accent2,
  accentSoft,
  accentBorder,
  btnBg,
  btnText,
  glow1,
  glow2,
});

export const EXTRA_PRO_CONFIGS = {
  // Theme 6 (Aurora Bento — layout: "bento"): +4 -> 101, 102, 103, 104
  101: mkPro("bento", false, "#16060C", "linear-gradient(155deg, rgba(46,12,25,0.84), rgba(22,6,12,0.95))", "rgba(244,63,94,0.26)", "rgba(244,63,94,0.09)", "#FFF1F2", "#FECDD3", "#FDA4AF", "#F43F5E", "#FB7185", "rgba(244,63,94,0.16)", "rgba(244,63,94,0.40)", "linear-gradient(120deg, #F43F5E, #FB7185)", "#FFFFFF", "rgba(244,63,94,0.24)", "rgba(225,29,72,0.16)"),
  102: mkPro("bento", false, "#04121C", "linear-gradient(155deg, rgba(10,36,56,0.84), rgba(5,19,30,0.95))", "rgba(6,182,212,0.26)", "rgba(6,182,212,0.09)", "#ECFEFF", "#CFFAFE", "#67E8F9", "#06B6D4", "#38BDF8", "rgba(6,182,212,0.16)", "rgba(6,182,212,0.40)", "linear-gradient(120deg, #06B6D4, #38BDF8)", "#04121C", "rgba(6,182,212,0.24)", "rgba(56,189,248,0.16)"),
  103: mkPro("bento", false, "#120F07", "linear-gradient(155deg, rgba(36,30,13,0.84), rgba(18,15,7,0.95))", "rgba(234,179,8,0.26)", "rgba(234,179,8,0.09)", "#FEFCE8", "#FEF08A", "#FDE047", "#EAB308", "#FACC15", "rgba(234,179,8,0.16)", "rgba(234,179,8,0.40)", "linear-gradient(120deg, #EAB308, #FACC15)", "#120F07", "rgba(234,179,8,0.22)", "rgba(250,204,21,0.15)"),
  104: mkPro("bento", true, "#F5F7FB", "#FFFFFF", "#DDE4F0", "#EEF2FA", "#0F172A", "#334155", "#64748B", "#4F46E5", "#06B6D4", "#EEF2FF", "#C7D2FE", "linear-gradient(120deg, #4F46E5, #06B6D4)", "#FFFFFF", "rgba(79,70,229,0.10)", "rgba(6,182,212,0.10)"),

  // Theme 7 (Editorial — layout: "editorial"): +4 -> 105, 106, 107, 108
  105: mkPro("editorial", true, "#FDF6F7", "#FFFFFF", "#F2DCE0", "#FBECEF", "#291017", "#592A36", "#8C5866", "#BE123C", "#E11D48", "#FFF1F2", "#FECDD3", "#291017", "#FFFFFF", "rgba(190,18,60,0.08)", "rgba(225,29,72,0.06)"),
  106: mkPro("editorial", true, "#F4F6F8", "#FFFFFF", "#DCE2E8", "#EBF0F4", "#111827", "#374151", "#6B7280", "#0F766E", "#14B8A6", "#F0FDFA", "#99F6E4", "#111827", "#FFFFFF", "rgba(15,118,110,0.08)", "rgba(20,184,166,0.06)"),
  107: mkPro("editorial", false, "#0E0D0B", "#171512", "rgba(212,175,55,0.24)", "#211E19", "#FAF8F3", "#E2DCD2", "#A89F91", "#D4AF37", "#F3D37A", "rgba(212,175,55,0.14)", "rgba(212,175,55,0.38)", "#D4AF37", "#0E0D0B", "rgba(212,175,55,0.14)", "rgba(184,134,11,0.10)"),
  108: mkPro("editorial", false, "#081217", "#0F1F27", "rgba(45,212,191,0.22)", "#152B36", "#F0FDFA", "#CCFBF1", "#7DD3FC", "#2DD4BF", "#38BDF8", "rgba(45,212,191,0.14)", "rgba(45,212,191,0.36)", "#2DD4BF", "#081217", "rgba(45,212,191,0.16)", "rgba(56,189,248,0.12)"),

  // Theme 8 (Sidebar Pro — layout: "sidebar"): +4 -> 109, 110, 111, 112
  109: mkPro("sidebar", false, "#080B1A", "#101530", "rgba(129,140,248,0.24)", "#171E42", "#F8FAFC", "#CBD5E1", "#94A3B8", "#818CF8", "#38BDF8", "rgba(129,140,248,0.16)", "rgba(129,140,248,0.38)", "linear-gradient(120deg, #6366F1, #38BDF8)", "#FFFFFF", "rgba(99,102,241,0.20)", "rgba(56,189,248,0.14)"),
  110: mkPro("sidebar", true, "#FAF6F0", "#FFFFFF", "#E8DFD3", "#F3ECE2", "#1F1912", "#4B3F31", "#857462", "#B45309", "#D97706", "#FEF3C7", "#FCD34D", "#1F1912", "#FFFFFF", "rgba(180,83,9,0.09)", "rgba(217,119,6,0.06)"),
  111: mkPro("sidebar", false, "#14080C", "#210E15", "rgba(244,63,94,0.24)", "#2E131D", "#FFF1F2", "#FECDD3", "#FDA4AF", "#F43F5E", "#FB7185", "rgba(244,63,94,0.16)", "rgba(244,63,94,0.38)", "linear-gradient(120deg, #E11D48, #FB7185)", "#FFFFFF", "rgba(244,63,94,0.20)", "rgba(225,29,72,0.14)"),
  112: mkPro("sidebar", true, "#F2FAF6", "#FFFFFF", "#D1E9DD", "#E6F5EE", "#0B261C", "#2B5242", "#5D8574", "#059669", "#10B981", "#ECFDF5", "#A7F3D0", "#059669", "#FFFFFF", "rgba(5,150,105,0.09)", "rgba(16,185,129,0.07)"),

  // Theme 9 (Terminal Dev — layout: "terminal"): +4 -> 113, 114, 115, 116
  113: mkPro("terminal", false, "#0C0716", "#160E29", "rgba(168,85,247,0.28)", "rgba(168,85,247,0.09)", "#FAF5FF", "#E9D5FF", "#C084FC", "#A855F7", "#E879F9", "rgba(168,85,247,0.16)", "rgba(168,85,247,0.40)", "linear-gradient(120deg, #A855F7, #C026D3)", "#FFFFFF", "rgba(168,85,247,0.22)", "rgba(192,38,211,0.15)"),
  114: mkPro("terminal", false, "#060B18", "#0D1730", "rgba(59,130,246,0.28)", "rgba(59,130,246,0.09)", "#EFF6FF", "#BFDBFE", "#93C5FD", "#3B82F6", "#60A5FA", "rgba(59,130,246,0.16)", "rgba(59,130,246,0.40)", "linear-gradient(120deg, #3B82F6, #2563EB)", "#FFFFFF", "rgba(59,130,246,0.22)", "rgba(37,99,235,0.15)"),
  115: mkPro("terminal", false, "#090E06", "#131D0C", "rgba(132,204,22,0.28)", "rgba(132,204,22,0.09)", "#F7FEE7", "#D9F99D", "#BEF264", "#84CC16", "#A3E635", "rgba(132,204,22,0.16)", "rgba(132,204,22,0.40)", "linear-gradient(120deg, #84CC16, #A3E635)", "#090E06", "rgba(132,204,22,0.22)", "rgba(163,230,53,0.15)"),
  116: mkPro("terminal", true, "#F5F7FA", "#FFFFFF", "#D8E0EA", "#EDF1F6", "#0F172A", "#334155", "#64748B", "#0284C7", "#0EA5E9", "#E0F2FE", "#7DD3FC", "#0F172A", "#FFFFFF", "rgba(2,132,199,0.09)", "rgba(14,165,233,0.07)"),

  // Theme 10 (Spotlight — layout: "centered"): +4 -> 117, 118, 119, 120
  117: mkPro("centered", false, "#140D06", "linear-gradient(160deg, rgba(44,28,12,0.84), rgba(20,13,6,0.95))", "rgba(245,158,11,0.26)", "rgba(245,158,11,0.09)", "#FFFBEB", "#FDE68A", "#FCD34D", "#F59E0B", "#FB923C", "rgba(245,158,11,0.16)", "rgba(245,158,11,0.40)", "linear-gradient(120deg, #F59E0B, #EA580C)", "#140D06", "rgba(245,158,11,0.24)", "rgba(234,88,12,0.16)"),
  118: mkPro("centered", true, "#F3F8FE", "#FFFFFF", "#D6E5F8", "#EBF3FC", "#0F172A", "#334155", "#64748B", "#0284C7", "#2563EB", "#E0F2FE", "#7DD3FC", "linear-gradient(120deg, #0284C7, #2563EB)", "#FFFFFF", "rgba(2,132,199,0.12)", "rgba(37,99,235,0.08)"),
  119: mkPro("centered", false, "#070D1F", "linear-gradient(160deg, rgba(16,28,64,0.84), rgba(7,13,31,0.95))", "rgba(59,130,246,0.26)", "rgba(59,130,246,0.09)", "#EFF6FF", "#DBEAFE", "#93C5FD", "#3B82F6", "#6366F1", "rgba(59,130,246,0.16)", "rgba(59,130,246,0.40)", "linear-gradient(120deg, #3B82F6, #6366F1)", "#FFFFFF", "rgba(59,130,246,0.24)", "rgba(99,102,241,0.18)"),
  120: mkPro("centered", true, "#F2FBF7", "#FFFFFF", "#CEE9DC", "#E6F6EE", "#0B291E", "#2C5646", "#5E8A78", "#059669", "#14B8A6", "#ECFDF5", "#A7F3D0", "linear-gradient(120deg, #059669, #14B8A6)", "#FFFFFF", "rgba(5,150,105,0.10)", "rgba(20,184,166,0.08)"),
};

// +6 maximally distinct universal colors per Pro family (#6-#10 -> IDs 367-396)
const PRO_POOL = [
  { isLight: true, bg: "#FDF2F8", accent: "#DB2777", make: (l) => mkPro(l, true, "#FDF2F8", "#FFFFFF", "#F5D0E4", "#FCE7F3", "#2A0A1B", "#5A2140", "#8F5373", "#DB2777", "#EC4899", "#FCE7F3", "#F9A8D4", "linear-gradient(120deg, #DB2777, #EC4899)", "#FFFFFF", "rgba(219,39,119,0.11)", "rgba(236,72,153,0.08)") },
  { isLight: false, bg: "#180814", accent: "#EC4899", make: (l) => mkPro(l, false, "#180814", "#240E1F", "rgba(236,72,153,0.28)", "rgba(236,72,153,0.10)", "#FDF2F8", "#FBCFE8", "#F472B6", "#EC4899", "#F472B6", "rgba(236,72,153,0.16)", "rgba(236,72,153,0.40)", "linear-gradient(120deg, #EC4899, #F472B6)", "#FFFFFF", "rgba(236,72,153,0.22)", "rgba(244,114,182,0.15)") },
  { isLight: true, bg: "#F0F9FF", accent: "#0284C7", make: (l) => mkPro(l, true, "#F0F9FF", "#FFFFFF", "#CCE8F9", "#E0F2FE", "#0C2336", "#2B4F6B", "#5A7E99", "#0284C7", "#0EA5E9", "#E0F2FE", "#7DD3FC", "linear-gradient(120deg, #0284C7, #0EA5E9)", "#FFFFFF", "rgba(2,132,199,0.10)", "rgba(14,165,233,0.08)") },
  { isLight: true, bg: "#FFF7ED", accent: "#EA580C", make: (l) => mkPro(l, true, "#FFF7ED", "#FFFFFF", "#F8DBC0", "#FFEDD5", "#291408", "#5C341A", "#8E6347", "#EA580C", "#F97316", "#FFEDD5", "#FDBA74", "linear-gradient(120deg, #EA580C, #F97316)", "#FFFFFF", "rgba(234,88,12,0.10)", "rgba(249,115,22,0.08)") },
  { isLight: false, bg: "#0A1107", accent: "#A3E635", make: (l) => mkPro(l, false, "#0A1107", "#131F0D", "rgba(163,230,53,0.28)", "rgba(163,230,53,0.10)", "#F7FEE7", "#D9F99D", "#BEF264", "#A3E635", "#4ADE80", "rgba(163,230,53,0.16)", "rgba(163,230,53,0.40)", "linear-gradient(120deg, #A3E635, #4ADE80)", "#0A1107", "rgba(163,230,53,0.22)", "rgba(74,222,128,0.14)") },
  { isLight: false, bg: "#09090B", accent: "#E4E4E7", make: (l) => mkPro(l, false, "#09090B", "#141417", "rgba(228,228,231,0.22)", "rgba(228,228,231,0.08)", "#FAFAFA", "#D4D4D8", "#A1A1AA", "#E4E4E7", "#A1A1AA", "rgba(228,228,231,0.14)", "rgba(228,228,231,0.34)", "#FAFAFA", "#09090B", "rgba(228,228,231,0.12)", "rgba(161,161,170,0.08)") },
  { isLight: true, bg: "#F7F5FC", accent: "#7C3AED", make: (l) => mkPro(l, true, "#F7F5FC", "#FFFFFF", "#DDD6FE", "#EDE9FE", "#1E1038", "#452A73", "#7358A1", "#7C3AED", "#8B5CF6", "#F5F3FF", "#C4B5FD", "linear-gradient(120deg, #7C3AED, #8B5CF6)", "#FFFFFF", "rgba(124,58,237,0.10)", "rgba(139,92,246,0.08)") },
  { isLight: true, bg: "#FFFFFF", accent: "#18181B", make: (l) => mkPro(l, true, "#FFFFFF", "#FAFAFA", "#E4E4E7", "#F4F4F5", "#18181B", "#3F3F46", "#71717A", "#18181B", "#52525B", "#F4F4F5", "#D4D4D8", "#18181B", "#FFFFFF", "rgba(24,24,27,0.06)", "rgba(82,82,91,0.05)") },
  { isLight: true, bg: "#ECFDF5", accent: "#059669", make: (l) => mkPro(l, true, "#ECFDF5", "#FFFFFF", "#A7F3D0", "#D1FAE5", "#062B1E", "#1E5542", "#4F8371", "#059669", "#10B981", "#D1FAE5", "#6EE7B7", "linear-gradient(120deg, #059669, #10B981)", "#FFFFFF", "rgba(5,150,105,0.10)", "rgba(16,185,129,0.08)") },
  { isLight: false, bg: "#0E071B", accent: "#A855F7", make: (l) => mkPro(l, false, "#0E071B", "#190E30", "rgba(168,85,247,0.28)", "rgba(168,85,247,0.10)", "#FAF5FF", "#E9D5FF", "#C084FC", "#A855F7", "#C084FC", "rgba(168,85,247,0.16)", "rgba(168,85,247,0.40)", "linear-gradient(120deg, #A855F7, #C084FC)", "#FFFFFF", "rgba(168,85,247,0.22)", "rgba(192,132,252,0.14)") },
  { isLight: false, bg: "#051416", accent: "#14B8A6", make: (l) => mkPro(l, false, "#051416", "#0B2428", "rgba(20,184,166,0.28)", "rgba(20,184,166,0.10)", "#F0FDFA", "#CCFBF1", "#5EEAD4", "#14B8A6", "#2DD4BF", "rgba(20,184,166,0.16)", "rgba(20,184,166,0.40)", "linear-gradient(120deg, #14B8A6, #2DD4BF)", "#051416", "rgba(20,184,166,0.22)", "rgba(45,212,191,0.14)") },
  { isLight: false, bg: "#061124", accent: "#3B82F6", make: (l) => mkPro(l, false, "#061124", "#0D1E3D", "rgba(59,130,246,0.28)", "rgba(59,130,246,0.10)", "#EFF6FF", "#BFDBFE", "#93C5FD", "#3B82F6", "#60A5FA", "rgba(59,130,246,0.16)", "rgba(59,130,246,0.40)", "linear-gradient(120deg, #3B82F6, #60A5FA)", "#FFFFFF", "rgba(59,130,246,0.22)", "rgba(96,165,250,0.14)") },
  { isLight: true, bg: "#FFFBEB", accent: "#B45309", make: (l) => mkPro(l, true, "#FFFBEB", "#FFFFFF", "#FDE68A", "#FEF3C7", "#241907", "#543D16", "#876C3D", "#B45309", "#D97706", "#FEF3C7", "#FCD34D", "linear-gradient(120deg, #B45309, #D97706)", "#FFFFFF", "rgba(180,83,9,0.10)", "rgba(217,119,6,0.08)") },
];

function _rgb(h) {
  const c = String(h || "#000000").replace("#", "");
  return [parseInt(c.slice(0, 2), 16), parseInt(c.slice(2, 4), 16), parseInt(c.slice(4, 6), 16)];
}
function _pDist(a, b) {
  const [r1, g1, b1] = _rgb(a.accent);
  const [r2, g2, b2] = _rgb(b.accent);
  const d = Math.hypot(r1 - r2, g1 - g2, b1 - b2);
  return Boolean(a.isLight) !== Boolean(b.isLight) ? d + 220 : d;
}
function pickFarthestSix(existing, pool) {
  const chosen = [...existing];
  const out = [];
  const used = new Set();
  while (out.length < 6) {
    let bestIdx = -1;
    let bestScore = -1;
    pool.forEach((cand, idx) => {
      if (used.has(idx)) return;
      const minD = Math.min(...chosen.map((e) => _pDist(cand, e)));
      if (minD > bestScore) {
        bestScore = minD;
        bestIdx = idx;
      }
    });
    if (bestIdx === -1) break;
    used.add(bestIdx);
    chosen.push(pool[bestIdx]);
    out.push(pool[bestIdx]);
  }
  return out;
}

export const PRO_EXTRA_SWATCHES = {};
[
  { layout: "bento", start: 367, existing: [{ accent: "#FF5E7E" }, { accent: "#6366F1" }, { accent: "#10B981" }, { accent: "#F97316" }, { accent: "#F43F5E" }, { accent: "#06B6D4" }, { accent: "#EAB308" }, { accent: "#4F46E5", isLight: true }] },
  { layout: "editorial", start: 373, existing: [{ accent: "#C2410C", isLight: true }, { accent: "#059669", isLight: true }, { accent: "#1D4ED8", isLight: true }, { accent: "#9333EA", isLight: true }, { accent: "#BE123C", isLight: true }, { accent: "#0F766E", isLight: true }, { accent: "#D4AF37" }, { accent: "#2DD4BF" }] },
  { layout: "sidebar", start: 379, existing: [{ accent: "#2563EB", isLight: true }, { accent: "#EAB308" }, { accent: "#10B981" }, { accent: "#E11D48", isLight: true }, { accent: "#818CF8" }, { accent: "#B45309", isLight: true }, { accent: "#F43F5E" }, { accent: "#059669", isLight: true }] },
  { layout: "terminal", start: 385, existing: [{ accent: "#10B981" }, { accent: "#F43F5E" }, { accent: "#06B6D4" }, { accent: "#F59E0B" }, { accent: "#A855F7" }, { accent: "#3B82F6" }, { accent: "#84CC16" }, { accent: "#0284C7", isLight: true }] },
  { layout: "centered", start: 391, existing: [{ accent: "#06B6D4" }, { accent: "#E11D48", isLight: true }, { accent: "#A855F7" }, { accent: "#14B8A6" }, { accent: "#F59E0B" }, { accent: "#0284C7", isLight: true }, { accent: "#3B82F6" }, { accent: "#059669", isLight: true }] },
].forEach(({ layout, start, existing }) => {
  const picked = pickFarthestSix(existing, PRO_POOL);
  PRO_EXTRA_SWATCHES[start] = picked.map((item, i) => {
    EXTRA_PRO_CONFIGS[start + i] = item.make(layout);
    return { id: start + i, bg: item.bg, accent: item.accent, ...(item.isLight ? { isLight: true } : {}) };
  });
});

// Curated palette library for EliteThemeEngine (IDs 121-160 — 4 extra palettes per design #11-#20)
const DARK_SPECTRUM = [
  { bg: "#14080E", bandBg: "#200D17", surface: "#2C1320", cardBg: "#1A0A12", cardBorder: "rgba(244,63,94,0.24)", textPrimary: "#FFF1F2", textSecondary: "#FECDD3", textMuted: "#FDA4AF", accent: "#F43F5E", accent2: "#FB7185", accentSoft: "rgba(244,63,94,0.16)", accentBorder: "rgba(244,63,94,0.40)", btnBg: "#F43F5E", btnText: "#FFFFFF", coverBg: "linear-gradient(135deg, #881337, #F43F5E)", railBg: "#4C0519", railText: "#FFF1F2", railMuted: "#FDA4AF" },
  { bg: "#0D0819", bandBg: "#170F2B", surface: "#221640", cardBg: "#130C24", cardBorder: "rgba(168,85,247,0.26)", textPrimary: "#FAF5FF", textSecondary: "#E9D5FF", textMuted: "#C084FC", accent: "#A855F7", accent2: "#C084FC", accentSoft: "rgba(168,85,247,0.16)", accentBorder: "rgba(168,85,247,0.40)", btnBg: "#A855F7", btnText: "#FFFFFF", coverBg: "linear-gradient(135deg, #4C1D95, #A855F7)", railBg: "#2E1065", railText: "#FAF5FF", railMuted: "#D8B4FE" },
  { bg: "#051418", bandBg: "#0B2229", surface: "#11323B", cardBg: "#081C21", cardBorder: "rgba(20,184,166,0.26)", textPrimary: "#F0FDFA", textSecondary: "#CCFBF1", textMuted: "#5EEAD4", accent: "#14B8A6", accent2: "#2DD4BF", accentSoft: "rgba(20,184,166,0.16)", accentBorder: "rgba(20,184,166,0.40)", btnBg: "#14B8A6", btnText: "#041215", coverBg: "linear-gradient(135deg, #115E59, #14B8A6)", railBg: "#134E4A", railText: "#F0FDFA", railMuted: "#99F6E4" },
  { bg: "#140D06", bandBg: "#21160B", surface: "#2E1F10", cardBg: "#1B1209", cardBorder: "rgba(245,158,11,0.26)", textPrimary: "#FFFBEB", textSecondary: "#FDE68A", textMuted: "#FCD34D", accent: "#F59E0B", accent2: "#FBBF24", accentSoft: "rgba(245,158,11,0.16)", accentBorder: "rgba(245,158,11,0.40)", btnBg: "#F59E0B", btnText: "#140D06", coverBg: "linear-gradient(135deg, #78350F, #F59E0B)", railBg: "#451A03", railText: "#FFFBEB", railMuted: "#FDE68A" },
];

const LIGHT_SPECTRUM = [
  { bg: "#F4F7FC", bandBg: "#E6EEF9", surface: "#EBF2FB", cardBg: "#FFFFFF", cardBorder: "#CBD9EC", textPrimary: "#0F172A", textSecondary: "#334155", textMuted: "#64748B", accent: "#2563EB", accent2: "#3B82F6", accentSoft: "#EFF6FF", accentBorder: "#93C5FD", btnBg: "#2563EB", btnText: "#FFFFFF", coverBg: "linear-gradient(135deg, #1E3A8A, #3B82F6)", railBg: "#1E3A8A", railText: "#F8FAFC", railMuted: "#BFDBFE" },
  { bg: "#FDF5F7", bandBg: "#F8E5EA", surface: "#FAEBEF", cardBg: "#FFFFFF", cardBorder: "#EED0D8", textPrimary: "#2A0D16", textSecondary: "#5A2535", textMuted: "#8E5566", accent: "#DB2777", accent2: "#EC4899", accentSoft: "#FDF2F8", accentBorder: "#F9A8D4", btnBg: "#DB2777", btnText: "#FFFFFF", coverBg: "linear-gradient(135deg, #831843, #EC4899)", railBg: "#831843", railText: "#FDF2F8", railMuted: "#FBCFE8" },
  { bg: "#F3FAF6", bandBg: "#E2F3EA", surface: "#E9F6EF", cardBg: "#FFFFFF", cardBorder: "#C5E2D3", textPrimary: "#0B291E", textSecondary: "#2A5443", textMuted: "#5A8372", accent: "#059669", accent2: "#10B981", accentSoft: "#ECFDF5", accentBorder: "#A7F3D0", btnBg: "#059669", btnText: "#FFFFFF", coverBg: "linear-gradient(135deg, #065F46, #10B981)", railBg: "#065F46", railText: "#ECFDF5", railMuted: "#A7F3D0" },
  { bg: "#F9F5FF", bandBg: "#EFE6FE", surface: "#F2EBFE", cardBg: "#FFFFFF", cardBorder: "#DECFFA", textPrimary: "#1E1038", textSecondary: "#452A73", textMuted: "#7358A1", accent: "#7C3AED", accent2: "#8B5CF6", accentSoft: "#F5F3FF", accentBorder: "#C4B5FD", btnBg: "#7C3AED", btnText: "#FFFFFF", coverBg: "linear-gradient(135deg, #4C1D95, #8B5CF6)", railBg: "#3B0764", railText: "#FAF5FF", railMuted: "#DDD6FE" },
];

const mkElite = (layout, isLight, palette, brutalOverride = false) => {
  const base = { layout, isLight, ...palette };
  if (brutalOverride) {
    const ink = isLight ? "#18181B" : palette.accent;
    return {
      ...base,
      cardBorder: ink,
      accentBorder: ink,
      shadowColor: ink,
      bandBg: isLight ? palette.accentSoft : "#1E1E24",
    };
  }
  return base;
};

export const EXTRA_ELITE_CONFIGS = {
  // 11. split-stage (121-124): 2 dark + 2 light
  121: mkElite("split-stage", false, DARK_SPECTRUM[0]),
  122: mkElite("split-stage", false, DARK_SPECTRUM[1]),
  123: mkElite("split-stage", true, LIGHT_SPECTRUM[0]),
  124: mkElite("split-stage", true, LIGHT_SPECTRUM[2]),

  // 12. swiss-poster (125-128): 2 light + 2 dark
  125: mkElite("swiss-poster", true, { ...LIGHT_SPECTRUM[1], cardBorder: "#831843" }),
  126: mkElite("swiss-poster", true, { ...LIGHT_SPECTRUM[2], cardBorder: "#064E3B" }),
  127: mkElite("swiss-poster", false, DARK_SPECTRUM[3]),
  128: mkElite("swiss-poster", false, DARK_SPECTRUM[1]),

  // 13. brutal-studio (129-132): 2 light + 2 dark
  129: mkElite("brutal-studio", true, LIGHT_SPECTRUM[0], true),
  130: mkElite("brutal-studio", true, LIGHT_SPECTRUM[1], true),
  131: mkElite("brutal-studio", false, DARK_SPECTRUM[2], true),
  132: mkElite("brutal-studio", false, DARK_SPECTRUM[0], true),

  // 14. magazine-press (133-136): 2 light + 2 dark
  133: mkElite("magazine-press", true, LIGHT_SPECTRUM[3]),
  134: mkElite("magazine-press", true, LIGHT_SPECTRUM[2]),
  135: mkElite("magazine-press", false, DARK_SPECTRUM[2]),
  136: mkElite("magazine-press", false, DARK_SPECTRUM[1]),

  // 15. folder-tabs (137-140): 2 light + 2 dark
  137: mkElite("folder-tabs", true, LIGHT_SPECTRUM[3]),
  138: mkElite("folder-tabs", true, LIGHT_SPECTRUM[2]),
  139: mkElite("folder-tabs", false, DARK_SPECTRUM[3]),
  140: mkElite("folder-tabs", false, DARK_SPECTRUM[1]),

  // 16. paper-resume (141-144): 3 light + 1 dark
  141: mkElite("paper-resume", true, LIGHT_SPECTRUM[3]),
  142: mkElite("paper-resume", true, { ...LIGHT_SPECTRUM[0], accent: "#0F766E", accent2: "#14B8A6", btnBg: "#0F766E", railBg: "#134E4A", railMuted: "#99F6E4" }),
  143: mkElite("paper-resume", true, { ...LIGHT_SPECTRUM[1], accent: "#B45309", accent2: "#F59E0B", btnBg: "#B45309", railBg: "#291808", railMuted: "#FDE68A" }),
  144: mkElite("paper-resume", false, DARK_SPECTRUM[1]),

  // 17. cover-card (145-148): 2 light + 2 dark
  145: mkElite("cover-card", true, LIGHT_SPECTRUM[2]),
  146: mkElite("cover-card", true, LIGHT_SPECTRUM[1]),
  147: mkElite("cover-card", false, DARK_SPECTRUM[1]),
  148: mkElite("cover-card", false, DARK_SPECTRUM[2]),

  // 18. arch-canvas (149-152): 2 light + 2 dark
  149: mkElite("arch-canvas", true, LIGHT_SPECTRUM[0]),
  150: mkElite("arch-canvas", true, LIGHT_SPECTRUM[1]),
  151: mkElite("arch-canvas", false, DARK_SPECTRUM[0]),
  152: mkElite("arch-canvas", false, DARK_SPECTRUM[3]),

  // 19. center-chronicle (153-156): 2 light + 2 dark
  153: mkElite("center-chronicle", true, LIGHT_SPECTRUM[0]),
  154: mkElite("center-chronicle", true, LIGHT_SPECTRUM[2]),
  155: mkElite("center-chronicle", false, DARK_SPECTRUM[0]),
  156: mkElite("center-chronicle", false, DARK_SPECTRUM[3]),

  // 20. banded-agency (157-160): 2 light + 2 dark
  157: mkElite("banded-agency", true, LIGHT_SPECTRUM[1]),
  158: mkElite("banded-agency", true, LIGHT_SPECTRUM[3]),
  159: mkElite("banded-agency", false, DARK_SPECTRUM[2]),
  160: mkElite("banded-agency", false, DARK_SPECTRUM[0]),
};

// +6 maximally distinct universal colors per Elite family (#11-#20 -> IDs 397-456)
const ELITE_POOL = [
  { isLight: false, bg: "#180814", accent: "#EC4899", p: { bg: "#180814", bandBg: "#240D1E", surface: "#2F1228", cardBg: "#1F0A1A", cardBorder: "rgba(236,72,153,0.26)", textPrimary: "#FDF2F8", textSecondary: "#FBCFE8", textMuted: "#F472B6", accent: "#EC4899", accent2: "#F472B6", accentSoft: "rgba(236,72,153,0.16)", accentBorder: "rgba(236,72,153,0.40)", btnBg: "#EC4899", btnText: "#FFFFFF", coverBg: "linear-gradient(135deg, #831843, #EC4899)", railBg: "#500724", railText: "#FDF2F8", railMuted: "#FBCFE8" } },
  { isLight: true, bg: "#F0F9FF", accent: "#0284C7", p: { bg: "#F0F9FF", bandBg: "#E0F2FE", surface: "#E6F4FE", cardBg: "#FFFFFF", cardBorder: "#BAE6FD", textPrimary: "#0C2336", textSecondary: "#2B4F6B", textMuted: "#5A7E99", accent: "#0284C7", accent2: "#0EA5E9", accentSoft: "#E0F2FE", accentBorder: "#7DD3FC", btnBg: "#0284C7", btnText: "#FFFFFF", coverBg: "linear-gradient(135deg, #075985, #0EA5E9)", railBg: "#0C4A6E", railText: "#F0F9FF", railMuted: "#BAE6FD" } },
  { isLight: true, bg: "#FFF7ED", accent: "#EA580C", p: { bg: "#FFF7ED", bandBg: "#FFEDD5", surface: "#FEF0E1", cardBg: "#FFFFFF", cardBorder: "#FED7AA", textPrimary: "#291408", textSecondary: "#5C341A", textMuted: "#8E6347", accent: "#EA580C", accent2: "#F97316", accentSoft: "#FFEDD5", accentBorder: "#FDBA74", btnBg: "#EA580C", btnText: "#FFFFFF", coverBg: "linear-gradient(135deg, #9A3412, #F97316)", railBg: "#7C2D12", railText: "#FFF7ED", railMuted: "#FED7AA" } },
  { isLight: false, bg: "#0A1107", accent: "#A3E635", p: { bg: "#0A1107", bandBg: "#121D0C", surface: "#192911", cardBg: "#0F180A", cardBorder: "rgba(163,230,53,0.26)", textPrimary: "#F7FEE7", textSecondary: "#D9F99D", textMuted: "#BEF264", accent: "#A3E635", accent2: "#84CC16", accentSoft: "rgba(163,230,53,0.16)", accentBorder: "rgba(163,230,53,0.40)", btnBg: "#A3E635", btnText: "#0A1107", coverBg: "linear-gradient(135deg, #365314, #84CC16)", railBg: "#1A2E05", railText: "#F7FEE7", railMuted: "#D9F99D" } },
  { isLight: false, bg: "#070A1B", accent: "#6366F1", p: { bg: "#070A1B", bandBg: "#0E1433", surface: "#151D47", cardBg: "#0B1029", cardBorder: "rgba(99,102,241,0.28)", textPrimary: "#EEF2FF", textSecondary: "#C7D2FE", textMuted: "#818CF8", accent: "#6366F1", accent2: "#818CF8", accentSoft: "rgba(99,102,241,0.16)", accentBorder: "rgba(99,102,241,0.40)", btnBg: "#6366F1", btnText: "#FFFFFF", coverBg: "linear-gradient(135deg, #312E81, #6366F1)", railBg: "#1E1B4B", railText: "#EEF2FF", railMuted: "#C7D2FE" } },
  { isLight: false, bg: "#09090B", accent: "#E4E4E7", p: { bg: "#09090B", bandBg: "#141417", surface: "#1E1E22", cardBg: "#111114", cardBorder: "rgba(228,228,231,0.22)", textPrimary: "#FAFAFA", textSecondary: "#D4D4D8", textMuted: "#A1A1AA", accent: "#E4E4E7", accent2: "#A1A1AA", accentSoft: "rgba(228,228,231,0.12)", accentBorder: "rgba(228,228,231,0.34)", btnBg: "#FAFAFA", btnText: "#09090B", coverBg: "linear-gradient(135deg, #27272A, #52525B)", railBg: "#18181B", railText: "#FAFAFA", railMuted: "#A1A1AA" } },
  { isLight: true, bg: "#FFFFFF", accent: "#18181B", p: { bg: "#FFFFFF", bandBg: "#F4F4F5", surface: "#F4F4F5", cardBg: "#FAFAFA", cardBorder: "#D4D4D8", textPrimary: "#18181B", textSecondary: "#3F3F46", textMuted: "#71717A", accent: "#18181B", accent2: "#52525B", accentSoft: "#F4F4F5", accentBorder: "#A1A1AA", btnBg: "#18181B", btnText: "#FFFFFF", coverBg: "linear-gradient(135deg, #18181B, #52525B)", railBg: "#18181B", railText: "#FAFAFA", railMuted: "#A1A1AA" } },
  { isLight: true, bg: "#FDF2F8", accent: "#DB2777", p: LIGHT_SPECTRUM[1] },
  { isLight: true, bg: "#F9F5FF", accent: "#7C3AED", p: LIGHT_SPECTRUM[3] },
  { isLight: true, bg: "#F3FAF6", accent: "#059669", p: LIGHT_SPECTRUM[2] },
  { isLight: false, bg: "#051418", accent: "#14B8A6", p: DARK_SPECTRUM[2] },
  { isLight: false, bg: "#140D06", accent: "#F59E0B", p: DARK_SPECTRUM[3] },
  { isLight: true, bg: "#FFFBEB", accent: "#B45309", p: { bg: "#FFFBEB", bandBg: "#FEF3C7", surface: "#FDF4D7", cardBg: "#FFFFFF", cardBorder: "#FDE68A", textPrimary: "#241907", textSecondary: "#543D16", textMuted: "#876C3D", accent: "#B45309", accent2: "#D97706", accentSoft: "#FEF3C7", accentBorder: "#FCD34D", btnBg: "#B45309", btnText: "#FFFFFF", coverBg: "linear-gradient(135deg, #78350F, #D97706)", railBg: "#451A03", railText: "#FFFBEB", railMuted: "#FDE68A" } },
];

export const ELITE_EXTRA_SWATCHES = {};
[
  { layout: "split-stage", start: 397, brutal: false, existing: [{ accent: "#F59E0B" }, { accent: "#38BDF8" }, { accent: "#10B981" }, { accent: "#EA580C", isLight: true }, { accent: "#F43F5E" }, { accent: "#A855F7" }, { accent: "#2563EB", isLight: true }, { accent: "#059669", isLight: true }] },
  { layout: "swiss-poster", start: 403, brutal: false, existing: [{ accent: "#DC2626", isLight: true }, { accent: "#1D4ED8", isLight: true }, { accent: "#A3E635" }, { accent: "#22D3EE" }, { accent: "#DB2777", isLight: true }, { accent: "#059669", isLight: true }, { accent: "#F59E0B" }, { accent: "#A855F7" }] },
  { layout: "brutal-studio", start: 409, brutal: true, existing: [{ accent: "#F59E0B", isLight: true }, { accent: "#34D399", isLight: true }, { accent: "#A855F7", isLight: true }, { accent: "#FACC15" }, { accent: "#2563EB", isLight: true }, { accent: "#DB2777", isLight: true }, { accent: "#14B8A6" }, { accent: "#F43F5E" }] },
  { layout: "magazine-press", start: 415, brutal: false, existing: [{ accent: "#92400E", isLight: true }, { accent: "#D4AF37" }, { accent: "#F43F5E" }, { accent: "#0F766E", isLight: true }, { accent: "#7C3AED", isLight: true }, { accent: "#059669", isLight: true }, { accent: "#14B8A6" }, { accent: "#A855F7" }] },
  { layout: "folder-tabs", start: 421, brutal: false, existing: [{ accent: "#38BDF8" }, { accent: "#FB7185" }, { accent: "#2563EB", isLight: true }, { accent: "#34D399" }, { accent: "#7C3AED", isLight: true }, { accent: "#059669", isLight: true }, { accent: "#F59E0B" }, { accent: "#A855F7" }] },
  { layout: "paper-resume", start: 427, brutal: false, existing: [{ accent: "#2563EB", isLight: true }, { accent: "#059669", isLight: true }, { accent: "#BE123C", isLight: true }, { accent: "#38BDF8" }, { accent: "#7C3AED", isLight: true }, { accent: "#0F766E", isLight: true }, { accent: "#B45309", isLight: true }, { accent: "#A855F7" }] },
  { layout: "cover-card", start: 433, brutal: false, existing: [{ accent: "#F43F5E" }, { accent: "#3B82F6" }, { accent: "#EAB308" }, { accent: "#4F46E5", isLight: true }, { accent: "#059669", isLight: true }, { accent: "#DB2777", isLight: true }, { accent: "#A855F7" }, { accent: "#14B8A6" }] },
  { layout: "arch-canvas", start: 439, brutal: false, existing: [{ accent: "#8B5CF6" }, { accent: "#06B6D4" }, { accent: "#10B981" }, { accent: "#B45309", isLight: true }, { accent: "#2563EB", isLight: true }, { accent: "#DB2777", isLight: true }, { accent: "#F43F5E" }, { accent: "#F59E0B" }] },
  { layout: "center-chronicle", start: 445, brutal: false, existing: [{ accent: "#6366F1" }, { accent: "#14B8A6" }, { accent: "#EA580C", isLight: true }, { accent: "#DB2777", isLight: true }, { accent: "#2563EB", isLight: true }, { accent: "#059669", isLight: true }, { accent: "#F43F5E" }, { accent: "#F59E0B" }] },
  { layout: "banded-agency", start: 451, brutal: false, existing: [{ accent: "#8B5CF6" }, { accent: "#F97316" }, { accent: "#0284C7", isLight: true }, { accent: "#15803D", isLight: true }, { accent: "#DB2777", isLight: true }, { accent: "#7C3AED", isLight: true }, { accent: "#14B8A6" }, { accent: "#F43F5E" }] },
].forEach(({ layout, start, brutal, existing }) => {
  const picked = pickFarthestSix(existing, ELITE_POOL);
  ELITE_EXTRA_SWATCHES[start] = picked.map((item, i) => {
    EXTRA_ELITE_CONFIGS[start + i] = mkElite(layout, item.isLight, item.p, brutal);
    return { id: start + i, bg: item.bg, accent: item.accent, ...(item.isLight ? { isLight: true } : {}) };
  });
});
