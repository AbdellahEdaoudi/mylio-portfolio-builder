"use client";
import { useState, useEffect } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  Briefcase,
  Award,
  Menu,
  X,
  ArrowUp,
  ArrowUpRight,
  User,
  Layers,
  Code2,
  Wrench,
  GraduationCap,
  Languages as LanguagesIcon,
} from "../lucide-react";
import QrcodeProfile from "../portfolio/QrcodeProfile";
import Image from "next/image";
import Link from "next/link";
import { getTranslation } from "../../translations/portfolio";
import ImageModal from "../portfolio/ImageModal";
import DownloadResume from "../downloadcv/DownloadResume";

export const THEME1_PALETTES = {
  1: {
    isLight: false,
    bg: "#081318",
    surface: "#0E1E26",
    surfaceHover: "#132731",
    border: "rgba(255, 255, 255, 0.10)",
    accent: "#2DD4BF",
    accentSoft: "rgba(45, 212, 191, 0.12)",
    accentBorder: "rgba(45, 212, 191, 0.30)",
    textPrimary: "#F8FAFC",
    textSecondary: "#CBD5E1",
    textMuted: "#94A3B8",
    btnBg: "#2DD4BF",
    btnText: "#042024",
    navBg: "rgba(8, 19, 24, 0.82)",
    glow: "rgba(45, 212, 191, 0.16)",
  },
  25: {
    isLight: false,
    bg: "#100A1D",
    surface: "#18102B",
    surfaceHover: "#21163A",
    border: "rgba(255, 255, 255, 0.10)",
    accent: "#A78BFA",
    accentSoft: "rgba(167, 139, 250, 0.14)",
    accentBorder: "rgba(167, 139, 250, 0.32)",
    textPrimary: "#FAF5FF",
    textSecondary: "#DDD6FE",
    textMuted: "#A5A0BD",
    btnBg: "#A78BFA",
    btnText: "#130924",
    navBg: "rgba(16, 10, 29, 0.82)",
    glow: "rgba(167, 139, 250, 0.18)",
  },
  26: {
    isLight: false,
    bg: "#071511",
    surface: "#0D221C",
    surfaceHover: "#122E26",
    border: "rgba(255, 255, 255, 0.10)",
    accent: "#34D399",
    accentSoft: "rgba(52, 211, 153, 0.13)",
    accentBorder: "rgba(52, 211, 153, 0.30)",
    textPrimary: "#ECFDF5",
    textSecondary: "#C6E8DC",
    textMuted: "#8BB5A7",
    btnBg: "#34D399",
    btnText: "#041A13",
    navBg: "rgba(7, 21, 17, 0.82)",
    glow: "rgba(52, 211, 153, 0.16)",
  },
  27: {
    isLight: false,
    bg: "#170A10",
    surface: "#231019",
    surfaceHover: "#2E1521",
    border: "rgba(255, 255, 255, 0.10)",
    accent: "#FB7185",
    accentSoft: "rgba(251, 113, 133, 0.14)",
    accentBorder: "rgba(251, 113, 133, 0.32)",
    textPrimary: "#FFF1F2",
    textSecondary: "#E7CDD2",
    textMuted: "#B8939B",
    btnBg: "#FB7185",
    btnText: "#23070D",
    navBg: "rgba(23, 10, 16, 0.82)",
    glow: "rgba(251, 113, 133, 0.18)",
  },
  84: {
    isLight: false,
    bg: "#071122",
    surface: "#0E1C35",
    surfaceHover: "#142646",
    border: "rgba(255, 255, 255, 0.10)",
    accent: "#38BDF8",
    accentSoft: "rgba(56, 189, 248, 0.14)",
    accentBorder: "rgba(56, 189, 248, 0.32)",
    textPrimary: "#F0F9FF",
    textSecondary: "#CBD9EC",
    textMuted: "#8EA4C2",
    btnBg: "#38BDF8",
    btnText: "#04162B",
    navBg: "rgba(7, 17, 34, 0.82)",
    glow: "rgba(56, 189, 248, 0.17)",
  },
  85: {
    isLight: false,
    bg: "#140E0A",
    surface: "#201711",
    surfaceHover: "#2B1F17",
    border: "rgba(255, 255, 255, 0.10)",
    accent: "#F59E0B",
    accentSoft: "rgba(245, 158, 11, 0.14)",
    accentBorder: "rgba(245, 158, 11, 0.32)",
    textPrimary: "#FFFBEB",
    textSecondary: "#E5D7C6",
    textMuted: "#B09D89",
    btnBg: "#F59E0B",
    btnText: "#1C1005",
    navBg: "rgba(20, 14, 10, 0.82)",
    glow: "rgba(245, 158, 11, 0.16)",
  },
  86: {
    isLight: true,
    bg: "#F8F8F6",
    surface: "#FFFFFF",
    surfaceHover: "#F3F4F2",
    border: "#E4E4E0",
    accent: "#0F766E",
    accentSoft: "#F0FDFA",
    accentBorder: "#99F6E4",
    textPrimary: "#111827",
    textSecondary: "#374151",
    textMuted: "#6B7280",
    btnBg: "#111827",
    btnText: "#FFFFFF",
    navBg: "rgba(248, 248, 246, 0.88)",
    glow: "rgba(15, 118, 110, 0.08)",
  },
  87: {
    isLight: true,
    bg: "#F5F6FA",
    surface: "#FFFFFF",
    surfaceHover: "#F1F3F9",
    border: "#E2E5F0",
    accent: "#4F46E5",
    accentSoft: "#EEF2FF",
    accentBorder: "#C7D2FE",
    textPrimary: "#0F172A",
    textSecondary: "#334155",
    textMuted: "#64748B",
    btnBg: "#0F172A",
    btnText: "#FFFFFF",
    navBg: "rgba(245, 246, 250, 0.88)",
    glow: "rgba(79, 70, 229, 0.08)",
  },
  337: {
    isLight: false,
    bg: "#09090B",
    surface: "#141417",
    surfaceHover: "#1E1E22",
    border: "rgba(255, 255, 255, 0.12)",
    accent: "#E4E4E7",
    accentSoft: "rgba(228, 228, 231, 0.12)",
    accentBorder: "rgba(228, 228, 231, 0.30)",
    textPrimary: "#FAFAFA",
    textSecondary: "#D4D4D8",
    textMuted: "#A1A1AA",
    btnBg: "#FAFAFA",
    btnText: "#09090B",
    navBg: "rgba(9, 9, 11, 0.86)",
    glow: "rgba(228, 228, 231, 0.10)",
  },
  338: {
    isLight: false,
    bg: "#170909",
    surface: "#241010",
    surfaceHover: "#2F1515",
    border: "rgba(255, 255, 255, 0.10)",
    accent: "#EF4444",
    accentSoft: "rgba(239, 68, 68, 0.15)",
    accentBorder: "rgba(239, 68, 68, 0.34)",
    textPrimary: "#FEF2F2",
    textSecondary: "#FECACA",
    textMuted: "#C99898",
    btnBg: "#EF4444",
    btnText: "#FFFFFF",
    navBg: "rgba(23, 9, 9, 0.84)",
    glow: "rgba(239, 68, 68, 0.18)",
  },
  339: {
    isLight: false,
    bg: "#0B1107",
    surface: "#141F0D",
    surfaceHover: "#1C2B12",
    border: "rgba(255, 255, 255, 0.10)",
    accent: "#A3E635",
    accentSoft: "rgba(163, 230, 53, 0.14)",
    accentBorder: "rgba(163, 230, 53, 0.32)",
    textPrimary: "#F7FEE7",
    textSecondary: "#D9F99D",
    textMuted: "#9AB876",
    btnBg: "#A3E635",
    btnText: "#0B1107",
    navBg: "rgba(11, 17, 7, 0.84)",
    glow: "rgba(163, 230, 53, 0.16)",
  },
  340: {
    isLight: true,
    bg: "#FDF2F8",
    surface: "#FFFFFF",
    surfaceHover: "#FCE7F3",
    border: "#F5D0E4",
    accent: "#DB2777",
    accentSoft: "#FCE7F3",
    accentBorder: "#F9A8D4",
    textPrimary: "#2A0A1B",
    textSecondary: "#5A2140",
    textMuted: "#8F5373",
    btnBg: "#DB2777",
    btnText: "#FFFFFF",
    navBg: "rgba(253, 242, 248, 0.90)",
    glow: "rgba(219, 39, 119, 0.08)",
  },
  341: {
    isLight: true,
    bg: "#FAF6F0",
    surface: "#FFFFFF",
    surfaceHover: "#F3ECE1",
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
    glow: "rgba(180, 83, 9, 0.08)",
  },
  342: {
    isLight: true,
    bg: "#F0F9FF",
    surface: "#FFFFFF",
    surfaceHover: "#E0F2FE",
    border: "#BAE6FD",
    accent: "#0284C7",
    accentSoft: "#E0F2FE",
    accentBorder: "#7DD3FC",
    textPrimary: "#0C2336",
    textSecondary: "#2B4F6B",
    textMuted: "#5A7E99",
    btnBg: "#0284C7",
    btnText: "#FFFFFF",
    navBg: "rgba(240, 249, 255, 0.90)",
    glow: "rgba(2, 132, 199, 0.08)",
  },
};

function splitLabelValue(str) {
  if (typeof str !== "string") return { title: "", body: "" };
  const idx = str.indexOf(":");
  if (idx > 0 && idx < 45) {
    return {
      title: str.slice(0, idx).trim(),
      body: str.slice(idx + 1).trim(),
    };
  }
  return { title: "", body: str };
}

export default function Theme1({
  userDetails,
  themeId = 1,
  themeBg,
  content: propContent,
  t: propT,
}) {
  const [content, setContent] = useState(
    propContent || (typeof propT === "object" ? propT : {})
  );
  const [showQR, setShowQR] = useState(false);
  const [expandedProjects, setExpandedProjects] = useState({});
  const [selectedImage, setSelectedImage] = useState(null);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const p = THEME1_PALETTES[Number(themeId)] || {
    ...THEME1_PALETTES[1],
    ...(themeBg ? { bg: themeBg } : {}),
  };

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

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 320);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setIsNavOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const sectionOrder =
    userDetails?.sectionOrder && userDetails.sectionOrder.length > 0
      ? userDetails.sectionOrder
      : [
          "services",
          "experience",
          "projects",
          "skills",
          "education",
          "certificates",
          "languages",
        ];

  const navMeta = {
    services: {
      label: content?.services || "Services",
      icon: Layers,
      active: (userDetails?.services?.length || 0) > 0,
    },
    experience: {
      label: content?.workExperience || "Experience",
      icon: Briefcase,
      active: (userDetails?.experience?.length || 0) > 0,
    },
    projects: {
      label: content?.projects || "Projects",
      icon: Code2,
      active: (userDetails?.projects?.length || 0) > 0,
    },
    skills: {
      label: content?.skills || "Skills",
      icon: Wrench,
      active: (userDetails?.skills?.length || 0) > 0,
    },
    education: {
      label: content?.education || "Education",
      icon: GraduationCap,
      active: (userDetails?.education?.length || 0) > 0,
    },
    certificates: {
      label: content?.certificates || "Certificates",
      icon: Award,
      active: (userDetails?.certificates?.length || 0) > 0,
    },
    languages: {
      label: content?.languages || "Languages",
      icon: LanguagesIcon,
      active: (userDetails?.languages?.length || 0) > 0,
    },
  };

  const activeNavItems = sectionOrder
    .filter((id) => navMeta[id]?.active)
    .map((id) => ({ id, ...navMeta[id] }));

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

  let sectionNum = 0;
  const nextSectionNum = () => {
    sectionNum += 1;
    return String(sectionNum).padStart(2, "0");
  };

  const renderSectionHeader = (title, IconComp) => {
    const num = nextSectionNum();
    return (
      <div
        className="flex items-center justify-between gap-4 pb-4 mb-7 border-b"
        style={{ borderColor: p.border }}
      >
        <div className="flex items-center gap-3">
          <span
            className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border"
            style={{
              backgroundColor: p.accentSoft,
              borderColor: p.accentBorder,
              color: p.accent,
            }}
          >
            <IconComp className="w-4 h-4" strokeWidth={1.8} />
          </span>
          <h3
            className="text-xl sm:text-2xl font-bold tracking-tight"
            style={{ color: p.textPrimary }}
          >
            {title}
          </h3>
        </div>
        <span
          className="text-xs font-semibold tracking-widest tabular-nums"
          style={{ color: p.textMuted }}
        >
          {num}
        </span>
      </div>
    );
  };

  return (
    <div
      className="min-h-screen relative overflow-x-clip"
      style={{ backgroundColor: p.bg, color: p.textPrimary }}
      dir={isAr ? "rtl" : "ltr"}
    >
      <ImageModal
        isOpen={!!selectedImage}
        onClose={() => setSelectedImage(null)}
        imageSrc={selectedImage}
      />

      {/* Subtle Ambient Top Glow */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] overflow-hidden">
        <div
          className="absolute -top-32 start-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full blur-[130px]"
          style={{ backgroundColor: p.glow }}
        />
      </div>

      {/* Sticky Top Header */}
      <header
        className="sticky top-0 z-40 backdrop-blur-xl border-b"
        style={{ backgroundColor: p.navBg, borderColor: p.border }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <Link
            href="https://mylio.site"
            className="flex items-center gap-2.5 min-w-0 group"
          >
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: p.accent }}
            />
            <span
              className="font-bold text-base sm:text-lg tracking-tight truncate"
              style={{ color: p.textPrimary }}
            >
              {userDetails?.fullname || content?.portfolio || "Portfolio"}
            </span>
          </Link>

          {/* Desktop Section Anchor Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {activeNavItems.slice(0, 5).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="px-3 py-1.5 rounded-lg text-xs font-medium transition-opacity hover:opacity-100 opacity-75 cursor-pointer"
                style={{ color: p.textSecondary }}
              >
                {item.label}
              </button>
            ))}
          </nav>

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
            {activeNavItems.length > 0 && (
              <button
                type="button"
                onClick={() => setIsNavOpen((v) => !v)}
                aria-label="Toggle Menu"
                style={{
                  backgroundColor: p.surface,
                  borderColor: p.border,
                  color: p.textPrimary,
                }}
                className="lg:hidden p-2 rounded-xl border transition hover:opacity-85 cursor-pointer"
              >
                {isNavOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            )}
          </div>
        </div>

        {/* Clean Compact Mobile Dropdown Menu */}
        {isNavOpen && activeNavItems.length > 0 && (
          <div
            className="lg:hidden border-t px-4 py-3"
            style={{ backgroundColor: p.surface, borderColor: p.border }}
          >
            <div className="grid grid-cols-2 gap-1.5 max-w-5xl mx-auto">
              {activeNavItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    style={{
                      borderColor: p.border,
                      color: p.textPrimary,
                    }}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-medium text-start cursor-pointer"
                  >
                    <Icon
                      className="w-3.5 h-3.5 shrink-0"
                      style={{ color: p.accent }}
                    />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-16">
        {/* Executive Studio Portrait Hero */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center pb-14 sm:pb-16 mb-14 border-b" style={{ borderColor: p.border }}>
          {/* Portrait Column (Top on mobile, End on desktop) */}
          <div className="md:col-span-5 md:order-2 flex justify-center">
            <div className="relative w-full max-w-[270px] sm:max-w-[310px] md:max-w-[330px]">
              {/* Architectural Offset Accent Frame */}
              <div
                className="absolute -inset-2.5 rounded-[30px] border pointer-events-none"
                style={{ borderColor: p.accentBorder }}
              />
              <div
                className="relative aspect-[4/5] w-full rounded-[24px] overflow-hidden border shadow-2xl"
                style={{
                  backgroundColor: p.surface,
                  borderColor: p.border,
                }}
              >
                {userDetails?.urlimage ? (
                  <Image
                    priority
                    loading="eager"
                    fill
                    sizes="(max-width: 768px) 310px, 340px"
                    src={userDetails.urlimage}
                    alt={userDetails?.fullname || "Profile Picture"}
                    className="object-cover object-top"
                  />
                ) : (
                  <div
                    className="w-full h-full flex items-center justify-center"
                    style={{ color: p.textMuted }}
                  >
                    <User className="w-20 h-20 opacity-40" />
                  </div>
                )}

                {/* Subtle Bottom Scrim + Location Caption */}
                {userDetails?.location && (
                  <div className="absolute inset-x-0 bottom-0 pt-12 pb-3.5 px-4 bg-gradient-to-t from-black/75 via-black/30 to-transparent">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-white text-xs font-medium max-w-full">
                      <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: p.accent }} />
                      <span className="truncate">{userDetails.location}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Editorial Bio Column */}
          <div className="md:col-span-7 md:order-1 space-y-5 text-center md:text-start">
            {userDetails?.category && (
              <div
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold border"
                style={{
                  backgroundColor: p.accentSoft,
                  borderColor: p.accentBorder,
                  color: p.accent,
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: p.accent }}
                />
                <span>{userDetails.category}</span>
              </div>
            )}

            <h1
              className="text-3xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight leading-[1.1]"
              style={{ color: p.textPrimary }}
            >
              {userDetails?.fullname}
            </h1>

            {userDetails?.about && (
              <p
                className="text-sm sm:text-base leading-relaxed max-w-xl mx-auto md:mx-0"
                style={{ color: p.textSecondary }}
              >
                {userDetails.about}
              </p>
            )}

            {/* Contact Meta Pills */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 pt-1">
              {userDetails?.email && (
                <a
                  href={`mailto:${userDetails.email}`}
                  style={{
                    backgroundColor: p.surface,
                    borderColor: p.border,
                    color: p.textSecondary,
                  }}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs sm:text-sm transition hover:opacity-85"
                >
                  <Mail className="w-3.5 h-3.5 shrink-0" style={{ color: p.accent }} />
                  <span className="break-all">{userDetails.email}</span>
                </a>
              )}
              {userDetails?.phoneNumber && (
                <a
                  href={`tel:${userDetails.phoneNumber}`}
                  style={{
                    backgroundColor: p.surface,
                    borderColor: p.border,
                    color: p.textSecondary,
                  }}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs sm:text-sm transition hover:opacity-85"
                >
                  <Phone className="w-3.5 h-3.5 shrink-0" style={{ color: p.accent }} />
                  <span dir="ltr">{userDetails.phoneNumber}</span>
                </a>
              )}
            </div>

            {/* Integrated Social Row */}
            {socialItems.length > 0 && (
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-2">
                {socialItems.map((item, idx) => (
                  <a
                    key={idx}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={item.name}
                    style={{
                      backgroundColor: p.isLight ? "#FFFFFF" : "rgba(255,255,255,0.92)",
                      borderColor: p.border,
                    }}
                    className="w-9 h-9 rounded-xl border flex items-center justify-center transition-transform hover:-translate-y-0.5 shadow-sm"
                  >
                    <Image
                      width={18}
                      height={18}
                      src={item.icon}
                      alt={item.name}
                      className="w-4 h-4 object-contain"
                    />
                  </a>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Dynamic Ordered Portfolio Sections */}
        {userDetails && (
          <div className="space-y-16">
            {(() => {
              const sectionContent = {
                services:
                  userDetails.services &&
                  userDetails.services.length > 0 && (
                    <section id="services" key="services" className="scroll-mt-24">
                      {renderSectionHeader(content?.services || "Services", Layers)}
                      <div className="grid sm:grid-cols-2 gap-4">
                        {userDetails.services.map((service, idx) => {
                          const { title, body } = splitLabelValue(service);
                          return (
                            <div
                              key={idx}
                              style={{
                                backgroundColor: p.surface,
                                borderColor: p.border,
                              }}
                              className="rounded-2xl border p-5 sm:p-6 transition-all duration-200 hover:-translate-y-0.5"
                            >
                              <div className="flex items-center justify-between mb-3">
                                <span
                                  className="text-xs font-bold tracking-wider px-2.5 py-0.5 rounded-md tabular-nums"
                                  style={{
                                    backgroundColor: p.accentSoft,
                                    color: p.accent,
                                  }}
                                >
                                  {String(idx + 1).padStart(2, "0")}
                                </span>
                              </div>
                              {title ? (
                                <>
                                  <h4
                                    className="text-base font-bold mb-2"
                                    style={{ color: p.textPrimary }}
                                  >
                                    {title}
                                  </h4>
                                  <p
                                    className="text-sm leading-relaxed"
                                    style={{ color: p.textSecondary }}
                                  >
                                    {body}
                                  </p>
                                </>
                              ) : (
                                <p
                                  className="text-sm sm:text-base leading-relaxed"
                                  style={{ color: p.textSecondary }}
                                >
                                  {body}
                                </p>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </section>
                  ),

                experience:
                  userDetails.experience &&
                  userDetails.experience.length > 0 && (
                    <section id="experience" key="experience" className="scroll-mt-24">
                      {renderSectionHeader(
                        content?.workExperience || "Work Experience",
                        Briefcase
                      )}
                      <div
                        className="relative space-y-5 ps-5 sm:ps-7 border-s-2"
                        style={{ borderColor: p.border }}
                      >
                        {userDetails.experience.map((exp, i) => (
                          <div
                            key={i}
                            style={{
                              backgroundColor: p.surface,
                              borderColor: p.border,
                            }}
                            className="relative rounded-2xl border p-5 sm:p-6"
                          >
                            {/* Timeline Dot */}
                            <span
                              className="absolute top-7 -start-[27px] sm:-start-[35px] w-3 h-3 rounded-full ring-4"
                              style={{
                                backgroundColor: p.accent,
                                boxShadow: `0 0 0 4px ${p.bg}`,
                              }}
                            />
                            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-3">
                              <div>
                                <h4
                                  className="text-lg font-bold"
                                  style={{ color: p.textPrimary }}
                                >
                                  {exp.role || exp.title}
                                </h4>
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
                                    color: p.textSecondary,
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
                    </section>
                  ),

                projects:
                  userDetails.projects &&
                  userDetails.projects.length > 0 && (
                    <section id="projects" key="projects" className="scroll-mt-24">
                      {renderSectionHeader(content?.projects || "Projects", Code2)}
                      <div className="grid sm:grid-cols-2 gap-6">
                        {userDetails.projects.map((project, idx) => {
                          const isExpanded = Boolean(expandedProjects[idx]);
                          return (
                            <article
                              key={idx}
                              style={{
                                backgroundColor: p.surface,
                                borderColor: p.border,
                              }}
                              className="rounded-2xl border overflow-hidden flex flex-col group transition-all duration-200 hover:-translate-y-0.5"
                            >
                              {project.image && (
                                <div
                                  onClick={() => setSelectedImage(project.image)}
                                  className="relative w-full aspect-video overflow-hidden cursor-pointer border-b flex items-center justify-center p-1.5"
                                  style={{
                                    borderColor: p.border,
                                    backgroundColor: p.isLight ? "#F1F5F9" : "rgba(0,0,0,0.28)",
                                  }}
                                >
                                  <Image
                                    fill
                                    sizes="(max-width: 640px) 100vw, 50vw"
                                    src={project.image}
                                    alt={project.title || "Project Image"}
                                    className="object-contain p-1.5 transition-transform duration-300 group-hover:scale-[1.02]"
                                  />
                                </div>
                              )}
                              <div className="p-5 sm:p-6 flex-1 flex flex-col">
                                <h4
                                  className="text-lg font-bold mb-2"
                                  style={{ color: p.textPrimary }}
                                >
                                  {project.title}
                                </h4>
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
                                  <div className="flex flex-wrap gap-1.5 mb-5 mt-auto">
                                    {project.technologies.map((tech, i) => (
                                      <span
                                        key={i}
                                        className="px-2.5 py-1 rounded-md text-xs font-medium border"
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
                                    style={{
                                      backgroundColor: p.btnBg,
                                      color: p.btnText,
                                    }}
                                    className="inline-flex items-center justify-center gap-1.5 self-start px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-opacity hover:opacity-90"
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
                    </section>
                  ),

                skills:
                  userDetails.skills &&
                  userDetails.skills.length > 0 && (
                    <section id="skills" key="skills" className="scroll-mt-24">
                      {renderSectionHeader(content?.skills || "Skills", Wrench)}
                      <div className="grid sm:grid-cols-2 gap-3.5">
                        {userDetails.skills.map((skill, idx) => {
                          const { title, body } = splitLabelValue(skill);
                          return (
                            <div
                              key={idx}
                              style={{
                                backgroundColor: p.surface,
                                borderColor: p.border,
                              }}
                              className="rounded-xl border p-4 sm:p-5 flex items-start gap-3"
                            >
                              <span
                                className="w-2 h-2 rounded-full mt-2 shrink-0"
                                style={{ backgroundColor: p.accent }}
                              />
                              <div className="min-w-0">
                                {title ? (
                                  <>
                                    <p
                                      className="text-sm font-bold mb-1"
                                      style={{ color: p.textPrimary }}
                                    >
                                      {title}
                                    </p>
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
                    </section>
                  ),

                education:
                  userDetails.education &&
                  userDetails.education.length > 0 && (
                    <section id="education" key="education" className="scroll-mt-24">
                      {renderSectionHeader(
                        content?.education || "Education",
                        GraduationCap
                      )}
                      <div className="grid sm:grid-cols-2 gap-4">
                        {userDetails.education.map((edu, idx) => (
                          <div
                            key={idx}
                            style={{
                              backgroundColor: p.surface,
                              borderColor: p.border,
                            }}
                            className="rounded-2xl border p-5 sm:p-6 flex flex-col justify-between gap-3"
                          >
                            <div>
                              <div className="flex items-start justify-between gap-2 mb-2">
                                <h4
                                  className="text-base sm:text-lg font-bold leading-snug"
                                  style={{ color: p.textPrimary }}
                                >
                                  {edu.degree}
                                </h4>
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
                                style={{
                                  borderColor: p.border,
                                  color: p.textMuted,
                                }}
                              >
                                {edu.field}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </section>
                  ),

                certificates:
                  userDetails.certificates &&
                  userDetails.certificates.length > 0 && (
                    <section
                      id="certificates"
                      key="certificates"
                      className="scroll-mt-24"
                    >
                      {renderSectionHeader(
                        content?.certificates || "Certificates",
                        Award
                      )}
                      <div className="grid sm:grid-cols-2 gap-5">
                        {userDetails.certificates.map((cert, idx) => (
                          <div
                            key={idx}
                            style={{
                              backgroundColor: p.surface,
                              borderColor: p.border,
                            }}
                            className="rounded-2xl border overflow-hidden flex flex-col group"
                          >
                            {cert.cfimage && (
                              <div
                                onClick={() => setSelectedImage(cert.cfimage)}
                                style={{
                                  borderColor: p.border,
                                  backgroundColor: p.isLight
                                    ? "#F1F5F9"
                                    : "rgba(0,0,0,0.28)",
                                }}
                                className="relative aspect-[16/10] w-full overflow-hidden cursor-pointer border-b"
                              >
                                <Image
                                  src={cert.cfimage}
                                  alt={cert.name || "Certificate Image"}
                                  fill
                                  className="object-contain p-3 transition-transform duration-500 group-hover:scale-105"
                                />
                              </div>
                            )}
                            <div className="p-4 sm:p-5 space-y-1">
                              {cert.name && (
                                <h4
                                  className="text-sm sm:text-base font-bold"
                                  style={{ color: p.textPrimary }}
                                >
                                  {cert.name}
                                </h4>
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
                    </section>
                  ),

                languages:
                  userDetails.languages &&
                  userDetails.languages.length > 0 && (
                    <section id="languages" key="languages" className="scroll-mt-24">
                      {renderSectionHeader(
                        content?.languages || "Languages",
                        LanguagesIcon
                      )}
                      <div className="flex flex-wrap gap-3">
                        {userDetails.languages.map((langItem, idx) => (
                          <div
                            key={idx}
                            style={{
                              backgroundColor: p.surface,
                              borderColor: p.border,
                              color: p.textPrimary,
                            }}
                            className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl border text-sm font-medium"
                          >
                            <Globe
                              className="w-4 h-4 shrink-0"
                              style={{ color: p.accent }}
                            />
                            <span>{langItem}</span>
                          </div>
                        ))}
                      </div>
                    </section>
                  ),
              };

              return sectionOrder.map((item) => sectionContent[item]);
            })()}
          </div>
        )}
      </main>

      {/* Clean Footer */}
      <footer className="border-t" style={{ borderColor: p.border }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm">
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

      {/* Scroll To Top Button */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll to top"
        style={{
          backgroundColor: p.surface,
          borderColor: p.border,
          color: p.textPrimary,
        }}
        className={`fixed bottom-6 end-6 z-40 p-3 rounded-full border shadow-xl transition-all duration-300 cursor-pointer ${
          showScrollTop
            ? "translate-y-0 opacity-100"
            : "translate-y-16 opacity-0 pointer-events-none"
        }`}
      >
        <ArrowUp size={20} />
      </button>
    </div>
  );
}
