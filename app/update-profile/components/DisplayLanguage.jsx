"use client"
import 'flag-icons/css/flag-icons.min.css'
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { handleApiError } from "../../utils/apiErrorHandler";
const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL;
import { CheckCheck, Loader, Globe } from '../../components/lucide-react'
import { useState } from 'react'
import { useToast } from '../../components/Toast'

function DisplayLanguage({ data, setData, content }) {
    const router = useRouter()
    const toast = useToast()
    const [displayLanguage, setDisplayLanguage] = useState(data?.user?.displayLanguage || "en")
    const [loading, setLoading] = useState(false)

    const handleSave = async (e) => {
        e.preventDefault()
        setLoading(true)

        try {
            await axios.put(`${SERVER_URL}/api/users/update/display-language`, { displayLanguage }, { withCredentials: true })
            toast.success(content?.savedSuccessfully || "Saved successfully!")
            if (setData) {
                setData(prev => ({
                    ...prev,
                    user: {
                        ...(prev?.user || {}),
                        displayLanguage
                    }
                }))
            }
            localStorage.setItem(`data_${data?.user?.username}`, JSON.stringify({
                ...data,
                user: {
                    ...(data?.user || {}),
                    displayLanguage
                }
            }))
        } catch (error) {
            await handleApiError({ error, defaultErrorMsg: content?.errorMessage || "Failed to update display language", toast, router });
        } finally {
            setLoading(false)
        }
    }


    const languages = [
        { value: "en", label: "English", description: "Display portfolio in English", flag: "gb" },
        { value: "fr", label: "Français", description: "Afficher le portfolio en français", flag: "fr" },
        { value: "es", label: "Español", description: "Mostrar portafolio en español", flag: "es" },
        { value: "pt", label: "Português", description: "Exibir portfólio em Português", flag: "pt" },
        { value: "it", label: "Italiano", description: "Visualizza portfolio in Italiano", flag: "it" },
        { value: "de", label: "Deutsch", description: "Portfolio auf Deutsch anzeigen", flag: "de" },
        { value: "ar", label: "العربية", description: "عرض المحفظة باللغة العربية", flag: "sa" },
        { value: "nl", label: "Nederlands", description: "Portfolio in het Nederlands weergeven", flag: "nl" },
        { value: "sv", label: "Svenska", description: "Visa portfölj på svenska", flag: "se" },
        { value: "vi", label: "Tiếng Việt", description: "Hiển thị hồ sơ bằng tiếng Việt", flag: "vn" },
        { value: "tr", label: "Türkçe", description: "Portföyü Türkçe göster", flag: "tr" },
        { value: "ru", label: "Русский", description: "Показать портфолио на русском", flag: "ru" },
        { value: "ja", label: "日本語", description: "ポートフォリオを日本語で表示", flag: "jp" },
        { value: "zh", label: "中文", description: "以中文显示作品集", flag: "cn" },
        { value: "hi", label: "हिंदी", description: "पोर्टफोलियो हिंदी में दिखाएं", flag: "in" },
        { value: "ko", label: "한국어", description: "포트폴리오를 한국어로 표시", flag: "kr" },
        { value: "id", label: "Bahasa Indonesia", description: "Tampilkan portofolio dalam bahasa Indonesia", flag: "id" },
        { value: "pl", label: "Polski", description: "Wyświetl portfolio w języku polskim", flag: "pl" },
    ]

    const currentFlag = languages.find(l => l.value === displayLanguage)?.flag || 'gb';

    return (
        <form onSubmit={handleSave} className="relative w-full" dir={data?.user?.displayLanguage === 'ar' ? 'rtl' : 'ltr'}>
            <div className="space-y-4 sm:space-y-6">

                {/* Header Section (Save always visible at top on mobile & desktop) */}
                <div className="flex items-start justify-between gap-3 pb-3.5 sm:pb-4 border-b border-zinc-100">
                    <div className="flex items-start gap-2.5 sm:gap-3 min-w-0">
                        <div className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 bg-zinc-50 rounded-lg border border-zinc-200/80 flex items-center justify-center">
                            <span className={`fi fi-${currentFlag} text-lg sm:text-xl rounded-sm`}></span>
                        </div>
                        <div className="space-y-0.5 min-w-0">
                            <h2 className="text-sm sm:text-lg font-semibold text-zinc-900 leading-tight">
                                {content?.title || "Display Language"}
                            </h2>
                            <p className="text-zinc-500 text-[11px] sm:text-sm leading-snug max-w-xl">
                                {content?.description || "Choose the language in which your portfolio will be displayed to visitors."}
                            </p>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="
                            inline-flex shrink-0
                            bg-zinc-900 hover:bg-zinc-800
                            text-white font-medium px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-lg
                            disabled:opacity-50 text-xs sm:text-sm
                            transition-colors items-center gap-1.5 sm:gap-2 cursor-pointer
                        "
                    >
                        {loading ? (
                            <>
                                <Loader size={15} className="animate-spin" />
                                <span>{content?.saving || "Saving..."}</span>
                            </>
                        ) : (
                            <>
                                <CheckCheck size={15} />
                                <span>{content?.save || "Save"}</span>
                            </>
                        )}
                    </button>
                </div>

                {/* Languages Grid: compact 4-col tiles on mobile, spacious 3-col cards on sm+ */}
                <div className="grid grid-cols-4 sm:grid-cols-3 gap-1.5 sm:gap-3.5">
                    {languages.map((lang) => {
                        const isSelected = displayLanguage === lang.value;
                        return (
                            <label
                                key={lang.value}
                                className={`
                                    relative group cursor-pointer rounded-lg sm:rounded-xl border transition-all duration-150 overflow-hidden
                                    ${isSelected
                                        ? 'border-teal-600 bg-teal-50/40 ring-1 ring-teal-600/20'
                                        : 'border-zinc-200/90 bg-white hover:border-zinc-300 hover:bg-zinc-50/60'
                                    }
                                `}
                            >
                                <input
                                    type="radio"
                                    name="displayLanguage"
                                    value={lang.value}
                                    checked={isSelected}
                                    onChange={(e) => setDisplayLanguage(e.target.value)}
                                    className="hidden"
                                />

                                {/* Mobile corner checkmark so text stays perfectly centered */}
                                {isSelected && (
                                    <span className="sm:hidden absolute top-1 end-1 w-3.5 h-3.5 rounded-full bg-teal-600 flex items-center justify-center">
                                        <CheckCheck className="w-2 h-2 text-white" />
                                    </span>
                                )}

                                <div className="p-2 sm:p-3.5 flex flex-col sm:flex-row items-center sm:items-start justify-center sm:justify-start gap-1 sm:gap-3 text-center sm:text-start h-full">
                                    <div className={`
                                        w-8 h-8 sm:w-10 sm:h-10 shrink-0 rounded-md sm:rounded-lg flex items-center justify-center text-base sm:text-xl border
                                        ${isSelected ? 'bg-white border-teal-200' : 'bg-zinc-50 border-zinc-200/60'}
                                    `}>
                                        <span className={`fi fi-${lang.flag} rounded-sm`}></span>
                                    </div>

                                    <div className="flex-1 min-w-0 w-full">
                                        <div className="flex items-center justify-center sm:justify-between gap-1.5">
                                            <span className={`font-semibold text-[10px] sm:text-sm leading-tight break-words ${isSelected ? 'text-teal-900' : 'text-zinc-800'}`}>
                                                {lang.label}
                                            </span>
                                            {isSelected && (
                                                <div className="hidden sm:flex w-5 h-5 shrink-0 rounded-full bg-teal-600 items-center justify-center">
                                                    <CheckCheck className="w-3 h-3 text-white" />
                                                </div>
                                            )}
                                        </div>
                                        <p className={`hidden sm:block text-xs mt-1 leading-snug ${isSelected ? 'text-teal-700/90' : 'text-zinc-500'}`}>
                                            {lang.description || lang.label}
                                        </p>
                                    </div>
                                </div>
                            </label>
                        );
                    })}
                </div>
            </div>
        </form>
    )
}

export default DisplayLanguage
