"use client";
import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { Check, Eye, FileDown, Layout, Loader, X } from "../lucide-react";
import { getDownloadCvTranslation } from "../../translations/download-cv";
import { CV_TEMPLATES, CV_ACCENT_COLORS } from "./cvTemplates";
import CvLivePreview from "./CvLivePreview";

function DownloadResume({ userDetails, className, style }) {
  const [isDownloading, setIsDownloading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [content, setContent] = useState(null);
  const [selectedTemplate, setSelectedTemplate] = useState("canva-sidebar");
  const [selectedColor, setSelectedColor] = useState("#0F172A");
  const [mobileTab, setMobileTab] = useState("templates"); // 'templates' | 'preview'
  const workerRef = useRef(null);

  const lang = userDetails?.displayLanguage || "en";
  const isAr = lang === "ar";
  const fullName = userDetails?.fullname || "Resume";

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    getDownloadCvTranslation(lang).then((res) => setContent(res));
  }, [lang]);

  useEffect(() => {
    if (!isModalOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isModalOpen]);

  const handleSelectTemplate = (tpl) => {
    setSelectedTemplate(tpl.id);
    setSelectedColor(tpl.defaultColor);
  };

  const startDownload = () => {
    if (isDownloading) return;
    setIsDownloading(true);

    try {
      const worker = new Worker(new URL("./pdfWorker.js", import.meta.url));
      workerRef.current = worker;

      worker.onmessage = (event) => {
        const { success, blob, error } = event.data;
        if (success) {
          const url = URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = url;
          link.download = `${fullName.replace(/\s+/g, "_")}_CV.pdf`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          setTimeout(() => URL.revokeObjectURL(url), 1000);
          setIsModalOpen(false);
        } else {
          console.error("Worker PDF generation failed:", error);
        }
        setIsDownloading(false);
        worker.terminate();
        workerRef.current = null;
      };

      worker.onerror = (err) => {
        console.error("Worker error:", err);
        setIsDownloading(false);
        worker.terminate();
        workerRef.current = null;
      };

      worker.postMessage({
        userData: userDetails,
        templateId: selectedTemplate,
        accentColor: selectedColor,
      });
    } catch (error) {
      console.error("Failed to initialize worker:", error);
      setIsDownloading(false);
    }
  };

  const handleCancel = () => {
    if (workerRef.current) {
      workerRef.current.terminate();
      workerRef.current = null;
    }
    setIsDownloading(false);
  };

  const closeModal = () => {
    if (isDownloading) handleCancel();
    setIsModalOpen(false);
    setMobileTab("templates");
  };

  const atsTemplates = CV_TEMPLATES.filter((t) => t.category === "ats");
  const creativeTemplates = CV_TEMPLATES.filter((t) => t.category === "creative");
  const activeTplObj = CV_TEMPLATES.find((t) => t.id === selectedTemplate) || CV_TEMPLATES[0];

  const renderGroup = (groupTitle, items) => (
    <div className="space-y-2.5">
      <div className="flex items-center gap-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
          {groupTitle}
        </span>
        <span className="h-px flex-1 bg-zinc-200" />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-3">
        {items.map((tpl) => {
          const isSelected = selectedTemplate === tpl.id;
          const label = content?.templates?.[tpl.key] || tpl.fallbackName;
          return (
            <button
              key={tpl.id}
              type="button"
              onClick={() => handleSelectTemplate(tpl)}
              className={`group text-start rounded-xl overflow-hidden border-2 transition-all bg-white flex flex-col cursor-pointer ${
                isSelected
                  ? "border-zinc-900 shadow-lg ring-2 ring-zinc-900/10"
                  : "border-zinc-200 hover:border-zinc-400 shadow-xs"
              }`}
            >
              <div className="relative w-full border-b border-zinc-100 overflow-hidden bg-white">
                <CvLivePreview
                  templateId={tpl.id}
                  accentHex={isSelected ? selectedColor : tpl.defaultColor}
                  userDetails={userDetails}
                  pdfDict={content?.pdf}
                  isAr={isAr}
                />
                {isSelected && (
                  <span className="absolute top-2 end-2 w-5 h-5 rounded-full bg-zinc-900 text-white flex items-center justify-center shadow">
                    <Check className="w-3 h-3" strokeWidth={2.5} />
                  </span>
                )}
              </div>
              <div className="px-2.5 py-2 flex items-center justify-between gap-1.5 bg-white">
                <span className="text-[11px] sm:text-xs font-semibold text-zinc-800 truncate">
                  {label}
                </span>
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: isSelected ? selectedColor : tpl.defaultColor }}
                />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <>
      <div className="relative group flex">
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          disabled={isDownloading}
          style={style}
          aria-label={content?.title || "Download CV"}
          title={content?.title || "Download CV"}
          className={
            className ||
            "text-white bg-white/10 hover:bg-white/20 font-bold px-3 sm:px-5 py-2.5 sm:py-3 rounded-lg transition-all duration-300 flex items-center gap-2 transform hover:scale-105 shadow-lg cursor-pointer disabled:opacity-50"
          }
        >
          {isDownloading ? (
            <Loader className="w-4 h-4 sm:w-5 sm:h-5 animate-spin shrink-0" />
          ) : (
            <FileDown className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
          )}
          <span className="hidden sm:inline whitespace-nowrap">
            {content?.title || "Download CV"}
          </span>
        </button>
      </div>

      {/* CV Template Picker Modal with Real Live A4 Preview */}
      {isModalOpen &&
        mounted &&
        createPortal(
          <div
            onClick={closeModal}
            dir={isAr ? "rtl" : "ltr"}
            className="fixed inset-0 z-[9999] flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm sm:p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white text-zinc-900 w-full sm:max-w-5xl h-[93dvh] sm:h-[90dvh] rounded-t-2xl sm:rounded-2xl shadow-2xl border border-zinc-200 flex flex-col overflow-hidden relative"
            >
              {/* Top Bar: Title + Download PDF CTA (always accessible on mobile) */}
              <div className="px-4 sm:px-6 py-3.5 border-b border-zinc-200 bg-white flex items-center justify-between gap-3 shrink-0">
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-lg font-bold text-zinc-900 truncate">
                    {content?.chooseTemplate || "Choose CV Template"}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-zinc-500 truncate">
                    {content?.templateSubtitle || "Select your preferred design and color to download as PDF"}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={startDownload}
                    disabled={isDownloading}
                    className="inline-flex items-center gap-1.5 px-3.5 sm:px-5 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white text-xs sm:text-sm font-semibold transition cursor-pointer disabled:opacity-60"
                  >
                    {isDownloading ? (
                      <>
                        <Loader className="w-4 h-4 animate-spin" />
                        <span>{content?.waitTitle || "Please wait..."}</span>
                      </>
                    ) : (
                      <>
                        <FileDown className="w-4 h-4" />
                        <span>{content?.downloadBtn || "Download PDF"}</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={closeModal}
                    aria-label={content?.cancelBtn || "Close"}
                    className="p-2 rounded-xl text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 transition cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Clean Color Bar + Mobile Templates/Preview Switcher */}
              <div className="px-4 sm:px-6 py-2.5 bg-zinc-50 border-b border-zinc-200/80 flex flex-wrap items-center justify-between gap-3 shrink-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-medium text-zinc-600 shrink-0">
                    {content?.accentColor || "Color"}:
                  </span>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {CV_ACCENT_COLORS.map((c) => {
                      const active = selectedColor.toLowerCase() === c.hex.toLowerCase();
                      return (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setSelectedColor(c.hex)}
                          aria-label={c.id}
                          style={{ backgroundColor: c.hex }}
                          className={`w-6 h-6 rounded-full flex items-center justify-center transition-transform cursor-pointer ${
                            active ? "ring-2 ring-offset-2 ring-zinc-900 scale-110" : "hover:scale-105"
                          }`}
                        >
                          {active && <Check className="w-3.5 h-3.5 text-white" strokeWidth={2.5} />}
                        </button>
                      );
                    })}

                    {/* Unlimited Custom Color Picker */}
                    <label
                      title={content?.accentColor || "Custom color"}
                      className={`relative w-6 h-6 rounded-full cursor-pointer flex items-center justify-center border border-zinc-300 transition-transform hover:scale-105 ${
                        !CV_ACCENT_COLORS.some((c) => c.hex.toLowerCase() === selectedColor.toLowerCase())
                          ? "ring-2 ring-offset-2 ring-zinc-900 scale-110"
                          : ""
                      }`}
                      style={{
                        background: !CV_ACCENT_COLORS.some((c) => c.hex.toLowerCase() === selectedColor.toLowerCase())
                          ? selectedColor
                          : "conic-gradient(#ef4444, #f59e0b, #10b981, #3b82f6, #8b5cf6, #ec4899, #ef4444)",
                      }}
                    >
                      <input
                        type="color"
                        value={selectedColor}
                        onChange={(e) => setSelectedColor(e.target.value)}
                        className="sr-only"
                        aria-label="Custom color"
                      />
                      {!CV_ACCENT_COLORS.some((c) => c.hex.toLowerCase() === selectedColor.toLowerCase()) && (
                        <Check className="w-3.5 h-3.5 text-white drop-shadow" strokeWidth={2.5} />
                      )}
                    </label>
                  </div>
                </div>

                {/* Mobile View Toggle: Templates vs Full Live Preview */}
                <div className="flex lg:hidden items-center bg-zinc-200/70 p-0.5 rounded-lg">
                  <button
                    type="button"
                    onClick={() => setMobileTab("templates")}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold transition cursor-pointer ${
                      mobileTab === "templates" ? "bg-white text-zinc-900 shadow-xs" : "text-zinc-600"
                    }`}
                  >
                    <Layout className="w-3.5 h-3.5" />
                    <span>{content?.templatesList || "Templates"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMobileTab("preview")}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold transition cursor-pointer ${
                      mobileTab === "preview" ? "bg-white text-zinc-900 shadow-xs" : "text-zinc-600"
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>{content?.livePreview || "Preview"}</span>
                  </button>
                </div>
              </div>

              {/* Split Body: Left Real-Data Template Gallery + Right Full Live A4 Preview */}
              <div className="flex-1 min-h-0 grid lg:grid-cols-12 overflow-hidden bg-zinc-100/70">
                {/* Templates Column */}
                <div
                  className={`${
                    mobileTab === "templates" ? "block" : "hidden lg:block"
                  } lg:col-span-6 overflow-y-auto theme-scrollbar p-4 sm:p-5 space-y-5 lg:border-e border-zinc-200`}
                >
                  {renderGroup(content?.atsGroup || "ATS Recruiter Templates", atsTemplates)}
                  {renderGroup(content?.creativeGroup || "Creative Designer Templates", creativeTemplates)}
                </div>

                {/* Large True-to-PDF Live A4 Preview Column */}
                <div
                  className={`${
                    mobileTab === "preview" ? "flex" : "hidden lg:flex"
                  } lg:col-span-6 overflow-y-auto theme-scrollbar p-4 sm:p-6 flex-col items-center bg-zinc-200/60`}
                >
                  <div className="w-full max-w-[420px] space-y-2.5">
                    <div className="flex items-center justify-between text-xs text-zinc-600 px-1">
                      <span className="font-semibold text-zinc-800">
                        {content?.templates?.[activeTplObj.key] || activeTplObj.fallbackName}
                      </span>
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-white border border-zinc-200">
                        A4 PDF
                      </span>
                    </div>
                    <div className="rounded-lg overflow-hidden shadow-2xl border border-zinc-300 bg-white">
                      <CvLivePreview
                        templateId={selectedTemplate}
                        accentHex={selectedColor}
                        userDetails={userDetails}
                        pdfDict={content?.pdf}
                        isAr={isAr}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Generating Overlay */}
              {isDownloading && (
                <div className="absolute inset-0 z-30 bg-white/90 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center">
                  <div className="w-12 h-12 rounded-full border-4 border-zinc-200 border-t-zinc-900 animate-spin mb-4" />
                  <h4 className="text-base font-bold text-zinc-900 mb-1">
                    {content?.waitTitle || "Please wait..."}
                  </h4>
                  <p className="text-xs sm:text-sm text-zinc-500 mb-5 max-w-xs">
                    {content?.loading
                      ? content.loading.replace("{name}", fullName)
                      : `Generating CV for ${fullName}...`}
                  </p>
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="px-4 py-2 rounded-lg border border-zinc-300 text-zinc-700 hover:bg-zinc-100 text-xs font-semibold transition cursor-pointer"
                  >
                    {content?.cancel || "Cancel"}
                  </button>
                </div>
              )}
            </div>
          </div>,
          document.body
        )}
    </>
  );
}

export default DownloadResume;
