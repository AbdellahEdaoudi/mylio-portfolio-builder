import { ArrowRight, FileDown, Zap, Share2, SquareMousePointer, QrCode, Layout, Check } from "../lucide-react"
import Image from "next/image"
import ThemeSlideshow from "./ThemeSlideshow"
import Navbar from "./Navbar"
import AuthButtons from "./AuthButtons"
import Link from "next/link"
import LanguageSwitcher from "./LanguageSwitcher"
import { getTranslation } from "../../translations/landing-page"

export default async function LandingPage({ lang }) {
  const PORTFOLIO = `https://adam-carter.mylio.site`
  const dictionary = await getTranslation(lang || 'en');

  const featuresList = [
    { icon: Layout },
    { icon: SquareMousePointer },
    { icon: FileDown },
    { icon: QrCode },
    { icon: Share2 },
    { icon: Zap },
  ]

  const featuresItems = dictionary?.features?.items || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-black text-white overflow-x-clip">
      {/* Animated Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0  opacity-5" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-pink-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
        <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000" />
      </div>

      {/* Navigation */}
      <Navbar>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 sm:py-5 flex justify-between items-center gap-2 relative">
          <Link href={"/"} className="shrink-0">
            <div className="flex items-center gap-2 text-lg sm:text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent cursor-pointer whitespace-nowrap">
              <Image src={"/Logowbg.png"} width={160} height={120} className="h-8 sm:h-11 md:h-12 w-auto object-contain drop-shadow-[0_0_12px_rgba(6,182,212,0.4)]" alt="myliosite - Personal Portfolio Builder" priority />
              <span>{lang === "ar" ? "ميليوسيت" : "myliosite"}</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8 items-center">
            <Link href={"#Features"} className="hover:text-cyan-400 transition">
              {dictionary?.navbar?.features}
            </Link>
            <Link href={PORTFOLIO} target="_blank" className="hover:text-cyan-400 transition">
              {dictionary?.navbar?.showcase}
            </Link>
            <Link href={"#pricing"} className="hover:text-cyan-400 transition">
              {dictionary?.navbar?.pricing}
            </Link>
          </div>

          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <LanguageSwitcher />
            <AuthButtons content={dictionary?.navbar?.auth} />
          </div>
        </div>
      </Navbar>
      {/* Hero Section */}
      <section className="relative min-h-[calc(100svh-1rem)] flex items-center pt-20 sm:pt-24 pb-10 md:pb-12 md:mx-5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="space-y-6 min-w-0">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.6rem] xl:text-[4rem] font-extrabold leading-[1.1] tracking-tight">
                <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  {dictionary?.hero?.title_part1}
                </span>
                <br />
                <span className="text-white">{dictionary?.hero?.title_part2}</span>
              </h1>
              <p className="text-base sm:text-lg lg:text-[1.15rem] text-slate-300 leading-relaxed max-w-xl">
                {dictionary?.hero?.description}
              </p>

              {/* Transparent Pricing Clarity Strip: Free Trial + $19 One-Time */}
              <div className="pt-1">
                <Link
                  href="#pricing"
                  className="inline-flex flex-wrap items-center gap-2.5 sm:gap-3 px-4 py-2.5 rounded-2xl bg-white/[0.06] border border-cyan-400/40 hover:border-cyan-400/80 backdrop-blur-md shadow-[0_0_25px_rgba(34,211,238,0.12)] transition-all duration-200 max-w-full"
                >
                  <span className="inline-flex items-center whitespace-nowrap text-xs sm:text-sm bg-gradient-to-r from-cyan-400 to-purple-500 text-black rounded-full px-3.5 py-1 font-bold">
                    {dictionary?.hero?.free_trial}
                  </span>
                  <span className="text-sm sm:text-base font-semibold text-white">
                    {dictionary?.hero?.lifetime_offer || "Then $19 one-time • No subscription"}
                  </span>
                </Link>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3.5 sm:gap-4 pt-1">
              <Link href={"/update-profile"} className="px-7 py-3.5 md:px-8 md:py-4 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full font-bold text-slate-950 hover:shadow-lg hover:shadow-purple-500/50 transition flex items-center justify-center gap-2 text-sm sm:text-base">
                {dictionary?.hero?.start_building} <ArrowRight className={`w-4 h-4 md:w-5 md:h-5 ${lang === "ar" ? "rotate-180" : ""}`} />
              </Link>
              <Link href={PORTFOLIO} target="_blank" className="px-7 py-3.5 md:px-8 md:py-4 border border-purple-500/50 rounded-full font-semibold hover:bg-purple-500/15 transition text-center text-sm sm:text-base">
                {dictionary?.hero?.watch_demo}
              </Link>
            </div>
          </div>
          <div className="min-w-0 w-full">
            <ThemeSlideshow lang={lang || "en"} />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="Features" className="px-6 pt-8 pb-8 md:py-12 border-t border-purple-500/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">{dictionary?.features?.title}</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              {dictionary?.features?.subtitle}
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {Array.isArray(featuresItems) && featuresItems.map((feature, i) => {
              const Icon = featuresList[i]?.icon || Layout;
              return (
                <div
                  key={i}
                  className={`p-8 rounded-2xl border transition-all duration-300 cursor-pointer 
                     hover:bg-purple-500/20 hover:border-purple-400 hover:shadow-lg hover:shadow-purple-500/20"
                     bg-slate-800/50 border-purple-500/20 
                `}>
                  <Icon className="w-12 h-12 text-cyan-400 mb-4" />
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-gray-400" dangerouslySetInnerHTML={{ __html: feature.description }} />
                </div>
              )
            })}
          </div>
        </div>
      </section>
      {/* Pricing / Offers Section */}
      <section id="pricing" className="px-6 py-20 border-t border-purple-500/20">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">{dictionary?.pricing?.title || "One Price. Lifetime Access."}</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              {dictionary?.pricing?.subtitle || "Get full access to your creative portfolio, forever. No subscriptions, no hidden fees."}
            </p>
          </div>

          {/* Pricing Card */}
          <div className="flex justify-center max-w-4xl mx-auto mt-8">
            <div className="relative w-full">
              {/* Badge */}
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20">
                <span className="bg-gradient-to-r from-amber-300 to-yellow-400 text-slate-950 px-4 py-1 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap shadow-md">
                  {dictionary?.pricing?.recommended || "Recommended"}
                </span>
              </div>

              <div className="rounded-3xl border border-white/15 bg-slate-950/75 backdrop-blur-xl shadow-2xl overflow-hidden">
                <div className="grid md:grid-cols-2 gap-0">
                  {/* Left: Price & CTA */}
                  <div className="p-8 pt-10 flex flex-col justify-center border-b md:border-b-0 md:border-e border-white/10">
                    <h3 className="text-2xl font-extrabold mb-2 text-white">
                      {dictionary?.pricing?.lifetime?.name || "Lifetime Portfolio"}
                    </h3>
                    <p className="text-slate-300 text-sm mb-6 leading-relaxed">
                      {dictionary?.pricing?.lifetime?.description || "Everything you need to showcase your work online."}
                    </p>

                    <div className="mb-8">
                      <div className="flex items-baseline gap-2.5">
                        <span className="text-5xl font-extrabold text-white tracking-tight">
                          {lang === "ar" ? "١٩$" : "$19"}
                        </span>
                        <span className="text-slate-400 text-sm font-medium">{dictionary?.pricing?.lifetime?.period || "one-time"}</span>
                      </div>
                    </div>

                    {/* CTA Button */}
                    <Link href="/payment" className="block w-full">
                      <button className="w-full py-3.5 px-6 rounded-2xl font-extrabold transition-all duration-300 flex items-center justify-center gap-2 bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-400 hover:from-amber-200 hover:via-yellow-300 hover:to-amber-300 text-slate-950 shadow-[0_10px_30px_-8px_rgba(251,191,36,0.45)] hover:shadow-[0_14px_34px_-6px_rgba(251,191,36,0.6)] cursor-pointer active:scale-[0.99]">
                        {dictionary?.pricing?.cta || "Start Building Your Portfolio"}
                        <ArrowRight className={`w-5 h-5 ${lang === "ar" ? "rotate-180" : ""}`} />
                      </button>
                    </Link>
                    <p className="text-xs text-slate-400 text-center mt-3.5">
                      {dictionary?.pricing?.noFees || "No subscription • No monthly fees • Yours forever"}
                    </p>
                  </div>

                  {/* Right: Features grid */}
                  <div className="p-8 pt-10 bg-white/[0.03] flex flex-col justify-center">
                    <p className="text-slate-300 text-xs font-semibold uppercase tracking-wider mb-4">
                      {dictionary?.pricing?.whatsIncluded || "What's included"}
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4">
                      {(dictionary?.pricing?.features || []).map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-slate-200 text-sm leading-snug">
                          <Check className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20 border-t border-purple-500/20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border border-purple-500/50 rounded-3xl md:p-12 p-6">
            <h2 className="text-2xl md:text-5xl font-bold mb-6">{dictionary?.cta?.title}</h2>
            <p className=" md:text-xl text-gray-300 mb-8">
              {dictionary?.cta?.subtitle}
            </p>
            <Link className="text-sm md:text-base" href={"/update-profile"}>
              <button
                className=" px-10 py-4 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition flex items-center gap-2 mx-auto">
                {dictionary?.cta?.button} <ArrowRight className={`w-5 h-5 ${lang === "ar" ? "rotate-180" : ""}`} />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-purple-500/20 px-6 py-12 text-gray-400 text-center">
        <p> © {new Date().getFullYear()} <span className="font-semibold">{lang === "ar" ? "ميليوسيت" : "myliosite"}</span>. {dictionary?.footer?.rights}</p>
      </footer>
    </div>
  )
}
