"use client"
import { useState, useEffect, useMemo } from "react"
import { Layers, Rocket, Star, ArrowUpRight, Loader, FileDown, Award, Menu, X, ArrowUp, ChevronDown, ChevronUp } from "../lucide-react"
import QrcodeProfile from "../portfolio/QrcodeProfile"
import Image from "next/image"
import Link from "next/link"
import { getTranslation } from "../../translations/portfolio"
import ImageModal from "../portfolio/ImageModal"
import DownloadResume from "../downloadcv/DownloadResume"

export default function Theme11({ userDetails, content: propContent, t: propT, colorVariant = "cyan" }) {
    const [content, setContent] = useState(propContent || (typeof propT === 'object' ? propT : {}));

    useEffect(() => {
        if (propContent) {
            setContent(propContent);
            return;
        }
        if (typeof propT === 'object' && propT) {
            setContent(propT);
            return;
        }
        getTranslation(userDetails?.displayLanguage || 'en').then((dict) => setContent(dict || {}));
    }, [userDetails?.displayLanguage, propContent, propT]);
    const [showQR, setShowQR] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);
    const [isNavOpen, setIsNavOpen] = useState(false);
    const [showScrollTop, setShowScrollTop] = useState(false);

    const [expandedProjects, setExpandedProjects] = useState({});

    const toggleProject = (index) => {
        setExpandedProjects(prev => ({
            ...prev,
            [index]: !prev[index]
        }));
    };

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 300) {
                setShowScrollTop(true);
            } else {
                setShowScrollTop(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };
    const PORTFOLIO = `https://${userDetails?.username}.mylio.site`

    // Generate random stars
    const [stars, setStars] = useState([]);
    useEffect(() => {
        const newStars = Array.from({ length: 50 }).map((_, i) => ({
            id: i,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            size: Math.random() * 3 + 1,
            duration: Math.random() * 3 + 2,
            delay: Math.random() * 5
        }));
        setStars(newStars);
    }, []);



    const activeSectionsCount = [
        userDetails?.services,
        userDetails?.experience,
        userDetails?.skills,
        userDetails?.projects,
        userDetails?.education,
        userDetails?.certificates,
        userDetails?.languages
    ].filter(section => section && section.length > 0).length;

    return (
        <div
            dir={userDetails?.displayLanguage === 'ar' ? 'rtl' : 'ltr'}
            data-hud-variant={colorVariant}
            className="min-h-screen bg-[#050510] text-cyan-50 overflow-x-clip relative selection:bg-cyan-500 selection:text-black">
            {colorVariant !== "cyan" && (
                <style>{`
                    [data-hud-variant="purple"] .text-cyan-400, [data-hud-variant="purple"] .text-cyan-300, [data-hud-variant="purple"] .text-cyan-500 { color: #c084fc !important; }
                    [data-hud-variant="purple"] .border-cyan-500\\/30, [data-hud-variant="purple"] .border-cyan-500\\/20, [data-hud-variant="purple"] .border-cyan-900\\/50 { border-color: rgba(168, 85, 247, 0.35) !important; }
                    [data-hud-variant="purple"] .bg-cyan-950\\/30, [data-hud-variant="purple"] .bg-cyan-950\\/20, [data-hud-variant="purple"] .bg-cyan-900\\/20 { background-color: rgba(88, 28, 135, 0.25) !important; }
                    [data-hud-variant="emerald"] .text-cyan-400, [data-hud-variant="emerald"] .text-cyan-300, [data-hud-variant="emerald"] .text-cyan-500 { color: #34d399 !important; }
                    [data-hud-variant="emerald"] .border-cyan-500\\/30, [data-hud-variant="emerald"] .border-cyan-500\\/20, [data-hud-variant="emerald"] .border-cyan-900\\/50 { border-color: rgba(16, 185, 129, 0.35) !important; }
                    [data-hud-variant="emerald"] .bg-cyan-950\\/30, [data-hud-variant="emerald"] .bg-cyan-950\\/20, [data-hud-variant="emerald"] .bg-cyan-900\\/20 { background-color: rgba(6, 78, 59, 0.28) !important; }
                    [data-hud-variant="amber"] .text-cyan-400, [data-hud-variant="amber"] .text-cyan-300, [data-hud-variant="amber"] .text-cyan-500 { color: #fbbf24 !important; }
                    [data-hud-variant="amber"] .border-cyan-500\\/30, [data-hud-variant="amber"] .border-cyan-500\\/20, [data-hud-variant="amber"] .border-cyan-900\\/50 { border-color: rgba(245, 158, 11, 0.35) !important; }
                    [data-hud-variant="amber"] .bg-cyan-950\\/30, [data-hud-variant="amber"] .bg-cyan-950\\/20, [data-hud-variant="amber"] .bg-cyan-900\\/20 { background-color: rgba(120, 53, 15, 0.26) !important; }
                    [data-hud-variant="rose"] .text-cyan-400, [data-hud-variant="rose"] .text-cyan-300, [data-hud-variant="rose"] .text-cyan-500 { color: #fb7185 !important; }
                    [data-hud-variant="rose"] .border-cyan-500\\/30, [data-hud-variant="rose"] .border-cyan-500\\/20, [data-hud-variant="rose"] .border-cyan-900\\/50 { border-color: rgba(244, 63, 94, 0.38) !important; }
                    [data-hud-variant="rose"] .bg-cyan-950\\/30, [data-hud-variant="rose"] .bg-cyan-950\\/20, [data-hud-variant="rose"] .bg-cyan-900\\/20 { background-color: rgba(136, 19, 55, 0.28) !important; }
                    [data-hud-variant="blue"] .text-cyan-400, [data-hud-variant="blue"] .text-cyan-300, [data-hud-variant="blue"] .text-cyan-500 { color: #60a5fa !important; }
                    [data-hud-variant="blue"] .border-cyan-500\\/30, [data-hud-variant="blue"] .border-cyan-500\\/20, [data-hud-variant="blue"] .border-cyan-900\\/50 { border-color: rgba(59, 130, 246, 0.38) !important; }
                    [data-hud-variant="blue"] .bg-cyan-950\\/30, [data-hud-variant="blue"] .bg-cyan-950\\/20, [data-hud-variant="blue"] .bg-cyan-900\\/20 { background-color: rgba(30, 58, 138, 0.28) !important; }
                    [data-hud-variant="lime"] .text-cyan-400, [data-hud-variant="lime"] .text-cyan-300, [data-hud-variant="lime"] .text-cyan-500 { color: #a3e635 !important; }
                    [data-hud-variant="lime"] .border-cyan-500\\/30, [data-hud-variant="lime"] .border-cyan-500\\/20, [data-hud-variant="lime"] .border-cyan-900\\/50 { border-color: rgba(132, 204, 22, 0.38) !important; }
                    [data-hud-variant="lime"] .bg-cyan-950\\/30, [data-hud-variant="lime"] .bg-cyan-950\\/20, [data-hud-variant="lime"] .bg-cyan-900\\/20 { background-color: rgba(63, 98, 18, 0.28) !important; }
                    [data-hud-variant="orange"] .text-cyan-400, [data-hud-variant="orange"] .text-cyan-300, [data-hud-variant="orange"] .text-cyan-500 { color: #fb923c !important; }
                    [data-hud-variant="orange"] .border-cyan-500\\/30, [data-hud-variant="orange"] .border-cyan-500\\/20, [data-hud-variant="orange"] .border-cyan-900\\/50 { border-color: rgba(249, 115, 22, 0.38) !important; }
                    [data-hud-variant="orange"] .bg-cyan-950\\/30, [data-hud-variant="orange"] .bg-cyan-950\\/20, [data-hud-variant="orange"] .bg-cyan-900\\/20 { background-color: rgba(124, 45, 18, 0.28) !important; }
                    [data-hud-variant="pink"] .text-cyan-400, [data-hud-variant="pink"] .text-cyan-300, [data-hud-variant="pink"] .text-cyan-500 { color: #f472b6 !important; }
                    [data-hud-variant="pink"] .border-cyan-500\\/30, [data-hud-variant="pink"] .border-cyan-500\\/20, [data-hud-variant="pink"] .border-cyan-900\\/50 { border-color: rgba(236, 72, 153, 0.38) !important; }
                    [data-hud-variant="pink"] .bg-cyan-950\\/30, [data-hud-variant="pink"] .bg-cyan-950\\/20, [data-hud-variant="pink"] .bg-cyan-900\\/20 { background-color: rgba(131, 24, 67, 0.28) !important; }
                    [data-hud-variant="indigo"] .text-cyan-400, [data-hud-variant="indigo"] .text-cyan-300, [data-hud-variant="indigo"] .text-cyan-500 { color: #818cf8 !important; }
                    [data-hud-variant="indigo"] .border-cyan-500\\/30, [data-hud-variant="indigo"] .border-cyan-500\\/20, [data-hud-variant="indigo"] .border-cyan-900\\/50 { border-color: rgba(99, 102, 241, 0.38) !important; }
                    [data-hud-variant="indigo"] .bg-cyan-950\\/30, [data-hud-variant="indigo"] .bg-cyan-950\\/20, [data-hud-variant="indigo"] .bg-cyan-900\\/20 { background-color: rgba(49, 46, 129, 0.28) !important; }
                    [data-hud-variant="teal"] .text-cyan-400, [data-hud-variant="teal"] .text-cyan-300, [data-hud-variant="teal"] .text-cyan-500 { color: #e2e8f0 !important; }
                    [data-hud-variant="teal"] .border-cyan-500\\/30, [data-hud-variant="teal"] .border-cyan-500\\/20, [data-hud-variant="teal"] .border-cyan-900\\/50 { border-color: rgba(226, 232, 240, 0.35) !important; }
                    [data-hud-variant="teal"] .bg-cyan-950\\/30, [data-hud-variant="teal"] .bg-cyan-950\\/20, [data-hud-variant="teal"] .bg-cyan-900\\/20 { background-color: rgba(51, 65, 85, 0.30) !important; }
                    [data-hud-variant="red"] .text-cyan-400, [data-hud-variant="red"] .text-cyan-300, [data-hud-variant="red"] .text-cyan-500 { color: #e879f9 !important; }
                    [data-hud-variant="red"] .border-cyan-500\\/30, [data-hud-variant="red"] .border-cyan-500\\/20, [data-hud-variant="red"] .border-cyan-900\\/50 { border-color: rgba(217, 70, 239, 0.38) !important; }
                    [data-hud-variant="red"] .bg-cyan-950\\/30, [data-hud-variant="red"] .bg-cyan-950\\/20, [data-hud-variant="red"] .bg-cyan-900\\/20 { background-color: rgba(112, 26, 117, 0.28) !important; }
                    [data-hud-variant="yellow"] .text-cyan-400, [data-hud-variant="yellow"] .text-cyan-300, [data-hud-variant="yellow"] .text-cyan-500 { color: #b91c1c !important; }
                    [data-hud-variant="yellow"] .border-cyan-500\\/30, [data-hud-variant="yellow"] .border-cyan-500\\/20, [data-hud-variant="yellow"] .border-cyan-900\\/50 { border-color: rgba(185, 28, 28, 0.42) !important; }
                    [data-hud-variant="yellow"] .bg-cyan-950\\/30, [data-hud-variant="yellow"] .bg-cyan-950\\/20, [data-hud-variant="yellow"] .bg-cyan-900\\/20 { background-color: rgba(127, 29, 29, 0.30) !important; }
                    [data-hud-variant="sky"] .text-cyan-400, [data-hud-variant="sky"] .text-cyan-300, [data-hud-variant="sky"] .text-cyan-500 { color: #4ade80 !important; }
                    [data-hud-variant="sky"] .border-cyan-500\\/30, [data-hud-variant="sky"] .border-cyan-500\\/20, [data-hud-variant="sky"] .border-cyan-900\\/50 { border-color: rgba(74, 222, 128, 0.38) !important; }
                    [data-hud-variant="sky"] .bg-cyan-950\\/30, [data-hud-variant="sky"] .bg-cyan-950\\/20, [data-hud-variant="sky"] .bg-cyan-900\\/20 { background-color: rgba(20, 83, 45, 0.28) !important; }
                `}</style>
            )}
            <ImageModal
                isOpen={!!selectedImage}
                onClose={() => setSelectedImage(null)}
                imageSrc={selectedImage}
            />

            {/* Space Background */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                {/* Stars */}
                {stars.map((star) => (
                    <div
                        key={star.id}
                        className="absolute rounded-full bg-white animate-twinkle"
                        style={{
                            top: star.top,
                            left: star.left,
                            width: `${star.size}px`,
                            height: `${star.size}px`,
                            animationDuration: `${star.duration}s`,
                            animationDelay: `${star.delay}s`
                        }}
                    />
                ))}
                {/* Nebulas */}
                <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-purple-900/20 rounded-full blur-[120px] mix-blend-screen animate-pulse-slow"></div>
                <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-cyan-900/20 rounded-full blur-[100px] mix-blend-screen animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
            </div>

            <div className="relative z-10 max-w-6xl mx-auto px-4 py-5">

                {/* HUD Header */}
                <header className="sticky top-0 z-40 flex md:flex-row flex-col justify-between items-center mb-8 border-b border-cyan-900/50 py-4 bg-[#050510]/85 backdrop-blur-md gap-4">
                    <div className="flex items-center gap-2">
                        <Rocket className="text-cyan-400" />
                        <Link href="https://mylio.site" className="text-lg md:text-xl font-bold tracking-widest uppercase text-cyan-400 hover:text-cyan-300 shadow-cyan-500/50 drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]">
                            <span className="text-white">{content?.portfolio}</span>
                        </Link>
                        <Rocket className="text-cyan-400 md:hidden block" />
                    </div>

                    <div className="flex gap-4">
                        <DownloadResume userDetails={userDetails} className="cursor-pointer px-5 py-2 border border-cyan-500/30 bg-cyan-950/30 rounded hover:bg-cyan-500/20 transition-all text-cyan-400 font-bold text-xs flex items-center" />
                        <div onClick={() => setShowQR(true)} className="cursor-pointer border border-cyan-500/30 bg-cyan-950/30 rounded hover:bg-cyan-500/20 transition-all text-cyan-400 font-bold text-xs flex items-center justify-center">
                            <QrcodeProfile userDetails={userDetails} className="text-cyan-400 border-none bg-transparent hover:bg-transparent shadow-none" isOpen={showQR} onClose={() => setShowQR(false)} content={content} />
                        </div>
                        {/* Menu Button in Header */}
                        {activeSectionsCount >= 3 && (
                            <button
                                onClick={() => setIsNavOpen(true)}
                                className="flex items-center gap-2 px-4 py-2 border border-cyan-500/30 bg-cyan-950/30 rounded hover:bg-cyan-500/20 text-cyan-400 transition-all duration-300 backdrop-blur-md font-medium"
                            >
                                <Menu size={20} />
                            </button>
                        )}
                    </div>
                </header>

                {/* Full Screen Overlay Navigation */}
                <div className={`fixed inset-0 z-50 bg-[#050510]/95 backdrop-blur-3xl transition-all duration-500 overflow-y-auto ${isNavOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}>
                    <div className="min-h-screen flex flex-col justify-center items-center p-4 md:p-8 relative">
                        <button
                            onClick={() => setIsNavOpen(false)}
                            className="absolute top-6 right-6 md:top-10 md:right-10 p-3 bg-cyan-500/10 hover:bg-cyan-500/20 rounded-full text-cyan-400 hover:text-cyan-300 transition-all duration-300 border border-cyan-500/20"
                        >
                            <X size={28} />
                        </button>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 w-full max-w-5xl mx-auto">
                            {(() => {
                                const sectionOrder = userDetails.sectionOrder && userDetails.sectionOrder.length > 0
                                    ? userDetails.sectionOrder
                                    : ["services", "experience", "skills", "projects", "education", "certificates", "languages"];

                                const navItems = {
                                    services: { id: "services", label: content?.services, icon: "💼", condition: userDetails?.services?.length > 0 },
                                    experience: { id: "experience", label: content?.workExperience, icon: "⭐", condition: userDetails?.experience?.length > 0 },
                                    skills: { id: "skills", label: content?.skills, icon: "💡", condition: userDetails?.skills?.length > 0 },
                                    projects: { id: "projects", label: content?.projects, icon: "📁", condition: userDetails?.projects?.length > 0 },
                                    education: { id: "education", label: content?.education, icon: "🎓", condition: userDetails?.education?.length > 0 },
                                    certificates: { id: "certificates", label: content?.certificates, icon: "📜", condition: userDetails?.certificates?.length > 0 },
                                    languages: { id: "languages", label: content?.languages, icon: "🌍", condition: userDetails?.languages?.length > 0 },
                                };

                                return sectionOrder
                                    .map(key => navItems[key])
                                    .filter(tab => tab && tab.condition)
                                    .map((tab, index) => (
                                        <button
                                            key={tab.id}
                                            onClick={() => {
                                                setIsNavOpen(false);
                                                const element = document.getElementById(tab.id);
                                                if (element) {
                                                    setTimeout(() => {
                                                        element.scrollIntoView({ behavior: "smooth", block: "start" });
                                                    }, 100);
                                                }
                                            }}
                                            className={`group relative flex flex-col items-center justify-center p-6 md:p-8 gap-4 bg-cyan-900/10 hover:bg-cyan-500/10 border border-cyan-500/20 rounded-3xl transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(6,182,212,0.2)] hover:border-cyan-500/40
                            ${isNavOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}
                          `}
                                            style={{ transitionDelay: `${index * 50}ms` }}
                                        >
                                            <span className="text-4xl md:text-5xl group-hover:scale-110 transition-transform duration-300 drop-shadow-[0_0_10px_rgba(6,182,212,0.5)]">{tab.icon}</span>
                                            <span className="text-base md:text-lg font-medium text-cyan-100/80 group-hover:text-cyan-50 transition-colors">{tab.label}</span>
                                        </button>
                                    ));
                            })()}
                        </div>
                    </div>
                </div>

                {/* Main Interface */}
                <main className="grid lg:grid-cols-12 gap-8">
                    {/* Left Column: Profile */}
                    <div className="lg:col-span-4 space-y-8">
                        <div className="relative group">
                            <div className="absolute inset-0 bg-gradient-to-b from-cyan-500 to-purple-600 rounded-full blur opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
                            <div className="relative w-48 h-48 md:w-64 md:h-64 mx-auto rounded-full overflow-hidden border-4 border-cyan-500/30 shadow-[0_0_30px_rgba(34,211,238,0.2)]">
                                <Image priority loading="eager"
                                    src={userDetails?.urlimage}
                                    alt={userDetails?.fullname || "Profile"}
                                    width={500}
                                    height={500}
                                    className="w-full h-full object-cover object-[50%_20%] relative z-10 rounded-2xl opacity-90 group-hover:opacity-100 transition-opacity"
                                />
                                {/* Scanline effect */}
                                <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px] pointer-events-none opacity-30"></div>
                            </div>
                        </div>

                        <div className={`text-center ${userDetails?.displayLanguage === 'ar' ? 'lg:text-right' : 'lg:text-left'}`}>
                            <h1 className="text-3xl md:text-5xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">
                                {userDetails?.fullname}
                            </h1>
                            <p className="text-lg md:text-xl text-cyan-200/80 font-light tracking-wide mb-6 inline-flex items-center justify-center lg:justify-start gap-2">
                                <span className="w-2 h-2 rounded-full bg-cyan-400 shrink-0" />
                                <span>{userDetails?.category}</span>
                            </p>

                            <div className="p-6 border border-cyan-500/20 bg-cyan-950/20 rounded-lg backdrop-blur-sm relative overflow-hidden">
                                <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-cyan-500"></div>
                                <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-cyan-500"></div>
                                <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-cyan-500"></div>
                                <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-cyan-500"></div>
                                <p className="text-cyan-100/80 leading-relaxed text-sm">
                                    {userDetails?.about}
                                </p>
                            </div>

                            {(userDetails?.email) && (
                                <div className="p-4 mt-2 border border-cyan-500/20 bg-cyan-950/20 rounded-lg backdrop-blur-sm relative overflow-hidden">
                                    <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-cyan-500"></div>
                                    <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-cyan-500"></div>
                                    <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-cyan-500"></div>
                                    <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-cyan-500"></div>
                                    <p className="text-xs text-cyan-500 uppercase tracking-widest mb-1"> EMAIL</p>
                                    <a
                                        href={`mailto:${userDetails.email}`}
                                        className="text-cyan-100 hover:text-cyan-400 transition-colors text-sm break-all"
                                    >
                                        {userDetails.email}
                                    </a>
                                </div>
                            )}

                            {userDetails?.phoneNumber && (
                                <div className="p-4 mt-2 border border-cyan-500/20 bg-cyan-950/20 rounded-lg backdrop-blur-sm relative overflow-hidden">
                                    <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-cyan-500"></div>
                                    <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-cyan-500"></div>
                                    <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-cyan-500"></div>
                                    <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-cyan-500"></div>
                                    <p className="text-xs text-cyan-500 uppercase tracking-widest mb-1"> PHONE</p>
                                    <a
                                        href={`tel:${userDetails.phoneNumber}`}
                                        className="text-cyan-100 hover:text-cyan-400 transition-colors text-sm"
                                    >
                                        {userDetails.phoneNumber}
                                    </a>
                                </div>
                            )}

                            {userDetails?.location && (
                                <div className="p-4 mt-2 border border-cyan-500/20 bg-cyan-950/20 rounded-lg backdrop-blur-sm relative overflow-hidden">
                                    <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-cyan-500"></div>
                                    <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-cyan-500"></div>
                                    <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-cyan-500"></div>
                                    <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-cyan-500"></div>
                                    <p className="text-xs text-cyan-500 uppercase tracking-widest mb-1"> {content?.location || "LOCATION"}</p>
                                    <p className="text-cyan-100 text-sm">{userDetails.location}</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right Column: Data Modules */}
                    <div className="lg:col-span-8 space-y-8">

                        {/* Dynamic Section Rendering */}
                        {(() => {
                            const sectionOrder = userDetails.sectionOrder && userDetails.sectionOrder.length > 0
                                ? userDetails.sectionOrder
                                : ["services", "experience", "skills", "projects", "education", "certificates", "languages"];

                            const sectionContent = {
                                services: userDetails.services && userDetails.services.length > 0 && (
                                    <section key="services" id="services" className="mb-20 scroll-mt-24">
                                        <h3 className="text-cyan-400 text-sm uppercase tracking-widest mb-4 flex items-center gap-2">
                                            <span className="w-8 h-[1px] bg-cyan-500"></span>
                                            {content?.services}
                                        </h3>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                                            {userDetails.services.map((service, i) => (
                                                <div key={i} className="bg-cyan-950/30 border border-cyan-500/20 p-4 hover:bg-cyan-500/10 transition-colors group cursor-crosshair">
                                                    <Layers className="text-cyan-600 mb-2 group-hover:text-cyan-400 transition-colors" size={20} />
                                                    <p className="text-cyan-100 font-bold text-sm">{service}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </section>
                                ),
                                experience: userDetails.experience && userDetails.experience.length > 0 && (
                                    <section key="experience" id="experience" className="mb-20 scroll-mt-24">
                                        <h2 className="text-cyan-400 text-sm uppercase tracking-widest mb-4 flex items-center gap-2">
                                            <span className="w-8 h-[1px] bg-cyan-500"></span> {content?.workExperience}
                                        </h2>
                                        <div className="space-y-4">
                                            {userDetails.experience.map((exp, i) => (
                                                <div key={i} className={`${userDetails.displayLanguage === "ar" ? "border-r pr-6" : "border-l pl-6"} relative   border-cyan-500/30 pb-4 last:pb-0`}>
                                                    {userDetails.displayLanguage === "ar" ? (
                                                        <div className="absolute -right-[5px] top-1 w-2.5 h-2.5 bg-black border border-cyan-500 rounded-full"></div>
                                                    ) : (
                                                        <div className="absolute -left-[5px] top-1 w-2.5 h-2.5 bg-black border border-cyan-500 rounded-full"></div>
                                                    )}
                                                    <div className="flex flex-col sm:flex-row justify-between items-start mb-1 gap-1">
                                                        <h4 className="text-lg font-bold text-white">{exp.role}</h4>
                                                        <span className={`${userDetails.displayLanguage === "ar" ? "flex gap-1" : "flex flex-row-reverse gap-1"} text-xs text-cyan-400 border border-cyan-500/30 px-2 py-0.5 rounded bg-cyan-950/30 whitespace-nowrap`}>
                                                            <span>{exp.startDate}</span><span>-</span><span>{exp.endDate}</span>
                                                        </span>
                                                    </div>
                                                    <p className="text-purple-300 text-sm mb-2">{exp.company}</p>
                                                    <p className="text-cyan-100/60 text-sm whitespace-pre-wrap break-words">{exp.description}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </section>
                                ),
                                skills: userDetails.skills && userDetails.skills.length > 0 && (
                                    <section key="skills" id="skills" className="mb-20 scroll-mt-24">
                                        <h2 className="text-cyan-400 text-sm uppercase tracking-widest mb-4 flex items-center gap-2">
                                            <span className="w-8 h-[1px] bg-cyan-500"></span> {content?.skills}
                                        </h2>
                                        <div className="flex flex-wrap gap-2">
                                            {userDetails.skills.map((skill, i) => (
                                                <div key={i} className="px-3 py-1 bg-cyan-950/40 border border-cyan-500/30 text-cyan-100 text-sm hover:bg-cyan-500 hover:text-black transition-all cursor-default clip-path-slant">
                                                    {skill}
                                                </div>
                                            ))}
                                        </div>
                                    </section>
                                ),
                                projects: userDetails.projects && userDetails.projects.length > 0 && (
                                    <section key="projects" id="projects" className="mb-20 scroll-mt-24">
                                        <h2 className="text-cyan-400 text-sm uppercase tracking-widest mb-4 flex items-center gap-2">
                                            <span className="w-8 h-[1px] bg-cyan-500"></span> {content?.projects}
                                        </h2>
                                        <div className="grid gap-4">
                                            {userDetails.projects.map((project, i) => {
                                                const isExpanded = expandedProjects[i];
                                                const shouldTruncate = project.description && project.description.length > 150; // Threshold for showing button

                                                return (
                                                    <div key={i} className="flex flex-col sm:flex-row gap-4 bg-black/40 border border-cyan-500/20 p-4 hover:border-cyan-500/50 transition-all group">
                                                        {project.image && (
                                                            <div className="w-full sm:w-44 aspect-video bg-black/40 flex-shrink-0 overflow-hidden border border-cyan-500/20 flex items-center justify-center p-1">
                                                                <Image width={720} height={450}
                                                                    src={project.image}
                                                                    alt={project.title || "Project Image"}
                                                                    onClick={() => setSelectedImage(project.image)}
                                                                    className="w-full h-full object-contain transform group-hover:scale-[1.02] transition-transform duration-300 cursor-pointer"
                                                                />
                                                            </div>
                                                        )}
                                                        <div className="flex-1">
                                                            <div className="flex justify-between items-start">
                                                                <h4 className="font-bold text-cyan-50 text-lg group-hover:text-cyan-400 transition-colors">{project.title}</h4>
                                                                {project.link && (
                                                                    <a
                                                                        href={project.link}
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                        className="flex items-center gap-1 text-cyan-400 hover:text-white hover:underline transition-colors text-sm whitespace-nowrap"
                                                                    >
                                                                        {content?.viewProject}
                                                                        <ArrowUpRight size={16} />
                                                                    </a>
                                                                )}
                                                            </div>
                                                            <div className="relative">
                                                                <p className={`text-sm text-cyan-100/60 mt-1 whitespace-pre-wrap break-words ${isExpanded ? '' : 'line-clamp-2'}`}>
                                                                    {project.description}
                                                                </p>
                                                                {shouldTruncate && (
                                                                    <button
                                                                        onClick={(e) => {
                                                                            e.stopPropagation();
                                                                            toggleProject(i);
                                                                        }}
                                                                        className="flex items-center gap-1 text-cyan-400 text-xs mt-2 hover:text-cyan-300 font-medium transition-colors cursor-pointer"
                                                                    >
                                                                        {isExpanded ? (
                                                                            <>
                                                                                {content?.readLess} <ChevronUp size={14} />
                                                                            </>
                                                                        ) : (
                                                                            <>
                                                                                {content?.readMore} <ChevronDown size={14} />
                                                                            </>
                                                                        )}
                                                                    </button>
                                                                )}
                                                            </div>
                                                            <div className="flex gap-2 mt-3 flex-wrap">
                                                                {project.technologies?.map((tech, j) => (
                                                                    <span key={j} className="text-[10px] uppercase text-cyan-300 bg-cyan-900/30 px-2 py-1 border border-cyan-500/20">
                                                                        {tech}
                                                                    </span>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </section>
                                ),
                                education: userDetails.education && userDetails.education.length > 0 && (
                                    <section key="education" id="education" className="mb-20 scroll-mt-24">
                                        <h2 className="text-cyan-400 text-sm uppercase tracking-widest mb-4 flex items-center gap-2">
                                            <span className="w-8 h-[1px] bg-cyan-500"></span> {content?.education}
                                        </h2>
                                        <div className="space-y-4">
                                            {userDetails.education.map((edu, i) => (
                                                <div key={i} className={`${userDetails.displayLanguage === "ar" ? "border-r pr-6" : "border-l pl-6"} relative   border-cyan-500/30 pb-4 last:pb-0`}>
                                                    {userDetails.displayLanguage === "ar" ? (
                                                        <div className="absolute -right-[5px] top-1 w-2.5 h-2.5 bg-black border border-cyan-500 rounded-full"></div>
                                                    ) : (
                                                        <div className="absolute -left-[5px] top-1 w-2.5 h-2.5 bg-black border border-cyan-500 rounded-full"></div>
                                                    )}
                                                    <div className="flex flex-col sm:flex-row justify-between items-start mb-1 gap-1">
                                                        <h4 className="text-lg font-bold text-white">{edu.school}</h4>
                                                        <span className="text-xs text-cyan-400 border border-cyan-500/30 px-2 py-0.5 rounded bg-cyan-950/30 whitespace-nowrap">
                                                            <span className="inline-flex items-center gap-1"><span>{edu.startYear}</span><span>-</span><span>{edu.endYear}</span></span>
                                                        </span>
                                                    </div>
                                                    <p className="text-purple-300 text-sm mb-2">{edu.degree}: {edu.field}</p>
                                                    <p className="text-cyan-100/60 text-sm">{edu.description}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </section>
                                ),
                                certificates: userDetails.certificates && userDetails.certificates.length > 0 && (
                                    <section key="certificates" id="certificates" className="mb-20 scroll-mt-24">
                                        <h2 className="text-cyan-400 text-sm uppercase tracking-widest mb-4 flex items-center gap-2">
                                            <span className="w-8 h-[1px] bg-cyan-500"></span> {content?.certificates || "Certificates"}
                                        </h2>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {userDetails.certificates.map((cert, i) => (
                                                <div key={i} className="group relative p-4 bg-cyan-950/30 border border-cyan-500/30 hover:bg-cyan-500/10 transition-all">
                                                    {/* Corner Accents */}
                                                    <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-cyan-500"></div>
                                                    <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-cyan-500"></div>
                                                    <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-cyan-500"></div>
                                                    <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-cyan-500"></div>

                                                    {cert.cfimage && (
                                                        <div className="relative h-48 w-full bg-black/50 overflow-hidden cursor-pointer border border-cyan-500/20 mb-4" onClick={() => setSelectedImage(cert.cfimage)}>
                                                            <Image
                                                                src={cert.cfimage}
                                                                alt={cert.description || "Certificate"}
                                                                fill
                                                                className="object-contain p-2 hover:scale-105 transition-transform duration-500 hover:opacity-100 opacity-80"
                                                            />
                                                        </div>
                                                    )}

                                                    {cert.description && (
                                                        <div className="text-cyan-100/80 text-sm break-all leading-relaxed">
                                                            <span className="text-cyan-500 mr-2">{">"}</span>
                                                            {cert.description}
                                                        </div>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </section>
                                ),
                                languages: userDetails.languages && userDetails.languages.length > 0 && (
                                    <section key="languages" id="languages" className="mb-20 scroll-mt-24">
                                        <h2 className="text-cyan-400 text-sm uppercase tracking-widest mb-4 flex items-center gap-2">
                                            <span className="w-8 h-[1px] bg-cyan-500"></span> {content?.languages}
                                        </h2>
                                        <div className="flex flex-wrap gap-2">
                                            {userDetails.languages.map((lang, i) => (
                                                <div key={i} className="px-3 py-1 bg-cyan-950/40 border border-cyan-500/30 text-cyan-100 text-sm hover:bg-cyan-500 hover:text-black transition-all cursor-default clip-path-slant">
                                                    {lang}
                                                </div>
                                            ))}
                                        </div>
                                    </section>
                                )
                            };

                            return sectionOrder.map(item => sectionContent[item]);
                        })()}

                        {/* Socials Module */}
                        {userDetails.socials && Object.values(userDetails.socials).some(url => url) && (
                            <section>
                                <h3 className="text-cyan-400 text-sm uppercase tracking-widest mb-4 flex items-center gap-2">
                                    <span className="w-8 h-[1px] bg-cyan-500"></span>
                                    {content?.followMe}
                                </h3>
                                <div className="flex flex-wrap gap-4">
                                    {[
                                        { name: "linkedin", url: userDetails.socials.linkedin, icon: "/icons/linkedin.svg" },
                                        { name: "github", url: userDetails.socials.github, icon: "/icons/github.svg" },
                                        { name: "facebook", url: userDetails.socials.facebook, icon: "/icons/facebook.svg" },
                                        { name: "whatsapp", url: userDetails.socials.whatsapp, icon: "/icons/whatsapp.svg" },
                                        { name: "tiktok", url: userDetails.socials.tiktok, icon: "/icons/tiktok.svg" },
                                        { name: "reddit", url: userDetails.socials.reddit, icon: "/icons/reddit.svg" },
                                        { name: "twitch", url: userDetails.socials.twitch, icon: "/icons/twitch.svg" },
                                        { name: "instagram", url: userDetails.socials.instagram, icon: "/icons/instagram.svg" },
                                        { name: "snapchat", url: userDetails.socials.snapchat, icon: "/icons/snapchat.svg" },
                                        { name: "twitter", url: userDetails.socials.twitter, icon: "/icons/twitter.svg" },
                                        { name: "youtube", url: userDetails.socials.youtube, icon: "/icons/youtube.svg" },
                                        { name: "telegram", url: userDetails.socials.telegram, icon: "/icons/telegram.svg" },
                                    ]
                                        .filter((item) => item.url)
                                        .map((item, i) => (
                                            <a
                                                key={i}
                                                href={item.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="group relative p-3 bg-cyan-950/30 border border-cyan-500/30 rounded-lg hover:bg-cyan-500/20 hover:border-cyan-500/60 transition-all duration-300 overflow-hidden"
                                            >
                                                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/10 to-cyan-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                                <Image width={500} height={500} src={item.icon} alt={item.name} className="w-6 h-6 relative z-10 opacity-70 group-hover:opacity-100 transition-opacity" />
                                            </a>
                                        ))}
                                </div>
                            </section>
                        )}
                    </div>
                </main>

                <footer className="mt-20 border-t border-cyan-900/30 pt-8 text-center text-cyan-800 text-xs uppercase tracking-widest">
                    <p>End of Transmission /// © {new Date().getFullYear()} {userDetails?.fullname} ©</p>
                </footer>

            </div>

            <style jsx>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.2; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        .animate-twinkle {
          animation-name: twinkle;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
        }
        .animate-pulse-slow {
          animation: pulse 8s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        .clip-path-slant {
           clip-path: polygon(10% 0, 100% 0, 100% 70%, 90% 100%, 0 100%, 0 30%);
        }
      `}</style>
            {/* Scroll To Top Button */}
            <button
                onClick={scrollToTop}
                className={`fixed bottom-8 right-8 z-40 p-3 bg-cyan-500/10 backdrop-blur-md border border-cyan-500/20 text-cyan-400 rounded-full shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:bg-cyan-500/20 hover:scale-110 transition-all duration-300 group ${showScrollTop ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'}`}
            >
                <ArrowUp size={24} />
            </button>
        </div>
    )
}
