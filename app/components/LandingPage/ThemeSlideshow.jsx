"use client"
import { useState, useEffect, useLayoutEffect, useRef, useCallback } from "react"
import { ChevronLeft, ChevronRight, ExternalLink, Loader } from "../lucide-react"
import { getDemoPersona } from "../../data/demoPersonas"

// Exact real order of all 42 distinct portfolio theme families (#1 to #42 in Theme.jsx)
const SHOWCASE_THEMES = [
  1, 2, 4, 11, 14, 15, 16, 17, 19, 20,
  44, 48, 52, 56, 60, 64, 68, 72, 76, 80,
  161, 169, 177, 185, 193, 201, 209, 217, 225, 233,
  241, 249, 257, 265, 273, 281, 289, 297, 305, 313,
  321, 329,
]
const DESKTOP_WIDTH = 1280
const AUTO_ADVANCE_MS = 5500

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect

export default function ThemeSlideshow({ lang = "en" }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [progress, setProgress] = useState(0)
  const [box, setBox] = useState({ width: 0, height: 0 })

  const viewportRef = useRef(null)
  const iframeRef = useRef(null)
  const dotsRef = useRef(null)
  const dragStartXRef = useRef(null)
  const latestThemeRef = useRef(SHOWCASE_THEMES[0])
  const initialLangRef = useRef(lang)

  const currentThemeId = SHOWCASE_THEMES[currentIndex]
  const currentPersona = getDemoPersona(currentThemeId)
  const livePortfolioHref = `/dp/${currentPersona?.username || "adam-carter"}${
    currentIndex >= 20 ? `?theme=${currentThemeId}` : ""
  }`
  latestThemeRef.current = currentThemeId

  const postThemeToFrame = useCallback((themeId, nextLang) => {
    const win = iframeRef.current?.contentWindow
    if (!win) return
    win.postMessage(
      { type: "SET_THEME", themeId, lang: nextLang },
      window.location.origin
    )
  }, [])

  useIsomorphicLayoutEffect(() => {
    const el = viewportRef.current
    if (!el) return

    const measure = () => {
      const rect = el.getBoundingClientRect()
      if (rect.width > 0 && rect.height > 0) {
        setBox({ width: rect.width, height: rect.height })
      }
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Instant in-memory theme switch (zero iframe reloads, zero network delay)
  useEffect(() => {
    if (!isLoaded) return
    postThemeToFrame(currentThemeId, lang)
  }, [currentThemeId, lang, isLoaded, postThemeToFrame])

  // Keep active indicator centered inside the single-row dot strip on narrow screens
  useEffect(() => {
    const strip = dotsRef.current
    const track = strip?.firstElementChild
    if (!strip || !track) return
    const activeBtn = track.children[currentIndex]
    if (!activeBtn) return
    const targetLeft =
      activeBtn.offsetLeft - strip.clientWidth / 2 + activeBtn.clientWidth / 2
    strip.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" })
  }, [currentIndex])

  const goToSlide = useCallback((nextIdx) => {
    setCurrentIndex((curr) => {
      if (curr === nextIdx) return curr
      setProgress(0)
      return nextIdx
    })
  }, [])

  const nextSlide = useCallback(() => {
    goToSlide((currentIndex + 1) % SHOWCASE_THEMES.length)
  }, [currentIndex, goToSlide])

  const prevSlide = useCallback(() => {
    goToSlide((currentIndex - 1 + SHOWCASE_THEMES.length) % SHOWCASE_THEMES.length)
  }, [currentIndex, goToSlide])

  // Auto-advance timer & progress bar (pauses while hovering/interacting)
  useEffect(() => {
    if (isPaused || !isLoaded) return

    const stepMs = 50
    const increment = 100 / (AUTO_ADVANCE_MS / stepMs)
    const interval = setInterval(() => {
      setProgress((old) => {
        if (old + increment >= 100) {
          goToSlide((currentIndex + 1) % SHOWCASE_THEMES.length)
          return 0
        }
        return old + increment
      })
    }, stepMs)

    return () => clearInterval(interval)
  }, [isPaused, isLoaded, currentIndex, goToSlide])

  // Seamless tap (left/right) + swipe handler on invisible edge zones
  const handleZonePointerDown = (e) => {
    dragStartXRef.current = e.clientX
  }

  const handleZonePointerUp = (side) => (e) => {
    const startX = dragStartXRef.current
    dragStartXRef.current = null
    if (startX !== null) {
      const delta = startX - e.clientX
      if (Math.abs(delta) > 40) {
        if (delta > 0) nextSlide()
        else prevSlide()
        return
      }
    }
    if (side === "right") nextSlide()
    else prevSlide()
  }

  const scale = box.width > 0 ? box.width / DESKTOP_WIDTH : 0.45
  const iframeHeight = box.height > 0 ? Math.ceil(box.height / scale) : 920

  return (
    <div
      dir="ltr"
      className="group relative w-full min-w-0 max-w-full isolate rounded-xl overflow-hidden flex flex-col bg-neutral-950 border border-white/10 shadow-2xl ring-1 ring-white/5 [transform:translateZ(0)]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
    >
      {/* Browser Header Window */}
      <div className="relative flex items-center gap-2 md:gap-3 px-2.5 py-2 md:px-4 md:py-2.5 border-b border-white/10 bg-neutral-900 rounded-t-xl z-20 shrink-0 select-none">
        {/* Window Controls */}
        <div className="flex gap-1.5 shrink-0">
          <div className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-[#FF5F56]" />
          <div className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-[#FFBD2E]" />
          <div className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-[#27C93F]" />
        </div>

        {/* Address Bar (clickable to open live portfolio) */}
        <a
          href={livePortfolioHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 max-w-sm bg-neutral-800/70 hover:bg-neutral-800 rounded-md flex items-center gap-1.5 px-2.5 py-1 text-[10px] md:text-xs text-neutral-300 hover:text-white font-mono border border-white/5 hover:border-white/15 min-w-0 transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="opacity-60 shrink-0 w-3 h-3"
          >
            <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          <span className="truncate">https://{currentPersona?.username || "adam-carter"}.mylio.site</span>
        </a>

        {/* Clean Built-in Open Live + Prev / Counter / Next Controls in Browser Bar */}
        <div className="ml-auto flex items-center gap-1 shrink-0">
          <a
            href={livePortfolioHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open live portfolio"
            title={`https://${currentPersona?.username || "adam-carter"}.mylio.site`}
            className="w-6 h-6 rounded-md bg-white/5 hover:bg-white/15 text-neutral-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ExternalLink className="w-3.5 h-3.5 shrink-0" strokeWidth={2} />
          </a>
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous template"
            className="w-6 h-6 rounded-md bg-white/5 hover:bg-white/15 text-neutral-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" strokeWidth={2} />
          </button>
          <span className="text-[10px] md:text-[11px] font-mono text-neutral-400 tabular-nums px-1">
            {currentIndex + 1}/{SHOWCASE_THEMES.length}
          </span>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next template"
            className="w-6 h-6 rounded-md bg-white/5 hover:bg-white/15 text-neutral-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-3.5 h-3.5" strokeWidth={2} />
          </button>
        </div>

        {/* Progress Bar */}
        <div
          className="absolute bottom-0 left-0 h-[1.5px] bg-gradient-to-r from-cyan-400 to-purple-500 transition-all duration-75 ease-linear z-30 opacity-85"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Persistent Single-Iframe Real Portfolio Viewport (0ms template switching) */}
      <div
        ref={viewportRef}
        style={{ contain: "layout paint" }}
        className="relative w-full aspect-[4/3] min-h-[250px] overflow-hidden bg-[#081318]"
      >
        {!isLoaded && (
          <div className="absolute inset-0 flex items-center justify-center z-20 bg-[#081318]">
            <Loader className="w-6 h-6 animate-spin text-cyan-400" />
          </div>
        )}

        {box.width > 0 && (
          <div
            className={`absolute inset-0 overflow-hidden transition-opacity duration-300 ${
              isLoaded ? "opacity-100" : "opacity-0"
            }`}
          >
            <iframe
              ref={iframeRef}
              src={`/preview/${SHOWCASE_THEMES[0]}?lang=${encodeURIComponent(initialLangRef.current)}`}
              title="Live portfolio templates preview"
              onLoad={() => {
                setIsLoaded(true)
                postThemeToFrame(latestThemeRef.current, lang)
              }}
              style={{
                width: `${DESKTOP_WIDTH}px`,
                maxWidth: "none",
                height: `${iframeHeight}px`,
                transform: `scale(${scale})`,
                transformOrigin: "top left",
                border: 0,
              }}
              className="block bg-transparent"
            />
          </div>
        )}

        {/* Invisible Left & Right Click/Swipe Zones (Zero visible floating buttons) */}
        <div
          onPointerDown={handleZonePointerDown}
          onPointerUp={handleZonePointerUp("left")}
          aria-label="Previous template"
          className="absolute left-0 inset-y-0 w-[26%] z-20 cursor-pointer"
        />
        <div
          onPointerDown={handleZonePointerDown}
          onPointerUp={handleZonePointerUp("right")}
          aria-label="Next template"
          className="absolute right-0 inset-y-0 w-[26%] z-20 cursor-pointer"
        />
      </div>

      {/* Clean Dedicated Single-Row Bottom Dots Bar */}
      <div className="px-3 py-2 bg-neutral-900 rounded-b-xl border-t border-white/10 shrink-0 select-none">
        <div
          ref={dotsRef}
          className="overflow-x-auto scrollbar-none py-0.5"
        >
          <div className="flex items-center gap-1 w-max mx-auto">
            {SHOWCASE_THEMES.map((themeId, index) => (
              <button
                key={themeId}
                type="button"
                onClick={() => goToSlide(index)}
                className={`h-1.5 rounded-full shrink-0 transition-all duration-300 cursor-pointer ${
                  index === currentIndex
                    ? "bg-cyan-400 w-4 sm:w-5"
                    : "bg-white/25 w-1.5 hover:bg-white/50"
                }`}
                aria-label={`View template ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
