"use client";
import { useState, useEffect, useRef } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  Briefcase,
  Menu,
  X,
  ArrowUp,
  User,
} from "../lucide-react";
import QrcodeProfile from "../portfolio/QrcodeProfile";
import Image from "next/image";
import Link from "next/link";
import { getTranslation } from "../../translations/portfolio";
import ImageModal from "../portfolio/ImageModal";
import DownloadResume from "../downloadcv/DownloadResume";
import { EXTRA_PRO_CONFIGS } from "./extraThemePalettes";

export const PRO_THEME_CONFIGS = {
  15: {
    name: "Aurora Velvet",
    layout: "bento",
    isLight: false,
    isMono: false,
    bg: "#0B0718",
    cardBg: "linear-gradient(155deg, rgba(30, 20, 62, 0.78), rgba(16, 10, 36, 0.92))",
    cardBorder: "rgba(167, 139, 250, 0.22)",
    surfaceBg: "rgba(255, 255, 255, 0.06)",
    textPrimary: "#F5F3FF",
    textSecondary: "#DDD6FE",
    textMuted: "#A78BFA",
    accent: "#FF5E7E",
    accent2: "#FFB84D",
    accentSoft: "rgba(255, 94, 126, 0.14)",
    accentBorder: "rgba(255, 94, 126, 0.35)",
    btnBg: "linear-gradient(120deg, #FF5E7E 0%, #FF8A5B 50%, #FFB84D 100%)",
    btnText: "#0F071E",
    glow1: "rgba(255, 94, 126, 0.22)",
    glow2: "rgba(139, 92, 246, 0.25)",
  },
  16: {
    name: "Editorial Paper",
    layout: "editorial",
    isLight: true,
    isMono: false,
    bg: "#FAF7F2",
    cardBg: "#FFFFFF",
    cardBorder: "#E7E0D6",
    surfaceBg: "#F5F0E8",
    textPrimary: "#1C1917",
    textSecondary: "#44403C",
    textMuted: "#78716C",
    accent: "#C2410C",
    accent2: "#EA580C",
    accentSoft: "#FFF7ED",
    accentBorder: "#FDBA74",
    btnBg: "#1C1917",
    btnText: "#FFFFFF",
    glow1: "rgba(234, 88, 12, 0.08)",
    glow2: "rgba(168, 162, 158, 0.12)",
  },
  17: {
    name: "Nordic Minimal",
    layout: "sidebar",
    isLight: true,
    isMono: false,
    bg: "#F8FAFC",
    cardBg: "#FFFFFF",
    cardBorder: "#E2E8F0",
    surfaceBg: "#F1F5F9",
    textPrimary: "#0F172A",
    textSecondary: "#334155",
    textMuted: "#64748B",
    accent: "#2563EB",
    accent2: "#4F46E5",
    accentSoft: "#EFF6FF",
    accentBorder: "#BFDBFE",
    btnBg: "#0F172A",
    btnText: "#FFFFFF",
    glow1: "rgba(37, 99, 235, 0.08)",
    glow2: "rgba(99, 102, 241, 0.08)",
  },
  18: {
    name: "Obsidian Executive",
    layout: "sidebar",
    isLight: false,
    isMono: false,
    bg: "#0A0A0C",
    cardBg: "linear-gradient(145deg, rgba(24, 24, 28, 0.9), rgba(14, 14, 17, 0.96))",
    cardBorder: "rgba(212, 175, 55, 0.22)",
    surfaceBg: "rgba(255, 255, 255, 0.04)",
    textPrimary: "#FAFAFA",
    textSecondary: "#D4D4D8",
    textMuted: "#A1A1AA",
    accent: "#EAB308",
    accent2: "#F59E0B",
    accentSoft: "rgba(234, 179, 8, 0.12)",
    accentBorder: "rgba(234, 179, 8, 0.35)",
    btnBg: "linear-gradient(120deg, #D4AF37, #F59E0B)",
    btnText: "#09090B",
    glow1: "rgba(212, 175, 55, 0.14)",
    glow2: "rgba(245, 158, 11, 0.10)",
  },
  19: {
    name: "Cyber Terminal",
    layout: "terminal",
    isLight: false,
    isMono: true,
    bg: "#050A0E",
    cardBg: "rgba(10, 20, 26, 0.9)",
    cardBorder: "rgba(16, 185, 129, 0.28)",
    surfaceBg: "rgba(16, 185, 129, 0.07)",
    textPrimary: "#ECFDF5",
    textSecondary: "#A7F3D0",
    textMuted: "#6EE7B7",
    accent: "#10B981",
    accent2: "#34D399",
    accentSoft: "rgba(16, 185, 129, 0.15)",
    accentBorder: "rgba(16, 185, 129, 0.4)",
    btnBg: "#10B981",
    btnText: "#022C22",
    glow1: "rgba(16, 185, 129, 0.18)",
    glow2: "rgba(6, 182, 212, 0.14)",
  },
  20: {
    name: "Oceanic Glass",
    layout: "centered",
    isLight: false,
    isMono: false,
    bg: "#04141F",
    cardBg: "linear-gradient(145deg, rgba(12, 39, 58, 0.78), rgba(6, 23, 36, 0.9))",
    cardBorder: "rgba(56, 189, 248, 0.22)",
    surfaceBg: "rgba(56, 189, 248, 0.08)",
    textPrimary: "#F0F9FF",
    textSecondary: "#BAE6FD",
    textMuted: "#7DD3FC",
    accent: "#06B6D4",
    accent2: "#38BDF8",
    accentSoft: "rgba(6, 182, 212, 0.16)",
    accentBorder: "rgba(56, 189, 248, 0.35)",
    btnBg: "linear-gradient(120deg, #06B6D4, #38BDF8)",
    btnText: "#04141F",
    glow1: "rgba(6, 182, 212, 0.22)",
    glow2: "rgba(56, 189, 248, 0.18)",
  },
  21: {
    name: "Rose Quartz",
    layout: "centered",
    isLight: true,
    isMono: false,
    bg: "#FFF5F7",
    cardBg: "#FFFFFF",
    cardBorder: "#FCE7F3",
    surfaceBg: "#FDF2F8",
    textPrimary: "#2E1065",
    textSecondary: "#581C87",
    textMuted: "#9D174D",
    accent: "#E11D48",
    accent2: "#C026D3",
    accentSoft: "#FFE4E6",
    accentBorder: "#FDA4AF",
    btnBg: "linear-gradient(120deg, #E11D48, #C026D3)",
    btnText: "#FFFFFF",
    glow1: "rgba(225, 29, 72, 0.12)",
    glow2: "rgba(192, 38, 211, 0.10)",
  },
  22: {
    name: "Midnight Crimson",
    layout: "terminal",
    isLight: false,
    isMono: false,
    bg: "#0D0A0C",
    cardBg: "linear-gradient(145deg, rgba(28, 17, 22, 0.9), rgba(16, 10, 13, 0.95))",
    cardBorder: "rgba(244, 63, 94, 0.24)",
    surfaceBg: "rgba(244, 63, 94, 0.08)",
    textPrimary: "#FFF1F2",
    textSecondary: "#FECDD3",
    textMuted: "#FDA4AF",
    accent: "#F43F5E",
    accent2: "#FB7185",
    accentSoft: "rgba(244, 63, 94, 0.15)",
    accentBorder: "rgba(244, 63, 94, 0.35)",
    btnBg: "linear-gradient(120deg, #E11D48, #F43F5E)",
    btnText: "#FFFFFF",
    glow1: "rgba(244, 63, 94, 0.20)",
    glow2: "rgba(190, 18, 60, 0.16)",
  },
  23: {
    name: "Forest Sage",
    layout: "editorial",
    isLight: true,
    isMono: false,
    bg: "#F4F7F4",
    cardBg: "#FFFFFF",
    cardBorder: "#D9E5DC",
    surfaceBg: "#ECF3EE",
    textPrimary: "#14291E",
    textSecondary: "#2F4F3E",
    textMuted: "#5B7B69",
    accent: "#059669",
    accent2: "#10B981",
    accentSoft: "#ECFDF5",
    accentBorder: "#A7F3D0",
    btnBg: "#14532D",
    btnText: "#FFFFFF",
    glow1: "rgba(5, 150, 105, 0.10)",
    glow2: "rgba(16, 185, 129, 0.08)",
  },
  24: {
    name: "Indigo Bento Pro",
    layout: "bento",
    isLight: false,
    isMono: false,
    bg: "#070B19",
    cardBg: "linear-gradient(155deg, rgba(19, 28, 58, 0.8), rgba(10, 15, 34, 0.94))",
    cardBorder: "rgba(99, 102, 241, 0.24)",
    surfaceBg: "rgba(99, 102, 241, 0.08)",
    textPrimary: "#F8FAFC",
    textSecondary: "#CBD5E1",
    textMuted: "#94A3B8",
    accent: "#6366F1",
    accent2: "#22D3EE",
    accentSoft: "rgba(99, 102, 241, 0.16)",
    accentBorder: "rgba(99, 102, 241, 0.38)",
    btnBg: "linear-gradient(120deg, #6366F1, #22D3EE)",
    btnText: "#050814",
    glow1: "rgba(99, 102, 241, 0.24)",
    glow2: "rgba(34, 211, 238, 0.18)",
  },
  34: {
    name: "Emerald Mint",
    layout: "bento",
    isLight: false,
    isMono: false,
    bg: "#051410",
    cardBg: "linear-gradient(155deg, rgba(12, 42, 34, 0.82), rgba(7, 24, 19, 0.94))",
    cardBorder: "rgba(16, 185, 129, 0.25)",
    surfaceBg: "rgba(16, 185, 129, 0.08)",
    textPrimary: "#ECFDF5",
    textSecondary: "#A7F3D0",
    textMuted: "#6EE7B7",
    accent: "#10B981",
    accent2: "#34D399",
    accentSoft: "rgba(16, 185, 129, 0.15)",
    accentBorder: "rgba(16, 185, 129, 0.38)",
    btnBg: "linear-gradient(120deg, #10B981, #34D399)",
    btnText: "#04120D",
    glow1: "rgba(16, 185, 129, 0.24)",
    glow2: "rgba(52, 211, 153, 0.18)",
  },
  35: {
    name: "Sunset Copper",
    layout: "bento",
    isLight: false,
    isMono: false,
    bg: "#160B07",
    cardBg: "linear-gradient(155deg, rgba(44, 22, 14, 0.82), rgba(24, 12, 8, 0.94))",
    cardBorder: "rgba(249, 115, 22, 0.25)",
    surfaceBg: "rgba(249, 115, 22, 0.08)",
    textPrimary: "#FFF7ED",
    textSecondary: "#FED7AA",
    textMuted: "#FDBA74",
    accent: "#F97316",
    accent2: "#FBBF24",
    accentSoft: "rgba(249, 115, 22, 0.15)",
    accentBorder: "rgba(249, 115, 22, 0.38)",
    btnBg: "linear-gradient(120deg, #F97316, #FBBF24)",
    btnText: "#160B07",
    glow1: "rgba(249, 115, 22, 0.24)",
    glow2: "rgba(251, 191, 36, 0.16)",
  },
  36: {
    name: "Navy Ink",
    layout: "editorial",
    isLight: true,
    isMono: false,
    bg: "#F3F6FA",
    cardBg: "#FFFFFF",
    cardBorder: "#D8E2EE",
    surfaceBg: "#EBF1F8",
    textPrimary: "#0F172A",
    textSecondary: "#334155",
    textMuted: "#64748B",
    accent: "#1D4ED8",
    accent2: "#3B82F6",
    accentSoft: "#EFF6FF",
    accentBorder: "#BFDBFE",
    btnBg: "#0F172A",
    btnText: "#FFFFFF",
    glow1: "rgba(29, 78, 216, 0.09)",
    glow2: "rgba(59, 130, 246, 0.08)",
  },
  37: {
    name: "Plum Editorial",
    layout: "editorial",
    isLight: true,
    isMono: false,
    bg: "#FAF5FA",
    cardBg: "#FFFFFF",
    cardBorder: "#EADCEB",
    surfaceBg: "#F4EAF5",
    textPrimary: "#231126",
    textSecondary: "#4A2C4F",
    textMuted: "#7E5985",
    accent: "#9333EA",
    accent2: "#C026D3",
    accentSoft: "#FAF5FF",
    accentBorder: "#E9D5FF",
    btnBg: "#3B0764",
    btnText: "#FFFFFF",
    glow1: "rgba(147, 51, 234, 0.09)",
    glow2: "rgba(192, 38, 211, 0.08)",
  },
  38: {
    name: "Emerald Slate",
    layout: "sidebar",
    isLight: false,
    isMono: false,
    bg: "#07110E",
    cardBg: "#0D1C17",
    cardBorder: "rgba(16, 185, 129, 0.22)",
    surfaceBg: "rgba(16, 185, 129, 0.08)",
    textPrimary: "#ECFDF5",
    textSecondary: "#A7F3D0",
    textMuted: "#6EE7B7",
    accent: "#10B981",
    accent2: "#34D399",
    accentSoft: "rgba(16, 185, 129, 0.14)",
    accentBorder: "rgba(16, 185, 129, 0.34)",
    btnBg: "linear-gradient(120deg, #10B981, #059669)",
    btnText: "#FFFFFF",
    glow1: "rgba(16, 185, 129, 0.20)",
    glow2: "rgba(5, 150, 105, 0.14)",
  },
  39: {
    name: "Rose Ivory",
    layout: "sidebar",
    isLight: true,
    isMono: false,
    bg: "#FFF7F8",
    cardBg: "#FFFFFF",
    cardBorder: "#F3DCE0",
    surfaceBg: "#FDEEEF",
    textPrimary: "#2A0F16",
    textSecondary: "#5A2935",
    textMuted: "#8F5765",
    accent: "#E11D48",
    accent2: "#FB7185",
    accentSoft: "#FFF1F2",
    accentBorder: "#FECDD3",
    btnBg: "linear-gradient(120deg, #E11D48, #F43F5E)",
    btnText: "#FFFFFF",
    glow1: "rgba(225, 29, 72, 0.09)",
    glow2: "rgba(251, 113, 133, 0.08)",
  },
  40: {
    name: "Cyber Cyan",
    layout: "terminal",
    isLight: false,
    isMono: false,
    bg: "#040C14",
    cardBg: "#091826",
    cardBorder: "rgba(6, 182, 212, 0.28)",
    surfaceBg: "rgba(6, 182, 212, 0.08)",
    textPrimary: "#ECFEFF",
    textSecondary: "#A5F3FC",
    textMuted: "#67E8F9",
    accent: "#06B6D4",
    accent2: "#38BDF8",
    accentSoft: "rgba(6, 182, 212, 0.14)",
    accentBorder: "rgba(6, 182, 212, 0.36)",
    btnBg: "linear-gradient(120deg, #06B6D4, #38BDF8)",
    btnText: "#040C14",
    glow1: "rgba(6, 182, 212, 0.22)",
    glow2: "rgba(56, 189, 248, 0.16)",
  },
  41: {
    name: "Amber Hacker",
    layout: "terminal",
    isLight: false,
    isMono: false,
    bg: "#110D05",
    cardBg: "#1D1609",
    cardBorder: "rgba(245, 158, 11, 0.28)",
    surfaceBg: "rgba(245, 158, 11, 0.08)",
    textPrimary: "#FFFBEB",
    textSecondary: "#FDE68A",
    textMuted: "#FCD34D",
    accent: "#F59E0B",
    accent2: "#FBBF24",
    accentSoft: "rgba(245, 158, 11, 0.14)",
    accentBorder: "rgba(245, 158, 11, 0.36)",
    btnBg: "linear-gradient(120deg, #F59E0B, #FBBF24)",
    btnText: "#110D05",
    glow1: "rgba(245, 158, 11, 0.22)",
    glow2: "rgba(251, 191, 36, 0.16)",
  },
  42: {
    name: "Midnight Violet",
    layout: "centered",
    isLight: false,
    isMono: false,
    bg: "#0D071B",
    cardBg: "linear-gradient(160deg, rgba(35, 19, 68, 0.8), rgba(16, 9, 34, 0.94))",
    cardBorder: "rgba(168, 85, 247, 0.26)",
    surfaceBg: "rgba(168, 85, 247, 0.09)",
    textPrimary: "#FAF5FF",
    textSecondary: "#E9D5FF",
    textMuted: "#C084FC",
    accent: "#A855F7",
    accent2: "#EC4899",
    accentSoft: "rgba(168, 85, 247, 0.15)",
    accentBorder: "rgba(168, 85, 247, 0.38)",
    btnBg: "linear-gradient(120deg, #A855F7, #EC4899)",
    btnText: "#FFFFFF",
    glow1: "rgba(168, 85, 247, 0.24)",
    glow2: "rgba(236, 72, 153, 0.18)",
  },
  43: {
    name: "Emerald Glass",
    layout: "centered",
    isLight: false,
    isMono: false,
    bg: "#041612",
    cardBg: "linear-gradient(160deg, rgba(10, 44, 36, 0.8), rgba(5, 22, 18, 0.94))",
    cardBorder: "rgba(20, 184, 166, 0.26)",
    surfaceBg: "rgba(20, 184, 166, 0.09)",
    textPrimary: "#F0FDFA",
    textSecondary: "#CCFBF1",
    textMuted: "#5EEAD4",
    accent: "#14B8A6",
    accent2: "#34D399",
    accentSoft: "rgba(20, 184, 166, 0.15)",
    accentBorder: "rgba(20, 184, 166, 0.38)",
    btnBg: "linear-gradient(120deg, #14B8A6, #34D399)",
    btnText: "#041612",
    glow1: "rgba(20, 184, 166, 0.24)",
    glow2: "rgba(52, 211, 153, 0.18)",
  },
  ...EXTRA_PRO_CONFIGS,
};

export default function ProThemeEngine({ themeId, userDetails, content: propContent, t: propT }) {
  const cfg = PRO_THEME_CONFIGS[themeId] || PRO_THEME_CONFIGS[15];
  const [content, setContent] = useState(
    propContent || (typeof propT === "object" ? propT : {})
  );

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

  const [showQR, setShowQR] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const mobileMenuRef = useRef(null);
  const mobileBtnRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e) => {
      if (
        isMobileMenuOpen &&
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(e.target) &&
        mobileBtnRef.current &&
        !mobileBtnRef.current.contains(e.target)
      ) {
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener("click", handleOutside);
    return () => document.removeEventListener("click", handleOutside);
  }, [isMobileMenuOpen]);

  const isAr = userDetails?.displayLanguage === "ar";

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const scrollToSection = (id) => {
    setIsMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const sectionOrder =
    userDetails?.sectionOrder && userDetails.sectionOrder.length > 0
      ? userDetails.sectionOrder
      : ["services", "experience", "skills", "projects", "education", "certificates", "languages"];

  const navMap = {
    services: { id: "services", label: content?.services || "Services", condition: userDetails?.services?.length > 0 },
    experience: { id: "experience", label: content?.workExperience || "Experience", condition: userDetails?.experience?.length > 0 },
    skills: { id: "skills", label: content?.skills || "Skills", condition: userDetails?.skills?.length > 0 },
    projects: { id: "projects", label: content?.projects || "Projects", condition: userDetails?.projects?.length > 0 },
    education: { id: "education", label: content?.education || "Education", condition: userDetails?.education?.length > 0 },
    certificates: { id: "certificates", label: content?.certificates || "Certificates", condition: userDetails?.certificates?.length > 0 },
    languages: { id: "languages", label: content?.languages || "Languages", condition: userDetails?.languages?.length > 0 },
  };

  const activeNavItems = sectionOrder.map((k) => navMap[k]).filter((i) => i && i.condition);

  const socialItems = userDetails?.socials
    ? [
        { name: "GitHub", url: userDetails.socials.github, icon: "/icons/github.svg" },
        { name: "LinkedIn", url: userDetails.socials.linkedin, icon: "/icons/linkedin.svg" },
        { name: "Twitter", url: userDetails.socials.twitter, icon: "/icons/twitter.svg" },
        { name: "Facebook", url: userDetails.socials.facebook, icon: "/icons/facebook.svg" },
        { name: "Instagram", url: userDetails.socials.instagram, icon: "/icons/instagram.svg" },
        { name: "YouTube", url: userDetails.socials.youtube, icon: "/icons/youtube.svg" },
        { name: "WhatsApp", url: userDetails.socials.whatsapp, icon: "/icons/whatsapp.svg" },
        { name: "Telegram", url: userDetails.socials.telegram, icon: "/icons/telegram.svg" },
        { name: "TikTok", url: userDetails.socials.tiktok, icon: "/icons/tiktok.svg" },
        { name: "Snapchat", url: userDetails.socials.snapchat, icon: "/icons/snapchat.svg" },
        { name: "Reddit", url: userDetails.socials.reddit, icon: "/icons/reddit.svg" },
        { name: "Twitch", url: userDetails.socials.twitch, icon: "/icons/twitch.svg" },
      ].filter((item) => item.url)
    : [];

  const cardStyle = {
    background: cfg.cardBg,
    border: `1px solid ${cfg.cardBorder}`,
  };

  const surfaceStyle = {
    background: cfg.surfaceBg,
    border: `1px solid ${cfg.cardBorder}`,
  };

  const badgeStyle = {
    background: cfg.accentSoft,
    border: `1px solid ${cfg.accentBorder}`,
    color: cfg.accent,
  };

  const accentBtnStyle = {
    background: cfg.btnBg,
    color: cfg.btnText,
  };

  const renderSectionHeading = (title, idx) => {
    if (cfg.layout === "terminal") {
      return (
        <div className="flex items-center gap-3 mb-5">
          <span className="text-xs font-bold px-2.5 py-1 rounded" style={badgeStyle}>
            0{idx + 1}
          </span>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight" style={{ color: cfg.textPrimary }}>
            {cfg.isMono ? `// ${title.toUpperCase()}` : title}
          </h2>
          <div className="flex-1 h-px" style={{ backgroundColor: cfg.cardBorder }} />
        </div>
      );
    }
    return (
      <div className="flex items-center gap-3 mb-5">
        <span
          className="h-7 w-1.5 rounded-full shrink-0"
          style={{ background: `linear-gradient(180deg, ${cfg.accent}, ${cfg.accent2})` }}
        />
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight" style={{ color: cfg.textPrimary }}>
          {title}
        </h2>
      </div>
    );
  };

  const wrapEditorial = (id, title, idx, body) => {
    if (cfg.layout === "editorial") {
      return (
        <section
          id={id}
          key={id}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 pt-10 scroll-mt-24"
          style={{ borderTop: `1px solid ${cfg.cardBorder}` }}
        >
          <div className="lg:col-span-4">
            <span className="text-xs uppercase tracking-[0.2em] font-bold" style={{ color: cfg.accent }}>
              0{idx + 1} / {title}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold mt-1.5 tracking-tight" style={{ color: cfg.textPrimary }}>
              {title}
            </h2>
          </div>
          <div className="lg:col-span-8">{body}</div>
        </section>
      );
    }
    return (
      <section id={id} key={id} className="scroll-mt-24">
        {renderSectionHeading(title, idx)}
        {body}
      </section>
    );
  };

  const renderSections = () => {
    if (!userDetails) return null;
    let visibleIdx = 0;

    return sectionOrder.map((key) => {
      if (key === "services" && userDetails.services?.length > 0) {
        const idx = visibleIdx++;
        return wrapEditorial(
          "services",
          content?.services || "Services",
          idx,
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {userDetails.services.map((srv, i) => (
              <div key={i} style={cardStyle} className="rounded-2xl p-5 sm:p-6 transition-all duration-300 hover:-translate-y-0.5">
                <div className="w-8 h-1 rounded-full mb-3" style={{ background: `linear-gradient(90deg, ${cfg.accent}, ${cfg.accent2})` }} />
                <p className="text-sm sm:text-base leading-relaxed" style={{ color: cfg.textSecondary }}>
                  {srv}
                </p>
              </div>
            ))}
          </div>
        );
      }

      if (key === "experience" && userDetails.experience?.length > 0) {
        const idx = visibleIdx++;
        return wrapEditorial(
          "experience",
          content?.workExperience || "Work Experience",
          idx,
          <div className="space-y-4">
            {userDetails.experience.map((exp, i) => (
              <article key={i} style={cardStyle} className="rounded-2xl p-5 sm:p-6 transition-all duration-300">
                <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold flex items-center gap-2" style={{ color: cfg.textPrimary }}>
                      <Briefcase size={16} style={{ color: cfg.accent }} className="shrink-0" />
                      {exp.role}
                    </h3>
                    <p className="text-sm font-semibold mt-0.5" style={{ color: cfg.accent }}>
                      {exp.company}
                    </p>
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full inline-flex items-center gap-1 whitespace-nowrap" style={badgeStyle}>
                    <span>{exp.startDate}</span>
                    <span>-</span>
                    <span>{exp.endDate}</span>
                  </span>
                </div>
                <p className="text-sm leading-relaxed whitespace-pre-wrap mt-3" style={{ color: cfg.textSecondary }}>
                  {exp.description}
                </p>
              </article>
            ))}
          </div>
        );
      }

      if (key === "skills" && userDetails.skills?.length > 0) {
        const idx = visibleIdx++;
        return wrapEditorial(
          "skills",
          content?.skills || "Skills",
          idx,
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {userDetails.skills.map((skill, i) => (
              <div key={i} style={cardStyle} className="rounded-2xl p-4 text-sm sm:text-base leading-relaxed" >
                <span style={{ color: cfg.textSecondary }}>{skill}</span>
              </div>
            ))}
          </div>
        );
      }

      if (key === "projects" && userDetails.projects?.length > 0) {
        const idx = visibleIdx++;
        const cols = cfg.layout === "sidebar" || cfg.layout === "editorial" ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";
        return wrapEditorial(
          "projects",
          content?.projects || "Projects",
          idx,
          <div className={`grid ${cols} gap-5`}>
            {userDetails.projects.map((project, i) => (
              <article key={i} style={cardStyle} className="rounded-2xl overflow-hidden flex flex-col group transition-all duration-300 hover:-translate-y-0.5">
                {project.image && (
                  <div
                    className="aspect-video w-full overflow-hidden relative flex items-center justify-center p-1.5"
                    style={{ backgroundColor: cfg.isLight ? "#F1F5F9" : "rgba(0,0,0,0.28)" }}
                  >
                    <Image
                      width={720}
                      height={450}
                      src={project.image}
                      alt={project.title || "Project Image"}
                      onClick={() => setSelectedImage(project.image)}
                      className="w-full h-full object-contain group-hover:scale-[1.02] transition duration-300 cursor-pointer"
                    />
                    {(project.startDate || project.endDate) && (
                      <span
                        className="absolute top-3 right-3 px-2.5 py-1 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1 backdrop-blur-md"
                        style={{ backgroundColor: "rgba(0,0,0,0.7)", color: "#fff" }}
                      >
                        <span>{project.startDate}</span>
                        {project.endDate && (
                          <>
                            <span>-</span>
                            <span>{project.endDate}</span>
                          </>
                        )}
                      </span>
                    )}
                  </div>
                )}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold mb-2" style={{ color: cfg.textPrimary }}>
                      {project.title}
                    </h3>
                    <p
                      onClick={() => setExpanded(!expanded)}
                      className={`text-xs sm:text-sm leading-relaxed mb-4 whitespace-pre-line cursor-pointer ${
                        expanded ? "line-clamp-none" : "line-clamp-3"
                      }`}
                      style={{ color: cfg.textSecondary }}
                    >
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.technologies?.map((tech, tIdx) => (
                        <span key={tIdx} style={surfaceStyle} className="px-2.5 py-1 rounded-lg text-[11px] font-medium" >
                          <span style={{ color: cfg.textSecondary }}>{tech}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={accentBtnStyle}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition hover:opacity-90"
                    >
                      <Globe size={15} />
                      {content?.viewProject || "View Project"}
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        );
      }

      if (key === "education" && userDetails.education?.length > 0) {
        const idx = visibleIdx++;
        return wrapEditorial(
          "education",
          content?.education || "Education",
          idx,
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {userDetails.education.map((edu, i) => (
              <div key={i} style={cardStyle} className="rounded-2xl p-5">
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full inline-flex items-center gap-1 mb-2" style={badgeStyle}>
                  <span>{edu.startYear}</span>
                  <span>-</span>
                  <span>{edu.endYear}</span>
                </span>
                <h3 className="text-base font-bold" style={{ color: cfg.textPrimary }}>{edu.school}</h3>
                <p className="text-sm font-medium mt-0.5" style={{ color: cfg.textSecondary }}>{edu.degree}</p>
                {edu.field && <p className="text-xs mt-1" style={{ color: cfg.textMuted }}>{edu.field}</p>}
              </div>
            ))}
          </div>
        );
      }

      if (key === "certificates" && userDetails.certificates?.length > 0) {
        const idx = visibleIdx++;
        return wrapEditorial(
          "certificates",
          content?.certificates || "Certificates",
          idx,
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {userDetails.certificates.map((cert, i) => (
              <div key={i} style={cardStyle} className="rounded-2xl overflow-hidden flex flex-col group">
                {cert.cfimage && (
                  <div
                    className="relative h-48 w-full overflow-hidden cursor-pointer flex items-center justify-center p-3"
                    style={{ backgroundColor: cfg.surfaceBg, borderBottom: `1px solid ${cfg.cardBorder}` }}
                    onClick={() => setSelectedImage(cert.cfimage)}
                  >
                    <Image
                      src={cert.cfimage}
                      alt={cert.title || cert.name || "Certificate"}
                      fill
                      className="object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}
                {(cert.title || cert.description) && (
                  <div className="p-4 space-y-1">
                    {cert.title && <h4 className="font-bold text-base" style={{ color: cfg.textPrimary }}>{cert.title}</h4>}
                    {cert.description && (
                      <p className="text-sm leading-relaxed whitespace-pre-wrap break-words" style={{ color: cfg.textSecondary }}>
                        {cert.description}
                      </p>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        );
      }

      if (key === "languages" && userDetails.languages?.length > 0) {
        const idx = visibleIdx++;
        return wrapEditorial(
          "languages",
          content?.languages || "Languages",
          idx,
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {userDetails.languages.map((lang, i) => (
              <div key={i} style={cardStyle} className="rounded-2xl p-4 text-sm font-medium" >
                <span style={{ color: cfg.textPrimary }}>{lang}</span>
              </div>
            ))}
          </div>
        );
      }

      return null;
    });
  };

  const renderSocialPills = () =>
    socialItems.length > 0 && (
      <div className="flex flex-wrap gap-2 pt-3">
        {socialItems.map((item) => (
          <a
            key={item.name}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            style={surfaceStyle}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition hover:opacity-85"
          >
            <Image
              width={16}
              height={16}
              src={item.icon}
              alt={item.name}
              className="w-4 h-4 bg-white rounded-sm p-0.5"
            />
            <span style={{ color: cfg.textPrimary }}>{item.name}</span>
          </a>
        ))}
      </div>
    );

  const renderAvatar = (sizeClass = "w-44 h-44 sm:w-56 sm:h-56", roundedClass = "rounded-3xl") => (
    <div
      className={`relative ${sizeClass} ${roundedClass} overflow-hidden shadow-2xl shrink-0`}
      style={{ border: `2px solid ${cfg.accentBorder}` }}
    >
      {userDetails?.urlimage ? (
        <Image
          priority
          loading="eager"
          width={500}
          height={500}
          src={userDetails.urlimage}
          alt={userDetails?.fullname || "Profile"}
          className="w-full h-full object-cover object-[50%_20%]"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center" style={{ backgroundColor: cfg.surfaceBg, color: cfg.textMuted }}>
          <User size={56} />
        </div>
      )}
    </div>
  );

  return (
    <div
      className="min-h-screen relative overflow-x-clip"
      style={{ backgroundColor: cfg.bg, color: cfg.textPrimary }}
      dir={isAr ? "rtl" : "ltr"}
    >
      <ImageModal
        isOpen={!!selectedImage}
        onClose={() => setSelectedImage(null)}
        imageSrc={selectedImage}
      />

      {/* Ambient Glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-32 left-1/4 w-[480px] h-[480px] rounded-full blur-[130px]"
          style={{ background: cfg.glow1 }}
        />
        <div
          className="absolute bottom-0 right-1/4 w-[460px] h-[460px] rounded-full blur-[130px]"
          style={{ background: cfg.glow2 }}
        />
      </div>

      {/* Top Sticky Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-xl" style={{ backgroundColor: cfg.isLight ? `${cfg.bg}EB` : `${cfg.bg}D9`, borderBottom: `1px solid ${cfg.cardBorder}` }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: cfg.accent }} />
            <Link
              href="https://mylio.site"
              className="font-extrabold tracking-tight text-base sm:text-lg truncate"
              style={{ color: cfg.textPrimary }}
            >
              {content?.portfolio || "Portfolio"}
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-5 text-sm font-medium" style={{ color: cfg.textMuted }}>
            {activeNavItems.slice(0, 6).map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="transition hover:opacity-100 opacity-80 whitespace-nowrap"
                style={{ color: cfg.textSecondary }}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <DownloadResume
              userDetails={userDetails}
              className="px-3 py-2 sm:px-4 rounded-xl font-bold text-xs sm:text-sm transition flex items-center gap-1.5 shadow-sm"
              style={accentBtnStyle}
            />
            <div
              onClick={() => setShowQR(true)}
              style={{ ...surfaceStyle, color: cfg.accent }}
              className="p-1 rounded-xl cursor-pointer flex items-center justify-center"
            >
              <QrcodeProfile
                userDetails={userDetails}
                className="size-8 border-none hover:bg-transparent"
                accentColor={cfg.accent}
                isOpen={showQR}
                onClose={() => setShowQR(false)}
                content={content}
              />
            </div>
            {activeNavItems.length > 0 && (
              <button
                ref={mobileBtnRef}
                type="button"
                aria-label="Toggle Menu"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsMobileMenuOpen((p) => !p);
                }}
                style={surfaceStyle}
                className="md:hidden p-2 rounded-xl"
              >
                {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            )}
          </div>
        </div>

        {/* Mobile Dropdown */}
        {isMobileMenuOpen && (
          <div
            ref={mobileMenuRef}
            className="md:hidden px-4 py-3 space-y-1 text-sm font-medium"
            style={{ backgroundColor: cfg.bg, borderTop: `1px solid ${cfg.cardBorder}` }}
          >
            {activeNavItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="block w-full text-start px-3 py-2 rounded-xl transition"
                style={{ color: cfg.textPrimary }}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Main Content by Layout Architecture */}
      {cfg.layout === "sidebar" ? (
        <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Sticky Profile Sidebar */}
            <aside className="lg:col-span-4 lg:sticky lg:top-20 space-y-5">
              <div style={cardStyle} className="rounded-3xl overflow-hidden">
                <div className="p-5 text-center flex flex-col items-center lg:max-h-[calc(100vh-6.5rem)] lg:overflow-y-auto scrollbar-none">
                {renderAvatar("w-28 h-28 sm:w-32 sm:h-32", "rounded-full")}
                <h1 className="text-xl sm:text-2xl font-extrabold mt-4 tracking-tight" style={{ color: cfg.textPrimary }}>
                  {userDetails?.fullname}
                </h1>
                {userDetails?.category && (
                  <p className="text-sm font-semibold mt-1" style={{ color: cfg.accent }}>
                    {userDetails.category}
                  </p>
                )}
                {userDetails?.about && (
                  <p className="text-xs sm:text-sm leading-relaxed mt-3 text-start" style={{ color: cfg.textSecondary }}>
                    {userDetails.about}
                  </p>
                )}
                <div className="w-full space-y-2 mt-4 pt-4 text-xs sm:text-sm text-start" style={{ borderTop: `1px solid ${cfg.cardBorder}` }}>
                  {userDetails?.location && (
                    <div className="flex items-center gap-2" style={{ color: cfg.textSecondary }}>
                      <MapPin size={15} style={{ color: cfg.accent }} className="shrink-0" />
                      <span>{userDetails.location}</span>
                    </div>
                  )}
                  {userDetails?.email && (
                    <div className="flex items-center gap-2" style={{ color: cfg.textSecondary }}>
                      <Mail size={15} style={{ color: cfg.accent }} className="shrink-0" />
                      <a href={`mailto:${userDetails.email}`} className="break-all hover:underline">{userDetails.email}</a>
                    </div>
                  )}
                  {userDetails?.phoneNumber && (
                    <div className="flex items-center gap-2" style={{ color: cfg.textSecondary }}>
                      <Phone size={15} style={{ color: cfg.accent }} className="shrink-0" />
                      <a href={`tel:${userDetails.phoneNumber}`}>{userDetails.phoneNumber}</a>
                    </div>
                  )}
                </div>
                <div className="w-full flex justify-center mt-2">{renderSocialPills()}</div>
                </div>
              </div>
            </aside>

            {/* Right Feed */}
            <div className="lg:col-span-8 space-y-10">{renderSections()}</div>
          </div>
          <footer className="mt-14 pt-6 text-center text-xs" style={{ borderTop: `1px solid ${cfg.cardBorder}`, color: cfg.textMuted }}>
            © {new Date().getFullYear()} {userDetails?.fullname}. {content?.allRightsReserved}
          </footer>
        </main>
      ) : (
        <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12">
          {/* Hero Variations */}
          {cfg.layout === "centered" ? (
            <section style={cardStyle} className="rounded-[2rem] p-6 sm:p-10 text-center flex flex-col items-center relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-1" style={{ background: `linear-gradient(90deg, ${cfg.accent}, ${cfg.accent2})` }} />
              {renderAvatar("w-36 h-36 sm:w-44 sm:h-44", "rounded-full")}
              {userDetails?.location && (
                <span className="mt-5 px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1.5" style={badgeStyle}>
                  <MapPin size={12} /> {userDetails.location}
                </span>
              )}
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mt-3" style={{ color: cfg.textPrimary }}>
                {userDetails?.fullname}
              </h1>
              {userDetails?.category && (
                <p className="text-lg sm:text-2xl font-bold mt-2" style={{ color: cfg.accent }}>
                  {userDetails.category}
                </p>
              )}
              {userDetails?.about && (
                <p className="text-sm sm:text-base leading-relaxed max-w-2xl mt-4" style={{ color: cfg.textSecondary }}>
                  {userDetails.about}
                </p>
              )}
              <div className="flex flex-wrap justify-center gap-3 mt-5 text-xs sm:text-sm">
                {userDetails?.email && (
                  <a href={`mailto:${userDetails.email}`} style={surfaceStyle} className="px-3.5 py-2 rounded-xl inline-flex items-center gap-2">
                    <Mail size={14} style={{ color: cfg.accent }} /> {userDetails.email}
                  </a>
                )}
                {userDetails?.phoneNumber && (
                  <a href={`tel:${userDetails.phoneNumber}`} style={surfaceStyle} className="px-3.5 py-2 rounded-xl inline-flex items-center gap-2">
                    <Phone size={14} style={{ color: cfg.accent }} /> {userDetails.phoneNumber}
                  </a>
                )}
              </div>
              {renderSocialPills()}
            </section>
          ) : (
            <section style={cardStyle} className="rounded-[2rem] p-6 sm:p-10 relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-1" style={{ background: `linear-gradient(90deg, ${cfg.accent}, ${cfg.accent2})` }} />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4 order-2 lg:order-1">
                  {userDetails?.location && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold" style={badgeStyle}>
                      <MapPin size={12} /> {userDetails.location}
                    </span>
                  )}
                  <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight" style={{ color: cfg.textPrimary }}>
                    {userDetails?.fullname}
                  </h1>
                  {userDetails?.category && (
                    <p className="text-lg sm:text-2xl font-bold" style={{ color: cfg.accent }}>
                      {userDetails.category}
                    </p>
                  )}
                  {userDetails?.about && (
                    <p className="text-sm sm:text-base leading-relaxed max-w-2xl" style={{ color: cfg.textSecondary }}>
                      {userDetails.about}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-2.5 pt-1 text-xs sm:text-sm">
                    {userDetails?.email && (
                      <a href={`mailto:${userDetails.email}`} style={surfaceStyle} className="px-3.5 py-2 rounded-xl inline-flex items-center gap-2 break-all">
                        <Mail size={14} style={{ color: cfg.accent }} /> {userDetails.email}
                      </a>
                    )}
                    {userDetails?.phoneNumber && (
                      <a href={`tel:${userDetails.phoneNumber}`} style={surfaceStyle} className="px-3.5 py-2 rounded-xl inline-flex items-center gap-2">
                        <Phone size={14} style={{ color: cfg.accent }} /> {userDetails.phoneNumber}
                      </a>
                    )}
                  </div>
                  {renderSocialPills()}
                </div>

                <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
                  {renderAvatar("w-48 h-48 sm:w-64 sm:h-64", "rounded-[2rem]")}
                </div>
              </div>
            </section>
          )}

          {renderSections()}

          <footer className="pt-8 text-center text-xs" style={{ borderTop: `1px solid ${cfg.cardBorder}`, color: cfg.textMuted }}>
            © {new Date().getFullYear()} {userDetails?.fullname}. {content?.allRightsReserved}
          </footer>
        </main>
      )}

      {/* Scroll To Top */}
      <button
        onClick={scrollToTop}
        style={accentBtnStyle}
        className={`fixed bottom-6 right-6 z-40 p-3 rounded-full shadow-2xl transition-all duration-300 ${
          showScrollTop ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0 pointer-events-none"
        }`}
        aria-label="Scroll to top"
      >
        <ArrowUp size={20} />
      </button>
    </div>
  );
}
