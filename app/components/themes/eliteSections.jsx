"use client";
import Image from "next/image";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  ChevronDown,
  ChevronUp,
  Globe,
  GraduationCap,
  Languages,
  Layers,
} from "../lucide-react";

export function renderDateRange(startDate, endDate) {
  return (
    <span className="inline-flex items-center gap-1 whitespace-nowrap">
      <span>{startDate}</span>
      <span>-</span>
      <span>{endDate}</span>
    </span>
  );
}

/**
 * Renders every portfolio section with a distinct visual grammar tailored
 * specifically to each of the 10 elite architectures.
 */
export function renderEliteSectionBody({
  key,
  cfg,
  userDetails,
  content,
  expandedProjects,
  toggleProject,
  setSelectedImage,
}) {
  const layout = cfg.layout;
  const isBrutal = layout === "brutal-studio";
  const isSwiss = layout === "swiss-poster";
  const isSplit = layout === "split-stage";
  const isMagazine = layout === "magazine-press";
  const isTabs = layout === "folder-tabs";
  const isResume = layout === "paper-resume";
  const isCover = layout === "cover-card";
  const isArch = layout === "arch-canvas";
  const isChronicle = layout === "center-chronicle";
  const isBanded = layout === "banded-agency";

  const cardStyle = isBrutal
    ? {
        background: cfg.cardBg,
        border: `2px solid ${cfg.cardBorder}`,
        boxShadow: `5px 5px 0px ${cfg.shadowColor}`,
      }
    : {
        background: cfg.cardBg,
        border: `1px solid ${cfg.cardBorder}`,
      };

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

  const badgeStyle = isBrutal
    ? {
        background: cfg.accent,
        color: cfg.btnText,
        border: `2px solid ${cfg.cardBorder}`,
      }
    : {
        background: cfg.accentSoft,
        border: `1px solid ${cfg.accentBorder}`,
        color: cfg.accent,
      };

  const ExpandToggle = ({ index, text, limit = 135 }) => {
    if (!text) return null;
    const isExp = !!expandedProjects[index];
    const long = text.length > limit;
    return (
      <p
        className="text-sm leading-relaxed"
        style={{ color: cfg.textSecondary }}
      >
        {isExp || !long ? text : `${text.slice(0, limit)}...`}
        {long && (
          <button
            type="button"
            onClick={() => toggleProject(index)}
            className="ms-1.5 font-bold inline-flex items-center"
            style={{ color: cfg.accent }}
          >
            {isExp ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          </button>
        )}
      </p>
    );
  };

  // =========================================================================
  // 1. SERVICES — 6 genuinely different presentations
  // =========================================================================
  if (key === "services") {
    // Split Stage & Arch Canvas: borderless horizontal hairline list rows
    if (isSplit || isArch) {
      return (
        <div
          className="divide-y border-y"
          style={{ borderColor: cfg.cardBorder }}
        >
          {userDetails.services.map((srv, i) => (
            <div
              key={i}
              className="py-5 flex flex-col sm:flex-row sm:items-baseline gap-3 sm:gap-8"
              style={{ borderColor: cfg.cardBorder }}
            >
              <span
                className="text-xs sm:text-sm font-extrabold tracking-[0.2em] shrink-0"
                style={{ color: cfg.accent }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <p
                className="text-base sm:text-lg font-medium leading-relaxed"
                style={{ color: cfg.textPrimary }}
              >
                {srv}
              </p>
            </div>
          ))}
        </div>
      );
    }

    // Swiss Poster: sharp 0px bordered grid cells
    if (isSwiss) {
      return (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 border-t border-s"
          style={{ borderColor: cfg.cardBorder }}
        >
          {userDetails.services.map((srv, i) => (
            <div
              key={i}
              className="p-6 border-b border-e flex flex-col justify-between gap-4"
              style={{ borderColor: cfg.cardBorder, background: cfg.cardBg }}
            >
              <span
                className="text-xs font-extrabold uppercase tracking-[0.2em]"
                style={{ color: cfg.accent }}
              >
                [{String(i + 1).padStart(2, "0")}]
              </span>
              <p
                className="text-sm sm:text-base font-medium leading-relaxed"
                style={{ color: cfg.textPrimary }}
              >
                {srv}
              </p>
            </div>
          ))}
        </div>
      );
    }

    // Brutal Studio: chunky alternating offset-shadow cards with top colored bar
    if (isBrutal) {
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {userDetails.services.map((srv, i) => (
            <div
              key={i}
              style={cardStyle}
              className="rounded-xl overflow-hidden flex flex-col"
            >
              <div
                className="px-4 py-2 flex items-center justify-between border-b-2"
                style={{
                  background: i % 2 === 0 ? cfg.accent : cfg.surface,
                  borderColor: cfg.cardBorder,
                  color: i % 2 === 0 ? cfg.btnText : cfg.textPrimary,
                }}
              >
                <span className="text-xs font-extrabold">
                  #{String(i + 1).padStart(2, "0")}
                </span>
                <Briefcase size={15} />
              </div>
              <p
                className="p-5 text-sm sm:text-base font-semibold leading-relaxed"
                style={{ color: cfg.textPrimary }}
              >
                {srv}
              </p>
            </div>
          ))}
        </div>
      );
    }

    // Magazine Press: clean multi-column editorial bullets with accent rules
    if (isMagazine) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
          {userDetails.services.map((srv, i) => (
            <div
              key={i}
              className="pt-4 border-t-2"
              style={{ borderColor: i === 0 ? cfg.accent : cfg.cardBorder }}
            >
              <div
                className="text-xs font-bold tracking-[0.25em] mb-2"
                style={{ color: cfg.accent }}
              >
                {String(i + 1).padStart(2, "0")}
              </div>
              <p
                className="text-sm sm:text-base leading-relaxed"
                style={{ color: cfg.textPrimary }}
              >
                {srv}
              </p>
            </div>
          ))}
        </div>
      );
    }

    // Paper Resume: clean left-accented compact rows
    if (isResume) {
      return (
        <div className="space-y-3">
          {userDetails.services.map((srv, i) => (
            <div
              key={i}
              className="ps-4 py-2 border-s-[3px]"
              style={{ borderColor: cfg.accent, background: cfg.surface }}
            >
              <p
                className="text-sm leading-relaxed font-medium"
                style={{ color: cfg.textPrimary }}
              >
                {srv}
              </p>
            </div>
          ))}
        </div>
      );
    }

    // Cover Card / Center Chronicle / Folder Tabs / Banded Agency
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {userDetails.services.map((srv, i) => (
          <div
            key={i}
            style={cardStyle}
            className="rounded-2xl p-5 flex items-start gap-4 transition-transform hover:-translate-y-0.5"
          >
            <div
              style={badgeStyle}
              className="w-10 h-10 rounded-xl flex items-center justify-center font-extrabold text-sm shrink-0"
            >
              {String(i + 1).padStart(2, "0")}
            </div>
            <p
              className="text-sm sm:text-base leading-relaxed font-medium"
              style={{ color: cfg.textSecondary }}
            >
              {srv}
            </p>
          </div>
        ))}
      </div>
    );
  }

  // =========================================================================
  // 2. EXPERIENCE — 6 radically different layouts
  // =========================================================================
  if (key === "experience") {
    // Center Chronicle: TRUE ALTERNATING LEFT-RIGHT CENTER-SPINE TIMELINE!
    if (isChronicle) {
      return (
        <div className="relative">
          {/* Center vertical spine on desktop, start spine on mobile */}
          <div
            className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px]"
            style={{
              background: `linear-gradient(180deg, ${cfg.accent}, ${cfg.cardBorder})`,
            }}
          />
          <div
            className="md:hidden absolute top-0 bottom-0 start-3 w-[2px]"
            style={{ background: cfg.cardBorder }}
          />
          <div className="space-y-8">
            {userDetails.experience.map((exp, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div
                  key={i}
                  className="relative grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-10 items-start ps-9 md:ps-0"
                >
                  {/* Node dot */}
                  <span
                    className="absolute top-5 start-1 md:start-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full z-10"
                    style={{
                      background: cfg.accent,
                      boxShadow: `0 0 0 5px ${cfg.bg}`,
                    }}
                  />
                  <div
                    className={
                      isLeft ? "md:col-start-1 md:text-end" : "md:col-start-2"
                    }
                  >
                    <div style={cardStyle} className="rounded-2xl p-5 sm:p-6">
                      <span
                        style={badgeStyle}
                        className="inline-block px-3 py-1 rounded-full text-xs font-bold mb-2.5"
                      >
                        {renderDateRange(exp.startDate, exp.endDate)}
                      </span>
                      <h3
                        className="text-lg font-extrabold"
                        style={{ color: cfg.textPrimary }}
                      >
                        {exp.role || exp.title}
                      </h3>
                      <p
                        className="text-sm font-semibold mt-0.5"
                        style={{ color: cfg.accent }}
                      >
                        {exp.company}
                      </p>
                      {exp.description && (
                        <p
                          className="text-sm leading-relaxed mt-3 text-start"
                          style={{ color: cfg.textSecondary }}
                        >
                          {exp.description}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    // Split Stage & Swiss Poster: 3-column hairline architectural table rows
    if (isSplit || isSwiss) {
      return (
        <div
          className="divide-y border-y"
          style={{ borderColor: cfg.cardBorder }}
        >
          {userDetails.experience.map((exp, i) => (
            <div
              key={i}
              className="py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline"
              style={{ borderColor: cfg.cardBorder }}
            >
              <div
                className="md:col-span-3 text-xs sm:text-sm font-bold"
                style={{ color: cfg.accent }}
              >
                {renderDateRange(exp.startDate, exp.endDate)}
              </div>
              <div className="md:col-span-4">
                <h3
                  className="text-lg font-extrabold"
                  style={{ color: cfg.textPrimary }}
                >
                  {exp.role || exp.title}
                </h3>
                <p
                  className="text-sm font-medium mt-0.5"
                  style={{ color: cfg.textMuted }}
                >
                  {exp.company}
                </p>
              </div>
              <div className="md:col-span-5">
                {exp.description && (
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: cfg.textSecondary }}
                  >
                    {exp.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      );
    }

    // Paper Resume & Arch Canvas: crisp executive vertical rule timeline
    if (isResume || isArch) {
      return (
        <div
          className="relative ps-6 border-s-2 space-y-7"
          style={{ borderColor: cfg.cardBorder }}
        >
          {userDetails.experience.map((exp, i) => (
            <div key={i} className="relative">
              <span
                className="absolute -start-[31px] top-1.5 w-3.5 h-3.5 rounded-full border-2"
                style={{
                  background: cfg.bg,
                  borderColor: cfg.accent,
                }}
              />
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <h3
                  className="text-base sm:text-lg font-extrabold"
                  style={{ color: cfg.textPrimary }}
                >
                  {exp.role || exp.title}
                </h3>
                <span
                  className="text-xs font-bold"
                  style={{ color: cfg.accent }}
                >
                  {renderDateRange(exp.startDate, exp.endDate)}
                </span>
              </div>
              <p
                className="text-sm font-semibold mt-0.5"
                style={{ color: cfg.textMuted }}
              >
                {exp.company}
              </p>
              {exp.description && (
                <p
                  className="text-sm leading-relaxed mt-2"
                  style={{ color: cfg.textSecondary }}
                >
                  {exp.description}
                </p>
              )}
            </div>
          ))}
        </div>
      );
    }

    // Cover Card: connected cards with bold company initial monogram badge
    if (isCover) {
      return (
        <div className="space-y-4">
          {userDetails.experience.map((exp, i) => (
            <div
              key={i}
              style={cardStyle}
              className="rounded-2xl p-5 flex items-start gap-4"
            >
              <div
                style={{ background: cfg.btnBg, color: cfg.btnText }}
                className="w-12 h-12 rounded-2xl flex items-center justify-center font-extrabold text-lg shrink-0"
              >
                {(exp.company || exp.role || exp.title || "?").charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <h3
                    className="text-base sm:text-lg font-extrabold"
                    style={{ color: cfg.textPrimary }}
                  >
                    {exp.role || exp.title}
                  </h3>
                  <span
                    style={badgeStyle}
                    className="text-xs font-bold px-2.5 py-0.5 rounded-full self-start"
                  >
                    {renderDateRange(exp.startDate, exp.endDate)}
                  </span>
                </div>
                <p
                  className="text-sm font-semibold mt-0.5"
                  style={{ color: cfg.accent }}
                >
                  {exp.company}
                </p>
                {exp.description && (
                  <p
                    className="text-sm leading-relaxed mt-2.5"
                    style={{ color: cfg.textSecondary }}
                  >
                    {exp.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      );
    }

    // Brutal Studio / Magazine / Folder Tabs / Banded Agency
    return (
      <div className="space-y-4">
        {userDetails.experience.map((exp, i) => (
          <div
            key={i}
            style={cardStyle}
            className={`${isBrutal ? "rounded-xl" : "rounded-2xl"} p-5 sm:p-6`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2.5">
              <div>
                <h3
                  className="text-lg sm:text-xl font-extrabold"
                  style={{ color: cfg.textPrimary }}
                >
                  {exp.role || exp.title}
                </h3>
                <p
                  className="text-sm font-bold mt-0.5"
                  style={{ color: cfg.accent }}
                >
                  {exp.company}
                </p>
              </div>
              <span
                style={badgeStyle}
                className={`text-xs font-extrabold px-3 py-1 ${
                  isBrutal ? "rounded-lg" : "rounded-full"
                } self-start sm:self-auto`}
              >
                {renderDateRange(exp.startDate, exp.endDate)}
              </span>
            </div>
            {exp.description && (
              <p
                className="text-sm leading-relaxed"
                style={{ color: cfg.textSecondary }}
              >
                {exp.description}
              </p>
            )}
          </div>
        ))}
      </div>
    );
  }

  // =========================================================================
  // 3. SKILLS — distinct visual representations
  // =========================================================================
  if (key === "skills") {
    // Magazine Press: clean typographic dot-separated editorial list
    if (isMagazine) {
      return (
        <div
          className="py-5 border-y flex flex-wrap items-center gap-x-4 gap-y-2.5"
          style={{ borderColor: cfg.cardBorder }}
        >
          {userDetails.skills.map((skill, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-4 text-base sm:text-lg font-semibold"
              style={{ color: cfg.textPrimary }}
            >
              <span>{skill}</span>
              {i < userDetails.skills.length - 1 && (
                <span style={{ color: cfg.accent }}>•</span>
              )}
            </span>
          ))}
        </div>
      );
    }

    // Swiss Poster: sharp 0px flat tabular cells
    if (isSwiss) {
      return (
        <div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 border-t border-s"
          style={{ borderColor: cfg.cardBorder }}
        >
          {userDetails.skills.map((skill, i) => (
            <div
              key={i}
              className="px-4 py-3 border-b border-e text-xs sm:text-sm font-bold flex items-center justify-between gap-2"
              style={{ borderColor: cfg.cardBorder, background: cfg.cardBg }}
            >
              <span className="truncate">{skill}</span>
              <span
                className="w-1.5 h-1.5 shrink-0"
                style={{ background: cfg.accent }}
              />
            </div>
          ))}
        </div>
      );
    }

    // Brutal Studio: bold sticker tags with crisp borders & mini shadows
    if (isBrutal) {
      return (
        <div className="flex flex-wrap gap-3">
          {userDetails.skills.map((skill, i) => (
            <span
              key={i}
              style={{
                background: i % 3 === 0 ? cfg.accent : cfg.cardBg,
                color: i % 3 === 0 ? cfg.btnText : cfg.textPrimary,
                border: `2px solid ${cfg.cardBorder}`,
                boxShadow: `3px 3px 0px ${cfg.shadowColor}`,
              }}
              className="px-4 py-2 rounded-lg text-xs sm:text-sm font-extrabold"
            >
              {skill}
            </span>
          ))}
        </div>
      );
    }

    // Banded Agency / Folder Tabs / Split Stage / Cover / Arch / Chronicle
    return (
      <div className="flex flex-wrap gap-2.5">
        {userDetails.skills.map((skill, i) => (
          <span
            key={i}
            style={{
              background: isBanded ? cfg.cardBg : cfg.surface,
              border: `1px solid ${cfg.cardBorder}`,
              color: cfg.textPrimary,
            }}
            className="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center gap-2"
          >
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{ background: cfg.accent }}
            />
            {skill}
          </span>
        ))}
      </div>
    );
  }

  // =========================================================================
  // 4. PROJECTS — 5 radically different showcases
  // =========================================================================
  if (key === "projects") {
    // Magazine Press & Split Stage: alternating horizontal editorial spreads
    if (isMagazine || isSplit) {
      return (
        <div className="space-y-8">
          {userDetails.projects.map((project, i) => (
            <article
              key={i}
              className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center pb-8 border-b last:border-b-0"
              style={{ borderColor: cfg.cardBorder }}
            >
              {project.image && (
                <div
                  className={`md:col-span-6 relative aspect-video overflow-hidden flex items-center justify-center p-1.5 ${
                    isMagazine ? "rounded-lg" : "rounded-2xl"
                  } ${i % 2 === 1 ? "md:order-2" : ""}`}
                  style={{
                    border: `1px solid ${cfg.cardBorder}`,
                    background: cfg.isLight ? "rgba(0,0,0,0.04)" : "rgba(0,0,0,0.28)",
                  }}
                >
                  <Image
                    src={project.image}
                    alt={project.title || "Project"}
                    width={720}
                    height={450}
                    className="w-full h-full object-contain transition-transform duration-300 hover:scale-[1.02]"
                  />
                </div>
              )}
              <div
                className={`${
                  project.image ? "md:col-span-6" : "md:col-span-12"
                } space-y-3`}
              >
                <div className="flex items-center justify-between gap-2 text-xs font-bold">
                  <span
                    className="tracking-[0.2em]"
                    style={{ color: cfg.accent }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {project.startDate && (
                    <span style={{ color: cfg.textMuted }}>
                      {renderDateRange(project.startDate, project.endDate)}
                    </span>
                  )}
                </div>
                <h3
                  className="text-xl sm:text-2xl font-extrabold"
                  style={{ color: cfg.textPrimary }}
                >
                  {project.title}
                </h3>
                <ExpandToggle index={i} text={project.description} limit={160} />
                {project.technologies?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        style={{
                          background: cfg.surface,
                          border: `1px solid ${cfg.cardBorder}`,
                        }}
                        className="px-2.5 py-1 rounded text-xs font-semibold"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
                {project.link && (
                  <div className="pt-2">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={btnStyle}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold hover:opacity-90 transition"
                    >
                      <span>{content?.viewProject || "View Project"}</span>
                      <ArrowUpRight size={15} />
                    </a>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      );
    }

    // Cover Card: Behance-style full-bleed cover tiles with floating caption bar
    if (isCover) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {userDetails.projects.map((project, i) => (
            <article
              key={i}
              style={cardStyle}
              className="rounded-3xl overflow-hidden flex flex-col group"
            >
              <div
                className="relative aspect-video w-full overflow-hidden flex items-center justify-center p-1.5"
                style={{
                  background: cfg.isLight ? "rgba(0,0,0,0.04)" : "rgba(0,0,0,0.28)",
                }}
              >
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title || "Project"}
                    width={720}
                    height={450}
                    className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                ) : (
                  <div
                    className="w-full h-full flex items-center justify-center"
                    style={{ background: cfg.surface }}
                  >
                    <Layers size={40} style={{ color: cfg.accent }} />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute bottom-3 inset-x-4 flex items-end justify-between gap-2">
                  <h3 className="text-lg font-extrabold text-white">
                    {project.title}
                  </h3>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={btnStyle}
                      className="p-2 rounded-full shrink-0 shadow-lg"
                      aria-label={content?.viewProject || "View Project"}
                    >
                      <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>
              </div>
              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <ExpandToggle index={i} text={project.description} limit={120} />
                  {project.technologies?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          style={{
                            background: cfg.surface,
                            border: `1px solid ${cfg.cardBorder}`,
                          }}
                          className="px-2.5 py-1 rounded-lg text-xs font-semibold"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={btnStyle}
                    className="w-full py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2"
                  >
                    <Globe size={15} />
                    <span>{content?.viewProject || "View Project"}</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      );
    }

    // Paper Resume: compact structured CV project rows with thumbnail
    if (isResume) {
      return (
        <div className="space-y-5">
          {userDetails.projects.map((project, i) => (
            <article
              key={i}
              className="flex flex-col sm:flex-row gap-4 pb-5 border-b last:border-b-0"
              style={{ borderColor: cfg.cardBorder }}
            >
              {project.image && (
                <div
                  className="w-full sm:w-44 aspect-video rounded-xl overflow-hidden shrink-0 border flex items-center justify-center p-1"
                  style={{
                    borderColor: cfg.cardBorder,
                    background: cfg.isLight ? "rgba(0,0,0,0.04)" : "rgba(0,0,0,0.25)",
                  }}
                >
                  <Image
                    src={project.image}
                    alt={project.title || "Project"}
                    width={320}
                    height={220}
                    className="w-full h-full object-contain"
                  />
                </div>
              )}
              <div className="flex-1 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3
                    className="text-base sm:text-lg font-extrabold"
                    style={{ color: cfg.textPrimary }}
                  >
                    {project.title}
                  </h3>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold hover:underline"
                      style={{ color: cfg.accent }}
                    >
                      <span>{content?.viewProject || "View Project"}</span>
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
                <ExpandToggle index={i} text={project.description} limit={130} />
                {project.technologies?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        style={{
                          background: cfg.surface,
                          color: cfg.textSecondary,
                        }}
                        className="px-2 py-0.5 rounded text-[11px] font-semibold"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      );
    }

    // Swiss / Brutal / Folder Tabs / Arch / Center Chronicle / Banded Agency
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {userDetails.projects.map((project, i) => {
          const isFeatured =
            isBanded && i === 0 && userDetails.projects.length > 1;
          return (
            <article
              key={i}
              style={cardStyle}
              className={`${
                isSwiss ? "rounded-none" : isBrutal ? "rounded-xl" : "rounded-2xl"
              } overflow-hidden flex ${
                isFeatured ? "md:col-span-2 flex-col md:flex-row" : "flex-col"
              }`}
            >
              {project.image && (
                <div
                  className={`relative overflow-hidden flex items-center justify-center p-1.5 ${
                    isFeatured
                      ? "md:w-1/2 aspect-video"
                      : "aspect-video w-full"
                  }`}
                  style={{
                    background: cfg.isLight ? "rgba(0,0,0,0.04)" : "rgba(0,0,0,0.25)",
                  }}
                >
                  <Image
                    src={project.image}
                    alt={project.title || "Project"}
                    width={640}
                    height={400}
                    className="w-full h-full object-contain transition-transform duration-300 hover:scale-[1.02]"
                  />
                </div>
              )}
              <div
                className={`p-5 sm:p-6 flex flex-col justify-between gap-4 flex-1 ${
                  isFeatured ? "md:w-1/2" : ""
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      className="text-lg sm:text-xl font-extrabold"
                      style={{ color: cfg.textPrimary }}
                    >
                      {project.title}
                    </h3>
                    {project.startDate && (
                      <span
                        className="text-xs font-bold shrink-0"
                        style={{ color: cfg.accent }}
                      >
                        {renderDateRange(project.startDate, project.endDate)}
                      </span>
                    )}
                  </div>
                  <ExpandToggle index={i} text={project.description} limit={130} />
                  {project.technologies?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          style={{
                            background: cfg.surface,
                            border: `1px solid ${cfg.cardBorder}`,
                          }}
                          className={`px-2.5 py-1 ${
                            isSwiss ? "rounded-none" : "rounded-lg"
                          } text-xs font-semibold`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={btnStyle}
                    className={`w-full py-2.5 px-4 ${
                      isSwiss ? "rounded-none" : "rounded-xl"
                    } text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition hover:opacity-90`}
                  >
                    <Globe size={15} />
                    <span>{content?.viewProject || "View Project"}</span>
                    <ArrowUpRight size={15} />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    );
  }

  // =========================================================================
  // 5. EDUCATION
  // =========================================================================
  if (key === "education") {
    if (isSplit || isSwiss || isResume || isMagazine) {
      return (
        <div
          className="divide-y border-y"
          style={{ borderColor: cfg.cardBorder }}
        >
          {userDetails.education.map((edu, i) => (
            <div
              key={i}
              className="py-4 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2"
              style={{ borderColor: cfg.cardBorder }}
            >
              <div>
                <h3
                  className="text-base sm:text-lg font-extrabold"
                  style={{ color: cfg.textPrimary }}
                >
                  {edu.school}
                </h3>
                <p
                  className="text-sm font-semibold mt-0.5"
                  style={{ color: cfg.textSecondary }}
                >
                  {edu.degree}
                </p>
                {edu.field && (
                  <p
                    className="text-xs sm:text-sm mt-1"
                    style={{ color: cfg.textMuted }}
                  >
                    {edu.field}
                  </p>
                )}
              </div>
              {(edu.startYear || edu.endYear || edu.startDate || edu.endDate) && (
                <span
                  className="text-xs font-bold shrink-0"
                  style={{ color: cfg.accent }}
                >
                  {renderDateRange(edu.startYear || edu.startDate, edu.endYear || edu.endDate)}
                </span>
              )}
            </div>
          ))}
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {userDetails.education.map((edu, i) => (
          <div
            key={i}
            style={cardStyle}
            className={`${isBrutal ? "rounded-xl" : "rounded-2xl"} p-5 flex items-start gap-3.5`}
          >
            <span
              style={badgeStyle}
              className="p-2.5 rounded-xl shrink-0"
            >
              <GraduationCap size={18} />
            </span>
            <div className="flex-1 min-w-0">
              <h3
                className="text-base sm:text-lg font-extrabold"
                style={{ color: cfg.textPrimary }}
              >
                {edu.school}
              </h3>
              <p
                className="text-sm font-semibold mt-0.5"
                style={{ color: cfg.textSecondary }}
              >
                {edu.degree}
              </p>
              {edu.field && (
                <p
                  className="text-xs sm:text-sm mt-1"
                  style={{ color: cfg.textMuted }}
                >
                  {edu.field}
                </p>
              )}
              {(edu.startYear || edu.endYear || edu.startDate || edu.endDate) && (
                <div
                  className="text-xs font-bold mt-2"
                  style={{ color: cfg.accent }}
                >
                  {renderDateRange(edu.startYear || edu.startDate, edu.endYear || edu.endDate)}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    );
  }

  // =========================================================================
  // 6. CERTIFICATES
  // =========================================================================
  if (key === "certificates") {
    return (
      <div
        className={`grid grid-cols-1 ${
          isResume ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"
        } gap-5`}
      >
        {userDetails.certificates.map((cert, i) => (
          <div
            key={i}
            style={cardStyle}
            className={`${
              isSwiss ? "rounded-none" : isBrutal ? "rounded-xl" : "rounded-2xl"
            } overflow-hidden flex flex-col`}
          >
            {cert.cfimage && (
              <div
                onClick={() => setSelectedImage(cert.cfimage)}
                className="relative h-44 w-full cursor-pointer overflow-hidden flex items-center justify-center p-3"
                style={{ background: cfg.surface }}
              >
                <Image
                  width={480}
                  height={320}
                  src={cert.cfimage}
                  alt={cert.title || "Certificate"}
                  className="max-h-full max-w-full object-contain transition-transform duration-300 hover:scale-105"
                />
              </div>
            )}
            <div className="p-4 space-y-1.5 flex-1">
              <div className="flex items-start gap-2">
                <Award
                  size={16}
                  style={{ color: cfg.accent }}
                  className="shrink-0 mt-0.5"
                />
                <h3
                  className="text-sm sm:text-base font-extrabold leading-snug"
                  style={{ color: cfg.textPrimary }}
                >
                  {cert.title}
                </h3>
              </div>
              {cert.description && (
                <p
                  className="text-xs sm:text-sm leading-relaxed break-words"
                  style={{ color: cfg.textSecondary }}
                >
                  {cert.description}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    );
  }

  // =========================================================================
  // 7. LANGUAGES
  // =========================================================================
  if (key === "languages") {
    return (
      <div className="flex flex-wrap gap-2.5">
        {userDetails.languages.map((langItem, i) => (
          <span
            key={i}
            style={badgeStyle}
            className={`px-4 py-2 ${
              isSwiss ? "rounded-none" : "rounded-full"
            } text-xs sm:text-sm font-bold inline-flex items-center gap-2`}
          >
            <Languages size={15} />
            <span>{langItem}</span>
          </span>
        ))}
      </div>
    );
  }

  return null;
}
