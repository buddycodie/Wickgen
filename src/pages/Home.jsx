import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Zap,
  BarChart3,
  Settings,
  Check,
  Sparkles,
} from "lucide-react";

import cosmicBg from "../assets/impact_cosmic.webp";
import wickyMeetImg from "../assets/wicky_meet.webp";
import wickyCtaImg from "../assets/wicky_cta.webp";
import meetWickyLogo from "../assets/meet_wicky_logo_2x.webp";
import webDevBanner from "../assets/web_dev_banner.webp";
import mobileDevBanner from "../assets/mobile_dev_banner.webp";
import managementSystemsBanner from "../assets/management_systems_banner.webp";
import saasDevBanner from "../assets/saas_dev_banner.webp";
import fitgencoreBgLogo from "../assets/fitgencore_bg_logo.webp";
import foxlineLogo from "../assets/brand_foxline_studios.webp";
import wickguardLogo from "../assets/wickguard_logo.webp";
import wickguardPlusLogo from "../assets/wickguard_plus_logo.webp";
import FitGenCoreInteractiveShowcase from "../components/FitGenCoreInteractiveShowcase";
import WickGenProtocolShowcase from "../components/WickGenProtocolShowcase";

const trustedBrands = [
  { id: 1, name: "FOXLINE STUDIOS", logo: foxlineLogo },
];

const warrantyPlans = [
  {
    id: "wickguard",
    name: "WickGuard",
    tier: "Limited-Time Warranty",
    summary:
      "Choose WickGuard for warranty protection over a limited period after delivery, keeping your product covered during the launch window.",
    logo: wickguardLogo,
    featured: false,
    features: [
      "Warranty coverage for a limited period",
      "Bug and issue fixes within the coverage window",
      "Support while your warranty period is active",
    ],
  },
  {
    id: "wickguard-plus",
    name: "WickGuard+",
    tier: "Lifetime Warranty",
    summary:
      "Choose WickGuard+ for lifetime warranty protection, ensuring your product stays covered and supported long after launch.",
    logo: wickguardPlusLogo,
    featured: true,
    features: [
      "Lifetime warranty coverage",
      "Ongoing bug and issue resolution",
      "Long-term support with no expiration window",
    ],
  },
];

const featuredServices = [
  {
    index: "01",
    heading: "Web Development",
    desc: "Modern websites engineered for speed, scalability, and real impact.",
    path: "/services/web-development",
    banner: webDevBanner,
    theme: "light",
    isCutout: true,
    ctaClass: "bg-black hover:bg-neutral-800 text-white",
  },
  {
    index: "02",
    heading: "Mobile App Development",
    desc: "Fluid iOS and Android experiences crafted for every pocket and screen.",
    path: "/services/mobile-development",
    banner: mobileDevBanner,
    theme: "dark",
    isCutout: true,
    ctaClass: "bg-white hover:bg-neutral-200 text-black",
    cutoutClass:
      "w-full max-w-[440px] sm:max-w-[540px] lg:max-w-[590px] aspect-[3/2]",
    cutoutGlow:
      "radial-gradient(ellipse 46% 58% at 22% 52%, rgba(251,146,60,0.34) 0%, transparent 72%), radial-gradient(ellipse 52% 66% at 50% 48%, rgba(139,92,246,0.48) 0%, transparent 74%), radial-gradient(ellipse 46% 58% at 78% 52%, rgba(56,189,248,0.4) 0%, transparent 72%)",
  },
  {
    index: "03",
    heading: "Business Management Systems",
    desc: "Intelligent dashboards, real-time BI, and automated enterprise workflows.",
    path: "/services/admin-dashboards",
    banner: managementSystemsBanner,
    theme: "dark",
    isCutout: true,
    ctaClass: "bg-white hover:bg-neutral-200 text-black",
    cutoutClass:
      "w-full max-w-[460px] sm:max-w-[550px] lg:max-w-[600px] aspect-[3/2]",
    cutoutGlow:
      "radial-gradient(ellipse 44% 56% at 22% 54%, rgba(16,185,129,0.36) 0%, transparent 72%), radial-gradient(ellipse 54% 66% at 52% 44%, rgba(59,130,246,0.48) 0%, transparent 74%), radial-gradient(ellipse 46% 58% at 78% 48%, rgba(139,92,246,0.4) 0%, transparent 72%)",
  },
  {
    index: "04",
    heading: "SaaS Product Development",
    desc: "Multi-tenant cloud platforms built to scale from MVP to global reach.",
    path: "/services/saas-development",
    banner: saasDevBanner,
    theme: "light",
    isCutout: true,
    ctaClass: "bg-black hover:bg-neutral-800 text-white",
    cutoutClass:
      "w-full max-w-[440px] sm:max-w-[500px] lg:max-w-[520px] aspect-[3/2]",
  },
];

export default function Home() {
  return (
    <div className="w-full min-h-screen bg-[#020617] text-[#1d1d1f] font-sans selection:bg-blue-600 selection:text-white">
      {/* =========================================================================
          SECTION 1: HERO - COSMIC HORIZON ("Apple Keynote Stage")
          ========================================================================= */}
      <section className="relative min-h-[86svh] sm:min-h-[92svh] lg:min-h-[min(100svh,980px)] w-full flex flex-col justify-center overflow-hidden bg-[#020617] pt-24 sm:pt-32 pb-16 sm:pb-24 px-5 sm:px-6 md:px-8 lg:px-12">
        {/* Cosmic Background Imagery */}
        <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden">
          <img
            src={cosmicBg}
            alt="Cosmic Space Horizon"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-bottom sm:object-center opacity-95 scale-105 transition-transform duration-1000"
          />
          {/* Subtle Vignette & Top Navigation Shadow */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/75 via-transparent to-[#020617]/85" />
        </div>

        {/* Hero Main Title */}
        <div className="relative z-10 w-full max-w-[1400px] mx-auto my-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Monumental Apple-Scale Display Headline */}
            <h1 className="text-[clamp(2.25rem,1.25rem+4.2vw,5.25rem)] font-bold tracking-[-0.045em] text-white leading-[1.04] max-w-5xl xl:max-w-6xl font-display">
              We engineer the digital infrastructure for{" "}
              <span className="bg-gradient-to-r from-blue-400 via-cyan-200 to-indigo-300 bg-clip-text text-transparent">
                future scales.
              </span>
            </h1>

            {/* Refined Editorial Lead */}
            <p className="text-slate-300/90 text-[15px] sm:text-xl md:text-[22px] max-w-2xl xl:max-w-3xl font-normal tracking-[-0.015em] leading-[1.5] mt-5 sm:mt-7">
              At WICKGEN, we transform ambitious ideas into cutting-edge
              software products designed for growth, performance, and
              innovation.
            </p>

            {/* Tactile Apple Keynote Action Button */}
            <div className="flex flex-wrap items-center gap-4 mt-8 sm:mt-11">
              <Link to="/about">
                <button className="glass-pill min-h-[44px] px-7 py-3.5 rounded-full text-xs sm:text-sm font-medium tracking-[-0.01em] text-white hover:bg-white/15 active:scale-95 transition-all duration-300 cursor-pointer inline-flex items-center gap-2 group">
                  <span>Discover</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* White Editorial Surface (Prevents #020617 Subpixel Seams Between Sections) */}
      <div className="relative z-20 w-full bg-white">
      {/* =========================================================================
          TRUSTED BRANDS — Compact Editorial Logo Strip
          ========================================================================= */}
      <section className="relative z-20 w-full bg-white text-[#1d1d1f] py-12 sm:py-16 lg:py-20 px-5 sm:px-8 lg:px-12 overflow-x-clip">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-[1200px] mx-auto"
        >
          <div className="max-w-2xl mx-auto text-center space-y-2 mb-8 sm:mb-10">
            <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#6e6e73]">
              Trusted Brands
            </p>
            <h2 className="text-[clamp(1.4rem,1rem+1.4vw,2rem)] font-bold text-[#1d1d1f] tracking-[-0.03em] font-display leading-[1.15]">
              Built on trust.{" "}
              <span className="text-[#86868b]">Driven by innovation.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
            {trustedBrands.map((brand, i) => (
              <motion.div
                key={brand.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex items-center justify-center px-6 py-4 rounded-2xl bg-[#f5f5f7] transition-colors duration-300 hover:bg-[#ededf0]"
              >
                <img
                  src={brand.logo}
                  alt={brand.name}
                  loading="lazy"
                  decoding="async"
                  className="h-10 sm:h-12 md:h-14 max-w-full w-auto object-contain opacity-95 hover:opacity-100 transition-opacity duration-300"
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* =========================================================================
          SECTION 2: FLAGSHIP PLATFORM - FITGENCORE ECOSYSTEM
          ========================================================================= */}
      <section className="relative z-20 w-full bg-white text-[#1d1d1f] pt-16 sm:pt-24 lg:pt-28 pb-20 sm:pb-28 lg:pb-36 overflow-x-clip border-t border-slate-200/70 [contain:layout_style]">
        {/* Subtle Neutral Grey Studio Radial Sheen (Zero-Cost CSS Gradient) */}
        <div
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse 65% 45% at 50% 58%, rgba(100,116,139,0.06) 0%, transparent 70%), radial-gradient(ellipse 40% 25% at 50% 18%, rgba(148,163,184,0.045) 0%, transparent 70%)",
          }}
          className="absolute inset-0 pointer-events-none"
        />

        <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 relative z-10 flex flex-col items-center">
          {/* Top Centered: FITGENCORE Ecosystem Heading, Details & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-3xl mx-auto flex flex-col items-center text-center space-y-6 sm:space-y-7 text-[#1d1d1f]"
          >
            <div className="flex flex-col items-center space-y-4 sm:space-y-5">
              <h2 className="flex flex-col items-center">
                <span className="sr-only">FITGENCORE</span>
                <img
                  src={fitgencoreBgLogo}
                  alt="FITGENCORE"
                  loading="lazy"
                  decoding="async"
                  className="w-[220px] sm:w-[340px] md:w-[420px] lg:w-[480px] xl:w-[520px] max-w-full h-auto object-contain select-none brightness-0 opacity-95"
                />
              </h2>

              <p className="text-[#6e6e73] text-sm sm:text-base lg:text-[17px] leading-[1.65] font-normal max-w-2xl mx-auto">
                FITGENCORE is our flagship fitness technology ecosystem,
                connecting gyms, trainers, members, smart access, and
                intelligent digital experiences through one unified platform
                built for the next generation of fitness.
              </p>
            </div>

            {/* Action Link */}
            <div className="pt-1 flex flex-wrap items-center justify-center">
              <a
                href="https://fitgencore.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 rounded-full text-xs sm:text-sm font-semibold bg-black hover:bg-white text-white hover:text-black border border-black hover:border-slate-300 transition-all duration-300 shadow-[0_8px_24px_rgba(0,0,0,0.18)] hover:shadow-[0_6px_20px_rgba(15,23,42,0.1)] active:scale-95 inline-flex items-center gap-2 group"
              >
                <span>Explore</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Full-Bleed Apple-Style Showcase (Laptop, Mobile App & Wicky AI) */}
        <div className="w-full relative z-10">
          <FitGenCoreInteractiveShowcase />
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: MEET WICKY AI COMPANION (FRAMELESS WHITE STUDIO)
          ========================================================================= */}
      <section className="relative z-30 py-16 sm:py-24 lg:py-24 xl:py-28 px-5 sm:px-8 md:px-10 lg:px-12 overflow-x-clip bg-white text-[#1d1d1f] border-t border-slate-200/70 [contain:layout_paint]">
        <div className="w-full max-w-[1100px] xl:max-w-[1180px] 2xl:max-w-[1280px] mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full"
          >
            {/* Content Grid: Left Column, Middle Editorial, Right 3D WICKY */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.08fr)] xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.12fr)] gap-10 lg:gap-8 xl:gap-12 items-center relative z-10">
              {/* Left Column: Heading + Frameless Feature List */}
              <div className="flex flex-col space-y-6 lg:max-w-[330px] lg:justify-self-center">
                {/* Heading Block: Exact Brand Typography & Logotype from Design */}
                <div className="w-full max-w-[270px] sm:max-w-[300px] lg:max-w-[310px] xl:max-w-[330px]">
                  <img
                    src={meetWickyLogo}
                    alt="MEET WICKY. YOUR AI COMPANION."
                    className="w-full h-auto object-contain select-none"
                    loading="lazy"
                    decoding="async"
                  />
                  <h2 className="sr-only">MEET WICKY. YOUR AI COMPANION.</h2>
                </div>

                {/* Frameless Feature Highlights & Action Link */}
                <div className="space-y-4 sm:space-y-4.5 pt-1 w-full max-w-[340px]">
                  {/* Feature 1: Smart Insights */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 flex-shrink-0 mt-0.5">
                      <BarChart3 className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-xs sm:text-sm">
                        Smart Insights
                      </h4>
                      <p className="text-[11px] sm:text-xs text-slate-500 leading-snug mt-0.5">
                        Turn data into better decisions.
                      </p>
                    </div>
                  </div>

                  {/* Feature 2: Natural Conversations */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 flex-shrink-0 mt-0.5">
                      <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-xs sm:text-sm">
                        Natural Conversations
                      </h4>
                      <p className="text-[11px] sm:text-xs text-slate-500 leading-snug mt-0.5">
                        Ask, Explore. Get things done.
                      </p>
                    </div>
                  </div>

                  {/* Feature 3: Built for Your Ecosystem */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 flex-shrink-0 mt-0.5">
                      <Settings className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-xs sm:text-sm">
                        Built for Your Ecosystem
                      </h4>
                      <p className="text-[11px] sm:text-xs text-slate-500 leading-snug mt-0.5">
                        Integrated with FITGENCORE DOMINATE.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Middle Column: Editorial Copy & Slogan */}
              <div className="flex flex-col justify-center space-y-4 sm:space-y-5 text-slate-600 lg:max-w-[360px] lg:justify-self-center">
                <p className="text-slate-900 font-semibold text-sm sm:text-base lg:text-[17px] leading-snug">
                  WICKY is your intelligent AI companion, designed to understand,
                  assist, and simplify the way you work.
                </p>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-light">
                  From analyzing data and generating insights to simplifying
                  daily operations, WICKY empowers individuals, businesses, and
                  teams to make smarter decisions with less effort.
                </p>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-light">
                  Its journey begins with FITGENCORE DOMINATE and will continue
                  to evolve across the entire Wickgen ecosystem, expanding its
                  capabilities to serve everyone.
                </p>

                <div className="pt-3 sm:pt-4">
                  <span className="text-xs sm:text-sm font-extrabold tracking-widest text-blue-600 uppercase block">
                    INTELLIGENCE THAT MOVES WITH YOU.
                  </span>
                </div>
              </div>

              {/* Right Column: 3D WICKY Robot Character (Pure GPU Float) */}
              <div className="md:col-span-2 lg:col-span-1 flex flex-col items-center justify-center relative">
                <div className="relative z-10 w-full flex flex-col items-center justify-center animate-wicky-float">
                  <img
                    src={wickyMeetImg}
                    alt="WICKY 3D AI Mascot Companion"
                    loading="lazy"
                    decoding="async"
                    className="w-[260px] sm:w-[350px] md:w-[400px] lg:w-[410px] xl:w-[465px] 2xl:w-[520px] max-w-full h-auto object-contain transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div
                  aria-hidden="true"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, rgba(2,132,199,0.22) 0%, transparent 70%)",
                  }}
                  className="w-56 sm:w-72 h-6 -mt-2 pointer-events-none"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: CORE CAPABILITIES & FLAGSHIP PRODUCT (CLEAN APPLE WHITE STAGE)
          ========================================================================= */}
      <section className="relative z-40 py-16 sm:py-24 lg:py-28 px-4 sm:px-6 md:px-8 lg:px-12 bg-white text-[#1d1d1f] border-t border-slate-200/70 overflow-x-clip [contain:layout_style]">
        <div className="w-full max-w-[1400px] mx-auto relative z-10">
          {/* Apple Keynote Editorial Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl mx-auto text-center mb-10 sm:mb-16 space-y-3"
          >
            <h2 className="text-[clamp(2rem,1.25rem+3.2vw,4rem)] font-bold text-[#1d1d1f] tracking-[-0.04em] font-display leading-[1.06]">
              Engineered for scale.{" "}
              <span className="text-[#86868b]">Designed for impact.</span>
            </h2>
            <p className="text-[#6e6e73] text-base sm:text-lg md:text-xl leading-relaxed font-normal max-w-2xl mx-auto pt-1">
              Digital solutions crafted with pristine architecture, hardware-grade
              precision, and seamless execution.
            </p>
          </motion.div>

          {/* Apple.com-Style 2x2 Promo Tile Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
            {featuredServices.map((service, idx) => {
              const isDark = service.theme === "dark";

              return (
                <motion.article
                  key={service.heading}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.65,
                    delay: (idx % 2) * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`group relative overflow-hidden rounded-2xl sm:rounded-[20px] flex flex-col justify-between ${
                    isDark
                      ? "bg-[#000000] text-white"
                      : "bg-[#f5f5f7] text-[#1d1d1f]"
                  }`}
                >
                  {/* Top Centered Apple Editorial Copy & Pill CTA */}
                  <div className="relative z-10 pt-8 sm:pt-12 lg:pt-14 px-5 sm:px-8 lg:px-10 text-center flex flex-col items-center">
                    <h3
                      className={`text-2xl sm:text-[26px] lg:text-[34px] xl:text-[36px] font-bold tracking-[-0.03em] font-display leading-[1.1] ${
                        isDark ? "text-white" : "text-[#1d1d1f]"
                      }`}
                    >
                      {service.heading}
                    </h3>

                    <p
                      className={`mt-2 text-sm sm:text-[15px] lg:text-[17px] leading-snug max-w-[390px] font-normal ${
                        isDark ? "text-slate-300" : "text-[#1d1d1f]/80"
                      }`}
                    >
                      {service.desc}
                    </p>

                    {/* Apple Pill Action Button */}
                    <div className="mt-5 flex items-center justify-center">
                      <Link
                        to={service.path}
                        className={`px-5 py-2 rounded-full text-xs sm:text-[13px] font-medium transition-colors duration-200 active:scale-95 ${
                          service.ctaClass ??
                          "bg-[#0071e3] hover:bg-[#0077ed] text-white"
                        }`}
                      >
                        Discover
                      </Link>
                    </div>
                  </div>

                  {/* Bottom Hardware Showcase Visual */}
                  {service.isCutout ? (
                    <div className="relative mt-5 sm:mt-7 px-5 sm:px-8 pb-6 sm:pb-8 w-full flex flex-col items-center justify-end">
                      {service.cutoutGlow && (
                        <div
                          aria-hidden="true"
                          style={{ background: service.cutoutGlow }}
                          className="pointer-events-none absolute -inset-x-8 -top-12 -bottom-4 z-0 opacity-90 group-hover:opacity-100 transition-opacity duration-500"
                        />
                      )}
                      <div
                        className={`relative z-10 ${
                          service.cutoutClass ?? "w-full aspect-[16/10]"
                        } flex flex-col items-center justify-center`}
                      >
                        <img
                          src={service.banner}
                          alt={`${service.heading} Showcase`}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                        {!isDark && (
                          <div
                            aria-hidden="true"
                            style={{
                              background:
                                "radial-gradient(ellipse at center, rgba(15,23,42,0.18) 0%, transparent 70%)",
                            }}
                            className="w-[78%] h-4 -mt-3 pointer-events-none"
                          />
                        )}
                      </div>
                    </div>
                  ) : isDark ? (
                    <div className="mt-6 sm:mt-8 w-full aspect-[16/10] overflow-hidden relative">
                      <img
                        src={service.banner}
                        alt={`${service.heading} Showcase`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-center [mask-image:linear-gradient(to_bottom,transparent_0%,black_16%,black_100%)] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  ) : (
                    <div className="mt-7 sm:mt-9 px-6 sm:px-9 pb-7 sm:pb-9 w-full">
                      <div className="w-full aspect-[16/10] rounded-xl sm:rounded-2xl overflow-hidden bg-slate-950 shadow-[0_18px_45px_rgba(15,23,42,0.14)]">
                        <img
                          src={service.banner}
                          alt={`${service.heading} Showcase`}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                    </div>
                  )}
                </motion.article>
              );
            })}
          </div>

          {/* THE WICKGEN PROTOCOL — Cardless Kinetic Stage */}
          <div className="space-y-4 sm:space-y-5 mt-16 sm:mt-24 pt-14 sm:pt-16 lg:pt-18 border-t border-slate-200/80">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-3xl mx-auto text-center flex flex-col items-center"
            >
              <h3 className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50/90 border border-blue-200/60">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0071e3] animate-pulse" />
                <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#0071e3] font-mono">
                  THE WICKGEN PROTOCOL
                </span>
              </h3>
            </motion.div>

            <WickGenProtocolShowcase />
          </div>

          {/* WICKGUARD & WICKGUARD+ WARRANTY SECTION */}
          <div className="mt-16 sm:mt-24 pt-14 sm:pt-20 border-t border-slate-200/80 w-full">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl mx-auto text-center space-y-3 mb-10 sm:mb-14"
            >
              <p className="text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase text-[#6e6e73]">
                Warranty &amp; Protection
              </p>
              <h3 className="text-[clamp(1.85rem,1.2rem+2.5vw,3rem)] font-bold text-[#1d1d1f] tracking-[-0.04em] font-display leading-[1.08]">
                Choose how long{" "}
                <span className="text-[#86868b]">you&apos;re protected.</span>
              </h3>
              <p className="text-[#6e6e73] text-sm sm:text-base md:text-lg leading-relaxed max-w-xl mx-auto">
                Select WickGuard for limited-period warranty coverage, or
                upgrade to WickGuard+ for lifetime warranty protection.
              </p>
            </motion.div>

            <div className="w-full max-w-[1040px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 lg:gap-7 items-stretch">
              {warrantyPlans.map((plan, i) => {
                const isFeatured = Boolean(plan.featured);
                return (
                  <motion.div
                    key={plan.id}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{
                      duration: 0.75,
                      delay: i * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`rounded-[32px] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 flex ${
                      isFeatured
                        ? "p-[1.5px] bg-[#0a2463] shadow-[0_30px_80px_-20px_rgba(10,36,99,0.28),0_8px_24px_-8px_rgba(15,23,42,0.08)]"
                        : "bg-transparent"
                    }`}
                  >
                    <article
                      className={`relative w-full h-full p-8 sm:p-10 lg:p-11 flex flex-col justify-between gap-9 overflow-hidden ${
                        isFeatured
                          ? "rounded-[30.5px] bg-white text-[#1d1d1f]"
                          : "rounded-[32px] bg-[#f5f5f7] text-[#1d1d1f] ring-1 ring-black/[0.04]"
                      }`}
                    >
                      {isFeatured && (
                        <div
                          aria-hidden="true"
                          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent pointer-events-none"
                        />
                      )}

                      <div className="relative z-10 space-y-6">
                        {/* Top Tier Pill */}
                        <div className="min-h-[34px] flex items-center justify-between gap-3">
                          <span
                            className={`inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] px-3.5 py-1.5 rounded-full shrink-0 ${
                              isFeatured
                                ? "bg-gradient-to-r from-[#0a2463] to-[#0071e3] text-white shadow-[0_6px_18px_rgba(0,113,227,0.28)]"
                                : "bg-white text-[#6e6e73] ring-1 ring-black/[0.06]"
                            }`}
                          >
                            {isFeatured && (
                              <Sparkles
                                className="w-3 h-3 text-cyan-200"
                                strokeWidth={2}
                              />
                            )}
                            <span>{plan.tier}</span>
                          </span>
                        </div>

                        {/* Brand Logo + Summary */}
                        <div className="space-y-4">
                          <div className="h-14 sm:h-16 md:h-[70px] flex items-center">
                            <img
                              src={plan.logo}
                              alt={plan.name}
                              loading="lazy"
                              decoding="async"
                              className={`max-w-full w-auto object-contain select-none ${
                                isFeatured
                                  ? "h-12 sm:h-14 md:h-[58px]"
                                  : "h-14 sm:h-16 md:h-[68px]"
                              }`}
                            />
                          </div>
                          <p
                            className={`text-[15px] sm:text-base leading-[1.6] ${
                              isFeatured
                                ? "text-[#1d1d1f]/75 font-normal"
                                : "text-[#6e6e73]"
                            }`}
                          >
                            {plan.summary}
                          </p>
                        </div>
                      </div>

                      {/* Feature Checklist */}
                      <ul
                        className={`relative z-10 pt-7 border-t space-y-3.5 ${
                          isFeatured
                            ? "border-blue-100/90"
                            : "border-black/[0.07]"
                        }`}
                      >
                        {plan.features.map((feat) => (
                          <li
                            key={feat}
                            className={`flex items-center gap-3 text-sm sm:text-[15px] ${
                              isFeatured
                                ? "text-[#1d1d1f] font-medium"
                                : "text-[#1d1d1f]/80"
                            }`}
                          >
                            <span
                              className={`w-5 h-5 rounded-full shrink-0 flex items-center justify-center ${
                                isFeatured
                                  ? "bg-blue-50 text-[#0071e3] ring-1 ring-blue-200/70"
                                  : "bg-black/[0.05] text-[#1d1d1f]"
                              }`}
                            >
                              <Check className="w-3 h-3" strokeWidth={2.75} />
                            </span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </motion.div>
                );
              })}
            </div>

            <p className="text-center text-xs text-[#86868b] mt-6 sm:mt-7">
              Specific coverage scope and eligibility are detailed in each project agreement.
            </p>
          </div>

          {/* THE NEXT DIGITAL FRONTIER Finale CTA (Cardless Editorial Band + WICKY Companion) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="mt-16 sm:mt-24 pt-14 sm:pt-20 border-t border-slate-200/80 text-[#1d1d1f] w-full"
          >
            <div className="w-full max-w-[1060px] xl:max-w-[1140px] mx-auto flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-12 xl:gap-16">
              {/* Left: Editorial Copy & Button */}
              <div className="max-w-xl flex flex-col items-center lg:items-start text-center lg:text-left gap-6 sm:gap-7">
                <div className="space-y-4">
                  <h3 className="text-[clamp(1.85rem,1.2rem+2.5vw,3rem)] font-bold text-[#1d1d1f] tracking-[-0.04em] font-display leading-[1.08]">
                    The next era starts with what we build today.
                  </h3>
                  <p className="text-[#6e6e73] text-sm sm:text-base md:text-lg leading-relaxed max-w-lg mx-auto lg:mx-0">
                    Your vision deserves more than ordinary technology. Partner
                    with WICKGEN to create intelligent, scalable, and
                    future-ready digital experiences that redefine what&apos;s
                    possible.
                  </p>
                </div>

                <div className="shrink-0 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                  <Link to="/contact">
                    <button className="px-8 py-4 rounded-full text-xs sm:text-sm font-semibold tracking-[-0.01em] bg-black hover:bg-white text-white hover:text-black border border-black hover:border-slate-300 transition-all duration-300 shadow-[0_8px_24px_rgba(0,0,0,0.18)] hover:shadow-[0_6px_20px_rgba(15,23,42,0.1)] active:scale-95 inline-flex items-center gap-2 group cursor-pointer">
                      <span>LET&apos;S BUILD</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </button>
                  </Link>
                </div>
              </div>

              {/* Right: WICKY Gesturing Toward the CTA */}
              <div className="shrink-0 flex flex-col items-center justify-center relative">
                <div className="relative z-10 flex items-center justify-center animate-wicky-float">
                  <img
                    src={wickyCtaImg}
                    alt="WICKY inviting you to build with WICKGEN"
                    loading="lazy"
                    decoding="async"
                    className="w-[240px] sm:w-[300px] lg:w-[320px] xl:w-[370px] max-w-full h-auto object-contain select-none"
                  />
                </div>
                <div
                  aria-hidden="true"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, rgba(2,132,199,0.2) 0%, transparent 70%)",
                  }}
                  className="w-44 sm:w-56 h-5 -mt-1 pointer-events-none"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      </div>
    </div>
  );
}
