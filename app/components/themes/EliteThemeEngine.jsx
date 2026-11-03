"use client";
import { useState, useEffect, useRef } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Menu,
  X,
  ArrowUp,
  User,
  Sparkles,
  Languages,
} from "../lucide-react";
import QrcodeProfile from "../portfolio/QrcodeProfile";
import Image from "next/image";
import Link from "next/link";
import { getTranslation } from "../../translations/portfolio";
import ImageModal from "../portfolio/ImageModal";
import DownloadResume from "../downloadcv/DownloadResume";
import { ELITE_THEME_CONFIGS } from "./eliteThemeConfigs";
import { renderEliteSectionBody } from "./eliteSections";

export { ELITE_THEME_CONFIGS };

export default function EliteThemeEngine({
  themeId,
  userDetails,
  content: propContent,
  t: propT,
}) {
  const cfg = ELITE_THEME_CONFIGS[themeId] || ELITE_THEME_CONFIGS[44];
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
  const [selectedImage, setSelectedImage] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [expandedProjects, setExpandedProjects] = useState({});
  const [activeFolderTab, setActiveFolderTab] = useState(null);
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
  const layout = cfg.layout;
  const isBrutal = layout === "brutal-studio";
  const isSwiss = layout === "swiss-poster";
  const isMagazine = layout === "magazine-press";
  const isTabs = layout === "folder-tabs";
  const isResume = layout === "paper-resume";
  const isCover = layout === "cover-card";
  const isArch = layout === "arch-canvas";
  const isChronicle = layout === "center-chronicle";
  const isBanded = layout === "banded-agency";

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const scrollToSection = (id) => {
    setIsMobileMenuOpen(false);
    if (isTabs) {
      setActiveFolderTab(id);
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const toggleProject = (idx) => {
    setExpandedProjects((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const sectionOrder =
    userDetails?.sectionOrder && userDetails.sectionOrder.length > 0
      ? userDetails.sectionOrder
      : [
          "services",
          "experience",
          "skills",
          "projects",
          "education",
          "certificates",
          "languages",
        ];

  const navMap = {
    services: {
      id: "services",
      label: content?.services || "Services",
      condition: userDetails?.services?.length > 0,
    },
    experience: {
      id: "experience",
      label: content?.workExperience || "Experience",
      condition: userDetails?.experience?.length > 0,
    },
    skills: {
      id: "skills",
      label: content?.skills || "Skills",
      condition: userDetails?.skills?.length > 0,
    },
    projects: {
      id: "projects",
      label: content?.projects || "Projects",
      condition: userDetails?.projects?.length > 0,
    },
    education: {
      id: "education",
      label: content?.education || "Education",
      condition: userDetails?.education?.length > 0,
    },
    certificates: {
      id: "certificates",
      label: content?.certificates || "Certificates",
      condition: userDetails?.certificates?.length > 0,
    },
    languages: {
      id: "languages",
      label: content?.languages || "Languages",
      condition: userDetails?.languages?.length > 0,
    },
  };

  const activeNavItems = sectionOrder
    .map((k) => navMap[k])
    .filter((i) => i && i.condition);

  // Default active tab for Folder Tabs workspace
  const currentTabId =
    activeFolderTab && activeNavItems.some((n) => n.id === activeFolderTab)
      ? activeFolderTab
      : activeNavItems[0]?.id || null;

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

  const btnStyle = isBrutal
    ? {
        background: cfg.btnBg,
        color: cfg.btnText,
        border: `2px solid ${cfg.cardBorder}`,
        boxShadow: `3px 3px 0px ${cfg.shadowColor}`,
      }
    : {
        background: cfg.btnBg,
        color: cfg.btnText,
      };

  const cardStyle = isBrutal
    ? {
        background: cfg.cardBg,
        border: `2px solid ${cfg.cardBorder}`,
        boxShadow: `6px 6px 0px ${cfg.shadowColor}`,
      }
    : {
        background: cfg.cardBg,
        border: `1px solid ${cfg.cardBorder}`,
      };

  const surfaceStyle = isBrutal
    ? { background: cfg.surface, border: `2px solid ${cfg.cardBorder}` }
    : { background: cfg.surface, border: `1px solid ${cfg.cardBorder}` };

  const badgeStyle = isBrutal
    ? {
        background: cfg.accent,
        color: cfg.btnText,
        border: `2px solid ${cfg.cardBorder}`,
        boxShadow: `3px 3px 0px ${cfg.shadowColor}`,
      }
    : {
        background: cfg.accentSoft,
        border: `1px solid ${cfg.accentBorder}`,
        color: cfg.accent,
      };

  const smallRadius = isSwiss ? "rounded-none" : isBrutal ? "rounded-lg" : "rounded-xl";

  const renderPhoto = (className = "w-full h-full object-cover") =>
    userDetails?.urlimage ? (
      <Image
        priority
        loading="eager"
        width={600}
        height={600}
        src={userDetails.urlimage}
        alt={userDetails?.fullname || "Profile"}
        className={`${className} object-[50%_20%]`}
      />
    ) : (
      <div
        className="w-full h-full flex items-center justify-center"
        style={{ background: cfg.surface, color: cfg.textMuted }}
      >
        <User size={56} />
      </div>
    );

  const renderSocialLinks = (center = false, compact = false) =>
    socialItems.length > 0 && (
      <div className={`flex flex-wrap gap-2 ${center ? "justify-center" : ""}`}>
        {socialItems.map((item) => (
          <a
            key={item.name}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            style={surfaceStyle}
            className={`inline-flex items-center gap-2 ${
              compact ? "p-2" : "px-3 py-1.5"
            } ${smallRadius} text-xs font-bold transition-transform hover:-translate-y-0.5`}
            title={item.name}
          >
            <Image
              width={16}
              height={16}
              src={item.icon}
              alt={item.name}
              className="w-4 h-4 bg-white rounded-sm p-0.5 shrink-0"
            />
            {!compact && <span style={{ color: cfg.textPrimary }}>{item.name}</span>}
          </a>
        ))}
      </div>
    );

  const renderContactLinks = (center = false) => (
    <div
      className={`flex flex-wrap gap-3 text-xs sm:text-sm ${
        center ? "justify-center" : ""
      }`}
    >
      {userDetails?.location && (
        <span className="inline-flex items-center gap-1.5" style={{ color: cfg.textSecondary }}>
          <MapPin size={14} style={{ color: cfg.accent }} className="shrink-0" />
          <span>{userDetails.location}</span>
        </span>
      )}
      {userDetails?.email && (
        <a
          href={`mailto:${userDetails.email}`}
          className="inline-flex items-center gap-1.5 hover:underline break-all"
          style={{ color: cfg.textSecondary }}
        >
          <Mail size={14} style={{ color: cfg.accent }} className="shrink-0" />
          <span>{userDetails.email}</span>
        </a>
      )}
      {userDetails?.phoneNumber && (
        <a
          href={`tel:${userDetails.phoneNumber}`}
          className="inline-flex items-center gap-1.5 hover:underline"
          style={{ color: cfg.textSecondary }}
        >
          <Phone size={14} style={{ color: cfg.accent }} className="shrink-0" />
          <span>{userDetails.phoneNumber}</span>
        </a>
      )}
    </div>
  );

  const renderSection = (key) =>
    renderEliteSectionBody({
      key,
      cfg,
      userDetails,
      content,
      expandedProjects,
      toggleProject,
      setSelectedImage,
    });

  // =========================================================================
  // STICKY TOP HEADER — UNIQUE VISUAL TREATMENT PER ARCHITECTURE
  // =========================================================================
  const renderStickyHeader = () => (
    <header
      className="sticky top-0 z-50 backdrop-blur-xl"
      style={{
        backgroundColor: isBrutal
          ? cfg.bg
          : isMagazine
          ? cfg.bg
          : cfg.isLight
          ? `${cfg.bg}F0`
          : `${cfg.bg}E6`,
        borderBottom: isBrutal
          ? `2px solid ${cfg.cardBorder}`
          : isMagazine
          ? `4px double ${cfg.cardBorder}`
          : `1px solid ${cfg.cardBorder}`,
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          {isSwiss ? (
            <span className="w-3.5 h-3.5 shrink-0" style={{ background: cfg.accent }} />
          ) : isBrutal ? (
            <span
              className="px-2 py-0.5 rounded-md text-xs font-extrabold shrink-0"
              style={{
                background: cfg.accent,
                color: cfg.btnText,
                border: `2px solid ${cfg.cardBorder}`,
              }}
            >
              ★
            </span>
          ) : (
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ background: cfg.accent }}
            />
          )}
          <Link
            href="https://mylio.site"
            className={`font-extrabold truncate ${
              isMagazine
                ? "uppercase tracking-[0.2em] text-sm sm:text-base"
                : "tracking-tight text-base sm:text-lg"
            }`}
            style={{ color: cfg.textPrimary }}
          >
            {content?.portfolio || "Portfolio"}
          </Link>
        </div>

        {/* Hide top nav links on Folder Tabs & Arch Canvas (they have dedicated tab/dock nav) */}
        {!isTabs && !isArch && (
          <nav className="hidden md:flex items-center gap-5 text-sm font-semibold">
            {activeNavItems.slice(0, 6).map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="transition hover:opacity-100 opacity-75 whitespace-nowrap"
                style={{ color: cfg.textPrimary }}
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-2 shrink-0">
          <DownloadResume
            userDetails={userDetails}
            className={`px-3 py-2 sm:px-4 ${smallRadius} font-bold text-xs sm:text-sm transition flex items-center gap-1.5`}
            style={btnStyle}
          />
          <div
            onClick={() => setShowQR(true)}
            style={{ ...surfaceStyle, color: cfg.accent }}
            className={`p-1 ${smallRadius} cursor-pointer flex items-center justify-center`}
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
              className={`md:hidden p-2 ${smallRadius}`}
            >
              {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          )}
        </div>
      </div>

      {isMobileMenuOpen && (
        <div
          ref={mobileMenuRef}
          className="md:hidden px-4 py-3 space-y-1 text-sm font-semibold"
          style={{
            backgroundColor: cfg.bg,
            borderTop: `1px solid ${cfg.cardBorder}`,
          }}
        >
          {activeNavItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`block w-full text-start px-3 py-2.5 ${smallRadius}`}
              style={{ color: cfg.textPrimary }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );

  // =========================================================================
  // 10 COMPLETELY DISTINCT FULL-PAGE ARCHITECTURES
  // =========================================================================
  const renderPageBody = () => {
    // -----------------------------------------------------------------------
    // 11. SPLIT STAGE — Full-Bleed 50/50 Portrait Half + Minimal Editorial Tables
    // -----------------------------------------------------------------------
    if (layout === "split-stage") {
      return (
        <div>
          {/* 50/50 Full-Bleed Split Hero */}
          <section
            className="grid grid-cols-1 lg:grid-cols-2 border-b"
            style={{ borderColor: cfg.cardBorder }}
          >
            {/* Left 50%: Full-Bleed Portrait Stage with Bottom Overlay Identity */}
            <div className="relative min-h-[380px] sm:min-h-[480px] lg:min-h-[580px] overflow-hidden bg-black">
              {renderPhoto("w-full h-full object-cover")}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
              <div className="absolute bottom-6 sm:bottom-10 inset-x-6 sm:inset-x-10 text-white space-y-2">
                {userDetails?.category && (
                  <span
                    className="inline-block px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider"
                    style={{ background: cfg.accent, color: cfg.btnText }}
                  >
                    {userDetails.category}
                  </span>
                )}
                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-white">
                  {userDetails?.fullname}
                </h1>
                {userDetails?.location && (
                  <p className="text-xs sm:text-sm text-white/80 inline-flex items-center gap-1.5">
                    <MapPin size={14} style={{ color: cfg.accent }} />
                    {userDetails.location}
                  </p>
                )}
              </div>
            </div>

            {/* Right 50%: Spacious Solid Editorial Bio + Contact Table */}
            <div
              className="p-6 sm:p-12 lg:p-16 flex flex-col justify-between gap-8"
              style={{ background: cfg.bandBg }}
            >
              <div className="space-y-6">
                <div
                  className="w-12 h-1"
                  style={{ background: cfg.accent }}
                />
                {userDetails?.about && (
                  <p
                    className="text-base sm:text-xl leading-relaxed font-medium"
                    style={{ color: cfg.textPrimary }}
                  >
                    {userDetails.about}
                  </p>
                )}
              </div>

              <div className="space-y-5">
                <div
                  className="divide-y border-y text-sm"
                  style={{ borderColor: cfg.cardBorder }}
                >
                  {userDetails?.email && (
                    <a
                      href={`mailto:${userDetails.email}`}
                      className="py-3 flex items-center justify-between gap-4 hover:opacity-80"
                    >
                      <span style={{ color: cfg.textMuted }}>Email</span>
                      <span className="font-bold truncate" style={{ color: cfg.textPrimary }}>
                        {userDetails.email}
                      </span>
                    </a>
                  )}
                  {userDetails?.phoneNumber && (
                    <a
                      href={`tel:${userDetails.phoneNumber}`}
                      className="py-3 flex items-center justify-between gap-4 hover:opacity-80"
                    >
                      <span style={{ color: cfg.textMuted }}>{content?.phone || "Phone"}</span>
                      <span className="font-bold" style={{ color: cfg.textPrimary }}>
                        {userDetails.phoneNumber}
                      </span>
                    </a>
                  )}
                </div>
                {renderSocialLinks()}
              </div>
            </div>
          </section>

          {/* Editorial Sections */}
          <main className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-16">
            {activeNavItems.map((nav, idx) => (
              <section id={nav.id} key={nav.id} className="scroll-mt-24 space-y-6">
                <div className="flex items-baseline gap-4">
                  <span
                    className="text-sm font-extrabold tracking-[0.2em]"
                    style={{ color: cfg.accent }}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h2
                    className="text-2xl sm:text-3xl font-extrabold tracking-tight"
                    style={{ color: cfg.textPrimary }}
                  >
                    {nav.label}
                  </h2>
                </div>
                {renderSection(nav.id)}
              </section>
            ))}
          </main>
        </div>
      );
    }

    // -----------------------------------------------------------------------
    // 12. SWISS POSTER — Giant 100%-Width Poster Headline + 3-Col Sharp Grid
    // -----------------------------------------------------------------------
    if (isSwiss) {
      return (
        <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12">
          {/* Poster Box */}
          <section className="border-2" style={{ borderColor: cfg.cardBorder, background: cfg.cardBg }}>
            {/* Giant Full-Width Poster Title */}
            <div
              className="p-6 sm:p-10 border-b-2"
              style={{ borderColor: cfg.cardBorder }}
            >
              {userDetails?.category && (
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-3 h-3" style={{ background: cfg.accent }} />
                  <span
                    className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.22em]"
                    style={{ color: cfg.accent }}
                  >
                    {userDetails.category}
                  </span>
                </div>
              )}
              <h1
                className="text-4xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-tight leading-[0.98]"
                style={{ color: cfg.textPrimary }}
              >
                {userDetails?.fullname}
              </h1>
            </div>

            {/* 3-Column Poster Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div
                className="md:col-span-4 border-b md:border-b-0 md:border-e aspect-square overflow-hidden"
                style={{ borderColor: cfg.cardBorder }}
              >
                {renderPhoto("w-full h-full object-cover")}
              </div>
              <div
                className="md:col-span-5 p-6 sm:p-8 border-b md:border-b-0 md:border-e flex flex-col justify-between gap-4"
                style={{ borderColor: cfg.cardBorder }}
              >
                <p
                  className="text-sm sm:text-base leading-relaxed font-medium"
                  style={{ color: cfg.textSecondary }}
                >
                  {userDetails?.about}
                </p>
                {renderSocialLinks(false, true)}
              </div>
              <div
                className="md:col-span-3 p-6 flex flex-col justify-between gap-4 text-xs"
                style={{ background: cfg.surface }}
              >
                <div className="space-y-3">
                  {userDetails?.location && (
                    <div>
                      <div className="font-extrabold uppercase tracking-widest mb-0.5" style={{ color: cfg.accent }}>
                        {content?.location || "Location"}
                      </div>
                      <div className="font-semibold">{userDetails.location}</div>
                    </div>
                  )}
                  {userDetails?.email && (
                    <div>
                      <div className="font-extrabold uppercase tracking-widest mb-0.5" style={{ color: cfg.accent }}>
                        Email
                      </div>
                      <a href={`mailto:${userDetails.email}`} className="font-semibold break-all hover:underline">
                        {userDetails.email}
                      </a>
                    </div>
                  )}
                  {userDetails?.phoneNumber && (
                    <div>
                      <div className="font-extrabold uppercase tracking-widest mb-0.5" style={{ color: cfg.accent }}>
                        {content?.phone || "Phone"}
                      </div>
                      <a href={`tel:${userDetails.phoneNumber}`} className="font-semibold hover:underline">
                        {userDetails.phoneNumber}
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Swiss 12-Col Spec Sections */}
          {activeNavItems.map((nav, idx) => (
            <section
              id={nav.id}
              key={nav.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-8 border-t-2 scroll-mt-24"
              style={{ borderColor: cfg.cardBorder }}
            >
              <div className="lg:col-span-3">
                <span
                  className="inline-block px-2 py-0.5 text-xs font-extrabold mb-2"
                  style={{ background: cfg.accent, color: cfg.btnText }}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h2
                  className="text-2xl font-extrabold uppercase tracking-tight"
                  style={{ color: cfg.textPrimary }}
                >
                  {nav.label}
                </h2>
              </div>
              <div className="lg:col-span-9">{renderSection(nav.id)}</div>
            </section>
          ))}
        </main>
      );
    }

    // -----------------------------------------------------------------------
    // 13. BRUTAL STUDIO — Color-Blocked Hero Banner + Tilted Polaroid Cards
    // -----------------------------------------------------------------------
    if (isBrutal) {
      return (
        <div>
          {/* Bold Color-Blocked Top Banner */}
          <section
            className="border-b-2 py-10 sm:py-14 px-4 sm:px-6"
            style={{ background: cfg.bandBg, borderColor: cfg.cardBorder }}
          >
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Tilted Polaroid Portrait Card */}
              <div className="lg:col-span-4 flex justify-center">
                <div
                  className="p-3 pb-7 rounded-2xl -rotate-2 hover:rotate-0 transition-transform duration-300 w-64 sm:w-72"
                  style={cardStyle}
                >
                  <div
                    className="aspect-square rounded-xl overflow-hidden border-2"
                    style={{ borderColor: cfg.cardBorder }}
                  >
                    {renderPhoto("w-full h-full object-cover")}
                  </div>
                  <div
                    className="mt-3 text-center text-xs font-extrabold uppercase tracking-wider truncate"
                    style={{ color: cfg.textPrimary }}
                  >
                    {userDetails?.category || userDetails?.fullname}
                  </div>
                </div>
              </div>

              {/* Bold Bio Sticker Card */}
              <div
                style={cardStyle}
                className="lg:col-span-8 rounded-2xl p-6 sm:p-10 space-y-5"
              >
                {userDetails?.category && (
                  <span
                    style={badgeStyle}
                    className="inline-block px-4 py-1.5 rounded-lg text-xs sm:text-sm font-extrabold uppercase"
                  >
                    {userDetails.category}
                  </span>
                )}
                <h1
                  className="text-3xl sm:text-5xl font-extrabold tracking-tight"
                  style={{ color: cfg.textPrimary }}
                >
                  {userDetails?.fullname}
                </h1>
                {userDetails?.about && (
                  <p
                    className="text-sm sm:text-base font-medium leading-relaxed"
                    style={{ color: cfg.textSecondary }}
                  >
                    {userDetails.about}
                  </p>
                )}
                {renderContactLinks()}
                {renderSocialLinks()}
              </div>
            </div>
          </section>

          <main className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-14">
            {activeNavItems.map((nav, idx) => (
              <section id={nav.id} key={nav.id} className="scroll-mt-24 space-y-5">
                <div className="inline-flex items-center gap-3">
                  <span
                    style={badgeStyle}
                    className="px-3 py-1 rounded-lg text-xs font-extrabold"
                  >
                    0{idx + 1}
                  </span>
                  <h2
                    className="text-2xl sm:text-3xl font-extrabold"
                    style={{ color: cfg.textPrimary }}
                  >
                    {nav.label}
                  </h2>
                </div>
                {renderSection(nav.id)}
              </section>
            ))}
          </main>
        </div>
      );
    }

    // -----------------------------------------------------------------------
    // 14. MAGAZINE PRESS — Newspaper Masthead + 3-Column Feature Spread
    // -----------------------------------------------------------------------
    if (isMagazine) {
      return (
        <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-14">
          {/* Newspaper Masthead */}
          <section className="space-y-8">
            <div
              className="text-center py-6 border-y-4"
              style={{
                borderColor: cfg.cardBorder,
                borderStyle: "double",
              }}
            >
              <div
                className="flex flex-wrap justify-center items-center gap-4 text-xs font-bold uppercase tracking-[0.25em] mb-3"
                style={{ color: cfg.accent }}
              >
                {userDetails?.category && <span>{userDetails.category}</span>}
                {userDetails?.category && userDetails?.location && <span>•</span>}
                {userDetails?.location && <span>{userDetails.location}</span>}
              </div>
              <h1
                className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-none"
                style={{ color: cfg.textPrimary }}
              >
                {userDetails?.fullname}
              </h1>
            </div>

            {/* 3-Column Magazine Feature Spread */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-4">
                {userDetails?.about && (
                  <p
                    className="text-base sm:text-lg leading-relaxed"
                    style={{ color: cfg.textSecondary }}
                  >
                    {userDetails.about}
                  </p>
                )}
              </div>

              <div className="lg:col-span-4">
                <div
                  className="p-2 border"
                  style={{ borderColor: cfg.cardBorder, background: cfg.cardBg }}
                >
                  <div className="aspect-[4/5] overflow-hidden">
                    {renderPhoto("w-full h-full object-cover")}
                  </div>
                </div>
              </div>

              <div
                className="lg:col-span-3 p-5 border space-y-5"
                style={{ borderColor: cfg.cardBorder, background: cfg.bandBg }}
              >
                <div className="space-y-3 text-xs sm:text-sm">
                  {userDetails?.email && (
                    <div className="pb-2.5 border-b" style={{ borderColor: cfg.cardBorder }}>
                      <div className="text-[11px] uppercase tracking-widest font-bold mb-1" style={{ color: cfg.accent }}>
                        Email
                      </div>
                      <a href={`mailto:${userDetails.email}`} className="break-all font-semibold hover:underline">
                        {userDetails.email}
                      </a>
                    </div>
                  )}
                  {userDetails?.phoneNumber && (
                    <div className="pb-2.5 border-b" style={{ borderColor: cfg.cardBorder }}>
                      <div className="text-[11px] uppercase tracking-widest font-bold mb-1" style={{ color: cfg.accent }}>
                        {content?.phone || "Phone"}
                      </div>
                      <a href={`tel:${userDetails.phoneNumber}`} className="font-semibold hover:underline">
                        {userDetails.phoneNumber}
                      </a>
                    </div>
                  )}
                  {userDetails?.location && (
                    <div>
                      <div className="text-[11px] uppercase tracking-widest font-bold mb-1" style={{ color: cfg.accent }}>
                        {content?.location || "Location"}
                      </div>
                      <div className="font-semibold">{userDetails.location}</div>
                    </div>
                  )}
                </div>
                {renderSocialLinks(false, true)}
              </div>
            </div>
          </section>

          {/* Magazine Editorial Sections */}
          {activeNavItems.map((nav, idx) => (
            <section id={nav.id} key={nav.id} className="scroll-mt-24 space-y-6">
              <div
                className="flex items-center justify-between pb-3 border-b-2"
                style={{ borderColor: cfg.cardBorder }}
              >
                <h2
                  className="text-2xl sm:text-3xl font-extrabold tracking-tight"
                  style={{ color: cfg.textPrimary }}
                >
                  {nav.label}
                </h2>
                <span
                  className="text-xs font-bold tracking-[0.25em]"
                  style={{ color: cfg.accent }}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>
              {renderSection(nav.id)}
            </section>
          ))}
        </main>
      );
    }

    // -----------------------------------------------------------------------
    // 15. FOLDER TABS — Interactive App Workspace with Clickable Folder Tabs
    // -----------------------------------------------------------------------
    if (isTabs) {
      return (
        <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
          {/* Compact Elevated Profile Dock */}
          <section
            style={cardStyle}
            className="rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center md:items-start gap-6 shadow-xl"
          >
            <div
              className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden shrink-0"
              style={{ border: `3px solid ${cfg.accent}` }}
            >
              {renderPhoto("w-full h-full object-cover")}
            </div>
            <div className="flex-1 text-center md:text-start space-y-3">
              <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-3">
                <h1
                  className="text-2xl sm:text-4xl font-extrabold tracking-tight"
                  style={{ color: cfg.textPrimary }}
                >
                  {userDetails?.fullname}
                </h1>
                {userDetails?.category && (
                  <span
                    style={badgeStyle}
                    className="inline-block px-3 py-1 rounded-full text-xs font-bold self-center md:self-auto"
                  >
                    {userDetails.category}
                  </span>
                )}
              </div>
              {userDetails?.about && (
                <p
                  className="text-sm sm:text-base leading-relaxed"
                  style={{ color: cfg.textSecondary }}
                >
                  {userDetails.about}
                </p>
              )}
              <div className="pt-1 space-y-2.5">
                {renderContactLinks()}
                {renderSocialLinks()}
              </div>
            </div>
          </section>

          {/* Interactive Folder Tab Strip + Active Workspace Panel */}
          {activeNavItems.length > 0 && (
            <section>
              {/* Tab Headers */}
              <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-2">
                {activeNavItems.map((nav) => {
                  const isActive = currentTabId === nav.id;
                  return (
                    <button
                      key={nav.id}
                      type="button"
                      onClick={() => setActiveFolderTab(nav.id)}
                      style={
                        isActive
                          ? { background: cfg.btnBg, color: cfg.btnText }
                          : {
                              background: cfg.cardBg,
                              border: `1px solid ${cfg.cardBorder}`,
                              color: cfg.textSecondary,
                            }
                      }
                      className="px-4 sm:px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all shrink-0 shadow-sm"
                    >
                      {nav.label}
                    </button>
                  );
                })}
              </div>

              {/* Active Folder Workspace Sheet */}
              <div
                style={cardStyle}
                className="rounded-3xl p-5 sm:p-8 mt-2 min-h-[340px] shadow-xl"
              >
                {currentTabId && (
                  <div className="space-y-6">
                    <div className="flex items-center gap-3">
                      <Sparkles size={18} style={{ color: cfg.accent }} />
                      <h2
                        className="text-xl sm:text-2xl font-extrabold"
                        style={{ color: cfg.textPrimary }}
                      >
                        {navMap[currentTabId]?.label}
                      </h2>
                    </div>
                    {renderSection(currentTabId)}
                  </div>
                )}
              </div>
            </section>
          )}
        </main>
      );
    }

    // -----------------------------------------------------------------------
    // 16. PAPER RESUME — Floating Luxury A4 Executive CV Sheet (2-Col Rail)
    // -----------------------------------------------------------------------
    if (isResume) {
      const mainKeys = sectionOrder.filter((k) =>
        ["experience", "projects", "education", "services", "certificates"].includes(k)
      );
      return (
        <main className="max-w-5xl mx-auto px-3 sm:px-6 py-8 sm:py-12">
          {/* Physical Floating A4 Sheet */}
          <div
            style={{
              background: cfg.cardBg,
              border: `1px solid ${cfg.cardBorder}`,
            }}
            className="rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12"
          >
            {/* Dark Colored Left Executive Rail (4 cols) */}
            <aside
              className="lg:col-span-4 p-6 sm:p-8 space-y-7"
              style={{ background: cfg.railBg, color: cfg.railText }}
            >
              <div className="flex flex-col items-center text-center gap-4">
                <div className="w-36 h-36 rounded-2xl overflow-hidden border-2 border-white/25 shadow-xl">
                  {renderPhoto("w-full h-full object-cover")}
                </div>
                <div>
                  <h1 className="text-2xl font-extrabold text-white leading-tight">
                    {userDetails?.fullname}
                  </h1>
                  {userDetails?.category && (
                    <p
                      className="text-sm font-semibold mt-1"
                      style={{ color: cfg.railMuted }}
                    >
                      {userDetails.category}
                    </p>
                  )}
                </div>
              </div>

              {/* Contact info inside dark rail */}
              <div className="space-y-3 pt-5 border-t border-white/15 text-xs sm:text-sm">
                {userDetails?.location && (
                  <div className="flex items-center gap-2.5">
                    <MapPin size={15} style={{ color: cfg.accent2 }} className="shrink-0" />
                    <span>{userDetails.location}</span>
                  </div>
                )}
                {userDetails?.email && (
                  <a href={`mailto:${userDetails.email}`} className="flex items-center gap-2.5 break-all hover:underline">
                    <Mail size={15} style={{ color: cfg.accent2 }} className="shrink-0" />
                    <span>{userDetails.email}</span>
                  </a>
                )}
                {userDetails?.phoneNumber && (
                  <a href={`tel:${userDetails.phoneNumber}`} className="flex items-center gap-2.5 hover:underline">
                    <Phone size={15} style={{ color: cfg.accent2 }} className="shrink-0" />
                    <span>{userDetails.phoneNumber}</span>
                  </a>
                )}
              </div>

              {/* Skills inside dark rail */}
              {userDetails?.skills?.length > 0 && (
                <div id="skills" className="space-y-3 pt-5 border-t border-white/15 scroll-mt-24">
                  <h2 className="text-xs font-extrabold uppercase tracking-[0.2em]" style={{ color: cfg.railMuted }}>
                    {content?.skills || "Skills"}
                  </h2>
                  <div className="flex flex-wrap gap-1.5">
                    {userDetails.skills.map((sk, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded-md text-xs font-semibold bg-white/10 text-white border border-white/15"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Languages inside dark rail */}
              {userDetails?.languages?.length > 0 && (
                <div id="languages" className="space-y-3 pt-5 border-t border-white/15 scroll-mt-24">
                  <h2 className="text-xs font-extrabold uppercase tracking-[0.2em]" style={{ color: cfg.railMuted }}>
                    {content?.languages || "Languages"}
                  </h2>
                  <div className="space-y-1.5 text-sm">
                    {userDetails.languages.map((langItem, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <Languages size={14} style={{ color: cfg.accent2 }} />
                        <span>{langItem}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Socials inside dark rail */}
              {socialItems.length > 0 && (
                <div className="pt-5 border-t border-white/15 flex flex-wrap gap-2">
                  {socialItems.map((item) => (
                    <a
                      key={item.name}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition"
                      title={item.name}
                    >
                      <Image
                        width={16}
                        height={16}
                        src={item.icon}
                        alt={item.name}
                        className="w-4 h-4 bg-white rounded-sm p-0.5"
                      />
                    </a>
                  ))}
                </div>
              )}
            </aside>

            {/* Clean White/Card Right Main CV Body (8 cols) */}
            <div className="lg:col-span-8 p-6 sm:p-10 space-y-10">
              {userDetails?.about && (
                <section className="space-y-3 pb-6 border-b" style={{ borderColor: cfg.cardBorder }}>
                  <h2
                    className="text-xs font-extrabold uppercase tracking-[0.22em]"
                    style={{ color: cfg.accent }}
                  >
                    {content?.aboutMe || "About"}
                  </h2>
                  <p
                    className="text-sm sm:text-base leading-relaxed"
                    style={{ color: cfg.textSecondary }}
                  >
                    {userDetails.about}
                  </p>
                </section>
              )}

              {mainKeys.map((k) => {
                const nav = navMap[k];
                if (!nav || !nav.condition) return null;
                return (
                  <section id={nav.id} key={nav.id} className="scroll-mt-24 space-y-4">
                    <h2
                      className="text-xs font-extrabold uppercase tracking-[0.22em] pb-2 border-b-2 inline-block"
                      style={{ color: cfg.accent, borderColor: cfg.accent }}
                    >
                      {nav.label}
                    </h2>
                    {renderSection(nav.id)}
                  </section>
                );
              })}
            </div>
          </div>
        </main>
      );
    }

    // -----------------------------------------------------------------------
    // 17. COVER CARD — Full-Bleed Patterned Cover Banner + Overlapping Avatar
    // -----------------------------------------------------------------------
    if (isCover) {
      return (
        <div>
          {/* Full-Bleed Cover Photo Banner */}
          <div
            className="h-48 sm:h-64 w-full relative overflow-hidden"
            style={{ background: cfg.coverBg }}
          >
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 2px 2px, #ffffff 1px, transparent 0)",
                backgroundSize: "24px 24px",
              }}
            />
          </div>

          <main className="max-w-5xl mx-auto px-4 sm:px-6 -mt-24 sm:-mt-28 pb-16 space-y-12 relative z-10">
            {/* Centered Floating Profile Card with Half-Popping Avatar */}
            <section
              style={cardStyle}
              className="rounded-3xl px-6 sm:px-10 pb-8 pt-4 text-center shadow-2xl flex flex-col items-center gap-4"
            >
              <div
                className="w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden -mt-20 sm:-mt-24 shadow-2xl"
                style={{
                  border: `5px solid ${cfg.cardBg}`,
                  boxShadow: `0 0 0 3px ${cfg.accent}`,
                }}
              >
                {renderPhoto("w-full h-full object-cover")}
              </div>

              <div className="space-y-1.5">
                <h1
                  className="text-3xl sm:text-5xl font-extrabold tracking-tight"
                  style={{ color: cfg.textPrimary }}
                >
                  {userDetails?.fullname}
                </h1>
                {userDetails?.category && (
                  <p
                    className="text-base sm:text-xl font-bold"
                    style={{ color: cfg.accent }}
                  >
                    {userDetails.category}
                  </p>
                )}
              </div>

              {userDetails?.about && (
                <p
                  className="text-sm sm:text-base leading-relaxed max-w-2xl"
                  style={{ color: cfg.textSecondary }}
                >
                  {userDetails.about}
                </p>
              )}

              {renderContactLinks(true)}
              {renderSocialLinks(true)}
            </section>

            {/* Sections */}
            {activeNavItems.map((nav) => (
              <section id={nav.id} key={nav.id} className="scroll-mt-24 space-y-5">
                <h2
                  className="text-xl sm:text-2xl font-extrabold tracking-tight"
                  style={{ color: cfg.textPrimary }}
                >
                  {nav.label}
                </h2>
                {renderSection(nav.id)}
              </section>
            ))}
          </main>
        </div>
      );
    }

    // -----------------------------------------------------------------------
    // 18. ARCH CANVAS — Arch-Shaped Portrait (rounded-t-full) + Slim Right Rail
    // -----------------------------------------------------------------------
    if (isArch) {
      return (
        <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Main Open Canvas (9 cols) */}
            <div className="lg:col-span-9 space-y-14">
              {/* Unique Arch-Silhouette Hero */}
              <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-5 flex justify-center">
                  <div
                    className="w-56 h-72 sm:w-64 sm:h-80 rounded-t-full rounded-b-2xl overflow-hidden p-2"
                    style={{
                      border: `2px solid ${cfg.accent}`,
                      background: cfg.bandBg,
                    }}
                  >
                    <div className="w-full h-full rounded-t-full rounded-b-xl overflow-hidden">
                      {renderPhoto("w-full h-full object-cover")}
                    </div>
                  </div>
                </div>
                <div className="md:col-span-7 space-y-4 text-center md:text-start">
                  {userDetails?.category && (
                    <span
                      style={badgeStyle}
                      className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider"
                    >
                      {userDetails.category}
                    </span>
                  )}
                  <h1
                    className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight"
                    style={{ color: cfg.textPrimary }}
                  >
                    {userDetails?.fullname}
                  </h1>
                  {userDetails?.about && (
                    <p
                      className="text-sm sm:text-base leading-relaxed"
                      style={{ color: cfg.textSecondary }}
                    >
                      {userDetails.about}
                    </p>
                  )}
                  {renderContactLinks()}
                  {renderSocialLinks()}
                </div>
              </section>

              {activeNavItems.map((nav, idx) => (
                <section id={nav.id} key={nav.id} className="scroll-mt-24 space-y-5">
                  <div className="flex items-center gap-3">
                    <span
                      className="text-xs font-extrabold tracking-[0.2em]"
                      style={{ color: cfg.accent }}
                    >
                      0{idx + 1}
                    </span>
                    <h2
                      className="text-2xl sm:text-3xl font-extrabold tracking-tight"
                      style={{ color: cfg.textPrimary }}
                    >
                      {nav.label}
                    </h2>
                  </div>
                  {renderSection(nav.id)}
                </section>
              ))}
            </div>

            {/* Slim Floating Right Section Navigation Rail (3 cols, desktop) */}
            <aside className="hidden lg:block lg:col-span-3 sticky top-24">
              <div
                style={cardStyle}
                className="rounded-2xl p-5 space-y-4"
              >
                <div
                  className="text-xs font-extrabold uppercase tracking-[0.2em] pb-2 border-b"
                  style={{ color: cfg.accent, borderColor: cfg.cardBorder }}
                >
                  {content?.portfolio || "Portfolio"}
                </div>
                <nav className="space-y-1">
                  {activeNavItems.map((nav, idx) => (
                    <button
                      key={nav.id}
                      onClick={() => scrollToSection(nav.id)}
                      className="w-full text-start px-3 py-2 rounded-xl text-sm font-semibold flex items-center justify-between transition hover:opacity-100 opacity-80"
                      style={{ color: cfg.textPrimary }}
                    >
                      <span>{nav.label}</span>
                      <span className="text-[11px] font-bold" style={{ color: cfg.accent }}>
                        0{idx + 1}
                      </span>
                    </button>
                  ))}
                </nav>
              </div>
            </aside>
          </div>
        </main>
      );
    }

    // -----------------------------------------------------------------------
    // 19. CENTER CHRONICLE — Orbital Portrait + Alternating Left/Right Spine
    // -----------------------------------------------------------------------
    if (isChronicle) {
      return (
        <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-16">
          {/* Symmetrical Orbital Hero */}
          <section className="text-center flex flex-col items-center gap-5">
            <div className="relative p-3 rounded-full" style={{ border: `1px dashed ${cfg.accentBorder}` }}>
              <div
                className="w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden shadow-2xl"
                style={{ border: `3px solid ${cfg.accent}` }}
              >
                {renderPhoto("w-full h-full object-cover")}
              </div>
            </div>
            {userDetails?.category && (
              <span
                style={badgeStyle}
                className="px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest"
              >
                {userDetails.category}
              </span>
            )}
            <h1
              className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight"
              style={{ color: cfg.textPrimary }}
            >
              {userDetails?.fullname}
            </h1>
            {userDetails?.about && (
              <blockquote
                className="max-w-2xl text-sm sm:text-base leading-relaxed px-6 py-4 rounded-2xl"
                style={{
                  background: cfg.bandBg,
                  borderInlineStart: `3px solid ${cfg.accent}`,
                  color: cfg.textSecondary,
                }}
              >
                {userDetails.about}
              </blockquote>
            )}
            {renderContactLinks(true)}
            {renderSocialLinks(true)}
          </section>

          {activeNavItems.map((nav, idx) => (
            <section id={nav.id} key={nav.id} className="scroll-mt-24 space-y-8">
              <div className="text-center space-y-1.5">
                <span
                  className="text-xs font-extrabold tracking-[0.25em]"
                  style={{ color: cfg.accent }}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h2
                  className="text-2xl sm:text-3xl font-extrabold tracking-tight"
                  style={{ color: cfg.textPrimary }}
                >
                  {nav.label}
                </h2>
              </div>
              {renderSection(nav.id)}
            </section>
          ))}
        </main>
      );
    }

    // -----------------------------------------------------------------------
    // 20. BANDED AGENCY — Alternating Contrasting Full-Width Bands + Offset Frame
    // -----------------------------------------------------------------------
    return (
      <div>
        {/* Band 0: High-Impact Asymmetric Hero Band with Dual-Offset Portrait */}
        <section
          className="py-12 sm:py-16 px-4 sm:px-6 border-b"
          style={{ background: cfg.bandBg, borderColor: cfg.cardBorder }}
        >
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5 order-2 lg:order-1">
              {userDetails?.category && (
                <span
                  style={badgeStyle}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold"
                >
                  <Sparkles size={13} />
                  {userDetails.category}
                </span>
              )}
              <h1
                className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.06]"
                style={{ color: cfg.textPrimary }}
              >
                {userDetails?.fullname}
              </h1>
              {userDetails?.about && (
                <p
                  className="text-sm sm:text-base leading-relaxed max-w-2xl"
                  style={{ color: cfg.textSecondary }}
                >
                  {userDetails.about}
                </p>
              )}
              {renderContactLinks()}
              {renderSocialLinks()}
            </div>

            {/* Dual-Offset Layered Frame Portrait */}
            <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
              <div className="relative">
                <div
                  className="absolute inset-0 translate-x-4 translate-y-4 rounded-3xl"
                  style={{ background: cfg.btnBg, opacity: 0.9 }}
                />
                <div
                  className="relative w-56 h-64 sm:w-64 sm:h-72 rounded-3xl overflow-hidden shadow-2xl"
                  style={{ border: `2px solid ${cfg.cardBorder}` }}
                >
                  {renderPhoto("w-full h-full object-cover")}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Alternating Contrasting Full-Width Section Bands */}
        {activeNavItems.map((nav, idx) => (
          <section
            id={nav.id}
            key={nav.id}
            className="py-12 sm:py-16 px-4 sm:px-6 border-b scroll-mt-20"
            style={{
              background: idx % 2 === 0 ? cfg.bg : cfg.bandBg,
              borderColor: cfg.cardBorder,
            }}
          >
            <div className="max-w-6xl mx-auto space-y-7">
              <div className="flex items-center gap-3">
                <span
                  className="w-8 h-1 rounded-full"
                  style={{ background: cfg.accent }}
                />
                <h2
                  className="text-2xl sm:text-3xl font-extrabold tracking-tight"
                  style={{ color: cfg.textPrimary }}
                >
                  {nav.label}
                </h2>
              </div>
              {renderSection(nav.id)}
            </div>
          </section>
        ))}
      </div>
    );
  };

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

      {renderStickyHeader()}
      {renderPageBody()}

      {/* Footer */}
      <footer
        className="py-8 px-4 text-center text-xs border-t"
        style={{ borderColor: cfg.cardBorder, color: cfg.textMuted }}
      >
        © {new Date().getFullYear()} {userDetails?.fullname}.{" "}
        {content?.allRightsReserved}
      </footer>

      {/* Scroll To Top */}
      <button
        onClick={scrollToTop}
        style={btnStyle}
        className={`fixed bottom-6 end-6 z-40 p-3 rounded-full shadow-2xl transition-all duration-300 ${
          showScrollTop
            ? "translate-y-0 opacity-100"
            : "translate-y-16 opacity-0 pointer-events-none"
        }`}
        aria-label="Scroll to top"
      >
        <ArrowUp size={20} />
      </button>
    </div>
  );
}
