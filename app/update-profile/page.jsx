"use client";
import { useContext, useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { MyContext } from "../context/context";
import MagicalLoader from "../components/MagicalLoader";
import Header from "../components/LandingPage/header";
import Userinfo from "./components/Userinfo";
import About from "./components/About";
import Services from "./components/Services";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Languages from "./components/Languages";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Socials from "./components/Socials";
import Theme from "./components/Theme";
import DisplayLanguage from "./components/DisplayLanguage";
import Certificates from "./components/Certificates";
import SectionOrdering from "./components/SectionOrdering";
import { getTranslation } from "../translations/update-profile";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  FileText,
  FolderOpen,
  Globe,
  GraduationCap,
  Languages as LanguagesIcon,
  Layers,
  Layout,
  LayoutList,
  Link as LinkIcon,
  User,
  Wrench,
} from "../components/lucide-react";

const DEFAULT_AVATAR =
  "https://res.cloudinary.com/dssrnghtr/image/upload/v1761258566/dgmlr4uuim5swutkp6a8.png";

export default function UpdateProfilePage() {
  const router = useRouter();
  const { data, setData, loadingAll, authInitialized } = useContext(MyContext);
  const [activeTab, setActiveTab] = useState("profileInfo");
  const [dictionary, setDictionary] = useState(null);
  const [copied, setCopied] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const editorTopRef = useRef(null);

  const user = data?.user;
  const lang = user?.displayLanguage || "en";
  const isAr = lang === "ar";

  useEffect(() => {
    if (authInitialized && !user) {
      router.replace("/auth/login");
    }
  }, [authInitialized, user, router]);

  useEffect(() => {
    const loadTranslation = async () => {
      const dict = await getTranslation(lang);
      setDictionary(dict);
    };
    loadTranslation();
  }, [lang]);

  useEffect(() => {
    const savedTab = localStorage.getItem("activeTab");
    if (savedTab && savedTab !== "bgcolor") {
      setActiveTab(savedTab);
    }
  }, []);

  if (loadingAll || !user || !dictionary) {
    return <MagicalLoader />;
  }

  const hasSocials =
    user.socials &&
    Object.values(user.socials).some(
      (v) => typeof v === "string" && v.trim() !== ""
    );

  const dash = dictionary?.dashboard || {};

  const groups = [
    {
      id: "profile",
      title: dash.groupProfile || "Profile",
      items: [
        {
          id: "profileInfo",
          label: dictionary?.sideTabs?.profileInfo || "Profile Info",
          icon: User,
          component: Userinfo,
          content: dictionary?.userInfo,
          completed: Boolean(user.fullname?.trim() && user.category?.trim()),
          trackCompletion: true,
        },
        {
          id: "theme",
          label: dictionary?.sideTabs?.theme || "Theme",
          icon: Layout,
          component: Theme,
          content: dictionary?.theme,
          completed: Boolean(user.theme),
          trackCompletion: false,
        },
        {
          id: "sectionOrdering",
          label: dictionary?.sideTabs?.sectionOrdering || "Arrangement",
          icon: LayoutList,
          component: SectionOrdering,
          content: { ...dictionary?.sectionOrdering, tabs: dictionary?.tabs },
          completed: (user.sectionOrder?.length || 0) > 0,
          trackCompletion: false,
        },
        {
          id: "displayLanguage",
          label: dictionary?.sideTabs?.displayLanguage || "Display Lang",
          icon: Globe,
          component: DisplayLanguage,
          content: dictionary?.displayLanguage,
          completed: Boolean(user.displayLanguage),
          trackCompletion: false,
        },
      ],
    },
    {
      id: "content",
      title: dash.groupContent || "Portfolio Content",
      items: [
        {
          id: "about",
          label: dictionary?.sideTabs?.about || "About",
          icon: FileText,
          component: About,
          content: dictionary?.about,
          completed: Boolean(user.about?.trim()),
          trackCompletion: true,
        },
        {
          id: "socials",
          label: dictionary?.sideTabs?.socials || "Socials",
          icon: LinkIcon,
          component: Socials,
          content: dictionary?.socials,
          completed: Boolean(hasSocials),
          trackCompletion: true,
        },
        {
          id: "experience",
          label: dictionary?.sideTabs?.experience || "Experience",
          icon: Briefcase,
          component: Experience,
          content: dictionary?.experience,
          completed: (user.experience?.length || 0) > 0,
          trackCompletion: true,
        },
        {
          id: "projects",
          label: dictionary?.sideTabs?.projects || "Projects",
          icon: FolderOpen,
          component: Projects,
          content: dictionary?.projects,
          completed: (user.projects?.length || 0) > 0,
          trackCompletion: true,
        },
        {
          id: "education",
          label: dictionary?.sideTabs?.education || "Education",
          icon: GraduationCap,
          component: Education,
          content: dictionary?.education,
          completed: (user.education?.length || 0) > 0,
          trackCompletion: true,
        },
        {
          id: "skills",
          label: dictionary?.sideTabs?.skills || "Skills",
          icon: Wrench,
          component: Skills,
          content: dictionary?.skills,
          completed: (user.skills?.length || 0) > 0,
          trackCompletion: true,
        },
        {
          id: "services",
          label: dictionary?.sideTabs?.services || "Services",
          icon: Layers,
          component: Services,
          content: dictionary?.services,
          completed: (user.services?.length || 0) > 0,
          trackCompletion: true,
        },
        {
          id: "certificates",
          label: dictionary?.sideTabs?.certificates || "Certificates",
          icon: Award,
          component: Certificates,
          content: dictionary?.certificates,
          completed: (user.certificates?.length || 0) > 0,
          trackCompletion: false,
        },
        {
          id: "languages",
          label: dictionary?.sideTabs?.languages || "Languages",
          icon: LanguagesIcon,
          component: Languages,
          content: dictionary?.languages,
          completed: (user.languages?.length || 0) > 0,
          trackCompletion: true,
        },
      ],
    },
  ];

  const allTabs = groups.flatMap((g) => g.items);
  const currentTabIndex = Math.max(
    0,
    allTabs.findIndex((t) => t.id === activeTab)
  );
  const currentTab = allTabs[currentTabIndex] || allTabs[0];
  const currentGroup =
    groups.find((g) => g.items.some((item) => item.id === currentTab.id)) ||
    groups[0];
  const CurrentIcon = currentTab?.icon;
  const CurrentComponent = currentTab?.component;
  const prevTab = currentTabIndex > 0 ? allTabs[currentTabIndex - 1] : null;
  const nextTab =
    currentTabIndex < allTabs.length - 1 ? allTabs[currentTabIndex + 1] : null;

  const trackedTabs = allTabs.filter((t) => t.trackCompletion);
  const completedCount = trackedTabs.filter((t) => t.completed).length;

  const displayHost = user.username
    ? `${user.username}.mylio.site`
    : "mylio.site";
  const portfolioUrl = `https://${displayHost}`;
  const localPortfolioPath = user.username ? `/dp/${user.username}` : "/";

  const selectTab = (id, scrollToTop = false) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    localStorage.setItem("activeTab", id);
    if (scrollToTop && editorTopRef.current) {
      editorTopRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(portfolioUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section className="min-h-screen bg-[#F9FAFB] text-zinc-900 flex flex-col">
      <Header lang={lang} />

      {/* Quiet Workspace Header Strip */}
      <div
        dir={isAr ? "rtl" : "ltr"}
        className="bg-white border-b border-zinc-200/80"
      >
        <div className="w-full max-w-7xl mx-auto px-3.5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => selectTab("profileInfo")}
              className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden border border-zinc-200 shrink-0 bg-zinc-100 cursor-pointer"
            >
              <Image
                src={user.urlimage || DEFAULT_AVATAR}
                alt={user.fullname || user.username || "Profile"}
                fill
                className="object-cover"
                unoptimized
              />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2 min-w-0">
                <h2 className="text-sm sm:text-base font-semibold text-zinc-900 truncate">
                  {user.fullname || user.username}
                </h2>
                <span className="hidden md:inline-flex items-center text-[11px] font-medium text-zinc-500 bg-zinc-100 px-2 py-0.5 rounded-md tabular-nums">
                  {completedCount}/{trackedTabs.length}
                </span>
              </div>
              <p
                dir="ltr"
                className={`text-xs text-zinc-500 truncate ${isAr ? "text-right" : "text-left"}`}
              >
                {displayHost}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopyUrl}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-white hover:bg-zinc-50 border border-zinc-200 text-zinc-700 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" strokeWidth={2} />
                  <span className="text-emerald-700">
                    {dash.copied || "Copied"}
                  </span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-zinc-500" strokeWidth={1.75} />
                  <span>{dash.copyLink || "Copy Link"}</span>
                </>
              )}
            </button>

            <a
              href={localPortfolioPath}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap"
            >
              <span>{dash.viewPortfolio || "View Portfolio"}</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} />
            </a>
          </div>
        </div>
      </div>

      {/* Backdrop when mobile section menu is open */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="lg:hidden fixed inset-0 bg-black/30 z-30"
        />
      )}

      {/* Mobile Sticky Section Switcher + Full Grouped Menu */}
      <div
        dir={isAr ? "rtl" : "ltr"}
        className="lg:hidden sticky top-0 z-40 bg-[#F9FAFB]/95 backdrop-blur-md border-b border-zinc-200/90"
      >
        <div className="px-3 py-2 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            className="flex-1 min-w-0 flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white border border-zinc-200 shadow-[0_1px_2px_rgba(0,0,0,0.03)] active:bg-zinc-50 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-7 h-7 rounded-lg bg-zinc-900 text-white flex items-center justify-center shrink-0">
                {CurrentIcon && <CurrentIcon className="w-3.5 h-3.5" strokeWidth={1.75} />}
              </span>
              <div className="min-w-0 text-start">
                <p className="text-[10px] font-medium text-zinc-400 leading-none mb-0.5 truncate">
                  {currentGroup?.title}
                </p>
                <p className="text-xs font-semibold text-zinc-900 leading-tight truncate">
                  {currentTab?.label}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <span className="text-[11px] font-medium text-zinc-500 bg-zinc-100 px-2 py-0.5 rounded-md tabular-nums">
                {currentTabIndex + 1}/{allTabs.length}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-zinc-500 transition-transform duration-200 ${
                  mobileMenuOpen ? "rotate-180" : ""
                }`}
                strokeWidth={2}
              />
            </div>
          </button>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              disabled={!prevTab}
              onClick={() => prevTab && selectTab(prevTab.id, true)}
              aria-label="Previous section"
              className="w-9 h-9 rounded-xl bg-white border border-zinc-200 text-zinc-700 disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center active:bg-zinc-100 transition-colors cursor-pointer"
            >
              {isAr ? (
                <ChevronRight className="w-4 h-4" strokeWidth={2} />
              ) : (
                <ChevronLeft className="w-4 h-4" strokeWidth={2} />
              )}
            </button>
            <button
              type="button"
              disabled={!nextTab}
              onClick={() => nextTab && selectTab(nextTab.id, true)}
              aria-label="Next section"
              className="w-9 h-9 rounded-xl bg-white border border-zinc-200 text-zinc-700 disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center active:bg-zinc-100 transition-colors cursor-pointer"
            >
              {isAr ? (
                <ChevronLeft className="w-4 h-4" strokeWidth={2} />
              ) : (
                <ChevronRight className="w-4 h-4" strokeWidth={2} />
              )}
            </button>
          </div>
        </div>

        {/* Grouped Dropdown Panel showing all 13 sections without horizontal scrolling */}
        {mobileMenuOpen && (
          <div className="absolute inset-x-0 top-full bg-white border-b border-zinc-200 shadow-2xl px-3 py-3.5 max-h-[72dvh] overflow-y-auto space-y-4">
            {groups.map((group) => (
              <div key={group.id}>
                <p className="px-1 mb-2 text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                  {group.title}
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  {group.items.map((tab) => {
                    const isActive = activeTab === tab.id;
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => selectTab(tab.id, true)}
                        className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-xs font-medium text-start transition-colors cursor-pointer ${
                          isActive
                            ? "bg-zinc-900 text-white"
                            : "bg-zinc-50 hover:bg-zinc-100 text-zinc-700 border border-zinc-200/70"
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <Icon
                            className={`w-3.5 h-3.5 shrink-0 ${
                              isActive ? "text-white" : "text-zinc-500"
                            }`}
                            strokeWidth={1.75}
                          />
                          <span className="truncate">{tab.label}</span>
                        </span>
                        {tab.trackCompletion && tab.completed && (
                          <span
                            className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                              isActive ? "bg-emerald-400" : "bg-emerald-500"
                            }`}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Main Studio Workspace */}
      <div
        dir={isAr ? "rtl" : "ltr"}
        ref={editorTopRef}
        className="flex-1 w-full max-w-7xl mx-auto px-3 sm:px-6 py-5 sm:py-8 scroll-mt-4"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Desktop Grouped Navigation */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-6">
            <nav className="space-y-6">
              {groups.map((group) => (
                <div key={group.id}>
                  <p className="px-3 mb-1.5 text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                    {group.title}
                  </p>
                  <div className="space-y-0.5">
                    {group.items.map((tab) => {
                      const isActive = activeTab === tab.id;
                      const Icon = tab.icon;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => selectTab(tab.id)}
                          className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-sm transition-colors text-start cursor-pointer ${
                            isActive
                              ? "bg-white text-zinc-900 font-medium shadow-[0_1px_2px_rgba(0,0,0,0.04)] ring-1 ring-zinc-200/90"
                              : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-200/50 font-normal"
                          }`}
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            <Icon
                              className={`w-4 h-4 shrink-0 ${
                                isActive ? "text-zinc-900" : "text-zinc-400"
                              }`}
                              strokeWidth={1.75}
                            />
                            <span className="truncate">{tab.label}</span>
                          </span>
                          {tab.trackCompletion && tab.completed && (
                            <span
                              className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                                isActive ? "bg-emerald-500" : "bg-emerald-500/70"
                              }`}
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </nav>
          </aside>

          {/* Main Editor Card */}
          <main className="lg:col-span-9 min-w-0">
            <div className="bg-white rounded-xl border border-zinc-200/90 shadow-[0_1px_2px_rgba(0,0,0,0.03)] p-4 sm:p-6 md:p-8">
              <div className="text-xs sm:text-base">
                {CurrentComponent && (
                  <CurrentComponent
                    data={data}
                    setData={setData}
                    content={currentTab?.content}
                  />
                )}
              </div>

              {/* Minimal Section Pagination */}
              <div className="flex items-center justify-between gap-3 pt-5 mt-8 border-t border-zinc-100">
                {prevTab ? (
                  <button
                    type="button"
                    onClick={() => selectTab(prevTab.id, true)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white hover:bg-zinc-50 text-zinc-600 hover:text-zinc-900 border border-zinc-200 text-xs sm:text-sm font-medium transition-colors max-w-[48%] cursor-pointer"
                  >
                    {isAr ? (
                      <ChevronRight className="w-4 h-4 shrink-0 text-zinc-400" strokeWidth={1.75} />
                    ) : (
                      <ChevronLeft className="w-4 h-4 shrink-0 text-zinc-400" strokeWidth={1.75} />
                    )}
                    <span className="truncate">{prevTab.label}</span>
                  </button>
                ) : (
                  <div />
                )}

                {nextTab && (
                  <button
                    type="button"
                    onClick={() => selectTab(nextTab.id, true)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white hover:bg-zinc-50 text-zinc-800 hover:text-zinc-950 border border-zinc-200 text-xs sm:text-sm font-medium transition-colors max-w-[48%] cursor-pointer"
                  >
                    <span className="truncate">{nextTab.label}</span>
                    {isAr ? (
                      <ChevronLeft className="w-4 h-4 shrink-0 text-zinc-400" strokeWidth={1.75} />
                    ) : (
                      <ChevronRight className="w-4 h-4 shrink-0 text-zinc-400" strokeWidth={1.75} />
                    )}
                  </button>
                )}
              </div>
            </div>
          </main>
        </div>
      </div>
    </section>
  );
}
