import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import laptopImg from "../assets/laptop.webp";
import phoneImg from "../assets/mobile.webp";
import wickyImg from "../assets/wicky.webp";

const AUTOPLAY_MS = 5000;

const SLIDES = [
  {
    id: "laptop",
    shortLabel: "Dashboard",
    title: "FITGENCORE DASHBOARD",
    desc: "Manage your gym, operations, finances and growth – all in one powerful platform.",
    cta: "Explore Dashboard",
    image: laptopImg,
    alt: "FITGENCORE Analytics Dashboard on Laptop",
    glowBg:
      "radial-gradient(ellipse 55% 50% at 50% 52%, rgba(100,116,139,0.11) 0%, rgba(148,163,184,0.05) 45%, transparent 72%)",
    angleY: 0,
    angleX: 0,
    detailsOnLeft: false,
    stageWidthClass: "w-full md:flex-1 md:min-w-0 max-w-[840px]",
    imgClass:
      "w-full h-auto max-h-[220px] sm:max-h-[320px] md:max-h-[400px] lg:max-h-[480px] xl:max-h-[520px] object-contain",
  },
  {
    id: "phone",
    shortLabel: "Mobile App",
    title: "FITGENCORE APP",
    desc: "Train smarter, track your progress, connect with trainers and gyms, take on challenges, and engage with your fitness community.",
    cta: "Explore App",
    image: phoneImg,
    alt: "FITGENCORE Mobile App on Smartphone",
    glowBg:
      "radial-gradient(ellipse 55% 50% at 50% 52%, rgba(100,116,139,0.11) 0%, rgba(148,163,184,0.05) 45%, transparent 72%)",
    angleY: -14,
    angleX: 3,
    detailsOnLeft: true,
    stageWidthClass: "w-full md:w-auto flex justify-center",
    imgClass:
      "h-[225px] sm:h-[320px] md:h-[400px] lg:h-[465px] xl:h-[505px] w-auto max-w-full object-contain",
  },
  {
    id: "wicky",
    shortLabel: "WICKY AI",
    title: "WICKY AI",
    desc: "Your AI companion to simplify operations, answer faster and help you grow.",
    cta: "Explore WICKY AI",
    image: wickyImg,
    alt: "WICKY AI Companion",
    glowBg:
      "radial-gradient(ellipse 55% 50% at 50% 52%, rgba(100,116,139,0.11) 0%, rgba(148,163,184,0.05) 45%, transparent 72%)",
    angleY: -18,
    angleX: 3,
    detailsOnLeft: false,
    stageWidthClass: "w-full md:w-auto flex justify-center",
    imgClass:
      "h-[220px] sm:h-[310px] md:h-[385px] lg:h-[445px] xl:h-[485px] w-auto max-w-full object-contain",
  },
];

export default function FitGenCoreInteractiveShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Preload & decode all mockup images ahead of transitions for stutter-free swaps
  useEffect(() => {
    SLIDES.forEach((slide) => {
      const img = new Image();
      img.src = slide.image;
      if (typeof img.decode === "function") {
        img.decode().catch(() => {});
      }
    });
  }, []);

  // Auto-advance continuously regardless of whether the viewer has scrolled to this section
  useEffect(() => {
    if (isPaused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, AUTOPLAY_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, activeIndex]);

  const currentSlide = SLIDES[activeIndex];
  const has3DAngle = currentSlide.angleY !== 0 || currentSlide.angleX !== 0;
  const mockupEnterX = currentSlide.detailsOnLeft ? 280 : -280;
  const detailsEnterX = currentSlide.detailsOnLeft ? 18 : -18;
  const slideExitX = currentSlide.detailsOnLeft ? -90 : 90;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="FITGENCORE Ecosystem Showcase"
      className="relative w-full mt-6 sm:mt-8 select-none [contain:layout_style]"
    >
      {/* Floating Hardware Stage — Responsive Minimum Height (Prevents Text Clipping on Small Screens & Zoom) */}
      <div className="relative w-full overflow-x-clip px-5 sm:px-10 lg:px-16 xl:px-20 min-h-[480px] sm:min-h-[540px] md:min-h-[465px] lg:min-h-[515px] xl:min-h-[555px] py-4 md:py-0 flex items-center justify-center">
        {/* Zero-Cost Pure CSS Radial Ambient Glow (No Expensive Filter Blur) */}
        <div
          aria-hidden="true"
          style={{ background: currentSlide.glowBg }}
          className="pointer-events-none absolute inset-0"
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${activeIndex + 1} of ${SLIDES.length} — ${currentSlide.title}`}
            exit={{
              opacity: 0,
              x: slideExitX,
              transition: { duration: 0.42, ease: [0.4, 0, 0.2, 1] },
            }}
            className={`relative z-10 w-full max-w-[1260px] mx-auto flex flex-col ${
              currentSlide.detailsOnLeft ? "md:flex-row-reverse" : "md:flex-row"
            } items-center justify-center gap-7 md:gap-8 lg:gap-12 xl:gap-14`}
          >
            {/* Stage 1: Mockup Sweeps In Smoothly */}
            <div
              className={`${currentSlide.stageWidthClass} relative flex items-center justify-center`}
            >
              <motion.div
                initial={{
                  opacity: 0,
                  x: mockupEnterX,
                  rotateY: 0,
                  rotateX: 0,
                  scale: 0.94,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                  rotateY: currentSlide.angleY,
                  rotateX: currentSlide.angleX,
                  scale: 1,
                }}
                transition={{
                  duration: 0.95,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={
                  has3DAngle
                    ? {
                        transformPerspective: 1000,
                        transformStyle: "preserve-3d",
                      }
                    : undefined
                }
                className="w-full flex flex-col items-center justify-center will-change-transform"
              >
                <img
                  src={currentSlide.image}
                  alt={currentSlide.alt}
                  loading="eager"
                  decoding="async"
                  draggable={false}
                  className={currentSlide.imgClass}
                />
                {/* Lightweight Studio Contact Shadow (Zero CSS Filter Cost) */}
                <div
                  aria-hidden="true"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, rgba(15,23,42,0.18) 0%, transparent 70%)",
                  }}
                  className="w-[70%] max-w-[460px] h-5 -mt-2 pointer-events-none"
                />
              </motion.div>
            </div>

            {/* Stage 2: Cardless Details Pop Up Smoothly Right After Mockup Enters */}
            <motion.div
              initial={{
                opacity: 0,
                x: detailsEnterX,
                y: 20,
                scale: 0.94,
              }}
              animate={{
                opacity: 1,
                x: 0,
                y: 0,
                scale: 1,
              }}
              transition={{
                duration: 0.68,
                delay: 0.42,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="w-full max-w-[380px] md:w-[300px] lg:w-[370px] xl:w-[410px] shrink-0 flex flex-col items-center md:items-start text-center md:text-left space-y-3.5 sm:space-y-4 will-change-transform"
            >
              <p className="text-[#515154] text-[15px] sm:text-[17px] lg:text-[20px] leading-[1.55] font-normal">
                {currentSlide.desc}
              </p>

              <Link
                to="/fitgencore"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                onFocus={() => setIsPaused(true)}
                onBlur={() => setIsPaused(false)}
                className="pt-1 inline-flex items-center gap-2 text-sm sm:text-[15px] lg:text-base font-semibold text-[#1d1d1f] hover:text-[#0071e3] transition-colors group/link focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 rounded-full"
              >
                <span>{currentSlide.cta}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-0.5" />
              </Link>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Apple.com Minimal Light Frosted Pill Indicator (Auto-Synced & Clickable) */}
      <div className="mt-4 sm:mt-6 flex items-center justify-center px-4">
        <nav
          aria-label="Choose a FITGENCORE mockup slide"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              setIsPaused(false);
            }
          }}
          className="inline-flex flex-wrap items-center justify-center max-w-full gap-1 sm:gap-1.5 p-1.5 rounded-full bg-[#f5f5f7] border border-slate-200/90 shadow-[0_10px_28px_rgba(15,23,42,0.08)]"
        >
          {SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-current={isActive ? "true" : undefined}
                aria-label={`Show ${slide.title}`}
                className={`touch-manipulation relative min-h-[40px] sm:min-h-[36px] px-2.5 sm:px-4 py-1.5 rounded-full inline-flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-semibold transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${
                  isActive
                    ? "bg-[#1d1d1f] text-white shadow-[0_4px_14px_rgba(15,23,42,0.2)]"
                    : "text-slate-600 hover:text-[#1d1d1f] hover:bg-black/[0.04]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`rounded-full transition-all duration-300 ${
                    isActive
                      ? "w-5 h-1.5 bg-white"
                      : "w-1.5 h-1.5 bg-slate-400/70"
                  }`}
                />
                <span>{slide.shortLabel}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
