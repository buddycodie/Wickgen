import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Monitor,
  Sparkles,
  Zap,
  Smartphone,
  Maximize2,
  Gauge,
  Tablet,
  LayoutGrid,
  Layers,
  ArrowRight,
} from "lucide-react";

import webDevHeroMockup from "../../assets/web_dev_banner.webp";
import webDevIpadMockup from "../../assets/web_dev_ipad.webp";
import webDevIphoneMockup from "../../assets/web_dev_iphone.webp";
import webDevLaptopScrollWebm from "../../assets/web_dev_laptop_scroll.webm";
import webDevLaptopScrollMov from "../../assets/web_dev_laptop_scroll.mov";
import webDevMobileScrollWebm from "../../assets/web_dev_mobile_scroll.webm";
import webDevMobileScrollMov from "../../assets/web_dev_mobile_scroll.mov";
import webDevIpadScrollWebm from "../../assets/web_dev_ipad_scroll.webm";
import webDevIpadScrollMov from "../../assets/web_dev_ipad_scroll.mov";
import { pickTransparentVideo } from "../../utils/videoFormat";

const webDevLaptopScrollVideo = pickTransparentVideo(webDevLaptopScrollWebm, webDevLaptopScrollMov);
const webDevMobileScrollVideo = pickTransparentVideo(webDevMobileScrollWebm, webDevMobileScrollMov);
const webDevIpadScrollVideo = pickTransparentVideo(webDevIpadScrollWebm, webDevIpadScrollMov);
import wickyWebCtaImg from "../../assets/wicky_web_cta.webp";

const desktopHighlights = [
  {
    icon: Monitor,
    title: "Adaptive Widescreen Grids",
    desc: "Fluid layouts that adjust naturally from compact 13-inch laptops to expansive desktop monitors with balanced proportions on every screen.",
  },
  {
    icon: Sparkles,
    title: "Modern Visual Craft",
    desc: "Sharp typography, clean spacing, and silky-smooth transitions built with modern web technologies for an elevated browsing experience.",
  },
  {
    icon: Zap,
    title: "Fast on Every Browser",
    desc: "Lightweight, performance-focused pages engineered to load instantly and feel effortlessly responsive across Chrome, Safari, Edge, and Firefox.",
  },
];

const mobileHighlights = [
  {
    icon: Smartphone,
    title: "Thumb-Friendly Navigation",
    desc: "Intuitive layouts, comfortable tap targets, and smooth scrolling crafted naturally for effortless one-handed browsing.",
  },
  {
    icon: Maximize2,
    title: "Flawless Small-Screen Fit",
    desc: "Every heading, visual, and call to action adapts seamlessly across compact and large iOS and Android screens with zero awkward cropping.",
  },
  {
    icon: Gauge,
    title: "Instant Mobile Speed",
    desc: "Lightweight modern web pages engineered to open fast and stay smooth even on everyday mobile networks.",
  },
];

const tabletHighlights = [
  {
    icon: Tablet,
    title: "Portrait & Landscape Fluidity",
    desc: "Responsive grids that reflow effortlessly whether held upright for reading or turned wide for side-by-side browsing.",
  },
  {
    icon: LayoutGrid,
    title: "Balanced Touch Ergonomics",
    desc: "Generous spacing, crisp interactive panels, and smooth gesture flow crafted specifically for mid-sized tablet displays.",
  },
  {
    icon: Layers,
    title: "Consistent Modern Experience",
    desc: "Sharp retina typography and fluid transitions powered by modern web technologies so your brand feels cohesive across every device.",
  },
];

export default function WebDev() {
  const laptopVideoRef = useRef(null);
  const hasPlayedLaptopRef = useRef(false);

  const mobileVideoRef = useRef(null);
  const hasPlayedMobileRef = useRef(false);

  const ipadVideoRef = useRef(null);
  const hasPlayedIpadRef = useRef(false);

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

    const laptopObserver = observeShowcaseVideo(
      laptopVideoRef.current,
      hasPlayedLaptopRef
    );
    const mobileObserver = observeShowcaseVideo(
      mobileVideoRef.current,
      hasPlayedMobileRef
    );
    const ipadObserver = observeShowcaseVideo(
      ipadVideoRef.current,
      hasPlayedIpadRef
    );

    return () => {
      laptopObserver?.disconnect();
      mobileObserver?.disconnect();
      ipadObserver?.disconnect();
    };
  }, []);

  return (
    <div className="w-full min-h-screen bg-white text-[#1d1d1f] font-sans selection:bg-[#0071e3] selection:text-white">
      {/* =========================================================================
          SECTION 1: PURE APPLE WHITE HERO STAGE (iPad + Laptop + iPhone Trio)
          ========================================================================= */}
      <section className="relative min-h-[80svh] sm:min-h-[86svh] lg:min-h-[min(92svh,900px)] w-full bg-white flex flex-col items-center justify-center pt-24 sm:pt-28 lg:pt-32 pb-14 sm:pb-20 lg:pb-24 px-4 sm:px-8 lg:px-10 xl:px-14 overflow-x-clip">
        <div className="w-full max-w-[1440px] mx-auto flex flex-col lg:flex-row items-center justify-center lg:justify-between gap-8 lg:gap-8 xl:gap-10">
          {/* Left: Apple Trio — iPad + Laptop + iPhone appearing together on one clean floor baseline */}
          <div className="w-full lg:flex-1 lg:min-w-0 max-w-[660px] sm:max-w-[760px] lg:max-w-[850px] xl:max-w-[950px] flex items-end justify-center relative lg:-translate-x-2 xl:-translate-x-4 2xl:-translate-x-8">
            {/* Apple-Style Translucent Multi-Tone Ambient Gradient Behind Trio (Zero-Edge Seamless Radial Bloom) */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
              style={{
                background:
                  "radial-gradient(ellipse 26% 36% at 30% 52%, rgba(56, 189, 248, 0.30) 0%, rgba(56, 189, 248, 0.12) 38%, rgba(56, 189, 248, 0.02) 68%, rgba(56, 189, 248, 0) 100%), radial-gradient(ellipse 32% 40% at 50% 48%, rgba(37, 99, 235, 0.26) 0%, rgba(59, 130, 246, 0.10) 40%, rgba(59, 130, 246, 0.02) 70%, rgba(59, 130, 246, 0) 100%), radial-gradient(ellipse 26% 36% at 70% 52%, rgba(139, 92, 246, 0.28) 0%, rgba(99, 102, 241, 0.10) 38%, rgba(99, 102, 241, 0.02) 68%, rgba(99, 102, 241, 0) 100%)",
              }}
              className="absolute -inset-x-10 -inset-y-10 sm:-inset-x-28 sm:-inset-y-24 lg:-inset-x-36 lg:-inset-y-32 z-0 pointer-events-none"
            />

            {/* iPad Mockup (Before Laptop) */}
            <motion.div
              initial={{
                opacity: 0,
                y: 26,
                scale: 0.95,
                rotateY: 0,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                rotateY: 12,
              }}
              transition={{
                duration: 0.95,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{
                transformPerspective: 2400,
                transformStyle: "preserve-3d",
              }}
              className="relative z-20 -mr-[5.8%] mb-[0.6%] w-[25.5%] flex flex-col items-center justify-center shrink-0 will-change-transform"
            >
              <img
                src={webDevIpadMockup}
                alt="WICKGEN Web Development iPad Showcase"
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
                className="w-[74%] h-3 -mt-1 pointer-events-none"
              />
            </motion.div>

            {/* Laptop Mockup — Whole body turns smoothly right using telephoto 2400px perspective (no edge stretching) */}
            <motion.div
              initial={{
                opacity: 0,
                y: 26,
                scale: 0.95,
                rotateY: 0,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                rotateY: 12,
              }}
              transition={{
                duration: 0.95,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{
                transformPerspective: 2400,
                transformStyle: "preserve-3d",
              }}
              className="relative z-10 w-[69%] flex flex-col items-center justify-center shrink-0 will-change-transform"
            >
              <img
                src={webDevHeroMockup}
                alt="WICKGEN Web Development Laptop Showcase"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="w-full h-auto object-contain select-none"
              />
              <div
                aria-hidden="true"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(15,23,42,0.16) 0%, transparent 70%)",
                }}
                className="w-[74%] h-4 -mt-[3.5%] pointer-events-none"
              />
            </motion.div>

            {/* iPhone Mockup — Appears simultaneously with the iPad & laptop, aligned flush on the exact same baseline */}
            <motion.div
              initial={{ opacity: 0, y: 26, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.95,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative z-20 -ml-[7.5%] mb-[0.6%] w-[19.8%] flex flex-col items-center justify-center shrink-0 will-change-transform"
            >
              <img
                src={webDevIphoneMockup}
                alt="WICKGEN Web Development Mobile Showcase"
                loading="eager"
                decoding="async"
                className="w-full h-auto object-contain select-none"
              />
              <div
                aria-hidden="true"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(15,23,42,0.2) 0%, transparent 70%)",
                }}
                className="w-[68%] h-3 -mt-1 pointer-events-none"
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
              Web Development
            </p>

            <h1 className="text-[clamp(2.35rem,1.4rem+3.2vw,3.875rem)] font-bold tracking-[-0.04em] text-[#1d1d1f] leading-[1.03] font-display">
              <span className="block">Fast.</span>
              <span className="block">Scalable.</span>
              <span className="block">Engineered.</span>
            </h1>

            <p className="mt-4 text-xs sm:text-[13px] text-[#6e6e73] leading-relaxed max-w-[300px] lg:max-w-[260px]">
              Modern, responsive websites crafted with today&apos;s finest web
              technologies for every device.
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
          SECTION 2: LAPTOP & DESKTOP RESPONSIVE SHOWCASE (FRAMELESS APPLE STAGE)
          ========================================================================= */}
      <section className="w-full bg-[#f5f5f7] py-16 sm:py-24 lg:py-32 px-5 sm:px-8 lg:px-12 overflow-x-clip">
        <div className="w-full max-w-[1380px] mx-auto">
          {/* Split Showcase: Left Heading & Content, Right Laptop Mockup */}
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-10 xl:gap-14">
            {/* Left: Editorial Heading & Copy */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 text-center lg:text-left space-y-4"
            >
              <p className="text-xs sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-[#6e6e73]">
                Laptop &amp; Desktop Experience
              </p>
              <h2 className="text-[clamp(1.85rem,1.1rem+2.8vw,3.375rem)] font-bold tracking-[-0.04em] text-[#1d1d1f] font-display leading-[1.06]">
                Designed for the big screen.{" "}
                <span className="text-[#86868b]">
                  Responsive down to every pixel.
                </span>
              </h2>
              <p className="text-[#6e6e73] text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
                We craft modern websites built to shine on every laptop and
                desktop display—pairing spacious adaptive layouts, refined
                typography, and smooth modern web technologies for an effortless
                first impression.
              </p>
            </motion.div>

            {/* Right: Frameless Transparent Laptop Scroll Transition */}
            <motion.div
              initial={{ opacity: 0, x: 32, scale: 0.97 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 w-full flex flex-col items-center lg:items-end justify-center relative"
            >
              <div className="relative w-full max-w-[780px] flex flex-col items-center">
                {/* Apple-Style Translucent Multi-Tone Ambient Gradient Behind Laptop (Zero-Edge Seamless Radial Bloom) */}
                <div
                  aria-hidden="true"
                  style={{
                    background:
                      "radial-gradient(ellipse 28% 36% at 34% 50%, rgba(56, 189, 248, 0.28) 0%, rgba(56, 189, 248, 0.11) 38%, rgba(56, 189, 248, 0.02) 68%, rgba(56, 189, 248, 0) 100%), radial-gradient(ellipse 34% 40% at 50% 48%, rgba(37, 99, 235, 0.24) 0%, rgba(59, 130, 246, 0.09) 40%, rgba(59, 130, 246, 0.02) 70%, rgba(59, 130, 246, 0) 100%), radial-gradient(ellipse 28% 36% at 66% 52%, rgba(129, 140, 248, 0.24) 0%, rgba(99, 102, 241, 0.09) 38%, rgba(99, 102, 241, 0.02) 68%, rgba(99, 102, 241, 0) 100%)",
                  }}
                  className="absolute -inset-x-10 -inset-y-10 sm:-inset-x-28 sm:-inset-y-24 z-0 pointer-events-none"
                />
                <video
                  ref={laptopVideoRef}
                  src={webDevLaptopScrollVideo}
                  muted
                  playsInline
                  preload="metadata"
                  onLoadedMetadata={(e) => {
                    if (!hasPlayedLaptopRef.current) {
                      e.currentTarget.currentTime = 0.001;
                    }
                  }}
                  aria-label="WICKGEN Responsive Laptop Website Scroll Showcase"
                  className="w-full h-auto aspect-[3/2] object-contain select-none relative z-10 pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, rgba(15,23,42,0.16) 0%, transparent 70%)",
                  }}
                  className="w-[72%] h-5 -mt-6 sm:-mt-8 lg:-mt-10 relative z-10 pointer-events-none"
                />
              </div>
            </motion.div>
          </div>

          {/* Cardless 3-Column Editorial Pillars */}
          <div className="mt-12 sm:mt-16 lg:mt-20 pt-10 sm:pt-12 border-t border-slate-300/60 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
            {desktopHighlights.map((item, i) => {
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
          SECTION 3: MOBILE RESPONSIVE EXPERIENCE (LEFT MOCKUP, RIGHT CONTENT)
          ========================================================================= */}
      <section className="w-full bg-white py-16 sm:py-24 lg:py-32 px-5 sm:px-8 lg:px-12 overflow-x-clip">
        <div className="w-full max-w-[1380px] mx-auto">
          {/* Split Showcase: Left Mobile Scroll Transition, Right Heading & Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-10 xl:gap-14">
            {/* Left: Frameless Transparent Mobile Scroll Transition */}
            <motion.div
              initial={{ opacity: 0, x: -32, scale: 0.96 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 order-2 lg:order-1 w-full flex flex-col items-center justify-center relative"
            >
              <div className="relative w-full max-w-[235px] sm:max-w-[280px] lg:max-w-[300px] flex flex-col items-center">
                {/* Apple-Style Translucent Multi-Tone Ambient Gradient Behind Mobile (Zero-Edge Seamless Radial Bloom) */}
                <div
                  aria-hidden="true"
                  style={{
                    background:
                      "radial-gradient(ellipse 34% 32% at 40% 36%, rgba(14, 165, 233, 0.28) 0%, rgba(14, 165, 233, 0.10) 38%, rgba(14, 165, 233, 0.02) 68%, rgba(14, 165, 233, 0) 100%), radial-gradient(ellipse 38% 36% at 50% 50%, rgba(45, 212, 191, 0.24) 0%, rgba(45, 212, 191, 0.09) 40%, rgba(45, 212, 191, 0.02) 70%, rgba(45, 212, 191, 0) 100%), radial-gradient(ellipse 34% 32% at 60% 64%, rgba(251, 146, 60, 0.22) 0%, rgba(251, 146, 60, 0.08) 38%, rgba(251, 146, 60, 0.015) 68%, rgba(251, 146, 60, 0) 100%)",
                  }}
                  className="absolute -inset-x-10 -inset-y-10 sm:-inset-x-36 sm:-inset-y-24 z-0 pointer-events-none"
                />
                <video
                  ref={mobileVideoRef}
                  src={webDevMobileScrollVideo}
                  muted
                  playsInline
                  preload="metadata"
                  onLoadedMetadata={(e) => {
                    if (!hasPlayedMobileRef.current) {
                      e.currentTarget.currentTime = 0.001;
                    }
                  }}
                  aria-label="WICKGEN Responsive Mobile Website Scroll Showcase"
                  className="w-full h-auto aspect-[888/1774] object-contain select-none relative z-10 pointer-events-none"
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
                Mobile Experience
              </p>
              <h2 className="text-[clamp(1.85rem,1.1rem+2.8vw,3.375rem)] font-bold tracking-[-0.04em] text-[#1d1d1f] font-display leading-[1.06]">
                Built for every hand.{" "}
                <span className="text-[#86868b]">Smooth on every touch.</span>
              </h2>
              <p className="text-[#6e6e73] text-base sm:text-lg leading-relaxed">
                Your website should feel just as effortless on a phone as it
                does on a desktop. We design mobile-ready responsive websites
                with crisp readability, intuitive touch navigation, and fast
                modern web technologies that shine on every mobile screen.
              </p>
            </motion.div>
          </div>

          {/* Cardless 3-Column Mobile Editorial Pillars */}
          <div className="mt-12 sm:mt-16 lg:mt-20 pt-10 sm:pt-12 border-t border-slate-200/80 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
            {mobileHighlights.map((item, i) => {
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
          SECTION 4: TABLET & IPAD RESPONSIVE EXPERIENCE (LEFT CONTENT, RIGHT MOCKUP)
          ========================================================================= */}
      <section className="w-full bg-[#f5f5f7] py-16 sm:py-24 lg:py-32 px-5 sm:px-8 lg:px-12 overflow-x-clip">
        <div className="w-full max-w-[1380px] mx-auto">
          {/* Split Showcase: Left Heading & Content, Right iPad Mockup */}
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
                iPad &amp; Tablet Experience
              </p>
              <h2 className="text-[clamp(1.85rem,1.1rem+2.8vw,3.375rem)] font-bold tracking-[-0.04em] text-[#1d1d1f] font-display leading-[1.06]">
                Made for the canvas.{" "}
                <span className="text-[#86868b]">
                  Balanced in every orientation.
                </span>
              </h2>
              <p className="text-[#6e6e73] text-base sm:text-lg leading-relaxed">
                Tablet screens deserve more than a stretched mobile site. We
                craft responsive iPad and tablet experiences that combine the
                clarity of desktop layouts with effortless touch interactivity
                and modern web precision.
              </p>
            </motion.div>

            {/* Right: Frameless Transparent iPad Scroll Transition */}
            <motion.div
              initial={{ opacity: 0, x: 32, scale: 0.96 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 w-full flex flex-col items-center justify-center relative"
            >
              <div className="relative w-full max-w-[285px] sm:max-w-[380px] lg:max-w-[420px] flex flex-col items-center">
                {/* Apple-Style Translucent Multi-Tone Ambient Gradient Behind iPad (Zero-Edge Seamless Radial Bloom) */}
                <div
                  aria-hidden="true"
                  style={{
                    background:
                      "radial-gradient(ellipse 34% 32% at 38% 38%, rgba(251, 146, 60, 0.25) 0%, rgba(251, 146, 60, 0.09) 38%, rgba(251, 146, 60, 0.015) 68%, rgba(251, 146, 60, 0) 100%), radial-gradient(ellipse 38% 36% at 50% 50%, rgba(244, 114, 182, 0.22) 0%, rgba(244, 114, 182, 0.08) 40%, rgba(244, 114, 182, 0.015) 70%, rgba(244, 114, 182, 0) 100%), radial-gradient(ellipse 34% 32% at 62% 62%, rgba(99, 102, 241, 0.24) 0%, rgba(99, 102, 241, 0.09) 38%, rgba(99, 102, 241, 0.015) 68%, rgba(99, 102, 241, 0) 100%)",
                  }}
                  className="absolute -inset-x-10 -inset-y-10 sm:-inset-x-32 sm:-inset-y-24 z-0 pointer-events-none"
                />
                <video
                  ref={ipadVideoRef}
                  src={webDevIpadScrollVideo}
                  muted
                  playsInline
                  preload="metadata"
                  onLoadedMetadata={(e) => {
                    if (!hasPlayedIpadRef.current) {
                      e.currentTarget.currentTime = 0.001;
                    }
                  }}
                  aria-label="WICKGEN Responsive iPad Website Scroll Showcase"
                  className="w-full h-auto aspect-[3/4] object-contain select-none relative z-10 pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, rgba(15,23,42,0.16) 0%, transparent 70%)",
                  }}
                  className="w-[74%] h-4 -mt-1 relative z-10 pointer-events-none"
                />
              </div>
            </motion.div>
          </div>

          {/* Cardless 3-Column Tablet Editorial Pillars */}
          <div className="mt-12 sm:mt-16 lg:mt-20 pt-10 sm:pt-12 border-t border-slate-300/60 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
            {tabletHighlights.map((item, i) => {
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
                  Ready to build your modern website?
                </h3>
                <p className="text-[#6e6e73] text-sm sm:text-base md:text-lg leading-relaxed max-w-lg mx-auto lg:mx-0">
                  Partner with WICKGEN to design and deliver a fast, responsive
                  website crafted for every screen.
                </p>
              </div>

              <Link to="/contact">
                <button className="px-8 py-4 rounded-full text-xs sm:text-sm font-semibold tracking-[-0.01em] bg-black hover:bg-white text-white hover:text-black border border-black hover:border-slate-300 transition-all duration-300 shadow-[0_8px_24px_rgba(0,0,0,0.18)] hover:shadow-[0_6px_20px_rgba(15,23,42,0.1)] active:scale-95 inline-flex items-center gap-2 group cursor-pointer">
                  <span>LET&apos;S BUILD</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              </Link>
            </div>

            {/* Right: WICKY Gesturing Toward the CTA */}
            <div className="shrink-0 flex flex-col items-center justify-center relative">
              <div className="relative z-10 flex items-center justify-center animate-wicky-float">
                <img
                  src={wickyWebCtaImg}
                  alt="WICKY inviting you to build your modern website"
                  loading="lazy"
                  decoding="async"
                  className="w-[240px] sm:w-[300px] lg:w-[320px] xl:w-[370px] max-w-full h-auto object-contain select-none"
                />
              </div>
              <div
                aria-hidden="true"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(2,132,199,0.16) 0%, transparent 70%)",
                }}
                className="w-44 sm:w-56 h-4 -mt-2 pointer-events-none"
              />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
