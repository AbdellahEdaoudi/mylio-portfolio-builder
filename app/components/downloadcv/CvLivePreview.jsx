"use client";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Globe, Mail, MapPin, Phone } from "../lucide-react";
import { getAccentPreset } from "./cvTemplates";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const A4_WIDTH = 595;
const A4_HEIGHT = 842;

const hasItems = (arr) => Array.isArray(arr) && arr.length > 0;

const cleanLink = (url) =>
  String(url || "").replace(/^https?:\/\//i, "").replace(/^www\./i, "").replace(/\/$/, "");

const parseBullets = (desc) => {
  if (!desc) return [];
  return String(desc)
    .split("\n")
    .flatMap((line) => {
      const trimmed = line.trim();
      if (!trimmed) return [];
      if (trimmed.includes(" - ") && trimmed.startsWith("-")) {
        return trimmed.split(/\s+-\s+/).map((x) => x.replace(/^[-•]\s*/, "").trim());
      }
      return [trimmed.replace(/^[-•]\s*/, "").trim()];
    })
    .filter(Boolean);
};

const splitLabel = (raw) => {
  const str = String(raw?.name || raw || "").replace(/^[-•]\s*/, "").trim();
  const idx = str.indexOf(":");
  if (idx > 0 && idx < 38) {
    return { title: str.slice(0, idx).trim(), body: str.slice(idx + 1).trim() };
  }
  return { title: "", body: str };
};

function CvA4Sheet({ templateId, accentHex, userDetails, pdfDict, isAr }) {
  const preset = getAccentPreset(accentHex || "#0F172A");
  const accent = preset.hex;
  const accentSoft = preset.soft;
  const accentBorder = preset.border;

  const fullName = userDetails?.fullname || pdfDict?.nameFallback || "Full Name";
  const roleTitle = userDetails?.category || "";
  const photoUrl = userDetails?.urlimage || null;
  const portfolioUrl = userDetails?.username ? `${userDetails.username}.mylio.site` : "";

  const contacts = [
    userDetails?.email && { key: "email", text: userDetails.email, Icon: Mail },
    userDetails?.phoneNumber && { key: "phone", text: userDetails.phoneNumber, Icon: Phone },
    userDetails?.location && { key: "loc", text: userDetails.location, Icon: MapPin },
    portfolioUrl && { key: "web", text: cleanLink(portfolioUrl), Icon: Globe },
  ].filter(Boolean);

  const Heading = ({ title, styleType = "rule", onDark = false }) => {
    if (styleType === "pill") {
      return (
        <div className="mb-2">
          <span
            className="inline-block px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider border"
            style={{ backgroundColor: accentSoft, borderColor: accentBorder, color: accent }}
          >
            {title}
          </span>
        </div>
      );
    }
    if (styleType === "sidebar-dark") {
      return (
        <div className="border-b border-white/25 pb-1 mb-2">
          <p className="text-[9px] font-bold uppercase tracking-widest text-white">{title}</p>
        </div>
      );
    }
    if (styleType === "bar") {
      return (
        <div className="flex items-center gap-1.5 mb-2">
          <span className="w-1 h-3 rounded-xs shrink-0" style={{ backgroundColor: accent }} />
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-900">{title}</p>
        </div>
      );
    }
    return (
      <div className="pb-1 mb-2 border-b-[1.5px]" style={{ borderColor: onDark ? "rgba(255,255,255,0.28)" : accent }}>
        <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: onDark ? "#FFFFFF" : accent }}>
          {title}
        </p>
      </div>
    );
  };

  const Contacts = ({ onDark = false, inline = false, center = false }) => (
    <div className={inline ? `flex flex-wrap gap-x-3 gap-y-1 ${center ? "justify-center" : ""}` : "space-y-1.5"}>
      {contacts.map(({ key, text, Icon }) => (
        <div key={key} className="flex items-center gap-1 text-[8.5px] min-w-0" style={{ color: onDark ? "#F1F5F9" : "#334155" }}>
          <Icon size={9} style={{ color: onDark ? "#FFFFFF" : accent }} className="shrink-0" />
          <span className="truncate">{text}</span>
        </div>
      ))}
    </div>
  );

  const Experience = ({ variant = "standard" }) => {
    if (!hasItems(userDetails?.experience)) return null;
    return (
      <div className="space-y-2.5">
        {userDetails.experience.slice(0, 3).map((exp, i) => {
          const bullets = parseBullets(exp.description).slice(0, 3);
          return (
            <div
              key={i}
              style={
                variant === "timeline"
                  ? { borderInlineStart: `2px solid ${accentBorder}`, paddingInlineStart: "9px" }
                  : variant === "accent-card"
                  ? { backgroundColor: "#F8FAFC", borderInlineStart: `3px solid ${accent}`, padding: "7px", borderRadius: "4px" }
                  : {}
              }
            >
              {variant === "date-left" ? (
                <div className="grid grid-cols-12 gap-2">
                  <div className="col-span-3 text-[8px] font-bold" style={{ color: accent }}>
                    {exp.startDate}{exp.endDate ? ` - ${exp.endDate}` : ""}
                  </div>
                  <div className="col-span-9">
                    <p className="text-[10px] font-bold text-slate-900 leading-tight">{exp.role}</p>
                    <p className="text-[9px] font-semibold text-slate-600">{exp.company}</p>
                    {bullets.map((b, j) => (
                      <p key={j} className="text-[8.5px] text-slate-600 leading-snug mt-0.5">• {b}</p>
                    ))}
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-[10px] font-bold text-slate-900 leading-tight truncate">
                      {exp.role}{exp.company ? ` | ${exp.company}` : ""}
                    </p>
                    {(exp.startDate || exp.endDate) && (
                      <span className="text-[8px] font-bold shrink-0" style={{ color: accent }}>
                        {exp.startDate}{exp.endDate ? ` - ${exp.endDate}` : ""}
                      </span>
                    )}
                  </div>
                  {bullets.map((b, j) => (
                    <p key={j} className="text-[8.5px] text-slate-600 leading-snug mt-0.5">• {b}</p>
                  ))}
                </>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  const Projects = ({ variant = "standard" }) => {
    if (!hasItems(userDetails?.projects)) return null;
    return (
      <div className="space-y-2">
        {userDetails.projects.slice(0, 2).map((p, i) => (
          <div
            key={i}
            style={
              variant === "accent-card"
                ? { backgroundColor: "#F8FAFC", borderInlineStart: `3px solid ${accent}`, padding: "7px", borderRadius: "4px" }
                : {}
            }
          >
            <p className="text-[9.5px] font-bold text-slate-900">{p.title}</p>
            {p.description && <p className="text-[8.5px] text-slate-600 leading-snug line-clamp-2 mt-0.5">{p.description}</p>}
            {hasItems(p.technologies) && (
              <p className="text-[7.5px] text-slate-500 mt-0.5">{p.technologies.slice(0, 4).join(" • ")}</p>
            )}
          </div>
        ))}
      </div>
    );
  };

  const Education = ({ compact = false }) => {
    if (!hasItems(userDetails?.education)) return null;
    return (
      <div className="space-y-1.5">
        {userDetails.education.slice(0, 2).map((edu, i) => (
          <div key={i}>
            <div className="flex items-baseline justify-between gap-2">
              <p className={`${compact ? "text-[9px]" : "text-[9.5px]"} font-bold text-slate-900 leading-tight`}>{edu.degree}</p>
              {(edu.startYear || edu.endYear) && (
                <span className="text-[8px] font-bold shrink-0" style={{ color: accent }}>
                  {edu.startYear}{edu.endYear ? ` - ${edu.endYear}` : ""}
                </span>
              )}
            </div>
            <p className="text-[8.5px] text-slate-600">{edu.school}</p>
          </div>
        ))}
      </div>
    );
  };

  const Skills = ({ mode = "list", onDark = false }) => {
    if (!hasItems(userDetails?.skills)) return null;
    if (mode === "pills") {
      return (
        <div className="flex flex-wrap gap-1">
          {userDetails.skills.slice(0, 5).map((sk, i) => {
            const { title, body } = splitLabel(sk);
            return (
              <span
                key={i}
                className="text-[8px] px-1.5 py-0.5 rounded border leading-tight"
                style={{
                  backgroundColor: onDark ? "rgba(255,255,255,0.12)" : accentSoft,
                  borderColor: onDark ? "rgba(255,255,255,0.25)" : accentBorder,
                  color: onDark ? "#FFFFFF" : "#0F172A",
                }}
              >
                {title ? `${title}: ${body}` : body}
              </span>
            );
          })}
        </div>
      );
    }
    if (mode === "matrix") {
      return (
        <div className="divide-y divide-slate-200">
          {userDetails.skills.slice(0, 4).map((sk, i) => {
            const { title, body } = splitLabel(sk);
            return (
              <div key={i} className="grid grid-cols-12 gap-2 py-1 text-[8.5px]">
                <span className="col-span-3 font-bold truncate" style={{ color: accent }}>{title || pdfDict?.skills}</span>
                <span className="col-span-9 text-slate-700 leading-snug">{body}</span>
              </div>
            );
          })}
        </div>
      );
    }
    return (
      <div className="space-y-1">
        {userDetails.skills.slice(0, 4).map((sk, i) => {
          const { title, body } = splitLabel(sk);
          return (
            <p key={i} className="text-[8.5px] leading-snug" style={{ color: onDark ? "#E2E8F0" : "#334155" }}>
              {title ? <strong style={{ color: onDark ? "#FFFFFF" : "#0F172A" }}>{title}: </strong> : "• "}
              {body}
            </p>
          );
        })}
      </div>
    );
  };

  const Languages = ({ onDark = false, inline = false }) => {
    if (!hasItems(userDetails?.languages)) return null;
    if (inline) {
      return <p className="text-[8.5px] text-slate-700">{userDetails.languages.join("  •  ")}</p>;
    }
    return (
      <div className="flex flex-wrap gap-1">
        {userDetails.languages.map((l, i) => (
          <span
            key={i}
            className="text-[8px] px-1.5 py-0.5 rounded"
            style={{
              backgroundColor: onDark ? "rgba(255,255,255,0.16)" : accentSoft,
              color: onDark ? "#FFFFFF" : "#0F172A",
            }}
          >
            {l}
          </span>
        ))}
      </div>
    );
  };

  const dir = isAr ? "rtl" : "ltr";

  // 1. ATS HARVARD CLASSIC
  if (templateId === "ats-harvard") {
    return (
      <div dir={dir} className="w-[595px] h-[842px] bg-white text-slate-900 p-8 overflow-hidden text-start space-y-3.5">
        <div className="text-center border-b-2 border-slate-900 pb-2.5 space-y-1">
          <h2 className="text-[21px] font-bold uppercase tracking-wider leading-tight">{fullName}</h2>
          {roleTitle && <p className="text-[10.5px] font-bold" style={{ color: accent }}>{roleTitle}</p>}
          <div className="pt-1"><Contacts inline center /></div>
        </div>
        {userDetails?.about && (
          <div>
            <Heading title={pdfDict?.summary || "Summary"} />
            <p className="text-[8.8px] text-slate-700 leading-relaxed line-clamp-3">{userDetails.about}</p>
          </div>
        )}
        {hasItems(userDetails?.experience) && (
          <div>
            <Heading title={pdfDict?.experience || "Experience"} />
            <Experience />
          </div>
        )}
        {hasItems(userDetails?.education) && (
          <div>
            <Heading title={pdfDict?.education || "Education"} />
            <Education />
          </div>
        )}
        {hasItems(userDetails?.projects) && (
          <div>
            <Heading title={pdfDict?.projects || "Projects"} />
            <Projects />
          </div>
        )}
        {hasItems(userDetails?.skills) && (
          <div>
            <Heading title={pdfDict?.skills || "Skills"} />
            <Skills />
          </div>
        )}
        {hasItems(userDetails?.languages) && (
          <div>
            <Heading title={pdfDict?.languages || "Languages"} />
            <Languages inline />
          </div>
        )}
      </div>
    );
  }

  // 2. ATS EXECUTIVE MODERN
  if (templateId === "ats-executive") {
    return (
      <div dir={dir} className="w-[595px] h-[842px] bg-white text-slate-900 overflow-hidden text-start">
        <div className="h-2 w-full" style={{ backgroundColor: accent }} />
        <div className="p-8 pt-6 space-y-3.5">
          <div>
            <h2 className="text-[22px] font-bold leading-tight">{fullName}</h2>
            {roleTitle && <p className="text-[11px] font-bold mt-0.5" style={{ color: accent }}>{roleTitle}</p>}
          </div>
          <div className="rounded p-2.5 border" style={{ backgroundColor: accentSoft, borderColor: accentBorder }}>
            <Contacts inline />
          </div>
          {userDetails?.about && (
            <div>
              <Heading title={pdfDict?.summary || "Summary"} styleType="bar" />
              <p className="text-[8.8px] text-slate-700 leading-relaxed line-clamp-3">{userDetails.about}</p>
            </div>
          )}
          {hasItems(userDetails?.experience) && (
            <div>
              <Heading title={pdfDict?.experience || "Experience"} styleType="bar" />
              <Experience variant="date-left" />
            </div>
          )}
          {hasItems(userDetails?.projects) && (
            <div>
              <Heading title={pdfDict?.projects || "Projects"} styleType="bar" />
              <Projects />
            </div>
          )}
          {hasItems(userDetails?.education) && (
            <div>
              <Heading title={pdfDict?.education || "Education"} styleType="bar" />
              <Education />
            </div>
          )}
          {hasItems(userDetails?.skills) && (
            <div>
              <Heading title={pdfDict?.skills || "Skills"} styleType="bar" />
              <Skills mode="pills" />
            </div>
          )}
        </div>
      </div>
    );
  }

  // 3. ATS TECHNICAL MATRIX
  if (templateId === "ats-tech") {
    return (
      <div dir={dir} className="w-[595px] h-[842px] bg-white text-slate-900 p-8 overflow-hidden text-start space-y-3.5">
        <div className="border-s-4 ps-3.5 space-y-1" style={{ borderColor: accent }}>
          <h2 className="text-[21px] font-bold leading-tight">{fullName}</h2>
          {roleTitle && <p className="text-[10.5px] font-bold" style={{ color: accent }}>{roleTitle}</p>}
          <div className="pt-1"><Contacts inline /></div>
        </div>
        {userDetails?.about && (
          <div>
            <Heading title={pdfDict?.summary || "Summary"} />
            <p className="text-[8.8px] text-slate-700 leading-relaxed line-clamp-3">{userDetails.about}</p>
          </div>
        )}
        {hasItems(userDetails?.skills) && (
          <div>
            <Heading title={pdfDict?.skills || "Skills"} />
            <Skills mode="matrix" />
          </div>
        )}
        {hasItems(userDetails?.experience) && (
          <div>
            <Heading title={pdfDict?.experience || "Experience"} />
            <Experience />
          </div>
        )}
        {hasItems(userDetails?.projects) && (
          <div>
            <Heading title={pdfDict?.projects || "Projects"} />
            <Projects />
          </div>
        )}
        {hasItems(userDetails?.education) && (
          <div>
            <Heading title={pdfDict?.education || "Education"} />
            <Education />
          </div>
        )}
      </div>
    );
  }

  // 4. CANVA DARK SIDEBAR STUDIO
  if (templateId === "canva-sidebar") {
    return (
      <div dir={dir} className="w-[595px] h-[842px] bg-white flex overflow-hidden text-start">
        <div className="w-[34%] h-full p-5 text-white space-y-4 shrink-0" style={{ backgroundColor: accent }}>
          {photoUrl && (
            <div className="flex justify-center">
              <img
                src={photoUrl}
                alt=""
                className="w-20 h-20 rounded-full object-cover object-[50%_20%] border-2 border-white/50 shadow"
              />
            </div>
          )}
          <div>
            <Heading title={pdfDict?.contact || "Contact"} styleType="sidebar-dark" />
            <Contacts onDark />
          </div>
          {hasItems(userDetails?.skills) && (
            <div>
              <Heading title={pdfDict?.skills || "Skills"} styleType="sidebar-dark" />
              <Skills onDark />
            </div>
          )}
          {hasItems(userDetails?.languages) && (
            <div>
              <Heading title={pdfDict?.languages || "Languages"} styleType="sidebar-dark" />
              <Languages onDark />
            </div>
          )}
        </div>
        <div className="w-[66%] p-6 space-y-3.5">
          <div className="border-b-2 pb-2.5" style={{ borderColor: accent }}>
            <h2 className="text-[22px] font-bold text-slate-900 leading-tight">{fullName}</h2>
            {roleTitle && <p className="text-[11px] font-bold mt-0.5" style={{ color: accent }}>{roleTitle}</p>}
          </div>
          {userDetails?.about && (
            <div>
              <Heading title={pdfDict?.summary || "Summary"} styleType="bar" />
              <p className="text-[8.8px] text-slate-700 leading-relaxed line-clamp-3">{userDetails.about}</p>
            </div>
          )}
          {hasItems(userDetails?.experience) && (
            <div>
              <Heading title={pdfDict?.experience || "Experience"} styleType="bar" />
              <Experience variant="timeline" />
            </div>
          )}
          {hasItems(userDetails?.projects) && (
            <div>
              <Heading title={pdfDict?.projects || "Projects"} styleType="bar" />
              <Projects />
            </div>
          )}
          {hasItems(userDetails?.education) && (
            <div>
              <Heading title={pdfDict?.education || "Education"} styleType="bar" />
              <Education />
            </div>
          )}
        </div>
      </div>
    );
  }

  // 5. CANVA MODERN BANNER SPLIT
  if (templateId === "canva-banner") {
    return (
      <div dir={dir} className="w-[595px] h-[842px] bg-white overflow-hidden text-start flex flex-col">
        <div className="px-7 py-5 text-white flex items-center justify-between gap-4" style={{ backgroundColor: accent }}>
          <div className="min-w-0 flex-1 space-y-1">
            <h2 className="text-[22px] font-bold leading-tight">{fullName}</h2>
            {roleTitle && <p className="text-[10.5px] text-white/90">{roleTitle}</p>}
            <div className="pt-1.5"><Contacts onDark inline /></div>
          </div>
          {photoUrl && (
            <img
              src={photoUrl}
              alt=""
              className="w-16 h-16 rounded-xl object-cover object-[50%_20%] border-2 border-white/55 shrink-0"
            />
          )}
        </div>
        <div className="flex-1 p-6 grid grid-cols-12 gap-4">
          <div className="col-span-8 space-y-3.5">
            {userDetails?.about && (
              <div>
                <Heading title={pdfDict?.summary || "Summary"} />
                <p className="text-[8.8px] text-slate-700 leading-relaxed line-clamp-3">{userDetails.about}</p>
              </div>
            )}
            {hasItems(userDetails?.experience) && (
              <div>
                <Heading title={pdfDict?.experience || "Experience"} />
                <Experience />
              </div>
            )}
            {hasItems(userDetails?.projects) && (
              <div>
                <Heading title={pdfDict?.projects || "Projects"} />
                <Projects />
              </div>
            )}
          </div>
          <div className="col-span-4 border-s border-slate-200 ps-3.5 space-y-3.5">
            {hasItems(userDetails?.skills) && (
              <div>
                <Heading title={pdfDict?.skills || "Skills"} />
                <Skills mode="pills" />
              </div>
            )}
            {hasItems(userDetails?.education) && (
              <div>
                <Heading title={pdfDict?.education || "Education"} />
                <Education compact />
              </div>
            )}
            {hasItems(userDetails?.languages) && (
              <div>
                <Heading title={pdfDict?.languages || "Languages"} />
                <Languages />
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 6. CANVA CREATIVE TIMELINE
  if (templateId === "canva-ribbon") {
    return (
      <div dir={dir} className="w-[595px] h-[842px] bg-white p-6 overflow-hidden text-start space-y-4">
        <div className="flex items-center gap-4">
          {photoUrl && (
            <div className="p-1 rounded-full border-2 shrink-0" style={{ borderColor: accent }}>
              <img src={photoUrl} alt="" className="w-[72px] h-[72px] rounded-full object-cover object-[50%_20%]" />
            </div>
          )}
          <div className="min-w-0 flex-1 space-y-1">
            <h2 className="text-[22px] font-bold text-slate-900 leading-tight">{fullName}</h2>
            {roleTitle && (
              <span className="inline-block px-2.5 py-0.5 rounded-full text-[9px] font-bold text-white" style={{ backgroundColor: accent }}>
                {roleTitle}
              </span>
            )}
            {userDetails?.about && (
              <p className="text-[8.5px] text-slate-600 leading-snug line-clamp-2 pt-0.5">{userDetails.about}</p>
            )}
          </div>
        </div>
        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-8 space-y-3.5">
            {hasItems(userDetails?.experience) && (
              <div>
                <Heading title={pdfDict?.experience || "Experience"} styleType="bar" />
                <Experience variant="timeline" />
              </div>
            )}
            {hasItems(userDetails?.projects) && (
              <div>
                <Heading title={pdfDict?.projects || "Projects"} styleType="bar" />
                <Projects />
              </div>
            )}
            {hasItems(userDetails?.education) && (
              <div>
                <Heading title={pdfDict?.education || "Education"} styleType="bar" />
                <Education />
              </div>
            )}
          </div>
          <div className="col-span-4 rounded-xl border p-3 space-y-3.5" style={{ backgroundColor: accentSoft, borderColor: accentBorder }}>
            <div>
              <Heading title={pdfDict?.contact || "Contact"} />
              <Contacts />
            </div>
            {hasItems(userDetails?.skills) && (
              <div>
                <Heading title={pdfDict?.skills || "Skills"} />
                <Skills />
              </div>
            )}
            {hasItems(userDetails?.languages) && (
              <div>
                <Heading title={pdfDict?.languages || "Languages"} />
                <Languages />
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 7. CANVA WARM EDITORIAL CARD
  if (templateId === "canva-editorial") {
    return (
      <div dir={dir} className="w-[595px] h-[842px] bg-white overflow-hidden text-start flex flex-col">
        <div className="px-7 py-5 border-b-2 flex items-center gap-4" style={{ backgroundColor: accentSoft, borderColor: accentBorder }}>
          {photoUrl && (
            <img src={photoUrl} alt="" className="w-16 h-20 rounded-lg object-cover object-[50%_20%] border-2 border-white shadow shrink-0" />
          )}
          <div className="min-w-0 flex-1 space-y-1">
            {roleTitle && <p className="text-[9px] font-bold uppercase tracking-widest" style={{ color: accent }}>{roleTitle}</p>}
            <h2 className="text-[22px] font-bold text-slate-900 leading-tight">{fullName}</h2>
            <div className="pt-1"><Contacts inline /></div>
          </div>
        </div>
        <div className="flex-1 p-6 space-y-3.5">
          {userDetails?.about && (
            <div>
              <Heading title={pdfDict?.summary || "Summary"} styleType="pill" />
              <p className="text-[8.8px] text-slate-700 leading-relaxed line-clamp-3">{userDetails.about}</p>
            </div>
          )}
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-8 space-y-3.5">
              {hasItems(userDetails?.experience) && (
                <div>
                  <Heading title={pdfDict?.experience || "Experience"} styleType="pill" />
                  <Experience />
                </div>
              )}
              {hasItems(userDetails?.projects) && (
                <div>
                  <Heading title={pdfDict?.projects || "Projects"} styleType="pill" />
                  <Projects />
                </div>
              )}
            </div>
            <div className="col-span-4 space-y-3.5">
              {hasItems(userDetails?.education) && (
                <div>
                  <Heading title={pdfDict?.education || "Education"} styleType="pill" />
                  <Education compact />
                </div>
              )}
              {hasItems(userDetails?.skills) && (
                <div>
                  <Heading title={pdfDict?.skills || "Skills"} styleType="pill" />
                  <Skills mode="pills" />
                </div>
              )}
              {hasItems(userDetails?.languages) && (
                <div>
                  <Heading title={pdfDict?.languages || "Languages"} styleType="pill" />
                  <Languages />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 8. CANVA EXECUTIVE SPINE
  return (
    <div dir={dir} className="w-[595px] h-[842px] bg-white flex overflow-hidden text-start">
      <div className="w-3 h-full shrink-0" style={{ backgroundColor: accent }} />
      <div className="flex-1 p-6 space-y-3.5">
        <div className="bg-slate-900 text-white rounded-xl p-4 flex items-center gap-3.5">
          {photoUrl && (
            <img src={photoUrl} alt="" className="w-16 h-16 rounded-full object-cover object-[50%_20%] border-2 shrink-0" style={{ borderColor: accent }} />
          )}
          <div className="min-w-0 flex-1 space-y-0.5">
            <h2 className="text-[20px] font-bold leading-tight">{fullName}</h2>
            {roleTitle && <p className="text-[10px] font-semibold text-slate-300">{roleTitle}</p>}
            <div className="pt-1"><Contacts onDark inline /></div>
          </div>
        </div>
        {userDetails?.about && (
          <div>
            <Heading title={pdfDict?.summary || "Summary"} styleType="bar" />
            <p className="text-[8.8px] text-slate-700 leading-relaxed line-clamp-3">{userDetails.about}</p>
          </div>
        )}
        {hasItems(userDetails?.experience) && (
          <div>
            <Heading title={pdfDict?.experience || "Experience"} styleType="bar" />
            <Experience variant="accent-card" />
          </div>
        )}
        {hasItems(userDetails?.projects) && (
          <div>
            <Heading title={pdfDict?.projects || "Projects"} styleType="bar" />
            <Projects variant="accent-card" />
          </div>
        )}
        <div className="grid grid-cols-2 gap-4">
          <div>
            {hasItems(userDetails?.education) && (
              <>
                <Heading title={pdfDict?.education || "Education"} styleType="bar" />
                <Education compact />
              </>
            )}
          </div>
          <div className="space-y-2.5">
            {hasItems(userDetails?.skills) && (
              <div>
                <Heading title={pdfDict?.skills || "Skills"} styleType="bar" />
                <Skills mode="pills" />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Scales the real 595x842 A4 CV preview smoothly to fit any container width
 * with 1-to-1 visual fidelity to the downloaded PDF.
 */
export default function CvLivePreview({
  templateId,
  accentHex,
  userDetails,
  pdfDict,
  isAr = false,
}) {
  const containerRef = useRef(null);
  const [scale, setScale] = useState(null);

  useIsomorphicLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const measure = () => {
      if (el.clientWidth > 0) setScale(el.clientWidth / A4_WIDTH);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      dir="ltr"
      className="relative w-full aspect-[595/842] overflow-hidden bg-white select-none pointer-events-none"
    >
      <div
        className={`transition-opacity duration-150 ${scale !== null ? "opacity-100" : "opacity-0"}`}
        style={{
          width: `${A4_WIDTH}px`,
          height: `${A4_HEIGHT}px`,
          transform: `scale(${scale ?? 0.35})`,
          transformOrigin: "top left",
        }}
      >
        <CvA4Sheet
          templateId={templateId}
          accentHex={accentHex}
          userDetails={userDetails}
          pdfDict={pdfDict}
          isAr={isAr}
        />
      </div>
    </div>
  );
}
