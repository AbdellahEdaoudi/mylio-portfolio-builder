"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { handleApiError } from "../../utils/apiErrorHandler";
const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL;
import { useToast } from "../../components/Toast";
import { Loader, CheckCheck, ArrowLeft, ArrowRight, Layout } from "../../components/lucide-react";
import { createPortal } from "react-dom";
import { ThemeMiniPreview, LiveThemePreview } from "./ThemePreview";
import { SIGNATURE_THEME_FAMILIES } from "../../components/themes/signatureThemeConfigs";
import { PRO_EXTRA_SWATCHES, ELITE_EXTRA_SWATCHES } from "../../components/themes/extraThemePalettes";

const mkProExtra = (start) => PRO_EXTRA_SWATCHES[start] || [];
const mkEliteExtra = (start) => ELITE_EXTRA_SWATCHES[start] || [];

const THEME_FAMILIES = [
  {
    id: "classic-glass",
    variants: [
      { id: 1, bg: "#081318", accent: "#2DD4BF" },
      { id: 25, bg: "#100A1D", accent: "#A78BFA" },
      { id: 26, bg: "#071511", accent: "#34D399" },
      { id: 27, bg: "#170A10", accent: "#FB7185" },
      { id: 84, bg: "#071122", accent: "#38BDF8" },
      { id: 85, bg: "#140E0A", accent: "#F59E0B" },
      { id: 86, bg: "#F8F8F6", accent: "#0F766E", isLight: true },
      { id: 87, bg: "#F5F6FA", accent: "#4F46E5", isLight: true },
      { id: 337, bg: "#09090B", accent: "#E4E4E7" },
      { id: 338, bg: "#170909", accent: "#EF4444" },
      { id: 339, bg: "#0B1107", accent: "#A3E635" },
      { id: 340, bg: "#FDF2F8", accent: "#DB2777", isLight: true },
      { id: 341, bg: "#FAF6F0", accent: "#B45309", isLight: true },
      { id: 342, bg: "#F0F9FF", accent: "#0284C7", isLight: true },
    ],
  },
  {
    id: "tabbed-pro",
    variants: [
      { id: 2, bg: "#090D16", accent: "#3B82F6" },
      { id: 3, bg: "#12091E", accent: "#E879F9" },
      { id: 6, bg: "#07140E", accent: "#10B981" },
      { id: 7, bg: "#140A0B", accent: "#F43F5E" },
      { id: 8, bg: "#110F09", accent: "#EAB308" },
      { id: 9, bg: "#140C08", accent: "#F97316" },
      { id: 10, bg: "#070A18", accent: "#818CF8" },
      { id: 13, bg: "#F6F7FB", accent: "#2563EB", isLight: true },
      { id: 343, bg: "#09090B", accent: "#E4E4E7" },
      { id: 344, bg: "#0A1107", accent: "#A3E635" },
      { id: 345, bg: "#06111A", accent: "#06B6D4" },
      { id: 346, bg: "#FDF2F8", accent: "#DB2777", isLight: true },
      { id: 347, bg: "#F2FAF6", accent: "#059669", isLight: true },
      { id: 348, bg: "#FAF6F0", accent: "#B45309", isLight: true },
    ],
  },
  {
    id: "vertical-showcase",
    variants: [
      { id: 4, bg: "#020617", accent: "#10B981" },
      { id: 5, bg: "#09090B", accent: "#FACC15" },
      { id: 12, bg: "#020617", accent: "#3B82F6" },
      { id: 88, bg: "#020617", accent: "#A855F7" },
      { id: 89, bg: "#020617", accent: "#F43F5E" },
      { id: 90, bg: "#020617", accent: "#06B6D4" },
      { id: 91, bg: "#020617", accent: "#F97316" },
      { id: 92, bg: "#020617", accent: "#14B8A6" },
      { id: 349, bg: "#020617", accent: "#EC4899" },
      { id: 350, bg: "#020617", accent: "#6366F1" },
      { id: 351, bg: "#020617", accent: "#E2E8F0" },
      { id: 352, bg: "#020617", accent: "#84CC16" },
      { id: 353, bg: "#020617", accent: "#E879F9" },
      { id: 354, bg: "#020617", accent: "#B91C1C" },
    ],
  },
  {
    id: "space-hud",
    variants: [
      { id: 11, bg: "#050510", accent: "#06B6D4" },
      { id: 28, bg: "#050510", accent: "#A855F7" },
      { id: 29, bg: "#050510", accent: "#10B981" },
      { id: 30, bg: "#050510", accent: "#F59E0B" },
      { id: 93, bg: "#050510", accent: "#F43F5E" },
      { id: 94, bg: "#050510", accent: "#3B82F6" },
      { id: 95, bg: "#050510", accent: "#84CC16" },
      { id: 96, bg: "#050510", accent: "#F97316" },
      { id: 355, bg: "#050510", accent: "#EC4899" },
      { id: 356, bg: "#050510", accent: "#6366F1" },
      { id: 357, bg: "#050510", accent: "#E2E8F0" },
      { id: 358, bg: "#050510", accent: "#E879F9" },
      { id: 359, bg: "#050510", accent: "#B91C1C" },
      { id: 360, bg: "#050510", accent: "#4ADE80" },
    ],
  },
  {
    id: "bento-glass",
    variants: [
      { id: 14, bg: "#09090B", accent: "#2DD4BF" },
      { id: 31, bg: "#09090B", accent: "#A855F7" },
      { id: 32, bg: "#09090B", accent: "#F59E0B" },
      { id: 33, bg: "#09090B", accent: "#0EA5E9" },
      { id: 97, bg: "#09090B", accent: "#F43F5E" },
      { id: 98, bg: "#09090B", accent: "#10B981" },
      { id: 99, bg: "#09090B", accent: "#6366F1" },
      { id: 100, bg: "#09090B", accent: "#F97316" },
      { id: 361, bg: "#09090B", accent: "#EC4899" },
      { id: 362, bg: "#09090B", accent: "#E2E8F0" },
      { id: 363, bg: "#09090B", accent: "#84CC16" },
      { id: 364, bg: "#09090B", accent: "#FDE047" },
      { id: 365, bg: "#09090B", accent: "#D946EF" },
      { id: 366, bg: "#09090B", accent: "#3B82F6" },
    ],
  },
  {
    id: "aurora-bento",
    variants: [
      { id: 15, bg: "#0B0718", accent: "#FF5E7E" },
      { id: 24, bg: "#070B19", accent: "#6366F1" },
      { id: 34, bg: "#051410", accent: "#10B981" },
      { id: 35, bg: "#160B07", accent: "#F97316" },
      { id: 101, bg: "#16060C", accent: "#F43F5E" },
      { id: 102, bg: "#04121C", accent: "#06B6D4" },
      { id: 103, bg: "#120F07", accent: "#EAB308" },
      { id: 104, bg: "#F5F7FB", accent: "#4F46E5", isLight: true },
      ...mkProExtra(367),
    ],
  },
  {
    id: "editorial-magazine",
    variants: [
      { id: 16, bg: "#FAF7F2", accent: "#C2410C", isLight: true },
      { id: 23, bg: "#F4F7F4", accent: "#059669", isLight: true },
      { id: 36, bg: "#F3F6FA", accent: "#1D4ED8", isLight: true },
      { id: 37, bg: "#FAF5FA", accent: "#9333EA", isLight: true },
      { id: 105, bg: "#FDF6F7", accent: "#BE123C", isLight: true },
      { id: 106, bg: "#F4F6F8", accent: "#0F766E", isLight: true },
      { id: 107, bg: "#0E0D0B", accent: "#D4AF37" },
      { id: 108, bg: "#081217", accent: "#2DD4BF" },
      ...mkProExtra(373),
    ],
  },
  {
    id: "sticky-sidebar",
    variants: [
      { id: 17, bg: "#F8FAFC", accent: "#2563EB", isLight: true },
      { id: 18, bg: "#0A0A0C", accent: "#EAB308" },
      { id: 38, bg: "#07110E", accent: "#10B981" },
      { id: 39, bg: "#FFF7F8", accent: "#E11D48", isLight: true },
      { id: 109, bg: "#080B1A", accent: "#818CF8" },
      { id: 110, bg: "#FAF6F0", accent: "#B45309", isLight: true },
      { id: 111, bg: "#14080C", accent: "#F43F5E" },
      { id: 112, bg: "#F2FAF6", accent: "#059669", isLight: true },
      ...mkProExtra(379),
    ],
  },
  {
    id: "cyber-terminal",
    variants: [
      { id: 19, bg: "#050A0E", accent: "#10B981" },
      { id: 22, bg: "#0D0A0C", accent: "#F43F5E" },
      { id: 40, bg: "#040C14", accent: "#06B6D4" },
      { id: 41, bg: "#110D05", accent: "#F59E0B" },
      { id: 113, bg: "#0C0716", accent: "#A855F7" },
      { id: 114, bg: "#060B18", accent: "#3B82F6" },
      { id: 115, bg: "#090E06", accent: "#84CC16" },
      { id: 116, bg: "#F5F7FA", accent: "#0284C7", isLight: true },
      ...mkProExtra(385),
    ],
  },
  {
    id: "centered-spotlight",
    variants: [
      { id: 20, bg: "#04141F", accent: "#06B6D4" },
      { id: 21, bg: "#FFF5F7", accent: "#E11D48", isLight: true },
      { id: 42, bg: "#0D071B", accent: "#A855F7" },
      { id: 43, bg: "#041612", accent: "#14B8A6" },
      { id: 117, bg: "#140D06", accent: "#F59E0B" },
      { id: 118, bg: "#F3F8FE", accent: "#0284C7", isLight: true },
      { id: 119, bg: "#070D1F", accent: "#3B82F6" },
      { id: 120, bg: "#F2FBF7", accent: "#059669", isLight: true },
      ...mkProExtra(391),
    ],
  },
  {
    id: "split-stage",
    variants: [
      { id: 44, bg: "#09090B", accent: "#F59E0B" },
      { id: 45, bg: "#070D19", accent: "#38BDF8" },
      { id: 46, bg: "#05120E", accent: "#10B981" },
      { id: 47, bg: "#F8F7F4", accent: "#EA580C", isLight: true },
      { id: 121, bg: "#14080E", accent: "#F43F5E" },
      { id: 122, bg: "#0D0819", accent: "#A855F7" },
      { id: 123, bg: "#F4F7FC", accent: "#2563EB", isLight: true },
      { id: 124, bg: "#F3FAF6", accent: "#059669", isLight: true },
      ...mkEliteExtra(397),
    ],
  },
  {
    id: "swiss-poster",
    variants: [
      { id: 48, bg: "#F6F5F0", accent: "#DC2626", isLight: true },
      { id: 49, bg: "#F0F5FF", accent: "#1D4ED8", isLight: true },
      { id: 50, bg: "#0B0C0E", accent: "#A3E635" },
      { id: 51, bg: "#0D1117", accent: "#22D3EE" },
      { id: 125, bg: "#FDF5F7", accent: "#DB2777", isLight: true },
      { id: 126, bg: "#F3FAF6", accent: "#059669", isLight: true },
      { id: 127, bg: "#140D06", accent: "#F59E0B" },
      { id: 128, bg: "#0D0819", accent: "#A855F7" },
      ...mkEliteExtra(403),
    ],
  },
  {
    id: "brutal-studio",
    variants: [
      { id: 52, bg: "#FFFDF5", accent: "#F59E0B", isLight: true },
      { id: 53, bg: "#F0FDF4", accent: "#34D399", isLight: true },
      { id: 54, bg: "#FAF5FF", accent: "#A855F7", isLight: true },
      { id: 55, bg: "#111113", accent: "#FACC15" },
      { id: 129, bg: "#F4F7FC", accent: "#2563EB", isLight: true },
      { id: 130, bg: "#FDF5F7", accent: "#DB2777", isLight: true },
      { id: 131, bg: "#051418", accent: "#14B8A6" },
      { id: 132, bg: "#14080E", accent: "#F43F5E" },
      ...mkEliteExtra(409),
    ],
  },
  {
    id: "magazine-press",
    variants: [
      { id: 56, bg: "#FAF7F0", accent: "#92400E", isLight: true },
      { id: 57, bg: "#0E0D0C", accent: "#D4AF37" },
      { id: 58, bg: "#150A0E", accent: "#F43F5E" },
      { id: 59, bg: "#F4F6F8", accent: "#0F766E", isLight: true },
      { id: 133, bg: "#F9F5FF", accent: "#7C3AED", isLight: true },
      { id: 134, bg: "#F3FAF6", accent: "#059669", isLight: true },
      { id: 135, bg: "#051418", accent: "#14B8A6" },
      { id: 136, bg: "#0D0819", accent: "#A855F7" },
      ...mkEliteExtra(415),
    ],
  },
  {
    id: "folder-tabs",
    variants: [
      { id: 60, bg: "#070B16", accent: "#38BDF8" },
      { id: 61, bg: "#130914", accent: "#FB7185" },
      { id: 62, bg: "#EEF2F7", accent: "#2563EB", isLight: true },
      { id: 63, bg: "#041310", accent: "#34D399" },
      { id: 137, bg: "#F9F5FF", accent: "#7C3AED", isLight: true },
      { id: 138, bg: "#F3FAF6", accent: "#059669", isLight: true },
      { id: 139, bg: "#140D06", accent: "#F59E0B" },
      { id: 140, bg: "#0D0819", accent: "#A855F7" },
      ...mkEliteExtra(421),
    ],
  },
  {
    id: "paper-resume",
    variants: [
      { id: 64, bg: "#E2E8F0", accent: "#2563EB", isLight: true },
      { id: 65, bg: "#DDE7E1", accent: "#059669", isLight: true },
      { id: 66, bg: "#EDE2E5", accent: "#BE123C", isLight: true },
      { id: 67, bg: "#050811", accent: "#38BDF8" },
      { id: 141, bg: "#F9F5FF", accent: "#7C3AED", isLight: true },
      { id: 142, bg: "#F4F7FC", accent: "#0F766E", isLight: true },
      { id: 143, bg: "#FDF5F7", accent: "#B45309", isLight: true },
      { id: 144, bg: "#0D0819", accent: "#A855F7" },
      ...mkEliteExtra(427),
    ],
  },
  {
    id: "cover-card",
    variants: [
      { id: 68, bg: "#09090C", accent: "#F43F5E" },
      { id: 69, bg: "#060B18", accent: "#3B82F6" },
      { id: 70, bg: "#0E0C08", accent: "#EAB308" },
      { id: 71, bg: "#F8FAFC", accent: "#4F46E5", isLight: true },
      { id: 145, bg: "#F3FAF6", accent: "#059669", isLight: true },
      { id: 146, bg: "#FDF5F7", accent: "#DB2777", isLight: true },
      { id: 147, bg: "#0D0819", accent: "#A855F7" },
      { id: 148, bg: "#051418", accent: "#14B8A6" },
      ...mkEliteExtra(433),
    ],
  },
  {
    id: "arch-canvas",
    variants: [
      { id: 72, bg: "#08080A", accent: "#8B5CF6" },
      { id: 73, bg: "#060B14", accent: "#06B6D4" },
      { id: 74, bg: "#050E0B", accent: "#10B981" },
      { id: 75, bg: "#FAF8F5", accent: "#B45309", isLight: true },
      { id: 149, bg: "#F4F7FC", accent: "#2563EB", isLight: true },
      { id: 150, bg: "#FDF5F7", accent: "#DB2777", isLight: true },
      { id: 151, bg: "#14080E", accent: "#F43F5E" },
      { id: 152, bg: "#140D06", accent: "#F59E0B" },
      ...mkEliteExtra(439),
    ],
  },
  {
    id: "center-chronicle",
    variants: [
      { id: 76, bg: "#090B1A", accent: "#6366F1" },
      { id: 77, bg: "#061317", accent: "#14B8A6" },
      { id: 78, bg: "#FFFBF5", accent: "#EA580C", isLight: true },
      { id: 79, bg: "#FFF7FA", accent: "#DB2777", isLight: true },
      { id: 153, bg: "#F4F7FC", accent: "#2563EB", isLight: true },
      { id: 154, bg: "#F3FAF6", accent: "#059669", isLight: true },
      { id: 155, bg: "#14080E", accent: "#F43F5E" },
      { id: 156, bg: "#140D06", accent: "#F59E0B" },
      ...mkEliteExtra(445),
    ],
  },
  {
    id: "banded-agency",
    variants: [
      { id: 80, bg: "#070814", accent: "#8B5CF6" },
      { id: 81, bg: "#120A07", accent: "#F97316" },
      { id: 82, bg: "#FFFFFF", accent: "#0284C7", isLight: true },
      { id: 83, bg: "#FFFFFF", accent: "#15803D", isLight: true },
      { id: 157, bg: "#FDF5F7", accent: "#DB2777", isLight: true },
      { id: 158, bg: "#F9F5FF", accent: "#7C3AED", isLight: true },
      { id: 159, bg: "#051418", accent: "#14B8A6" },
      { id: 160, bg: "#14080E", accent: "#F43F5E" },
      ...mkEliteExtra(451),
    ],
  },
  ...SIGNATURE_THEME_FAMILIES,
];

const ALL_THEME_IDS = THEME_FAMILIES.flatMap((f) => f.variants.map((v) => v.id));

const findFamilyByThemeId = (themeId) =>
  THEME_FAMILIES.find((f) => f.variants.some((v) => v.id === themeId));

export default function Theme({ data, setData, content }) {
  const router = useRouter();
  const toast = useToast();
  const user = data?.user || {};
  const [selectedTheme, setSelectedTheme] = useState(user.theme || 1);
  const [loading, setLoading] = useState(false);
  const [pendingTheme, setPendingTheme] = useState(null);
  const [previewTheme, setPreviewTheme] = useState(null);
  const [mounted, setMounted] = useState(false);

  // Track the currently displayed color variant per design family
  const [familySelection, setFamilySelection] = useState(() => {
    const initial = {};
    THEME_FAMILIES.forEach((fam) => {
      const match = fam.variants.find((v) => v.id === (user.theme || 1));
      initial[fam.id] = match ? match.id : fam.variants[0].id;
    });
    return initial;
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock background page scroll while preview modal is open to avoid double scrollbars
  useEffect(() => {
    if (previewTheme !== null) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [previewTheme]);

  const handleNextTheme = () => {
    const currentIndex = ALL_THEME_IDS.indexOf(previewTheme);
    const nextIndex = (currentIndex + 1) % ALL_THEME_IDS.length;
    setPreviewTheme(ALL_THEME_IDS[nextIndex]);
  };

  const handlePrevTheme = () => {
    const currentIndex = ALL_THEME_IDS.indexOf(previewTheme);
    const prevIndex = (currentIndex - 1 + ALL_THEME_IDS.length) % ALL_THEME_IDS.length;
    setPreviewTheme(ALL_THEME_IDS[prevIndex]);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (previewTheme === null) return;
      if (e.key === "ArrowRight") {
        user?.displayLanguage === 'ar' ? handlePrevTheme() : handleNextTheme();
      }
      if (e.key === "ArrowLeft") {
        user?.displayLanguage === 'ar' ? handleNextTheme() : handlePrevTheme();
      }
      if (e.key === "Escape") setPreviewTheme(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [previewTheme, user?.displayLanguage]);

  const handleSave = async () => {
    if (!pendingTheme) return;
    setLoading(true);
    try {
      await axios.put(`${SERVER_URL}/api/users/update/theme`, { theme: pendingTheme }, { withCredentials: true });
      setSelectedTheme(pendingTheme);
      setPendingTheme(null);
      if (setData) {
        setData(prev => ({
          ...prev,
          user: {
            ...(prev?.user || {}),
            theme: pendingTheme
          }
        }));
      }
      localStorage.setItem(`data_${data?.user?.username}`, JSON.stringify({
        ...data,
        user: {
          ...(data?.user || {}),
          theme: pendingTheme
        }
      }));
      toast.success(content?.savedSuccessfully || "Theme saved successfully!");
    } catch (error) {
      await handleApiError({ error, defaultErrorMsg: content?.errorMessage || "Failed to update theme", toast, router });
    } finally {
      setLoading(false);
    }
  };

  const handleThemeClick = (num) => {
    if (selectedTheme === num) {
      setPendingTheme(null);
    } else {
      setPendingTheme(num);
    }
  };

  const handleVariantSelect = (famId, variantId) => {
    setFamilySelection((prev) => ({ ...prev, [famId]: variantId }));
    handleThemeClick(variantId);
  };

  const previewFamilyIndex = previewTheme !== null
    ? THEME_FAMILIES.findIndex((f) => f.variants.some((v) => v.id === previewTheme))
    : -1;
  const previewFamily = previewFamilyIndex >= 0 ? THEME_FAMILIES[previewFamilyIndex] : null;

  const handleSavePreviewTheme = async () => {
    setLoading(true);
    try {
      await axios.put(`${SERVER_URL}/api/users/update/theme`, { theme: previewTheme }, { withCredentials: true });
      setSelectedTheme(previewTheme);
      if (previewFamily) {
        setFamilySelection((prev) => ({ ...prev, [previewFamily.id]: previewTheme }));
      }
      setPendingTheme(null);
      if (setData) {
        setData((prev) => ({
          ...prev,
          user: {
            ...(prev?.user || {}),
            theme: previewTheme,
          },
        }));
      }
      localStorage.setItem(
        `data_${data?.user?.username}`,
        JSON.stringify({
          ...data,
          user: {
            ...(data?.user || {}),
            theme: previewTheme,
          },
        })
      );
      toast.success(content?.savedSuccessfully || "Theme saved successfully!");
      setPreviewTheme(null);
    } catch (error) {
      await handleApiError({ error, defaultErrorMsg: content?.errorMessage || "Failed to update theme", toast, router });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4" dir={user?.displayLanguage === 'ar' ? 'rtl' : 'ltr'}>
      <div className="flex items-center justify-between">
        <h3 className="text-sm sm:text-lg font-semibold text-zinc-900 flex items-center gap-2">
          <Layout className="w-4 h-4 text-zinc-500" strokeWidth={1.75} />
          <span>{content?.selectTheme || "Select Theme"}</span>
        </h3>
        <div className="flex justify-center">
          <button
            onClick={handleSave}
            disabled={loading || !pendingTheme}
            className={`px-3.5 py-2 sm:px-5 sm:py-2 font-medium duration-200 rounded-lg text-white transition-colors text-xs sm:text-sm ${loading || !pendingTheme
              ? "bg-zinc-300 cursor-not-allowed"
              : "bg-zinc-900 hover:bg-zinc-800 cursor-pointer"
              }`}
          >
            {loading ? (
              <Loader className="animate-spin inline-block w-3 h-3 sm:w-5 sm:h-5" />
            ) : (
              content?.save || "Save Theme"
            )}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-3 xl:grid-cols-4 gap-2 sm:gap-4">
        {(() => {
          const indexedFamilies = THEME_FAMILIES.map((fam, origIndex) => ({ fam, origIndex }));
          const savedIdx = indexedFamilies.findIndex(({ fam }) =>
            fam.variants.some((v) => v.id === selectedTheme)
          );
          const orderedFamilies =
            savedIdx > 0
              ? [
                  indexedFamilies[savedIdx],
                  ...indexedFamilies.slice(0, savedIdx),
                  ...indexedFamilies.slice(savedIdx + 1),
                ]
              : indexedFamilies;

          return orderedFamilies.map(({ fam, origIndex: famIndex }) => {
          const activeId = familySelection[fam.id] || fam.variants[0].id;
          const isPending = pendingTheme === activeId;
          const isSaved = selectedTheme === activeId;
          const familyHasSaved = fam.variants.some((v) => v.id === selectedTheme);

          return (
            <div
              key={fam.id}
              className={`relative border-2 sm:border-[3px] rounded-lg sm:rounded-xl transition-all duration-300 group overflow-hidden bg-white flex flex-col ${
                isPending
                  ? "border-yellow-400 scale-[1.01] z-10 shadow-xl"
                  : isSaved
                    ? "border-green-500 shadow-md"
                    : "border-gray-200 hover:border-gray-300 shadow-sm"
              }`}
            >
              {/* Preview Thumbnail */}
              <div
                onClick={() => handleThemeClick(activeId)}
                className="w-full aspect-[4/3] relative overflow-hidden bg-gray-900 cursor-pointer"
              >
                <ThemeMiniPreview themeId={activeId} />

                {/* Mobile Compact Preview Button (fits cleanly inside 3-col cards) */}
                <button
                  type="button"
                  aria-label={content?.preview || "Preview"}
                  onClick={(e) => {
                    e.stopPropagation();
                    setPreviewTheme(activeId);
                  }}
                  className="sm:hidden absolute bottom-1 end-1 z-20 bg-white/95 text-gray-900 p-1 rounded-md flex items-center justify-center shadow-md border border-black/10 active:scale-95"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="15 3 21 3 21 9" />
                    <polyline points="9 21 3 21 3 15" />
                    <line x1="21" y1="3" x2="14" y2="10" />
                    <line x1="3" y1="21" x2="10" y2="14" />
                  </svg>
                </button>

                {/* Desktop Hover Preview Button Overlay */}
                <div className="hidden sm:flex absolute inset-0 bg-black/15 opacity-0 group-hover:opacity-100 transition-all duration-300 items-center justify-center backdrop-blur-[2px]">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setPreviewTheme(activeId);
                    }}
                    className="bg-white/95 hover:bg-white text-gray-900 px-4 py-2 rounded-xl flex items-center gap-2 shadow-2xl transform translate-y-3 group-hover:translate-y-0 transition-all duration-300 text-xs font-bold border border-white/20 hover:scale-105 active:scale-95"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="15 3 21 3 21 9" />
                      <polyline points="9 21 3 21 3 15" />
                      <line x1="21" y1="3" x2="14" y2="10" />
                      <line x1="3" y1="21" x2="10" y2="14" />
                    </svg>
                    {content?.preview || "Preview"}
                  </button>
                </div>

                {familyHasSaved && (
                  <div className="absolute top-1.5 start-1.5 sm:top-2 sm:start-2 w-4 h-4 sm:w-6 sm:h-6 flex items-center justify-center bg-green-500 text-white rounded-full shadow-lg z-20 shrink-0">
                    <CheckCheck className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 shrink-0" />
                  </div>
                )}
              </div>

              {/* Card Footer: Translated Label + Color Swatches */}
              <div className="p-1.5 sm:p-3 bg-white border-t border-gray-100 flex flex-col gap-1.5 sm:gap-2">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[10px] sm:text-sm font-bold text-gray-800 truncate">
                    {content?.themeLabel || "Theme"} {famIndex + 1}
                  </span>
                </div>

                {/* Color Swatch Picker (neat 7x2 grid for 14 colors on mobile & desktop) */}
                <div className="grid grid-cols-7 gap-1 justify-items-center sm:gap-1.5">
                  {fam.variants.map((variant, vIdx) => {
                    const isCurrent = activeId === variant.id;
                    const isVariantSaved = selectedTheme === variant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        aria-label={`${content?.themeLabel || "Theme"} ${famIndex + 1} - ${vIdx + 1}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleVariantSelect(fam.id, variant.id);
                        }}
                        className={`relative w-3 h-3 sm:w-5 sm:h-5 rounded-full transition-all duration-200 flex items-center justify-center ${
                          isCurrent
                            ? "ring-1 sm:ring-2 ring-offset-1 sm:ring-offset-2 ring-gray-900 scale-110"
                            : "hover:scale-110 opacity-85 hover:opacity-100"
                        } ${variant.isLight ? "border border-gray-300" : "border border-black/15"}`}
                        style={{
                          background: `linear-gradient(135deg, ${variant.bg} 50%, ${variant.accent} 50%)`,
                        }}
                      >
                        {isVariantSaved && (
                          <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-green-400 ring-1 ring-white shadow" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        });
        })()}
      </div>

      {/* Full Preview Modal */}
      {mounted && previewTheme !== null && createPortal(
        <div
          dir={user?.displayLanguage === 'ar' ? 'rtl' : 'ltr'}
          className="fixed inset-0 h-[100dvh] z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-sm p-2 sm:p-4 transition-opacity duration-200"
          onClick={() => setPreviewTheme(null)}
        >
          <div
            className="relative w-full max-w-5xl bg-gray-900 rounded-xl shadow-2xl overflow-hidden flex flex-col h-full max-h-[90dvh] sm:max-h-[94dvh] border border-white/10 transition-transform duration-200"
            style={{ transform: "translateZ(0)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div dir="ltr" className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 p-2.5 sm:p-3 border-b border-gray-800 bg-gray-900 shrink-0">
              <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
                <h3 className="text-white font-bold text-sm sm:text-base">
                  {content?.themeLabel || "Theme"} {previewFamilyIndex >= 0 ? previewFamilyIndex + 1 : previewTheme}
                </h3>

                {/* Live Color Swatches inside Preview Modal */}
                {previewFamily && previewFamily.variants.length > 1 && (
                  <div className="flex flex-wrap items-center gap-1.5 bg-white/5 px-2.5 py-1 rounded-2xl border border-white/10">
                    {previewFamily.variants.map((variant, vIdx) => (
                      <button
                        key={variant.id}
                        type="button"
                        aria-label={`${content?.themeLabel || "Theme"} ${previewFamilyIndex + 1} - ${vIdx + 1}`}
                        onClick={() => {
                          setPreviewTheme(variant.id);
                          setFamilySelection((prev) => ({ ...prev, [previewFamily.id]: variant.id }));
                        }}
                        className={`w-5 h-5 rounded-full transition-all ${
                          previewTheme === variant.id
                            ? "ring-2 ring-white ring-offset-2 ring-offset-gray-900 scale-110"
                            : "opacity-75 hover:opacity-100 hover:scale-105"
                        }`}
                        style={{
                          background: `linear-gradient(135deg, ${variant.bg} 50%, ${variant.accent} 50%)`,
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2 ml-auto">
                <button
                  onClick={handleSavePreviewTheme}
                  disabled={loading}
                  className="sm:hidden px-3 py-1.5 bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-500 hover:to-teal-500 text-white font-bold rounded-lg text-xs shadow-lg transition-all flex items-center gap-1.5 disabled:opacity-50"
                >
                  {loading ? <Loader size={14} className="animate-spin" /> : <CheckCheck size={14} />}
                  {content?.save || "Save Theme"}
                </button>
                <button
                  onClick={() => setPreviewTheme(null)}
                  className="text-gray-400 hover:text-white transition-colors p-1"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                </button>
              </div>
            </div>

            <div className="overflow-y-auto flex-1 bg-gray-900 custom-scrollbar relative">
              {/* Navigation Arrows - Visible on all screens now */}
              <button
                onClick={(e) => { e.stopPropagation(); handlePrevTheme(); }}
                className="fixed left-2 sm:left-4 top-1/2 -translate-y-1/2 z-[10000] p-2 sm:p-3 bg-black/50 hover:bg-black/80 text-white rounded-full transition-all backdrop-blur-md flex items-center justify-center border border-white/10"
                title={content?.previous || "Previous"}
              >
                <ArrowLeft size={20} className="sm:w-6 sm:h-6" />
              </button>

              <button
                onClick={(e) => { e.stopPropagation(); handleNextTheme(); }}
                className="fixed right-2 sm:right-4 top-1/2 -translate-y-1/2 z-[10000] p-2 sm:p-3 bg-black/50 hover:bg-black/80 text-white rounded-full transition-all backdrop-blur-md flex items-center justify-center border border-white/10"
                title={content?.next || "Next"}
              >
                <ArrowRight size={20} className="sm:w-6 sm:h-6" />
              </button>

              <div className="relative w-full">
                <LiveThemePreview
                  themeId={previewTheme}
                  displayLanguage={user?.displayLanguage || "en"}
                />
              </div>
            </div>

            <div dir="ltr" className="hidden sm:flex p-3 border-t border-gray-800 bg-gray-900 shrink-0 justify-end gap-3">
              <button
                onClick={() => setPreviewTheme(null)}
                className="px-4 py-2 text-gray-300 hover:text-white text-sm font-medium"
              >
                {content?.close || "Close"}
              </button>
              <button
                onClick={handleSavePreviewTheme}
                disabled={loading}
                className="px-5 py-2 bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-500 hover:to-teal-500 text-white font-bold rounded-lg text-sm shadow-lg transition-all flex items-center gap-2 disabled:opacity-50"
              >
                {loading ? <Loader size={16} className="animate-spin" /> : <CheckCheck size={16} />}
                {content?.save || "Save Theme"}
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
