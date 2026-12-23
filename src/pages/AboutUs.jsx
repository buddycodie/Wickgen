import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Cpu,
  Sparkles,
  HeartHandshake,
  ArrowRight,
  ArrowUpRight,
  Mail,
} from "lucide-react";

import aboutHeroBg from "../assets/about_hero_bg.webp";

const coreValues = [
  {
    icon: Cpu,
    title: "Engineering Excellence",
    desc: "We are committed to delivering reliable, scalable, and high-quality software solutions. Through modern practices, thoughtful design, and attention to detail, we create digital products that perform efficiently and adapt to growth.",
  },
  {
    icon: Sparkles,
    title: "Wisdom & Innovation",
    desc: "We combine deep technical knowledge with creative exploration to build future-ready digital solutions that drive progress, simplify systems, and empower modern businesses through technology.",
  },
  {
    icon: HeartHandshake,
    title: "Unyielding Partnership",
    desc: "Great technology is built through trust, collaboration, and shared goals. By maintaining clear communication, transparency, and a commitment to quality, we work closely with our partners to ensure long-term success.",
  },
];

const founder = {
  name: "Anjula Wickramaarachchi",
  role: "Founder & CEO",
  bio: "Systems architect focused on high-throughput structures, resilient cloud platforms, and scalable digital products designed to power ambitious businesses.",
  avatar: "AW",
};

export default function AboutUs() {
  return (
    <div className="w-full min-h-screen bg-white text-[#1d1d1f] font-sans selection:bg-[#0071e3] selection:text-white">
      {/* =========================================================================
          SECTION 1: CINEMATIC OBSIDIAN SILICON HERO
          ========================================================================= */}
      <section className="relative min-h-[70svh] sm:min-h-[78svh] lg:min-h-[min(86svh,880px)] w-full bg-[#020617] flex flex-col items-center justify-center pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 lg:pb-28 px-5 sm:px-8 lg:px-12 overflow-hidden">
        {/* Background Microchip Glass Artwork (Home-Style Transparency Vignette) */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden"
        >
          <img
            src={aboutHeroBg}
            alt=""
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-center opacity-85 scale-105"
          />
          {/* Subtle Top & Bottom Transparency Vignette Matching Home Hero */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/75 via-transparent to-[#020617]/85" />
        </motion.div>

        {/* Moving Apple-Style Translucent Aurora Orbiting Around the Heading (Pure GPU Composited, Zero Box Edges) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[5] flex items-center justify-center pointer-events-none overflow-hidden"
        >
          {/* Orbit Ring 1 (Clockwise: Luminous Cyan + Electric Cobalt) */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute w-[260px] sm:w-[500px] lg:w-[640px] h-[140px] sm:h-[210px] lg:h-[240px] will-change-transform"
          >
            <div
              style={{
                background:
                  "radial-gradient(circle closest-side at center, rgba(56, 189, 248, 0.50) 0%, rgba(56, 189, 248, 0.20) 36%, rgba(56, 189, 248, 0.04) 68%, rgba(56, 189, 248, 0) 92%)",
              }}
              className="absolute -top-24 -left-24 w-[320px] sm:w-[420px] h-[320px] sm:h-[420px] mix-blend-screen"
            />
            <div
              style={{
                background:
                  "radial-gradient(circle closest-side at center, rgba(37, 99, 235, 0.54) 0%, rgba(59, 130, 246, 0.21) 36%, rgba(59, 130, 246, 0.04) 68%, rgba(59, 130, 246, 0) 92%)",
              }}
              className="absolute -bottom-24 -right-24 w-[340px] sm:w-[440px] h-[340px] sm:h-[440px] mix-blend-screen"
            />
          </motion.div>

          {/* Orbit Ring 2 (Counter-Clockwise: Indigo-Violet + Bright Aqua) */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute w-[240px] sm:w-[460px] lg:w-[600px] h-[130px] sm:h-[200px] lg:h-[220px] will-change-transform"
          >
            <div
              style={{
                background:
                  "radial-gradient(circle closest-side at center, rgba(139, 92, 246, 0.46) 0%, rgba(129, 140, 248, 0.18) 36%, rgba(129, 140, 248, 0.035) 68%, rgba(129, 140, 248, 0) 92%)",
              }}
              className="absolute -top-20 -right-24 w-[320px] sm:w-[420px] h-[320px] sm:h-[420px] mix-blend-screen"
            />
            <div
              style={{
                background:
                  "radial-gradient(circle closest-side at center, rgba(34, 211, 238, 0.40) 0%, rgba(56, 189, 248, 0.15) 36%, rgba(56, 189, 248, 0.03) 68%, rgba(56, 189, 248, 0) 92%)",
              }}
              className="absolute -bottom-20 -left-24 w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] mix-blend-screen"
            />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-[1040px] mx-auto text-center flex flex-col items-center"
        >
          <p className="text-xs sm:text-[13px] font-semibold tracking-[0.18em] uppercase text-slate-300/90 mb-5">
            About WICKGEN
          </p>

          <h1 className="text-[clamp(2.25rem,1.25rem+4.2vw,5.25rem)] font-bold tracking-[-0.045em] text-white leading-[1.03] font-display">
            <span className="block">Where wisdom meets</span>
            <span className="inline-block bg-gradient-to-r from-blue-400 via-cyan-200 to-indigo-300 bg-clip-text text-transparent pb-1">
              innovation.
            </span>
          </h1>

          <p className="mt-6 sm:mt-7 text-slate-300 text-[15px] sm:text-lg md:text-xl leading-relaxed max-w-2xl mx-auto font-normal">
            WICKGEN is an engineering and digital product studio dedicated to
            crafting modern websites, fluid mobile apps, business management
            systems, and scalable cloud platforms built for lasting impact.
          </p>
        </motion.div>
      </section>

      {/* =========================================================================
          SECTION 2: OUR PURPOSE & STUDIO CRAFT (LIGHT APPLE STUDIO STAGE)
          ========================================================================= */}
      <section className="w-full bg-[#f5f5f7] py-16 sm:py-24 lg:py-32 px-5 sm:px-8 lg:px-12 overflow-x-clip">
        <div className="w-full max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Left: Editorial Heading */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 space-y-4"
            >
              <p className="text-xs sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-[#6e6e73]">
                Our Purpose
              </p>
              <h2 className="text-[clamp(1.85rem,1.1rem+2.8vw,3.125rem)] font-bold tracking-[-0.04em] text-[#1d1d1f] font-display leading-[1.06]">
                Powering the next generation{" "}
                <span className="text-[#86868b]">of digital craft.</span>
              </h2>
            </motion.div>

            {/* Right: Manifesto Copy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-6 text-[#1d1d1f]/80 text-base sm:text-lg lg:text-[19px] leading-[1.7] font-normal"
            >
              <p>
                WICKGEN was founded with a vision to empower modern enterprises
                through rigorous engineering and forward-thinking design. We
                believe software should never feel complicated—it should bring
                clarity to daily operations and unlock sustainable momentum.
              </p>
              <p className="text-[#6e6e73]">
                Driven by curiosity, engineering discipline, and an obsession
                with clean detail, we build responsive web experiences,
                high-performance mobile applications, bespoke business
                management systems, and resilient cloud platforms for teams that
                expect the highest standard.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: CORE VALUES (PURE WHITE CARDLESS EDITORIAL PILLARS)
          ========================================================================= */}
      <section className="w-full bg-white py-16 sm:py-24 lg:py-32 px-5 sm:px-8 lg:px-12 overflow-x-clip">
        <div className="w-full max-w-[1280px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl space-y-4 mb-14 sm:mb-16"
          >
            <p className="text-xs sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-[#6e6e73]">
              Pillars of Craft
            </p>
            <h2 className="text-[clamp(1.85rem,1.1rem+2.8vw,3.375rem)] font-bold tracking-[-0.04em] text-[#1d1d1f] font-display leading-[1.06]">
              Principles built into{" "}
              <span className="text-[#86868b]">every product.</span>
            </h2>
            <p className="text-[#6e6e73] text-base sm:text-lg leading-relaxed max-w-2xl">
              The foundational standards that guide every interface, architecture,
              and partnership at WICKGEN.
            </p>
          </motion.div>

          <div className="pt-10 sm:pt-12 border-t border-slate-200/80 grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14">
            {coreValues.map((val, i) => {
              const Icon = val.icon;
              return (
                <motion.div
                  key={val.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.65,
                    delay: i * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="space-y-4"
                >
                  <Icon className="w-6 h-6 text-[#1d1d1f]" strokeWidth={1.75} />
                  <h3 className="text-xl sm:text-2xl font-bold text-[#1d1d1f] tracking-[-0.025em] font-display">
                    {val.title}
                  </h3>
                  <p className="text-[#6e6e73] text-sm sm:text-[15px] leading-relaxed">
                    {val.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: LEADERSHIP — MEET THE FOUNDER (LIGHT APPLE STUDIO STAGE)
          ========================================================================= */}
      <section className="w-full bg-[#f5f5f7] py-16 sm:py-24 lg:py-32 px-5 sm:px-8 lg:px-12 overflow-x-clip">
        <div className="w-full max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-14">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 space-y-4"
            >
              <p className="text-xs sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-[#6e6e73]">
                Leadership
              </p>
              <h2 className="text-[clamp(1.85rem,1.1rem+2.8vw,3.125rem)] font-bold tracking-[-0.04em] text-[#1d1d1f] font-display leading-[1.06]">
                Meet the founder.{" "}
                <span className="text-[#86868b]">Behind every build.</span>
              </h2>
              <p className="text-[#6e6e73] text-base sm:text-lg leading-relaxed">
                Guided by engineering precision, clean product craft, and
                long-term partnership.
              </p>
            </motion.div>

            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 rounded-[24px] sm:rounded-[32px] bg-white p-6 sm:p-10 lg:p-12 shadow-[0_18px_50px_rgba(15,23,42,0.05)] flex flex-col justify-between gap-7 sm:gap-8"
            >
              <div className="space-y-5">
                <div className="flex items-center gap-3.5 sm:gap-4">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-[#1d1d1f] text-white flex items-center justify-center text-sm sm:text-lg font-bold tracking-tight font-display shrink-0">
                    {founder.avatar}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-lg sm:text-2xl font-bold text-[#1d1d1f] tracking-[-0.025em] font-display leading-snug">
                      {founder.name}
                    </h3>
                    <p className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em] text-[#6e6e73] mt-0.5">
                      {founder.role}
                    </p>
                  </div>
                </div>

                <p className="text-[#6e6e73] text-sm sm:text-base leading-relaxed">
                  {founder.bio}
                </p>
              </div>

              <div className="pt-6 border-t border-slate-200/70 flex items-center justify-between">
                <a
                  href="mailto:wickgeninfo@gmail.com"
                  className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-semibold text-[#1d1d1f] hover:text-[#6e6e73] transition-colors"
                >
                  <Mail className="w-4 h-4" strokeWidth={1.75} />
                  <span>Connect via WICKGEN</span>
                </a>
                <Link
                  to="/contact"
                  aria-label={`Contact ${founder.name}`}
                  className="w-9 h-9 rounded-full bg-[#f5f5f7] hover:bg-[#1d1d1f] text-[#1d1d1f] hover:text-white flex items-center justify-center transition-colors duration-200"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.article>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: CENTERED CARDLESS APPLE CTA
          ========================================================================= */}
      <section className="w-full bg-white py-16 sm:py-24 lg:py-32 px-5 sm:px-8 lg:px-12">
        <div className="w-full max-w-[1200px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-center flex flex-col items-center gap-7"
          >
            <div className="max-w-2xl space-y-4">
              <h3 className="text-[clamp(1.85rem,1.2rem+2.5vw,3rem)] font-bold text-[#1d1d1f] tracking-[-0.04em] font-display leading-[1.08]">
                Empower your future with WICKGEN.
              </h3>
              <p className="text-[#6e6e73] text-sm sm:text-base md:text-lg leading-relaxed max-w-xl mx-auto">
                Let&apos;s discuss your ideas and build modern digital products
                designed for lasting impact.
              </p>
            </div>

            <Link to="/contact">
              <button className="px-8 py-4 rounded-full text-xs sm:text-sm font-semibold tracking-[-0.01em] bg-black hover:bg-white text-white hover:text-black border border-black hover:border-slate-300 transition-all duration-300 shadow-[0_8px_24px_rgba(0,0,0,0.18)] hover:shadow-[0_6px_20px_rgba(15,23,42,0.1)] active:scale-95 inline-flex items-center gap-2 group cursor-pointer">
                <span>LET&apos;S BUILD</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
