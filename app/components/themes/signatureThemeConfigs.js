// 20 genuinely original portfolio theme families (#21-#40) x 8 curated palettes = 160 IDs (161-320)
// Each layout has a unique structural silhouette with zero overlap against themes #1-#20.

function makePalette(opts) {
  const {
    id,
    layout,
    isLight = false,
    bg,
    surface,
    cardBg,
    accent,
    accent2,
    slabBg,
    slabText,
    btnText,
  } = opts;

  const resolvedBtnText =
    btnText !== undefined
      ? btnText
      : isLight
      ? "#FFFFFF"
      : "#09090B";

  return {
    id,
    layout,
    isLight,
    bg,
    surface: surface || (isLight ? "#F1F5F9" : "#141821"),
    cardBg: cardBg || (isLight ? "#FFFFFF" : "#11151E"),
    cardBorder: isLight ? "rgba(15, 23, 42, 0.12)" : "rgba(255, 255, 255, 0.12)",
    strongBorder: isLight ? "rgba(15, 23, 42, 0.28)" : "rgba(255, 255, 255, 0.26)",
    textPrimary: isLight ? "#0F172A" : "#F8FAFC",
    textSecondary: isLight ? "#334155" : "#CBD5E1",
    textMuted: isLight ? "#64748B" : "#94A3B8",
    accent,
    accent2: accent2 || accent,
    accentSoft: isLight ? `${accent}14` : `${accent}20`,
    accentBorder: isLight ? `${accent}42` : `${accent}52`,
    btnBg: isLight ? "#0F172A" : accent,
    btnText: resolvedBtnText,
    navBg: isLight ? `${bg}EE` : `${bg}E6`,
    slabBg: slabBg || accent,
    slabText: slabText || "#FFFFFF",
  };
}

const PALETTES = {
  // Light high-craft palettes
  porcelainTeal: { isLight: true, bg: "#F8F9F7", surface: "#EEF1EC", cardBg: "#FFFFFF", accent: "#0F766E", accent2: "#14B8A6", slabBg: "#0F4C4A", slabText: "#FFFFFF", btnText: "#FFFFFF" },
  alabasterCobalt: { isLight: true, bg: "#F5F7FC", surface: "#E8EEF9", cardBg: "#FFFFFF", accent: "#1D4ED8", accent2: "#3B82F6", slabBg: "#1E3A8A", slabText: "#FFFFFF", btnText: "#FFFFFF" },
  warmLinenAmber: { isLight: true, bg: "#FAF6F0", surface: "#F0E7DA", cardBg: "#FFFFFF", accent: "#B45309", accent2: "#D97706", slabBg: "#78350F", slabText: "#FFFFFF", btnText: "#FFFFFF" },
  sageEmerald: { isLight: true, bg: "#F3F8F5", surface: "#E3EFE8", cardBg: "#FFFFFF", accent: "#047857", accent2: "#10B981", slabBg: "#064E3B", slabText: "#FFFFFF", btnText: "#FFFFFF" },
  ivoryBurgundy: { isLight: true, bg: "#FDF6F7", surface: "#F5E6E9", cardBg: "#FFFFFF", accent: "#BE123C", accent2: "#E11D48", slabBg: "#881337", slabText: "#FFFFFF", btnText: "#FFFFFF" },
  blushPink: { isLight: true, bg: "#FDF2F8", surface: "#FCE7F3", cardBg: "#FFFFFF", accent: "#DB2777", accent2: "#EC4899", slabBg: "#9D174D", slabText: "#FFFFFF", btnText: "#FFFFFF" },
  lavenderPlum: { isLight: true, bg: "#F7F5FC", surface: "#EAE4F8", cardBg: "#FFFFFF", accent: "#6D28D9", accent2: "#8B5CF6", slabBg: "#4C1D95", slabText: "#FFFFFF", btnText: "#FFFFFF" },
  studioWhite: { isLight: true, bg: "#FFFFFF", surface: "#F4F4F5", cardBg: "#FAFAFA", accent: "#18181B", accent2: "#52525B", slabBg: "#18181B", slabText: "#FFFFFF", btnText: "#FFFFFF" },
  bauhausPaper: { isLight: true, bg: "#F7F4EC", surface: "#ECE6D8", cardBg: "#FFFFFF", accent: "#DC2626", accent2: "#2563EB", slabBg: "#B91C1C", slabText: "#FFFFFF", btnText: "#FFFFFF" },
  corkCream: { isLight: true, bg: "#F5EFE6", surface: "#EBE2D4", cardBg: "#FFFDF9", accent: "#C2410C", accent2: "#EA580C", slabBg: "#9A3412", slabText: "#FFFFFF", btnText: "#FFFFFF" },
  skyLight: { isLight: true, bg: "#F0F9FF", surface: "#E0F2FE", cardBg: "#FFFFFF", accent: "#0284C7", accent2: "#0EA5E9", slabBg: "#075985", slabText: "#FFFFFF", btnText: "#FFFFFF" },
  coralOrange: { isLight: true, bg: "#FFF7ED", surface: "#FFEDD5", cardBg: "#FFFFFF", accent: "#EA580C", accent2: "#F97316", slabBg: "#9A3412", slabText: "#FFFFFF", btnText: "#FFFFFF" },
  mintLight: { isLight: true, bg: "#ECFDF5", surface: "#D1FAE5", cardBg: "#FFFFFF", accent: "#059669", accent2: "#10B981", slabBg: "#065F46", slabText: "#FFFFFF", btnText: "#FFFFFF" },

  // Dark high-craft palettes
  obsidianCyan: { isLight: false, bg: "#081016", surface: "#0F1D27", cardBg: "#0C1720", accent: "#22D3EE", accent2: "#38BDF8", slabBg: "#0E2A38", slabText: "#FFFFFF" },
  midnightIndigo: { isLight: false, bg: "#080B18", surface: "#111730", cardBg: "#0D1226", accent: "#6366F1", accent2: "#818CF8", slabBg: "#1E1B4B", slabText: "#FFFFFF", btnText: "#FFFFFF" },
  cinemaNoir: { isLight: false, bg: "#0B0B0D", surface: "#16161A", cardBg: "#111115", accent: "#F59E0B", accent2: "#FBBF24", slabBg: "#271F11", slabText: "#FFFFFF" },
  forestJade: { isLight: false, bg: "#06130E", surface: "#0D231A", cardBg: "#0A1B14", accent: "#34D399", accent2: "#2DD4BF", slabBg: "#064E3B", slabText: "#FFFFFF" },
  velvetRose: { isLight: false, bg: "#140910", surface: "#24101C", cardBg: "#1B0C15", accent: "#FB7185", accent2: "#F472B6", slabBg: "#4C0519", slabText: "#FFFFFF" },
  hotPinkDark: { isLight: false, bg: "#180814", surface: "#260E20", cardBg: "#1E0B19", accent: "#EC4899", accent2: "#F472B6", slabBg: "#831843", slabText: "#FFFFFF", btnText: "#FFFFFF" },
  crimsonDark: { isLight: false, bg: "#170808", surface: "#260E0E", cardBg: "#1E0B0B", accent: "#EF4444", accent2: "#F87171", slabBg: "#7F1D1D", slabText: "#FFFFFF", btnText: "#FFFFFF" },
  tealDark: { isLight: false, bg: "#051416", surface: "#0B2428", cardBg: "#081C1F", accent: "#14B8A6", accent2: "#2DD4BF", slabBg: "#115E59", slabText: "#FFFFFF" },
  silverMonochrome: { isLight: false, bg: "#09090B", surface: "#18181B", cardBg: "#111114", accent: "#E4E4E7", accent2: "#A1A1AA", slabBg: "#27272A", slabText: "#FFFFFF" },
  espressoBrass: { isLight: false, bg: "#110D0A", surface: "#1F1711", cardBg: "#18120D", accent: "#D4AF37", accent2: "#F59E0B", slabBg: "#332510", slabText: "#FFFFFF" },
  blueprintNavy: { isLight: false, bg: "#071730", surface: "#0D254A", cardBg: "#0A1E3D", accent: "#38BDF8", accent2: "#7DD3FC", slabBg: "#0C3163", slabText: "#FFFFFF" },
  graphiteLime: { isLight: false, bg: "#0B0D0B", surface: "#151A15", cardBg: "#101410", accent: "#A3E635", accent2: "#4ADE80", slabBg: "#1F2E12", slabText: "#FFFFFF" },
  plumViolet: { isLight: false, bg: "#0F081B", surface: "#1B1030", cardBg: "#150C25", accent: "#A78BFA", accent2: "#C084FC", slabBg: "#2E1065", slabText: "#FFFFFF" },
};

const FAMILY_DEFS = [
  // 21. BROWSER OS (161-168) - Framed Desktop Studio Application Window
  {
    id: "browser-os",
    layout: "browser-os",
    startId: 161,
    presets: ["obsidianCyan", "alabasterCobalt", "midnightIndigo", "porcelainTeal", "plumViolet", "blushPink", "forestJade", "espressoBrass"],
  },
  // 22. ACCORDION INDEX (169-176) - 4-Col Dossier Strip + Oversized Numbered Catalogue Rows
  {
    id: "accordion-index",
    layout: "accordion-index",
    startId: 169,
    presets: ["studioWhite", "warmLinenAmber", "cinemaNoir", "porcelainTeal", "blushPink", "obsidianCyan", "alabasterCobalt", "plumViolet"],
  },
  // 23. POLAROID STUDIO (177-184) - Tactile Framed Print + Dot-Matrix Gallery Board
  {
    id: "polaroid-studio",
    layout: "polaroid-studio",
    startId: 177,
    presets: ["corkCream", "porcelainTeal", "blushPink", "sageEmerald", "espressoBrass", "lavenderPlum", "alabasterCobalt", "cinemaNoir"],
  },
  // 24. SPLIT MONOLITH (185-192) - Full-Height Saturated Color-Block Left Slab + Crisp Canvas
  {
    id: "split-monolith",
    layout: "split-monolith",
    startId: 185,
    presets: ["alabasterCobalt", "porcelainTeal", "blushPink", "sageEmerald", "warmLinenAmber", "lavenderPlum", "studioWhite", "obsidianCyan"],
  },
  // 25. KANBAN COLUMNS (193-200) - Multi-Column Side-by-Side Studio Board
  {
    id: "kanban-columns",
    layout: "kanban-columns",
    startId: 193,
    presets: ["porcelainTeal", "obsidianCyan", "alabasterCobalt", "plumViolet", "warmLinenAmber", "forestJade", "blushPink", "cinemaNoir"],
  },
  // 26. BAUHAUS GRID (201-208) - Interlocking Geometric Color-Block Poster Grid
  {
    id: "bauhaus-grid",
    layout: "bauhaus-grid",
    startId: 201,
    presets: ["bauhausPaper", "alabasterCobalt", "warmLinenAmber", "cinemaNoir", "sageEmerald", "blushPink", "plumViolet", "obsidianCyan"],
  },
  // 27. FLOATING ISLAND (209-216) - Spatial Translucent Glass Islands + Bottom Quick Dock
  {
    id: "floating-island",
    layout: "floating-island",
    startId: 209,
    presets: ["lavenderPlum", "obsidianCyan", "alabasterCobalt", "blushPink", "porcelainTeal", "midnightIndigo", "sageEmerald", "velvetRose"],
  },
  // 28. CINEMATIC LETTERBOX (217-224) - 21:9 Cinema Frame + Viewfinder Crosshairs
  {
    id: "cinematic-letterbox",
    layout: "cinematic-letterbox",
    startId: 217,
    presets: ["cinemaNoir", "obsidianCyan", "velvetRose", "forestJade", "espressoBrass", "blushPink", "midnightIndigo", "studioWhite"],
  },
  // 29. ID PASS (225-232) - Vertical Credential Pass with Lanyard Notch + Spec Feed
  {
    id: "id-pass",
    layout: "id-pass",
    startId: 225,
    presets: ["alabasterCobalt", "obsidianCyan", "porcelainTeal", "graphiteLime", "blushPink", "plumViolet", "warmLinenAmber", "cinemaNoir"],
  },
  // 30. RIBBON DIAGONAL (233-240) - Sweeping Clipped Diagonal Wedge + Chamfered Corners
  {
    id: "ribbon-diagonal",
    layout: "ribbon-diagonal",
    startId: 233,
    presets: ["midnightIndigo", "bauhausPaper", "forestJade", "blushPink", "obsidianCyan", "warmLinenAmber", "plumViolet", "porcelainTeal"],
  },
  // 31. NOTEBOOK RULED (241-248) - Continuous Vertical Margin Line + Margin-Column Notes
  {
    id: "notebook-ruled",
    layout: "notebook-ruled",
    startId: 241,
    presets: ["warmLinenAmber", "porcelainTeal", "alabasterCobalt", "sageEmerald", "blushPink", "espressoBrass", "lavenderPlum", "obsidianCyan"],
  },
  // 32. MONOGRAM EMBLEM (249-256) - Oversized Ghost Initials Watermark + Oval Portrait
  {
    id: "monogram-emblem",
    layout: "monogram-emblem",
    startId: 249,
    presets: ["espressoBrass", "warmLinenAmber", "studioWhite", "blushPink", "porcelainTeal", "midnightIndigo", "plumViolet", "forestJade"],
  },
  // 33. STAGGERED STEPS (257-264) - Offset Shadow Block Portrait + Hollow Outlined Numerals
  {
    id: "staggered-steps",
    layout: "staggered-steps",
    startId: 257,
    presets: ["graphiteLime", "bauhausPaper", "plumViolet", "alabasterCobalt", "cinemaNoir", "sageEmerald", "blushPink", "warmLinenAmber"],
  },
  // 34. BLUEPRINT CAD (265-272) - Engineering Drawing Sheet + Technical Title Block
  {
    id: "blueprint-cad",
    layout: "blueprint-cad",
    startId: 265,
    presets: ["blueprintNavy", "obsidianCyan", "studioWhite", "graphiteLime", "alabasterCobalt", "forestJade", "blushPink", "plumViolet"],
  },
  // 35. GALLERY EXHIBITION (273-280) - Museum Plaque Wall + Curated FIG. 01 Plinths
  {
    id: "gallery-exhibition",
    layout: "gallery-exhibition",
    startId: 273,
    presets: ["studioWhite", "warmLinenAmber", "espressoBrass", "porcelainTeal", "blushPink", "cinemaNoir", "sageEmerald", "lavenderPlum"],
  },
  // 36. CHECKERBOARD GRID (281-288) - Seamless 0-Gap 4-Quadrant Interlocking Checkerboard
  {
    id: "checkerboard-grid",
    layout: "checkerboard-grid",
    startId: 281,
    presets: ["bauhausPaper", "obsidianCyan", "alabasterCobalt", "cinemaNoir", "sageEmerald", "blushPink", "lavenderPlum", "graphiteLime"],
  },
  // 37. PILL CAPSULES (289-296) - Giant Stadium-Pill Hero + Borderless Soft Capsule UI
  {
    id: "pill-capsules",
    layout: "pill-capsules",
    startId: 289,
    presets: ["sageEmerald", "plumViolet", "lavenderPlum", "obsidianCyan", "blushPink", "forestJade", "warmLinenAmber", "midnightIndigo"],
  },
  // 38. VERTICAL SPINE TABS (297-304) - Interactive Vertical Navigation Rail + Focus Stage
  {
    id: "vertical-spine-tabs",
    layout: "vertical-spine-tabs",
    startId: 297,
    presets: ["midnightIndigo", "porcelainTeal", "obsidianCyan", "alabasterCobalt", "blushPink", "sageEmerald", "espressoBrass", "plumViolet"],
  },
  // 39. LAYERED SHEETS (305-312) - Stepped 3D Paper Deck + Protruding Physical Folder Tabs
  {
    id: "layered-sheets",
    layout: "layered-sheets",
    startId: 305,
    presets: ["corkCream", "alabasterCobalt", "porcelainTeal", "espressoBrass", "blushPink", "obsidianCyan", "sageEmerald", "plumViolet"],
  },
  // 40. HORIZON SPLIT (313-320) - Dramatic Dark-Upper / Crisp-Lower Equator Horizon Inversion
  {
    id: "horizon-split",
    layout: "horizon-split",
    startId: 313,
    presets: ["alabasterCobalt", "porcelainTeal", "warmLinenAmber", "blushPink", "sageEmerald", "lavenderPlum", "studioWhite", "bauhausPaper"],
  },
  // 41. BOOK SPREAD (321-328) - Open Two-Page Editorial Monograph with Center Spine Gutter
  {
    id: "book-spread",
    layout: "book-spread",
    startId: 321,
    presets: ["warmLinenAmber", "studioWhite", "espressoBrass", "porcelainTeal", "blushPink", "obsidianCyan", "sageEmerald", "alabasterCobalt"],
  },
  // 42. TRI PILLAR (329-336) - Three Tall Architectural Vertical Pillars with Center Portrait
  {
    id: "tri-pillar",
    layout: "tri-pillar",
    startId: 329,
    presets: ["obsidianCyan", "porcelainTeal", "blushPink", "alabasterCobalt", "forestJade", "warmLinenAmber", "plumViolet", "cinemaNoir"],
  },
];

export const SIGNATURE_THEME_CONFIGS = {};
export const SIGNATURE_THEME_FAMILIES = [];

// Pool of all distinct curated palettes for greedy max-distance selection (zero similar colors)
const EXTRA_SIGNATURE_POOL = [
  "hotPinkDark",
  "skyLight",
  "coralOrange",
  "crimsonDark",
  "silverMonochrome",
  "graphiteLime",
  "blushPink",
  "lavenderPlum",
  "studioWhite",
  "blueprintNavy",
  "bauhausPaper",
  "alabasterCobalt",
  "sageEmerald",
  "warmLinenAmber",
  "plumViolet",
  "obsidianCyan",
  "cinemaNoir",
  "forestJade",
  "midnightIndigo",
  "tealDark",
  "velvetRose",
];

function hexRgb(hex) {
  const c = String(hex || "#000000").replace("#", "");
  return [parseInt(c.slice(0, 2), 16), parseInt(c.slice(2, 4), 16), parseInt(c.slice(4, 6), 16)];
}

function paletteDistance(a, b) {
  const [ar1, ag1, ab1] = hexRgb(a.accent);
  const [ar2, ag2, ab2] = hexRgb(b.accent);
  const dAcc = Math.hypot(ar1 - ar2, ag1 - ag2, ab1 - ab2);
  // Different light/dark modes are visually distinct even if accent hue is close
  return Boolean(a.isLight) !== Boolean(b.isLight) ? dAcc + 220 : dAcc;
}

FAMILY_DEFS.forEach((fam, famIdx) => {
  const variants = [];
  const chosenBases = [];
  const usedKeys = new Set(fam.presets);

  // Original 8 palettes keep their exact IDs (161-336)
  fam.presets.forEach((presetKey, idx) => {
    const id = fam.startId + idx;
    const base = PALETTES[presetKey];
    chosenBases.push(base);
    const cfg = makePalette({ id, layout: fam.layout, ...base });
    SIGNATURE_THEME_CONFIGS[id] = cfg;
    variants.push({
      id,
      bg: cfg.bg,
      accent: cfg.accent,
      ...(cfg.isLight ? { isLight: true } : {}),
    });
  });

  // Greedily pick 6 extra palettes that MAXIMIZE minimum visual distance from all existing ones
  const extraKeys = [];
  while (extraKeys.length < 6) {
    let bestKey = null;
    let bestScore = -1;
    for (const k of EXTRA_SIGNATURE_POOL) {
      if (usedKeys.has(k) || !PALETTES[k]) continue;
      const cand = PALETTES[k];
      const minDist = Math.min(...chosenBases.map((b) => paletteDistance(cand, b)));
      if (minDist > bestScore) {
        bestScore = minDist;
        bestKey = k;
      }
    }
    if (!bestKey) break;
    usedKeys.add(bestKey);
    chosenBases.push(PALETTES[bestKey]);
    extraKeys.push(bestKey);
  }

  const extraStartId = 457 + famIdx * 6;
  extraKeys.forEach((presetKey, idx) => {
    const id = extraStartId + idx;
    const base = PALETTES[presetKey];
    const cfg = makePalette({ id, layout: fam.layout, ...base });
    SIGNATURE_THEME_CONFIGS[id] = cfg;
    variants.push({
      id,
      bg: cfg.bg,
      accent: cfg.accent,
      ...(cfg.isLight ? { isLight: true } : {}),
    });
  });

  SIGNATURE_THEME_FAMILIES.push({
    id: fam.id,
    variants,
  });
});
