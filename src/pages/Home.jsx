import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Code2,
  Smartphone,
  LayoutGrid,
  Layers,
  ArrowRight,
  Zap,
  Shield,
  HeartHandshake,
  Sparkles,
  BarChart3,
  Settings,
} from "lucide-react";

import cosmicBg from "../assets/impact_cosmic.jpg";
import meetWickyBg from "../assets/meet_wicky_bg.webp";
import wickyMeetImg from "../assets/wicky_meet.webp";
import meetWickyLogo from "../assets/meet_wicky_logo_2x.webp";
import FitGenCoreInteractiveShowcase from "../components/FitGenCoreInteractiveShowcase";

const featuredServices = [
  {
    icon: <Code2 className="h-7 w-7 text-blue-600" />,
    title: "Web Development",
    desc: "Engineering high-performance client interfaces alongside scalable backends, secure APIs, and responsive digital platforms.",
    path: "/services/web-development",
  },
  {
    icon: <Smartphone className="h-7 w-7 text-cyan-600" />,
    title: "Mobile App Development",
    desc: "Building native and cross-platform mobile experiences with fluid animations, intuitive UI, and reliable offline capabilities.",
    path: "/services/mobile-development",
  },
  {
    icon: <LayoutGrid className="h-7 w-7 text-indigo-600" />,
    title: "Management Systems",
    desc: "Streamlining operations with intelligent internal dashboards, real-time analytics, and automated business workflows.",
    path: "/services/admin-dashboards",
  },
  {
    icon: <Layers className="h-7 w-7 text-violet-600" />,
    title: "SaaS Product Development",
    desc: "Designing resilient cloud platforms with multi-tenant architecture, automated subscription billing, and CI/CD pipelines.",
    path: "/services/saas-development",
  },
];

const benefits = [
  {
    icon: <Zap className="h-6 w-6 text-blue-600" />,
    title: "High Performance",
    desc: "Engineered for speed, microsecond latency, and seamless user interaction across every device.",
  },
  {
    icon: <Shield className="h-6 w-6 text-cyan-600" />,
    title: "Robust Security",
    desc: "Protected infrastructure, encrypted data layers, and enterprise-grade reliability by default.",
  },
  {
    icon: <HeartHandshake className="h-6 w-6 text-indigo-600" />,
    title: "Agile & Collaborative",
    desc: "Rapid delivery sprints, transparent architectural reviews, and continuous communication.",
  },
];

export default function Home() {
  return (
    <div className="w-full min-h-screen bg-[#020617] text-slate-900 font-sans selection:bg-blue-600 selection:text-white">
      {/* =========================================================================
          SECTION 1: HERO - COSMIC HORIZON ("Impact")
          ========================================================================= */}
      <section className="relative min-h-[92vh] sm:min-h-screen w-full flex flex-col justify-between overflow-hidden bg-[#020617] pt-32 sm:pt-40 pb-28 sm:pb-36 px-4 sm:px-6 lg:px-8">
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
          <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/70 via-transparent to-[#020617]/30" />
        </div>

        {/* Hero Top Label & Main Title */}
        <div className="relative z-10 w-full max-w-7xl mx-auto pt-8 sm:pt-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Eyebrow Label */}
            <span className="text-[11px] sm:text-xs font-medium tracking-[0.22em] text-slate-300 uppercase block mb-4 sm:mb-6">
              Engineering Digital Excellence
            </span>

            {/* Old Hero Title in Current Font Style */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-[-0.04em] text-white leading-[1.08] max-w-5xl font-display drop-shadow-sm">
              We engineer the digital infrastructure for{" "}
              <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-300 bg-clip-text text-transparent">
                future scales.
              </span>
            </h1>

            {/* Old Hero Subtitle */}
            <p className="text-slate-300 text-base sm:text-lg md:text-xl max-w-2xl font-light leading-relaxed mt-6 drop-shadow-sm">
              “At WICKGEN, we transform ambitious ideas into cutting edge
              software products designed for growth, performance, and
              innovation.”
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 mt-8 sm:mt-10">
              <Link to="/contact">
                <button className="px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-white text-slate-950 hover:bg-slate-100 transition-all duration-200 shadow-lg active:scale-95 hover:scale-105 inline-flex items-center gap-2">
                  <span>Start Your Project</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </Link>
              <Link to="/about">
                <button className="glass-pill px-6 py-2.5 rounded-full text-xs sm:text-sm font-medium text-slate-200 hover:text-white active:scale-95 transition-all shadow-sm">
                  More About Us
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: FLAGSHIP PLATFORM - FITGENCORE ECOSYSTEM
          ========================================================================= */}
      <section className="relative z-20 w-full bg-[#020617] text-white pt-16 sm:pt-24 pb-24 sm:pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden border-t border-white/5">
        {/* Subtle Ambient Radial Lighting */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] sm:w-[950px] h-[450px] bg-blue-600/15 rounded-full blur-[130px] pointer-events-none" />
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[300px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="w-full max-w-[1440px] mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1.25fr] gap-8 lg:gap-10 xl:gap-12 items-center">
            {/* Left Column: FITGENCORE Ecosystem Typography & Actions (Frameless directly on background) */}
            <div className="flex flex-col w-full space-y-6 sm:space-y-8 text-white">
              <div className="space-y-5 sm:space-y-6">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-blue-400/30 bg-blue-500/15 text-xs text-blue-300 font-semibold tracking-wide shadow-xs backdrop-blur-sm w-fit">
                  <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                  Flagship Platform
                </span>

                <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-[-0.035em] font-display leading-[1.1]">
                  FITGENCORE Ecosystem
                </h2>

                <p className="text-slate-300 text-sm sm:text-base lg:text-lg leading-relaxed font-light max-w-2xl">
                  FITGENCORE is our flagship fitness technology ecosystem,
                  connecting gyms, trainers, members, smart access, and
                  intelligent digital experiences through one unified platform
                  built for the next generation of fitness.
                </p>
              </div>

              {/* Action Link */}
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href="https://fitgencore.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-7 py-3.5 rounded-full text-xs sm:text-sm font-semibold bg-blue-600 hover:bg-blue-500 text-white transition-all duration-200 shadow-lg shadow-blue-600/30 hover:scale-105 active:scale-95 inline-flex items-center gap-2 group"
                >
                  <span>Explore</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>

            {/* Right Column: FitGenCore Ecosystem Interactive 3D Showcase (Frameless & Shifted a bit to the right) */}
            <div className="flex items-center justify-center w-full my-auto lg:translate-x-6 xl:translate-x-10 2xl:translate-x-14 transition-transform duration-300">
              <FitGenCoreInteractiveShowcase />
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: LUMINOUS NEON FLUID ECOSYSTEM & MEET WICKY AI COMPANION
          ========================================================================= */}
      <section className="relative z-30 py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#020617] text-white">
        {/* Luminous Neon Fluid Waves Background Image */}
        <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden">
          <img
            src={meetWickyBg}
            alt="Luminous Cyber Fluid Waves"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-center opacity-95 scale-105"
          />
          {/* Subtle Top & Bottom Gradient Vignette for Silky Integration */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#020617] via-transparent to-[#020617]/80" />
        </div>

        <div className="w-full max-w-7xl mx-auto relative z-10">
          {/* Large Translucent Frosted Glass Card - Floating AI Console */}
          <div className="rounded-[32px] sm:rounded-[44px] lg:rounded-[48px] p-6 sm:p-10 lg:p-12 xl:p-14 relative overflow-hidden bg-gradient-to-r from-white/95 via-white/88 to-[#e0f7fe]/90 backdrop-blur-2xl border border-cyan-200/50 shadow-[0_25px_70px_rgba(2,132,199,0.22),0_0_80px_rgba(6,182,212,0.15)] w-full">
            {/* Ambient Cyan Glow behind WICKY on the Right */}
            <div className="absolute top-1/2 -right-12 -translate-y-1/2 w-[480px] h-[480px] bg-radial from-cyan-400/35 via-blue-400/20 to-transparent rounded-full blur-3xl pointer-events-none" />

            {/* Content Grid: Left Column, Middle Editorial, Right 3D WICKY */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-center relative z-10">
              {/* Left Column: Heading + Floating White Feature Card */}
              <div className="lg:col-span-4 xl:col-span-4 flex flex-col space-y-6">
                {/* Heading Block: Exact Brand Typography & Logotype from Design */}
                <div className="w-full max-w-[280px] sm:max-w-[320px] lg:max-w-[350px]">
                  <img
                    src={meetWickyLogo}
                    alt="MEET WICKY. YOUR AI COMPANION."
                    className="w-full h-auto object-contain select-none"
                    loading="eager"
                    decoding="async"
                  />
                  <h2 className="sr-only">MEET WICKY. YOUR AI COMPANION.</h2>
                </div>

                {/* Inner Floating White Feature Card */}
                <div className="bg-white/95 backdrop-blur-md rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-[0_12px_36px_rgba(15,23,42,0.06)] border border-white/90 space-y-4 sm:space-y-4.5 w-full max-w-[340px]">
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
                        LEARN MORE
                      </span>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Middle Column: Editorial Copy & Slogan */}
              <div className="lg:col-span-4 xl:col-span-4 flex flex-col justify-center space-y-4 sm:space-y-5 text-slate-600">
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

              {/* Right Column: 3D WICKY Robot Character */}
              <div className="lg:col-span-4 xl:col-span-4 flex items-center justify-center relative">
                <motion.div
                  animate={{ y: [-6, 6, -6] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                  className="relative z-10 w-full flex items-center justify-center"
                >
                  <img
                    src={wickyMeetImg}
                    alt="WICKY 3D AI Mascot Companion"
                    className="w-[280px] sm:w-[350px] md:w-[380px] lg:w-[420px] xl:w-[460px] h-auto object-contain filter drop-shadow-[0_20px_40px_rgba(2,132,199,0.3)] transition-transform duration-500 hover:scale-105"
                  />
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: CORE CAPABILITIES & FLAGSHIP PRODUCT (PURE WHITE BACKGROUND)
          ========================================================================= */}
      <section className="relative z-40 py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-white text-slate-900 rounded-t-[40px] sm:rounded-t-[56px] shadow-[0_-25px_60px_rgba(0,0,0,0.35)] -mt-12 sm:-mt-16 overflow-hidden">
        <div className="w-full max-w-7xl mx-auto relative z-10">
          <div className="max-w-2xl mb-12 sm:mb-14 space-y-3">
            <span className="text-xs font-semibold tracking-widest uppercase text-blue-600">
              Core Expertise
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-slate-950 tracking-tight font-display">
              Engineered for Scale
            </h2>
            <p className="text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed">
              Digital solutions crafted with pristine architecture and seamless
              execution.
            </p>
          </div>

          {/* 4 Featured Services Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {featuredServices.map((service) => (
              <div
                key={service.title}
                className="bg-slate-50/90 border border-slate-200/80 rounded-2xl p-7 sm:p-8 flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group shadow-sm"
              >
                <div>
                  <div className="mb-5 bg-white border border-slate-200/80 shadow-sm w-max p-3.5 rounded-xl text-blue-600 group-hover:scale-105 transition-transform">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-950 mb-2 font-display">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {service.desc}
                  </p>
                </div>

                <Link
                  to={service.path}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors mt-auto group/link"
                >
                  <span>Explore Capability</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-1" />
                </Link>
              </div>
            ))}
          </div>

          {/* 3 Pillars of Excellence */}
          <div className="space-y-8 mt-16 pt-16 border-t border-slate-100">
            <div className="max-w-2xl space-y-2">
              <span className="text-xs font-semibold tracking-widest uppercase text-blue-600">
                Why Choose Us
              </span>
              <h3 className="text-2xl sm:text-4xl font-bold text-slate-950 tracking-tight font-display">
                Built for Sustainable Growth
              </h3>
              <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
                We combine technical rigor with continuous collaboration to
                deliver reliable digital solutions.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {benefits.map((b) => (
                <div
                  key={b.title}
                  className="p-7 rounded-2xl bg-slate-50/90 border border-slate-200/80 space-y-3 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="p-2.5 rounded-lg bg-white border border-slate-200/80 text-blue-600 shadow-sm w-max">
                    {b.icon}
                  </div>
                  <h4 className="text-base sm:text-lg font-bold text-slate-950 font-display">
                    {b.title}
                  </h4>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {b.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Banner */}
          <div className="mt-16 sm:mt-20 rounded-3xl p-8 sm:p-12 lg:p-14 bg-[#020617] text-white border border-white/10 relative overflow-hidden shadow-2xl w-full flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/15 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-2xl space-y-4 relative z-10 text-left">
              <h3 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight font-display">
                Ready to create meaningful digital impact?
              </h3>
              <p className="text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed">
                Partner with WickGen to design, engineer, and scale modern
                software tailored to your vision.
              </p>
            </div>

            <div className="shrink-0 relative z-10">
              <Link to="/contact">
                <button className="bg-white hover:bg-slate-100 text-slate-950 font-semibold px-8 py-3.5 rounded-full text-xs sm:text-sm transition-all shadow-xl hover:scale-105 active:scale-95 inline-flex items-center gap-2">
                  <span>Schedule a Consultation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
