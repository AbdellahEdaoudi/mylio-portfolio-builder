"use client";
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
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
  Globe,
} from "../lucide-react";
import QrcodeProfile from "../portfolio/QrcodeProfile";
import ImageModal from "../portfolio/ImageModal";
import DownloadResume from "../downloadcv/DownloadResume";
import { getTranslation } from "../../translations/portfolio";
import { SIGNATURE_THEME_CONFIGS } from "./signatureThemeConfigs";
import SignatureSections from "./SignatureSections";

export { SIGNATURE_THEME_CONFIGS };

const ALL_FILTER_LABELS = {
  en: "All",
  ar: "الكل",
  fr: "Tout",
  es: "Todo",
  de: "Alle",
  it: "Tutto",
  pt: "Tudo",
  nl: "Alles",
  pl: "Wszystko",
  ru: "Все",
  tr: "Tümü",
  sv: "Alla",
  ja: "すべて",
  ko: "전체",
  zh: "全部",
  hi: "सभी",
  id: "Semua",
  vi: "Tất cả",
};

function getInitials(name) {
  const parts = String(name || "P").trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  return (parts[0] || "P").slice(0, 2).toUpperCase();
}

export default function SignatureThemeEngine({
  themeId = 161,
  userDetails,
  content: propContent,
  t: propT,
}) {
  const cfg = SIGNATURE_THEME_CONFIGS[Number(themeId)] || SIGNATURE_THEME_CONFIGS[161];
  const layout = cfg.layout;

  const [content, setContent] = useState(
    propContent || (typeof propT === "object" ? propT : {})
  );
  const [showQR, setShowQR] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [expandedProjects, setExpandedProjects] = useState({});
  const [activeFilter, setActiveFilter] = useState("all");
  const [activeSection, setActiveSection] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setActiveFilter("all");
  }, [themeId]);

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
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 340);
      const ids = ["services", "experience", "projects", "skills", "education", "certificates", "languages"];
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) current = id;
        }
      }
      if (current) setActiveSection(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [themeId]);

  useEffect(() => {
    if (!isNavOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isNavOpen]);

  const isAr = userDetails?.displayLanguage === "ar";
  const allLabel = content?.all || ALL_FILTER_LABELS[userDetails?.displayLanguage] || "All";
  const isFilterable = layout === "pill-capsules" || layout === "vertical-spine-tabs";
  const isDarkTopNav = layout === "horizon-split" || layout === "ribbon-diagonal";

  const sectionOrder =
    userDetails?.sectionOrder && userDetails.sectionOrder.length > 0
      ? userDetails.sectionOrder
      : ["services", "experience", "projects", "skills", "education", "certificates", "languages"];

  const navMeta = {
    services: { label: content?.services || "Services", icon: Layers, ok: (userDetails?.services?.length || 0) > 0 },
    experience: { label: content?.workExperience || "Experience", icon: Briefcase, ok: (userDetails?.experience?.length || 0) > 0 },
    projects: { label: content?.projects || "Projects", icon: Code2, ok: (userDetails?.projects?.length || 0) > 0 },
    skills: { label: content?.skills || "Skills", icon: Wrench, ok: (userDetails?.skills?.length || 0) > 0 },
    education: { label: content?.education || "Education", icon: GraduationCap, ok: (userDetails?.education?.length || 0) > 0 },
    certificates: { label: content?.certificates || "Certificates", icon: Award, ok: (userDetails?.certificates?.length || 0) > 0 },
    languages: { label: content?.languages || "Languages", icon: LanguagesIcon, ok: (userDetails?.languages?.length || 0) > 0 },
  };

  const activeSections = sectionOrder
    .filter((k) => navMeta[k]?.ok)
    .map((k) => ({ id: k, ...navMeta[k] }));

  const visibleSections =
    isFilterable && activeFilter !== "all"
      ? activeSections.filter((s) => s.id === activeFilter)
      : activeSections;

  const socials = userDetails?.socials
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
      ].filter((s) => s.url)
    : [];

  const scrollTo = (id) => {
    setIsNavOpen(false);
    setActiveSection(id);
    if (isFilterable) {
      setActiveFilter(id);
      if (window.scrollY > 220) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const AvatarImg = ({ className = "", style = {} }) =>
    userDetails?.urlimage ? (
      <Image
        priority
        loading="eager"
        width={640}
        height={640}
        src={userDetails.urlimage}
        alt={userDetails?.fullname || "Profile"}
        className={`object-cover object-[50%_20%] ${className}`}
        style={style}
      />
    ) : (
      <div
        className={`flex items-center justify-center ${className}`}
        style={{ backgroundColor: cfg.surface, color: cfg.textMuted, ...style }}
      >
        <User className="w-12 h-12 opacity-40" />
      </div>
    );

  const SocialStrip = ({ compact = false, center = false, onDark = false, sharp = false }) =>
    socials.length > 0 ? (
      <div className={`flex flex-wrap gap-2 ${center ? "justify-center" : ""}`}>
        {socials.map((item, i) => (
          <a
            key={i}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            title={item.name}
            style={{
              backgroundColor: onDark || !cfg.isLight ? "rgba(255,255,255,0.92)" : "#FFFFFF",
              borderColor: onDark ? "rgba(255,255,255,0.22)" : cfg.cardBorder,
            }}
            className={`${compact ? "w-8 h-8" : "w-9 h-9"} ${sharp ? "rounded-none" : "rounded-full"} border flex items-center justify-center transition-transform hover:-translate-y-0.5`}
          >
            <Image width={16} height={16} src={item.icon} alt={item.name} className="w-4 h-4 object-contain" />
          </a>
        ))}
      </div>
    ) : null;

  const ContactChips = ({ center = false, onDark = false, sharp = false, vertical = false }) => (
    <div className={`${vertical ? "flex flex-col gap-2" : `flex flex-wrap gap-2 ${center ? "justify-center" : ""}`}`}>
      {userDetails?.location && (
        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border ${sharp ? "rounded-none" : "rounded-full"}`}
          style={{
            backgroundColor: onDark ? "rgba(255,255,255,0.10)" : cfg.cardBg,
            borderColor: onDark ? "rgba(255,255,255,0.20)" : cfg.cardBorder,
            color: onDark ? "#F1F5F9" : cfg.textSecondary,
          }}
        >
          <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: onDark ? "#FFFFFF" : cfg.accent }} />
          <span>{userDetails.location}</span>
        </span>
      )}
      {userDetails?.email && (
        <a
          href={`mailto:${userDetails.email}`}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border hover:opacity-85 transition ${sharp ? "rounded-none" : "rounded-full"}`}
          style={{
            backgroundColor: onDark ? "rgba(255,255,255,0.10)" : cfg.cardBg,
            borderColor: onDark ? "rgba(255,255,255,0.20)" : cfg.cardBorder,
            color: onDark ? "#F1F5F9" : cfg.textSecondary,
          }}
        >
          <Mail className="w-3.5 h-3.5 shrink-0" style={{ color: onDark ? "#FFFFFF" : cfg.accent }} />
          <span className="break-all">{userDetails.email}</span>
        </a>
      )}
      {userDetails?.phoneNumber && (
        <a
          href={`tel:${userDetails.phoneNumber}`}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border hover:opacity-85 transition ${sharp ? "rounded-none" : "rounded-full"}`}
          style={{
            backgroundColor: onDark ? "rgba(255,255,255,0.10)" : cfg.cardBg,
            borderColor: onDark ? "rgba(255,255,255,0.20)" : cfg.cardBorder,
            color: onDark ? "#F1F5F9" : cfg.textSecondary,
          }}
        >
          <Phone className="w-3.5 h-3.5 shrink-0" style={{ color: onDark ? "#FFFFFF" : cfg.accent }} />
          <span dir="ltr">{userDetails.phoneNumber}</span>
        </a>
      )}
    </div>
  );

  // Tailored subtle canvas backgrounds per aesthetic
  const rootBgStyle = () => {
    if (layout === "blueprint-cad") {
      return {
        backgroundColor: cfg.bg,
        backgroundImage: `linear-gradient(${cfg.cardBorder} 1px, transparent 1px), linear-gradient(90deg, ${cfg.cardBorder} 1px, transparent 1px), linear-gradient(${cfg.strongBorder} 1px, transparent 1px), linear-gradient(90deg, ${cfg.strongBorder} 1px, transparent 1px)`,
        backgroundSize: "24px 24px, 24px 24px, 120px 120px, 120px 120px",
      };
    }
    if (layout === "polaroid-studio") {
      return {
        backgroundColor: cfg.bg,
        backgroundImage: `radial-gradient(${cfg.strongBorder} 1px, transparent 1px)`,
        backgroundSize: "20px 20px",
      };
    }
    if (layout === "floating-island") {
      return {
        backgroundColor: cfg.bg,
        backgroundImage: `radial-gradient(circle at 15% 12%, ${cfg.accentSoft}, transparent 42%), radial-gradient(circle at 85% 24%, ${cfg.accent}18, transparent 40%)`,
      };
    }
    return { backgroundColor: cfg.bg };
  };

  // ===================== UNIVERSAL STICKY TOP NAVBAR =====================
  const isFloatingHeader = layout === "floating-island" || layout === "pill-capsules";
  const isSharpNav =
    layout === "bauhaus-grid" ||
    layout === "checkerboard-grid" ||
    layout === "blueprint-cad" ||
    layout === "cinematic-letterbox" ||
    layout === "gallery-exhibition";

  const renderNavbar = () => (
    <header
      className={`sticky top-0 z-40 backdrop-blur-xl ${
        isFloatingHeader ? "py-2.5 px-3 sm:px-6" : "border-b"
      }`}
      style={
        isFloatingHeader
          ? { backgroundColor: "transparent" }
          : {
              backgroundColor: isDarkTopNav ? "rgba(11, 17, 32, 0.94)" : cfg.navBg,
              borderColor: isDarkTopNav ? "rgba(255,255,255,0.12)" : cfg.cardBorder,
            }
      }
    >
      <div
        className={`max-w-6xl mx-auto flex items-center justify-between gap-3 ${
          isFloatingHeader ? "px-4 sm:px-5 h-14 rounded-full border shadow-lg" : "px-4 sm:px-6 h-16"
        }`}
        style={
          isFloatingHeader
            ? { backgroundColor: cfg.navBg, borderColor: cfg.cardBorder }
            : {}
        }
      >
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2.5 min-w-0 cursor-pointer"
        >
          <span
            className={`w-2.5 h-2.5 shrink-0 ${isSharpNav ? "rounded-none" : "rounded-full"}`}
            style={{ backgroundColor: isDarkTopNav ? "#FFFFFF" : cfg.accent }}
          />
          <span
            className="font-bold text-sm sm:text-base truncate"
            style={{ color: isDarkTopNav ? "#FFFFFF" : cfg.textPrimary }}
          >
            {userDetails?.fullname || content?.portfolio || "Portfolio"}
          </span>
        </button>

        {activeSections.length > 0 && layout !== "vertical-spine-tabs" && layout !== "browser-os" && (
          <nav
            className={`hidden lg:flex items-center gap-1 p-1 border ${isSharpNav ? "rounded-none" : "rounded-full"}`}
            style={{
              backgroundColor: isDarkTopNav ? "rgba(255,255,255,0.06)" : cfg.surface,
              borderColor: isDarkTopNav ? "rgba(255,255,255,0.14)" : cfg.cardBorder,
            }}
          >
            {activeSections.slice(0, 6).map((sec) => {
              const Icon = sec.icon;
              const isAct = (isFilterable ? activeFilter === sec.id : activeSection === sec.id);
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => scrollTo(sec.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    isSharpNav ? "rounded-none" : "rounded-full"
                  }`}
                  style={
                    isAct
                      ? {
                          backgroundColor: isDarkTopNav ? "#FFFFFF" : cfg.accent,
                          color: isDarkTopNav ? "#0F172A" : cfg.slabText,
                        }
                      : {
                          color: isDarkTopNav ? "#E2E8F0" : cfg.textSecondary,
                        }
                  }
                >
                  <Icon className="w-3.5 h-3.5 shrink-0 opacity-85" />
                  <span>{sec.label}</span>
                </button>
              );
            })}
          </nav>
        )}

        <div className="flex items-center gap-2 shrink-0">
          <DownloadResume
            userDetails={userDetails}
            style={{
              backgroundColor: isDarkTopNav ? "#FFFFFF" : cfg.btnBg,
              color: isDarkTopNav ? "#0F172A" : cfg.btnText,
            }}
            className={`${isSharpNav ? "rounded-none" : "rounded-full"} px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold transition-opacity hover:opacity-90 flex items-center gap-1.5 cursor-pointer`}
          />

          <QrcodeProfile
            userDetails={userDetails}
            isOpen={showQR}
            onClose={() => setShowQR(false)}
            setShowQR={setShowQR}
            content={content}
            accentColor={cfg.accent}
            style={{
              backgroundColor: isDarkTopNav ? "rgba(255,255,255,0.12)" : cfg.accentSoft,
              borderColor: isDarkTopNav ? "rgba(255,255,255,0.24)" : cfg.accentBorder,
              color: isDarkTopNav ? "#FFFFFF" : cfg.accent,
            }}
            className={`size-9 sm:size-10 ${isSharpNav ? "rounded-none" : "rounded-full"} border transition-opacity hover:opacity-80`}
          />

          {activeSections.length > 0 && (
            <button
              type="button"
              onClick={() => setIsNavOpen((v) => !v)}
              aria-label="Menu"
              className={`lg:hidden p-2 ${isSharpNav ? "rounded-none" : "rounded-full"} border cursor-pointer`}
              style={{
                backgroundColor: isDarkTopNav ? "rgba(255,255,255,0.10)" : cfg.surface,
                borderColor: isDarkTopNav ? "rgba(255,255,255,0.20)" : cfg.cardBorder,
                color: isDarkTopNav ? "#FFFFFF" : cfg.textPrimary,
              }}
            >
              {isNavOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          )}
        </div>
      </div>

      {mounted && isNavOpen && activeSections.length > 0 && createPortal(
        <div
          dir={isAr ? "rtl" : "ltr"}
          onClick={() => setIsNavOpen(false)}
          className="fixed inset-0 z-[9998] bg-black/60 backdrop-blur-sm flex justify-end lg:hidden animate-in fade-in duration-150"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-[86%] max-w-xs h-full border-s shadow-2xl flex flex-col overflow-hidden"
            style={{
              backgroundColor: cfg.bg,
              borderColor: cfg.strongBorder,
              color: cfg.textPrimary,
            }}
          >
            {/* Drawer Header with Profile Mini Identity */}
            <div
              className="p-5 border-b flex items-center justify-between gap-3"
              style={{ backgroundColor: cfg.surface, borderColor: cfg.cardBorder }}
            >
              <div className="flex items-center gap-3 min-w-0">
                <AvatarImg
                  className={`w-11 h-11 shrink-0 border-2 ${isSharpNav ? "rounded-none" : "rounded-xl"}`}
                  style={{ borderColor: cfg.accent }}
                />
                <div className="min-w-0">
                  <p className="text-sm font-bold truncate" style={{ color: cfg.textPrimary }}>
                    {userDetails?.fullname}
                  </p>
                  {userDetails?.category && (
                    <p className="text-[11px] font-semibold truncate" style={{ color: cfg.accent }}>
                      {userDetails.category}
                    </p>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsNavOpen(false)}
                aria-label="Close"
                className={`p-2 border shrink-0 cursor-pointer ${isSharpNav ? "rounded-none" : "rounded-full"}`}
                style={{ backgroundColor: cfg.cardBg, borderColor: cfg.cardBorder, color: cfg.textPrimary }}
              >
                <X size={16} />
              </button>
            </div>

            {/* Numbered Creative Navigation Items */}
            <nav className="flex-1 overflow-y-auto p-4 space-y-2">
              {activeSections.map((sec, idx) => {
                const Icon = sec.icon;
                const isAct = isFilterable ? activeFilter === sec.id : activeSection === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => scrollTo(sec.id)}
                    className={`w-full flex items-center justify-between gap-3 px-3.5 py-3 border transition-all cursor-pointer text-start ${
                      isSharpNav ? "rounded-none" : "rounded-2xl"
                    }`}
                    style={
                      isAct
                        ? {
                            backgroundColor: cfg.accentSoft,
                            borderColor: cfg.accent,
                            color: cfg.textPrimary,
                          }
                        : {
                            backgroundColor: cfg.cardBg,
                            borderColor: cfg.cardBorder,
                            color: cfg.textPrimary,
                          }
                    }
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-8 h-8 flex items-center justify-center shrink-0 ${
                          isSharpNav ? "rounded-none" : "rounded-xl"
                        }`}
                        style={
                          isAct
                            ? { backgroundColor: cfg.accent, color: cfg.slabText }
                            : { backgroundColor: cfg.accentSoft, color: cfg.accent }
                        }
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <span className="block text-[10px] font-bold tabular-nums opacity-60">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="block text-sm font-bold truncate">{sec.label}</span>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 shrink-0 opacity-60" style={{ color: cfg.accent }} />
                  </button>
                );
              })}
            </nav>

            {/* Drawer Footer with Socials */}
            {socials.length > 0 && (
              <div className="p-4 border-t" style={{ backgroundColor: cfg.surface, borderColor: cfg.cardBorder }}>
                <SocialStrip compact sharp={isSharpNav} />
              </div>
            )}
          </div>
        </div>,
        document.body
      )}
    </header>
  );

  const sectionsProps = {
    cfg,
    layout,
    visibleSections,
    userDetails,
    content,
    expandedProjects,
    setExpandedProjects,
    setSelectedImage,
  };

  // ===================== 20 COMPLETELY DISTINCT PAGE ARCHITECTURES =====================
  const renderMainBody = () => {
    // 21. BROWSER OS - Framed Desktop Studio Application Window (with Sticky Rail)
    if (layout === "browser-os") {
      return (
        <main className="flex-1 max-w-6xl mx-auto w-full px-3 sm:px-6 py-6 sm:py-10">
          <div
            className="rounded-2xl border shadow-2xl overflow-x-clip"
            style={{ backgroundColor: cfg.cardBg, borderColor: cfg.strongBorder }}
          >
            {/* Window Chrome Toolbar */}
            <div
              dir="ltr"
              className="px-4 py-2.5 border-b rounded-t-2xl flex items-center gap-3"
              style={{ backgroundColor: cfg.surface, borderColor: cfg.cardBorder }}
            >
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                <span className="w-3 h-3 rounded-full bg-[#27C93F]" />
              </div>
              <div
                className="flex-1 max-w-md mx-auto px-3 py-1 rounded-md border text-[11px] font-mono flex items-center gap-2 truncate"
                style={{ backgroundColor: cfg.bg, borderColor: cfg.cardBorder, color: cfg.textMuted }}
              >
                <Globe className="w-3 h-3 shrink-0" style={{ color: cfg.accent }} />
                <span className="truncate">https://{userDetails?.username || "portfolio"}.mylio.site</span>
              </div>
            </div>

            {/* Inner App Workspace Split (Sticky Left Sidebar so user never needs to scroll back up) */}
            <div className="grid lg:grid-cols-12 items-start">
              <aside
                className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-16 lg:self-start lg:max-h-[calc(100vh-4.5rem)] lg:overflow-y-auto theme-scrollbar p-5 sm:p-6 border-b lg:border-b-0 lg:border-e space-y-5 lg:rounded-es-2xl"
                style={{
                  backgroundColor: cfg.surface,
                  borderColor: cfg.cardBorder,
                  "--sb-thumb": `${cfg.accent}55`,
                  "--sb-thumb-hover": `${cfg.accent}99`,
                }}
              >
                <div className="flex items-center gap-3.5">
                  <AvatarImg className="w-16 h-16 rounded-xl border shrink-0" style={{ borderColor: cfg.accentBorder }} />
                  <div className="min-w-0">
                    <h1 className="text-lg font-bold leading-tight truncate" style={{ color: cfg.textPrimary }}>
                      {userDetails?.fullname}
                    </h1>
                    {userDetails?.category && (
                      <p className="text-xs font-semibold mt-0.5 leading-snug" style={{ color: cfg.accent }}>
                        {userDetails.category}
                      </p>
                    )}
                  </div>
                </div>

                {activeSections.length > 0 && (
                  <nav className="hidden lg:flex flex-col gap-1.5 pt-3 border-t" style={{ borderColor: cfg.cardBorder }}>
                    {activeSections.map((sec, idx) => {
                      const Icon = sec.icon;
                      const isAct = activeSection === sec.id || (!activeSection && idx === 0);
                      return (
                        <button
                          key={sec.id}
                          type="button"
                          onClick={() => scrollTo(sec.id)}
                          className="w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold border transition-all text-start cursor-pointer"
                          style={
                            isAct
                              ? {
                                  backgroundColor: cfg.accentSoft,
                                  borderColor: cfg.accent,
                                  color: cfg.textPrimary,
                                }
                              : {
                                  backgroundColor: cfg.cardBg,
                                  borderColor: cfg.cardBorder,
                                  color: cfg.textSecondary,
                                }
                          }
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            <Icon className="w-3.5 h-3.5 shrink-0" style={{ color: cfg.accent }} />
                            <span className="truncate">{sec.label}</span>
                          </span>
                          <span
                            className="w-1.5 h-1.5 rounded-full shrink-0 transition-opacity"
                            style={{ backgroundColor: cfg.accent, opacity: isAct ? 1 : 0 }}
                          />
                        </button>
                      );
                    })}
                  </nav>
                )}

                <div className="pt-3 border-t space-y-3" style={{ borderColor: cfg.cardBorder }}>
                  <ContactChips vertical />
                  <SocialStrip compact />
                </div>
              </aside>

              <div className="lg:col-span-8 xl:col-span-9 p-5 sm:p-8 space-y-8 min-w-0 lg:rounded-ee-2xl" style={{ backgroundColor: cfg.bg }}>
                {userDetails?.about && (
                  <div className="rounded-xl border p-5" style={{ backgroundColor: cfg.cardBg, borderColor: cfg.cardBorder }}>
                    <p className="text-[11px] font-bold uppercase tracking-widest mb-2" style={{ color: cfg.accent }}>
                      {content?.aboutMe || "About"}
                    </p>
                    <p className="text-sm sm:text-base leading-relaxed" style={{ color: cfg.textSecondary }}>
                      {userDetails.about}
                    </p>
                  </div>
                )}
                <SignatureSections {...sectionsProps} narrowColumn={false} />
              </div>
            </div>
          </div>
        </main>
      );
    }

    // 22. ACCORDION INDEX — 4-Column Horizontal Dossier Strip + Pure Ruled Catalogue Rows
    if (layout === "accordion-index") {
      return (
        <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-10 space-y-12">
          <section className="border-y" style={{ borderColor: cfg.strongBorder }}>
            <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x" style={{ borderColor: cfg.cardBorder }}>
              <div className="md:col-span-3 p-5 flex items-center justify-center">
                <AvatarImg className="w-32 h-36 sm:w-36 sm:h-40 rounded-sm border" style={{ borderColor: cfg.cardBorder }} />
              </div>
              <div className="md:col-span-4 p-5 flex flex-col justify-between gap-3">
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] tabular-nums" style={{ color: cfg.accent }}>
                  00 / {content?.portfolio || "Portfolio"}
                </span>
                <div>
                  <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight" style={{ color: cfg.textPrimary }}>
                    {userDetails?.fullname}
                  </h1>
                  {userDetails?.category && (
                    <p className="text-sm font-medium mt-1.5" style={{ color: cfg.textMuted }}>
                      {userDetails.category}
                    </p>
                  )}
                </div>
              </div>
              <div className="md:col-span-5 p-5 flex flex-col justify-between gap-4">
                {userDetails?.about && (
                  <p className="text-xs sm:text-sm leading-relaxed" style={{ color: cfg.textSecondary }}>
                    {userDetails.about}
                  </p>
                )}
                <div className="space-y-2.5">
                  <ContactChips sharp />
                  <SocialStrip compact sharp />
                </div>
              </div>
            </div>
          </section>
          <SignatureSections {...sectionsProps} />
        </main>
      );
    }

    // 23. POLAROID STUDIO — Dot-Matrix Board + Tilted Framed Photo Print
    if (layout === "polaroid-studio") {
      return (
        <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-10 space-y-14">
          <section className="grid md:grid-cols-12 gap-10 items-center">
            <div className="md:col-span-5 flex justify-center">
              <div
                className="w-full max-w-[300px] p-3.5 pb-6 border shadow-2xl transform -rotate-2 hover:rotate-0 transition-transform duration-300"
                style={{
                  backgroundColor: cfg.isLight ? "#FFFFFF" : cfg.cardBg,
                  borderColor: cfg.cardBorder,
                }}
              >
                <div className="relative aspect-[4/4.4] w-full overflow-hidden border" style={{ borderColor: cfg.cardBorder }}>
                  <AvatarImg className="w-full h-full" />
                </div>
                <div className="pt-3.5 px-1 flex items-center justify-between gap-2">
                  <span className="text-xs font-bold truncate" style={{ color: cfg.textPrimary }}>
                    {userDetails?.fullname}
                  </span>
                  {userDetails?.location && (
                    <span className="text-[10px] font-medium truncate" style={{ color: cfg.textMuted }}>
                      {userDetails.location}
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="md:col-span-7 space-y-5 text-center md:text-start">
              {userDetails?.category && (
                <span
                  className="inline-block px-3.5 py-1 text-xs font-bold uppercase tracking-widest border"
                  style={{ backgroundColor: cfg.cardBg, borderColor: cfg.accentBorder, color: cfg.accent }}
                >
                  {userDetails.category}
                </span>
              )}
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight" style={{ color: cfg.textPrimary }}>
                {userDetails?.fullname}
              </h1>
              {userDetails?.about && (
                <p className="text-sm sm:text-base leading-relaxed" style={{ color: cfg.textSecondary }}>
                  {userDetails.about}
                </p>
              )}
              <ContactChips />
              <SocialStrip />
            </div>
          </section>
          <SignatureSections {...sectionsProps} />
        </main>
      );
    }

    // 24. SPLIT MONOLITH — Full-Height Saturated Color-Block Slab (38%) + Crisp Canvas (62%)
    if (layout === "split-monolith") {
      return (
        <main className="flex-1 w-full grid lg:grid-cols-12">
          <aside
            className="lg:col-span-5 xl:col-span-4 p-7 sm:p-10 lg:min-h-[calc(100vh-4rem)]"
            style={{ backgroundColor: cfg.slabBg, color: cfg.slabText }}
          >
            <div
              className="lg:sticky lg:top-20 lg:max-h-[calc(100vh-5.5rem)] lg:overflow-y-auto theme-scrollbar lg:pe-2 space-y-6"
              style={{
                "--sb-thumb": "rgba(255,255,255,0.28)",
                "--sb-thumb-hover": "rgba(255,255,255,0.55)",
              }}
            >
              <div className="flex flex-col items-start gap-5">
                <AvatarImg
                  className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border-4 shadow-xl"
                  style={{ borderColor: "rgba(255,255,255,0.28)" }}
                />
                <div>
                  {userDetails?.category && (
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/75 mb-1.5">
                      {userDetails.category}
                    </p>
                  )}
                  <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight text-white">
                    {userDetails?.fullname}
                  </h1>
                </div>
              </div>
              {userDetails?.about && (
                <p className="text-sm leading-relaxed text-white/85">
                  {userDetails.about}
                </p>
              )}
              <div className="pt-2 border-t border-white/15 space-y-4">
                <ContactChips onDark vertical />
                <SocialStrip onDark compact />
              </div>
            </div>
          </aside>
          <div className="lg:col-span-7 xl:col-span-8 p-6 sm:p-10 lg:p-12 min-w-0">
            <SignatureSections {...sectionsProps} />
          </div>
        </main>
      );
    }

    // 25. KANBAN COLUMNS — Compact Workspace Command Header + Side-by-Side Board Columns
    if (layout === "kanban-columns") {
      return (
        <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-8 space-y-8">
          <section
            className="rounded-2xl border p-5 sm:p-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5"
            style={{ backgroundColor: cfg.cardBg, borderColor: cfg.cardBorder }}
          >
            <div className="flex items-center gap-4 min-w-0">
              <AvatarImg className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-2 shrink-0" style={{ borderColor: cfg.accent }} />
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl sm:text-3xl font-bold tracking-tight" style={{ color: cfg.textPrimary }}>
                    {userDetails?.fullname}
                  </h1>
                  {userDetails?.category && (
                    <span
                      className="text-xs font-bold px-2.5 py-0.5 rounded-md"
                      style={{ backgroundColor: cfg.accentSoft, color: cfg.accent }}
                    >
                      {userDetails.category}
                    </span>
                  )}
                </div>
                {userDetails?.about && (
                  <p className="text-xs sm:text-sm leading-relaxed max-w-2xl" style={{ color: cfg.textSecondary }}>
                    {userDetails.about}
                  </p>
                )}
              </div>
            </div>
            <div className="flex flex-col items-start lg:items-end gap-2.5 shrink-0">
              <ContactChips />
              <SocialStrip compact />
            </div>
          </section>

          <SignatureSections {...sectionsProps} />
        </main>
      );
    }

    // 26. BAUHAUS GRID — Interlocking Primary Geometry Color-Block Poster
    if (layout === "bauhaus-grid") {
      const initials = getInitials(userDetails?.fullname);
      return (
        <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-8 space-y-12">
          <section className="border grid grid-cols-1 md:grid-cols-12" style={{ borderColor: cfg.strongBorder }}>
            {/* Solid Color Geometric Block */}
            <div
              className="md:col-span-2 p-6 flex md:flex-col items-center justify-between border-b md:border-b-0 md:border-e"
              style={{ backgroundColor: cfg.accent, color: cfg.slabText, borderColor: cfg.strongBorder }}
            >
              <span className="text-4xl sm:text-5xl font-bold tracking-tighter">{initials}</span>
              <div className="flex md:flex-col items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-white/90" />
                <span className="w-5 h-5 bg-black/35" />
              </div>
            </div>

            {/* Typographic Statement Block */}
            <div
              className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-5 border-b md:border-b-0 md:border-e"
              style={{ backgroundColor: cfg.cardBg, borderColor: cfg.strongBorder }}
            >
              <div className="space-y-2.5">
                {userDetails?.category && (
                  <p className="text-xs font-bold uppercase tracking-[0.22em]" style={{ color: cfg.accent2 }}>
                    {userDetails.category}
                  </p>
                )}
                <h1 className="text-3xl sm:text-5xl font-bold uppercase tracking-tight leading-[1.05]" style={{ color: cfg.textPrimary }}>
                  {userDetails?.fullname}
                </h1>
              </div>
              {userDetails?.about && (
                <p className="text-sm leading-relaxed" style={{ color: cfg.textSecondary }}>
                  {userDetails.about}
                </p>
              )}
              <div className="space-y-3 pt-2 border-t" style={{ borderColor: cfg.cardBorder }}>
                <ContactChips sharp />
                <SocialStrip compact sharp />
              </div>
            </div>

            {/* Circular Masked Portrait Geometric Cell */}
            <div
              className="md:col-span-4 p-8 flex items-center justify-center relative overflow-hidden"
              style={{ backgroundColor: cfg.surface }}
            >
              <div
                className="w-52 h-52 sm:w-56 sm:h-56 rounded-full p-2 border-2"
                style={{ borderColor: cfg.strongBorder, backgroundColor: cfg.cardBg }}
              >
                <AvatarImg className="w-full h-full rounded-full" />
              </div>
            </div>
          </section>

          <SignatureSections {...sectionsProps} />
        </main>
      );
    }

    // 27. FLOATING ISLAND — Translucent Spatial Glass Islands + Bottom Quick-Jump Dock
    if (layout === "floating-island") {
      return (
        <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 pt-6 pb-24 space-y-10">
          <section
            className="rounded-[36px] border p-6 sm:p-10 backdrop-blur-xl shadow-2xl"
            style={{
              backgroundColor: cfg.isLight ? "rgba(255,255,255,0.82)" : "rgba(255,255,255,0.06)",
              borderColor: cfg.isLight ? "rgba(15,23,42,0.08)" : "rgba(255,255,255,0.14)",
            }}
          >
            <div className="flex flex-col md:flex-row items-center gap-7">
              <div
                className="p-2 rounded-full shrink-0"
                style={{ background: `linear-gradient(135deg, ${cfg.accent}, ${cfg.accent2})` }}
              >
                <AvatarImg
                  className="w-32 h-32 sm:w-40 sm:h-40 rounded-full border-4"
                  style={{ borderColor: cfg.bg }}
                />
              </div>
              <div className="flex-1 text-center md:text-start space-y-3.5">
                {userDetails?.category && (
                  <span
                    className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold"
                    style={{ backgroundColor: cfg.accentSoft, color: cfg.accent }}
                  >
                    {userDetails.category}
                  </span>
                )}
                <h1 className="text-3xl sm:text-5xl font-bold tracking-tight" style={{ color: cfg.textPrimary }}>
                  {userDetails?.fullname}
                </h1>
                {userDetails?.about && (
                  <p className="text-sm sm:text-base leading-relaxed" style={{ color: cfg.textSecondary }}>
                    {userDetails.about}
                  </p>
                )}
                <div className="pt-1 space-y-3">
                  <ContactChips />
                  <SocialStrip compact />
                </div>
              </div>
            </div>
          </section>

          <SignatureSections {...sectionsProps} />

          {/* Floating Desktop Quick-Jump Spatial Dock */}
          {activeSections.length > 1 && (
            <div className="hidden md:flex fixed bottom-5 left-1/2 -translate-x-1/2 z-30">
              <div
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-full border backdrop-blur-xl shadow-2xl"
                style={{ backgroundColor: cfg.navBg, borderColor: cfg.cardBorder }}
              >
                {activeSections.slice(0, 6).map((sec) => {
                  const Icon = sec.icon;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => scrollTo(sec.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold hover:opacity-100 opacity-80 transition cursor-pointer"
                      style={{ color: cfg.textPrimary }}
                    >
                      <Icon className="w-3.5 h-3.5" style={{ color: cfg.accent }} />
                      <span>{sec.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </main>
      );
    }

    // 28. CINEMATIC LETTERBOX — Widescreen 21:9 Cinema Monograph + Viewfinder Crosshairs
    if (layout === "cinematic-letterbox") {
      return (
        <main className="flex-1 w-full pb-16">
          <section className="border-b mb-12" style={{ borderColor: cfg.strongBorder, backgroundColor: cfg.surface }}>
            {/* Top Letterbox Strip */}
            <div
              className="border-b px-4 sm:px-6 py-2 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.22em]"
              style={{ borderColor: cfg.cardBorder, color: cfg.textMuted }}
            >
              <span>01 // {new Date().getFullYear()}</span>
              <span>{userDetails?.category || content?.portfolio || "Portfolio"}</span>
              <span>{userDetails?.location || new Date().getFullYear()}</span>
            </div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 grid md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-7 space-y-5">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-wider leading-[1.06]" style={{ color: cfg.textPrimary }}>
                  {userDetails?.fullname}
                </h1>
                <div className="h-0.5 w-20" style={{ backgroundColor: cfg.accent }} />
                {userDetails?.about && (
                  <p className="text-sm sm:text-base leading-relaxed" style={{ color: cfg.textSecondary }}>
                    {userDetails.about}
                  </p>
                )}
                <ContactChips sharp />
                <SocialStrip compact sharp />
              </div>

              <div className="md:col-span-5 flex justify-center md:justify-end">
                <div className="relative p-3 border w-full max-w-[340px]" style={{ borderColor: cfg.strongBorder, backgroundColor: cfg.bg }}>
                  {/* Viewfinder Crosshairs */}
                  <span className="absolute top-1 start-1.5 text-xs font-mono leading-none" style={{ color: cfg.accent }}>+</span>
                  <span className="absolute top-1 end-1.5 text-xs font-mono leading-none" style={{ color: cfg.accent }}>+</span>
                  <span className="absolute bottom-1 start-1.5 text-xs font-mono leading-none" style={{ color: cfg.accent }}>+</span>
                  <span className="absolute bottom-1 end-1.5 text-xs font-mono leading-none" style={{ color: cfg.accent }}>+</span>
                  <div className="relative aspect-[4/4.3] w-full overflow-hidden">
                    <AvatarImg className="absolute inset-0 w-full h-full" />
                  </div>
                </div>
              </div>
            </div>
          </section>

          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <SignatureSections {...sectionsProps} />
          </div>
        </main>
      );
    }

    // 29. ID PASS — Vertical Executive Credential Card with Lanyard Notch + Spec Feed
    if (layout === "id-pass") {
      return (
        <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-8 sm:py-12 grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Vertical Executive Credential Pass */}
          <aside className="lg:col-span-4 lg:sticky lg:top-20">
            <div
              className="rounded-3xl border shadow-2xl overflow-hidden"
              style={{ backgroundColor: cfg.cardBg, borderColor: cfg.strongBorder }}
            >
              <div
                className="lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto theme-scrollbar"
                style={{
                  "--sb-thumb": `${cfg.accent}55`,
                  "--sb-thumb-hover": `${cfg.accent}99`,
                }}
              >
              {/* Lanyard Slot Top Cap */}
              <div
                className="px-6 pt-4 pb-10 flex flex-col items-center"
                style={{ backgroundColor: cfg.slabBg, color: cfg.slabText }}
              >
                <div className="w-16 h-2.5 rounded-full bg-black/35 border border-white/25" />
              </div>

              <div className="p-6 text-center space-y-4">
                <div className="-mt-12 flex justify-center">
                  <AvatarImg
                    className="w-28 h-28 rounded-2xl border-4 shadow-lg"
                    style={{ borderColor: cfg.cardBg }}
                  />
                </div>
                <div>
                  <h1 className="text-2xl font-bold tracking-tight" style={{ color: cfg.textPrimary }}>
                    {userDetails?.fullname}
                  </h1>
                  {userDetails?.category && (
                    <p className="text-xs font-bold uppercase tracking-wider mt-1" style={{ color: cfg.accent }}>
                      {userDetails.category}
                    </p>
                  )}
                </div>

                {userDetails?.about && (
                  <p className="text-xs leading-relaxed text-start pt-3 border-t" style={{ borderColor: cfg.cardBorder, color: cfg.textSecondary }}>
                    {userDetails.about}
                  </p>
                )}

                <div className="pt-3 border-t text-start space-y-3" style={{ borderColor: cfg.cardBorder }}>
                  <ContactChips vertical />
                  <SocialStrip center compact />
                </div>

                {/* Decorative Pass Barcode Footer */}
                <div className="pt-4 border-t flex items-center justify-between gap-3" style={{ borderColor: cfg.cardBorder }}>
                  <div className="flex items-stretch gap-[2px] h-6 opacity-55">
                    {[2, 1, 3, 1, 2, 2, 1, 3, 1, 2, 1, 3, 2, 1, 2].map((w, i) => (
                      <span
                        key={i}
                        style={{ width: `${w}px`, backgroundColor: cfg.textPrimary }}
                        className="inline-block h-full"
                      />
                    ))}
                  </div>
                  <span className="text-[10px] font-mono uppercase truncate" style={{ color: cfg.textMuted }}>
                    @{userDetails?.username || "member"}
                  </span>
                </div>
              </div>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-8 min-w-0">
            <SignatureSections {...sectionsProps} />
          </div>
        </main>
      );
    }

    // 30. RIBBON DIAGONAL — Sweeping Clipped Diagonal Wedge + Chamfered Octagonal Portrait
    if (layout === "ribbon-diagonal") {
      return (
        <main className="flex-1 w-full pb-16">
          <section className="relative overflow-hidden mb-12">
            <div
              className="w-full pt-10 pb-20 sm:pt-14 sm:pb-24"
              style={{
                background: `linear-gradient(125deg, ${cfg.slabBg} 0%, ${cfg.accent} 100%)`,
                clipPath: "polygon(0 0, 100% 0, 100% 82%, 0 100%)",
              }}
            >
              <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-12 gap-8 items-center text-white">
                <div className="md:col-span-7 space-y-4 text-center md:text-start">
                  {userDetails?.category && (
                    <span className="inline-block px-3 py-1 text-xs font-bold uppercase tracking-widest bg-white/15 border border-white/25 -skew-x-12">
                      <span className="inline-block skew-x-12">{userDetails.category}</span>
                    </span>
                  )}
                  <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">
                    {userDetails?.fullname}
                  </h1>
                  {userDetails?.about && (
                    <p className="text-sm sm:text-base leading-relaxed text-white/90 max-w-xl">
                      {userDetails.about}
                    </p>
                  )}
                  <ContactChips onDark sharp />
                  <SocialStrip onDark compact sharp />
                </div>
                <div className="md:col-span-5 flex justify-center">
                  <div
                    className="w-56 h-60 sm:w-64 sm:h-72 p-1.5 bg-white/25 shadow-2xl"
                    style={{ clipPath: "polygon(12% 0, 100% 0, 100% 88%, 88% 100%, 0 100%, 0 12%)" }}
                  >
                    <AvatarImg
                      className="w-full h-full"
                      style={{ clipPath: "polygon(12% 0, 100% 0, 100% 88%, 88% 100%, 0 100%, 0 12%)" }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <SignatureSections {...sectionsProps} />
          </div>
        </main>
      );
    }

    // 31. NOTEBOOK RULED — Architect's Ruled Ledger with Continuous Vertical Margin Line
    if (layout === "notebook-ruled") {
      return (
        <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 py-10 space-y-12">
          <section
            className="border-y-2 py-8 grid md:grid-cols-12 gap-6 items-center"
            style={{
              borderColor: cfg.strongBorder,
              backgroundImage: `repeating-linear-gradient(transparent, transparent 27px, ${cfg.cardBorder} 28px)`,
            }}
          >
            <div className="md:col-span-3 md:pe-6 flex md:flex-col items-center md:items-start gap-3">
              <AvatarImg className="w-28 h-32 rounded-md border-2 shadow-md" style={{ borderColor: cfg.accent }} />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: cfg.accent }}>
                {content?.portfolio || "Portfolio"} {new Date().getFullYear()}
              </span>
            </div>
            <div className="md:col-span-9 md:ps-7 md:border-s-2 space-y-4" style={{ borderColor: cfg.accent }}>
              <div>
                <h1 className="text-3xl sm:text-5xl font-bold tracking-tight" style={{ color: cfg.textPrimary }}>
                  {userDetails?.fullname}
                </h1>
                {userDetails?.category && (
                  <p className="text-sm sm:text-base font-semibold mt-1" style={{ color: cfg.accent }}>
                    {userDetails.category}
                  </p>
                )}
              </div>
              {userDetails?.about && (
                <p className="text-sm sm:text-base leading-relaxed" style={{ color: cfg.textSecondary }}>
                  {userDetails.about}
                </p>
              )}
              <ContactChips />
              <SocialStrip compact />
            </div>
          </section>

          <SignatureSections {...sectionsProps} />
        </main>
      );
    }

    // 32. MONOGRAM EMBLEM — Oversized User-Initials Ghost Watermark + Oval Portrait + Luxury Frame
    if (layout === "monogram-emblem") {
      const initials = getInitials(userDetails?.fullname);
      return (
        <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 py-8 sm:py-12">
          <div className="border p-2 sm:p-3" style={{ borderColor: cfg.strongBorder }}>
            <div className="border p-6 sm:p-12 space-y-12" style={{ borderColor: cfg.cardBorder, backgroundColor: cfg.cardBg }}>
              <section className="relative overflow-hidden text-center py-6 space-y-5">
                {/* Giant Ghost Monogram Watermark */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute inset-0 flex items-center justify-center text-[150px] sm:text-[230px] font-bold tracking-tighter leading-none opacity-[0.06]"
                  style={{ color: cfg.accent }}
                >
                  {initials}
                </span>

                <div className="relative z-10 flex flex-col items-center space-y-4">
                  <div className="p-2 rounded-full border" style={{ borderColor: cfg.accentBorder }}>
                    <AvatarImg className="w-28 h-36 sm:w-32 sm:h-40 rounded-full" />
                  </div>
                  {userDetails?.category && (
                    <p className="text-xs font-bold uppercase tracking-[0.28em]" style={{ color: cfg.accent }}>
                      {userDetails.category}
                    </p>
                  )}
                  <h1 className="text-3xl sm:text-5xl font-bold tracking-tight" style={{ color: cfg.textPrimary }}>
                    {userDetails?.fullname}
                  </h1>
                  {userDetails?.about && (
                    <p className="text-sm sm:text-base leading-relaxed max-w-2xl mx-auto" style={{ color: cfg.textSecondary }}>
                      {userDetails.about}
                    </p>
                  )}
                  <ContactChips center />
                  <SocialStrip center compact />
                </div>
              </section>

              <SignatureSections {...sectionsProps} />
            </div>
          </div>
        </main>
      );
    }

    // 33. STAGGERED STEPS — Offset Solid Color Backing Block + Hollow Outlined Numerals
    if (layout === "staggered-steps") {
      return (
        <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-10 sm:py-14 space-y-16">
          <section className="grid md:grid-cols-12 gap-10 items-center">
            <div className="md:col-span-5 flex justify-center">
              <div className="relative w-60 h-64 sm:w-64 sm:h-72">
                <div
                  className="absolute inset-0 translate-x-3.5 translate-y-3.5 rounded-2xl"
                  style={{ backgroundColor: cfg.accent }}
                />
                <AvatarImg
                  className="relative z-10 w-full h-full rounded-2xl border-2"
                  style={{ borderColor: cfg.bg }}
                />
              </div>
            </div>
            <div className="md:col-span-7 space-y-4 text-center md:text-start">
              {userDetails?.category && (
                <span className="text-xs font-bold uppercase tracking-[0.24em] block" style={{ color: cfg.accent }}>
                  {userDetails.category}
                </span>
              )}
              <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.04]" style={{ color: cfg.textPrimary }}>
                {userDetails?.fullname}
              </h1>
              {userDetails?.about && (
                <p className="text-sm sm:text-base leading-relaxed max-w-xl" style={{ color: cfg.textSecondary }}>
                  {userDetails.about}
                </p>
              )}
              <ContactChips />
              <SocialStrip compact />
            </div>
          </section>

          <SignatureSections {...sectionsProps} />
        </main>
      );
    }

    // 34. BLUEPRINT CAD — Engineering Drawing Sheet + Structured Technical Title Block
    if (layout === "blueprint-cad") {
      return (
        <main className="flex-1 max-w-6xl mx-auto w-full px-3 sm:px-6 py-8">
          <div className="border-2 p-1.5" style={{ borderColor: cfg.strongBorder, backgroundColor: `${cfg.bg}E6` }}>
            <div className="border p-5 sm:p-8 space-y-10 relative" style={{ borderColor: cfg.cardBorder }}>
              {/* Technical Drawing Header & Title Block */}
              <section className="grid md:grid-cols-12 gap-6 items-stretch">
                <div className="md:col-span-4 border p-3 flex flex-col justify-between gap-2" style={{ borderColor: cfg.strongBorder, backgroundColor: cfg.cardBg }}>
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase tabular-nums" style={{ color: cfg.accent }}>
                    <span>[A-01]</span>
                    <span>{new Date().getFullYear()}</span>
                  </div>
                  <div className="relative aspect-[4/4.3] w-full overflow-hidden border" style={{ borderColor: cfg.cardBorder }}>
                    <AvatarImg className="w-full h-full" />
                  </div>
                </div>

                <div className="md:col-span-8 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <span className="inline-block text-[11px] font-mono px-2 py-0.5 border" style={{ borderColor: cfg.accent, color: cfg.accent }}>
                      [01] {content?.portfolio || "Portfolio"}
                    </span>
                    <h1 className="text-3xl sm:text-5xl font-bold tracking-tight" style={{ color: cfg.textPrimary }}>
                      {userDetails?.fullname}
                    </h1>
                    {userDetails?.about && (
                      <p className="text-sm leading-relaxed" style={{ color: cfg.textSecondary }}>
                        {userDetails.about}
                      </p>
                    )}
                  </div>

                  {/* Authentic CAD Engineering Title Block Table */}
                  <div className="border grid grid-cols-1 sm:grid-cols-3 text-xs" style={{ borderColor: cfg.strongBorder, backgroundColor: cfg.cardBg }}>
                    <div className="p-2.5 border-b sm:border-b-0 sm:border-e flex items-center gap-2 min-w-0" style={{ borderColor: cfg.cardBorder }}>
                      <Briefcase className="w-3.5 h-3.5 shrink-0" style={{ color: cfg.accent }} />
                      <span className="font-bold truncate" style={{ color: cfg.accent }}>{userDetails?.category || content?.portfolio || ""}</span>
                    </div>
                    <div className="p-2.5 border-b sm:border-b-0 sm:border-e flex items-center gap-2 min-w-0" style={{ borderColor: cfg.cardBorder }}>
                      <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: cfg.accent }} />
                      <span className="font-semibold truncate" style={{ color: cfg.textPrimary }}>{userDetails?.location || "-"}</span>
                    </div>
                    <div className="p-2.5 flex items-center justify-between gap-2 min-w-0">
                      {userDetails?.email ? (
                        <a href={`mailto:${userDetails.email}`} className="inline-flex items-center gap-1.5 min-w-0 hover:opacity-80">
                          <Mail className="w-3.5 h-3.5 shrink-0" style={{ color: cfg.accent }} />
                          <span className="font-semibold truncate" style={{ color: cfg.textPrimary }}>{userDetails.email}</span>
                        </a>
                      ) : (
                        <SocialStrip compact sharp />
                      )}
                    </div>
                  </div>
                  {socials.length > 0 && <SocialStrip compact sharp />}
                </div>
              </section>

              <SignatureSections {...sectionsProps} />
            </div>
          </div>
        </main>
      );
    }

    // 35. GALLERY EXHIBITION — Museum Portrait Wall + Solid Tinted Exhibition Plaque
    if (layout === "gallery-exhibition") {
      return (
        <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-10 space-y-14">
          <section className="grid md:grid-cols-12 gap-0 border" style={{ borderColor: cfg.strongBorder }}>
            <div className="md:col-span-5 p-6 sm:p-10 flex items-center justify-center border-b md:border-b-0 md:border-e" style={{ backgroundColor: cfg.cardBg, borderColor: cfg.strongBorder }}>
              <div className="w-full max-w-[270px] space-y-2">
                <AvatarImg className="w-full aspect-[3/4] border" style={{ borderColor: cfg.cardBorder }} />
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em]" style={{ color: cfg.textMuted }}>
                  <span>№ 01</span>
                  <span>{userDetails?.location || new Date().getFullYear()}</span>
                </div>
              </div>
            </div>
            <div className="md:col-span-7 p-7 sm:p-12 flex flex-col justify-between gap-6" style={{ backgroundColor: cfg.surface }}>
              <div className="space-y-4">
                <span className="text-[11px] font-bold uppercase tracking-[0.26em] block" style={{ color: cfg.accent }}>
                  {userDetails?.category || content?.portfolio || "EXHIBITION"}
                </span>
                <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight" style={{ color: cfg.textPrimary }}>
                  {userDetails?.fullname}
                </h1>
                {userDetails?.about && (
                  <p className="text-sm sm:text-base leading-relaxed" style={{ color: cfg.textSecondary }}>
                    {userDetails.about}
                  </p>
                )}
              </div>
              <div className="pt-5 border-t space-y-3" style={{ borderColor: cfg.cardBorder }}>
                <ContactChips sharp />
                <SocialStrip compact sharp />
              </div>
            </div>
          </section>

          <SignatureSections {...sectionsProps} />
        </main>
      );
    }

    // 36. CHECKERBOARD GRID — Seamless 0-Gap 4-Quadrant Interlocking Architectural Grid
    if (layout === "checkerboard-grid") {
      return (
        <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-8 space-y-12">
          <section className="grid grid-cols-1 md:grid-cols-2 border" style={{ borderColor: cfg.strongBorder }}>
            {/* Q1: Giant Name */}
            <div
              className="p-7 sm:p-10 flex flex-col justify-between gap-4 border-b md:border-e"
              style={{ backgroundColor: cfg.cardBg, borderColor: cfg.strongBorder }}
            >
              <span className="text-xs font-bold uppercase tracking-[0.24em]" style={{ color: cfg.accent }}>
                01 / {content?.portfolio || "Portfolio"}
              </span>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.06]" style={{ color: cfg.textPrimary }}>
                {userDetails?.fullname}
              </h1>
            </div>

            {/* Q2: Framed Quadrant Portrait */}
            <div
              className="p-6 sm:p-8 border-b flex items-center justify-center"
              style={{ borderColor: cfg.strongBorder, backgroundColor: cfg.surface }}
            >
              <div className="relative w-56 sm:w-64 aspect-[4/4.3] overflow-hidden border" style={{ borderColor: cfg.strongBorder }}>
                <AvatarImg className="absolute inset-0 w-full h-full" />
              </div>
            </div>

            {/* Q3: Statement & Contact */}
            <div
              className="p-7 sm:p-10 flex flex-col justify-between gap-5 border-b md:border-b-0 md:border-e"
              style={{ backgroundColor: cfg.surface, borderColor: cfg.strongBorder }}
            >
              {userDetails?.about && (
                <p className="text-sm sm:text-base leading-relaxed" style={{ color: cfg.textSecondary }}>
                  {userDetails.about}
                </p>
              )}
              <ContactChips sharp />
            </div>

            {/* Q4: Solid Saturated Accent Slab with Role & Socials */}
            <div
              className="p-7 sm:p-10 flex flex-col justify-between gap-6"
              style={{ backgroundColor: cfg.slabBg, color: cfg.slabText }}
            >
              <div className="space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-white/75">
                  {content?.portfolio || "SPECIALTY"}
                </span>
                <p className="text-2xl sm:text-3xl font-bold text-white leading-snug">
                  {userDetails?.category || userDetails?.fullname}
                </p>
              </div>
              <SocialStrip onDark sharp />
            </div>
          </section>

          <SignatureSections {...sectionsProps} />
        </main>
      );
    }

    // 37. PILL CAPSULES — Giant Stadium-Pill Hero + Soft Borderless Capsules + Interactive Filter
    if (layout === "pill-capsules") {
      return (
        <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 pt-6 pb-16 space-y-8">
          <section
            className="rounded-[40px] sm:rounded-[56px] p-5 sm:p-8 flex flex-col md:flex-row items-center gap-6 sm:gap-8"
            style={{ backgroundColor: cfg.surface }}
          >
            <AvatarImg
              className="w-32 h-32 sm:w-44 sm:h-44 rounded-full shrink-0 border-4 shadow-lg"
              style={{ borderColor: cfg.bg }}
            />
            <div className="flex-1 text-center md:text-start space-y-3.5">
              {userDetails?.category && (
                <span
                  className="inline-block px-4 py-1.5 rounded-full text-xs font-bold"
                  style={{ backgroundColor: cfg.accent, color: cfg.slabText }}
                >
                  {userDetails.category}
                </span>
              )}
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight" style={{ color: cfg.textPrimary }}>
                {userDetails?.fullname}
              </h1>
              {userDetails?.about && (
                <p className="text-sm sm:text-base leading-relaxed max-w-2xl" style={{ color: cfg.textSecondary }}>
                  {userDetails.about}
                </p>
              )}
              <ContactChips />
              <SocialStrip compact />
            </div>
          </section>

          {/* Interactive Stadium Filter Pills */}
          {activeSections.length > 1 && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveFilter("all")}
                style={
                  activeFilter === "all"
                    ? { backgroundColor: cfg.btnBg, color: cfg.btnText }
                    : { backgroundColor: cfg.surface, color: cfg.textSecondary }
                }
                className="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer"
              >
                {allLabel}
              </button>
              {activeSections.map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => setActiveFilter(sec.id)}
                  style={
                    activeFilter === sec.id
                      ? { backgroundColor: cfg.btnBg, color: cfg.btnText }
                      : { backgroundColor: cfg.surface, color: cfg.textSecondary }
                  }
                  className="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer"
                >
                  {sec.label}
                </button>
              ))}
            </div>
          )}

          <SignatureSections {...sectionsProps} />
        </main>
      );
    }

    // 38. VERTICAL SPINE TABS — Interactive Vertical Tab Switcher Rail + Panoramic Stage
    if (layout === "vertical-spine-tabs") {
      return (
        <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-8 grid lg:grid-cols-12 gap-6 items-start">
          {/* Interactive Vertical Spine Rail */}
          <aside
            className="lg:col-span-3 lg:sticky lg:top-20 rounded-2xl shadow-xl overflow-hidden"
            style={{ backgroundColor: cfg.slabBg, color: cfg.slabText }}
          >
            <div
              className="lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto theme-scrollbar p-4 space-y-4"
              style={{
                "--sb-thumb": "rgba(255,255,255,0.28)",
                "--sb-thumb-hover": "rgba(255,255,255,0.55)",
              }}
            >
            <div className="flex items-center gap-3 pb-3 border-b border-white/15">
              <AvatarImg className="w-12 h-12 rounded-xl border border-white/25 shrink-0" />
              <div className="min-w-0">
                <p className="text-sm font-bold text-white truncate">{userDetails?.fullname}</p>
                <p className="text-[11px] text-white/75 truncate">{userDetails?.category}</p>
              </div>
            </div>

            <div className="flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible pb-1 lg:pb-0">
              <button
                type="button"
                onClick={() => setActiveFilter("all")}
                className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold transition flex items-center gap-2.5 shrink-0 cursor-pointer text-start ${
                  activeFilter === "all" ? "bg-white text-slate-900 shadow" : "text-white/80 hover:bg-white/10"
                }`}
              >
                <Layers className="w-3.5 h-3.5 shrink-0" />
                <span>{allLabel}</span>
              </button>
              {activeSections.map((sec) => {
                const Icon = sec.icon;
                const active = activeFilter === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => setActiveFilter(sec.id)}
                    className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold transition flex items-center gap-2.5 shrink-0 cursor-pointer text-start ${
                      active ? "bg-white text-slate-900 shadow" : "text-white/80 hover:bg-white/10"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{sec.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="hidden lg:block pt-3 border-t border-white/15">
              <SocialStrip onDark compact />
            </div>
            </div>
          </aside>

          {/* Main Focused Stage */}
          <div className="lg:col-span-9 min-w-0 space-y-8">
            <section
              className="rounded-2xl border p-6 sm:p-7 space-y-4"
              style={{ backgroundColor: cfg.cardBg, borderColor: cfg.cardBorder }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  {userDetails?.category && (
                    <span className="text-xs font-bold uppercase tracking-wider" style={{ color: cfg.accent }}>
                      {userDetails.category}
                    </span>
                  )}
                  <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mt-0.5" style={{ color: cfg.textPrimary }}>
                    {userDetails?.fullname}
                  </h1>
                </div>
                <div className="lg:hidden">
                  <SocialStrip compact />
                </div>
              </div>
              {userDetails?.about && (
                <p className="text-sm sm:text-base leading-relaxed" style={{ color: cfg.textSecondary }}>
                  {userDetails.about}
                </p>
              )}
              <ContactChips />
            </section>

            <SignatureSections {...sectionsProps} />
          </div>
        </main>
      );
    }

    // 39. LAYERED SHEETS — Stepped 3D Stacked Paper Deck + Protruding Folder Tabs
    if (layout === "layered-sheets") {
      return (
        <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 pt-12 pb-16 space-y-12">
          {/* Stepped 3D Paper Deck Hero */}
          <section className="relative pt-5">
            <div
              className="absolute top-0 inset-x-8 h-10 rounded-t-2xl border"
              style={{ backgroundColor: cfg.surface, borderColor: cfg.cardBorder }}
            />
            <div
              className="absolute top-2.5 inset-x-4 h-10 rounded-t-2xl border"
              style={{ backgroundColor: cfg.accentSoft, borderColor: cfg.accentBorder }}
            />
            <div
              className="relative z-10 rounded-2xl border p-6 sm:p-9 shadow-xl grid md:grid-cols-12 gap-7 items-center"
              style={{ backgroundColor: cfg.cardBg, borderColor: cfg.cardBorder }}
            >
              <div className="md:col-span-4 flex justify-center">
                <AvatarImg
                  className="w-40 h-44 sm:w-48 sm:h-52 rounded-2xl border-2 shadow-md"
                  style={{ borderColor: cfg.accentBorder }}
                />
              </div>
              <div className="md:col-span-8 space-y-3.5 text-center md:text-start">
                {userDetails?.category && (
                  <span
                    className="inline-block px-3 py-1 rounded-lg text-xs font-bold"
                    style={{ backgroundColor: cfg.accentSoft, color: cfg.accent }}
                  >
                    {userDetails.category}
                  </span>
                )}
                <h1 className="text-3xl sm:text-5xl font-bold tracking-tight" style={{ color: cfg.textPrimary }}>
                  {userDetails?.fullname}
                </h1>
                {userDetails?.about && (
                  <p className="text-sm sm:text-base leading-relaxed" style={{ color: cfg.textSecondary }}>
                    {userDetails.about}
                  </p>
                )}
                <ContactChips />
                <SocialStrip compact />
              </div>
            </div>
          </section>

          <SignatureSections {...sectionsProps} />
        </main>
      );
    }

    // 41. BOOK SPREAD - Open Two-Page Editorial Monograph with Center Spine Gutter
    if (layout === "book-spread") {
      return (
        <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-8 sm:py-12 space-y-14">
          <section
            className="rounded-xl border shadow-2xl overflow-hidden grid md:grid-cols-2 relative"
            style={{ backgroundColor: cfg.cardBg, borderColor: cfg.strongBorder }}
          >
            {/* Center Book Spine Shadow on Desktop */}
            <div
              aria-hidden="true"
              className="hidden md:block pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-10 z-20"
              style={{
                background: cfg.isLight
                  ? "linear-gradient(90deg, rgba(15,23,42,0) 0%, rgba(15,23,42,0.09) 48%, rgba(15,23,42,0.14) 50%, rgba(15,23,42,0.09) 52%, rgba(15,23,42,0) 100%)"
                  : "linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.45) 48%, rgba(0,0,0,0.65) 50%, rgba(0,0,0,0.45) 52%, rgba(0,0,0,0) 100%)",
              }}
            />

            {/* Left Page: Full Editorial Portrait + Page Folio Number */}
            <div
              className="p-6 sm:p-10 flex flex-col justify-between gap-5 border-b md:border-b-0 md:border-e"
              style={{ backgroundColor: cfg.surface, borderColor: cfg.cardBorder }}
            >
              <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.22em]" style={{ color: cfg.textMuted }}>
                <span>P.01</span>
                <span>{userDetails?.location || new Date().getFullYear()}</span>
              </div>
              <div className="relative aspect-[4/4.6] w-full max-w-[340px] mx-auto overflow-hidden border shadow-md" style={{ borderColor: cfg.cardBorder }}>
                <AvatarImg className="w-full h-full" />
              </div>
              <div className="flex items-center justify-between text-[11px] font-medium border-t pt-3" style={{ borderColor: cfg.cardBorder, color: cfg.textMuted }}>
                <span className="truncate">{userDetails?.fullname}</span>
                <span className="font-mono">{new Date().getFullYear()}</span>
              </div>
            </div>

            {/* Right Page: Chapter Opening Identity + Statement + Contact */}
            <div className="p-6 sm:p-10 flex flex-col justify-between gap-6">
              <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.22em]" style={{ color: cfg.textMuted }}>
                <span>{content?.portfolio || "Portfolio"}</span>
                <span>P.02</span>
              </div>

              <div className="space-y-4">
                {userDetails?.category && (
                  <p className="text-xs font-bold uppercase tracking-[0.24em]" style={{ color: cfg.accent }}>
                    {userDetails.category}
                  </p>
                )}
                <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.06]" style={{ color: cfg.textPrimary }}>
                  {userDetails?.fullname}
                </h1>
                <div className="w-14 h-0.5" style={{ backgroundColor: cfg.accent }} />
                {userDetails?.about && (
                  <p className="text-sm sm:text-base leading-relaxed" style={{ color: cfg.textSecondary }}>
                    {userDetails.about}
                  </p>
                )}
              </div>

              <div className="pt-4 border-t space-y-3" style={{ borderColor: cfg.cardBorder }}>
                <ContactChips />
                <SocialStrip compact />
              </div>
            </div>
          </section>

          <SignatureSections {...sectionsProps} />
        </main>
      );
    }

    // 42. TRI PILLAR - Three Tall Architectural Vertical Pillars with Center Portrait
    if (layout === "tri-pillar") {
      return (
        <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-8 sm:py-12 space-y-14">
          <section className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
            {/* Pillar 1: Saturated Accent Identity Pillar */}
            <div
              className="md:col-span-4 rounded-[28px] p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-xl"
              style={{ backgroundColor: cfg.slabBg, color: cfg.slabText }}
            >
              <div className="space-y-3">
                {userDetails?.category && (
                  <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold bg-white/15 text-white">
                    {userDetails.category}
                  </span>
                )}
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight text-white">
                  {userDetails?.fullname}
                </h1>
              </div>
              <div className="pt-4 border-t border-white/15">
                <SocialStrip onDark compact />
              </div>
            </div>

            {/* Pillar 2: Center Full-Height Tall Portrait Pillar */}
            <div
              className="md:col-span-4 rounded-[28px] border overflow-hidden relative min-h-[340px] sm:min-h-[380px] shadow-xl"
              style={{ borderColor: cfg.accentBorder, backgroundColor: cfg.surface }}
            >
              <AvatarImg className="absolute inset-0 w-full h-full" />
              {userDetails?.location && (
                <div className="absolute bottom-3 inset-x-3 px-3.5 py-2 rounded-2xl bg-black/55 backdrop-blur-md text-white text-xs font-medium flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{userDetails.location}</span>
                </div>
              )}
            </div>

            {/* Pillar 3: Bio & Direct Contact Pillar */}
            <div
              className="md:col-span-4 rounded-[28px] border p-6 sm:p-8 flex flex-col justify-between gap-6"
              style={{ backgroundColor: cfg.cardBg, borderColor: cfg.cardBorder }}
            >
              <div className="space-y-3">
                <span className="w-8 h-1 rounded-full block" style={{ backgroundColor: cfg.accent }} />
                {userDetails?.about && (
                  <p className="text-sm leading-relaxed" style={{ color: cfg.textSecondary }}>
                    {userDetails.about}
                  </p>
                )}
              </div>
              <div className="pt-4 border-t" style={{ borderColor: cfg.cardBorder }}>
                <ContactChips vertical />
              </div>
            </div>
          </section>

          <SignatureSections {...sectionsProps} />
        </main>
      );
    }

    // 40. HORIZON SPLIT — Dramatic Dark-Upper / Bright-Lower Equator Seam Inversion
    return (
      <main className="flex-1 w-full pb-16">
        <section className="relative mb-12">
          {/* Deep Dark Panoramic Upper Stage */}
          <div className="bg-[#0B1120] text-white pt-10 pb-24 sm:pt-14 sm:pb-28 px-4 sm:px-6 text-center">
            <div className="max-w-3xl mx-auto space-y-3.5">
              {userDetails?.category && (
                <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.24em]" style={{ color: cfg.accent2 }}>
                  {userDetails.category}
                </p>
              )}
              <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white">
                {userDetails?.fullname}
              </h1>
              {userDetails?.about && (
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto">
                  {userDetails.about}
                </p>
              )}
            </div>
          </div>

          {/* Portrait Straddling the Exact Horizontal Equator Seam */}
          <div className="max-w-4xl mx-auto px-4 sm:px-6 -mt-16 sm:-mt-20 relative z-10 flex flex-col items-center gap-5">
            <div
              className="p-2 rounded-3xl shadow-2xl border-2"
              style={{ backgroundColor: cfg.bg, borderColor: cfg.accent }}
            >
              <AvatarImg className="w-32 h-32 sm:w-40 sm:h-40 rounded-2xl" />
            </div>
            <ContactChips center />
            <SocialStrip center compact />
          </div>
        </section>

        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <SignatureSections {...sectionsProps} />
        </div>
      </main>
    );
  };

  return (
    <div
      className="min-h-screen relative overflow-x-clip flex flex-col"
      style={{ color: cfg.textPrimary, ...rootBgStyle() }}
      dir={isAr ? "rtl" : "ltr"}
    >
      <ImageModal
        isOpen={!!selectedImage}
        onClose={() => setSelectedImage(null)}
        imageSrc={selectedImage}
      />

      {renderNavbar()}

      {renderMainBody()}

      {/* Clean Minimal Footer */}
      <footer className="border-t mt-auto" style={{ borderColor: cfg.cardBorder }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-7 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm">
          <p style={{ color: cfg.textMuted }}>
            © {new Date().getFullYear()} {userDetails?.fullname}. {content?.allRightsReserved}
          </p>
          <Link href="https://mylio.site" className="font-medium hover:opacity-80 transition" style={{ color: cfg.accent }}>
            mylio.site
          </Link>
        </div>
      </footer>

      {/* Scroll To Top */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll to top"
        style={{ backgroundColor: cfg.cardBg, borderColor: cfg.cardBorder, color: cfg.textPrimary }}
        className={`fixed bottom-6 end-6 z-40 p-3 rounded-full border shadow-xl transition-all duration-300 cursor-pointer ${
          showScrollTop ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0 pointer-events-none"
        }`}
      >
        <ArrowUp size={20} />
      </button>
    </div>
  );
}
