"use client";
import { useEffect, useState } from "react";
import ThemeResolver from "../../components/themes/ThemeResolver";
import { getDemoPersona } from "../../data/demoPersonas";
import { getTranslation } from "../../translations/portfolio";

export default function PreviewFrameClient({ themeId, lang, dict }) {
  const [activeThemeId, setActiveThemeId] = useState(Number(themeId) || 1);
  const [activeLang, setActiveLang] = useState(lang || "en");
  const [activeDict, setActiveDict] = useState(dict);

  useEffect(() => {
    setActiveThemeId(Number(themeId) || 1);
  }, [themeId]);

  useEffect(() => {
    setActiveLang(lang || "en");
    setActiveDict(dict);
  }, [lang, dict]);

  useEffect(() => {
    const handleMessage = (event) => {
      if (event.origin !== window.location.origin) return;
      const msg = event.data;
      if (!msg || msg.type !== "SET_THEME") return;

      const nextId = Number(msg.themeId);
      if (nextId) {
        setActiveThemeId(nextId);
        window.scrollTo(0, 0);
      }

      if (typeof msg.lang === "string" && msg.lang && msg.lang !== activeLang) {
        setActiveLang(msg.lang);
        getTranslation(msg.lang).then((nextDict) => {
          if (nextDict) setActiveDict(nextDict);
        });
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [activeLang]);

  const persona = getDemoPersona(activeThemeId);
  const demoUser = {
    ...persona,
    theme: activeThemeId,
    displayLanguage: activeLang,
  };

  return (
    <>
      <style>{`
        html, body {
          scrollbar-width: none !important;
          -ms-overflow-style: none !important;
          overflow-x: clip !important;
        }
        html::-webkit-scrollbar, body::-webkit-scrollbar {
          display: none !important;
          width: 0 !important;
          height: 0 !important;
        }
      `}</style>
      <div key={activeThemeId} className="w-full min-h-screen overflow-x-clip">
        <ThemeResolver
          themeId={activeThemeId}
          userDetails={demoUser}
          content={activeDict}
        />
      </div>
    </>
  );
}
