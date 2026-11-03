"use client";
import Image from "next/image";
import { ArrowUpRight, Globe } from "../lucide-react";

function splitPair(str) {
  if (typeof str !== "string") return { title: "", body: "" };
  const idx = str.indexOf(":");
  if (idx > 0 && idx < 45) {
    return { title: str.slice(0, idx).trim(), body: str.slice(idx + 1).trim() };
  }
  return { title: "", body: str };
}

export default function SignatureSections({
  cfg,
  layout,
  visibleSections,
  userDetails,
  content,
  expandedProjects,
  setExpandedProjects,
  setSelectedImage,
  narrowColumn = false,
}) {
  const isSharp =
    layout === "bauhaus-grid" ||
    layout === "checkerboard-grid" ||
    layout === "blueprint-cad" ||
    layout === "gallery-exhibition" ||
    layout === "cinematic-letterbox";
  const isCapsule = layout === "pill-capsules" || layout === "floating-island";
  const isPolaroid = layout === "polaroid-studio";
  const isCatalogue = layout === "accordion-index";
  const isChecker = layout === "checkerboard-grid";
  const isLayered = layout === "layered-sheets";
  const isNotebook = layout === "notebook-ruled";
  const isStaggered = layout === "staggered-steps";
  const isBlueprint = layout === "blueprint-cad";
  const isGallery = layout === "gallery-exhibition";
  const isRibbon = layout === "ribbon-diagonal";
  const isCinema = layout === "cinematic-letterbox";
  const isMonogram = layout === "monogram-emblem";
  const isKanban = layout === "kanban-columns";
  const isBookSpread = layout === "book-spread";
  const isTriPillar = layout === "tri-pillar";

  const radius = isSharp
    ? "rounded-none"
    : isCapsule
    ? "rounded-[28px]"
    : isPolaroid
    ? "rounded-sm"
    : "rounded-2xl";

  const chipRadius = isSharp ? "rounded-none" : "rounded-full";

  const cardBaseStyle = (idx = 0) => {
    if (isChecker) {
      return {
        backgroundColor: idx % 2 === 0 ? cfg.cardBg : cfg.surface,
        borderColor: cfg.strongBorder,
      };
    }
    if (layout === "pill-capsules") {
      return {
        backgroundColor: cfg.surface,
        borderColor: "transparent",
      };
    }
    if (layout === "floating-island") {
      return {
        backgroundColor: cfg.isLight ? "rgba(255,255,255,0.82)" : "rgba(255,255,255,0.055)",
        borderColor: cfg.isLight ? "rgba(15,23,42,0.09)" : "rgba(255,255,255,0.12)",
        boxShadow: cfg.isLight
          ? "0 14px 36px -14px rgba(15,23,42,0.10)"
          : "0 18px 40px -16px rgba(0,0,0,0.55)",
      };
    }
    if (isPolaroid) {
      return {
        backgroundColor: cfg.isLight ? "#FFFFFF" : cfg.cardBg,
        borderColor: cfg.cardBorder,
        boxShadow: cfg.isLight
          ? "0 10px 26px -10px rgba(60,40,20,0.14)"
          : "0 14px 30px -12px rgba(0,0,0,0.6)",
      };
    }
    if (layout === "bauhaus-grid" || isBlueprint) {
      return {
        backgroundColor: cfg.cardBg,
        borderColor: cfg.strongBorder,
      };
    }
    return {
      backgroundColor: cfg.cardBg,
      borderColor: cfg.cardBorder,
    };
  };

  const renderSectionContent = (sectionId, compactBoard = false) => {
    const gridTwo = compactBoard || narrowColumn ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2";

    // ===================== SERVICES =====================
    if (sectionId === "services") {
      if (isCatalogue) {
        return (
          <div className="divide-y" style={{ borderColor: cfg.cardBorder }}>
            {userDetails.services.map((srv, idx) => {
              const { title, body } = splitPair(srv);
              return (
                <div key={idx} className="py-5 first:pt-0 grid sm:grid-cols-12 gap-3 items-baseline">
                  <span className="sm:col-span-2 text-2xl sm:text-3xl font-bold tabular-nums opacity-40" style={{ color: cfg.accent }}>
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div className="sm:col-span-10">
                    {title && <h4 className="text-base sm:text-lg font-bold mb-1" style={{ color: cfg.textPrimary }}>{title}</h4>}
                    <p className="text-sm leading-relaxed" style={{ color: cfg.textSecondary }}>{body}</p>
                  </div>
                </div>
              );
            })}
          </div>
        );
      }

      return (
        <div
          className={
            isChecker
              ? `grid ${gridTwo} gap-0 border-t border-s`
              : `grid ${gridTwo} ${compactBoard ? "gap-3" : "gap-4"}`
          }
          style={isChecker ? { borderColor: cfg.strongBorder } : {}}
        >
          {userDetails.services.map((srv, idx) => {
            const { title, body } = splitPair(srv);
            return (
              <div
                key={idx}
                className={`${
                  isChecker
                    ? "border-e border-b p-6"
                    : `${radius} border ${compactBoard ? "p-4" : "p-5"}`
                } ${isRibbon || isTriPillar ? "border-s-4" : ""} flex flex-col gap-2`}
                style={{
                  ...cardBaseStyle(idx),
                  ...(isRibbon || isTriPillar ? { borderInlineStartColor: cfg.accent } : {}),
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[11px] font-bold tabular-nums px-2 py-0.5 ${
                      layout === "bauhaus-grid"
                        ? ""
                        : chipRadius
                    }`}
                    style={
                      layout === "bauhaus-grid"
                        ? { backgroundColor: cfg.accent, color: cfg.slabText }
                        : { backgroundColor: cfg.accentSoft, color: cfg.accent }
                    }
                  >
                    {isGallery ? `#${String(idx + 1).padStart(2, "0")}` : String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                {title ? (
                  <>
                    <h4 className="text-sm sm:text-base font-bold leading-snug" style={{ color: cfg.textPrimary }}>
                      {title}
                    </h4>
                    <p className="text-xs sm:text-sm leading-relaxed" style={{ color: cfg.textSecondary }}>
                      {body}
                    </p>
                  </>
                ) : (
                  <p className="text-xs sm:text-sm leading-relaxed font-medium" style={{ color: cfg.textPrimary }}>
                    {body}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      );
    }

    // ===================== EXPERIENCE =====================
    if (sectionId === "experience") {
      if (isCatalogue || isCinema) {
        return (
          <div className="divide-y" style={{ borderColor: cfg.cardBorder }}>
            {userDetails.experience.map((exp, idx) => (
              <div key={idx} className="py-5 first:pt-0 grid md:grid-cols-12 gap-3 sm:gap-5">
                <div className="md:col-span-3 space-y-1">
                  <p className="text-xs font-bold uppercase tracking-wider" style={{ color: cfg.accent }}>
                    <span className="inline-flex items-center gap-1">
                      <span>{exp.startDate}</span>
                      <span>-</span>
                      <span>{exp.endDate}</span>
                    </span>
                  </p>
                  <p className="text-xs font-medium" style={{ color: cfg.textMuted }}>
                    {exp.company}
                  </p>
                </div>
                <div className="md:col-span-9 space-y-2">
                  <h4 className="text-base sm:text-lg font-bold" style={{ color: cfg.textPrimary }}>
                    {exp.role}
                  </h4>
                  {exp.description && (
                    <p className="text-xs sm:text-sm leading-relaxed whitespace-pre-wrap" style={{ color: cfg.textSecondary }}>
                      {exp.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        );
      }

      return (
        <div
          className={
            isChecker
              ? "grid grid-cols-1 gap-0 border-t border-s"
              : compactBoard
              ? "space-y-3"
              : "space-y-4"
          }
          style={isChecker ? { borderColor: cfg.strongBorder } : {}}
        >
          {userDetails.experience.map((exp, idx) => (
            <div
              key={idx}
              style={{
                ...cardBaseStyle(idx),
                ...(isRibbon || isTriPillar ? { borderInlineStartColor: cfg.accent } : {}),
              }}
              className={`${
                isChecker
                  ? "border-e border-b p-6"
                  : `${radius} border ${compactBoard ? "p-4" : "p-5 sm:p-6"}`
              } ${isRibbon || isTriPillar ? "border-s-4" : ""}`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-2.5">
                <div>
                  <h4 className="text-sm sm:text-base font-bold leading-snug" style={{ color: cfg.textPrimary }}>
                    {exp.role}
                  </h4>
                  <p className="text-xs sm:text-sm font-semibold mt-0.5" style={{ color: cfg.accent }}>
                    {exp.company}
                  </p>
                </div>
                {(exp.startDate || exp.endDate) && (
                  <span
                    className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 border self-start shrink-0 ${chipRadius}`}
                    style={{
                      backgroundColor: cfg.accentSoft,
                      borderColor: cfg.accentBorder,
                      color: cfg.accent,
                    }}
                  >
                    <span>{exp.startDate}</span>
                    <span>-</span>
                    <span>{exp.endDate}</span>
                  </span>
                )}
              </div>
              {exp.description && (
                <p className="text-xs sm:text-sm leading-relaxed whitespace-pre-wrap" style={{ color: cfg.textSecondary }}>
                  {exp.description}
                </p>
              )}
            </div>
          ))}
        </div>
      );
    }

    // ===================== PROJECTS =====================
    if (sectionId === "projects") {
      if (isCinema && !compactBoard) {
        return (
          <div className="space-y-6">
            {userDetails.projects.map((proj, idx) => {
              const isExpanded = !!expandedProjects[idx];
              const isLong = proj.description && proj.description.length > 180;
              return (
                <div
                  key={idx}
                  style={cardBaseStyle(idx)}
                  className="border grid md:grid-cols-12 overflow-hidden group"
                >
                  {proj.image && (
                    <div
                      onClick={() => setSelectedImage(proj.image)}
                      className={`md:col-span-6 relative aspect-video w-full cursor-pointer flex items-center justify-center p-2 border-b md:border-b-0 ${
                        idx % 2 === 1 ? "md:order-2 md:border-s" : "md:border-e"
                      }`}
                      style={{
                        borderColor: cfg.cardBorder,
                        backgroundColor: cfg.isLight ? "rgba(15,23,42,0.04)" : "rgba(0,0,0,0.38)",
                      }}
                    >
                      <Image
                        src={proj.image}
                        alt={proj.title || "Project"}
                        fill
                        className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                  )}
                  <div className={`${proj.image ? "md:col-span-6" : "md:col-span-12"} p-6 flex flex-col justify-between gap-4`}>
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: cfg.accent }}>
                        <span>{String(idx + 1).padStart(2, "0")} / {String(userDetails.projects.length).padStart(2, "0")}</span>
                        {proj.link && (
                          <a
                            href={proj.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 hover:underline"
                          >
                            <span>{content?.viewProject || "View"}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                      <h4 className="text-lg sm:text-xl font-bold" style={{ color: cfg.textPrimary }}>
                        {proj.title}
                      </h4>
                      {proj.description && (
                        <div>
                          <p
                            className={`text-xs sm:text-sm leading-relaxed whitespace-pre-wrap ${!isExpanded && isLong ? "line-clamp-4" : ""}`}
                            style={{ color: cfg.textSecondary }}
                          >
                            {proj.description}
                          </p>
                          {isLong && (
                            <button
                              type="button"
                              onClick={() => setExpandedProjects((p) => ({ ...p, [idx]: !p[idx] }))}
                              className="text-xs font-semibold mt-1 cursor-pointer hover:underline"
                              style={{ color: cfg.accent }}
                            >
                              {isExpanded ? content?.readLess || "Read Less" : content?.readMore || "Read More"}
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                    {proj.technologies?.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-3 border-t" style={{ borderColor: cfg.cardBorder }}>
                        {proj.technologies.map((tech, tIdx) => (
                          <span
                            key={tIdx}
                            className="text-[11px] font-medium px-2 py-0.5 border"
                            style={{ backgroundColor: cfg.surface, borderColor: cfg.cardBorder, color: cfg.textSecondary }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        );
      }

      return (
        <div
          className={
            isChecker
              ? `grid ${gridTwo} gap-0 border-t border-s`
              : `grid ${gridTwo} ${compactBoard ? "gap-3.5" : "gap-5"}`
          }
          style={isChecker ? { borderColor: cfg.strongBorder } : {}}
        >
          {userDetails.projects.map((proj, idx) => {
            const isExpanded = !!expandedProjects[idx];
            const isLong = proj.description && proj.description.length > 165;

            return (
              <div
                key={idx}
                style={cardBaseStyle(idx)}
                className={`${
                  isChecker
                    ? "border-e border-b"
                    : `${radius} border`
                } ${isPolaroid ? "p-2.5" : ""} overflow-hidden flex flex-col group`}
              >
                {proj.image && (
                  <div
                    onClick={() => setSelectedImage(proj.image)}
                    className={`relative aspect-video w-full overflow-hidden cursor-pointer flex items-center justify-center p-2 ${
                      isPolaroid ? "border mb-2" : "border-b"
                    }`}
                    style={{
                      borderColor: cfg.cardBorder,
                      backgroundColor: cfg.isLight ? "rgba(15,23,42,0.04)" : "rgba(0,0,0,0.3)",
                    }}
                  >
                    <Image
                      src={proj.image}
                      alt={proj.title || "Project"}
                      fill
                      className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                )}

                <div className={`${isPolaroid ? "px-2 py-2" : compactBoard ? "p-4" : "p-5"} flex-1 flex flex-col justify-between gap-3`}>
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        {isGallery && (
                          <span className="block text-[10px] font-bold uppercase tracking-[0.2em] mb-1" style={{ color: cfg.accent }}>
                            № {String(idx + 1).padStart(2, "0")}
                          </span>
                        )}
                        <h4 className="text-sm sm:text-base font-bold leading-snug" style={{ color: cfg.textPrimary }}>
                          {proj.title}
                        </h4>
                      </div>
                      {proj.link && (
                        <a
                          href={proj.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 border shrink-0 transition hover:opacity-80 ${chipRadius}`}
                          style={{
                            backgroundColor: cfg.accentSoft,
                            borderColor: cfg.accentBorder,
                            color: cfg.accent,
                          }}
                        >
                          <span>{content?.viewProject || "View"}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>

                    {proj.description && (
                      <div>
                        <p
                          className={`text-xs sm:text-sm leading-relaxed whitespace-pre-wrap ${!isExpanded && isLong ? "line-clamp-3" : ""}`}
                          style={{ color: cfg.textSecondary }}
                        >
                          {proj.description}
                        </p>
                        {isLong && (
                          <button
                            type="button"
                            onClick={() => setExpandedProjects((p) => ({ ...p, [idx]: !p[idx] }))}
                            className="text-xs font-semibold mt-1 cursor-pointer hover:underline"
                            style={{ color: cfg.accent }}
                          >
                            {isExpanded ? content?.readLess || "Read Less" : content?.readMore || "Read More"}
                          </button>
                        )}
                      </div>
                    )}
                  </div>

                  {proj.technologies?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-2.5 border-t" style={{ borderColor: cfg.cardBorder }}>
                      {proj.technologies.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className={`text-[11px] font-medium px-2.5 py-0.5 border ${chipRadius}`}
                          style={{
                            backgroundColor: cfg.surface,
                            borderColor: cfg.cardBorder,
                            color: cfg.textSecondary,
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      );
    }

    // ===================== SKILLS =====================
    if (sectionId === "skills") {
      if (isCatalogue) {
        return (
          <div className="divide-y" style={{ borderColor: cfg.cardBorder }}>
            {userDetails.skills.map((skill, idx) => {
              const { title, body } = splitPair(skill);
              const items = body.split(",").map((s) => s.trim()).filter(Boolean);
              return (
                <div key={idx} className="py-4 first:pt-0 grid sm:grid-cols-12 gap-3 items-start">
                  <span className="sm:col-span-4 text-xs font-bold uppercase tracking-wider" style={{ color: cfg.accent }}>
                    {title || `${content?.skills || "Skills"} ${idx + 1}`}
                  </span>
                  <div className="sm:col-span-8 flex flex-wrap gap-1.5">
                    {items.map((item, i) => (
                      <span
                        key={i}
                        className="text-xs px-2.5 py-1 border"
                        style={{ backgroundColor: cfg.surface, borderColor: cfg.cardBorder, color: cfg.textPrimary }}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        );
      }

      return (
        <div
          className={
            isChecker
              ? `grid ${gridTwo} gap-0 border-t border-s`
              : `grid ${gridTwo} ${compactBoard ? "gap-3" : "gap-4"}`
          }
          style={isChecker ? { borderColor: cfg.strongBorder } : {}}
        >
          {userDetails.skills.map((skill, idx) => {
            const { title, body } = splitPair(skill);
            const tags = title ? body.split(",").map((s) => s.trim()).filter(Boolean) : [];
            return (
              <div
                key={idx}
                style={cardBaseStyle(idx)}
                className={`${
                  isChecker
                    ? "border-e border-b p-5"
                    : `${radius} border ${compactBoard ? "p-4" : "p-5"}`
                } space-y-2.5`}
              >
                {title ? (
                  <>
                    <h4 className="text-xs font-bold uppercase tracking-wider" style={{ color: cfg.accent }}>
                      {title}
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className={`text-xs font-medium px-2.5 py-1 border ${chipRadius}`}
                          style={{
                            backgroundColor: cfg.isLight ? cfg.bg : "rgba(255,255,255,0.04)",
                            borderColor: cfg.cardBorder,
                            color: cfg.textPrimary,
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </>
                ) : (
                  <p className="text-xs sm:text-sm font-medium leading-relaxed" style={{ color: cfg.textPrimary }}>
                    {body}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      );
    }

    // ===================== EDUCATION =====================
    if (sectionId === "education") {
      return (
        <div
          className={
            isCatalogue
              ? "divide-y"
              : isChecker
              ? `grid ${gridTwo} gap-0 border-t border-s`
              : `grid ${gridTwo} ${compactBoard ? "gap-3" : "gap-4"}`
          }
          style={{ borderColor: isChecker ? cfg.strongBorder : cfg.cardBorder }}
        >
          {userDetails.education.map((edu, idx) => (
            <div
              key={idx}
              style={isCatalogue ? {} : cardBaseStyle(idx)}
              className={
                isCatalogue
                  ? "py-4 first:pt-0 grid sm:grid-cols-12 gap-2"
                  : isChecker
                  ? "border-e border-b p-5 flex flex-col justify-between gap-2"
                  : `${radius} border ${compactBoard ? "p-4" : "p-5"} flex flex-col justify-between gap-2.5`
              }
            >
              {isCatalogue ? (
                <>
                  <div className="sm:col-span-3 text-xs font-semibold" style={{ color: cfg.accent }}>
                    <span className="inline-flex items-center gap-1">
                      <span>{edu.startYear}</span>
                      <span>-</span>
                      <span>{edu.endYear}</span>
                    </span>
                  </div>
                  <div className="sm:col-span-9">
                    <h4 className="text-sm sm:text-base font-bold" style={{ color: cfg.textPrimary }}>{edu.degree}</h4>
                    <p className="text-xs sm:text-sm font-medium mt-0.5" style={{ color: cfg.textSecondary }}>{edu.school}</p>
                    {edu.field && <p className="text-xs mt-1" style={{ color: cfg.textMuted }}>{edu.field}</p>}
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h4 className="text-sm sm:text-base font-bold leading-snug" style={{ color: cfg.textPrimary }}>
                        {edu.degree}
                      </h4>
                      {(edu.startYear || edu.endYear) && (
                        <span
                          className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 border shrink-0 ${chipRadius}`}
                          style={{
                            backgroundColor: cfg.accentSoft,
                            borderColor: cfg.accentBorder,
                            color: cfg.accent,
                          }}
                        >
                          <span>{edu.startYear}</span>
                          <span>-</span>
                          <span>{edu.endYear}</span>
                        </span>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm font-semibold" style={{ color: cfg.textSecondary }}>{edu.school}</p>
                  </div>
                  {edu.field && (
                    <p className="text-xs pt-2 border-t leading-relaxed" style={{ borderColor: cfg.cardBorder, color: cfg.textMuted }}>
                      {edu.field}
                    </p>
                  )}
                </>
              )}
            </div>
          ))}
        </div>
      );
    }

    // ===================== CERTIFICATES =====================
    if (sectionId === "certificates") {
      return (
        <div
          className={
            isChecker
              ? `grid ${gridTwo} gap-0 border-t border-s`
              : `grid ${gridTwo} ${compactBoard ? "gap-3.5" : "gap-5"}`
          }
          style={isChecker ? { borderColor: cfg.strongBorder } : {}}
        >
          {userDetails.certificates.map((cert, idx) => (
            <div
              key={idx}
              style={cardBaseStyle(idx)}
              className={`${
                isChecker ? "border-e border-b" : `${radius} border`
              } ${isPolaroid ? "p-2.5" : ""} overflow-hidden flex flex-col group`}
            >
              {cert.cfimage && (
                <div
                  onClick={() => setSelectedImage(cert.cfimage)}
                  className={`relative aspect-video w-full overflow-hidden cursor-pointer flex items-center justify-center p-2 ${
                    isPolaroid ? "border mb-2" : "border-b"
                  }`}
                  style={{
                    borderColor: cfg.cardBorder,
                    backgroundColor: cfg.isLight ? "rgba(15,23,42,0.04)" : "rgba(0,0,0,0.3)",
                  }}
                >
                  <Image
                    src={cert.cfimage}
                    alt={cert.title || cert.name || "Certificate"}
                    fill
                    className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
              )}
              <div className={`${isPolaroid ? "px-2 py-1.5" : "p-4"} space-y-1`}>
                {(cert.title || cert.name) && (
                  <h4 className="text-sm font-bold" style={{ color: cfg.textPrimary }}>
                    {cert.title || cert.name}
                  </h4>
                )}
                {cert.description && (
                  <p className="text-xs sm:text-sm leading-relaxed whitespace-pre-wrap" style={{ color: cfg.textSecondary }}>
                    {cert.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      );
    }

    // ===================== LANGUAGES =====================
    if (sectionId === "languages") {
      return (
        <div className="flex flex-wrap gap-2.5">
          {userDetails.languages.map((langItem, idx) => (
            <div
              key={idx}
              style={cardBaseStyle(idx)}
              className={`inline-flex items-center gap-2 px-4 py-2 ${chipRadius} border text-xs sm:text-sm font-medium`}
            >
              <Globe className="w-3.5 h-3.5 shrink-0" style={{ color: cfg.accent }} />
              <span style={{ color: cfg.textPrimary }}>{langItem}</span>
            </div>
          ))}
        </div>
      );
    }

    return null;
  };

  // ===================== SPECIAL MULTI-COLUMN BOARD FOR KANBAN (#25) =====================
  if (isKanban) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-start">
        {visibleSections.map((sec, idx) => {
          const Icon = sec.icon;
          const isWide = sec.id === "projects" && visibleSections.length > 2;
          return (
            <section
              id={sec.id}
              key={sec.id}
              className={`scroll-mt-24 rounded-2xl border border-t-4 p-4 sm:p-5 space-y-4 ${
                isWide ? "md:col-span-2" : ""
              }`}
              style={{
                backgroundColor: cfg.surface,
                borderColor: cfg.cardBorder,
                borderTopColor: idx % 2 === 0 ? cfg.accent : cfg.accent2,
              }}
            >
              <div className="flex items-center justify-between gap-2 pb-2 border-b" style={{ borderColor: cfg.cardBorder }}>
                <div className="flex items-center gap-2">
                  <Icon className="w-4 h-4 shrink-0" style={{ color: idx % 2 === 0 ? cfg.accent : cfg.accent2 }} />
                  <h3 className="text-sm sm:text-base font-bold tracking-tight" style={{ color: cfg.textPrimary }}>
                    {sec.label}
                  </h3>
                </div>
                <span className="text-[11px] font-bold tabular-nums px-2 py-0.5 rounded-md" style={{ backgroundColor: cfg.cardBg, color: cfg.textMuted }}>
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>
              {renderSectionContent(sec.id, !isWide)}
            </section>
          );
        })}
      </div>
    );
  }

  // ===================== STANDARD + SPECIALIZED SECTION WRAPPERS =====================
  return (
    <div className={isChecker ? "space-y-10" : "space-y-11"}>
      {visibleSections.map((sec, idx) => {
        const Icon = sec.icon;
        const num = String(idx + 1).padStart(2, "0");

        // #39 LAYERED SHEETS: Physical folder tab protruding above each section sheet
        if (isLayered) {
          return (
            <section id={sec.id} key={sec.id} className="scroll-mt-24">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-t-xl border border-b-0 text-xs sm:text-sm font-bold"
                style={{
                  backgroundColor: cfg.cardBg,
                  borderColor: cfg.cardBorder,
                  color: cfg.accent,
                }}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{sec.label}</span>
                <span className="opacity-55 tabular-nums">{num}</span>
              </div>
              <div
                className="rounded-b-2xl rounded-se-2xl border p-5 sm:p-7 shadow-sm"
                style={{ backgroundColor: cfg.cardBg, borderColor: cfg.cardBorder }}
              >
                {renderSectionContent(sec.id)}
              </div>
            </section>
          );
        }

        // #31 NOTEBOOK RULED: Margin-column layout with continuous vertical margin line
        if (isNotebook) {
          return (
            <section id={sec.id} key={sec.id} className="scroll-mt-24 grid md:grid-cols-12 gap-5 md:gap-0 items-start">
              <div className="md:col-span-3 md:pe-6 pt-1">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] block mb-1 tabular-nums" style={{ color: cfg.accent }}>
                  § {num}
                </span>
                <h3 className="text-lg font-bold tracking-tight" style={{ color: cfg.textPrimary }}>
                  {sec.label}
                </h3>
              </div>
              <div className="md:col-span-9 md:ps-7 md:border-s-2" style={{ borderColor: cfg.accent }}>
                {renderSectionContent(sec.id)}
              </div>
            </section>
          );
        }

        // #33 STAGGERED STEPS: Giant hollow outlined numbers + alternating indent
        if (isStaggered) {
          const offsetClass = idx % 2 === 1 ? "md:ps-10" : "md:pe-10";
          return (
            <section id={sec.id} key={sec.id} className={`scroll-mt-24 ${offsetClass}`}>
              <div className="flex items-end gap-4 mb-5 border-b pb-3" style={{ borderColor: cfg.cardBorder }}>
                <span
                  className="text-4xl sm:text-5xl font-bold leading-none select-none tabular-nums"
                  style={{
                    color: "transparent",
                    WebkitTextStroke: `1.5px ${cfg.accent}`,
                  }}
                >
                  {num}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight pb-0.5" style={{ color: cfg.textPrimary }}>
                  {sec.label}
                </h3>
              </div>
              {renderSectionContent(sec.id)}
            </section>
          );
        }

        // #26 BAUHAUS GRID: Bold geometric color-block header bar
        if (layout === "bauhaus-grid") {
          return (
            <section id={sec.id} key={sec.id} className="scroll-mt-24">
              <div className="flex items-stretch border mb-5" style={{ borderColor: cfg.strongBorder }}>
                <div
                  className="px-4 py-2.5 flex items-center justify-center font-bold text-sm tabular-nums"
                  style={{ backgroundColor: idx % 2 === 0 ? cfg.accent : cfg.accent2, color: cfg.slabText }}
                >
                  {num}
                </div>
                <div className="px-4 py-2.5 flex items-center gap-2.5 flex-1" style={{ backgroundColor: cfg.cardBg }}>
                  <Icon className="w-4 h-4" style={{ color: cfg.textPrimary }} />
                  <h3 className="text-base sm:text-lg font-bold uppercase tracking-wider" style={{ color: cfg.textPrimary }}>
                    {sec.label}
                  </h3>
                </div>
              </div>
              {renderSectionContent(sec.id)}
            </section>
          );
        }

        // #32 MONOGRAM EMBLEM: Luxury centered double-hairline section title
        if (isMonogram) {
          return (
            <section id={sec.id} key={sec.id} className="scroll-mt-24">
              <div className="flex items-center gap-4 mb-6">
                <div className="h-px flex-1" style={{ backgroundColor: cfg.cardBorder }} />
                <div className="text-center">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.26em]" style={{ color: cfg.accent }}>
                    {num}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold uppercase tracking-[0.14em]" style={{ color: cfg.textPrimary }}>
                    {sec.label}
                  </h3>
                </div>
                <div className="h-px flex-1" style={{ backgroundColor: cfg.cardBorder }} />
              </div>
              {renderSectionContent(sec.id)}
            </section>
          );
        }

        // #34 BLUEPRINT CAD: Technical specification callout bar
        if (isBlueprint) {
          return (
            <section id={sec.id} key={sec.id} className="scroll-mt-24">
              <div className="flex items-center justify-between border-y py-2 px-3 mb-5" style={{ borderColor: cfg.strongBorder, backgroundColor: cfg.surface }}>
                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-bold px-1.5 py-0.5 border tabular-nums" style={{ borderColor: cfg.accent, color: cfg.accent }}>
                    [{num}]
                  </span>
                  <h3 className="text-sm sm:text-base font-bold uppercase tracking-widest" style={{ color: cfg.textPrimary }}>
                    {sec.label}
                  </h3>
                </div>
                <span className="text-[11px] font-mono tabular-nums hidden sm:inline" style={{ color: cfg.textMuted }}>
                  {new Date().getFullYear()}
                </span>
              </div>
              {renderSectionContent(sec.id)}
            </section>
          );
        }

        // #30 RIBBON DIAGONAL: Skewed angular accent badge header
        if (isRibbon) {
          return (
            <section id={sec.id} key={sec.id} className="scroll-mt-24">
              <div className="flex items-center gap-3 mb-6">
                <span
                  className="px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider -skew-x-12 inline-block"
                  style={{ backgroundColor: cfg.accent, color: cfg.slabText }}
                >
                  <span className="inline-block skew-x-12">{num}</span>
                </span>
                <h3 className="text-lg sm:text-xl font-bold tracking-tight" style={{ color: cfg.textPrimary }}>
                  {sec.label}
                </h3>
                <div className="h-0.5 flex-1 opacity-25" style={{ backgroundColor: cfg.accent }} />
              </div>
              {renderSectionContent(sec.id)}
            </section>
          );
        }

        // #41 BOOK SPREAD: Open monograph chapter divider
        if (isBookSpread) {
          return (
            <section id={sec.id} key={sec.id} className="scroll-mt-24">
              <div className="flex items-end justify-between gap-4 pb-3 mb-6 border-b-2" style={{ borderColor: cfg.strongBorder }}>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.26em] block mb-1 tabular-nums" style={{ color: cfg.accent }}>
                    {num}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight" style={{ color: cfg.textPrimary }}>
                    {sec.label}
                  </h3>
                </div>
                <span className="text-xs font-mono tabular-nums" style={{ color: cfg.textMuted }}>
                  P.{String(idx + 3).padStart(2, "0")}
                </span>
              </div>
              {renderSectionContent(sec.id)}
            </section>
          );
        }

        // #42 TRI PILLAR: Vertical pillar accent cap header
        if (isTriPillar) {
          return (
            <section id={sec.id} key={sec.id} className="scroll-mt-24">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-1.5 h-8 rounded-full shrink-0" style={{ backgroundColor: cfg.accent }} />
                <h3 className="text-lg sm:text-2xl font-bold tracking-tight" style={{ color: cfg.textPrimary }}>
                  {sec.label}
                </h3>
                <span
                  className="ms-auto text-xs font-bold tabular-nums px-2.5 py-1 rounded-full"
                  style={{ backgroundColor: cfg.accentSoft, color: cfg.accent }}
                >
                  {num}
                </span>
              </div>
              {renderSectionContent(sec.id)}
            </section>
          );
        }

        // DEFAULT REFINED HEADER (Tailored cleanly to remaining shells: browser-os, accordion-index, polaroid-studio, split-monolith, floating-island, cinema, id-pass, gallery-exhibition, checkerboard, pill-capsules, vertical-spine-tabs, horizon-split)
        return (
          <section id={sec.id} key={sec.id} className="scroll-mt-24">
            <div
              className="flex items-center justify-between gap-3 pb-3 mb-6 border-b"
              style={{ borderColor: isChecker ? cfg.strongBorder : cfg.cardBorder }}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`w-8 h-8 flex items-center justify-center shrink-0 border ${chipRadius}`}
                  style={{
                    backgroundColor: cfg.accentSoft,
                    borderColor: cfg.accentBorder,
                    color: cfg.accent,
                  }}
                >
                  <Icon className="w-4 h-4" strokeWidth={1.8} />
                </span>
                <h3 className="text-lg sm:text-xl font-bold tracking-tight" style={{ color: cfg.textPrimary }}>
                  {sec.label}
                </h3>
              </div>
              <span className="text-xs font-bold tabular-nums" style={{ color: cfg.textMuted }}>
                {isGallery ? `№ ${num}` : num}
              </span>
            </div>
            {renderSectionContent(sec.id)}
          </section>
        );
      })}
    </div>
  );
}
