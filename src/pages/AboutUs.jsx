import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Cpu,
  Sparkles,
  HeartHandshake,
  ArrowRight,
  Mail,
  User,
} from "lucide-react";

import aboutHeroBg from "../assets/about_hero_bg.webp";
import founderPhoto from "../assets/founder_anjula.webp";
import wickyAboutCtaImg from "../assets/wicky_about_cta.webp";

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
  bio: "Driven by engineering and innovation, focused on building intelligent digital solutions, scalable systems, and technology that empowers the next generation.",
  photo: founderPhoto,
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
            WICKGEN exists to ignite a new generation through technology. We
            transform ideas into modern digital experiences, engineering
            innovative solutions that empower businesses and shape the future.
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
                Igniting a new generation{" "}
                <span className="text-[#86868b]">through technology.</span>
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
                WICKGEN was founded on a vision to light the wick of a new
                generation through technology. We believe in the power of
                engineering and innovation to transform ideas into meaningful
                solutions, empower businesses, and create new possibilities for
                the future.
              </p>
              <p className="text-[#6e6e73]">
                Driven by curiosity, engineering excellence, and a commitment to
                purposeful innovation, we craft modern websites, intuitive
                mobile applications, intelligent business management systems,
                and scalable cloud platforms. Every solution we build is
                designed to simplify complexity, unlock potential, and move
                businesses towards what&apos;s next.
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
        <div className="w-full max-w-[1060px] mx-auto">
          <div className="flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-12 xl:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-xl lg:max-w-[460px] space-y-4 text-center lg:text-left"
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

            <div className="w-full max-w-[390px] shrink-0 flex justify-center">
              <motion.article
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-[390px] rounded-[28px] bg-white overflow-hidden shadow-[0_18px_50px_rgba(15,23,42,0.06)] flex flex-col"
              >
                {/* Founder Photo Slot */}
                <div className="relative w-full aspect-[5/4] bg-gradient-to-br from-[#f2f4f7] via-[#e8ecf2] to-[#dde3ec] flex items-center justify-center overflow-hidden">
                  {founder.photo ? (
                    <img
                      src={founder.photo}
                      alt={founder.name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-center"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center gap-3 text-[#86868b] select-none">
                      <div className="w-20 h-20 rounded-full bg-white/75 backdrop-blur-sm border border-white flex items-center justify-center shadow-[0_8px_24px_rgba(15,23,42,0.05)]">
                        <User
                          className="w-9 h-9 text-[#6e6e73]"
                          strokeWidth={1.4}
                        />
                      </div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6e6e73]/80">
                        Founder Photo
                      </span>
                    </div>
                  )}
                </div>

                {/* Founder Details */}
                <div className="p-6 sm:p-7 flex flex-col gap-5">
                  <div className="space-y-3">
                    <div>
                      <h3 className="text-xl sm:text-[22px] font-bold text-[#1d1d1f] tracking-[-0.025em] font-display leading-snug">
                        {founder.name}
                      </h3>
                      <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#6e6e73] mt-1">
                        {founder.role}
                      </p>
                    </div>

                    <p className="text-[#6e6e73] text-sm sm:text-[15px] leading-relaxed">
                      {founder.bio}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-slate-200/70 flex items-center gap-2.5">
                    <a
                      href="mailto:anjulawickramarachchi@gmail.com"
                      aria-label="Email Anjula Wickramaarachchi"
                      title="anjulawickramarachchi@gmail.com"
                      className="w-9 h-9 rounded-full bg-[#f5f5f7] hover:bg-[#1d1d1f] text-[#1d1d1f] hover:text-white flex items-center justify-center transition-colors duration-200"
                    >
                      <Mail className="w-4 h-4" strokeWidth={1.75} />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/anjula-wickramaarachchi-15041b263?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Anjula Wickramaarachchi on LinkedIn"
                      title="LinkedIn"
                      className="w-9 h-9 rounded-full bg-[#f5f5f7] hover:bg-[#1d1d1f] text-[#1d1d1f] hover:text-white flex items-center justify-center transition-colors duration-200"
                    >
                      <svg
                        className="w-4 h-4 fill-current"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1-2 2 2 2 0 0 1 2-2z" />
                      </svg>
                    </a>
                  </div>
                </div>
              </motion.article>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: CARDLESS APPLE CTA + WICKY COMPANION
          ========================================================================= */}
      <section className="w-full bg-white py-16 sm:py-24 lg:py-32 px-5 sm:px-8 lg:px-12 overflow-x-clip">
        <div className="w-full max-w-[1060px] xl:max-w-[1140px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-12 xl:gap-16"
          >
            {/* Left: Editorial Copy & Button */}
            <div className="max-w-xl flex flex-col items-center lg:items-start text-center lg:text-left gap-6 sm:gap-7">
              <div className="space-y-4">
                <h3 className="text-[clamp(1.85rem,1.2rem+2.5vw,3rem)] font-bold text-[#1d1d1f] tracking-[-0.04em] font-display leading-[1.08]">
                  Empower your future with WICKGEN.
                </h3>
                <p className="text-[#6e6e73] text-sm sm:text-base md:text-lg leading-relaxed max-w-lg mx-auto lg:mx-0">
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
            </div>

            {/* Right: WICKY Companion */}
            <div className="shrink-0 flex flex-col items-center justify-center relative">
              <img
                src={wickyAboutCtaImg}
                alt="WICKY raising a fist in celebration while holding a tablet"
                loading="lazy"
                decoding="async"
                className="w-[235px] sm:w-[290px] lg:w-[320px] xl:w-[360px] max-w-full h-auto object-contain select-none transition-transform duration-500 hover:-translate-y-1"
              />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
