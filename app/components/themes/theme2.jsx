"use client";
import { useState, useEffect } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Code2,
  Briefcase,
  GraduationCap,
  Globe,
  User,
  Layers,
  Wrench,
  Award,
  ArrowUpRight,
  ChevronRight,
} from "../lucide-react";
import QrcodeProfile from "../portfolio/QrcodeProfile";
import Image from "next/image";
import Link from "next/link";
import { getTranslation } from "../../translations/portfolio";
import ImageModal from "../portfolio/ImageModal";
import DownloadResume from "../downloadcv/DownloadResume";

export const THEME2_PALETTES = {
  2: {
    isLight: false,
    bg: "#090D16",
    surface: "#111827",
    surfaceSubtle: "#161F31",
    border: "rgba(255, 255, 255, 0.09)",
    accent: "#3B82F6",
    accentSoft: "rgba(59, 130, 246, 0.14)",
    accentBorder: "rgba(59, 130, 246, 0.32)",
    textPrimary: "#F8FAFC",
    textSecondary: "#CBD5E1",
    textMuted: "#94A3B8",
    btnBg: "#3B82F6",
    btnText: "#FFFFFF",
    navBg: "rgba(9, 13, 22, 0.85)",
    bandGrad: "linear-gradient(135deg, rgba(59,130,246,0.16) 0%, rgba(14,165,233,0.06) 100%)",
  },
  3: {
    isLight: false,
    bg: "#12091E",
    surface: "#1B0F2C",
    surfaceSubtle: "#231438",
    border: "rgba(255, 255, 255, 0.09)",
    accent: "#E879F9",
    accentSoft: "rgba(232, 121, 249, 0.14)",
    accentBorder: "rgba(232, 121, 249, 0.32)",
    textPrimary: "#FAF5FF",
    textSecondary: "#E2D4F0",
    textMuted: "#A897BD",
    btnBg: "#D946EF",
    btnText: "#FFFFFF",
    navBg: "rgba(18, 9, 30, 0.85)",
    bandGrad: "linear-gradient(135deg, rgba(217,70,239,0.18) 0%, rgba(139,92,246,0.08) 100%)",
  },
  6: {
    isLight: false,
    bg: "#07140E",
    surface: "#0E2017",
    surfaceSubtle: "#13291E",
    border: "rgba(255, 255, 255, 0.09)",
    accent: "#10B981",
    accentSoft: "rgba(16, 185, 129, 0.14)",
    accentBorder: "rgba(16, 185, 129, 0.32)",
    textPrimary: "#ECFDF5",
    textSecondary: "#C6E6D8",
    textMuted: "#86B09E",
    btnBg: "#10B981",
    btnText: "#041A11",
    navBg: "rgba(7, 20, 14, 0.85)",
    bandGrad: "linear-gradient(135deg, rgba(16,185,129,0.16) 0%, rgba(52,211,153,0.06) 100%)",
  },
  7: {
    isLight: false,
    bg: "#140A0B",
    surface: "#201113",
    surfaceSubtle: "#291619",
    border: "rgba(255, 255, 255, 0.09)",
    accent: "#F43F5E",
    accentSoft: "rgba(244, 63, 94, 0.14)",
    accentBorder: "rgba(244, 63, 94, 0.32)",
    textPrimary: "#FFF1F2",
    textSecondary: "#E7CCD0",
    textMuted: "#B38E94",
    btnBg: "#F43F5E",
    btnText: "#FFFFFF",
    navBg: "rgba(20, 10, 11, 0.85)",
    bandGrad: "linear-gradient(135deg, rgba(244,63,94,0.18) 0%, rgba(251,113,133,0.06) 100%)",
  },
  8: {
    isLight: false,
    bg: "#110F09",
    surface: "#1B180F",
    surfaceSubtle: "#242014",
    border: "rgba(255, 255, 255, 0.09)",
    accent: "#EAB308",
    accentSoft: "rgba(234, 179, 8, 0.14)",
    accentBorder: "rgba(234, 179, 8, 0.32)",
    textPrimary: "#FEFCE8",
    textSecondary: "#E5DEC8",
    textMuted: "#B0A78B",
    btnBg: "#EAB308",
    btnText: "#171204",
    navBg: "rgba(17, 15, 9, 0.85)",
    bandGrad: "linear-gradient(135deg, rgba(234,179,8,0.16) 0%, rgba(245,158,11,0.06) 100%)",
  },
  9: {
    isLight: false,
    bg: "#140C08",
    surface: "#21140E",
    surfaceSubtle: "#2B1B13",
    border: "rgba(255, 255, 255, 0.09)",
    accent: "#F97316",
    accentSoft: "rgba(249, 115, 22, 0.14)",
    accentBorder: "rgba(249, 115, 22, 0.32)",
    textPrimary: "#FFF7ED",
    textSecondary: "#E8D5C5",
    textMuted: "#B59A84",
    btnBg: "#F97316",
    btnText: "#1F0D04",
    navBg: "rgba(20, 12, 8, 0.85)",
    bandGrad: "linear-gradient(135deg, rgba(249,115,22,0.18) 0%, rgba(251,146,60,0.06) 100%)",
  },
  10: {
    isLight: false,
    bg: "#070A18",
    surface: "#10152B",
    surfaceSubtle: "#161D3A",
    border: "rgba(255, 255, 255, 0.09)",
    accent: "#818CF8",
    accentSoft: "rgba(129, 140, 248, 0.15)",
    accentBorder: "rgba(129, 140, 248, 0.32)",
    textPrimary: "#EEF2FF",
    textSecondary: "#CFD6F0",
    textMuted: "#919BC2",
    btnBg: "#6366F1",
    btnText: "#FFFFFF",
    navBg: "rgba(7, 10, 24, 0.85)",
    bandGrad: "linear-gradient(135deg, rgba(99,102,241,0.18) 0%, rgba(129,140,248,0.06) 100%)",
  },
  13: {
    isLight: true,
    bg: "#F6F7FB",
    surface: "#FFFFFF",
    surfaceSubtle: "#F1F4F9",
    border: "#E2E8F0",
    accent: "#2563EB",
    accentSoft: "#EFF6FF",
    accentBorder: "#BFDBFE",
    textPrimary: "#0F172A",
    textSecondary: "#334155",
    textMuted: "#64748B",
    btnBg: "#0F172A",
    btnText: "#FFFFFF",
    navBg: "rgba(246, 247, 251, 0.88)",
    bandGrad: "linear-gradient(135deg, rgba(37,99,235,0.08) 0%, rgba(59,130,246,0.02) 100%)",
  },
  343: {
    isLight: false,
    bg: "#09090B",
    surface: "#141417",
    surfaceSubtle: "#1D1D21",
    border: "rgba(255, 255, 255, 0.11)",
    accent: "#E4E4E7",
    accentSoft: "rgba(228, 228, 231, 0.12)",
    accentBorder: "rgba(228, 228, 231, 0.30)",
    textPrimary: "#FAFAFA",
    textSecondary: "#D4D4D8",
    textMuted: "#A1A1AA",
    btnBg: "#FAFAFA",
    btnText: "#09090B",
    navBg: "rgba(9, 9, 11, 0.86)",
    bandGrad: "linear-gradient(135deg, rgba(228,228,231,0.12) 0%, rgba(161,161,170,0.04) 100%)",
  },
  344: {
    isLight: false,
    bg: "#0A1107",
    surface: "#131F0D",
    surfaceSubtle: "#1A2B12",
    border: "rgba(255, 255, 255, 0.09)",
    accent: "#A3E635",
    accentSoft: "rgba(163, 230, 53, 0.15)",
    accentBorder: "rgba(163, 230, 53, 0.34)",
    textPrimary: "#F7FEE7",
    textSecondary: "#D9F99D",
    textMuted: "#9AB876",
    btnBg: "#A3E635",
    btnText: "#0A1107",
    navBg: "rgba(10, 17, 7, 0.86)",
    bandGrad: "linear-gradient(135deg, rgba(163,230,53,0.16) 0%, rgba(74,222,128,0.05) 100%)",
  },
  345: {
    isLight: false,
    bg: "#06111A",
    surface: "#0C1E2E",
    surfaceSubtle: "#11283D",
    border: "rgba(255, 255, 255, 0.09)",
    accent: "#06B6D4",
    accentSoft: "rgba(6, 182, 212, 0.15)",
    accentBorder: "rgba(6, 182, 212, 0.34)",
    textPrimary: "#ECFEFF",
    textSecondary: "#CFFAFE",
    textMuted: "#7EB2C2",
    btnBg: "#06B6D4",
    btnText: "#04161D",
    navBg: "rgba(6, 17, 26, 0.86)",
    bandGrad: "linear-gradient(135deg, rgba(6,182,212,0.16) 0%, rgba(56,189,248,0.06) 100%)",
  },
  346: {
    isLight: true,
    bg: "#FDF2F8",
    surface: "#FFFFFF",
    surfaceSubtle: "#FCE7F3",
    border: "#F3CFE2",
    accent: "#DB2777",
    accentSoft: "#FCE7F3",
    accentBorder: "#F9A8D4",
    textPrimary: "#2A0A1B",
    textSecondary: "#5A2140",
    textMuted: "#8F5373",
    btnBg: "#DB2777",
    btnText: "#FFFFFF",
    navBg: "rgba(253, 242, 248, 0.90)",
    bandGrad: "linear-gradient(135deg, rgba(219,39,119,0.09) 0%, rgba(236,72,153,0.03) 100%)",
  },
  347: {
    isLight: true,
    bg: "#F2FAF6",
    surface: "#FFFFFF",
    surfaceSubtle: "#E6F5EE",
    border: "#CBE6D8",
    accent: "#059669",
    accentSoft: "#ECFDF5",
    accentBorder: "#A7F3D0",
    textPrimary: "#0A241A",
    textSecondary: "#265240",
    textMuted: "#598272",
    btnBg: "#059669",
    btnText: "#FFFFFF",
    navBg: "rgba(242, 250, 246, 0.90)",
    bandGrad: "linear-gradient(135deg, rgba(5,150,105,0.09) 0%, rgba(16,185,129,0.03) 100%)",
  },
  348: {
    isLight: true,
    bg: "#FAF6F0",
    surface: "#FFFFFF",
    surfaceSubtle: "#F2EAE0",
    border: "#E6DAC9",
    accent: "#B45309",
    accentSoft: "#FEF3C7",
    accentBorder: "#FCD34D",
    textPrimary: "#1C140B",
    textSecondary: "#4B3B2A",
    textMuted: "#826F5B",
    btnBg: "#1C140B",
    btnText: "#FFFFFF",
    navBg: "rgba(250, 246, 240, 0.90)",
    bandGrad: "linear-gradient(135deg, rgba(180,83,9,0.09) 0%, rgba(217,119,6,0.03) 100%)",
  },
};

function splitPair(str) {
  if (typeof str !== "string") return { title: "", body: "" };
  const idx = str.indexOf(":");
  if (idx > 0 && idx < 45) {
    return { title: str.slice(0, idx).trim(), body: str.slice(idx + 1).trim() };
  }
  return { title: "", body: str };
}

export default function Theme2({
  userDetails,
  themeId = 2,
  content: propContent,
  t: propT,
}) {
  const [content, setContent] = useState(
    propContent || (typeof propT === "object" ? propT : {})
  );
  const [activeTab, setActiveTab] = useState("about");
  const [showQR, setShowQR] = useState(false);
  const [expandedProjects, setExpandedProjects] = useState({});
  const [selectedImage, setSelectedImage] = useState(null);

  const p = THEME2_PALETTES[Number(themeId)] || THEME2_PALETTES[2];
  const isAr = userDetails?.displayLanguage === "ar";

  useEffect(() => {
    if (propContent) {
      setContent(propContent);
      return;
    }
    if (typeof propT === "object" && propT) {
      setContent(propT);
      return;
    }
    getTranslation(userDetails?.displayLanguage || "en").then((dict) =>
      setContent(dict || {})
    );
  }, [userDetails?.displayLanguage, propContent, propT]);

  const sectionOrder =
    userDetails?.sectionOrder && userDetails.sectionOrder.length > 0
      ? userDetails.sectionOrder
      : ["experience", "projects", "services", "skills", "education", "certificates"];

  const tabCatalog = {
    about: {
      key: "about",
      label: content?.aboutMe || "About",
      icon: User,
      count: null,
      condition: true,
    },
    experience: {
      key: "experience",
      label: content?.workExperience || "Experience",
      icon: Briefcase,
      count: userDetails?.experience?.length || 0,
      condition: (userDetails?.experience?.length || 0) > 0,
    },
    projects: {
      key: "projects",
      label: content?.projects || "Projects",
      icon: Code2,
      count: userDetails?.projects?.length || 0,
      condition: (userDetails?.projects?.length || 0) > 0,
    },
    services: {
      key: "services",
      label: content?.services || "Services",
      icon: Layers,
      count: userDetails?.services?.length || 0,
      condition: (userDetails?.services?.length || 0) > 0,
    },
    skills: {
      key: "skills",
      label: content?.skills || "Skills",
      icon: Wrench,
      count: userDetails?.skills?.length || 0,
      condition: (userDetails?.skills?.length || 0) > 0,
    },
    education: {
      key: "education",
      label: content?.education || "Education",
      icon: GraduationCap,
      count: userDetails?.education?.length || 0,
      condition: (userDetails?.education?.length || 0) > 0,
    },
    certificates: {
      key: "certificates",
      label: content?.certificates || "Certificates",
      icon: Award,
      count: userDetails?.certificates?.length || 0,
      condition: (userDetails?.certificates?.length || 0) > 0,
    },
  };

  const orderedTabs = ["about", ...sectionOrder.filter((k) => k !== "languages")]
    .map((k) => tabCatalog[k])
    .filter((tab) => tab && tab.condition);

  const socialItems = userDetails?.socials
    ? [
        { name: "LinkedIn", url: userDetails.socials.linkedin, icon: "/icons/linkedin.svg" },
        { name: "GitHub", url: userDetails.socials.github, icon: "/icons/github.svg" },
        { name: "X", url: userDetails.socials.twitter, icon: "/icons/twitter.svg" },
        { name: "Instagram", url: userDetails.socials.instagram, icon: "/icons/instagram.svg" },
        { name: "WhatsApp", url: userDetails.socials.whatsapp, icon: "/icons/whatsapp.svg" },
        { name: "YouTube", url: userDetails.socials.youtube, icon: "/icons/youtube.svg" },
        { name: "Telegram", url: userDetails.socials.telegram, icon: "/icons/telegram.svg" },
        { name: "Facebook", url: userDetails.socials.facebook, icon: "/icons/facebook.svg" },
        { name: "TikTok", url: userDetails.socials.tiktok, icon: "/icons/tiktok.svg" },
        { name: "Reddit", url: userDetails.socials.reddit, icon: "/icons/reddit.svg" },
        { name: "Twitch", url: userDetails.socials.twitch, icon: "/icons/twitch.svg" },
        { name: "Snapchat", url: userDetails.socials.snapchat, icon: "/icons/snapchat.svg" },
      ].filter((item) => item.url)
    : [];

  return (
    <div
      style={{ backgroundColor: p.bg, color: p.textPrimary }}
      dir={isAr ? "rtl" : "ltr"}
      className="min-h-screen overflow-x-clip flex flex-col"
    >
      <ImageModal
        isOpen={!!selectedImage}
        onClose={() => setSelectedImage(null)}
        imageSrc={selectedImage}
      />

      {/* Sticky Top Bar */}
      <header
        className="sticky top-0 z-40 backdrop-blur-xl border-b"
        style={{ backgroundColor: p.navBg, borderColor: p.border }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <Link href="https://mylio.site" className="flex items-center gap-2.5 min-w-0">
            <span
              className="w-2.5 h-2.5 rounded-sm shrink-0"
              style={{ backgroundColor: p.accent }}
            />
            <span
              className="font-bold text-base sm:text-lg tracking-tight truncate"
              style={{ color: p.textPrimary }}
            >
              {content?.portfolio || "Portfolio"}
            </span>
          </Link>

          <div className="flex items-center gap-2 shrink-0">
            <DownloadResume
              userDetails={userDetails}
              style={{ backgroundColor: p.btnBg, color: p.btnText }}
              className="font-semibold text-xs sm:text-sm px-2.5 sm:px-3.5 py-2 rounded-xl transition-opacity hover:opacity-90 flex items-center gap-1.5 cursor-pointer shadow-sm"
            />
            <div
              onClick={() => setShowQR(true)}
              style={{
                backgroundColor: p.accentSoft,
                borderColor: p.accentBorder,
                color: p.accent,
              }}
              className="flex items-center justify-center p-1 rounded-xl border cursor-pointer hover:opacity-85 transition"
            >
              <QrcodeProfile
                userDetails={userDetails}
                className="border-none hover:bg-transparent"
                accentColor={p.accent}
                isOpen={showQR}
                onClose={() => setShowQR(false)}
                content={content}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Dossier Container */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-7 sm:py-10 space-y-6">
        {/* Identity Dossier Card */}
        <section
          className="rounded-3xl border overflow-hidden shadow-sm"
          style={{ backgroundColor: p.surface, borderColor: p.border }}
        >
          {/* Subtle Top Accent Wash */}
          <div className="p-5 sm:p-8" style={{ background: p.bandGrad }}>
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 sm:gap-7">
              {/* Crisp Framed Square-Rounded Portrait */}
              <div
                className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden shrink-0 border-2 shadow-lg"
                style={{
                  borderColor: p.accentBorder,
                  backgroundColor: p.surfaceSubtle,
                }}
              >
                {userDetails?.urlimage ? (
                  <Image
                    priority
                    loading="eager"
                    fill
                    sizes="(max-width: 640px) 112px, 144px"
                    src={userDetails.urlimage}
                    alt={userDetails?.fullname || "Profile"}
                    className="object-cover object-top"
                  />
                ) : (
                  <div
                    className="w-full h-full flex items-center justify-center"
                    style={{ color: p.textMuted }}
                  >
                    <User className="w-12 h-12 opacity-40" />
                  </div>
                )}
              </div>

              {/* Bio & Identity Info */}
              <div className="flex-1 min-w-0 text-center sm:text-start space-y-3">
                <div>
                  <h1
                    className="text-2xl sm:text-4xl font-bold tracking-tight leading-tight"
                    style={{ color: p.textPrimary }}
                  >
                    {userDetails?.fullname}
                  </h1>
                  {userDetails?.category && (
                    <p
                      className="text-sm sm:text-base font-semibold mt-1"
                      style={{ color: p.accent }}
                    >
                      {userDetails.category}
                    </p>
                  )}
                </div>

                {userDetails?.about && (
                  <p
                    className="text-xs sm:text-sm leading-relaxed max-w-2xl"
                    style={{ color: p.textSecondary }}
                  >
                    {userDetails.about}
                  </p>
                )}

                {/* Compact Contact + Social Strip */}
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
                  {userDetails?.location && (
                    <span
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs border"
                      style={{
                        backgroundColor: p.surface,
                        borderColor: p.border,
                        color: p.textSecondary,
                      }}
                    >
                      <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: p.accent }} />
                      <span>{userDetails.location}</span>
                    </span>
                  )}
                  {userDetails?.email && (
                    <a
                      href={`mailto:${userDetails.email}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs border hover:opacity-85 transition"
                      style={{
                        backgroundColor: p.surface,
                        borderColor: p.border,
                        color: p.textSecondary,
                      }}
                    >
                      <Mail className="w-3.5 h-3.5 shrink-0" style={{ color: p.accent }} />
                      <span className="break-all">{userDetails.email}</span>
                    </a>
                  )}
                  {userDetails?.phoneNumber && (
                    <a
                      href={`tel:${userDetails.phoneNumber}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs border hover:opacity-85 transition"
                      style={{
                        backgroundColor: p.surface,
                        borderColor: p.border,
                        color: p.textSecondary,
                      }}
                    >
                      <Phone className="w-3.5 h-3.5 shrink-0" style={{ color: p.accent }} />
                      <span dir="ltr">{userDetails.phoneNumber}</span>
                    </a>
                  )}
                </div>

                {socialItems.length > 0 && (
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 pt-1">
                    {socialItems.map((item, i) => (
                      <a
                        key={i}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={item.name}
                        style={{
                          backgroundColor: p.isLight ? "#FFFFFF" : "rgba(255,255,255,0.92)",
                          borderColor: p.border,
                        }}
                        className="w-8 h-8 rounded-lg border flex items-center justify-center transition-transform hover:-translate-y-0.5"
                      >
                        <Image
                          width={16}
                          height={16}
                          src={item.icon}
                          alt={item.name}
                          className="w-4 h-4 object-contain"
                        />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Interactive Segmented Tab Navigation Bar */}
          <div
            className="border-t px-3 sm:px-6 overflow-x-auto scrollbar-none"
            style={{ borderColor: p.border, backgroundColor: p.surface }}
          >
            <div className="flex items-center gap-1 min-w-max py-2">
              {orderedTabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveTab(tab.key)}
                    style={
                      isActive
                        ? {
                            backgroundColor: p.accentSoft,
                            color: p.accent,
                            borderColor: p.accentBorder,
                          }
                        : {
                            backgroundColor: "transparent",
                            color: p.textMuted,
                            borderColor: "transparent",
                          }
                    }
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap hover:opacity-95"
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" strokeWidth={1.8} />
                    <span>{tab.label}</span>
                    {tab.count !== null && tab.count > 0 && (
                      <span
                        className="text-[10px] font-bold px-1.5 py-0.5 rounded-md tabular-nums"
                        style={{
                          backgroundColor: isActive
                            ? p.isLight
                              ? "rgba(37,99,235,0.12)"
                              : "rgba(255,255,255,0.12)"
                            : p.surfaceSubtle,
                          color: isActive ? p.accent : p.textMuted,
                        }}
                      >
                        {tab.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Active Tab Workspace Panel */}
        {userDetails && (
          <section className="min-h-[340px]">
            {/* ABOUT / OVERVIEW TAB */}
            {activeTab === "about" && (
              <div className="space-y-5">
                <div className="grid md:grid-cols-2 gap-5">
                  {/* Latest Experience Snapshot (if available) */}
                  {userDetails.experience?.length > 0 && (
                    <div
                      className="rounded-2xl border p-5 sm:p-6 flex flex-col justify-between gap-4"
                      style={{ backgroundColor: p.surface, borderColor: p.border }}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-4">
                          <h3
                            className="text-sm font-bold flex items-center gap-2"
                            style={{ color: p.textPrimary }}
                          >
                            <Briefcase className="w-4 h-4" style={{ color: p.accent }} />
                            <span>{content?.workExperience || "Experience"}</span>
                          </h3>
                          <button
                            type="button"
                            onClick={() => setActiveTab("experience")}
                            className="inline-flex items-center gap-0.5 text-xs font-semibold cursor-pointer hover:opacity-80"
                            style={{ color: p.accent }}
                          >
                            <span>{userDetails.experience.length}</span>
                            <ChevronRight
                              className={`w-3.5 h-3.5 ${isAr ? "rotate-180" : ""}`}
                            />
                          </button>
                        </div>

                        <div className="space-y-3">
                          {userDetails.experience.slice(0, 2).map((exp, idx) => (
                            <div
                              key={idx}
                              className="p-3.5 rounded-xl border"
                              style={{
                                backgroundColor: p.surfaceSubtle,
                                borderColor: p.border,
                              }}
                            >
                              <div className="flex items-start justify-between gap-2">
                                <p
                                  className="text-sm font-bold leading-snug"
                                  style={{ color: p.textPrimary }}
                                >
                                  {exp.role || exp.title}
                                </p>
                                <span
                                  className="text-[11px] shrink-0"
                                  style={{ color: p.textMuted }}
                                >
                                  <span className="inline-flex items-center gap-1">
                                    <span>{exp.startDate}</span>
                                    <span>-</span>
                                    <span>{exp.endDate}</span>
                                  </span>
                                </span>
                              </div>
                              <p
                                className="text-xs font-medium mt-0.5"
                                style={{ color: p.accent }}
                              >
                                {exp.company}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Languages & Education Snapshot */}
                  <div
                    className="rounded-2xl border p-5 sm:p-6 space-y-5"
                    style={{ backgroundColor: p.surface, borderColor: p.border }}
                  >
                    {userDetails.languages?.length > 0 && (
                      <div>
                        <h3
                          className="text-sm font-bold flex items-center gap-2 mb-3"
                          style={{ color: p.textPrimary }}
                        >
                          <Globe className="w-4 h-4" style={{ color: p.accent }} />
                          <span>{content?.languages || "Languages"}</span>
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {userDetails.languages.map((langItem, idx) => (
                            <span
                              key={idx}
                              className="px-3 py-1.5 rounded-lg text-xs font-medium border"
                              style={{
                                backgroundColor: p.surfaceSubtle,
                                borderColor: p.border,
                                color: p.textSecondary,
                              }}
                            >
                              {langItem}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {userDetails.education?.length > 0 && (
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <h3
                            className="text-sm font-bold flex items-center gap-2"
                            style={{ color: p.textPrimary }}
                          >
                            <GraduationCap className="w-4 h-4" style={{ color: p.accent }} />
                            <span>{content?.education || "Education"}</span>
                          </h3>
                          <button
                            type="button"
                            onClick={() => setActiveTab("education")}
                            className="inline-flex items-center gap-0.5 text-xs font-semibold cursor-pointer hover:opacity-80"
                            style={{ color: p.accent }}
                          >
                            <span>{userDetails.education.length}</span>
                            <ChevronRight
                              className={`w-3.5 h-3.5 ${isAr ? "rotate-180" : ""}`}
                            />
                          </button>
                        </div>
                        <div className="space-y-2.5">
                          {userDetails.education.slice(0, 2).map((edu, idx) => (
                            <div
                              key={idx}
                              className="p-3 rounded-xl border"
                              style={{
                                backgroundColor: p.surfaceSubtle,
                                borderColor: p.border,
                              }}
                            >
                              <div className="flex items-start justify-between gap-2">
                                <p
                                  className="text-xs sm:text-sm font-bold"
                                  style={{ color: p.textPrimary }}
                                >
                                  {edu.degree}
                                </p>
                                <span
                                  className="text-[11px] shrink-0"
                                  style={{ color: p.textMuted }}
                                >
                                  <span className="inline-flex items-center gap-1">
                                    <span>{edu.startYear}</span>
                                    <span>-</span>
                                    <span>{edu.endYear}</span>
                                  </span>
                                </span>
                              </div>
                              <p
                                className="text-xs mt-0.5"
                                style={{ color: p.textSecondary }}
                              >
                                {edu.school}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Featured Skills Strip on Overview */}
                {userDetails.skills?.length > 0 && (
                  <div
                    className="rounded-2xl border p-5 sm:p-6"
                    style={{ backgroundColor: p.surface, borderColor: p.border }}
                  >
                    <div className="flex items-center justify-between gap-2 mb-3.5">
                      <h3
                        className="text-sm font-bold flex items-center gap-2"
                        style={{ color: p.textPrimary }}
                      >
                        <Wrench className="w-4 h-4" style={{ color: p.accent }} />
                        <span>{content?.skills || "Skills"}</span>
                      </h3>
                      <button
                        type="button"
                        onClick={() => setActiveTab("skills")}
                        className="inline-flex items-center gap-0.5 text-xs font-semibold cursor-pointer hover:opacity-80"
                        style={{ color: p.accent }}
                      >
                        <span>{userDetails.skills.length}</span>
                        <ChevronRight
                          className={`w-3.5 h-3.5 ${isAr ? "rotate-180" : ""}`}
                        />
                      </button>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {userDetails.skills.slice(0, 4).map((skill, idx) => {
                        const { title, body } = splitPair(skill);
                        return (
                          <div
                            key={idx}
                            className="p-3.5 rounded-xl border"
                            style={{
                              backgroundColor: p.surfaceSubtle,
                              borderColor: p.border,
                            }}
                          >
                            {title ? (
                              <>
                                <p
                                  className="text-xs font-bold mb-1"
                                  style={{ color: p.accent }}
                                >
                                  {title}
                                </p>
                                <p
                                  className="text-xs leading-relaxed"
                                  style={{ color: p.textSecondary }}
                                >
                                  {body}
                                </p>
                              </>
                            ) : (
                              <p
                                className="text-xs leading-relaxed"
                                style={{ color: p.textSecondary }}
                              >
                                {body}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* EXPERIENCE TAB */}
            {activeTab === "experience" && (
              <div className="space-y-4">
                {userDetails.experience?.map((exp, i) => (
                  <div
                    key={i}
                    className="rounded-2xl border p-5 sm:p-6"
                    style={{ backgroundColor: p.surface, borderColor: p.border }}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-3">
                      <div>
                        <h3
                          className="text-lg font-bold"
                          style={{ color: p.textPrimary }}
                        >
                          {exp.role || exp.title}
                        </h3>
                        <p
                          className="text-sm font-semibold mt-0.5"
                          style={{ color: p.accent }}
                        >
                          {exp.company}
                        </p>
                      </div>
                      {(exp.startDate || exp.endDate) && (
                        <span
                          className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full text-xs font-medium border shrink-0"
                          style={{
                            backgroundColor: p.accentSoft,
                            borderColor: p.accentBorder,
                            color: p.accent,
                          }}
                        >
                          <span>{exp.startDate}</span>
                          <span>-</span>
                          <span>{exp.endDate}</span>
                        </span>
                      )}
                    </div>
                    {exp.description && (
                      <p
                        className="text-sm leading-relaxed whitespace-pre-wrap"
                        style={{ color: p.textSecondary }}
                      >
                        {exp.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* PROJECTS TAB */}
            {activeTab === "projects" && (
              <div className="grid sm:grid-cols-2 gap-5">
                {userDetails.projects?.map((project, idx) => {
                  const isExpanded = Boolean(expandedProjects[idx]);
                  return (
                    <article
                      key={idx}
                      className="rounded-2xl border overflow-hidden flex flex-col group"
                      style={{ backgroundColor: p.surface, borderColor: p.border }}
                    >
                      {project.image && (
                        <div
                          onClick={() => setSelectedImage(project.image)}
                          className="relative aspect-video w-full overflow-hidden cursor-pointer border-b flex items-center justify-center"
                          style={{
                            borderColor: p.border,
                            backgroundColor: p.surfaceSubtle,
                          }}
                        >
                          <Image
                            fill
                            sizes="(max-width: 640px) 100vw, 50vw"
                            src={project.image}
                            alt={project.title || "Project"}
                            className="object-contain p-1.5 transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                        </div>
                      )}
                      <div className="p-5 flex-1 flex flex-col">
                        <h3
                          className="text-lg font-bold mb-2"
                          style={{ color: p.textPrimary }}
                        >
                          {project.title}
                        </h3>
                        {project.description && (
                          <p
                            onClick={() =>
                              setExpandedProjects((prev) => ({
                                ...prev,
                                [idx]: !prev[idx],
                              }))
                            }
                            className={`text-sm leading-relaxed mb-4 whitespace-pre-line cursor-pointer ${
                              isExpanded ? "line-clamp-none" : "line-clamp-3"
                            }`}
                            style={{ color: p.textSecondary }}
                          >
                            {project.description}
                          </p>
                        )}
                        {project.technologies?.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mb-4 mt-auto">
                            {project.technologies.map((tech, i) => (
                              <span
                                key={i}
                                className="px-2.5 py-0.5 rounded-md text-xs font-medium border"
                                style={{
                                  backgroundColor: p.accentSoft,
                                  borderColor: p.accentBorder,
                                  color: p.accent,
                                }}
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}
                        {project.link && (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ backgroundColor: p.btnBg, color: p.btnText }}
                            className="inline-flex items-center gap-1.5 self-start px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold hover:opacity-90 transition"
                          >
                            <span>{content?.viewProject || "View Project"}</span>
                            <ArrowUpRight className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {/* SERVICES TAB */}
            {activeTab === "services" && (
              <div className="grid sm:grid-cols-2 gap-4">
                {userDetails.services?.map((service, idx) => {
                  const { title, body } = splitPair(service);
                  return (
                    <div
                      key={idx}
                      className="rounded-2xl border p-5 sm:p-6"
                      style={{ backgroundColor: p.surface, borderColor: p.border }}
                    >
                      <span
                        className="inline-block text-xs font-bold px-2.5 py-0.5 rounded-md mb-3 tabular-nums"
                        style={{ backgroundColor: p.accentSoft, color: p.accent }}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      {title ? (
                        <>
                          <h3
                            className="text-base font-bold mb-1.5"
                            style={{ color: p.textPrimary }}
                          >
                            {title}
                          </h3>
                          <p
                            className="text-sm leading-relaxed"
                            style={{ color: p.textSecondary }}
                          >
                            {body}
                          </p>
                        </>
                      ) : (
                        <p
                          className="text-sm leading-relaxed"
                          style={{ color: p.textSecondary }}
                        >
                          {body}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* SKILLS TAB */}
            {activeTab === "skills" && (
              <div className="grid sm:grid-cols-2 gap-4">
                {userDetails.skills?.map((skill, idx) => {
                  const { title, body } = splitPair(skill);
                  return (
                    <div
                      key={idx}
                      className="rounded-2xl border p-5 flex items-start gap-3"
                      style={{ backgroundColor: p.surface, borderColor: p.border }}
                    >
                      <span
                        className="w-2 h-2 rounded-full mt-2 shrink-0"
                        style={{ backgroundColor: p.accent }}
                      />
                      <div className="min-w-0">
                        {title ? (
                          <>
                            <h3
                              className="text-sm font-bold mb-1"
                              style={{ color: p.textPrimary }}
                            >
                              {title}
                            </h3>
                            <p
                              className="text-xs sm:text-sm leading-relaxed"
                              style={{ color: p.textSecondary }}
                            >
                              {body}
                            </p>
                          </>
                        ) : (
                          <p
                            className="text-sm leading-relaxed"
                            style={{ color: p.textSecondary }}
                          >
                            {body}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* EDUCATION TAB */}
            {activeTab === "education" && (
              <div className="grid sm:grid-cols-2 gap-4">
                {userDetails.education?.map((edu, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border p-5 sm:p-6 flex flex-col justify-between gap-3"
                    style={{ backgroundColor: p.surface, borderColor: p.border }}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <h3
                          className="text-base sm:text-lg font-bold leading-snug"
                          style={{ color: p.textPrimary }}
                        >
                          {edu.degree}
                        </h3>
                        {(edu.startYear || edu.endYear) && (
                          <span
                            className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-0.5 rounded-full border shrink-0"
                            style={{
                              backgroundColor: p.accentSoft,
                              borderColor: p.accentBorder,
                              color: p.accent,
                            }}
                          >
                            <span>{edu.startYear}</span>
                            <span>-</span>
                            <span>{edu.endYear}</span>
                          </span>
                        )}
                      </div>
                      <p
                        className="text-sm font-semibold"
                        style={{ color: p.textSecondary }}
                      >
                        {edu.school}
                      </p>
                    </div>
                    {edu.field && (
                      <p
                        className="text-xs sm:text-sm pt-3 border-t leading-relaxed"
                        style={{ borderColor: p.border, color: p.textMuted }}
                      >
                        {edu.field}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* CERTIFICATES TAB */}
            {activeTab === "certificates" && (
              <div className="grid sm:grid-cols-2 gap-5">
                {userDetails.certificates?.map((cert, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border overflow-hidden flex flex-col group"
                    style={{ backgroundColor: p.surface, borderColor: p.border }}
                  >
                    {cert.cfimage && (
                      <div
                        onClick={() => setSelectedImage(cert.cfimage)}
                        style={{
                          borderColor: p.border,
                          backgroundColor: p.surfaceSubtle,
                        }}
                        className="relative aspect-[16/10] w-full overflow-hidden cursor-pointer border-b"
                      >
                        <Image
                          src={cert.cfimage}
                          alt={cert.name || "Certificate"}
                          fill
                          className="object-contain p-3 transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    )}
                    <div className="p-4 sm:p-5 space-y-1">
                      {cert.name && (
                        <h3
                          className="text-sm sm:text-base font-bold"
                          style={{ color: p.textPrimary }}
                        >
                          {cert.name}
                        </h3>
                      )}
                      {cert.description && (
                        <p
                          className="text-xs sm:text-sm leading-relaxed whitespace-pre-wrap break-words"
                          style={{ color: p.textSecondary }}
                        >
                          {cert.description}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </main>

      {/* Clean Footer */}
      <footer className="border-t mt-8" style={{ borderColor: p.border }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm">
          <p style={{ color: p.textMuted }}>
            © {new Date().getFullYear()} {userDetails?.fullname}.{" "}
            {content?.allRightsReserved}
          </p>
          <Link
            href="https://mylio.site"
            className="font-medium hover:opacity-80 transition"
            style={{ color: p.accent }}
          >
            mylio.site
          </Link>
        </div>
      </footer>
    </div>
  );
}
