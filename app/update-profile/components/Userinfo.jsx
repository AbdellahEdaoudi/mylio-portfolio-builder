"use client";
import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import axios from "axios";
import imageCompression from "browser-image-compression";
import { Loader2, Camera, Upload, X, Trash2, Check } from "../../components/lucide-react";
import { useToast } from "../../components/Toast";
import { handleApiError } from "../../utils/apiErrorHandler";

const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL;
const DEFAULT_AVATAR = "https://res.cloudinary.com/dssrnghtr/image/upload/v1761258566/dgmlr4uuim5swutkp6a8.png";

function Userinfo({ data, setData, content }) {
  const router = useRouter();
  const toast = useToast();
  const user = data?.user || {};

  // ── Image State (Completely Isolated) ──
  const [selectedAvatarFile, setSelectedAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(user.urlimage || DEFAULT_AVATAR);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);
  const [isRemovingAvatar, setIsRemovingAvatar] = useState(false);
  const [isCompressing, setIsCompressing] = useState(false);
  const avatarInputRef = useRef(null);

  // ── Text Info State ──
  const [fullname, setFullname] = useState(user.fullname || "");
  const [username, setUsername] = useState(user.username || "");
  const [email, setEmail] = useState(user.email || "");
  const [location, setLocation] = useState(user.location || "");
  const [phoneNumber, setPhoneNumber] = useState(user.phoneNumber || "");
  const [category, setCategory] = useState(user.category || "");
  const [loading, setLoading] = useState(false);
  const [errormsg, setErrormsg] = useState("");

  // Sync state if initial data changes or loads
  useEffect(() => {
    if (data?.user) {
      setFullname(data.user.fullname || "");
      setUsername(data.user.username || "");
      setEmail(data.user.email || "");
      setLocation(data.user.location || "");
      setPhoneNumber(data.user.phoneNumber || "");
      setCategory(data.user.category || "");
      if (!selectedAvatarFile) {
        setAvatarPreview(data.user.urlimage || DEFAULT_AVATAR);
      }
    }
  }, [data?.user]);

  // ── 1. Avatar Handlers (Isolated) ──
  const handleAvatarChange = async (e) => {
    const file = e.target?.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast?.error?.("Please select a valid image file (PNG, JPG, or WEBP).");
      return;
    }

    let finalFile = file;
    setIsCompressing(true);
    try {
      const options = {
        maxSizeMB: 0.2, // ~200KB
        maxWidthOrHeight: 1200,
        useWebWorker: true,
      };
      const compressedBlob = await imageCompression(file, options);
      finalFile = new File([compressedBlob], file.name, {
        type: compressedBlob.type || file.type,
        lastModified: Date.now(),
      });
      const dataUrl = await imageCompression.getDataUrlFromFile(finalFile);
      setAvatarPreview(dataUrl);
      setSelectedAvatarFile(finalFile);
    } catch (err) {
      console.warn("Compression skipped or failed, using original file:", err);
      const reader = new FileReader();
      reader.onload = () => setAvatarPreview(reader.result);
      reader.readAsDataURL(file);
      setSelectedAvatarFile(file);
    } finally {
      setIsCompressing(false);
    }
  };

  const cancelAvatarSelection = () => {
    setSelectedAvatarFile(null);
    setAvatarPreview(user?.urlimage || DEFAULT_AVATAR);
    if (avatarInputRef.current) avatarInputRef.current.value = "";
  };

  const handleUploadAvatar = async () => {
    if (!selectedAvatarFile) return;

    setIsUploadingAvatar(true);
    const formData = new FormData();
    formData.append("urlimage", selectedAvatarFile);

    try {
      const res = await axios.put(`${SERVER_URL}/api/users/update/user-image`, formData, {
        withCredentials: true,
      });

      const updatedUser = res.data;
      const newUrl = updatedUser?.urlimage || avatarPreview;

      if (setData) {
        setData((prev) => ({
          ...prev,
          user: {
            ...(prev?.user || {}),
            urlimage: newUrl,
          },
        }));
      }

      const currentUsername = user?.username || username;
      if (currentUsername) {
        try {
          const cached = localStorage.getItem(`data_${currentUsername}`);
          if (cached) {
            const parsed = JSON.parse(cached);
            parsed.user = { ...(parsed.user || {}), urlimage: newUrl };
            localStorage.setItem(`data_${currentUsername}`, JSON.stringify(parsed));
          }
        } catch (e) {
          console.error(e);
        }
      }

      setSelectedAvatarFile(null);
      setAvatarPreview(newUrl);
      if (avatarInputRef.current) avatarInputRef.current.value = "";
      toast?.success?.(content?.savedSuccessfully || "Profile photo updated successfully!");
    } catch (err) {
      await handleApiError({ error: err, defaultErrorMsg: content?.errorMessage || "Failed to upload photo", toast, router });
    } finally {
      setIsUploadingAvatar(false);
    }
  };

  const handleRemoveAvatar = async () => {
    setIsRemovingAvatar(true);
    try {
      const emptyFormData = new FormData();
      const res = await axios.put(`${SERVER_URL}/api/users/update/user-image`, emptyFormData, {
        withCredentials: true,
      });

      const updatedUser = res.data;
      const newUrl = updatedUser?.urlimage || DEFAULT_AVATAR;

      if (setData) {
        setData((prev) => ({
          ...prev,
          user: {
            ...(prev?.user || {}),
            urlimage: newUrl,
          },
        }));
      }

      const currentUsername = user?.username || username;
      if (currentUsername) {
        try {
          const cached = localStorage.getItem(`data_${currentUsername}`);
          if (cached) {
            const parsed = JSON.parse(cached);
            parsed.user = { ...(parsed.user || {}), urlimage: newUrl };
            localStorage.setItem(`data_${currentUsername}`, JSON.stringify(parsed));
          }
        } catch (e) {
          console.error(e);
        }
      }

      setSelectedAvatarFile(null);
      setAvatarPreview(DEFAULT_AVATAR);
      if (avatarInputRef.current) avatarInputRef.current.value = "";
      toast?.success?.(content?.savedSuccessfully || "Profile photo removed successfully!");
    } catch (err) {
      await handleApiError({ error: err, defaultErrorMsg: content?.errorMessage || "Failed to remove photo", toast, router });
    } finally {
      setIsRemovingAvatar(false);
    }
  };

  // ── 2. Text Info Submission (Isolated) ──
  const UpUserInfo = async (e) => {
    e.preventDefault();

    const cleanUsername = username
      .trim()
      .toLowerCase()
      .replace(/[_.\s]+/g, "-")
      .replace(/[^a-z0-9-]/g, "")
      .replace(/-+/g, "-")
      .replace(/^-+|-+$/g, "");

    if (!cleanUsername || cleanUsername.length < 3) {
      return setErrormsg("Username must be at least 3 characters (letters, numbers, hyphens only)");
    }

    setLoading(true);
    setErrormsg("");

    try {
      const userInfoData = {
        fullname,
        username: cleanUsername,
        email,
        location,
        phoneNumber,
        category,
      };

      const res = await axios.put(`${SERVER_URL}/api/users/update/user-info`, userInfoData, {
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
      });

      const updatedUser = res.data;
      toast?.success?.(content?.savedSuccessfully || "Saved successfully!");

      if (setData) {
        setData((prev) => ({
          ...prev,
          user: {
            ...(prev?.user || {}),
            ...updatedUser,
          },
        }));
      }

      const oldUsername = data?.user?.username;
      if (oldUsername && oldUsername !== cleanUsername) {
        localStorage.removeItem(`data_${oldUsername}`);
      }
      localStorage.setItem("username", cleanUsername);
      localStorage.setItem(
        `data_${cleanUsername}`,
        JSON.stringify({
          ...data,
          user: {
            ...(data?.user || {}),
            ...updatedUser,
          },
        })
      );
    } catch (error) {
      let msg = content?.errorMessage || "Error updating profile";
      if (error.response?.data?.error) {
        const errorData = error.response.data.error;
        if (typeof errorData === "object" && errorData.error) {
          msg = String(errorData.error);
        } else {
          msg = typeof errorData === "object" ? JSON.stringify(errorData) : String(errorData);
        }
      } else if (error.response?.status === 400) {
        msg = content?.usernameExists || "Username already exists";
      }
      setErrormsg(msg);
      await handleApiError({ error, defaultErrorMsg: msg, toast, router });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={UpUserInfo} dir={user?.displayLanguage === "ar" ? "rtl" : "ltr"} className="space-y-6">
      <div className="border-b border-zinc-100 pb-4">
        <h3 className="text-base sm:text-lg font-semibold text-zinc-900">
          {content?.personalInfo || "Personal Information"}
        </h3>
      </div>

      <div className="flex flex-col md:flex-row items-stretch justify-between gap-5">
        {/* ── Profile Image Card (Isolated) ── */}
        <div className="flex flex-col items-center justify-center bg-zinc-50/70 border border-zinc-200/90 rounded-xl p-5 w-full md:w-1/3">
          <div
            className="relative group cursor-pointer"
            onClick={() => avatarInputRef.current?.click()}
            title="Click to change photo"
          >
            <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden border-2 border-zinc-200 relative bg-zinc-100">
              <Image
                src={avatarPreview || DEFAULT_AVATAR}
                alt={fullname || "Profile avatar"}
                fill
                sizes="(max-width: 640px) 112px, 144px"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                priority
              />
            </div>
            <div className="absolute inset-0 bg-black/45 rounded-full flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition duration-200">
              <Camera size={22} />
              <span className="text-[11px] font-medium mt-1">Change</span>
            </div>
          </div>

          <input
            ref={avatarInputRef}
            type="file"
            accept="image/png, image/jpeg, image/webp"
            onChange={handleAvatarChange}
            className="hidden"
          />

          {/* Status badge & info */}
          <div className="mt-4 text-center space-y-1.5 w-full flex flex-col items-center">
            {isCompressing ? (
              <span className="bg-amber-100 text-amber-800 text-[11px] font-medium px-2.5 py-0.5 rounded-md flex items-center gap-1">
                <Loader2 size={12} className="animate-spin" />
                Compressing...
              </span>
            ) : selectedAvatarFile ? (
              <span className="bg-zinc-900 text-white text-[11px] font-medium px-2.5 py-0.5 rounded-md">
                New Photo Ready
              </span>
            ) : null}

            <p className="text-[11px] text-zinc-500 max-w-[220px] truncate">
              {selectedAvatarFile
                ? `${selectedAvatarFile.name} (${(selectedAvatarFile.size / 1024).toFixed(0)} KB)`
                : "JPG, PNG or WEBP"}
            </p>

            {/* Dedicated Avatar Action Buttons */}
            <div className="pt-1 flex items-center justify-center gap-2 flex-wrap">
              {selectedAvatarFile ? (
                <>
                  <button
                    type="button"
                    onClick={handleUploadAvatar}
                    disabled={isUploadingAvatar}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-medium transition disabled:opacity-50 cursor-pointer"
                  >
                    {isUploadingAvatar ? (
                      <>
                        <Loader2 size={13} className="animate-spin" />
                        <span>Uploading...</span>
                      </>
                    ) : (
                      <>
                        <Upload size={13} />
                        <span>Save Photo</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={cancelAvatarSelection}
                    disabled={isUploadingAvatar}
                    className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-zinc-200 hover:bg-zinc-100 text-zinc-700 text-xs font-medium transition cursor-pointer"
                  >
                    <X size={13} />
                    <span>Cancel</span>
                  </button>
                </>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => avatarInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-zinc-200 hover:bg-zinc-100 text-zinc-700 text-xs font-medium transition cursor-pointer"
                  >
                    <Camera size={13} className="text-zinc-500" />
                    <span>{content?.uploadImage || "Change Photo"}</span>
                  </button>
                  {avatarPreview && avatarPreview !== DEFAULT_AVATAR && (
                    <button
                      type="button"
                      onClick={handleRemoveAvatar}
                      disabled={isRemovingAvatar}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-zinc-200 hover:border-red-200 hover:bg-red-50 text-red-600 text-xs font-medium transition disabled:opacity-50 cursor-pointer"
                      title="Remove Photo"
                    >
                      {isRemovingAvatar ? (
                        <Loader2 size={13} className="animate-spin" />
                      ) : (
                        <Trash2 size={13} />
                      )}
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ── User Information Form ── */}
        <div className="text-xs md:text-sm bg-white border border-zinc-200/90 rounded-xl p-4 sm:p-6 w-full md:w-2/3 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Full Name */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs sm:text-sm font-medium text-zinc-700">
                  {content?.fullName || "Full Name"}
                </label>
                <span className="text-[10px] text-zinc-400 tabular-nums">{fullname.length}/50</span>
              </div>
              <input
                type="text"
                value={fullname}
                maxLength={50}
                onChange={(e) => setFullname(e.target.value)}
                required
                className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-900 transition"
              />
            </div>

            {/* Username */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs sm:text-sm font-medium text-zinc-700">
                  {content?.username || "Username"}
                </label>
                <span className="text-[10px] text-zinc-400 tabular-nums">{username.length}/30</span>
              </div>
              <input
                type="text"
                value={username}
                maxLength={30}
                onChange={(e) => {
                  setUsername(
                    e.target.value
                      .toLowerCase()
                      .replace(/[_.\s]+/g, "-")
                      .replace(/[^a-z0-9-]/g, "")
                      .replace(/-+/g, "-")
                  );
                  if (errormsg) setErrormsg("");
                }}
                required
                dir="ltr"
                className={`w-full px-3 py-2 text-xs sm:text-sm border bg-white rounded-lg focus:outline-none focus:ring-2 transition ${
                  errormsg
                    ? "border-red-500 focus:ring-red-500/15"
                    : "border-zinc-300 focus:ring-zinc-900/10 focus:border-zinc-900"
                }`}
              />
              {errormsg && (
                <p className="mt-1 text-red-600 text-[11px] font-medium">{errormsg}</p>
              )}
              {username && (
                <div
                  dir="ltr"
                  className="flex flex-col gap-1 mt-1.5 px-2.5 py-1.5 bg-blue-50/70 border border-blue-100 rounded-lg overflow-x-auto scrollbar-none"
                >
                  <p className="text-blue-600 text-[11px] font-medium whitespace-nowrap leading-snug">
                    <span className="font-semibold text-blue-700">l1:</span>{" "}
                    {`${username}.mylio.site`}
                  </p>
                  <p className="text-blue-600 text-[11px] font-medium whitespace-nowrap leading-snug">
                    <span className="font-semibold text-blue-700">l2:</span>{" "}
                    {`mylio.site/dp/${username}`}
                  </p>
                </div>
              )}
            </div>

            {/* Location */}
            <div>
              <label className="block text-xs sm:text-sm font-medium text-zinc-700 mb-1.5">
                {content?.location || "Location"}
              </label>
              <input
                type="text"
                value={location}
                maxLength={50}
                placeholder={content?.exampleLocation || "e.g. Marrakech, Morocco"}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3 py-2 text-xs sm:text-sm border bg-white border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-900 transition"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-xs sm:text-sm font-medium text-zinc-700 mb-1.5">
                {content?.phone || "Phone"}
              </label>
              <input
                type="tel"
                maxLength={50}
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="w-full px-3 py-2 text-xs sm:text-sm border bg-white border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-900 transition"
              />
            </div>

            {/* Specialization */}
            <div className="sm:col-span-2">
              <label className="block text-xs sm:text-sm font-medium text-zinc-700 mb-1.5">
                {content?.specialization || "Specialization"}
              </label>
              <input
                type="text"
                maxLength={100}
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder={content?.exampleSpecialization || "e.g. Developer, Designer"}
                className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-900 transition"
              />
            </div>

            {/* Display Email */}
            <div className="sm:col-span-2">
              <label className="block text-xs sm:text-sm font-medium text-zinc-700 mb-1.5">
                {content?.displayEmail || "Display Email"}
              </label>
              <input
                type="email"
                maxLength={100}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="contact@example.com"
                dir="ltr"
                className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-900 transition"
              />
              <p className="mt-1.5 text-[11px] text-zinc-500">
                {content?.displayEmailHint || "This email will be shown on your portfolio (not your login email)."}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Submit Action Bar ── */}
      <div className="flex items-center justify-end gap-2.5 pt-2 flex-wrap">
        <button
          type="submit"
          disabled={loading}
          className="bg-zinc-900 hover:bg-zinc-800 disabled:opacity-50 text-white font-medium px-6 py-2.5 rounded-lg transition-colors flex items-center gap-2 text-xs sm:text-sm cursor-pointer"
        >
          {loading ? (
            <>
              <Loader2 size={15} className="animate-spin" />
              <span>{content?.saving || "Saving..."}</span>
            </>
          ) : (
            <>
              <Check size={15} />
              <span>{content?.save || "Save"}</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}

export default Userinfo;
