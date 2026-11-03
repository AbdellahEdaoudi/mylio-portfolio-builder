"use client";
import React, { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "../../components/Toast";
import {
  CheckCheck,
  ExternalLink,
  Link as LinkIcon,
  Loader,
  Plus,
  Trash2,
} from "../../components/lucide-react";
import axios from "axios";
import { handleApiError } from "../../utils/apiErrorHandler";
const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL;
import Image from "next/image";

const SOCIAL_PLATFORMS = [
  { key: "linkedin", name: "LinkedIn", icon: "/icons/linkedin.svg", placeholder: "https://linkedin.com/in/username" },
  { key: "github", name: "GitHub", icon: "/icons/github.svg", placeholder: "https://github.com/username" },
  { key: "whatsapp", name: "WhatsApp", icon: "/icons/whatsapp.svg", placeholder: "https://wa.me/1234567890" },
  { key: "instagram", name: "Instagram", icon: "/icons/instagram.svg", placeholder: "https://instagram.com/username" },
  { key: "twitter", name: "X (Twitter)", icon: "/icons/twitter.svg", placeholder: "https://x.com/username" },
  { key: "youtube", name: "YouTube", icon: "/icons/youtube.svg", placeholder: "https://youtube.com/@channel" },
  { key: "telegram", name: "Telegram", icon: "/icons/telegram.svg", placeholder: "https://t.me/username" },
  { key: "facebook", name: "Facebook", icon: "/icons/facebook.svg", placeholder: "https://facebook.com/username" },
  { key: "tiktok", name: "TikTok", icon: "/icons/tiktok.svg", placeholder: "https://tiktok.com/@username" },
  { key: "reddit", name: "Reddit", icon: "/icons/reddit.svg", placeholder: "https://reddit.com/u/username" },
  { key: "twitch", name: "Twitch", icon: "/icons/twitch.svg", placeholder: "https://twitch.tv/username" },
  { key: "snapchat", name: "Snapchat", icon: "/icons/snapchat.svg", placeholder: "https://snapchat.com/add/username" },
];

const normalizeUrl = (raw) => {
  const trimmed = (raw || "").trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
};

export default function Socials({ data, setData, content }) {
  const router = useRouter();
  const toast = useToast();
  const user = data?.user || {};
  const [socials, setSocials] = useState(user.socials || {});
  const [activeKeys, setActiveKeys] = useState(() =>
    SOCIAL_PLATFORMS.map((p) => p.key).filter(
      (k) => typeof user.socials?.[k] === "string" && user.socials[k].trim() !== ""
    )
  );
  const [loading, setLoading] = useState(false);
  const inputRefs = useRef({});

  const addPlatform = (key) => {
    if (!activeKeys.includes(key)) {
      setActiveKeys((prev) => [...prev, key]);
      setTimeout(() => {
        inputRefs.current[key]?.focus();
      }, 40);
    }
  };

  const removePlatform = (key) => {
    setActiveKeys((prev) => prev.filter((k) => k !== key));
    setSocials((prev) => ({ ...prev, [key]: "" }));
  };

  const saveSocials = async () => {
    setLoading(true);
    try {
      const cleanedSocials = {};
      SOCIAL_PLATFORMS.forEach(({ key }) => {
        const val = activeKeys.includes(key) ? normalizeUrl(socials[key]) : "";
        cleanedSocials[key] = val;
      });

      await axios.put(
        `${SERVER_URL}/api/users/update/socials`,
        { socials: cleanedSocials },
        { withCredentials: true }
      );

      setSocials(cleanedSocials);
      setActiveKeys(
        SOCIAL_PLATFORMS.map((p) => p.key).filter((k) => cleanedSocials[k] !== "")
      );

      if (setData) {
        setData((prev) => ({
          ...prev,
          user: {
            ...(prev?.user || {}),
            socials: cleanedSocials,
          },
        }));
      }
      localStorage.setItem(
        `data_${data?.user?.username}`,
        JSON.stringify({
          ...data,
          user: {
            ...(data?.user || {}),
            socials: cleanedSocials,
          },
        })
      );

      toast.success(content?.savedSuccessfully || "Saved successfully!");
    } catch (error) {
      await handleApiError({
        error,
        defaultErrorMsg: content?.errorMessage || "Error saving",
        toast,
        router,
      });
    } finally {
      setLoading(false);
    }
  };

  const activePlatforms = activeKeys
    .map((key) => SOCIAL_PLATFORMS.find((p) => p.key === key))
    .filter(Boolean);
  const availablePlatforms = SOCIAL_PLATFORMS.filter(
    (p) => !activeKeys.includes(p.key)
  );
  const filledCount = activePlatforms.filter(
    (p) => (socials[p.key] || "").trim().length > 0
  ).length;

  return (
    <div
      className="relative w-full space-y-6"
      dir={user?.displayLanguage === "ar" ? "rtl" : "ltr"}
    >
      {/* Header Row */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <h3 className="text-base sm:text-lg font-semibold text-zinc-900 flex items-center gap-2">
            <LinkIcon className="w-4 h-4 text-zinc-500" strokeWidth={1.75} />
            <span>{content?.title || "Social Media Links"}</span>
          </h3>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-teal-50 text-teal-700 border border-teal-200">
            {filledCount} / {SOCIAL_PLATFORMS.length}
          </span>
        </div>

        <button
          type="button"
          onClick={saveSocials}
          disabled={loading}
          className="hidden sm:flex bg-gray-900 text-white font-bold px-5 py-2 rounded-xl text-sm shadow-md hover:bg-gray-800 disabled:opacity-50 transition-all items-center gap-2"
        >
          {loading ? (
            <>
              <Loader size={16} className="animate-spin" />
              {content?.saving || "Saving..."}
            </>
          ) : (
            <>
              <CheckCheck size={16} />
              {content?.save || "Save"}
            </>
          )}
        </button>
      </div>

      {/* Active Links Section */}
      {activePlatforms.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          {activePlatforms.map((platform) => {
            const val = socials[platform.key] || "";
            const hasUrl = val.trim().length > 0;
            return (
              <div
                key={platform.key}
                className={`bg-white rounded-2xl p-3.5 sm:p-4 border transition-all duration-200 shadow-sm hover:shadow-md focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-500/15 ${
                  hasUrl ? "border-teal-200" : "border-gray-200"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-center shrink-0">
                      <Image
                        width={20}
                        height={20}
                        src={platform.icon}
                        alt={platform.name}
                        className="w-5 h-5"
                      />
                    </div>
                    <span className="font-bold text-sm text-gray-800 truncate">
                      {platform.name}
                    </span>
                    {hasUrl && (
                      <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                    )}
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {hasUrl && (
                      <a
                        href={normalizeUrl(val)}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={content?.openLink || "Open link"}
                        className="p-2 rounded-lg bg-gray-50 hover:bg-teal-50 text-gray-600 hover:text-teal-700 border border-gray-200 transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => removePlatform(platform.key)}
                      title={content?.remove || "Remove"}
                      aria-label={content?.remove || "Remove"}
                      className="p-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 border border-red-200/70 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <input
                  ref={(el) => {
                    inputRefs.current[platform.key] = el;
                  }}
                  type="url"
                  dir="ltr"
                  value={val}
                  maxLength={500}
                  onChange={(e) =>
                    setSocials((prev) => ({
                      ...prev,
                      [platform.key]: e.target.value,
                    }))
                  }
                  placeholder={platform.placeholder}
                  className="w-full bg-gray-50 text-gray-800 font-medium text-xs sm:text-sm rounded-xl px-3 py-2.5 outline-none border border-gray-200 focus:bg-white focus:border-teal-500 transition-all placeholder-gray-400"
                />
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50/70 p-6 text-center text-xs sm:text-sm text-gray-500">
          {content?.emptyHint || "Tap any platform below to add your link."}
        </div>
      )}

      {/* Quick-Add Platform Picker */}
      {availablePlatforms.length > 0 && (
        <div className="bg-gray-50/80 border border-gray-200 rounded-2xl p-3.5 sm:p-4 space-y-3">
          <p className="text-xs sm:text-sm font-bold text-gray-700 flex items-center gap-1.5">
            <Plus className="w-4 h-4 text-teal-600" />
            {content?.addPlatform || "Add a platform"}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
            {availablePlatforms.map((platform) => (
              <button
                key={platform.key}
                type="button"
                onClick={() => addPlatform(platform.key)}
                className="flex items-center gap-2 px-3 py-2.5 bg-white hover:bg-teal-50 border border-gray-200 hover:border-teal-300 rounded-xl text-xs sm:text-sm font-semibold text-gray-700 hover:text-teal-800 transition-all active:scale-95 shadow-sm"
              >
                <Image
                  width={18}
                  height={18}
                  src={platform.icon}
                  alt={platform.name}
                  className="w-4 h-4 sm:w-5 sm:h-5 shrink-0"
                />
                <span className="truncate">{platform.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Bottom Save Button (especially handy on mobile) */}
      <div className="flex justify-end pt-2 border-t border-gray-100">
        <button
          type="button"
          onClick={saveSocials}
          disabled={loading}
          className="w-full sm:w-auto justify-center bg-gray-900 text-white font-bold px-6 py-3 rounded-xl text-sm sm:text-base shadow-lg hover:bg-gray-800 disabled:opacity-50 transition-all flex items-center gap-2"
        >
          {loading ? (
            <>
              <Loader size={18} className="animate-spin" />
              {content?.saving || "Saving..."}
            </>
          ) : (
            <>
              <CheckCheck size={18} />
              {content?.save || "Save"}
            </>
          )}
        </button>
      </div>
    </div>
  );
}
