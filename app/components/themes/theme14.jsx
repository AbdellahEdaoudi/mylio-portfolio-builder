"use client";
import { useState, useEffect, useRef } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Globe,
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

export default function Theme14({ userDetails, content: propContent, t: propT, colorVariant = "teal" }) {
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
    const handleOutsideClick = (e) => {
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
    document.addEventListener("click", handleOutsideClick);
    return () => document.removeEventListener("click", handleOutsideClick);
  }, [isMobileMenuOpen]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (id) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const isAr = userDetails?.displayLanguage === "ar";

  const sectionOrder =
    userDetails?.sectionOrder && userDetails.sectionOrder.length > 0
      ? userDetails.sectionOrder
      : ["services", "experience", "skills", "projects", "education", "certificates", "languages"];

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
    .map((key) => navMap[key])
    .filter((item) => item && item.condition);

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

  const bentoCardStyle = {
    background:
      "linear-gradient(145deg, rgba(24, 24, 27, 0.85), rgba(15, 15, 19, 0.92))",
  };
  const bentoCardClass =
    "border border-white/10 hover:border-teal-400/35 backdrop-blur-xl transition-all duration-300 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.5)]";

  return (
    <div
      data-bento-variant={colorVariant}
      className="min-h-screen bg-[#09090b] text-zinc-100 relative overflow-x-clip selection:bg-teal-400 selection:text-zinc-950"
      dir={isAr ? "rtl" : "ltr"}
    >
      {colorVariant !== "teal" && (
        <style>{`
          [data-bento-variant="violet"] .text-teal-400, [data-bento-variant="violet"] .text-teal-300 { color: #c084fc !important; }
          [data-bento-variant="violet"] .bg-teal-400, [data-bento-variant="violet"] .bg-teal-300, [data-bento-variant="violet"] .bg-cyan-400 { background-color: #a855f7 !important; }
          [data-bento-variant="violet"] .bg-teal-500\\/10, [data-bento-variant="violet"] .bg-teal-500\\/15 { background-color: rgba(168, 85, 247, 0.16) !important; }
          [data-bento-variant="violet"] .border-teal-400\\/30, [data-bento-variant="violet"] .border-teal-400\\/35 { border-color: rgba(192, 132, 252, 0.35) !important; }
          [data-bento-variant="amber"] .text-teal-400, [data-bento-variant="amber"] .text-teal-300 { color: #fbbf24 !important; }
          [data-bento-variant="amber"] .bg-teal-400, [data-bento-variant="amber"] .bg-teal-300, [data-bento-variant="amber"] .bg-cyan-400 { background-color: #f59e0b !important; }
          [data-bento-variant="amber"] .bg-teal-500\\/10, [data-bento-variant="amber"] .bg-teal-500\\/15 { background-color: rgba(245, 158, 11, 0.16) !important; }
          [data-bento-variant="amber"] .border-teal-400\\/30, [data-bento-variant="amber"] .border-teal-400\\/35 { border-color: rgba(251, 191, 36, 0.35) !important; }
          [data-bento-variant="sky"] .text-teal-400, [data-bento-variant="sky"] .text-teal-300 { color: #38bdf8 !important; }
          [data-bento-variant="sky"] .bg-teal-400, [data-bento-variant="sky"] .bg-teal-300, [data-bento-variant="sky"] .bg-cyan-400 { background-color: #0ea5e9 !important; }
          [data-bento-variant="sky"] .bg-teal-500\\/10, [data-bento-variant="sky"] .bg-teal-500\\/15 { background-color: rgba(14, 165, 233, 0.16) !important; }
          [data-bento-variant="sky"] .border-teal-400\\/30, [data-bento-variant="sky"] .border-teal-400\\/35 { border-color: rgba(56, 189, 248, 0.35) !important; }
          [data-bento-variant="rose"] .text-teal-400, [data-bento-variant="rose"] .text-teal-300 { color: #fb7185 !important; }
          [data-bento-variant="rose"] .bg-teal-400, [data-bento-variant="rose"] .bg-teal-300, [data-bento-variant="rose"] .bg-cyan-400 { background-color: #f43f5e !important; }
          [data-bento-variant="rose"] .bg-teal-500\\/10, [data-bento-variant="rose"] .bg-teal-500\\/15 { background-color: rgba(244, 63, 94, 0.16) !important; }
          [data-bento-variant="rose"] .border-teal-400\\/30, [data-bento-variant="rose"] .border-teal-400\\/35 { border-color: rgba(251, 113, 133, 0.35) !important; }
          [data-bento-variant="emerald"] .text-teal-400, [data-bento-variant="emerald"] .text-teal-300 { color: #34d399 !important; }
          [data-bento-variant="emerald"] .bg-teal-400, [data-bento-variant="emerald"] .bg-teal-300, [data-bento-variant="emerald"] .bg-cyan-400 { background-color: #10b981 !important; }
          [data-bento-variant="emerald"] .bg-teal-500\\/10, [data-bento-variant="emerald"] .bg-teal-500\\/15 { background-color: rgba(16, 185, 129, 0.16) !important; }
          [data-bento-variant="emerald"] .border-teal-400\\/30, [data-bento-variant="emerald"] .border-teal-400\\/35 { border-color: rgba(52, 211, 153, 0.35) !important; }
          [data-bento-variant="indigo"] .text-teal-400, [data-bento-variant="indigo"] .text-teal-300 { color: #818cf8 !important; }
          [data-bento-variant="indigo"] .bg-teal-400, [data-bento-variant="indigo"] .bg-teal-300, [data-bento-variant="indigo"] .bg-cyan-400 { background-color: #6366f1 !important; }
          [data-bento-variant="indigo"] .bg-teal-500\\/10, [data-bento-variant="indigo"] .bg-teal-500\\/15 { background-color: rgba(99, 102, 241, 0.16) !important; }
          [data-bento-variant="indigo"] .border-teal-400\\/30, [data-bento-variant="indigo"] .border-teal-400\\/35 { border-color: rgba(129, 140, 248, 0.35) !important; }
          [data-bento-variant="orange"] .text-teal-400, [data-bento-variant="orange"] .text-teal-300 { color: #fb923c !important; }
          [data-bento-variant="orange"] .bg-teal-400, [data-bento-variant="orange"] .bg-teal-300, [data-bento-variant="orange"] .bg-cyan-400 { background-color: #f97316 !important; }
          [data-bento-variant="orange"] .bg-teal-500\\/10, [data-bento-variant="orange"] .bg-teal-500\\/15 { background-color: rgba(249, 115, 22, 0.16) !important; }
          [data-bento-variant="orange"] .border-teal-400\\/30, [data-bento-variant="orange"] .border-teal-400\\/35 { border-color: rgba(251, 146, 60, 0.35) !important; }
          [data-bento-variant="pink"] .text-teal-400, [data-bento-variant="pink"] .text-teal-300 { color: #f472b6 !important; }
          [data-bento-variant="pink"] .bg-teal-400, [data-bento-variant="pink"] .bg-teal-300, [data-bento-variant="pink"] .bg-cyan-400 { background-color: #ec4899 !important; }
          [data-bento-variant="pink"] .bg-teal-500\\/10, [data-bento-variant="pink"] .bg-teal-500\\/15 { background-color: rgba(236, 72, 153, 0.16) !important; }
          [data-bento-variant="pink"] .border-teal-400\\/30, [data-bento-variant="pink"] .border-teal-400\\/35 { border-color: rgba(244, 114, 182, 0.35) !important; }
          [data-bento-variant="cyan"] .text-teal-400, [data-bento-variant="cyan"] .text-teal-300 { color: #e2e8f0 !important; }
          [data-bento-variant="cyan"] .bg-teal-400, [data-bento-variant="cyan"] .bg-teal-300, [data-bento-variant="cyan"] .bg-cyan-400 { background-color: #e2e8f0 !important; }
          [data-bento-variant="cyan"] .bg-teal-500\\/10, [data-bento-variant="cyan"] .bg-teal-500\\/15 { background-color: rgba(226, 232, 240, 0.14) !important; }
          [data-bento-variant="cyan"] .border-teal-400\\/30, [data-bento-variant="cyan"] .border-teal-400\\/35 { border-color: rgba(226, 232, 240, 0.35) !important; }
          [data-bento-variant="lime"] .text-teal-400, [data-bento-variant="lime"] .text-teal-300 { color: #a3e635 !important; }
          [data-bento-variant="lime"] .bg-teal-400, [data-bento-variant="lime"] .bg-teal-300, [data-bento-variant="lime"] .bg-cyan-400 { background-color: #84cc16 !important; }
          [data-bento-variant="lime"] .bg-teal-500\\/10, [data-bento-variant="lime"] .bg-teal-500\\/15 { background-color: rgba(132, 204, 22, 0.16) !important; }
          [data-bento-variant="lime"] .border-teal-400\\/30, [data-bento-variant="lime"] .border-teal-400\\/35 { border-color: rgba(163, 230, 53, 0.35) !important; }
          [data-bento-variant="red"] .text-teal-400, [data-bento-variant="red"] .text-teal-300 { color: #fde047 !important; }
          [data-bento-variant="red"] .bg-teal-400, [data-bento-variant="red"] .bg-teal-300, [data-bento-variant="red"] .bg-cyan-400 { background-color: #facc15 !important; }
          [data-bento-variant="red"] .bg-teal-500\\/10, [data-bento-variant="red"] .bg-teal-500\\/15 { background-color: rgba(250, 204, 21, 0.16) !important; }
          [data-bento-variant="red"] .border-teal-400\\/30, [data-bento-variant="red"] .border-teal-400\\/35 { border-color: rgba(253, 224, 71, 0.35) !important; }
          [data-bento-variant="fuchsia"] .text-teal-400, [data-bento-variant="fuchsia"] .text-teal-300 { color: #e879f9 !important; }
          [data-bento-variant="fuchsia"] .bg-teal-400, [data-bento-variant="fuchsia"] .bg-teal-300, [data-bento-variant="fuchsia"] .bg-cyan-400 { background-color: #d946ef !important; }
          [data-bento-variant="fuchsia"] .bg-teal-500\\/10, [data-bento-variant="fuchsia"] .bg-teal-500\\/15 { background-color: rgba(217, 70, 239, 0.16) !important; }
          [data-bento-variant="fuchsia"] .border-teal-400\\/30, [data-bento-variant="fuchsia"] .border-teal-400\\/35 { border-color: rgba(232, 121, 249, 0.35) !important; }
          [data-bento-variant="blue"] .text-teal-400, [data-bento-variant="blue"] .text-teal-300 { color: #60a5fa !important; }
          [data-bento-variant="blue"] .bg-teal-400, [data-bento-variant="blue"] .bg-teal-300, [data-bento-variant="blue"] .bg-cyan-400 { background-color: #3b82f6 !important; }
          [data-bento-variant="blue"] .bg-teal-500\\/10, [data-bento-variant="blue"] .bg-teal-500\\/15 { background-color: rgba(59, 130, 246, 0.16) !important; }
          [data-bento-variant="blue"] .border-teal-400\\/30, [data-bento-variant="blue"] .border-teal-400\\/35 { border-color: rgba(96, 165, 250, 0.35) !important; }
        `}</style>
      )}
      <ImageModal
        isOpen={!!selectedImage}
        onClose={() => setSelectedImage(null)}
        imageSrc={selectedImage}
      />

      {/* Ambient Grid & Glows */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255, 255, 255, 0.06) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="fixed -top-40 left-1/4 w-[520px] h-[520px] bg-teal-500/15 rounded-full blur-[130px] pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-[480px] h-[480px] bg-violet-600/15 rounded-full blur-[130px] pointer-events-none" />

      {/* Floating Top Bar */}
      <header className="sticky top-0 z-50 bg-[#09090b]/85 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-3">
        <nav
          style={bentoCardStyle}
          className={`${bentoCardClass} rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between gap-4`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-teal-400 shadow-[0_0_12px_#2dd4bf] shrink-0" />
            <Link
              href="https://mylio.site"
              className="font-bold tracking-tight text-white text-sm sm:text-base truncate hover:text-teal-300 transition"
            >
              {content?.portfolio || "Portfolio"}
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-6 text-sm text-zinc-400 font-medium">
            {activeNavItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="hover:text-white transition whitespace-nowrap"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <DownloadResume
              userDetails={userDetails}
              className="px-3.5 sm:px-4 py-2 rounded-xl bg-teal-400 hover:bg-teal-300 text-zinc-950 font-bold text-xs sm:text-sm transition shadow-lg shadow-teal-500/20 flex items-center gap-2"
            />
            <div
              onClick={() => setShowQR(true)}
              className="flex items-center justify-center p-1 bg-white/5 hover:bg-white/10 rounded-xl text-white border border-white/10 cursor-pointer transition"
            >
              <QrcodeProfile
                userDetails={userDetails}
                className="text-white border-none hover:bg-transparent"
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
                  setIsMobileMenuOpen((prev) => !prev);
                }}
                className="md:hidden p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-200 transition"
              >
                {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            )}
          </div>
        </nav>

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div
            ref={mobileMenuRef}
            style={bentoCardStyle}
            className={`${bentoCardClass} md:hidden mt-2 rounded-2xl p-3 flex flex-col gap-1 text-sm text-zinc-300 font-medium shadow-2xl`}
          >
            {activeNavItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="px-3 py-2.5 rounded-xl hover:bg-white/10 hover:text-white transition text-start"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-6xl mx-auto px-4 pt-8 pb-20 space-y-10">
        {/* HERO BENTO GRID */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left Main Intro Card (8 cols) */}
          <div
            style={bentoCardStyle}
            className={`lg:col-span-8 ${bentoCardClass} rounded-3xl p-6 sm:p-10 flex flex-col justify-between relative overflow-hidden`}
          >
            <div className="absolute top-0 right-0 w-56 h-56 bg-gradient-to-bl from-teal-500/10 to-transparent rounded-bl-full pointer-events-none" />

            <div className="relative z-10">
              {userDetails?.location && (
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-teal-400 mb-6">
                  <span>{userDetails.location}</span>
                </div>
              )}

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08] mb-4">
                {userDetails?.fullname}
              </h1>

              {userDetails?.category && (
                <p className="text-xl sm:text-2xl font-semibold bg-gradient-to-r from-teal-300 via-cyan-300 to-violet-400 bg-clip-text text-transparent mb-5">
                  {userDetails.category}
                </p>
              )}

              {userDetails?.about && (
                <p className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-2xl">
                  {userDetails.about}
                </p>
              )}
            </div>

            {socialItems.length > 0 && (
              <div className="relative z-10 flex flex-wrap items-center gap-3 mt-8 pt-6 border-t border-white/10">
                {socialItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-semibold text-zinc-200 transition"
                  >
                    <Image
                      width={16}
                      height={16}
                      src={item.icon}
                      alt={item.name}
                      className="w-4 h-4 bg-white rounded-sm p-0.5"
                    />
                    <span>{item.name}</span>
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Right Profile & Contact Info Card (4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            <div
              style={bentoCardStyle}
              className={`${bentoCardClass} rounded-3xl p-5 flex items-center justify-center flex-1`}
            >
              <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-3xl overflow-hidden border-2 border-teal-400/30 shadow-2xl">
                {userDetails?.urlimage ? (
                  <Image
                    priority
                    loading="eager"
                    width={500}
                    height={500}
                    src={userDetails.urlimage}
                    alt={userDetails?.fullname || "Profile Picture"}
                    className="w-full h-full object-cover object-[50%_20%]"
                  />
                ) : (
                  <div className="w-full h-full bg-white/5 flex items-center justify-center text-white/50">
                    <User size={64} />
                  </div>
                )}
              </div>
            </div>

            {(userDetails?.email || userDetails?.phoneNumber || userDetails?.location) && (
              <div
                style={bentoCardStyle}
                className={`${bentoCardClass} rounded-3xl p-5 space-y-3 text-sm`}
              >
                {userDetails?.email && (
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-zinc-500 font-medium flex items-center gap-1.5 shrink-0">
                      <Mail size={14} className="text-teal-400" /> Email
                    </span>
                    <a
                      href={`mailto:${userDetails.email}`}
                      className="text-zinc-200 hover:text-teal-300 font-medium truncate"
                    >
                      {userDetails.email}
                    </a>
                  </div>
                )}
                {userDetails?.phoneNumber && (
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-zinc-500 font-medium flex items-center gap-1.5 shrink-0">
                      <Phone size={14} className="text-teal-400" /> {content?.phone || "Phone"}
                    </span>
                    <a
                      href={`tel:${userDetails.phoneNumber}`}
                      className="text-zinc-200 hover:text-teal-300 font-medium"
                    >
                      {userDetails.phoneNumber}
                    </a>
                  </div>
                )}
                {userDetails?.location && (
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-zinc-500 font-medium flex items-center gap-1.5 shrink-0">
                      <MapPin size={14} className="text-teal-400" /> {content?.location || "Location"}
                    </span>
                    <span className="text-zinc-200 font-medium text-end">{userDetails.location}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Dynamic Sections */}
        {userDetails &&
          (() => {
            const sectionContent = {
              services: userDetails.services && userDetails.services.length > 0 && (
                <section id="services" key="services" className="space-y-4 scroll-mt-24">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
                      <span className="w-1.5 h-6 rounded-full bg-teal-400" />
                      {content?.services || "Services"}
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {userDetails.services.map((service, idx) => (
                      <div
                        key={idx}
                        style={bentoCardStyle}
                        className={`${bentoCardClass} rounded-2xl p-6`}
                      >
                        <p className="text-sm text-zinc-300 leading-relaxed">{service}</p>
                      </div>
                    ))}
                  </div>
                </section>
              ),

              experience: userDetails.experience && userDetails.experience.length > 0 && (
                <section
                  id="experience"
                  key="experience"
                  style={bentoCardStyle}
                  className={`${bentoCardClass} rounded-3xl p-6 sm:p-8 space-y-6 scroll-mt-24`}
                >
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
                      <span className="w-1.5 h-6 rounded-full bg-cyan-400" />
                      {content?.workExperience || "Work Experience"}
                    </h2>
                  </div>

                  <div
                    className={`relative ${
                      isAr ? "pr-6 border-r" : "pl-6 border-l"
                    } border-zinc-800 space-y-8`}
                  >
                    {userDetails.experience.map((exp, i) => (
                      <div key={i} className="relative">
                        <span
                          className={`absolute ${
                            isAr ? "-right-[29px]" : "-left-[29px]"
                          } top-1.5 w-3 h-3 rounded-full ${
                            i === 0 ? "bg-teal-400" : "bg-zinc-600"
                          } ring-4 ring-zinc-950`}
                        />
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                          <h3 className="font-bold text-white text-lg">{exp.role}</h3>
                          <span className="text-xs text-teal-300 bg-teal-500/10 px-2.5 py-0.5 rounded-full">
                            <span className="inline-flex items-center gap-1"><span>{exp.startDate}</span><span>-</span><span>{exp.endDate}</span></span>
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-zinc-300 mb-2">{exp.company}</p>
                        <p className="text-sm text-zinc-400 leading-relaxed whitespace-pre-wrap">
                          {exp.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              ),

              skills: userDetails.skills && userDetails.skills.length > 0 && (
                <section
                  id="skills"
                  key="skills"
                  style={bentoCardStyle}
                  className={`${bentoCardClass} rounded-3xl p-6 sm:p-8 space-y-4 scroll-mt-24`}
                >
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
                      <span className="w-1.5 h-6 rounded-full bg-emerald-400" />
                      {content?.skills || "Skills"}
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {userDetails.skills.map((skill, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-2xl bg-white/5 border border-white/10 text-sm text-zinc-300 leading-relaxed"
                      >
                        {skill}
                      </div>
                    ))}
                  </div>
                </section>
              ),

              projects: userDetails.projects && userDetails.projects.length > 0 && (
                <section id="projects" key="projects" className="space-y-4 scroll-mt-24">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
                      <span className="w-1.5 h-6 rounded-full bg-violet-400" />
                      {content?.projects || "Projects"}
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {userDetails.projects.map((project, idx) => (
                      <article
                        key={idx}
                        style={bentoCardStyle}
                        className={`${bentoCardClass} rounded-3xl overflow-hidden flex flex-col group`}
                      >
                        {project.image && (
                          <div className="aspect-video w-full overflow-hidden relative bg-zinc-950/70 flex items-center justify-center p-1.5">
                            <Image
                              width={720}
                              height={450}
                              src={project.image}
                              alt={project.title || "Project Image"}
                              onClick={() => setSelectedImage(project.image)}
                              className="w-full h-full object-contain group-hover:scale-[1.02] transition duration-300 cursor-pointer"
                            />
                            {(project.startDate || project.endDate) && (
                              <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur text-[11px] text-teal-300 border border-white/10 inline-flex items-center gap-1">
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
                            <h3 className="text-base font-bold text-white mb-2">
                              {project.title}
                            </h3>
                            <p
                              onClick={() => setExpanded(!expanded)}
                              className={`text-xs sm:text-sm text-zinc-400 leading-relaxed mb-4 whitespace-pre-line cursor-pointer ${
                                expanded ? "line-clamp-none" : "line-clamp-3"
                              }`}
                            >
                              {project.description}
                            </p>
                            <div className="flex flex-wrap gap-1.5 mb-4">
                              {project.technologies?.map((tech, i) => (
                                <span
                                  key={i}
                                  className="px-2 py-1 rounded-md bg-white/5 border border-white/10 text-[11px] text-zinc-300"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                          {project.link && (
                            <a
                              href={project.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-white/5 hover:bg-teal-400 hover:text-zinc-950 border border-white/10 rounded-xl text-white text-xs sm:text-sm font-semibold transition-all duration-300"
                            >
                              <Globe size={15} />
                              {content?.viewProject || "View Project"}
                            </a>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              ),

              education: userDetails.education && userDetails.education.length > 0 && (
                <section
                  id="education"
                  key="education"
                  style={bentoCardStyle}
                  className={`${bentoCardClass} rounded-3xl p-6 space-y-3 scroll-mt-24`}
                >
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-white">
                      {content?.education || "Education"}
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {userDetails.education.map((edu, idx) => (
                      <div key={idx} className="p-4 rounded-2xl bg-white/5 border border-white/10">
                        <div className="text-xs text-teal-400 mb-1">
                          <span className="inline-flex items-center gap-1"><span>{edu.startYear}</span><span>-</span><span>{edu.endYear}</span></span>
                        </div>
                        <h3 className="font-bold text-white text-base">{edu.school}</h3>
                        <p className="text-sm text-zinc-300 mt-0.5">{edu.degree}</p>
                        {edu.field && <p className="text-xs text-zinc-400 mt-1">{edu.field}</p>}
                      </div>
                    ))}
                  </div>
                </section>
              ),

              certificates: userDetails.certificates && userDetails.certificates.length > 0 && (
                <section id="certificates" key="certificates" className="space-y-4 scroll-mt-24">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
                      <span className="w-1.5 h-6 rounded-full bg-amber-400" />
                      {content?.certificates || "Certificates"}
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {userDetails.certificates.map((cert, idx) => (
                      <div
                        key={idx}
                        style={bentoCardStyle}
                        className={`${bentoCardClass} rounded-2xl overflow-hidden group flex flex-col`}
                      >
                        {cert.cfimage && (
                          <div
                            className="relative h-52 w-full bg-zinc-900/70 overflow-hidden cursor-pointer border-b border-white/10 flex items-center justify-center p-4"
                            onClick={() => setSelectedImage(cert.cfimage)}
                          >
                            <Image
                              src={cert.cfimage}
                              alt={cert.title || cert.name || "Certificate Image"}
                              fill
                              className="object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                            />
                          </div>
                        )}
                        {(cert.title || cert.description) && (
                          <div className="p-4 flex-1 flex flex-col gap-1">
                            {cert.title && (
                              <h4 className="font-bold text-white text-base">{cert.title}</h4>
                            )}
                            {cert.description && (
                              <p className="text-zinc-300 text-sm leading-relaxed whitespace-pre-wrap">
                                {cert.description}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              ),

              languages: userDetails.languages && userDetails.languages.length > 0 && (
                <section
                  id="languages"
                  key="languages"
                  style={bentoCardStyle}
                  className={`${bentoCardClass} rounded-3xl p-6 space-y-3 scroll-mt-24`}
                >
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-white">
                      {content?.languages || "Languages"}
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                    {userDetails.languages.map((lang, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-sm text-zinc-200"
                      >
                        {lang}
                      </div>
                    ))}
                  </div>
                </section>
              ),
            };

            return sectionOrder.map((item) => sectionContent[item]);
          })()}

        {/* Footer */}
        <footer className="text-center pt-6 border-t border-white/10 text-xs text-zinc-500">
          © {new Date().getFullYear()} {userDetails?.fullname}. {content?.allRightsReserved}
        </footer>
      </main>

      {/* Scroll To Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 z-40 p-3 bg-zinc-900/90 backdrop-blur-md border border-white/15 text-teal-400 rounded-full shadow-2xl hover:bg-teal-400 hover:text-zinc-950 hover:scale-110 transition-all duration-300 ${
          showScrollTop ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0 pointer-events-none"
        }`}
        aria-label="Scroll to top"
      >
        <ArrowUp size={22} />
      </button>
    </div>
  );
}
