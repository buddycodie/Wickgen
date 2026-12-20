import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Zap,
  Sparkles,
  BarChart3,
  Settings,
} from "lucide-react";

import cosmicBg from "../assets/impact_cosmic.webp";
import wickyMeetImg from "../assets/wicky_meet.webp";
import meetWickyLogo from "../assets/meet_wicky_logo_2x.webp";
import webDevBanner from "../assets/web_dev_banner.webp";
import mobileDevBanner from "../assets/mobile_dev_banner.webp";
import managementSystemsBanner from "../assets/management_systems_banner.webp";
import saasDevBanner from "../assets/saas_dev_banner.webp";
import fitgencoreBgLogo from "../assets/fitgencore_bg_logo.png";
import FitGenCoreInteractiveShowcase from "../components/FitGenCoreInteractiveShowcase";
import WickGenProtocolShowcase from "../components/WickGenProtocolShowcase";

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
      <section className="relative min-h-[94vh] sm:min-h-screen w-full flex flex-col justify-between overflow-hidden bg-[#020617] pt-32 sm:pt-40 pb-20 sm:pb-28 px-4 sm:px-6 md:px-8 lg:px-12">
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

        {/* Hero Top Label & Main Title */}
        <div className="relative z-10 w-full max-w-[1400px] mx-auto pt-6 sm:pt-10 my-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Apple-Style Specular Eyebrow Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/15 backdrop-blur-xl mb-6 sm:mb-8 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.2)]">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              <span className="text-[11px] sm:text-xs font-medium tracking-[0.18em] text-white/90 uppercase">
                Engineering Digital Excellence
              </span>
            </div>

            {/* Monumental Apple-Scale Display Headline */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[84px] font-bold tracking-[-0.045em] text-white leading-[1.04] max-w-5xl xl:max-w-6xl font-display">
              We engineer the digital infrastructure for{" "}
              <span className="bg-gradient-to-r from-blue-400 via-cyan-200 to-indigo-300 bg-clip-text text-transparent">
                future scales.
              </span>
            </h1>

            {/* Refined Editorial Lead */}
            <p className="text-slate-300/90 text-base sm:text-xl md:text-[22px] max-w-2xl xl:max-w-3xl font-normal tracking-[-0.015em] leading-[1.45] mt-6 sm:mt-7">
              At WICKGEN, we transform ambitious ideas into cutting-edge
              software products designed for growth, performance, and
              innovation.
            </p>

            {/* Tactile Apple Keynote Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 mt-9 sm:mt-11">
              <Link to="/contact">
                <button className="px-7 py-3.5 rounded-full text-xs sm:text-sm font-semibold tracking-[-0.01em] bg-white text-[#1d1d1f] hover:bg-white/90 transition-all duration-300 shadow-[0_8px_30px_rgba(255,255,255,0.2)] active:scale-95 inline-flex items-center gap-2">
                  <span>Start Your Project</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </Link>
              <Link to="/about">
                <button className="glass-pill px-7 py-3.5 rounded-full text-xs sm:text-sm font-medium tracking-[-0.01em] text-white hover:bg-white/15 active:scale-95 transition-all duration-300">
                  Discover WickGen
                </button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Bottom Architectural Brand Spec Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-[1400px] mx-auto pt-14 sm:pt-16 mt-auto"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 pt-6 border-t border-white/10">
            {[
              { label: "Architecture", value: "Cloud-Native & Edge" },
              { label: "Flagship Ecosystem", value: "FITGENCORE Pro+" },
              { label: "AI Intelligence", value: "Powered by WICKY" },
              { label: "Reliability", value: "99.99% Uptime SLA" },
            ].map((item) => (
              <div key={item.label} className="space-y-1">
                <span className="text-[10px] sm:text-[11px] font-medium tracking-[0.14em] text-slate-400 uppercase block">
                  {item.label}
                </span>
                <span className="text-xs sm:text-sm font-semibold text-white/95 tracking-[-0.01em] block">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* =========================================================================
          SECTION 2: FLAGSHIP PLATFORM - FITGENCORE ECOSYSTEM
          ========================================================================= */}
      <section className="relative z-20 w-full bg-white text-[#1d1d1f] pt-20 sm:pt-28 pb-24 sm:pb-36 overflow-x-clip border-t border-slate-200/70 [contain:layout_style]">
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
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-blue-200/80 bg-blue-50/90 text-[11px] text-[#0071e3] font-semibold tracking-[0.12em] uppercase shadow-xs w-fit">
                <Sparkles className="w-3.5 h-3.5 text-[#0071e3]" />
                Flagship Platform
              </span>

              <h2 className="flex flex-col items-center">
                <span className="sr-only">FITGENCORE</span>
                <img
                  src={fitgencoreBgLogo}
                  alt="FITGENCORE"
                  loading="eager"
                  decoding="async"
                  className="w-[260px] sm:w-[360px] md:w-[420px] lg:w-[480px] xl:w-[520px] max-w-full h-auto object-contain select-none brightness-0 opacity-95"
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
      <section className="relative z-30 py-20 sm:py-28 lg:py-32 px-4 sm:px-6 md:px-8 lg:px-12 overflow-hidden bg-white text-[#1d1d1f] border-t border-slate-200/70 [contain:layout_paint]">
        <div className="w-full max-w-[1400px] mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full"
          >
            {/* Content Grid: Left Column, Middle Editorial, Right 3D WICKY */}
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr_1.35fr] gap-10 lg:gap-10 xl:gap-12 items-center relative z-10">
              {/* Left Column: Heading + Frameless Feature List */}
              <div className="flex flex-col space-y-6">
                {/* Heading Block: Exact Brand Typography & Logotype from Design */}
                <div className="w-full max-w-[280px] sm:max-w-[320px] lg:max-w-[350px]">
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
                        Integrated with FitGenCore Pro+.
                      </p>
                    </div>
                  </div>

                  {/* Action Link Button */}
                  <div className="pt-2">
                    <Link
                      to="/fitgencore"
                      className="inline-flex items-center gap-3 group"
                    >
                      <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-500/25 group-hover:bg-blue-700 transition-transform group-hover:scale-105 active:scale-95">
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-xs font-bold tracking-wider text-blue-600 group-hover:text-blue-700 uppercase transition-colors">
                        DISCOVER
                      </span>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Middle Column: Editorial Copy & Slogan */}
              <div className="flex flex-col justify-center space-y-4 sm:space-y-5 text-slate-600">
                <p className="text-slate-900 font-semibold text-sm sm:text-base lg:text-[17px] leading-snug">
                  WICKY is your intelligent AI companion, designed to understand,
                  assist, and simplify the way you work.
                </p>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-light">
                  From analyzing data and generating insights to helping with daily
                  operations, WICKY empowers gym owners and teams to make smarter
                  decisions with less effort.
                </p>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-light">
                  Its journey begins with FitGenCore Pro+, and it will continue to
                  grow across the entire WickGen ecosystem.
                </p>

                <div className="pt-3 sm:pt-4">
                  <span className="text-xs sm:text-sm font-extrabold tracking-widest text-blue-600 uppercase block">
                    INTELLIGENCE THAT MOVES WITH YOU.
                  </span>
                </div>
              </div>

              {/* Right Column: 3D WICKY Robot Character (Pure GPU Float) */}
              <div className="flex flex-col items-center justify-center relative">
                <div className="relative z-10 w-full flex flex-col items-center justify-center animate-wicky-float">
                  <img
                    src={wickyMeetImg}
                    alt="WICKY 3D AI Mascot Companion"
                    loading="lazy"
                    decoding="async"
                    className="w-[320px] sm:w-[400px] md:w-[440px] lg:w-[490px] xl:w-[550px] max-w-full h-auto object-contain transition-transform duration-500 hover:scale-105"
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
      <section className="relative z-40 py-20 sm:py-28 px-4 sm:px-6 md:px-8 lg:px-12 bg-white text-[#1d1d1f] border-t border-slate-200/70 overflow-hidden [contain:layout_style]">
        <div className="w-full max-w-[1400px] mx-auto relative z-10">
          {/* Apple Keynote Editorial Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl mx-auto text-center mb-12 sm:mb-16 space-y-3"
          >
            <span className="text-xs font-semibold tracking-[0.16em] uppercase text-[#0071e3]">
              Core Capabilities
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-[64px] font-bold text-[#1d1d1f] tracking-[-0.04em] font-display leading-[1.05]">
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
                  <div className="relative z-10 pt-10 sm:pt-12 lg:pt-14 px-6 sm:px-10 text-center flex flex-col items-center">
                    <h3
                      className={`text-2xl sm:text-3xl lg:text-[36px] font-bold tracking-[-0.03em] font-display leading-[1.1] ${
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
          <div className="space-y-6 mt-24 pt-20 border-t border-slate-200/80">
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

          {/* THE NEXT DIGITAL FRONTIER Finale Banner */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="mt-20 sm:mt-24 rounded-[36px] sm:rounded-[44px] p-8 sm:p-12 lg:p-16 bg-[#050811] text-white border border-white/15 relative overflow-hidden shadow-[0_30px_80px_rgba(2,6,23,0.35),inset_0_1px_0_0_rgba(255,255,255,0.18)] w-full flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8"
          >
            <div
              aria-hidden="true"
              style={{
                background:
                  "radial-gradient(circle at center, rgba(37,99,235,0.22) 0%, transparent 68%)",
              }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[780px] pointer-events-none"
            />

            <div className="max-w-2xl space-y-4 relative z-10 text-left">
              <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-cyan-400 block font-mono">
                THE NEXT DIGITAL FRONTIER
              </span>
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-[-0.04em] font-display leading-[1.08]">
                The next era starts with what we build today.
              </h3>
              <p className="text-slate-300/90 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl">
                Your vision deserves more than ordinary technology. Partner with
                WickGen to create intelligent, scalable, and future-ready digital
                experiences that redefine what's possible.
              </p>
            </div>

            <div className="shrink-0 relative z-10 flex flex-wrap items-center gap-4">
              <Link to="/contact">
                <button className="bg-white hover:bg-white/90 text-[#1d1d1f] font-semibold px-8 py-4 rounded-full text-xs sm:text-sm tracking-[-0.01em] transition-all duration-300 shadow-[0_10px_30px_rgba(255,255,255,0.2)] active:scale-95 inline-flex items-center gap-2">
                  <span>LET'S BUILD WHAT'S NEXT</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
