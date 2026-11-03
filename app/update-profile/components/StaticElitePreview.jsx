"use client";
import React from "react";
import { Mail, MapPin, Phone, Sparkles } from "../../components/lucide-react";
import { getDemoPersona } from "../../data/demoPersonas";
import { ELITE_THEME_CONFIGS } from "../../components/themes/eliteThemeConfigs";

export default function StaticElitePreview({ themeId }) {
  const adamData = getDemoPersona(themeId);
  const c = ELITE_THEME_CONFIGS[themeId] || ELITE_THEME_CONFIGS[44];
  const layout = c.layout;

  const isBrutal = layout === "brutal-studio";
  const isSwiss = layout === "swiss-poster";
  const isMagazine = layout === "magazine-press";

  const cardStyle = isBrutal
    ? {
        background: c.cardBg,
        border: `2px solid ${c.cardBorder}`,
        boxShadow: `6px 6px 0px ${c.shadowColor}`,
      }
    : {
        background: c.cardBg,
        border: `1px solid ${c.cardBorder}`,
      };

  const btnStyle = isBrutal
    ? {
        background: c.btnBg,
        color: c.btnText,
        border: `2px solid ${c.cardBorder}`,
        boxShadow: `3px 3px 0px ${c.shadowColor}`,
      }
    : {
        background: c.btnBg,
        color: c.btnText,
      };

  const badgeStyle = isBrutal
    ? {
        background: c.accent,
        color: c.btnText,
        border: `2px solid ${c.cardBorder}`,
        boxShadow: `3px 3px 0px ${c.shadowColor}`,
      }
    : {
        background: c.accentSoft,
        border: `1px solid ${c.accentBorder}`,
        color: c.accent,
      };

  const topBar = (
    <header
      style={{
        background: c.bg,
        borderBottom: isBrutal
          ? `2px solid ${c.cardBorder}`
          : isMagazine
          ? `4px double ${c.cardBorder}`
          : `1px solid ${c.cardBorder}`,
      }}
      className="px-8 py-3 flex items-center justify-between shrink-0"
    >
      <div className="flex items-center gap-2">
        <span
          className={`w-3 h-3 ${isSwiss ? "rounded-none" : "rounded-full"}`}
          style={{ background: c.accent }}
        />
        <span
          className={`font-extrabold text-sm ${
            isMagazine ? "uppercase tracking-[0.2em]" : ""
          }`}
        >
          Portfolio
        </span>
      </div>
      <div className="flex items-center gap-5 text-xs font-semibold opacity-75">
        <span>Services</span>
        <span>Experience</span>
        <span>Projects</span>
      </div>
      <span
        style={btnStyle}
        className={`px-3.5 py-1.5 text-xs font-bold ${
          isSwiss ? "rounded-none" : "rounded-lg"
        }`}
      >
        Download CV
      </span>
    </header>
  );

  // =========================================================================
  // 11. SPLIT STAGE — Full-Bleed 50/50 Portrait Half + Solid Editorial Half
  // =========================================================================
  if (layout === "split-stage") {
    return (
      <div
        style={{ background: c.bg, color: c.textPrimary }}
        className="w-[1024px] h-[768px] overflow-hidden flex flex-col"
      >
        {topBar}
        <div
          className="grid grid-cols-2 border-b h-[470px]"
          style={{ borderColor: c.cardBorder }}
        >
          {/* Left 50% Full-Bleed Portrait */}
          <div className="relative h-full overflow-hidden bg-black">
            <img
              src={adamData.urlimage}
              alt={adamData.fullname}
              loading="lazy"
              className="w-full h-full object-cover object-[50%_20%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
            <div className="absolute bottom-6 left-7 right-7 text-white space-y-1.5">
              <span
                className="inline-block px-3 py-1 rounded-full text-[11px] font-extrabold uppercase"
                style={{ background: c.accent, color: c.btnText }}
              >
                {adamData.category}
              </span>
              <h1 className="text-4xl font-extrabold leading-tight">
                {adamData.fullname}
              </h1>
              <p className="text-xs text-white/80">{adamData.location}</p>
            </div>
          </div>

          {/* Right 50% Solid Editorial Bio + Contact Table */}
          <div
            className="p-9 flex flex-col justify-between"
            style={{ background: c.bandBg }}
          >
            <div className="space-y-4">
              <div className="w-12 h-1" style={{ background: c.accent }} />
              <p className="text-base leading-relaxed font-medium">
                {adamData.about}
              </p>
            </div>
            <div
              className="divide-y border-y text-xs"
              style={{ borderColor: c.cardBorder }}
            >
              <div className="py-2.5 flex justify-between">
                <span style={{ color: c.textMuted }}>Email</span>
                <span className="font-bold">{adamData.email}</span>
              </div>
              <div className="py-2.5 flex justify-between">
                <span style={{ color: c.textMuted }}>Phone</span>
                <span className="font-bold">{adamData.phoneNumber}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Hairline Table Experience Preview */}
        <div className="px-9 py-5 flex-1">
          <div
            className="divide-y border-y"
            style={{ borderColor: c.cardBorder }}
          >
            {adamData.experience.slice(0, 2).map((ex, i) => (
              <div
                key={i}
                className="py-3.5 grid grid-cols-12 gap-4 items-baseline text-xs"
              >
                <span
                  className="col-span-3 font-extrabold"
                  style={{ color: c.accent }}
                >
                  {ex.startDate} - {ex.endDate}
                </span>
                <span className="col-span-4 font-extrabold text-sm">
                  {ex.role || ex.title}
                </span>
                <span
                  className="col-span-5 truncate"
                  style={{ color: c.textSecondary }}
                >
                  {ex.company}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 12. SWISS POSTER — Giant 100%-Width Poster Headline + 3-Col Sharp 0px Grid
  // =========================================================================
  if (isSwiss) {
    return (
      <div
        style={{ background: c.bg, color: c.textPrimary }}
        className="w-[1024px] h-[768px] overflow-hidden flex flex-col"
      >
        {topBar}
        <div className="p-7 flex-1 flex flex-col gap-5">
          <div
            className="border-2"
            style={{ borderColor: c.cardBorder, background: c.cardBg }}
          >
            <div
              className="p-6 border-b-2"
              style={{ borderColor: c.cardBorder }}
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="w-3 h-3" style={{ background: c.accent }} />
                <span
                  className="text-xs font-extrabold uppercase tracking-[0.22em]"
                  style={{ color: c.accent }}
                >
                  {adamData.category}
                </span>
              </div>
              <h1 className="text-6xl font-extrabold uppercase tracking-tight leading-none">
                {adamData.fullname}
              </h1>
            </div>
            <div className="grid grid-cols-12 h-[245px]">
              <div
                className="col-span-4 border-r overflow-hidden"
                style={{ borderColor: c.cardBorder }}
              >
                <img
                  src={adamData.urlimage}
                  alt={adamData.fullname}
                  loading="lazy"
                  className="w-full h-full object-cover object-[50%_20%]"
                />
              </div>
              <div
                className="col-span-5 p-6 border-r flex flex-col justify-between"
                style={{ borderColor: c.cardBorder }}
              >
                <p
                  className="text-xs leading-relaxed font-medium"
                  style={{ color: c.textSecondary }}
                >
                  {adamData.about}
                </p>
              </div>
              <div
                className="col-span-3 p-5 space-y-3 text-[11px]"
                style={{ background: c.surface }}
              >
                <div>
                  <div
                    className="font-extrabold uppercase"
                    style={{ color: c.accent }}
                  >
                    LOCATION
                  </div>
                  <div className="font-bold">{adamData.location}</div>
                </div>
                <div>
                  <div
                    className="font-extrabold uppercase"
                    style={{ color: c.accent }}
                  >
                    EMAIL
                  </div>
                  <div className="font-bold truncate">{adamData.email}</div>
                </div>
                <div>
                  <div
                    className="font-extrabold uppercase"
                    style={{ color: c.accent }}
                  >
                    PHONE
                  </div>
                  <div className="font-bold">{adamData.phoneNumber}</div>
                </div>
              </div>
            </div>
          </div>

          <div
            className="grid grid-cols-12 pt-4 border-t-2 gap-5"
            style={{ borderColor: c.cardBorder }}
          >
            <div className="col-span-3">
              <span
                className="inline-block px-2 py-0.5 text-xs font-extrabold mb-1"
                style={{ background: c.accent, color: c.btnText }}
              >
                01
              </span>
              <h2 className="text-xl font-extrabold uppercase">Services</h2>
            </div>
            <div
              className="col-span-9 grid grid-cols-2 border-t border-l"
              style={{ borderColor: c.cardBorder }}
            >
              {adamData.services.slice(0, 2).map((s, i) => (
                <div
                  key={i}
                  className="p-4 border-b border-r text-xs leading-relaxed"
                  style={{ borderColor: c.cardBorder, background: c.cardBg }}
                >
                  {s}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 13. BRUTAL STUDIO — Color-Blocked Banner + Tilted Polaroid + Hard Shadows
  // =========================================================================
  if (isBrutal) {
    return (
      <div
        style={{ background: c.bg, color: c.textPrimary }}
        className="w-[1024px] h-[768px] overflow-hidden flex flex-col"
      >
        {topBar}
        <div
          className="px-8 py-8 border-b-2 grid grid-cols-12 gap-7 items-center"
          style={{ background: c.bandBg, borderColor: c.cardBorder }}
        >
          <div className="col-span-4 flex justify-center">
            <div
              className="p-3 pb-6 rounded-2xl -rotate-3 w-56"
              style={cardStyle}
            >
              <img
                src={adamData.urlimage}
                alt={adamData.fullname}
                loading="lazy"
                className="w-full h-48 rounded-xl object-cover object-[50%_20%] border-2"
                style={{ borderColor: c.cardBorder }}
              />
              <div className="mt-2.5 text-center text-[11px] font-extrabold uppercase truncate">
                {adamData.category}
              </div>
            </div>
          </div>
          <div style={cardStyle} className="col-span-8 rounded-2xl p-6 space-y-3">
            <span
              style={badgeStyle}
              className="inline-block px-3 py-1 rounded-lg text-xs font-extrabold uppercase"
            >
              {adamData.category}
            </span>
            <h1 className="text-4xl font-extrabold leading-tight">
              {adamData.fullname}
            </h1>
            <p className="text-xs font-medium leading-relaxed">
              {adamData.about}
            </p>
          </div>
        </div>

        <div className="p-8 space-y-5 flex-1">
          <div className="flex flex-wrap gap-2.5">
            {adamData.skills.slice(0, 7).map((sk, i) => (
              <span
                key={i}
                style={{
                  background: i % 3 === 0 ? c.accent : c.cardBg,
                  color: i % 3 === 0 ? c.btnText : c.textPrimary,
                  border: `2px solid ${c.cardBorder}`,
                  boxShadow: `3px 3px 0px ${c.shadowColor}`,
                }}
                className="px-3.5 py-1.5 rounded-lg text-xs font-extrabold"
              >
                {sk}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-5">
            {adamData.services.slice(0, 3).map((s, i) => (
              <div key={i} style={cardStyle} className="rounded-xl overflow-hidden">
                <div
                  className="px-3.5 py-1.5 text-xs font-extrabold border-b-2"
                  style={{
                    background: i % 2 === 0 ? c.accent : c.surface,
                    color: i % 2 === 0 ? c.btnText : c.textPrimary,
                    borderColor: c.cardBorder,
                  }}
                >
                  #0{i + 1}
                </div>
                <p className="p-3.5 text-xs font-semibold leading-relaxed">
                  {s}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 14. MAGAZINE PRESS — Newspaper Masthead + 3-Col Feature Spread
  // =========================================================================
  if (isMagazine) {
    return (
      <div
        style={{ background: c.bg, color: c.textPrimary }}
        className="w-[1024px] h-[768px] overflow-hidden flex flex-col"
      >
        {topBar}
        <div className="px-10 py-6 space-y-6 flex-1">
          <div
            className="text-center py-4 border-y-4"
            style={{ borderColor: c.cardBorder, borderStyle: "double" }}
          >
            <div
              className="text-[11px] font-bold uppercase tracking-[0.28em] mb-1.5"
              style={{ color: c.accent }}
            >
              {adamData.category} • {adamData.location}
            </div>
            <h1 className="text-5xl font-extrabold tracking-tight leading-none">
              {adamData.fullname}
            </h1>
          </div>

          <div className="grid grid-cols-12 gap-7 items-start">
            <div className="col-span-5 space-y-3">
              <p
                className="text-sm leading-relaxed"
                style={{ color: c.textSecondary }}
              >
                {adamData.about}
              </p>
            </div>
            <div className="col-span-4">
              <div
                className="p-2 border"
                style={{ borderColor: c.cardBorder, background: c.cardBg }}
              >
                <img
                  src={adamData.urlimage}
                  alt={adamData.fullname}
                  loading="lazy"
                  className="w-full h-64 object-cover object-[50%_20%]"
                />
              </div>
            </div>
            <div
              className="col-span-3 p-4 border space-y-3 text-xs"
              style={{ borderColor: c.cardBorder, background: c.bandBg }}
            >
              <div className="pb-2 border-b" style={{ borderColor: c.cardBorder }}>
                <div className="text-[10px] font-bold uppercase tracking-widest" style={{ color: c.accent }}>EMAIL</div>
                <div className="font-semibold truncate">{adamData.email}</div>
              </div>
              <div className="pb-2 border-b" style={{ borderColor: c.cardBorder }}>
                <div className="text-[10px] font-bold uppercase tracking-widest" style={{ color: c.accent }}>PHONE</div>
                <div className="font-semibold">{adamData.phoneNumber}</div>
              </div>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-widest" style={{ color: c.accent }}>LOCATION</div>
                <div className="font-semibold">{adamData.location}</div>
              </div>
            </div>
          </div>

          <div
            className="py-3 border-y flex flex-wrap gap-x-4 gap-y-1.5 text-sm font-bold"
            style={{ borderColor: c.cardBorder }}
          >
            {adamData.skills.slice(0, 8).map((sk, i) => (
              <span key={i} className="inline-flex items-center gap-4">
                <span>{sk}</span>
                {i < 7 && <span style={{ color: c.accent }}>•</span>}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 15. FOLDER TABS — Compact Profile Dock + Interactive Folder Tab Workspace
  // =========================================================================
  if (layout === "folder-tabs") {
    return (
      <div
        style={{ background: c.bg, color: c.textPrimary }}
        className="w-[1024px] h-[768px] overflow-hidden flex flex-col"
      >
        {topBar}
        <div className="px-10 py-6 space-y-5 flex-1">
          <div
            style={cardStyle}
            className="rounded-3xl p-6 flex items-center gap-6 shadow-lg"
          >
            <img
              src={adamData.urlimage}
              alt={adamData.fullname}
              loading="lazy"
              className="w-24 h-24 rounded-full object-cover object-[50%_20%] shrink-0"
              style={{ border: `3px solid ${c.accent}` }}
            />
            <div className="space-y-1.5 flex-1">
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-extrabold">{adamData.fullname}</h1>
                <span
                  style={badgeStyle}
                  className="px-3 py-0.5 rounded-full text-xs font-bold"
                >
                  {adamData.category}
                </span>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: c.textSecondary }}>
                {adamData.about}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {["Services", "Experience", "Projects", "Skills", "Education"].map(
              (tab, idx) => (
                <span
                  key={tab}
                  style={
                    idx === 0
                      ? btnStyle
                      : {
                          background: c.cardBg,
                          border: `1px solid ${c.cardBorder}`,
                          color: c.textSecondary,
                        }
                  }
                  className="px-5 py-2.5 rounded-2xl text-xs font-bold"
                >
                  {tab}
                </span>
              )
            )}
          </div>

          <div style={cardStyle} className="rounded-3xl p-6 space-y-4">
            <div className="flex items-center gap-2 font-extrabold text-lg">
              <Sparkles size={16} style={{ color: c.accent }} />
              <span>Services</span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {adamData.services.slice(0, 4).map((s, i) => (
                <div
                  key={i}
                  style={{
                    background: c.surface,
                    border: `1px solid ${c.cardBorder}`,
                  }}
                  className="rounded-2xl p-4 flex items-start gap-3"
                >
                  <span
                    style={badgeStyle}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-extrabold shrink-0"
                  >
                    0{i + 1}
                  </span>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: c.textSecondary }}
                  >
                    {s}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 16. PAPER RESUME — Floating Physical Luxury A4 CV Sheet (2-Col Rail)
  // =========================================================================
  if (layout === "paper-resume") {
    return (
      <div
        style={{ background: c.bg, color: c.textPrimary }}
        className="w-[1024px] h-[768px] overflow-hidden flex flex-col"
      >
        {topBar}
        <div className="px-10 py-6 flex-1">
          <div
            style={{ background: c.cardBg, border: `1px solid ${c.cardBorder}` }}
            className="h-full rounded-2xl overflow-hidden shadow-2xl grid grid-cols-12"
          >
            {/* Dark Colored Left CV Rail */}
            <aside
              className="col-span-4 p-6 space-y-5"
              style={{ background: c.railBg, color: c.railText }}
            >
              <div className="flex flex-col items-center text-center gap-3">
                <img
                  src={adamData.urlimage}
                  alt={adamData.fullname}
                  loading="lazy"
                  className="w-28 h-28 rounded-2xl object-cover object-[50%_20%] border-2 border-white/25"
                />
                <div>
                  <h1 className="text-xl font-extrabold text-white">
                    {adamData.fullname}
                  </h1>
                  <p className="text-xs font-semibold" style={{ color: c.railMuted }}>
                    {adamData.category}
                  </p>
                </div>
              </div>

              <div className="space-y-2 pt-3 border-t border-white/15 text-[11px]">
                <div className="flex items-center gap-2"><MapPin size={12} style={{ color: c.accent2 }} /> {adamData.location}</div>
                <div className="flex items-center gap-2 truncate"><Mail size={12} style={{ color: c.accent2 }} /> <span className="truncate">{adamData.email}</span></div>
                <div className="flex items-center gap-2"><Phone size={12} style={{ color: c.accent2 }} /> {adamData.phoneNumber}</div>
              </div>

              <div className="space-y-2 pt-3 border-t border-white/15">
                <div className="text-[10px] font-extrabold uppercase tracking-[0.2em]" style={{ color: c.railMuted }}>
                  SKILLS
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {adamData.skills.slice(0, 8).map((sk, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded bg-white/10 text-white text-[10px] font-semibold"
                    >
                      {sk}
                    </span>
                  ))}
                </div>
              </div>
            </aside>

            {/* Clean Right Main CV Sheet */}
            <div className="col-span-8 p-7 space-y-5">
              <div className="pb-4 border-b" style={{ borderColor: c.cardBorder }}>
                <div className="text-[11px] font-extrabold uppercase tracking-[0.2em] mb-1.5" style={{ color: c.accent }}>
                  ABOUT
                </div>
                <p className="text-xs leading-relaxed" style={{ color: c.textSecondary }}>
                  {adamData.about}
                </p>
              </div>
              <div className="space-y-3">
                <div className="text-[11px] font-extrabold uppercase tracking-[0.2em] pb-1 border-b-2 inline-block" style={{ color: c.accent, borderColor: c.accent }}>
                  WORK EXPERIENCE
                </div>
                <div className="ps-5 border-s-2 space-y-3.5" style={{ borderColor: c.cardBorder }}>
                  {adamData.experience.slice(0, 2).map((ex, i) => (
                    <div key={i} className="relative">
                      <span className="absolute -left-[25px] top-1 w-2.5 h-2.5 rounded-full border-2" style={{ background: c.cardBg, borderColor: c.accent }} />
                      <div className="flex justify-between text-xs font-extrabold">
                        <span>{ex.role || ex.title}</span>
                        <span style={{ color: c.accent }}>{ex.startDate} - {ex.endDate}</span>
                      </div>
                      <div className="text-[11px]" style={{ color: c.textMuted }}>{ex.company}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 17. COVER CARD — Full-Bleed Patterned Cover + Half-Overlapping Avatar
  // =========================================================================
  if (layout === "cover-card") {
    return (
      <div
        style={{ background: c.bg, color: c.textPrimary }}
        className="w-[1024px] h-[768px] overflow-hidden flex flex-col"
      >
        {topBar}
        <div
          className="h-44 w-full relative shrink-0"
          style={{ background: c.coverBg }}
        >
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "radial-gradient(circle at 2px 2px, #ffffff 1px, transparent 0)",
              backgroundSize: "22px 22px",
            }}
          />
        </div>
        <div className="px-10 -mt-16 space-y-5 relative z-10 flex-1">
          <div
            style={cardStyle}
            className="rounded-3xl px-8 pb-6 pt-3 text-center shadow-2xl flex flex-col items-center gap-2.5"
          >
            <img
              src={adamData.urlimage}
              alt={adamData.fullname}
              loading="lazy"
              className="w-28 h-28 rounded-full object-cover object-[50%_20%] -mt-16 shadow-xl"
              style={{
                border: `5px solid ${c.cardBg}`,
                boxShadow: `0 0 0 3px ${c.accent}`,
              }}
            />
            <h1 className="text-3xl font-extrabold">{adamData.fullname}</h1>
            <p className="text-sm font-bold" style={{ color: c.accent }}>
              {adamData.category}
            </p>
            <p className="text-xs max-w-2xl leading-relaxed" style={{ color: c.textSecondary }}>
              {adamData.about}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-5">
            {adamData.projects.slice(0, 2).map((pr, i) => (
              <div key={i} style={cardStyle} className="rounded-2xl overflow-hidden">
                <div className="relative h-36 bg-black/40">
                  {pr.image && <img src={pr.image} alt={pr.title} loading="lazy" className="w-full h-full object-cover" />}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                  <div className="absolute bottom-2.5 left-4 font-extrabold text-white text-sm">{pr.title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 18. ARCH CANVAS — Arch-Shaped Portrait (rounded-t-full) + Slim Right Rail
  // =========================================================================
  if (layout === "arch-canvas") {
    return (
      <div
        style={{ background: c.bg, color: c.textPrimary }}
        className="w-[1024px] h-[768px] overflow-hidden flex flex-col"
      >
        {topBar}
        <div className="p-8 grid grid-cols-12 gap-8 flex-1 items-start">
          <div className="col-span-9 space-y-6">
            <div className="grid grid-cols-12 gap-7 items-center">
              <div className="col-span-5 flex justify-center">
                <div
                  className="w-48 h-60 rounded-t-full rounded-b-2xl p-2"
                  style={{ border: `2px solid ${c.accent}`, background: c.bandBg }}
                >
                  <img
                    src={adamData.urlimage}
                    alt={adamData.fullname}
                    loading="lazy"
                    className="w-full h-full rounded-t-full rounded-b-xl object-cover object-[50%_20%]"
                  />
                </div>
              </div>
              <div className="col-span-7 space-y-3">
                <span style={badgeStyle} className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase">
                  {adamData.category}
                </span>
                <h1 className="text-4xl font-extrabold leading-tight">{adamData.fullname}</h1>
                <p className="text-xs leading-relaxed" style={{ color: c.textSecondary }}>{adamData.about}</p>
              </div>
            </div>

            <div className="divide-y border-y" style={{ borderColor: c.cardBorder }}>
              {adamData.services.slice(0, 3).map((s, i) => (
                <div key={i} className="py-3.5 flex items-baseline gap-5">
                  <span className="text-xs font-extrabold" style={{ color: c.accent }}>0{i + 1}</span>
                  <span className="text-xs font-medium">{s}</span>
                </div>
              ))}
            </div>
          </div>

          <aside style={cardStyle} className="col-span-3 rounded-2xl p-5 space-y-3">
            <div className="text-[11px] font-extrabold uppercase tracking-[0.2em] pb-2 border-b" style={{ color: c.accent, borderColor: c.cardBorder }}>
              INDEX
            </div>
            {["Services", "Experience", "Projects", "Skills", "Education"].map((item, i) => (
              <div key={item} className="flex justify-between text-xs font-semibold py-1.5">
                <span>{item}</span>
                <span style={{ color: c.accent }}>0{i + 1}</span>
              </div>
            ))}
          </aside>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 19. CENTER CHRONICLE — Orbital Portrait + Alternating Left/Right Spine
  // =========================================================================
  if (layout === "center-chronicle") {
    return (
      <div
        style={{ background: c.bg, color: c.textPrimary }}
        className="w-[1024px] h-[768px] overflow-hidden flex flex-col"
      >
        {topBar}
        <div className="px-10 py-6 space-y-6 flex-1">
          <div className="text-center flex flex-col items-center gap-2.5">
            <div className="p-2 rounded-full" style={{ border: `1px dashed ${c.accentBorder}` }}>
              <img
                src={adamData.urlimage}
                alt={adamData.fullname}
                loading="lazy"
                className="w-24 h-24 rounded-full object-cover object-[50%_20%]"
                style={{ border: `3px solid ${c.accent}` }}
              />
            </div>
            <span style={badgeStyle} className="px-3 py-0.5 rounded-full text-[11px] font-bold uppercase">
              {adamData.category}
            </span>
            <h1 className="text-4xl font-extrabold">{adamData.fullname}</h1>
            <div
              className="max-w-xl text-xs leading-relaxed px-5 py-2.5 rounded-xl"
              style={{ background: c.bandBg, borderLeft: `3px solid ${c.accent}`, color: c.textSecondary }}
            >
              {adamData.about}
            </div>
          </div>

          {/* True Alternating Left/Right Center-Spine Timeline */}
          <div className="relative py-2">
            <div
              className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px]"
              style={{ background: `linear-gradient(180deg, ${c.accent}, ${c.cardBorder})` }}
            />
            <div className="space-y-4">
              {adamData.experience.slice(0, 2).map((ex, i) => (
                <div key={i} className="relative grid grid-cols-2 gap-10">
                  <span
                    className="absolute top-4 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full"
                    style={{ background: c.accent, boxShadow: `0 0 0 4px ${c.bg}` }}
                  />
                  <div className={i % 2 === 0 ? "col-start-1 text-right" : "col-start-2 text-left"}>
                    <div style={cardStyle} className="rounded-2xl p-4">
                      <span style={badgeStyle} className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold mb-1">
                        {ex.startDate} - {ex.endDate}
                      </span>
                      <div className="text-sm font-extrabold">{ex.role || ex.title}</div>
                      <div className="text-xs font-semibold" style={{ color: c.accent }}>{ex.company}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 20. BANDED AGENCY — Alternating Contrasting Bands + Dual-Offset Frame
  // =========================================================================
  return (
    <div
      style={{ background: c.bg, color: c.textPrimary }}
      className="w-[1024px] h-[768px] overflow-hidden flex flex-col"
    >
      {topBar}
      {/* Hero Band */}
      <div
        className="px-10 py-9 border-b grid grid-cols-12 gap-8 items-center"
        style={{ background: c.bandBg, borderColor: c.cardBorder }}
      >
        <div className="col-span-7 space-y-3">
          <span style={badgeStyle} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold">
            <Sparkles size={12} /> {adamData.category}
          </span>
          <h1 className="text-5xl font-extrabold leading-none">{adamData.fullname}</h1>
          <p className="text-sm leading-relaxed" style={{ color: c.textSecondary }}>{adamData.about}</p>
        </div>
        <div className="col-span-5 flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 translate-x-3.5 translate-y-3.5 rounded-3xl" style={{ background: c.btnBg }} />
            <img
              src={adamData.urlimage}
              alt={adamData.fullname}
              loading="lazy"
              className="relative w-48 h-56 rounded-3xl object-cover object-[50%_20%] shadow-2xl"
              style={{ border: `2px solid ${c.cardBorder}` }}
            />
          </div>
        </div>
      </div>

      {/* Contrasting Band 1 */}
      <div className="px-10 py-6 border-b space-y-3" style={{ background: c.bg, borderColor: c.cardBorder }}>
        <div className="flex items-center gap-3">
          <span className="w-7 h-1 rounded-full" style={{ background: c.accent }} />
          <span className="text-lg font-extrabold">Services</span>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {adamData.services.slice(0, 2).map((s, i) => (
            <div key={i} style={cardStyle} className="rounded-2xl p-4 text-xs leading-relaxed">
              <span className="font-extrabold mr-2" style={{ color: c.accent }}>0{i + 1}</span>
              <span style={{ color: c.textSecondary }}>{s}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Contrasting Band 2 */}
      <div className="px-10 py-5 flex-1 flex items-center gap-2.5 flex-wrap" style={{ background: c.bandBg }}>
        {adamData.skills.slice(0, 8).map((sk, i) => (
          <span
            key={i}
            style={{ background: c.cardBg, border: `1px solid ${c.cardBorder}` }}
            className="px-3.5 py-1.5 rounded-full text-xs font-semibold"
          >
            {sk}
          </span>
        ))}
      </div>
    </div>
  );
}
