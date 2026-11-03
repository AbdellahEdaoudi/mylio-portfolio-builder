"use client";
import React from "react";
import { Globe, Mail, MapPin, Phone } from "../../components/lucide-react";
import { getDemoPersona } from "../../data/demoPersonas";
import { SIGNATURE_THEME_CONFIGS } from "../../components/themes/signatureThemeConfigs";

function getInitials(name) {
  const parts = String(name || "P").trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  return (parts[0] || "P").slice(0, 2).toUpperCase();
}

export default function StaticSignaturePreview({ themeId }) {
  const persona = getDemoPersona(themeId);
  const c = SIGNATURE_THEME_CONFIGS[Number(themeId)] || SIGNATURE_THEME_CONFIGS[161];
  const layout = c.layout;
  const initials = getInitials(persona.fullname);

  const isFloatingHeader = layout === "floating-island" || layout === "pill-capsules";
  const isDarkTopNav = layout === "horizon-split" || layout === "ribbon-diagonal";
  const isSharp =
    layout === "bauhaus-grid" ||
    layout === "checkerboard-grid" ||
    layout === "blueprint-cad" ||
    layout === "cinematic-letterbox" ||
    layout === "gallery-exhibition";

  const topBar = (
    <header
      style={{
        backgroundColor: isDarkTopNav ? "#0B1120" : c.navBg,
        borderColor: isDarkTopNav ? "rgba(255,255,255,0.12)" : c.cardBorder,
      }}
      className={`px-7 h-12 flex items-center justify-between shrink-0 ${
        isFloatingHeader ? "mx-6 mt-3 rounded-full border shadow-md" : "border-b"
      }`}
    >
      <div className="flex items-center gap-2">
        <span
          className={`w-2.5 h-2.5 ${isSharp ? "rounded-none" : "rounded-full"}`}
          style={{ backgroundColor: isDarkTopNav ? "#FFFFFF" : c.accent }}
        />
        <span
          className="font-bold text-sm"
          style={{ color: isDarkTopNav ? "#FFFFFF" : c.textPrimary }}
        >
          {persona.fullname}
        </span>
      </div>
      <div
        className="flex items-center gap-4 text-xs opacity-75"
        style={{ color: isDarkTopNav ? "#CBD5E1" : c.textSecondary }}
      >
        <span>Services</span>
        <span>Experience</span>
        <span>Projects</span>
      </div>
      <span
        className={`px-3 py-1 text-xs font-semibold ${isSharp ? "rounded-none" : "rounded-full"}`}
        style={{
          backgroundColor: isDarkTopNav ? "#FFFFFF" : c.btnBg,
          color: isDarkTopNav ? "#0F172A" : c.btnText,
        }}
      >
        Download CV
      </span>
    </header>
  );

  // 21. BROWSER OS — Desktop Studio Application Window
  if (layout === "browser-os") {
    return (
      <div className="w-[1024px] h-[768px] overflow-hidden flex flex-col" style={{ backgroundColor: c.bg, color: c.textPrimary }}>
        {topBar}
        <div className="flex-1 p-7">
          <div className="w-full h-full rounded-2xl border shadow-2xl overflow-hidden flex flex-col" style={{ backgroundColor: c.cardBg, borderColor: c.strongBorder }}>
            <div className="px-4 py-2.5 border-b flex items-center gap-3" style={{ backgroundColor: c.surface, borderColor: c.cardBorder }}>
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                <span className="w-3 h-3 rounded-full bg-[#27C93F]" />
              </div>
              <div className="flex-1 max-w-sm mx-auto px-3 py-1 rounded-md border text-[11px] font-mono flex items-center gap-2" style={{ backgroundColor: c.bg, borderColor: c.cardBorder, color: c.textMuted }}>
                <Globe size={11} style={{ color: c.accent }} />
                <span>https://{persona.username}.mylio.site</span>
              </div>
            </div>
            <div className="flex-1 grid grid-cols-12">
              <div className="col-span-4 border-e p-5 space-y-4" style={{ backgroundColor: c.surface, borderColor: c.cardBorder }}>
                <div className="flex items-center gap-3">
                  <img src={persona.urlimage} alt="" className="w-16 h-16 rounded-xl object-cover object-[50%_20%] border shrink-0" style={{ borderColor: c.accentBorder }} />
                  <div className="min-w-0">
                    <h1 className="text-lg font-bold truncate">{persona.fullname}</h1>
                    <p className="text-xs font-semibold truncate" style={{ color: c.accent }}>{persona.category}</p>
                  </div>
                </div>
                <div className="space-y-1.5 pt-2 border-t text-xs font-semibold" style={{ borderColor: c.cardBorder }}>
                  {["Services", "Experience", "Projects", "Skills", "Education"].map((item) => (
                    <div key={item} className="px-3 py-2 rounded-lg" style={{ backgroundColor: c.cardBg }}>{item}</div>
                  ))}
                </div>
              </div>
              <div className="col-span-8 p-6 space-y-4" style={{ backgroundColor: c.bg }}>
                <div className="rounded-xl border p-4" style={{ backgroundColor: c.cardBg, borderColor: c.cardBorder }}>
                  <p className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: c.accent }}>About</p>
                  <p className="text-xs leading-relaxed line-clamp-3" style={{ color: c.textSecondary }}>{persona.about}</p>
                </div>
                <div className="grid grid-cols-2 gap-3.5">
                  {(persona.experience || []).slice(0, 2).map((exp, i) => (
                    <div key={i} className="rounded-xl border p-4 space-y-1" style={{ backgroundColor: c.cardBg, borderColor: c.cardBorder }}>
                      <p className="text-sm font-bold">{exp.role}</p>
                      <p className="text-xs font-semibold" style={{ color: c.accent }}>{exp.company}</p>
                      <p className="text-[11px] line-clamp-2" style={{ color: c.textSecondary }}>{exp.description}</p>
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

  // 22. ACCORDION INDEX — 4-Column Horizontal Dossier + Giant Numbered Catalogue Rows
  if (layout === "accordion-index") {
    return (
      <div className="w-[1024px] h-[768px] overflow-hidden flex flex-col" style={{ backgroundColor: c.bg, color: c.textPrimary }}>
        {topBar}
        <div className="flex-1 px-10 py-8 space-y-8">
          <div className="border-y grid grid-cols-12 divide-x" style={{ borderColor: c.strongBorder }}>
            <div className="col-span-3 p-4 flex justify-center">
              <img src={persona.urlimage} alt="" className="w-32 h-36 object-cover object-[50%_20%] border" style={{ borderColor: c.cardBorder }} />
            </div>
            <div className="col-span-4 p-5 flex flex-col justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.22em]" style={{ color: c.accent }}>INDEX 00</span>
              <div>
                <h1 className="text-3xl font-bold leading-tight">{persona.fullname}</h1>
                <p className="text-xs mt-1" style={{ color: c.textMuted }}>{persona.category}</p>
              </div>
            </div>
            <div className="col-span-5 p-5 flex flex-col justify-between">
              <p className="text-xs leading-relaxed line-clamp-4" style={{ color: c.textSecondary }}>{persona.about}</p>
              <p className="text-[11px]" style={{ color: c.accent }}>{persona.location}  |  {persona.email}</p>
            </div>
          </div>
          <div className="divide-y" style={{ borderColor: c.cardBorder }}>
            {(persona.services || []).slice(0, 3).map((srv, i) => (
              <div key={i} className="py-5 grid grid-cols-12 gap-4 items-baseline">
                <span className="col-span-2 text-4xl font-bold opacity-40 tabular-nums" style={{ color: c.accent }}>0{i + 1}</span>
                <p className="col-span-10 text-sm font-medium line-clamp-2">{srv}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 23. POLAROID STUDIO — Dot-Matrix Studio Canvas + Tilted Polaroid Print
  if (layout === "polaroid-studio") {
    return (
      <div
        className="w-[1024px] h-[768px] overflow-hidden flex flex-col"
        style={{
          backgroundColor: c.bg,
          color: c.textPrimary,
          backgroundImage: `radial-gradient(${c.strongBorder} 1px, transparent 1px)`,
          backgroundSize: "20px 20px",
        }}
      >
        {topBar}
        <div className="flex-1 px-12 py-9 space-y-8">
          <div className="grid grid-cols-12 gap-10 items-center">
            <div className="col-span-5 flex justify-center">
              <div
                className="w-64 p-3 pb-5 border shadow-2xl -rotate-2"
                style={{ backgroundColor: c.isLight ? "#FFFFFF" : c.cardBg, borderColor: c.cardBorder }}
              >
                <img src={persona.urlimage} alt="" className="w-full h-60 object-cover object-[50%_20%] border" style={{ borderColor: c.cardBorder }} />
                <div className="pt-3 flex justify-between text-[11px] font-bold">
                  <span className="truncate">{persona.fullname}</span>
                  <span className="truncate opacity-60">{persona.location}</span>
                </div>
              </div>
            </div>
            <div className="col-span-7 space-y-3.5">
              <span className="inline-block px-3 py-1 text-xs font-bold uppercase tracking-widest border" style={{ backgroundColor: c.cardBg, borderColor: c.accentBorder, color: c.accent }}>
                {persona.category}
              </span>
              <h1 className="text-5xl font-bold leading-tight">{persona.fullname}</h1>
              <p className="text-sm leading-relaxed line-clamp-3" style={{ color: c.textSecondary }}>{persona.about}</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-5">
            {(persona.services || []).slice(0, 3).map((srv, i) => (
              <div key={i} className="p-4 border shadow-md" style={{ backgroundColor: c.isLight ? "#FFFFFF" : c.cardBg, borderColor: c.cardBorder }}>
                <span className="text-[10px] font-bold" style={{ color: c.accent }}>0{i + 1}</span>
                <p className="text-xs font-semibold mt-1 line-clamp-3">{srv}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 24. SPLIT MONOLITH — Full-Height 38% Saturated Color-Block Slab + Clean Canvas
  if (layout === "split-monolith") {
    return (
      <div className="w-[1024px] h-[768px] overflow-hidden flex flex-col" style={{ backgroundColor: c.bg, color: c.textPrimary }}>
        {topBar}
        <div className="flex-1 grid grid-cols-12">
          <div className="col-span-5 p-9 flex flex-col justify-between text-white" style={{ backgroundColor: c.slabBg }}>
            <div className="space-y-4">
              <img src={persona.urlimage} alt="" className="w-32 h-32 rounded-full object-cover object-[50%_20%] border-4 border-white/30 shadow-xl" />
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/75">{persona.category}</p>
              <h1 className="text-4xl font-bold leading-tight">{persona.fullname}</h1>
              <p className="text-xs leading-relaxed text-white/85 line-clamp-4">{persona.about}</p>
            </div>
            <div className="space-y-1.5 text-xs text-white/85 border-t border-white/20 pt-4">
              <p className="flex items-center gap-2"><MapPin size={12} /> {persona.location}</p>
              <p className="flex items-center gap-2"><Mail size={12} /> {persona.email}</p>
            </div>
          </div>
          <div className="col-span-7 p-9 space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: c.accent }}>Work Experience</p>
            {(persona.experience || []).slice(0, 2).map((exp, i) => (
              <div key={i} className="rounded-2xl border p-5 space-y-1.5" style={{ backgroundColor: c.cardBg, borderColor: c.cardBorder }}>
                <p className="text-base font-bold">{exp.role}</p>
                <p className="text-xs font-semibold" style={{ color: c.accent }}>{exp.company}</p>
                <p className="text-xs line-clamp-3" style={{ color: c.textSecondary }}>{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 25. KANBAN COLUMNS — Compact Workspace Header + Side-by-Side Color-Capped Columns
  if (layout === "kanban-columns") {
    return (
      <div className="w-[1024px] h-[768px] overflow-hidden flex flex-col" style={{ backgroundColor: c.bg, color: c.textPrimary }}>
        {topBar}
        <div className="flex-1 p-7 space-y-6">
          <div className="rounded-2xl border p-5 flex items-center justify-between gap-5" style={{ backgroundColor: c.cardBg, borderColor: c.cardBorder }}>
            <div className="flex items-center gap-4">
              <img src={persona.urlimage} alt="" className="w-16 h-16 rounded-2xl object-cover object-[50%_20%] border-2" style={{ borderColor: c.accent }} />
              <div>
                <h1 className="text-2xl font-bold">{persona.fullname}</h1>
                <p className="text-xs font-bold" style={{ color: c.accent }}>{persona.category}</p>
              </div>
            </div>
            <p className="text-xs max-w-md line-clamp-2" style={{ color: c.textSecondary }}>{persona.about}</p>
          </div>
          <div className="grid grid-cols-3 gap-5 h-[500px]">
            {[
              { title: "Experience", color: c.accent, items: (persona.experience || []).map((e) => ({ a: e.role, b: e.company })) },
              { title: "Services", color: c.accent2, items: (persona.services || []).slice(0, 3).map((s) => ({ a: s.split(":")[0], b: s.split(":")[1] || "" })) },
              { title: "Skills", color: c.accent, items: (persona.skills || []).slice(0, 3).map((s) => ({ a: s.split(":")[0], b: s.split(":")[1] || "" })) },
            ].map((col, idx) => (
              <div key={idx} className="rounded-2xl border border-t-4 p-4 space-y-3" style={{ backgroundColor: c.surface, borderColor: c.cardBorder, borderTopColor: col.color }}>
                <div className="flex justify-between items-center pb-2 border-b" style={{ borderColor: c.cardBorder }}>
                  <span className="text-sm font-bold">{col.title}</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded" style={{ backgroundColor: c.cardBg, color: c.textMuted }}>0{idx + 1}</span>
                </div>
                {col.items.slice(0, 3).map((it, j) => (
                  <div key={j} className="rounded-xl border p-3 space-y-1" style={{ backgroundColor: c.cardBg, borderColor: c.cardBorder }}>
                    <p className="text-xs font-bold truncate">{it.a}</p>
                    {it.b && <p className="text-[11px] line-clamp-2" style={{ color: c.textSecondary }}>{it.b}</p>}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 26. BAUHAUS GRID — Interlocking Geometric Color-Block Poster
  if (layout === "bauhaus-grid") {
    return (
      <div className="w-[1024px] h-[768px] overflow-hidden flex flex-col" style={{ backgroundColor: c.bg, color: c.textPrimary }}>
        {topBar}
        <div className="flex-1 p-8 space-y-6">
          <div className="border grid grid-cols-12 h-[330px]" style={{ borderColor: c.strongBorder }}>
            <div className="col-span-2 p-5 flex flex-col justify-between items-center border-e" style={{ backgroundColor: c.accent, color: c.slabText, borderColor: c.strongBorder }}>
              <span className="text-5xl font-bold tracking-tighter">{initials}</span>
              <div className="flex flex-col gap-2">
                <span className="w-6 h-6 rounded-full bg-white/90" />
                <span className="w-6 h-6 bg-black/35" />
              </div>
            </div>
            <div className="col-span-6 p-7 flex flex-col justify-between border-e" style={{ backgroundColor: c.cardBg, borderColor: c.strongBorder }}>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em]" style={{ color: c.accent2 }}>{persona.category}</p>
                <h1 className="text-4xl font-bold uppercase tracking-tight leading-none mt-2">{persona.fullname}</h1>
              </div>
              <p className="text-xs leading-relaxed line-clamp-3" style={{ color: c.textSecondary }}>{persona.about}</p>
            </div>
            <div className="col-span-4 p-6 flex items-center justify-center" style={{ backgroundColor: c.surface }}>
              <div className="w-52 h-52 rounded-full p-2 border-2" style={{ borderColor: c.strongBorder, backgroundColor: c.cardBg }}>
                <img src={persona.urlimage} alt="" className="w-full h-full rounded-full object-cover object-[50%_20%]" />
              </div>
            </div>
          </div>
          <div className="flex border" style={{ borderColor: c.strongBorder }}>
            <div className="px-4 py-2 font-bold text-sm" style={{ backgroundColor: c.accent2, color: c.slabText }}>01</div>
            <div className="px-4 py-2 font-bold uppercase tracking-wider text-sm flex-1" style={{ backgroundColor: c.cardBg }}>Work Experience</div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {(persona.experience || []).slice(0, 2).map((exp, i) => (
              <div key={i} className="border p-4" style={{ backgroundColor: c.cardBg, borderColor: c.strongBorder }}>
                <p className="text-sm font-bold">{exp.role}</p>
                <p className="text-xs font-semibold" style={{ color: c.accent }}>{exp.company}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 27. FLOATING ISLAND — Spatial Translucent Glass Islands + Bottom Quick-Jump Dock
  if (layout === "floating-island") {
    return (
      <div
        className="w-[1024px] h-[768px] overflow-hidden flex flex-col relative"
        style={{
          backgroundColor: c.bg,
          color: c.textPrimary,
          backgroundImage: `radial-gradient(circle at 15% 15%, ${c.accentSoft}, transparent 45%), radial-gradient(circle at 85% 25%, ${c.accent}22, transparent 42%)`,
        }}
      >
        {topBar}
        <div className="flex-1 px-12 py-7 space-y-6">
          <div className="rounded-[36px] border p-8 shadow-2xl flex items-center gap-7" style={{ backgroundColor: c.isLight ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.06)", borderColor: c.cardBorder }}>
            <div className="p-2 rounded-full shrink-0" style={{ background: `linear-gradient(135deg, ${c.accent}, ${c.accent2})` }}>
              <img src={persona.urlimage} alt="" className="w-36 h-36 rounded-full object-cover object-[50%_20%] border-4" style={{ borderColor: c.bg }} />
            </div>
            <div className="space-y-2.5">
              <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold" style={{ backgroundColor: c.accentSoft, color: c.accent }}>{persona.category}</span>
              <h1 className="text-4xl font-bold">{persona.fullname}</h1>
              <p className="text-xs leading-relaxed line-clamp-3" style={{ color: c.textSecondary }}>{persona.about}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-5">
            {(persona.experience || []).slice(0, 2).map((exp, i) => (
              <div key={i} className="rounded-[28px] border p-6 shadow-xl" style={{ backgroundColor: c.isLight ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.06)", borderColor: c.cardBorder }}>
                <p className="text-base font-bold">{exp.role}</p>
                <p className="text-xs font-semibold mb-1.5" style={{ color: c.accent }}>{exp.company}</p>
                <p className="text-xs line-clamp-2" style={{ color: c.textSecondary }}>{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-5 py-2 rounded-full border shadow-2xl flex items-center gap-5 text-xs font-semibold" style={{ backgroundColor: c.navBg, borderColor: c.cardBorder }}>
          <span>Services</span>
          <span style={{ color: c.accent }}>Experience</span>
          <span>Projects</span>
          <span>Skills</span>
        </div>
      </div>
    );
  }

  // 28. CINEMATIC LETTERBOX — Widescreen 21:9 Cinema Monograph + Viewfinder Crosshairs
  if (layout === "cinematic-letterbox") {
    return (
      <div className="w-[1024px] h-[768px] overflow-hidden flex flex-col" style={{ backgroundColor: c.bg, color: c.textPrimary }}>
        {topBar}
        <div className="border-b px-8 py-2 flex justify-between text-[10px] font-mono uppercase tracking-[0.26em]" style={{ backgroundColor: c.surface, borderColor: c.cardBorder, color: c.textMuted }}>
          <span>REC 24FPS</span>
          <span>{persona.category}</span>
          <span>{persona.location}</span>
        </div>
        <div className="border-b px-10 py-9 grid grid-cols-12 gap-8 items-center" style={{ backgroundColor: c.surface, borderColor: c.strongBorder }}>
          <div className="col-span-6 space-y-4">
            <h1 className="text-5xl font-bold uppercase tracking-wider leading-tight">{persona.fullname}</h1>
            <div className="h-0.5 w-20" style={{ backgroundColor: c.accent }} />
            <p className="text-xs leading-relaxed line-clamp-3" style={{ color: c.textSecondary }}>{persona.about}</p>
          </div>
          <div className="col-span-6">
            <div className="relative p-3 border" style={{ borderColor: c.strongBorder, backgroundColor: c.bg }}>
              <span className="absolute top-1 left-1.5 text-xs font-mono" style={{ color: c.accent }}>+</span>
              <span className="absolute top-1 right-1.5 text-xs font-mono" style={{ color: c.accent }}>+</span>
              <span className="absolute bottom-1 left-1.5 text-xs font-mono" style={{ color: c.accent }}>+</span>
              <span className="absolute bottom-1 right-1.5 text-xs font-mono" style={{ color: c.accent }}>+</span>
              <img src={persona.urlimage} alt="" className="w-full h-56 object-cover object-[50%_20%]" />
            </div>
          </div>
        </div>
        <div className="flex-1 px-10 py-6 grid grid-cols-2 gap-6">
          {(persona.experience || []).slice(0, 2).map((exp, i) => (
            <div key={i} className="border-t pt-4" style={{ borderColor: c.cardBorder }}>
              <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: c.accent }}>{exp.startDate} - {exp.endDate}</p>
              <p className="text-base font-bold mt-1">{exp.role}</p>
              <p className="text-xs" style={{ color: c.textMuted }}>{exp.company}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 29. ID PASS — Vertical Executive Credential Pass with Lanyard Notch
  if (layout === "id-pass") {
    return (
      <div className="w-[1024px] h-[768px] overflow-hidden flex flex-col" style={{ backgroundColor: c.bg, color: c.textPrimary }}>
        {topBar}
        <div className="flex-1 px-10 py-8 grid grid-cols-12 gap-8 items-start">
          <div className="col-span-4 rounded-3xl border shadow-2xl overflow-hidden" style={{ backgroundColor: c.cardBg, borderColor: c.strongBorder }}>
            <div className="pt-4 pb-12 px-5 flex flex-col items-center text-white" style={{ backgroundColor: c.slabBg }}>
              <div className="w-16 h-2.5 rounded-full bg-black/35 border border-white/25" />
            </div>
            <div className="px-5 pb-5 text-center space-y-3">
              <div className="-mt-10 flex justify-center">
                <img src={persona.urlimage} alt="" className="w-24 h-24 rounded-2xl object-cover object-[50%_20%] border-4 shadow-lg" style={{ borderColor: c.cardBg }} />
              </div>
              <div>
                <h1 className="text-xl font-bold">{persona.fullname}</h1>
                <p className="text-[11px] font-bold uppercase" style={{ color: c.accent }}>{persona.category}</p>
              </div>
              <p className="text-[11px] text-start line-clamp-3 border-t pt-2.5" style={{ borderColor: c.cardBorder, color: c.textSecondary }}>{persona.about}</p>
              <div className="pt-3 border-t flex items-center justify-between" style={{ borderColor: c.cardBorder }}>
                <div className="flex gap-[2px] h-5 opacity-55">
                  {[2, 1, 3, 1, 2, 2, 1, 3, 1, 2, 1, 3].map((w, i) => (
                    <span key={i} style={{ width: `${w}px`, backgroundColor: c.textPrimary }} />
                  ))}
                </div>
                <span className="text-[10px] font-mono" style={{ color: c.textMuted }}>@{persona.username}</span>
              </div>
            </div>
          </div>
          <div className="col-span-8 space-y-4">
            {(persona.experience || []).slice(0, 2).map((exp, i) => (
              <div key={i} className="rounded-2xl border p-5" style={{ backgroundColor: c.cardBg, borderColor: c.cardBorder }}>
                <p className="text-base font-bold">{exp.role}</p>
                <p className="text-xs font-semibold mb-1.5" style={{ color: c.accent }}>{exp.company}</p>
                <p className="text-xs line-clamp-3" style={{ color: c.textSecondary }}>{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 30. RIBBON DIAGONAL — Sweeping Clipped Diagonal Wedge + Chamfered Portrait
  if (layout === "ribbon-diagonal") {
    return (
      <div className="w-[1024px] h-[768px] overflow-hidden flex flex-col" style={{ backgroundColor: c.bg, color: c.textPrimary }}>
        {topBar}
        <div
          className="px-10 pt-10 pb-20 grid grid-cols-12 gap-8 items-center text-white"
          style={{
            background: `linear-gradient(125deg, ${c.slabBg} 0%, ${c.accent} 100%)`,
            clipPath: "polygon(0 0, 100% 0, 100% 80%, 0 100%)",
          }}
        >
          <div className="col-span-7 space-y-3">
            <span className="inline-block px-3 py-1 text-xs font-bold uppercase bg-white/15 -skew-x-12">
              <span className="inline-block skew-x-12">{persona.category}</span>
            </span>
            <h1 className="text-5xl font-bold leading-tight">{persona.fullname}</h1>
            <p className="text-xs text-white/90 line-clamp-3">{persona.about}</p>
          </div>
          <div className="col-span-5 flex justify-center">
            <div className="w-56 h-60 p-1.5 bg-white/25" style={{ clipPath: "polygon(12% 0, 100% 0, 100% 88%, 88% 100%, 0 100%, 0 12%)" }}>
              <img src={persona.urlimage} alt="" className="w-full h-full object-cover object-[50%_20%]" style={{ clipPath: "polygon(12% 0, 100% 0, 100% 88%, 88% 100%, 0 100%, 0 12%)" }} />
            </div>
          </div>
        </div>
        <div className="flex-1 px-10 pt-2 grid grid-cols-2 gap-4">
          {(persona.experience || []).slice(0, 2).map((exp, i) => (
            <div key={i} className="rounded-xl border border-s-4 p-4" style={{ backgroundColor: c.cardBg, borderColor: c.cardBorder, borderInlineStartColor: c.accent }}>
              <p className="text-sm font-bold">{exp.role}</p>
              <p className="text-xs font-semibold" style={{ color: c.accent }}>{exp.company}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 31. NOTEBOOK RULED — Continuous Vertical Margin Line + Ruled Lines
  if (layout === "notebook-ruled") {
    return (
      <div className="w-[1024px] h-[768px] overflow-hidden flex flex-col" style={{ backgroundColor: c.bg, color: c.textPrimary }}>
        {topBar}
        <div className="flex-1 px-12 py-8 space-y-8">
          <div
            className="border-y-2 py-6 grid grid-cols-12 items-center"
            style={{
              borderColor: c.strongBorder,
              backgroundImage: `repeating-linear-gradient(transparent, transparent 25px, ${c.cardBorder} 26px)`,
            }}
          >
            <div className="col-span-3 pe-5 space-y-2">
              <img src={persona.urlimage} alt="" className="w-28 h-32 rounded-md object-cover object-[50%_20%] border-2" style={{ borderColor: c.accent }} />
              <p className="text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: c.accent }}>DOSSIER</p>
            </div>
            <div className="col-span-9 ps-7 border-s-2 space-y-2.5" style={{ borderColor: c.accent }}>
              <h1 className="text-4xl font-bold">{persona.fullname}</h1>
              <p className="text-sm font-semibold" style={{ color: c.accent }}>{persona.category}</p>
              <p className="text-xs leading-relaxed line-clamp-3" style={{ color: c.textSecondary }}>{persona.about}</p>
            </div>
          </div>
          <div className="grid grid-cols-12">
            <div className="col-span-3 pe-5">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: c.accent }}>NOTE 01</span>
              <h3 className="text-lg font-bold mt-0.5">Experience</h3>
            </div>
            <div className="col-span-9 ps-7 border-s-2 space-y-3" style={{ borderColor: c.accent }}>
              {(persona.experience || []).slice(0, 2).map((exp, i) => (
                <div key={i} className="rounded-xl border p-4" style={{ backgroundColor: c.cardBg, borderColor: c.cardBorder }}>
                  <p className="text-sm font-bold">{exp.role}</p>
                  <p className="text-xs font-semibold" style={{ color: c.accent }}>{exp.company}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 32. MONOGRAM EMBLEM — Oversized Ghost Initials Watermark + Oval Portrait
  if (layout === "monogram-emblem") {
    return (
      <div className="w-[1024px] h-[768px] overflow-hidden flex flex-col" style={{ backgroundColor: c.bg, color: c.textPrimary }}>
        {topBar}
        <div className="flex-1 p-8">
          <div className="w-full h-full border p-2.5" style={{ borderColor: c.strongBorder }}>
            <div className="w-full h-full border p-8 flex flex-col justify-between relative overflow-hidden" style={{ borderColor: c.cardBorder, backgroundColor: c.cardBg }}>
              <span className="absolute inset-x-0 top-6 text-center text-[220px] font-bold leading-none opacity-[0.07] select-none" style={{ color: c.accent }}>
                {initials}
              </span>
              <div className="relative z-10 text-center space-y-3 flex flex-col items-center">
                <div className="p-2 rounded-full border" style={{ borderColor: c.accentBorder }}>
                  <img src={persona.urlimage} alt="" className="w-28 h-36 rounded-full object-cover object-[50%_20%]" />
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.28em]" style={{ color: c.accent }}>{persona.category}</p>
                <h1 className="text-4xl font-bold">{persona.fullname}</h1>
                <p className="text-xs max-w-xl line-clamp-2" style={{ color: c.textSecondary }}>{persona.about}</p>
              </div>
              <div className="relative z-10 grid grid-cols-2 gap-4 pt-4 border-t" style={{ borderColor: c.cardBorder }}>
                {(persona.experience || []).slice(0, 2).map((exp, i) => (
                  <div key={i} className="rounded-xl border p-4" style={{ backgroundColor: c.surface, borderColor: c.cardBorder }}>
                    <p className="text-sm font-bold">{exp.role}</p>
                    <p className="text-xs font-semibold" style={{ color: c.accent }}>{exp.company}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 33. STAGGERED STEPS — Offset Solid Backing Block + Hollow Outlined Numerals
  if (layout === "staggered-steps") {
    return (
      <div className="w-[1024px] h-[768px] overflow-hidden flex flex-col" style={{ backgroundColor: c.bg, color: c.textPrimary }}>
        {topBar}
        <div className="flex-1 px-12 py-9 space-y-9">
          <div className="grid grid-cols-12 gap-10 items-center">
            <div className="col-span-5 flex justify-center">
              <div className="relative w-60 h-64">
                <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-2xl" style={{ backgroundColor: c.accent }} />
                <img src={persona.urlimage} alt="" className="relative z-10 w-full h-full rounded-2xl object-cover object-[50%_20%] border-2" style={{ borderColor: c.bg }} />
              </div>
            </div>
            <div className="col-span-7 space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.22em]" style={{ color: c.accent }}>{persona.category}</p>
              <h1 className="text-5xl font-bold leading-tight">{persona.fullname}</h1>
              <p className="text-xs leading-relaxed line-clamp-3" style={{ color: c.textSecondary }}>{persona.about}</p>
            </div>
          </div>
          <div className="ps-10 space-y-3">
            <div className="flex items-end gap-4 border-b pb-2" style={{ borderColor: c.cardBorder }}>
              <span className="text-5xl font-bold leading-none" style={{ color: "transparent", WebkitTextStroke: `1.5px ${c.accent}` }}>01</span>
              <h3 className="text-xl font-bold">Work Experience</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {(persona.experience || []).slice(0, 2).map((exp, i) => (
                <div key={i} className="rounded-2xl border p-4" style={{ backgroundColor: c.cardBg, borderColor: c.cardBorder }}>
                  <p className="text-sm font-bold">{exp.role}</p>
                  <p className="text-xs font-semibold" style={{ color: c.accent }}>{exp.company}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 34. BLUEPRINT CAD — Engineering Drawing Sheet + Structured Title Block
  if (layout === "blueprint-cad") {
    return (
      <div
        className="w-[1024px] h-[768px] overflow-hidden flex flex-col"
        style={{
          backgroundColor: c.bg,
          color: c.textPrimary,
          backgroundImage: `linear-gradient(${c.cardBorder} 1px, transparent 1px), linear-gradient(90deg, ${c.cardBorder} 1px, transparent 1px), linear-gradient(${c.strongBorder} 1px, transparent 1px), linear-gradient(90deg, ${c.strongBorder} 1px, transparent 1px)`,
          backgroundSize: "24px 24px, 24px 24px, 120px 120px, 120px 120px",
        }}
      >
        {topBar}
        <div className="flex-1 p-7">
          <div className="w-full h-full border-2 p-1.5" style={{ borderColor: c.strongBorder, backgroundColor: `${c.bg}E6` }}>
            <div className="w-full h-full border p-6 space-y-6" style={{ borderColor: c.cardBorder }}>
              <div className="grid grid-cols-12 gap-6">
                <div className="col-span-4 border p-2.5 space-y-1.5" style={{ borderColor: c.strongBorder, backgroundColor: c.cardBg }}>
                  <div className="flex justify-between text-[9px] font-mono" style={{ color: c.accent }}>
                    <span>FIG. A-1</span>
                    <span>PORTRAIT</span>
                  </div>
                  <img src={persona.urlimage} alt="" className="w-full h-56 object-cover object-[50%_20%]" />
                </div>
                <div className="col-span-8 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <span className="inline-block text-[10px] font-mono px-2 py-0.5 border" style={{ borderColor: c.accent, color: c.accent }}>SHEET 01 / SPECIFICATION</span>
                    <h1 className="text-4xl font-bold">{persona.fullname}</h1>
                    <p className="text-xs leading-relaxed line-clamp-3" style={{ color: c.textSecondary }}>{persona.about}</p>
                  </div>
                  <div className="border grid grid-cols-3 text-[11px]" style={{ borderColor: c.strongBorder, backgroundColor: c.cardBg }}>
                    <div className="p-2.5 border-e" style={{ borderColor: c.cardBorder }}>
                      <span className="block text-[9px] font-mono" style={{ color: c.textMuted }}>DISCIPLINE</span>
                      <span className="font-bold truncate block" style={{ color: c.accent }}>{persona.category}</span>
                    </div>
                    <div className="p-2.5 border-e" style={{ borderColor: c.cardBorder }}>
                      <span className="block text-[9px] font-mono" style={{ color: c.textMuted }}>LOCATION</span>
                      <span className="font-semibold truncate block">{persona.location}</span>
                    </div>
                    <div className="p-2.5">
                      <span className="block text-[9px] font-mono" style={{ color: c.textMuted }}>EMAIL</span>
                      <span className="font-semibold truncate block">{persona.email}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="border-y py-1.5 px-3 flex justify-between text-xs font-mono" style={{ borderColor: c.strongBorder, backgroundColor: c.surface }}>
                <span style={{ color: c.accent }}>SEC-01 // EXPERIENCE</span>
                <span>REV.2027</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {(persona.experience || []).slice(0, 2).map((exp, i) => (
                  <div key={i} className="border p-4" style={{ backgroundColor: c.cardBg, borderColor: c.strongBorder }}>
                    <p className="text-sm font-bold">{exp.role}</p>
                    <p className="text-xs font-semibold" style={{ color: c.accent }}>{exp.company}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 35. GALLERY EXHIBITION — Museum Portrait Wall + Solid Tinted Plaque
  if (layout === "gallery-exhibition") {
    return (
      <div className="w-[1024px] h-[768px] overflow-hidden flex flex-col" style={{ backgroundColor: c.bg, color: c.textPrimary }}>
        {topBar}
        <div className="flex-1 px-10 py-8 space-y-6">
          <div className="grid grid-cols-12 border h-[390px]" style={{ borderColor: c.strongBorder }}>
            <div className="col-span-5 p-7 border-e flex flex-col items-center justify-center" style={{ backgroundColor: c.cardBg, borderColor: c.strongBorder }}>
              <img src={persona.urlimage} alt="" className="w-56 h-72 object-cover object-[50%_20%] border" style={{ borderColor: c.cardBorder }} />
              <div className="w-56 flex justify-between text-[9px] uppercase tracking-[0.2em] mt-2" style={{ color: c.textMuted }}>
                <span>PLATE 01</span>
                <span>{persona.location}</span>
              </div>
            </div>
            <div className="col-span-7 p-10 flex flex-col justify-between" style={{ backgroundColor: c.surface }}>
              <div className="space-y-3">
                <p className="text-[11px] font-bold uppercase tracking-[0.24em]" style={{ color: c.accent }}>{persona.category}</p>
                <h1 className="text-5xl font-bold leading-tight">{persona.fullname}</h1>
                <p className="text-sm leading-relaxed line-clamp-4" style={{ color: c.textSecondary }}>{persona.about}</p>
              </div>
              <p className="text-xs pt-4 border-t" style={{ borderColor: c.cardBorder, color: c.textMuted }}>{persona.email}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-5">
            {(persona.projects || []).slice(0, 2).map((p, i) => (
              <div key={i} className="border p-4" style={{ backgroundColor: c.cardBg, borderColor: c.cardBorder }}>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: c.accent }}>FIG. 0{i + 1}</span>
                <p className="text-sm font-bold mt-1">{p.title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 36. CHECKERBOARD GRID — Seamless 0-Gap 4-Quadrant Interlocking Grid
  if (layout === "checkerboard-grid") {
    return (
      <div className="w-[1024px] h-[768px] overflow-hidden flex flex-col" style={{ backgroundColor: c.bg, color: c.textPrimary }}>
        {topBar}
        <div className="flex-1 p-8">
          <div className="w-full h-full grid grid-cols-2 grid-rows-2 border" style={{ borderColor: c.strongBorder }}>
            <div className="p-8 border-b border-e flex flex-col justify-between" style={{ backgroundColor: c.cardBg, borderColor: c.strongBorder }}>
              <span className="text-xs font-bold uppercase tracking-[0.24em]" style={{ color: c.accent }}>01 / IDENTITY</span>
              <h1 className="text-5xl font-bold leading-tight">{persona.fullname}</h1>
            </div>
            <div className="border-b overflow-hidden" style={{ borderColor: c.strongBorder }}>
              <img src={persona.urlimage} alt="" className="w-full h-full object-cover object-[50%_20%]" />
            </div>
            <div className="p-8 border-e flex flex-col justify-between" style={{ backgroundColor: c.surface, borderColor: c.strongBorder }}>
              <p className="text-sm leading-relaxed line-clamp-5" style={{ color: c.textSecondary }}>{persona.about}</p>
              <p className="text-xs font-semibold" style={{ color: c.accent }}>{persona.location}  |  {persona.email}</p>
            </div>
            <div className="p-8 flex flex-col justify-between text-white" style={{ backgroundColor: c.slabBg }}>
              <span className="text-xs font-bold uppercase tracking-[0.24em] text-white/75">SPECIALTY</span>
              <p className="text-3xl font-bold leading-snug">{persona.category}</p>
              <div className="flex gap-2">
                <span className="px-3 py-1 bg-white/15 text-xs font-semibold">Services</span>
                <span className="px-3 py-1 bg-white/15 text-xs font-semibold">Projects</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 37. PILL CAPSULES — Giant Stadium-Pill Hero + Borderless Soft Capsules
  if (layout === "pill-capsules") {
    return (
      <div className="w-[1024px] h-[768px] overflow-hidden flex flex-col" style={{ backgroundColor: c.bg, color: c.textPrimary }}>
        {topBar}
        <div className="flex-1 px-10 py-7 space-y-6">
          <div className="rounded-[64px] p-7 flex items-center gap-8" style={{ backgroundColor: c.surface }}>
            <img src={persona.urlimage} alt="" className="w-40 h-40 rounded-full object-cover object-[50%_20%] border-4 shrink-0" style={{ borderColor: c.bg }} />
            <div className="space-y-3">
              <span className="inline-block px-4 py-1 rounded-full text-xs font-bold" style={{ backgroundColor: c.accent, color: c.slabText }}>{persona.category}</span>
              <h1 className="text-4xl font-bold">{persona.fullname}</h1>
              <p className="text-xs leading-relaxed line-clamp-3" style={{ color: c.textSecondary }}>{persona.about}</p>
            </div>
          </div>
          <div className="flex gap-2">
            {["All", "Services", "Experience", "Projects", "Skills"].map((tab, i) => (
              <span
                key={tab}
                className="px-4 py-1.5 rounded-full text-xs font-semibold"
                style={i === 0 ? { backgroundColor: c.btnBg, color: c.btnText } : { backgroundColor: c.surface, color: c.textSecondary }}
              >
                {tab}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-5">
            {(persona.experience || []).slice(0, 2).map((exp, i) => (
              <div key={i} className="rounded-[28px] p-6" style={{ backgroundColor: c.surface }}>
                <p className="text-base font-bold">{exp.role}</p>
                <p className="text-xs font-semibold mb-1.5" style={{ color: c.accent }}>{exp.company}</p>
                <p className="text-xs line-clamp-2" style={{ color: c.textSecondary }}>{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 38. VERTICAL SPINE TABS — Interactive Vertical Tab Switcher Rail + Focused Stage
  if (layout === "vertical-spine-tabs") {
    return (
      <div className="w-[1024px] h-[768px] overflow-hidden flex flex-col" style={{ backgroundColor: c.bg, color: c.textPrimary }}>
        {topBar}
        <div className="flex-1 px-8 py-7 grid grid-cols-12 gap-6">
          <div className="col-span-3 rounded-2xl p-4 space-y-3 text-white shadow-xl" style={{ backgroundColor: c.slabBg }}>
            <div className="flex items-center gap-2.5 pb-3 border-b border-white/15">
              <img src={persona.urlimage} alt="" className="w-12 h-12 rounded-xl object-cover object-[50%_20%] border border-white/25" />
              <div className="min-w-0">
                <p className="text-xs font-bold truncate">{persona.fullname}</p>
                <p className="text-[10px] text-white/75 truncate">{persona.category}</p>
              </div>
            </div>
            {["All", "Services", "Experience", "Projects", "Skills", "Education"].map((tab, i) => (
              <div
                key={tab}
                className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold ${
                  i === 0 ? "bg-white text-slate-900 shadow" : "text-white/80"
                }`}
              >
                {tab}
              </div>
            ))}
          </div>
          <div className="col-span-9 space-y-5">
            <div className="rounded-2xl border p-6 space-y-2.5" style={{ backgroundColor: c.cardBg, borderColor: c.cardBorder }}>
              <p className="text-xs font-bold uppercase tracking-wider" style={{ color: c.accent }}>{persona.category}</p>
              <h1 className="text-4xl font-bold">{persona.fullname}</h1>
              <p className="text-xs leading-relaxed line-clamp-3" style={{ color: c.textSecondary }}>{persona.about}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {(persona.experience || []).slice(0, 2).map((exp, i) => (
                <div key={i} className="rounded-2xl border p-5" style={{ backgroundColor: c.cardBg, borderColor: c.cardBorder }}>
                  <p className="text-sm font-bold">{exp.role}</p>
                  <p className="text-xs font-semibold mb-1.5" style={{ color: c.accent }}>{exp.company}</p>
                  <p className="text-xs line-clamp-3" style={{ color: c.textSecondary }}>{exp.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 39. LAYERED SHEETS — Stepped 3D Stacked Paper Deck + Protruding Folder Tabs
  if (layout === "layered-sheets") {
    return (
      <div className="w-[1024px] h-[768px] overflow-hidden flex flex-col" style={{ backgroundColor: c.bg, color: c.textPrimary }}>
        {topBar}
        <div className="flex-1 px-12 py-8 space-y-8">
          <div className="relative pt-6">
            <div className="absolute top-0 inset-x-10 h-10 rounded-t-2xl border" style={{ backgroundColor: c.surface, borderColor: c.cardBorder }} />
            <div className="absolute top-3 inset-x-5 h-10 rounded-t-2xl border" style={{ backgroundColor: c.accentSoft, borderColor: c.accentBorder }} />
            <div className="relative z-10 rounded-2xl border p-7 shadow-xl grid grid-cols-12 gap-6 items-center" style={{ backgroundColor: c.cardBg, borderColor: c.cardBorder }}>
              <div className="col-span-4 flex justify-center">
                <img src={persona.urlimage} alt="" className="w-44 h-48 rounded-2xl object-cover object-[50%_20%] border-2" style={{ borderColor: c.accentBorder }} />
              </div>
              <div className="col-span-8 space-y-2.5">
                <span className="inline-block px-3 py-1 rounded-lg text-xs font-bold" style={{ backgroundColor: c.accentSoft, color: c.accent }}>{persona.category}</span>
                <h1 className="text-4xl font-bold">{persona.fullname}</h1>
                <p className="text-xs leading-relaxed line-clamp-3" style={{ color: c.textSecondary }}>{persona.about}</p>
              </div>
            </div>
          </div>
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-t-xl border border-b-0 text-xs font-bold" style={{ backgroundColor: c.cardBg, borderColor: c.cardBorder, color: c.accent }}>
              <span>Work Experience</span>
              <span>01</span>
            </div>
            <div className="rounded-b-2xl rounded-se-2xl border p-5 grid grid-cols-2 gap-4" style={{ backgroundColor: c.cardBg, borderColor: c.cardBorder }}>
              {(persona.experience || []).slice(0, 2).map((exp, i) => (
                <div key={i} className="rounded-xl border p-4" style={{ backgroundColor: c.surface, borderColor: c.cardBorder }}>
                  <p className="text-sm font-bold">{exp.role}</p>
                  <p className="text-xs font-semibold" style={{ color: c.accent }}>{exp.company}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 41. BOOK SPREAD - Open Two-Page Editorial Monograph with Center Spine Gutter
  if (layout === "book-spread") {
    return (
      <div className="w-[1024px] h-[768px] overflow-hidden flex flex-col" style={{ backgroundColor: c.bg, color: c.textPrimary }}>
        {topBar}
        <div className="flex-1 p-8 space-y-6">
          <div className="rounded-xl border shadow-2xl overflow-hidden grid grid-cols-2 h-[440px] relative" style={{ backgroundColor: c.cardBg, borderColor: c.strongBorder }}>
            <div
              className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-10 z-20"
              style={{
                background: c.isLight
                  ? "linear-gradient(90deg, rgba(15,23,42,0) 0%, rgba(15,23,42,0.10) 48%, rgba(15,23,42,0.16) 50%, rgba(15,23,42,0.10) 52%, rgba(15,23,42,0) 100%)"
                  : "linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.45) 48%, rgba(0,0,0,0.65) 50%, rgba(0,0,0,0.45) 52%, rgba(0,0,0,0) 100%)",
              }}
            />
            <div className="p-6 border-e flex flex-col justify-between" style={{ backgroundColor: c.surface, borderColor: c.cardBorder }}>
              <div className="flex justify-between text-[10px] font-mono" style={{ color: c.textMuted }}>
                <span>P.01</span>
                <span>{persona.location}</span>
              </div>
              <img src={persona.urlimage} alt="" className="w-60 h-72 mx-auto object-cover object-[50%_20%] border shadow" style={{ borderColor: c.cardBorder }} />
              <div className="flex justify-between text-[10px] border-t pt-2" style={{ borderColor: c.cardBorder, color: c.textMuted }}>
                <span>{persona.fullname}</span>
                <span>2027</span>
              </div>
            </div>
            <div className="p-8 flex flex-col justify-between">
              <div className="flex justify-between text-[10px] font-mono" style={{ color: c.textMuted }}>
                <span>PORTFOLIO</span>
                <span>P.02</span>
              </div>
              <div className="space-y-3">
                <p className="text-xs font-bold uppercase tracking-[0.22em]" style={{ color: c.accent }}>{persona.category}</p>
                <h1 className="text-4xl font-bold leading-tight">{persona.fullname}</h1>
                <div className="w-12 h-0.5" style={{ backgroundColor: c.accent }} />
                <p className="text-xs leading-relaxed line-clamp-4" style={{ color: c.textSecondary }}>{persona.about}</p>
              </div>
              <p className="text-[11px] pt-3 border-t" style={{ borderColor: c.cardBorder, color: c.textMuted }}>{persona.email}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-5">
            {(persona.experience || []).slice(0, 2).map((exp, i) => (
              <div key={i} className="rounded-xl border p-4" style={{ backgroundColor: c.cardBg, borderColor: c.cardBorder }}>
                <p className="text-sm font-bold">{exp.role}</p>
                <p className="text-xs font-semibold" style={{ color: c.accent }}>{exp.company}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 42. TRI PILLAR - Three Tall Architectural Vertical Pillars with Center Portrait
  if (layout === "tri-pillar") {
    return (
      <div className="w-[1024px] h-[768px] overflow-hidden flex flex-col" style={{ backgroundColor: c.bg, color: c.textPrimary }}>
        {topBar}
        <div className="flex-1 p-8 space-y-6">
          <div className="grid grid-cols-12 gap-4 h-[390px]">
            <div className="col-span-4 rounded-[28px] p-7 flex flex-col justify-between text-white shadow-xl" style={{ backgroundColor: c.slabBg }}>
              <div className="space-y-3">
                <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold bg-white/15">{persona.category}</span>
                <h1 className="text-4xl font-bold leading-tight">{persona.fullname}</h1>
              </div>
              <div className="flex gap-2 pt-3 border-t border-white/15 text-[10px]">
                <span className="px-2.5 py-1 rounded-full bg-white/15">LinkedIn</span>
                <span className="px-2.5 py-1 rounded-full bg-white/15">Portfolio</span>
              </div>
            </div>
            <div className="col-span-4 rounded-[28px] border overflow-hidden relative shadow-xl" style={{ borderColor: c.accentBorder }}>
              <img src={persona.urlimage} alt="" className="w-full h-full object-cover object-[50%_20%]" />
              <div className="absolute bottom-3 inset-x-3 px-3 py-1.5 rounded-xl bg-black/55 text-white text-[11px] truncate">
                {persona.location}
              </div>
            </div>
            <div className="col-span-4 rounded-[28px] border p-7 flex flex-col justify-between" style={{ backgroundColor: c.cardBg, borderColor: c.cardBorder }}>
              <div className="space-y-3">
                <span className="w-8 h-1 rounded-full block" style={{ backgroundColor: c.accent }} />
                <p className="text-xs leading-relaxed line-clamp-6" style={{ color: c.textSecondary }}>{persona.about}</p>
              </div>
              <p className="text-[11px] pt-3 border-t truncate" style={{ borderColor: c.cardBorder, color: c.accent }}>{persona.email}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {(persona.experience || []).slice(0, 2).map((exp, i) => (
              <div key={i} className="rounded-2xl border border-s-4 p-4" style={{ backgroundColor: c.cardBg, borderColor: c.cardBorder, borderInlineStartColor: c.accent }}>
                <p className="text-sm font-bold">{exp.role}</p>
                <p className="text-xs font-semibold" style={{ color: c.accent }}>{exp.company}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 40. HORIZON SPLIT — Dramatic Dark-Upper / Bright-Lower Equator Seam Inversion
  return (
    <div className="w-[1024px] h-[768px] overflow-hidden flex flex-col" style={{ backgroundColor: c.bg, color: c.textPrimary }}>
      {topBar}
      <div className="bg-[#0B1120] text-white px-12 pt-9 pb-24 text-center space-y-2.5">
        <p className="text-xs font-bold uppercase tracking-[0.24em]" style={{ color: c.accent2 }}>{persona.category}</p>
        <h1 className="text-5xl font-bold">{persona.fullname}</h1>
        <p className="text-xs text-slate-300 max-w-2xl mx-auto line-clamp-2">{persona.about}</p>
      </div>
      <div className="-mt-16 flex justify-center relative z-10">
        <div className="p-2 rounded-3xl shadow-2xl border-2" style={{ backgroundColor: c.bg, borderColor: c.accent }}>
          <img src={persona.urlimage} alt="" className="w-32 h-32 rounded-2xl object-cover object-[50%_20%]" />
        </div>
      </div>
      <div className="flex-1 px-12 py-6 grid grid-cols-2 gap-5">
        {(persona.experience || []).slice(0, 2).map((exp, i) => (
          <div key={i} className="rounded-2xl border p-5" style={{ backgroundColor: c.cardBg, borderColor: c.cardBorder }}>
            <p className="text-sm font-bold">{exp.role}</p>
            <p className="text-xs font-semibold mb-1.5" style={{ color: c.accent }}>{exp.company}</p>
            <p className="text-xs line-clamp-2" style={{ color: c.textSecondary }}>{exp.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
