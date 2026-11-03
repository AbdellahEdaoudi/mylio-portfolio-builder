"use client";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  Loader,
  Sparkles,
  User,
  Mail,
  Globe,
  Briefcase,
  MapPin,
  Phone,
  Layers,
  Code2,
  Zap,
  GraduationCap,
  Award,
  Menu,
  QrCode,
  Download,
  Rocket,
  Star,
} from "../../components/lucide-react";
import { getDemoPersona } from "../../data/demoPersonas";
import { getTranslation } from "../../translations/portfolio";
import { PRO_THEME_CONFIGS } from "../../components/themes/ProThemeEngine";
import { ELITE_THEME_CONFIGS } from "../../components/themes/eliteThemeConfigs";
import { SIGNATURE_THEME_CONFIGS } from "../../components/themes/signatureThemeConfigs";
import { THEME1_PALETTES } from "../../components/themes/theme1";
import { THEME2_PALETTES } from "../../components/themes/theme2";
import StaticElitePreview from "./StaticElitePreview";
import StaticSignaturePreview from "./StaticSignaturePreview";

const loadingFallback = () => (
  <div className="flex flex-col items-center justify-center min-h-[420px] gap-3 text-slate-300">
    <Loader className="w-8 h-8 animate-spin text-cyan-400" />
  </div>
);

const DynamicThemeResolver = dynamic(
  () => import("../../components/themes/ThemeResolver"),
  { ssr: false, loading: loadingFallback }
);

// Exact style tokens extracted from theme2, theme3, theme6, theme7, theme8, theme9, theme10, theme13
const TAB_THEME_STYLES = {
  2: {
    bgStyle: { backgroundColor: "#0D131C" },
    wrapperClass: "text-white",
    badgeClass: "text-blue-300 bg-blue-500/10 border-blue-500/20",
    categoryClass: "text-blue-300/90",
    sparkleClass: "text-cyan-400",
    aboutClass: "text-gray-300",
    photoGlow: "from-blue-600 to-cyan-600",
    photoBorder: "border-white/10",
    tabsWrap: "bg-white/5 border-white/10",
    activeTab: "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg",
    inactiveTab: "text-gray-400",
    cardClass: "bg-white/5 border-white/10",
    cardTitle: "text-white",
    cardIcon: "text-blue-400",
    itemBox: "bg-white/5",
    itemIconWrap: "bg-cyan-500/20 text-cyan-400",
    itemLabel: "text-gray-400",
    itemValue: "text-white",
    blob1: "bg-blue-600/20",
    blob2: "bg-cyan-600/20",
  },
  3: {
    bgStyle: {},
    wrapperClass: "bg-gradient-to-br from-indigo-950 via-purple-950 to-pink-950 text-white",
    badgeClass: "text-pink-300 bg-pink-500/10 border-pink-500/20",
    categoryClass: "text-pink-300/90",
    sparkleClass: "text-purple-400",
    aboutClass: "text-gray-300",
    photoGlow: "from-purple-600 to-pink-600",
    photoBorder: "border-white/10",
    tabsWrap: "bg-white/5 border-white/10",
    activeTab: "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg",
    inactiveTab: "text-gray-300",
    cardClass: "bg-white/5 border-white/10",
    cardTitle: "text-white",
    cardIcon: "text-pink-400",
    itemBox: "bg-white/5",
    itemIconWrap: "bg-pink-500/20 text-pink-400",
    itemLabel: "text-gray-300",
    itemValue: "text-white",
    blob1: "bg-purple-600/20",
    blob2: "bg-pink-600/20",
  },
  6: {
    bgStyle: { backgroundColor: "#0D1C13" },
    wrapperClass: "text-white",
    badgeClass: "text-green-300 bg-green-500/10 border-green-500/20",
    categoryClass: "text-green-300/90",
    sparkleClass: "text-emerald-400",
    aboutClass: "text-gray-300",
    photoGlow: "from-green-600 to-emerald-600",
    photoBorder: "border-white/10",
    tabsWrap: "bg-white/5 border-white/10",
    activeTab: "bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg",
    inactiveTab: "text-gray-400",
    cardClass: "bg-white/5 border-white/10",
    cardTitle: "text-white",
    cardIcon: "text-green-400",
    itemBox: "bg-white/5",
    itemIconWrap: "bg-emerald-500/20 text-emerald-400",
    itemLabel: "text-gray-400",
    itemValue: "text-white",
    blob1: "bg-green-600/20",
    blob2: "bg-emerald-600/20",
  },
  7: {
    bgStyle: { backgroundColor: "#1C0D0D" },
    wrapperClass: "text-white",
    badgeClass: "text-red-300 bg-red-500/10 border-red-500/20",
    categoryClass: "text-red-300/90",
    sparkleClass: "text-orange-400",
    aboutClass: "text-gray-300",
    photoGlow: "from-red-600 to-orange-600",
    photoBorder: "border-white/10",
    tabsWrap: "bg-white/5 border-white/10",
    activeTab: "bg-gradient-to-r from-red-600 to-orange-600 text-white shadow-lg",
    inactiveTab: "text-gray-400",
    cardClass: "bg-white/5 border-white/10",
    cardTitle: "text-white",
    cardIcon: "text-red-400",
    itemBox: "bg-white/5",
    itemIconWrap: "bg-red-500/20 text-red-400",
    itemLabel: "text-gray-400",
    itemValue: "text-white",
    blob1: "bg-red-600/20",
    blob2: "bg-orange-600/20",
  },
  8: {
    bgStyle: { backgroundColor: "#14140B" },
    wrapperClass: "text-white",
    badgeClass: "text-yellow-300 bg-yellow-500/10 border-yellow-500/20",
    categoryClass: "text-yellow-300/90",
    sparkleClass: "text-amber-400",
    aboutClass: "text-gray-300",
    photoGlow: "from-yellow-500 to-amber-500",
    photoBorder: "border-white/10",
    tabsWrap: "bg-white/5 border-white/10",
    activeTab: "bg-gradient-to-r from-yellow-500 to-amber-600 text-black font-semibold shadow-lg",
    inactiveTab: "text-gray-400",
    cardClass: "bg-white/5 border-white/10",
    cardTitle: "text-white",
    cardIcon: "text-yellow-400",
    itemBox: "bg-white/5",
    itemIconWrap: "bg-yellow-500/20 text-yellow-400",
    itemLabel: "text-gray-400",
    itemValue: "text-white",
    blob1: "bg-yellow-600/20",
    blob2: "bg-amber-600/20",
  },
  9: {
    bgStyle: { backgroundColor: "#1C120D" },
    wrapperClass: "text-white",
    badgeClass: "text-orange-300 bg-orange-500/10 border-orange-500/20",
    categoryClass: "text-orange-300/90",
    sparkleClass: "text-amber-400",
    aboutClass: "text-gray-300",
    photoGlow: "from-orange-600 to-amber-600",
    photoBorder: "border-white/10",
    tabsWrap: "bg-white/5 border-white/10",
    activeTab: "bg-gradient-to-r from-orange-600 to-amber-600 text-white shadow-lg",
    inactiveTab: "text-gray-400",
    cardClass: "bg-white/5 border-white/10",
    cardTitle: "text-white",
    cardIcon: "text-orange-400",
    itemBox: "bg-white/5",
    itemIconWrap: "bg-orange-500/20 text-orange-400",
    itemLabel: "text-gray-400",
    itemValue: "text-white",
    blob1: "bg-orange-600/20",
    blob2: "bg-amber-600/20",
  },
  10: {
    bgStyle: {},
    wrapperClass: "bg-[#020617] text-slate-200",
    badgeClass: "text-indigo-400 bg-indigo-950/50 border-indigo-900/50",
    categoryClass: "text-indigo-400",
    sparkleClass: "text-violet-400",
    aboutClass: "text-slate-400",
    photoGlow: "from-indigo-500 to-violet-500",
    photoBorder: "border-slate-800",
    tabsWrap: "bg-slate-900/50 border-slate-800",
    activeTab: "bg-indigo-600 text-white shadow-lg",
    inactiveTab: "text-slate-400",
    cardClass: "bg-slate-900/50 border-slate-800",
    cardTitle: "text-white",
    cardIcon: "text-indigo-500",
    itemBox: "bg-slate-800/50 border border-slate-700/50",
    itemIconWrap: "bg-indigo-900/50 text-indigo-400",
    itemLabel: "text-slate-400",
    itemValue: "text-slate-200",
    blob1: "bg-indigo-600/20",
    blob2: "bg-violet-600/20",
  },
  13: {
    bgStyle: { backgroundColor: "#F8FAFC" },
    wrapperClass: "text-slate-900",
    badgeClass: "text-blue-700 bg-blue-50 border-blue-100 shadow-sm",
    categoryClass: "text-blue-600",
    sparkleClass: "text-amber-400",
    aboutClass: "text-slate-600 font-medium",
    photoGlow: "from-blue-500 to-indigo-500",
    photoBorder: "border-white border-[4px]",
    tabsWrap: "bg-white border-slate-200 shadow-sm",
    activeTab: "bg-slate-900 text-white shadow-lg",
    inactiveTab: "text-slate-500",
    cardClass: "bg-white border-slate-100 shadow-sm",
    cardTitle: "text-slate-800 font-bold",
    cardIcon: "text-blue-600",
    itemBox: "bg-slate-50 border border-slate-100",
    itemIconWrap: "bg-white shadow-sm text-blue-600",
    itemLabel: "text-slate-400",
    itemValue: "text-slate-900 font-bold",
    blob1: "bg-blue-200/50",
    blob2: "bg-indigo-200/50",
    isLight: true,
  },
};

// Exact style tokens for theme4, theme5, theme12
const SECTION_THEME_STYLES = {
  4: {
    wrapperClass: "bg-slate-950 text-white",
    accentText: "text-emerald-400",
    categoryText: "text-emerald-300",
    photoGlow: "from-emerald-500 to-blue-500",
    photoBorder: "border-emerald-500/40",
    sectionBadge: "text-emerald-400",
    cardBg: "bg-white/5 border-white/10",
  },
  5: {
    wrapperClass: "bg-zinc-950 text-white",
    accentText: "text-yellow-400",
    categoryText: "text-yellow-300",
    photoGlow: "from-yellow-500 to-orange-500",
    photoBorder: "border-yellow-500/40",
    sectionBadge: "text-yellow-400",
    cardBg: "bg-white/5 border-white/10",
  },
  12: {
    wrapperClass: "bg-slate-950 text-white",
    accentText: "text-blue-400",
    categoryText: "text-blue-300",
    photoGlow: "from-blue-500 to-indigo-500",
    photoBorder: "border-blue-500/40",
    sectionBadge: "text-blue-400",
    cardBg: "bg-white/5 border-white/10",
  },
  88: {
    wrapperClass: "bg-slate-950 text-white",
    accentText: "text-purple-400",
    categoryText: "text-purple-300",
    photoGlow: "from-purple-500 to-fuchsia-500",
    photoBorder: "border-purple-500/40",
    sectionBadge: "text-purple-400",
    cardBg: "bg-white/5 border-white/10",
  },
  89: {
    wrapperClass: "bg-slate-950 text-white",
    accentText: "text-rose-400",
    categoryText: "text-rose-300",
    photoGlow: "from-rose-500 to-pink-500",
    photoBorder: "border-rose-500/40",
    sectionBadge: "text-rose-400",
    cardBg: "bg-white/5 border-white/10",
  },
  90: {
    wrapperClass: "bg-slate-950 text-white",
    accentText: "text-cyan-400",
    categoryText: "text-cyan-300",
    photoGlow: "from-cyan-500 to-sky-500",
    photoBorder: "border-cyan-500/40",
    sectionBadge: "text-cyan-400",
    cardBg: "bg-white/5 border-white/10",
  },
  91: {
    wrapperClass: "bg-slate-950 text-white",
    accentText: "text-orange-400",
    categoryText: "text-orange-300",
    photoGlow: "from-orange-500 to-amber-500",
    photoBorder: "border-orange-500/40",
    sectionBadge: "text-orange-400",
    cardBg: "bg-white/5 border-white/10",
  },
  92: {
    wrapperClass: "bg-slate-950 text-white",
    accentText: "text-teal-400",
    categoryText: "text-teal-300",
    photoGlow: "from-teal-500 to-emerald-500",
    photoBorder: "border-teal-500/40",
    sectionBadge: "text-teal-400",
    cardBg: "bg-white/5 border-white/10",
  },
  349: {
    wrapperClass: "bg-slate-950 text-white",
    accentText: "text-pink-400",
    categoryText: "text-pink-300",
    photoGlow: "from-pink-500 to-rose-500",
    photoBorder: "border-pink-500/40",
    sectionBadge: "text-pink-400",
    cardBg: "bg-white/5 border-white/10",
  },
  350: {
    wrapperClass: "bg-slate-950 text-white",
    accentText: "text-indigo-400",
    categoryText: "text-indigo-300",
    photoGlow: "from-indigo-500 to-violet-500",
    photoBorder: "border-indigo-500/40",
    sectionBadge: "text-indigo-400",
    cardBg: "bg-white/5 border-white/10",
  },
  351: {
    wrapperClass: "bg-slate-950 text-white",
    accentText: "text-slate-200",
    categoryText: "text-slate-300",
    photoGlow: "from-slate-300 to-slate-500",
    photoBorder: "border-slate-300/40",
    sectionBadge: "text-slate-200",
    cardBg: "bg-white/5 border-white/10",
  },
  352: {
    wrapperClass: "bg-slate-950 text-white",
    accentText: "text-lime-400",
    categoryText: "text-lime-300",
    photoGlow: "from-lime-500 to-emerald-500",
    photoBorder: "border-lime-500/40",
    sectionBadge: "text-lime-400",
    cardBg: "bg-white/5 border-white/10",
  },
  353: {
    wrapperClass: "bg-slate-950 text-white",
    accentText: "text-fuchsia-400",
    categoryText: "text-fuchsia-300",
    photoGlow: "from-fuchsia-500 to-purple-500",
    photoBorder: "border-fuchsia-500/40",
    sectionBadge: "text-fuchsia-400",
    cardBg: "bg-white/5 border-white/10",
  },
  354: {
    wrapperClass: "bg-slate-950 text-white",
    accentText: "text-red-700",
    categoryText: "text-red-600",
    photoGlow: "from-red-700 to-rose-700",
    photoBorder: "border-red-700/40",
    sectionBadge: "text-red-700",
    cardBg: "bg-white/5 border-white/10",
  },
};

/**
 * Pure static HTML/JSX replica of the Executive Studio Portrait Theme 1 with Adam's data.
 */
function StaticTheme1Html({ themeId = 1 }) {
  const adamData = getDemoPersona(themeId);
  const p = THEME1_PALETTES[Number(themeId)] || THEME1_PALETTES[1];

  return (
    <div
      className="w-[1024px] h-[768px] relative overflow-hidden flex flex-col"
      style={{ backgroundColor: p.bg, color: p.textPrimary }}
    >
      <div
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[620px] h-[280px] rounded-full blur-[110px]"
        style={{ backgroundColor: p.glow }}
      />

      {/* Sticky Top Header */}
      <header
        className="relative z-10 px-10 h-14 flex items-center justify-between border-b shrink-0"
        style={{ backgroundColor: p.navBg, borderColor: p.border }}
      >
        <div className="flex items-center gap-2">
          <span
            className="w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: p.accent }}
          />
          <span className="font-bold text-base" style={{ color: p.textPrimary }}>
            {adamData.fullname}
          </span>
        </div>
        <div
          className="flex items-center gap-5 text-xs font-medium"
          style={{ color: p.textSecondary }}
        >
          <span>Services</span>
          <span>Experience</span>
          <span>Projects</span>
          <span>Skills</span>
        </div>
        <div className="flex items-center gap-2">
          <span
            className="px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5"
            style={{ backgroundColor: p.btnBg, color: p.btnText }}
          >
            <Download size={13} /> Download CV
          </span>
          <span
            className="p-1.5 rounded-xl border"
            style={{
              backgroundColor: p.surface,
              borderColor: p.border,
              color: p.textPrimary,
            }}
          >
            <QrCode size={15} />
          </span>
        </div>
      </header>

      {/* Main Studio Body */}
      <div className="relative z-10 flex-1 px-10 pt-8 pb-6 flex flex-col justify-between">
        {/* Hero Split */}
        <div
          className="grid grid-cols-12 gap-8 items-center pb-7 border-b"
          style={{ borderColor: p.border }}
        >
          <div className="col-span-7 space-y-4">
            <span
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border"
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
              {adamData.category}
            </span>
            <h1
              className="text-5xl font-bold tracking-tight leading-[1.08]"
              style={{ color: p.textPrimary }}
            >
              {adamData.fullname}
            </h1>
            <p
              className="text-sm leading-relaxed line-clamp-3"
              style={{ color: p.textSecondary }}
            >
              {adamData.about}
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs"
                style={{
                  backgroundColor: p.surface,
                  borderColor: p.border,
                  color: p.textSecondary,
                }}
              >
                <Mail size={13} style={{ color: p.accent }} /> {adamData.email}
              </span>
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs"
                style={{
                  backgroundColor: p.surface,
                  borderColor: p.border,
                  color: p.textSecondary,
                }}
              >
                <Phone size={13} style={{ color: p.accent }} /> {adamData.phoneNumber}
              </span>
            </div>
          </div>

          {/* Portrait Showcase */}
          <div className="col-span-5 flex justify-end">
            <div className="relative w-[265px]">
              <div
                className="absolute -inset-2 rounded-[26px] border"
                style={{ borderColor: p.accentBorder }}
              />
              <div
                className="relative aspect-[4/5] w-full rounded-[20px] overflow-hidden border shadow-2xl"
                style={{ backgroundColor: p.surface, borderColor: p.border }}
              >
                <img
                  src={adamData.urlimage}
                  alt={adamData.fullname}
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 pt-10 pb-3 px-3 bg-gradient-to-t from-black/75 via-black/30 to-transparent">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/50 text-white text-[11px] font-medium border border-white/15">
                    <MapPin size={11} style={{ color: p.accent }} /> {adamData.location}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Services Preview Row */}
        <div className="pt-5">
          <div className="flex items-center justify-between mb-3.5">
            <div className="flex items-center gap-2.5">
              <span
                className="w-7 h-7 rounded-lg flex items-center justify-center border"
                style={{
                  backgroundColor: p.accentSoft,
                  borderColor: p.accentBorder,
                  color: p.accent,
                }}
              >
                <Layers size={14} />
              </span>
              <h3 className="text-lg font-bold" style={{ color: p.textPrimary }}>
                Services
              </h3>
            </div>
            <span className="text-xs font-semibold" style={{ color: p.textMuted }}>
              01
            </span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {adamData.services.slice(0, 2).map((srv, idx) => {
              const parts = srv.split(":");
              return (
                <div
                  key={idx}
                  className="rounded-2xl border p-4"
                  style={{ backgroundColor: p.surface, borderColor: p.border }}
                >
                  <span
                    className="inline-block text-[10px] font-bold px-2 py-0.5 rounded mb-2"
                    style={{ backgroundColor: p.accentSoft, color: p.accent }}
                  >
                    0{idx + 1}
                  </span>
                  <h4
                    className="text-sm font-bold mb-1 truncate"
                    style={{ color: p.textPrimary }}
                  >
                    {parts[0]}
                  </h4>
                  <p
                    className="text-xs leading-relaxed line-clamp-2"
                    style={{ color: p.textSecondary }}
                  >
                    {parts.slice(1).join(":").trim() || srv}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Pure static HTML/JSX replica of Themes 2, 3, 6, 7, 8, 9, 10, 13 with Adam's data.
 */
function StaticTabbedThemeHtml({ themeId }) {
  const adamData = getDemoPersona(themeId);
  const p = THEME2_PALETTES[Number(themeId)] || THEME2_PALETTES[2];
  const tabs = [
    { label: "About", icon: User, active: true, count: null },
    { label: "Experience", icon: Briefcase, count: 2 },
    { label: "Projects", icon: Code2, count: 3 },
    { label: "Services", icon: Layers, count: 4 },
    { label: "Skills", icon: Zap, count: 5 },
    { label: "Education", icon: GraduationCap, count: 2 },
  ];

  return (
    <div
      style={{ backgroundColor: p.bg, color: p.textPrimary }}
      className="w-[1024px] h-[768px] relative overflow-hidden flex flex-col"
    >
      {/* Top Bar */}
      <header
        className="px-10 h-14 flex items-center justify-between border-b shrink-0"
        style={{ backgroundColor: p.navBg, borderColor: p.border }}
      >
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: p.accent }} />
          <span className="font-bold text-base" style={{ color: p.textPrimary }}>
            Portfolio
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span
            className="px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5"
            style={{ backgroundColor: p.btnBg, color: p.btnText }}
          >
            <Download size={13} /> Download CV
          </span>
          <span
            className="p-1.5 rounded-xl border"
            style={{ backgroundColor: p.surface, borderColor: p.border, color: p.textPrimary }}
          >
            <QrCode size={15} />
          </span>
        </div>
      </header>

      {/* Main Dossier Body */}
      <div className="flex-1 px-10 py-6 space-y-5">
        {/* Identity Dossier Card */}
        <div
          className="rounded-3xl border overflow-hidden"
          style={{ backgroundColor: p.surface, borderColor: p.border }}
        >
          <div className="p-6 flex items-start gap-6" style={{ background: p.bandGrad }}>
            <div
              className="w-32 h-32 rounded-2xl overflow-hidden shrink-0 border-2"
              style={{ borderColor: p.accentBorder, backgroundColor: p.surfaceSubtle }}
            >
              <img
                src={adamData.urlimage}
                alt={adamData.fullname}
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="flex-1 min-w-0 space-y-2.5">
              <div>
                <h1 className="text-3xl font-bold tracking-tight" style={{ color: p.textPrimary }}>
                  {adamData.fullname}
                </h1>
                <p className="text-sm font-semibold mt-0.5" style={{ color: p.accent }}>
                  {adamData.category}
                </p>
              </div>
              <p className="text-xs leading-relaxed line-clamp-2" style={{ color: p.textSecondary }}>
                {adamData.about}
              </p>
              <div className="flex flex-wrap gap-2 pt-0.5">
                <span
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] border"
                  style={{ backgroundColor: p.surface, borderColor: p.border, color: p.textSecondary }}
                >
                  <MapPin size={12} style={{ color: p.accent }} /> {adamData.location}
                </span>
                <span
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] border"
                  style={{ backgroundColor: p.surface, borderColor: p.border, color: p.textSecondary }}
                >
                  <Mail size={12} style={{ color: p.accent }} /> {adamData.email}
                </span>
                <span
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] border"
                  style={{ backgroundColor: p.surface, borderColor: p.border, color: p.textSecondary }}
                >
                  <Phone size={12} style={{ color: p.accent }} /> {adamData.phoneNumber}
                </span>
              </div>
            </div>
          </div>

          {/* Segmented Tab Bar */}
          <div
            className="border-t px-5 py-2 flex items-center gap-1.5"
            style={{ borderColor: p.border, backgroundColor: p.surface }}
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <span
                  key={tab.label}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold whitespace-nowrap"
                  style={
                    tab.active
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
                >
                  <Icon size={13} />
                  <span>{tab.label}</span>
                  {tab.count !== null && (
                    <span
                      className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                      style={{ backgroundColor: p.surfaceSubtle, color: p.textMuted }}
                    >
                      {tab.count}
                    </span>
                  )}
                </span>
              );
            })}
          </div>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-2 gap-5">
          <div
            className="rounded-2xl border p-5 space-y-3"
            style={{ backgroundColor: p.surface, borderColor: p.border }}
          >
            <h3 className="text-sm font-bold flex items-center gap-2" style={{ color: p.textPrimary }}>
              <Briefcase size={15} style={{ color: p.accent }} /> Work Experience
            </h3>
            {adamData.experience.slice(0, 2).map((exp, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl border"
                style={{ backgroundColor: p.surfaceSubtle, borderColor: p.border }}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs font-bold" style={{ color: p.textPrimary }}>
                    {exp.role}
                  </p>
                  <span className="text-[10px]" style={{ color: p.textMuted }}>
                    {exp.startDate} - {exp.endDate}
                  </span>
                </div>
                <p className="text-[11px] font-medium mt-0.5" style={{ color: p.accent }}>
                  {exp.company}
                </p>
              </div>
            ))}
          </div>

          <div
            className="rounded-2xl border p-5 space-y-4"
            style={{ backgroundColor: p.surface, borderColor: p.border }}
          >
            <div>
              <h3 className="text-sm font-bold flex items-center gap-2 mb-2.5" style={{ color: p.textPrimary }}>
                <Globe size={15} style={{ color: p.accent }} /> Languages
              </h3>
              <div className="flex flex-wrap gap-2">
                {adamData.languages.map((l, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-medium border"
                    style={{
                      backgroundColor: p.surfaceSubtle,
                      borderColor: p.border,
                      color: p.textSecondary,
                    }}
                  >
                    {l}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold flex items-center gap-2 mb-2.5" style={{ color: p.textPrimary }}>
                <GraduationCap size={15} style={{ color: p.accent }} /> Education
              </h3>
              {adamData.education.slice(0, 1).map((edu, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl border"
                  style={{ backgroundColor: p.surfaceSubtle, borderColor: p.border }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-bold" style={{ color: p.textPrimary }}>
                      {edu.degree}
                    </p>
                    <span className="text-[10px]" style={{ color: p.textMuted }}>
                      {edu.startYear} - {edu.endYear}
                    </span>
                  </div>
                  <p className="text-[11px] mt-0.5" style={{ color: p.textSecondary }}>
                    {edu.school}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Pure static HTML/JSX replica of Themes 4, 5, 12 with Adam's data.
 */
function StaticSectionThemeHtml({ themeId }) {
  const adamData = getDemoPersona(themeId);
  const s = SECTION_THEME_STYLES[themeId] || SECTION_THEME_STYLES[4];

  return (
    <div className={`min-h-full relative overflow-hidden px-8 pt-5 pb-10 ${s.wrapperClass}`}>
      <div className="max-w-5xl mx-auto">
        {/* Toolbar */}
        <div className="flex justify-between items-center mb-7">
          <h1 className="text-white text-2xl font-bold">Portfolio</h1>
          <div className="flex gap-3">
            <span className="text-white bg-white/10 font-bold px-5 py-2.5 rounded-lg flex items-center gap-2 text-sm">
              <Download size={16} /> Download CV
            </span>
            <span className="p-2.5 bg-white/10 rounded-lg text-white border border-white/10">
              <QrCode size={18} />
            </span>
            <span className="p-2.5 bg-white/10 rounded-lg text-white border border-white/10">
              <Menu size={18} />
            </span>
          </div>
        </div>

        {/* Hero Content */}
        <div className="flex flex-row gap-10 items-start justify-between mb-6">
          <div className="flex-1">
            <p className={`font-semibold uppercase tracking-widest mb-2 text-sm ${s.accentText}`}>
              HELLO, I&apos;M
            </p>
            <h1 className="text-5xl font-black mb-3 text-white">{adamData.fullname}</h1>
            <p className={`text-xl font-semibold mb-3 inline-flex items-center gap-2.5 ${s.categoryText}`}>
              <span className="w-2 h-2 rounded-full bg-current shrink-0" />
              <span>{adamData.category}</span>
            </p>
            <p className="text-gray-300 text-sm leading-relaxed mb-4 max-w-xl">
              {adamData.about}
            </p>
            <div className="p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 space-y-1.5 text-sm">
              <div className="flex gap-2">
                <span className={`font-bold ${s.accentText}`}>Email:</span>
                <span className="text-gray-300">{adamData.email}</span>
              </div>
              <div className="flex gap-2">
                <span className={`font-bold ${s.accentText}`}>Location:</span>
                <span className="text-gray-300">{adamData.location}</span>
              </div>
              <div className="flex gap-2">
                <span className={`font-bold ${s.accentText}`}>Phone:</span>
                <span className="text-gray-300">{adamData.phoneNumber}</span>
              </div>
            </div>
          </div>

          <div className="relative shrink-0">
            <div className={`absolute -inset-2 bg-gradient-to-r ${s.photoGlow} rounded-3xl blur-2xl opacity-25`} />
            <img
              src={adamData.urlimage}
              alt={adamData.fullname}
              loading="lazy"
              className={`relative rounded-3xl border-2 shadow-2xl w-64 h-64 object-cover object-[50%_20%] ${s.photoBorder}`}
            />
          </div>
        </div>

        {/* Services Heading */}
        <div className="grid grid-cols-2 gap-4">
          {adamData.services.slice(0, 2).map((srv, idx) => (
            <div key={idx} className={`p-4 rounded-2xl border text-xs leading-relaxed text-gray-300 ${s.cardBg}`}>
              {srv}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Pure static HTML/JSX replica of Theme 11 (Space HUD) with Adam's data.
 */
function StaticTheme11Html({ colorVariant = "cyan" }) {
  const adamData = getDemoPersona(11);
  return (
    <div
      data-hud-variant={colorVariant}
      className="min-h-full bg-[#050510] text-cyan-50 overflow-hidden relative px-6 py-5"
    >
      {colorVariant !== "cyan" && (
        <style>{`
          [data-hud-variant="purple"] .text-cyan-400, [data-hud-variant="purple"] .text-cyan-300 { color: #c084fc !important; }
          [data-hud-variant="purple"] .border-cyan-500\\/30, [data-hud-variant="purple"] .border-cyan-900\\/50 { border-color: rgba(168, 85, 247, 0.4) !important; }
          [data-hud-variant="purple"] .bg-cyan-950\\/30, [data-hud-variant="purple"] .bg-cyan-900\\/25 { background-color: rgba(88, 28, 135, 0.3) !important; }
          [data-hud-variant="emerald"] .text-cyan-400, [data-hud-variant="emerald"] .text-cyan-300 { color: #34d399 !important; }
          [data-hud-variant="emerald"] .border-cyan-500\\/30, [data-hud-variant="emerald"] .border-cyan-900\\/50 { border-color: rgba(16, 185, 129, 0.4) !important; }
          [data-hud-variant="emerald"] .bg-cyan-950\\/30, [data-hud-variant="emerald"] .bg-cyan-900\\/25 { background-color: rgba(6, 78, 59, 0.3) !important; }
          [data-hud-variant="amber"] .text-cyan-400, [data-hud-variant="amber"] .text-cyan-300 { color: #fbbf24 !important; }
          [data-hud-variant="amber"] .border-cyan-500\\/30, [data-hud-variant="amber"] .border-cyan-900\\/50 { border-color: rgba(245, 158, 11, 0.4) !important; }
          [data-hud-variant="amber"] .bg-cyan-950\\/30, [data-hud-variant="amber"] .bg-cyan-900\\/25 { background-color: rgba(120, 53, 15, 0.3) !important; }
          [data-hud-variant="rose"] .text-cyan-400, [data-hud-variant="rose"] .text-cyan-300 { color: #fb7185 !important; }
          [data-hud-variant="rose"] .border-cyan-500\\/30, [data-hud-variant="rose"] .border-cyan-900\\/50 { border-color: rgba(244, 63, 94, 0.4) !important; }
          [data-hud-variant="rose"] .bg-cyan-950\\/30, [data-hud-variant="rose"] .bg-cyan-900\\/25 { background-color: rgba(136, 19, 55, 0.3) !important; }
          [data-hud-variant="blue"] .text-cyan-400, [data-hud-variant="blue"] .text-cyan-300 { color: #60a5fa !important; }
          [data-hud-variant="blue"] .border-cyan-500\\/30, [data-hud-variant="blue"] .border-cyan-900\\/50 { border-color: rgba(59, 130, 246, 0.4) !important; }
          [data-hud-variant="blue"] .bg-cyan-950\\/30, [data-hud-variant="blue"] .bg-cyan-900\\/25 { background-color: rgba(30, 58, 138, 0.3) !important; }
          [data-hud-variant="lime"] .text-cyan-400, [data-hud-variant="lime"] .text-cyan-300 { color: #a3e635 !important; }
          [data-hud-variant="lime"] .border-cyan-500\\/30, [data-hud-variant="lime"] .border-cyan-900\\/50 { border-color: rgba(132, 204, 22, 0.4) !important; }
          [data-hud-variant="lime"] .bg-cyan-950\\/30, [data-hud-variant="lime"] .bg-cyan-900\\/25 { background-color: rgba(63, 98, 18, 0.3) !important; }
          [data-hud-variant="orange"] .text-cyan-400, [data-hud-variant="orange"] .text-cyan-300 { color: #fb923c !important; }
          [data-hud-variant="orange"] .border-cyan-500\\/30, [data-hud-variant="orange"] .border-cyan-900\\/50 { border-color: rgba(249, 115, 22, 0.4) !important; }
          [data-hud-variant="orange"] .bg-cyan-950\\/30, [data-hud-variant="orange"] .bg-cyan-900\\/25 { background-color: rgba(124, 45, 18, 0.3) !important; }
          [data-hud-variant="pink"] .text-cyan-400, [data-hud-variant="pink"] .text-cyan-300 { color: #f472b6 !important; }
          [data-hud-variant="pink"] .border-cyan-500\\/30, [data-hud-variant="pink"] .border-cyan-900\\/50 { border-color: rgba(236, 72, 153, 0.4) !important; }
          [data-hud-variant="pink"] .bg-cyan-950\\/30, [data-hud-variant="pink"] .bg-cyan-900\\/25 { background-color: rgba(131, 24, 67, 0.3) !important; }
          [data-hud-variant="indigo"] .text-cyan-400, [data-hud-variant="indigo"] .text-cyan-300 { color: #818cf8 !important; }
          [data-hud-variant="indigo"] .border-cyan-500\\/30, [data-hud-variant="indigo"] .border-cyan-900\\/50 { border-color: rgba(99, 102, 241, 0.4) !important; }
          [data-hud-variant="indigo"] .bg-cyan-950\\/30, [data-hud-variant="indigo"] .bg-cyan-900\\/25 { background-color: rgba(49, 46, 129, 0.3) !important; }
          [data-hud-variant="teal"] .text-cyan-400, [data-hud-variant="teal"] .text-cyan-300 { color: #e2e8f0 !important; }
          [data-hud-variant="teal"] .border-cyan-500\\/30, [data-hud-variant="teal"] .border-cyan-900\\/50 { border-color: rgba(226, 232, 240, 0.35) !important; }
          [data-hud-variant="teal"] .bg-cyan-950\\/30, [data-hud-variant="teal"] .bg-cyan-900\\/25 { background-color: rgba(51, 65, 85, 0.3) !important; }
          [data-hud-variant="red"] .text-cyan-400, [data-hud-variant="red"] .text-cyan-300 { color: #e879f9 !important; }
          [data-hud-variant="red"] .border-cyan-500\\/30, [data-hud-variant="red"] .border-cyan-900\\/50 { border-color: rgba(217, 70, 239, 0.4) !important; }
          [data-hud-variant="red"] .bg-cyan-950\\/30, [data-hud-variant="red"] .bg-cyan-900\\/25 { background-color: rgba(112, 26, 117, 0.3) !important; }
          [data-hud-variant="yellow"] .text-cyan-400, [data-hud-variant="yellow"] .text-cyan-300 { color: #b91c1c !important; }
          [data-hud-variant="yellow"] .border-cyan-500\\/30, [data-hud-variant="yellow"] .border-cyan-900\\/50 { border-color: rgba(185, 28, 28, 0.42) !important; }
          [data-hud-variant="yellow"] .bg-cyan-950\\/30, [data-hud-variant="yellow"] .bg-cyan-900\\/25 { background-color: rgba(127, 29, 29, 0.3) !important; }
          [data-hud-variant="sky"] .text-cyan-400, [data-hud-variant="sky"] .text-cyan-300 { color: #4ade80 !important; }
          [data-hud-variant="sky"] .border-cyan-500\\/30, [data-hud-variant="sky"] .border-cyan-900\\/50 { border-color: rgba(74, 222, 128, 0.4) !important; }
          [data-hud-variant="sky"] .bg-cyan-950\\/30, [data-hud-variant="sky"] .bg-cyan-900\\/25 { background-color: rgba(20, 83, 45, 0.3) !important; }
        `}</style>
      )}
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-900/25 rounded-full blur-[90px]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-900/25 rounded-full blur-[90px]" />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* HUD Header */}
        <header className="flex justify-between items-center mb-8 border-b border-cyan-900/50 pb-4">
          <div className="flex items-center gap-2">
            <Rocket className="text-cyan-400" size={20} />
            <span className="text-xl font-bold tracking-widest uppercase text-white">
              PORTFOLIO
            </span>
          </div>
          <div className="flex gap-3">
            <span className="px-4 py-2 border border-cyan-500/30 bg-cyan-950/30 rounded text-cyan-400 font-bold text-xs flex items-center gap-2">
              <Download size={14} /> Download CV
            </span>
            <span className="p-2 border border-cyan-500/30 bg-cyan-950/30 rounded text-cyan-400">
              <QrCode size={16} />
            </span>
            <span className="p-2 border border-cyan-500/30 bg-cyan-950/30 rounded text-cyan-400">
              <Menu size={16} />
            </span>
          </div>
        </header>

        {/* Main 12-col HUD Interface */}
        <main className="grid grid-cols-12 gap-8">
          <div className="col-span-5 space-y-5">
            <div className="relative w-48 h-48 mx-auto rounded-full overflow-hidden border-4 border-cyan-500/30 shadow-[0_0_30px_rgba(34,211,238,0.25)]">
              <img
                src={adamData.urlimage}
                alt={adamData.fullname}
                loading="lazy"
                className="w-full h-full object-cover object-[50%_20%] rounded-2xl"
              />
            </div>

            <div>
              <h1 className="text-3xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                {adamData.fullname}
              </h1>
              <p className="text-sm text-cyan-200/80 inline-flex items-center gap-2 mb-4">
                <span className="w-2 h-2 rounded-full bg-cyan-400 shrink-0" />
                <span>{adamData.category}</span>
              </p>
              <div className="p-4 border border-cyan-500/20 bg-cyan-950/20 rounded-lg text-xs text-cyan-100/80 leading-relaxed">
                {adamData.about}
              </div>
            </div>
          </div>

          <div className="col-span-7 space-y-4">
            <div className="p-5 border border-cyan-500/20 bg-cyan-950/20 rounded-lg">
              <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider mb-3">
                &gt; SERVICES_MODULE
              </h3>
              <div className="space-y-2">
                {adamData.services.slice(0, 2).map((srv, idx) => (
                  <div key={idx} className="p-3 bg-cyan-950/30 border border-cyan-500/15 rounded text-xs text-cyan-100/80 leading-relaxed">
                    {srv}
                  </div>
                ))}
              </div>
            </div>

            <div className="p-5 border border-cyan-500/20 bg-cyan-950/20 rounded-lg">
              <h3 className="text-sm font-bold text-purple-400 uppercase tracking-wider mb-3">
                &gt; PROJECTS_LOG
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {adamData.projects.slice(0, 2).map((proj, idx) => (
                  <div key={idx} className="p-3 bg-cyan-950/30 border border-cyan-500/15 rounded text-xs">
                    <p className="font-bold text-cyan-300">{proj.title}</p>
                    <p className="text-cyan-100/60 mt-1 leading-relaxed">{proj.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

/**
 * Pure static HTML/JSX replica of Theme 14 (Bento & Glass) with Adam's data.
 */
function StaticTheme14Html({ colorVariant = "teal" }) {
  const adamData = getDemoPersona(14);
  const cardStyle = {
    background: "linear-gradient(145deg, rgba(24, 24, 27, 0.85), rgba(15, 15, 19, 0.92))",
  };
  return (
    <div
      data-bento-variant={colorVariant}
      className="min-h-full bg-[#09090b] text-zinc-100 relative overflow-hidden px-7 py-5"
    >
      {colorVariant !== "teal" && (
        <style>{`
          [data-bento-variant="violet"] .text-teal-400, [data-bento-variant="violet"] .text-teal-300 { color: #c084fc !important; }
          [data-bento-variant="violet"] .bg-teal-400 { background-color: #a855f7 !important; }
          [data-bento-variant="violet"] .bg-teal-500\\/15 { background-color: rgba(168, 85, 247, 0.2) !important; }
          [data-bento-variant="violet"] .border-teal-400\\/30 { border-color: rgba(192, 132, 252, 0.4) !important; }
          [data-bento-variant="amber"] .text-teal-400, [data-bento-variant="amber"] .text-teal-300 { color: #fbbf24 !important; }
          [data-bento-variant="amber"] .bg-teal-400 { background-color: #f59e0b !important; }
          [data-bento-variant="amber"] .bg-teal-500\\/15 { background-color: rgba(245, 158, 11, 0.2) !important; }
          [data-bento-variant="amber"] .border-teal-400\\/30 { border-color: rgba(251, 191, 36, 0.4) !important; }
          [data-bento-variant="sky"] .text-teal-400, [data-bento-variant="sky"] .text-teal-300 { color: #38bdf8 !important; }
          [data-bento-variant="sky"] .bg-teal-400 { background-color: #0ea5e9 !important; }
          [data-bento-variant="sky"] .bg-teal-500\\/15 { background-color: rgba(14, 165, 233, 0.2) !important; }
          [data-bento-variant="sky"] .border-teal-400\\/30 { border-color: rgba(56, 189, 248, 0.4) !important; }
          [data-bento-variant="rose"] .text-teal-400, [data-bento-variant="rose"] .text-teal-300 { color: #fb7185 !important; }
          [data-bento-variant="rose"] .bg-teal-400 { background-color: #f43f5e !important; }
          [data-bento-variant="rose"] .bg-teal-500\\/15 { background-color: rgba(244, 63, 94, 0.2) !important; }
          [data-bento-variant="rose"] .border-teal-400\\/30 { border-color: rgba(251, 113, 133, 0.4) !important; }
          [data-bento-variant="emerald"] .text-teal-400, [data-bento-variant="emerald"] .text-teal-300 { color: #34d399 !important; }
          [data-bento-variant="emerald"] .bg-teal-400 { background-color: #10b981 !important; }
          [data-bento-variant="emerald"] .bg-teal-500\\/15 { background-color: rgba(16, 185, 129, 0.2) !important; }
          [data-bento-variant="emerald"] .border-teal-400\\/30 { border-color: rgba(52, 211, 153, 0.4) !important; }
          [data-bento-variant="indigo"] .text-teal-400, [data-bento-variant="indigo"] .text-teal-300 { color: #818cf8 !important; }
          [data-bento-variant="indigo"] .bg-teal-400 { background-color: #6366f1 !important; }
          [data-bento-variant="indigo"] .bg-teal-500\\/15 { background-color: rgba(99, 102, 241, 0.2) !important; }
          [data-bento-variant="indigo"] .border-teal-400\\/30 { border-color: rgba(129, 140, 248, 0.4) !important; }
          [data-bento-variant="orange"] .text-teal-400, [data-bento-variant="orange"] .text-teal-300 { color: #fb923c !important; }
          [data-bento-variant="orange"] .bg-teal-400 { background-color: #f97316 !important; }
          [data-bento-variant="orange"] .bg-teal-500\\/15 { background-color: rgba(249, 115, 22, 0.2) !important; }
          [data-bento-variant="orange"] .border-teal-400\\/30 { border-color: rgba(251, 146, 60, 0.4) !important; }
          [data-bento-variant="pink"] .text-teal-400, [data-bento-variant="pink"] .text-teal-300 { color: #f472b6 !important; }
          [data-bento-variant="pink"] .bg-teal-400 { background-color: #ec4899 !important; }
          [data-bento-variant="pink"] .bg-teal-500\\/15 { background-color: rgba(236, 72, 153, 0.2) !important; }
          [data-bento-variant="pink"] .border-teal-400\\/30 { border-color: rgba(244, 114, 182, 0.4) !important; }
          [data-bento-variant="cyan"] .text-teal-400, [data-bento-variant="cyan"] .text-teal-300 { color: #e2e8f0 !important; }
          [data-bento-variant="cyan"] .bg-teal-400 { background-color: #e2e8f0 !important; }
          [data-bento-variant="cyan"] .bg-teal-500\\/15 { background-color: rgba(226, 232, 240, 0.16) !important; }
          [data-bento-variant="cyan"] .border-teal-400\\/30 { border-color: rgba(226, 232, 240, 0.38) !important; }
          [data-bento-variant="lime"] .text-teal-400, [data-bento-variant="lime"] .text-teal-300 { color: #a3e635 !important; }
          [data-bento-variant="lime"] .bg-teal-400 { background-color: #84cc16 !important; }
          [data-bento-variant="lime"] .bg-teal-500\\/15 { background-color: rgba(132, 204, 22, 0.2) !important; }
          [data-bento-variant="lime"] .border-teal-400\\/30 { border-color: rgba(163, 230, 53, 0.4) !important; }
          [data-bento-variant="red"] .text-teal-400, [data-bento-variant="red"] .text-teal-300 { color: #fde047 !important; }
          [data-bento-variant="red"] .bg-teal-400 { background-color: #facc15 !important; }
          [data-bento-variant="red"] .bg-teal-500\\/15 { background-color: rgba(250, 204, 21, 0.2) !important; }
          [data-bento-variant="red"] .border-teal-400\\/30 { border-color: rgba(253, 224, 71, 0.4) !important; }
          [data-bento-variant="fuchsia"] .text-teal-400, [data-bento-variant="fuchsia"] .text-teal-300 { color: #e879f9 !important; }
          [data-bento-variant="fuchsia"] .bg-teal-400 { background-color: #d946ef !important; }
          [data-bento-variant="fuchsia"] .bg-teal-500\\/15 { background-color: rgba(217, 70, 239, 0.2) !important; }
          [data-bento-variant="fuchsia"] .border-teal-400\\/30 { border-color: rgba(232, 121, 249, 0.4) !important; }
          [data-bento-variant="blue"] .text-teal-400, [data-bento-variant="blue"] .text-teal-300 { color: #60a5fa !important; }
          [data-bento-variant="blue"] .bg-teal-400 { background-color: #3b82f6 !important; }
          [data-bento-variant="blue"] .bg-teal-500\\/15 { background-color: rgba(59, 130, 246, 0.2) !important; }
          [data-bento-variant="blue"] .border-teal-400\\/30 { border-color: rgba(96, 165, 250, 0.4) !important; }
        `}</style>
      )}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="absolute -top-24 left-1/4 w-80 h-80 bg-teal-500/15 rounded-full blur-[90px]" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-violet-600/15 rounded-full blur-[90px]" />

      <div className="relative z-10 max-w-5xl mx-auto space-y-5">
        {/* Floating Top Bar */}
        <header>
          <nav
            style={cardStyle}
            className="border border-white/10 rounded-2xl px-5 py-2.5 flex items-center justify-between"
          >
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-teal-400 shadow-[0_0_10px_#2dd4bf]" />
              <span className="font-bold text-white text-sm">Portfolio</span>
            </div>
            <div className="flex items-center gap-5 text-xs text-zinc-400 font-medium">
              <span>Services</span>
              <span>Experience</span>
              <span>Skills</span>
              <span>Projects</span>
              <span>Education</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-3.5 py-1.5 rounded-xl bg-teal-400 text-zinc-950 font-bold text-xs flex items-center gap-1.5">
                <Download size={13} /> Download CV
              </span>
              <span className="p-1.5 rounded-xl bg-white/5 border border-white/10 text-white">
                <QrCode size={15} />
              </span>
            </div>
          </nav>
        </header>

        {/* Hero Bento Grid */}
        <section className="grid grid-cols-12 gap-4">
          <div
            style={cardStyle}
            className="col-span-8 border border-white/10 rounded-3xl p-6 flex flex-col justify-between relative overflow-hidden"
          >
            <div>
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] text-teal-400 mb-3">
                {adamData.location}
              </div>
              <h1 className="text-4xl font-extrabold tracking-tight text-white mb-2">
                {adamData.fullname}
              </h1>
              <p className="text-lg font-semibold bg-gradient-to-r from-teal-300 via-cyan-300 to-violet-400 bg-clip-text text-transparent mb-3">
                {adamData.category}
              </p>
              <p className="text-zinc-400 text-xs leading-relaxed">
                {adamData.about}
              </p>
            </div>
            <div className="flex gap-2 mt-4 pt-4 border-t border-white/10 text-xs font-semibold text-zinc-200">
              <span className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">GitHub</span>
              <span className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">LinkedIn</span>
              <span className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">Twitter</span>
            </div>
          </div>

          <div className="col-span-4 flex flex-col gap-4">
            <div
              style={cardStyle}
              className="border border-white/10 rounded-3xl p-4 flex items-center justify-center flex-1"
            >
              <img
                src={adamData.urlimage}
                alt={adamData.fullname}
                loading="lazy"
                className="w-36 h-36 rounded-3xl object-cover object-[50%_20%] border-2 border-teal-400/30 shadow-2xl"
              />
            </div>
            <div
              style={cardStyle}
              className="border border-white/10 rounded-3xl p-4 space-y-2 text-xs"
            >
              <div className="flex justify-between gap-2">
                <span className="text-zinc-500">Email</span>
                <span className="text-zinc-200 truncate">{adamData.email}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-zinc-500">Phone</span>
                <span className="text-zinc-200">{adamData.phoneNumber}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Services Row */}
        <section className="grid grid-cols-2 gap-4">
          {adamData.services.slice(0, 2).map((srv, idx) => (
            <div
              key={idx}
              style={cardStyle}
              className="border border-white/10 rounded-2xl p-4 text-xs text-zinc-300 leading-relaxed"
            >
              {srv}
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}

function StaticProThemeHtml({ themeId }) {
  const adamData = getDemoPersona(themeId);
  const c = PRO_THEME_CONFIGS[themeId] || PRO_THEME_CONFIGS[15];
  const cardStyle = {
    background: c.cardBg,
    border: `1px solid ${c.cardBorder}`,
  };
  const pillStyle = {
    background: c.accentSoft,
    border: `1px solid ${c.accentBorder}`,
    color: c.accent,
  };
  const btnStyle = {
    background: c.btnBg,
    color: c.btnText,
  };

  // Layout: Sidebar (Themes 17 & 18)
  if (c.layout === "sidebar") {
    return (
      <div
        style={{ background: c.bg, color: c.textPrimary }}
        className="w-[1024px] h-[768px] overflow-hidden relative flex"
      >
        <div
          className="absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl pointer-events-none"
          style={{ background: c.glow1 }}
        />
        {/* Left Sidebar */}
        <aside
          style={{ background: c.cardBg, borderRight: `1px solid ${c.cardBorder}` }}
          className="w-[310px] shrink-0 p-7 flex flex-col justify-between relative z-10"
        >
          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <img
                src={adamData.urlimage}
                alt={adamData.fullname}
                loading="lazy"
                className="w-20 h-20 rounded-2xl object-cover object-[50%_20%] shadow-lg"
                style={{ border: `2px solid ${c.accentBorder}` }}
              />
              <div>
                <h1 className="text-xl font-extrabold leading-tight">{adamData.fullname}</h1>
                <p className="text-xs font-semibold mt-1" style={{ color: c.accent }}>
                  {adamData.category}
                </p>
              </div>
            </div>

            <div className="space-y-2.5 text-xs" style={{ color: c.textSecondary }}>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5" style={{ color: c.accent }} />
                <span className="truncate">{adamData.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5" style={{ color: c.accent }} />
                <span>{adamData.phoneNumber}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5" style={{ color: c.accent }} />
                <span>{adamData.location}</span>
              </div>
            </div>

            <div className="space-y-1.5 pt-2 border-t" style={{ borderColor: c.cardBorder }}>
              {["About", "Services", "Skills", "Experience", "Projects"].map((nav, i) => (
                <div
                  key={nav}
                  className="px-3 py-2 rounded-xl text-xs font-semibold"
                  style={
                    i === 0
                      ? { background: c.accentSoft, color: c.accent }
                      : { color: c.textMuted }
                  }
                >
                  {nav}
                </div>
              ))}
            </div>
          </div>

          <div
            style={btnStyle}
            className="w-full py-2.5 rounded-xl text-center text-xs font-bold shadow"
          >
            Download CV
          </div>
        </aside>

        {/* Right Content */}
        <main className="flex-1 p-8 space-y-6 relative z-10 overflow-hidden">
          <div style={cardStyle} className="rounded-3xl p-6 space-y-3">
            <span
              style={pillStyle}
              className="inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider"
            >
              {c.name}
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight">About Me</h2>
            <p className="text-sm leading-relaxed" style={{ color: c.textSecondary }}>
              {adamData.about}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {adamData.services.slice(0, 2).map((srv, idx) => (
              <div key={idx} style={cardStyle} className="rounded-2xl p-5 space-y-2">
                <span className="text-xs font-bold" style={{ color: c.accent }}>
                  0{idx + 1}
                </span>
                <p className="text-xs leading-relaxed" style={{ color: c.textSecondary }}>
                  {srv}
                </p>
              </div>
            ))}
          </div>

          <div style={cardStyle} className="rounded-2xl p-5 space-y-3">
            <h3 className="text-sm font-bold">Core Skills</h3>
            <div className="flex flex-wrap gap-2">
              {adamData.skills.slice(0, 8).map((sk, i) => (
                <span
                  key={i}
                  style={{ background: c.surfaceBg, color: c.textSecondary, border: `1px solid ${c.cardBorder}` }}
                  className="px-3 py-1 rounded-lg text-xs font-medium"
                >
                  {sk}
                </span>
              ))}
            </div>
          </div>
        </main>
      </div>
    );
  }

  // Layout: Terminal / Developer (Themes 19 & 22)
  if (c.layout === "terminal") {
    return (
      <div
        style={{ background: c.bg, color: c.textPrimary }}
        className="w-[1024px] h-[768px] overflow-hidden relative p-8"
      >
        <div
          className="absolute -top-24 -right-24 w-80 h-80 rounded-full blur-3xl pointer-events-none"
          style={{ background: c.glow1 }}
        />
        {/* Terminal Header */}
        <header
          style={cardStyle}
          className="rounded-2xl px-5 py-3 flex items-center justify-between mb-6 relative z-10"
        >
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-500/80" />
            <span className="w-3 h-3 rounded-full bg-amber-400/80" />
            <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
            <span className="ml-3 text-xs font-bold" style={{ color: c.accent }}>
              ~/portfolio/{adamData.username}
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs" style={{ color: c.textMuted }}>
            <span>./about</span>
            <span>./skills</span>
            <span>./projects</span>
            <span style={btnStyle} className="px-3 py-1 rounded-lg font-bold">
              cv.pdf
            </span>
          </div>
        </header>

        {/* Terminal Hero */}
        <section style={cardStyle} className="rounded-2xl p-6 mb-5 grid grid-cols-12 gap-6 items-center relative z-10">
          <div className="col-span-8 space-y-3">
            <div className="text-xs font-bold" style={{ color: c.accent }}>
              $ whoami --verbose
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight">{adamData.fullname}</h1>
            <p className="text-base font-semibold" style={{ color: c.accent2 }}>
              &gt; {adamData.category}
            </p>
            <p className="text-xs leading-relaxed" style={{ color: c.textSecondary }}>
              {adamData.about}
            </p>
          </div>
          <div className="col-span-4 flex justify-end">
            <img
              src={adamData.urlimage}
              alt={adamData.fullname}
              loading="lazy"
              className="w-44 h-44 rounded-2xl object-cover object-[50%_20%] shadow-2xl"
              style={{ border: `2px solid ${c.accentBorder}` }}
            />
          </div>
        </section>

        {/* Skills & Services Grid */}
        <section className="grid grid-cols-12 gap-5 relative z-10">
          <div style={cardStyle} className="col-span-5 rounded-2xl p-5 space-y-3">
            <div className="text-xs font-bold" style={{ color: c.accent }}>
              $ cat skills.json
            </div>
            <div className="flex flex-wrap gap-2">
              {adamData.skills.slice(0, 8).map((sk, i) => (
                <span key={i} style={pillStyle} className="px-2.5 py-1 rounded-md text-[11px] font-semibold">
                  {sk}
                </span>
              ))}
            </div>
          </div>
          <div style={cardStyle} className="col-span-7 rounded-2xl p-5 space-y-3">
            <div className="text-xs font-bold" style={{ color: c.accent }}>
              $ ls ./services
            </div>
            <div className="space-y-2">
              {adamData.services.slice(0, 2).map((srv, i) => (
                <div
                  key={i}
                  style={{ background: c.surfaceBg, color: c.textSecondary }}
                  className="p-3 rounded-xl text-xs leading-relaxed"
                >
                  {srv}
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  // Layout: Editorial Magazine (Themes 16 & 23)
  if (c.layout === "editorial") {
    return (
      <div
        style={{ background: c.bg, color: c.textPrimary }}
        className="w-[1024px] h-[768px] overflow-hidden relative px-10 py-7"
      >
        <header
          className="flex items-center justify-between pb-4 mb-7 border-b"
          style={{ borderColor: c.cardBorder }}
        >
          <span className="text-lg font-extrabold tracking-tight">{adamData.fullname}</span>
          <div className="flex items-center gap-6 text-xs font-semibold" style={{ color: c.textMuted }}>
            <span>About</span>
            <span>Services</span>
            <span>Experience</span>
            <span>Projects</span>
          </div>
          <span style={btnStyle} className="px-4 py-2 rounded-full text-xs font-bold">
            Download CV
          </span>
        </header>

        <section className="grid grid-cols-12 gap-8 items-center mb-7">
          <div className="col-span-7 space-y-4">
            <span
              style={pillStyle}
              className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest"
            >
              {adamData.category}
            </span>
            <h1 className="text-5xl font-black tracking-tight leading-none">
              {adamData.fullname}
            </h1>
            <p className="text-sm leading-relaxed" style={{ color: c.textSecondary }}>
              {adamData.about}
            </p>
            <div className="flex items-center gap-4 pt-1 text-xs font-medium" style={{ color: c.textMuted }}>
              <span>{adamData.location}</span>
              <span>•</span>
              <span>{adamData.email}</span>
            </div>
          </div>
          <div className="col-span-5 flex justify-end">
            <div
              style={{ border: `1px solid ${c.cardBorder}`, background: c.cardBg }}
              className="p-3 rounded-3xl shadow-xl"
            >
              <img
                src={adamData.urlimage}
                alt={adamData.fullname}
                loading="lazy"
                className="w-56 h-60 rounded-2xl object-cover object-[50%_20%]"
              />
            </div>
          </div>
        </section>

        <section className="grid grid-cols-3 gap-4 pt-5 border-t" style={{ borderColor: c.cardBorder }}>
          {adamData.services.slice(0, 3).map((srv, idx) => (
            <div key={idx} style={cardStyle} className="rounded-2xl p-4 space-y-2">
              <div className="text-xs font-bold" style={{ color: c.accent }}>
                0{idx + 1} / SERVICE
              </div>
              <p className="text-xs leading-relaxed" style={{ color: c.textSecondary }}>
                {srv}
              </p>
            </div>
          ))}
        </section>
      </div>
    );
  }

  // Layout: Centered Glass / Spotlight (Themes 20 & 21)
  if (c.layout === "centered") {
    return (
      <div
        style={{ background: c.bg, color: c.textPrimary }}
        className="w-[1024px] h-[768px] overflow-hidden relative px-10 py-6"
      >
        <div
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-[500px] h-[260px] rounded-full blur-3xl pointer-events-none"
          style={{ background: c.glow1 }}
        />
        <header className="flex justify-center mb-6 relative z-10">
          <div
            style={cardStyle}
            className="px-6 py-2.5 rounded-full flex items-center gap-6 text-xs font-semibold shadow-lg"
          >
            <span className="font-extrabold" style={{ color: c.accent }}>
              {adamData.fullname}
            </span>
            <span style={{ color: c.textMuted }}>Services</span>
            <span style={{ color: c.textMuted }}>Skills</span>
            <span style={{ color: c.textMuted }}>Projects</span>
            <span style={btnStyle} className="px-3.5 py-1.5 rounded-full font-bold">
              CV
            </span>
          </div>
        </header>

        <section className="text-center max-w-2xl mx-auto space-y-3.5 mb-7 relative z-10">
          <img
            src={adamData.urlimage}
            alt={adamData.fullname}
            loading="lazy"
            className="w-28 h-28 rounded-full object-cover object-[50%_20%] mx-auto shadow-2xl"
            style={{ border: `3px solid ${c.accentBorder}` }}
          />
          <span
            style={pillStyle}
            className="inline-block px-3.5 py-1 rounded-full text-xs font-bold"
          >
            {adamData.category}
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight">{adamData.fullname}</h1>
          <p className="text-sm leading-relaxed" style={{ color: c.textSecondary }}>
            {adamData.about}
          </p>
        </section>

        <section className="grid grid-cols-3 gap-4 relative z-10">
          {adamData.services.slice(0, 3).map((srv, idx) => (
            <div key={idx} style={cardStyle} className="rounded-3xl p-5 text-center space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider" style={{ color: c.accent }}>
                Service 0{idx + 1}
              </div>
              <p className="text-xs leading-relaxed" style={{ color: c.textSecondary }}>
                {srv}
              </p>
            </div>
          ))}
        </section>
      </div>
    );
  }

  // Default Layout: Bento Grid (Themes 15 & 24)
  return (
    <div
      style={{ background: c.bg, color: c.textPrimary }}
      className="w-[1024px] h-[768px] overflow-hidden relative px-8 py-6"
    >
      <div
        className="absolute -top-24 -right-24 w-80 h-80 rounded-full blur-3xl pointer-events-none"
        style={{ background: c.glow1 }}
      />
      <div
        className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full blur-3xl pointer-events-none"
        style={{ background: c.glow2 }}
      />

      {/* Top Header */}
      <header
        style={cardStyle}
        className="rounded-2xl px-6 py-3 flex items-center justify-between mb-6 relative z-10"
      >
        <div className="flex items-center gap-3">
          <span
            style={{ background: c.btnBg, color: c.btnText }}
            className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black"
          >
            {adamData.fullname.charAt(0)}
          </span>
          <span className="font-bold text-sm">{adamData.fullname}</span>
        </div>
        <div className="flex items-center gap-5 text-xs font-medium" style={{ color: c.textMuted }}>
          <span>About</span>
          <span>Services</span>
          <span>Experience</span>
          <span>Projects</span>
        </div>
        <span style={btnStyle} className="px-4 py-1.5 rounded-xl text-xs font-bold">
          Download CV
        </span>
      </header>

      {/* Bento Hero */}
      <section className="grid grid-cols-12 gap-4 mb-4 relative z-10">
        <div style={cardStyle} className="col-span-8 rounded-3xl p-6 flex flex-col justify-between">
          <div className="space-y-3">
            <span style={pillStyle} className="inline-block px-3 py-1 rounded-full text-xs font-bold">
              {adamData.category}
            </span>
            <h1 className="text-4xl font-black tracking-tight">{adamData.fullname}</h1>
            <p className="text-sm leading-relaxed" style={{ color: c.textSecondary }}>
              {adamData.about}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 pt-4 mt-4 border-t" style={{ borderColor: c.cardBorder }}>
            {adamData.skills.slice(0, 6).map((sk, i) => (
              <span
                key={i}
                style={{ background: c.surfaceBg, color: c.textSecondary }}
                className="px-3 py-1 rounded-lg text-xs font-semibold"
              >
                {sk}
              </span>
            ))}
          </div>
        </div>

        <div className="col-span-4 flex flex-col gap-4">
          <div style={cardStyle} className="rounded-3xl p-5 flex items-center justify-center flex-1">
            <img
              src={adamData.urlimage}
              alt={adamData.fullname}
              loading="lazy"
              className="w-40 h-40 rounded-3xl object-cover object-[50%_20%] shadow-2xl"
              style={{ border: `2px solid ${c.accentBorder}` }}
            />
          </div>
          <div style={cardStyle} className="rounded-3xl p-4 space-y-2 text-xs">
            <div className="flex justify-between gap-2">
              <span style={{ color: c.textMuted }}>Location</span>
              <span className="font-semibold">{adamData.location}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span style={{ color: c.textMuted }}>Email</span>
              <span className="font-semibold truncate">{adamData.email}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Row */}
      <section className="grid grid-cols-2 gap-4 relative z-10">
        {adamData.services.slice(0, 2).map((srv, idx) => (
          <div key={idx} style={cardStyle} className="rounded-2xl p-4 text-xs leading-relaxed" >
            <span className="font-bold mr-2" style={{ color: c.accent }}>0{idx + 1}.</span>
            <span style={{ color: c.textSecondary }}>{srv}</span>
          </div>
        ))}
      </section>
    </div>
  );
}

function renderStaticThemeHtml(themeId) {
  if ([1, 25, 26, 27, 84, 85, 86, 87, 337, 338, 339, 340, 341, 342].includes(themeId)) {
    return <StaticTheme1Html themeId={themeId} />;
  }
  if (themeId === 11) return <StaticTheme11Html colorVariant="cyan" />;
  if (themeId === 28) return <StaticTheme11Html colorVariant="purple" />;
  if (themeId === 29) return <StaticTheme11Html colorVariant="emerald" />;
  if (themeId === 30) return <StaticTheme11Html colorVariant="amber" />;
  if (themeId === 93) return <StaticTheme11Html colorVariant="rose" />;
  if (themeId === 94) return <StaticTheme11Html colorVariant="blue" />;
  if (themeId === 95) return <StaticTheme11Html colorVariant="lime" />;
  if (themeId === 96) return <StaticTheme11Html colorVariant="orange" />;
  if (themeId === 355) return <StaticTheme11Html colorVariant="pink" />;
  if (themeId === 356) return <StaticTheme11Html colorVariant="indigo" />;
  if (themeId === 357) return <StaticTheme11Html colorVariant="teal" />;
  if (themeId === 358) return <StaticTheme11Html colorVariant="red" />;
  if (themeId === 359) return <StaticTheme11Html colorVariant="yellow" />;
  if (themeId === 360) return <StaticTheme11Html colorVariant="sky" />;
  if (themeId === 14) return <StaticTheme14Html colorVariant="teal" />;
  if (themeId === 31) return <StaticTheme14Html colorVariant="violet" />;
  if (themeId === 32) return <StaticTheme14Html colorVariant="amber" />;
  if (themeId === 33) return <StaticTheme14Html colorVariant="sky" />;
  if (themeId === 97) return <StaticTheme14Html colorVariant="rose" />;
  if (themeId === 98) return <StaticTheme14Html colorVariant="emerald" />;
  if (themeId === 99) return <StaticTheme14Html colorVariant="indigo" />;
  if (themeId === 100) return <StaticTheme14Html colorVariant="orange" />;
  if (themeId === 361) return <StaticTheme14Html colorVariant="pink" />;
  if (themeId === 362) return <StaticTheme14Html colorVariant="cyan" />;
  if (themeId === 363) return <StaticTheme14Html colorVariant="lime" />;
  if (themeId === 364) return <StaticTheme14Html colorVariant="red" />;
  if (themeId === 365) return <StaticTheme14Html colorVariant="fuchsia" />;
  if (themeId === 366) return <StaticTheme14Html colorVariant="blue" />;
  if (SIGNATURE_THEME_CONFIGS[themeId]) return <StaticSignaturePreview themeId={themeId} />;
  if (ELITE_THEME_CONFIGS[themeId]) return <StaticElitePreview themeId={themeId} />;
  if (PRO_THEME_CONFIGS[themeId]) return <StaticProThemeHtml themeId={themeId} />;
  if ([4, 5, 12, 88, 89, 90, 91, 92, 349, 350, 351, 352, 353, 354].includes(themeId)) return <StaticSectionThemeHtml themeId={themeId} />;
  return <StaticTabbedThemeHtml themeId={themeId} />;
}

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Scales the exact 1024px desktop HTML replica of each theme smoothly to fit any card size.
 */
export function ThemeMiniPreview({ themeId }) {
  const containerRef = useRef(null);
  const [scale, setScale] = useState(null);

  useIsomorphicLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setScale(width / 1024);
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      dir="ltr"
      className="w-full h-full relative overflow-hidden select-none pointer-events-none"
    >
      <div
        className={`transition-opacity duration-200 ${scale !== null ? "opacity-100" : "opacity-0"}`}
        style={{
          width: "1024px",
          height: "768px",
          transform: `scale(${scale ?? 0.5})`,
          transformOrigin: "top left",
        }}
      >
        {renderStaticThemeHtml(themeId)}
      </div>
    </div>
  );
}

/**
 * Lazy-loaded full live Theme component rendered with Adam Carter's demo data.
 */
export function LiveThemePreview({ themeId, displayLanguage = "en" }) {
  const [dict, setDict] = useState(null);

  useEffect(() => {
    let active = true;
    getTranslation(displayLanguage || "en").then((res) => {
      if (active) setDict(res || {});
    });
    return () => {
      active = false;
    };
  }, [displayLanguage]);

  const persona = getDemoPersona(themeId);
  const demoUser = {
    ...persona,
    theme: themeId,
    displayLanguage: displayLanguage || "en",
  };

  return (
    <div className="w-full relative overflow-x-clip">
      <DynamicThemeResolver
        themeId={themeId}
        userDetails={demoUser}
        content={dict}
      />
    </div>
  );
}
