import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Smartphone,
  Sparkles,
  Zap,
  Maximize2,
  Hand,
  Gauge,
  Bell,
  Layers,
  TrendingUp,
  ArrowRight,
} from "lucide-react";

import mobileHeroIosMockup from "../../assets/mobile_dev_hero_ios.webp";
import mobileHeroAndroidMockup from "../../assets/mobile_dev_hero_android.webp";
import mobileIosScrollWebm from "../../assets/mobile_dev_ios_scroll.webm";
import mobileIosScrollMov from "../../assets/mobile_dev_ios_scroll.mov";
import mobileAndroidScrollWebm from "../../assets/mobile_dev_android_scroll.webm";
import mobileAndroidScrollMov from "../../assets/mobile_dev_android_scroll.mov";
import mobileUnifiedScrollWebm from "../../assets/mobile_dev_unified_scroll.webm";
import mobileUnifiedScrollMov from "../../assets/mobile_dev_unified_scroll.mov";
import { pickTransparentVideo } from "../../utils/videoFormat";

const mobileIosScrollVideo = pickTransparentVideo(mobileIosScrollWebm, mobileIosScrollMov);
const mobileAndroidScrollVideo = pickTransparentVideo(mobileAndroidScrollWebm, mobileAndroidScrollMov);
const mobileUnifiedScrollVideo = pickTransparentVideo(mobileUnifiedScrollWebm, mobileUnifiedScrollMov);
import wickyMobileCtaImg from "../../assets/wicky_mobile_cta.webp";

const iosHighlights = [
  {
    icon: Hand,
    title: "Gesture-First Interactions",
    desc: "Natural swipes, smooth transitions, and tactile responsiveness calibrated for effortless one-handed navigation.",
  },
  {
    icon: Sparkles,
    title: "Modern Interface Craft",
    desc: "Clean typography, balanced layouts, and crisp light and dark mode polish tailored for every iPhone screen.",
  },
  {
    icon: Zap,
    title: "Instant Everyday Speed",
    desc: "Lightweight, fluid screens built to open fast and stay silky-smooth from launch to checkout.",
  },
];

const androidHighlights = [
  {
    icon: Maximize2,
    title: "Adaptive Screen Scaling",
    desc: "Responsive layouts engineered to look sharp across compact phones, tall flagships, and wide screens alike.",
  },
  {
    icon: Smartphone,
    title: "Intuitive Navigation Flow",
    desc: "Clear visual hierarchy, thumb-friendly actions, and smooth motion designed for comfortable everyday use.",
  },
  {
    icon: Gauge,
    title: "Reliable Performance",
    desc: "Consistent, lag-free scrolling and fast response times across modern Android devices.",
  },
];

const unifiedHighlights = [
  {
    icon: Bell,
    title: "Real-Time Connected Flow",
    desc: "Instant notifications, live updates, and seamless continuity that keep users engaged wherever they go.",
  },
  {
    icon: Layers,
    title: "Consistent Brand Polish",
    desc: "Cohesive visuals, smooth micro-interactions, and modern design craft across both iOS and Android.",
  },
  {
    icon: TrendingUp,
    title: "Built to Grow With You",
    desc: "Flexible, future-ready mobile products designed to evolve effortlessly as your audience and features expand.",
  },
];

export default function MobileDev() {
  const iosVideoRef = useRef(null);
  const hasPlayedIosRef = useRef(false);

  const androidVideoRef = useRef(null);
  const hasPlayedAndroidRef = useRef(false);

  const unifiedVideoRef = useRef(null);
  const hasPlayedUnifiedRef = useRef(false);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const observeShowcaseVideo = (videoEl, playedRef) => {
      if (!videoEl) return null;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (
            entry.isIntersecting &&
            entry.intersectionRatio >= 0.35 &&
            !playedRef.current
          ) {
            playedRef.current = true;
            if (videoEl.readyState >= 1) {
              videoEl.currentTime = 0;
            }
            videoEl.play().catch(() => {});
          } else if (!entry.isIntersecting) {
            playedRef.current = false;
            videoEl.pause();
            if (videoEl.readyState >= 1) {
              videoEl.currentTime = 0.001;
            }
          }
        },
        { threshold: [0, 0.35] }
      );
      observer.observe(videoEl);
      return observer;
    };

    const iosObserver = observeShowcaseVideo(
      iosVideoRef.current,
      hasPlayedIosRef
    );
    const androidObserver = observeShowcaseVideo(
      androidVideoRef.current,
      hasPlayedAndroidRef
    );
    const unifiedObserver = observeShowcaseVideo(
      unifiedVideoRef.current,
      hasPlayedUnifiedRef
    );

    return () => {
      iosObserver?.disconnect();
      androidObserver?.disconnect();
      unifiedObserver?.disconnect();
    };
  }, []);

  return (
    <div className="w-full min-h-screen bg-white text-[#1d1d1f] font-sans selection:bg-[#0071e3] selection:text-white">
      {/* =========================================================================
          SECTION 1: PURE APPLE WHITE HERO STAGE (iOS + Android Dual Flagship Showcase)
          ========================================================================= */}
      <section className="relative min-h-[80svh] sm:min-h-[86svh] lg:min-h-[min(92svh,900px)] w-full bg-white flex flex-col items-center justify-center pt-24 sm:pt-28 lg:pt-32 pb-14 sm:pb-20 lg:pb-24 px-5 sm:px-8 lg:px-12 overflow-x-clip">
        <div className="w-full max-w-[1220px] mx-auto flex flex-col lg:flex-row items-center justify-center gap-9 lg:gap-14 xl:gap-24">
          {/* Left: Frameless iOS + Android Dual Mockups with Clean Center Spacing & Apple Ambient Gradient */}
          <div className="w-full max-w-[340px] sm:max-w-[480px] lg:max-w-[540px] xl:max-w-[600px] flex items-end justify-center gap-3 sm:gap-6 lg:gap-7 relative lg:-translate-x-3 xl:-translate-x-5">
            {/* Apple-Style Translucent Multi-Tone Ambient Gradient Behind Hero Phones (Zero-Edge Seamless Radial Bloom) */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
              style={{
                background:
                  "radial-gradient(ellipse 30% 34% at 32% 48%, rgba(14, 165, 233, 0.30) 0%, rgba(56, 189, 248, 0.12) 38%, rgba(56, 189, 248, 0.02) 68%, rgba(56, 189, 248, 0) 100%), radial-gradient(ellipse 34% 38% at 50% 48%, rgba(45, 212, 191, 0.22) 0%, rgba(45, 212, 191, 0.08) 40%, rgba(45, 212, 191, 0.015) 70%, rgba(45, 212, 191, 0) 100%), radial-gradient(ellipse 30% 34% at 68% 52%, rgba(116, 179, 98, 0.28) 0%, rgba(134, 197, 114, 0.10) 38%, rgba(217, 169, 108, 0.02) 68%, rgba(217, 169, 108, 0) 100%)",
              }}
              className="absolute -inset-x-10 -inset-y-10 sm:-inset-x-36 sm:-inset-y-24 z-0 pointer-events-none"
            />

            {/* Left Device: iOS Flagship */}
            <motion.div
              initial={{ opacity: 0, y: 26, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex-1 flex flex-col items-center justify-center will-change-transform"
            >
              <img
                src={mobileHeroIosMockup}
                alt="WICKGEN iOS Mobile App Showcase"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="w-full h-auto object-contain select-none"
              />
              <div
                aria-hidden="true"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(15,23,42,0.18) 0%, transparent 70%)",
                }}
                className="w-[78%] h-3.5 -mt-1 pointer-events-none"
              />
            </motion.div>

            {/* Right Device: Android Flagship */}
            <motion.div
              initial={{ opacity: 0, y: 26, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex-1 flex flex-col items-center justify-center will-change-transform"
            >
              <img
                src={mobileHeroAndroidMockup}
                alt="WICKGEN Android Mobile App Showcase"
                loading="eager"
                decoding="async"
                className="w-full h-auto object-contain select-none"
              />
              <div
                aria-hidden="true"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(15,23,42,0.18) 0%, transparent 70%)",
                }}
                className="w-[78%] h-3.5 -mt-1 pointer-events-none"
              />
            </motion.div>
          </div>

          {/* Right: Iconic Apple Stacked 3-Word Keynote Typography */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center lg:items-start text-center lg:text-left shrink-0"
          >
            <p className="text-base sm:text-lg font-semibold text-[#1d1d1f] tracking-[-0.015em] mb-2">
              Mobile App Development
            </p>

            <h1 className="text-[clamp(2.35rem,1.4rem+3.2vw,3.875rem)] font-bold tracking-[-0.04em] text-[#1d1d1f] leading-[1.03] font-display">
              <span className="block">Fluid.</span>
              <span className="block">Intuitive.</span>
              <span className="block">Effortless.</span>
            </h1>

            <p className="mt-4 text-xs sm:text-[13px] text-[#6e6e73] leading-relaxed max-w-[300px] lg:max-w-[260px]">
              Modern iOS and Android apps crafted with today&apos;s finest
              mobile technologies for every pocket.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <Link to="/contact">
                <button className="px-6 py-3 rounded-full text-xs sm:text-[13px] font-semibold bg-black hover:bg-white text-white hover:text-black border border-black hover:border-slate-300 transition-all duration-300 shadow-[0_8px_24px_rgba(0,0,0,0.16)] hover:shadow-[0_6px_20px_rgba(15,23,42,0.1)] active:scale-95 inline-flex items-center gap-2 group cursor-pointer">
                  <span>Start a Project</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: iOS EXPERIENCE (LEFT CONTENT, RIGHT FRAMELESS SHOWCASE)
          ========================================================================= */}
      <section className="w-full bg-[#f5f5f7] py-16 sm:py-24 lg:py-32 px-5 sm:px-8 lg:px-12 overflow-x-clip">
        <div className="w-full max-w-[1380px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-10 xl:gap-14">
            {/* Left: Editorial Heading & Copy */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 text-center lg:text-left space-y-4 max-w-xl mx-auto lg:mx-0"
            >
              <p className="text-xs sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-[#6e6e73]">
                iOS Experience
              </p>
              <h2 className="text-[clamp(1.85rem,1.1rem+2.8vw,3.375rem)] font-bold tracking-[-0.04em] text-[#1d1d1f] font-display leading-[1.06]">
                Crafted for iPhone.{" "}
                <span className="text-[#86868b]">
                  Smooth down to every gesture.
                </span>
              </h2>
              <p className="text-[#6e6e73] text-base sm:text-lg leading-relaxed">
                We design modern iOS apps that feel right at home on every
                iPhone—pairing refined interfaces, fluid swipe transitions, and
                thoughtful touch ergonomics for an unmistakably effortless
                experience.
              </p>
            </motion.div>

            {/* Right: Frameless iOS Mockup Stage */}
            <motion.div
              initial={{ opacity: 0, x: 32, scale: 0.96 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 w-full flex flex-col items-center justify-center relative"
            >
              <div className="relative w-full max-w-[235px] sm:max-w-[280px] lg:max-w-[300px] flex flex-col items-center">
                {/* Apple-Style Translucent Multi-Tone Ambient Gradient Behind iOS Stage (Zero-Edge Seamless Radial Bloom) */}
                <div
                  aria-hidden="true"
                  style={{
                    background:
                      "radial-gradient(ellipse 34% 32% at 40% 36%, rgba(56, 189, 248, 0.28) 0%, rgba(56, 189, 248, 0.10) 38%, rgba(56, 189, 248, 0.02) 68%, rgba(56, 189, 248, 0) 100%), radial-gradient(ellipse 38% 36% at 50% 50%, rgba(37, 99, 235, 0.24) 0%, rgba(59, 130, 246, 0.09) 40%, rgba(59, 130, 246, 0.02) 70%, rgba(59, 130, 246, 0) 100%), radial-gradient(ellipse 34% 32% at 60% 64%, rgba(139, 92, 246, 0.26) 0%, rgba(99, 102, 241, 0.09) 38%, rgba(99, 102, 241, 0.02) 68%, rgba(99, 102, 241, 0) 100%)",
                  }}
                  className="absolute -inset-x-10 -inset-y-10 sm:-inset-x-36 sm:-inset-y-24 z-0 pointer-events-none"
                />
                <video
                  ref={iosVideoRef}
                  src={mobileIosScrollVideo}
                  muted
                  playsInline
                  preload="metadata"
                  onLoadedMetadata={(e) => {
                    if (!hasPlayedIosRef.current) {
                      e.currentTarget.currentTime = 0.001;
                    }
                  }}
                  aria-label="WICKGEN iOS Travel App Scroll Showcase"
                  className="w-full h-auto aspect-[594/1140] object-contain select-none relative z-10 pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, rgba(15,23,42,0.16) 0%, transparent 70%)",
                  }}
                  className="w-[72%] h-4 -mt-1 relative z-10 pointer-events-none"
                />
              </div>
            </motion.div>
          </div>

          {/* Cardless 3-Column iOS Editorial Pillars */}
          <div className="mt-12 sm:mt-16 lg:mt-20 pt-10 sm:pt-12 border-t border-slate-300/60 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
            {iosHighlights.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.65,
                    delay: i * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="space-y-3"
                >
                  <Icon className="w-6 h-6 text-[#1d1d1f]" strokeWidth={1.75} />
                  <h3 className="text-lg sm:text-xl font-bold text-[#1d1d1f] tracking-[-0.02em] font-display">
                    {item.title}
                  </h3>
                  <p className="text-[#6e6e73] text-sm sm:text-[15px] leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: ANDROID EXPERIENCE (LEFT FRAMELESS SHOWCASE, RIGHT CONTENT)
          ========================================================================= */}
      <section className="w-full bg-white py-16 sm:py-24 lg:py-32 px-5 sm:px-8 lg:px-12 overflow-x-clip">
        <div className="w-full max-w-[1380px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-10 xl:gap-14">
            {/* Left: Frameless Android Mockup Stage */}
            <motion.div
              initial={{ opacity: 0, x: -32, scale: 0.96 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 order-2 lg:order-1 w-full flex flex-col items-center justify-center relative"
            >
              <div className="relative w-full max-w-[235px] sm:max-w-[280px] lg:max-w-[300px] flex flex-col items-center">
                {/* Apple-Style Translucent Multi-Tone Ambient Gradient Behind Android Stage (Zero-Edge Seamless Radial Bloom) */}
                <div
                  aria-hidden="true"
                  style={{
                    background:
                      "radial-gradient(ellipse 34% 32% at 40% 36%, rgba(116, 179, 98, 0.28) 0%, rgba(134, 197, 114, 0.10) 38%, rgba(134, 197, 114, 0.015) 68%, rgba(134, 197, 114, 0) 100%), radial-gradient(ellipse 38% 36% at 50% 50%, rgba(16, 185, 129, 0.22) 0%, rgba(45, 212, 191, 0.08) 40%, rgba(45, 212, 191, 0.015) 70%, rgba(45, 212, 191, 0) 100%), radial-gradient(ellipse 34% 32% at 60% 64%, rgba(217, 169, 108, 0.28) 0%, rgba(251, 146, 60, 0.09) 38%, rgba(251, 146, 60, 0.015) 68%, rgba(251, 146, 60, 0) 100%)",
                  }}
                  className="absolute -inset-x-10 -inset-y-10 sm:-inset-x-36 sm:-inset-y-24 z-0 pointer-events-none"
                />
                <video
                  ref={androidVideoRef}
                  src={mobileAndroidScrollVideo}
                  muted
                  playsInline
                  preload="metadata"
                  onLoadedMetadata={(e) => {
                    if (!hasPlayedAndroidRef.current) {
                      e.currentTarget.currentTime = 0.001;
                    }
                  }}
                  aria-label="WICKGEN Android Shopping App Scroll Showcase"
                  className="w-full h-auto aspect-[588/1140] object-contain select-none relative z-10 pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, rgba(15,23,42,0.18) 0%, transparent 70%)",
                  }}
                  className="w-[72%] h-4 -mt-1 relative z-10 pointer-events-none"
                />
              </div>
            </motion.div>

            {/* Right: Editorial Heading & Copy */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 order-1 lg:order-2 text-center lg:text-left space-y-4 max-w-xl mx-auto lg:mx-0"
            >
              <p className="text-xs sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-[#6e6e73]">
                Android Experience
              </p>
              <h2 className="text-[clamp(1.85rem,1.1rem+2.8vw,3.375rem)] font-bold tracking-[-0.04em] text-[#1d1d1f] font-display leading-[1.06]">
                Built for every pocket.{" "}
                <span className="text-[#86868b]">
                  Adaptive on every display.
                </span>
              </h2>
              <p className="text-[#6e6e73] text-base sm:text-lg leading-relaxed">
                From compact handsets to edge-to-edge flagships, we build modern
                Android applications that adapt naturally to every screen ratio
                while keeping speed, visual clarity, and intuitive flow front
                and center.
              </p>
            </motion.div>
          </div>

          {/* Cardless 3-Column Android Editorial Pillars */}
          <div className="mt-12 sm:mt-16 lg:mt-20 pt-10 sm:pt-12 border-t border-slate-200/80 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
            {androidHighlights.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.65,
                    delay: i * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="space-y-3"
                >
                  <Icon className="w-6 h-6 text-[#1d1d1f]" strokeWidth={1.75} />
                  <h3 className="text-lg sm:text-xl font-bold text-[#1d1d1f] tracking-[-0.02em] font-display">
                    {item.title}
                  </h3>
                  <p className="text-[#6e6e73] text-sm sm:text-[15px] leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: UNIFIED APP EXPERIENCE (LEFT CONTENT, RIGHT FRAMELESS SHOWCASE)
          ========================================================================= */}
      <section className="w-full bg-[#f5f5f7] py-16 sm:py-24 lg:py-32 px-5 sm:px-8 lg:px-12 overflow-x-clip">
        <div className="w-full max-w-[1380px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-10 xl:gap-14">
            {/* Left: Editorial Heading & Copy */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 text-center lg:text-left space-y-4 max-w-xl mx-auto lg:mx-0"
            >
              <p className="text-xs sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-[#6e6e73]">
                Unified App Experience
              </p>
              <h2 className="text-[clamp(1.85rem,1.1rem+2.8vw,3.375rem)] font-bold tracking-[-0.04em] text-[#1d1d1f] font-display leading-[1.06]">
                One vision.{" "}
                <span className="text-[#86868b]">
                  Consistent on iOS and Android.
                </span>
              </h2>
              <p className="text-[#6e6e73] text-base sm:text-lg leading-relaxed">
                Whether your customers open your app on iPhone or Android, your
                brand delivers the same signature polish, smooth real-time
                updates, and effortless journeys built with modern mobile
                technologies.
              </p>
            </motion.div>

            {/* Right: Frameless Transparent Unified Dual-Device Scroll Transition */}
            <motion.div
              initial={{ opacity: 0, x: 32, scale: 0.96 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 w-full flex flex-col items-center justify-center relative"
            >
              <div className="relative w-full max-w-[440px] sm:max-w-[520px] lg:max-w-[560px] xl:max-w-[600px] flex flex-col items-center">
                {/* Apple-Style Translucent Multi-Tone Ambient Gradient Behind Unified Stage (Zero-Edge Seamless Radial Bloom) */}
                <div
                  aria-hidden="true"
                  style={{
                    background:
                      "radial-gradient(ellipse 30% 34% at 34% 48%, rgba(251, 146, 60, 0.28) 0%, rgba(251, 146, 60, 0.10) 38%, rgba(251, 146, 60, 0.015) 68%, rgba(251, 146, 60, 0) 100%), radial-gradient(ellipse 34% 38% at 50% 48%, rgba(244, 114, 182, 0.22) 0%, rgba(244, 114, 182, 0.08) 40%, rgba(244, 114, 182, 0.015) 70%, rgba(244, 114, 182, 0) 100%), radial-gradient(ellipse 30% 34% at 66% 52%, rgba(245, 158, 11, 0.25) 0%, rgba(251, 191, 36, 0.09) 38%, rgba(251, 191, 36, 0.015) 68%, rgba(251, 191, 36, 0) 100%)",
                  }}
                  className="absolute -inset-x-10 -inset-y-10 sm:-inset-x-32 sm:-inset-y-24 z-0 pointer-events-none"
                />
                <video
                  ref={unifiedVideoRef}
                  src={mobileUnifiedScrollVideo}
                  muted
                  playsInline
                  preload="metadata"
                  onLoadedMetadata={(e) => {
                    if (!hasPlayedUnifiedRef.current) {
                      e.currentTarget.currentTime = 0.001;
                    }
                  }}
                  aria-label="WICKGEN Unified iOS and Android Food Delivery App Scroll Showcase"
                  className="w-full h-auto aspect-[1216/1172] object-contain select-none relative z-10 pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, rgba(15,23,42,0.16) 0%, transparent 70%)",
                  }}
                  className="w-[78%] h-4 -mt-1 relative z-10 pointer-events-none"
                />
              </div>
            </motion.div>
          </div>

          {/* Cardless 3-Column Unified Editorial Pillars */}
          <div className="mt-12 sm:mt-16 lg:mt-20 pt-10 sm:pt-12 border-t border-slate-300/60 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
            {unifiedHighlights.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.65,
                    delay: i * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="space-y-3"
                >
                  <Icon className="w-6 h-6 text-[#1d1d1f]" strokeWidth={1.75} />
                  <h3 className="text-lg sm:text-xl font-bold text-[#1d1d1f] tracking-[-0.02em] font-display">
                    {item.title}
                  </h3>
                  <p className="text-[#6e6e73] text-sm sm:text-[15px] leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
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
                  Ready to build your mobile app?
                </h3>
                <p className="text-[#6e6e73] text-sm sm:text-base md:text-lg leading-relaxed max-w-lg mx-auto lg:mx-0">
                  Partner with WICKGEN to design and launch a fast, intuitive
                  mobile experience crafted for iOS and Android.
                </p>
              </div>

              <Link to="/contact">
                <button className="px-8 py-4 rounded-full text-xs sm:text-sm font-semibold tracking-[-0.01em] bg-black hover:bg-white text-white hover:text-black border border-black hover:border-slate-300 transition-all duration-300 shadow-[0_8px_24px_rgba(0,0,0,0.18)] hover:shadow-[0_6px_20px_rgba(15,23,42,0.1)] active:scale-95 inline-flex items-center gap-2 group cursor-pointer">
                  <span>LET&apos;S BUILD</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              </Link>
            </div>

            {/* Right: Thumbs-Up WICKY Companion */}
            <div className="shrink-0 flex flex-col items-center justify-center relative">
              <div className="relative z-10 flex items-center justify-center animate-wicky-float">
                <img
                  src={wickyMobileCtaImg}
                  alt="WICKY giving a thumbs-up for your mobile app"
                  loading="lazy"
                  decoding="async"
                  className="w-[220px] sm:w-[270px] lg:w-[290px] xl:w-[330px] max-w-full h-auto object-contain select-none"
                />
              </div>
              <div
                aria-hidden="true"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(2,132,199,0.2) 0%, transparent 70%)",
                }}
                className="w-40 sm:w-52 h-5 -mt-1 pointer-events-none"
              />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
