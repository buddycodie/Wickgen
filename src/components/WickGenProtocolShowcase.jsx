import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Pause, Play } from "lucide-react";

import wickyPushVideo from "../assets/wicky_push_turn.webm";
import wickyScanVideo from "../assets/wicky_binocular_scan.webm";
import wickyDeliveryVideo from "../assets/wicky_delivery_popup.webm";

const PROTOCOLS = [
  {
    id: "performance",
    index: "01",
    shortLabel: "Performance",
    protocolName: "PERFORMANCE PROTOCOL",
    title: "Speed without compromise.",
    desc: "Every millisecond matters. We engineer high-performance digital experiences built for responsiveness, seamless interactions, and exceptional efficiency across every device.",
    accentText: "text-[#0071e3]",
    glowBg:
      "radial-gradient(ellipse 52% 48% at 50% 48%, rgba(0,113,227,0.08) 0%, rgba(56,189,248,0.04) 46%, transparent 72%)",
  },
  {
    id: "security",
    index: "02",
    shortLabel: "Security",
    protocolName: "SECURITY PROTOCOL",
    title: "Innovation without vulnerability.",
    desc: "Security isn't an afterthought. We integrate intelligent protection, secure development practices, and resilient architectures into the foundation of every digital solution.",
    accentText: "text-cyan-600",
    glowBg:
      "radial-gradient(ellipse 52% 48% at 50% 48%, rgba(6,182,212,0.09) 0%, rgba(20,184,166,0.04) 46%, transparent 72%)",
  },
  {
    id: "delivery",
    index: "03",
    shortLabel: "Delivery",
    protocolName: "DELIVERY PROTOCOL",
    title: "From vision to reality. Faster.",
    desc: "Great ideas deserve extraordinary execution. Through agile engineering, continuous collaboration, and streamlined development, we transform complex challenges into powerful digital products.",
    accentText: "text-indigo-600",
    glowBg:
      "radial-gradient(ellipse 52% 48% at 50% 48%, rgba(99,102,241,0.09) 0%, rgba(139,92,246,0.04) 46%, transparent 72%)",
  },
];

// Measured hand-push progress inside Wicky_New_Design_Push_and_Turn_Transparent.webm (1280x720, 5.0s):
// Hands travel from x=636 (49.7%) at t=0.0s to x=1088 (85.0%) at t=1.5s => 35.3% of video width,
// then WICKY turns to face the viewer cleanly from t=1.5s to t=2.5s and smiles until t=5.0s.
const VIDEO_HAND_TRAVEL_RATIO = 0.353;
const VIDEO_RIGHT_TRIM_RATIO = 0.135;
const VIDEO_PUSH_DURATION_S = 1.5;
const VIDEO_TURN_COMPLETE_S = 2.3;
const DETAILS_DWELL_MS = 5200;
const POPUP_DISAPPEAR_SYNC_S = 4.38;

// Fritsch-Carlson monotone cubic Hermite interpolation matching exact video fingertip frames:
// (0.0s -> 0.000), (0.5s -> 0.150), (1.0s -> 0.655), (1.5s -> 1.000)
function evaluateVideoPushProgress(t) {
  if (t <= 0) return 0;
  if (t >= VIDEO_PUSH_DURATION_S) return 1;

  const h = 0.5;
  const evalHermite = (u, y0, y1, m0, m1) => {
    const u2 = u * u;
    const u3 = u2 * u;
    const h00 = 2 * u3 - 3 * u2 + 1;
    const h10 = u3 - 2 * u2 + u;
    const h01 = -2 * u3 + 3 * u2;
    const h11 = u3 - u2;
    return h00 * y0 + h10 * h * m0 + h01 * y1 + h11 * h * m1;
  };

  if (t < 0.5) {
    return evalHermite(t / h, 0, 0.15, 0, 0.463);
  }
  if (t < 1.0) {
    return evalHermite((t - 0.5) / h, 0.15, 0.655, 0.463, 0.82);
  }
  return evalHermite((t - 1.0) / h, 0.655, 1, 0.82, 0);
}

// Self-contained slide component so each protocol owns isolated refs, video element, and choreography state.
// Prevents exiting slides (e.g. 03 -> 01) from ever being mutated or leaking text into the next slide's entrance.
function ProtocolSlide({
  protocol,
  slideIndex,
  slideKey,
  stageWidth,
  isPaused,
  onReadyToAdvance,
}) {
  const isFirst = slideIndex === 0;
  const isSecond = slideIndex === 1;
  const isThird = slideIndex === 2;
  const hasPopupVideo = isSecond || isThird;
  // Protocol 01: "heading-left" -> "wicky-push" -> "details"
  // Protocols 02 & 03: "center-pop" -> "details"
  const [phase, setPhase] = useState(isFirst ? "heading-left" : "center-pop");
  const [isPopupVideoActive, setIsPopupVideoActive] = useState(false);

  const videoRef = useRef(null);
  const popupVideoRef = useRef(null);
  const headingPushRef = useRef(null);
  const videoPushRef = useRef(null);

  const isCompact = stageWidth < 640;
  const isMedium = stageWidth >= 640 && stageWidth < 1024;

  // Responsive Protocol 01 push video width & travel geometry (zero clipping on every breakpoint)
  const videoWidth = isCompact ? 196 : isMedium ? 310 : 440;
  const videoSlide = isCompact ? 12 : isMedium ? 26 : 36;
  const handTravel = Math.round(videoWidth * VIDEO_HAND_TRAVEL_RATIO);
  const totalPush = handTravel + videoSlide;

  // Responsive Protocol 02 popup-and-scan WICKY geometry (right side, character occupies 29.7%..70.0% of frame)
  const scanVideoWidth = isCompact
    ? 225
    : isMedium
      ? 370
      : Math.min(580, Math.round(stageWidth * 0.49));
  const scanLeftFromCenter = Math.min(
    Math.round(stageWidth * 0.495 - scanVideoWidth * 0.7),
    isCompact ? 42 : isMedium ? 108 : 180
  );

  // Responsive Protocol 03 delivery WICKY geometry (left side, solid body 35.6%..64.4%, speed lines 26.7%..73.4%)
  const deliveryVideoWidth = isCompact
    ? 205
    : isMedium
      ? 340
      : Math.min(516, Math.round(stageWidth * 0.44));
  const deliveryRightFromCenter = Math.min(
    Math.round(stageWidth * 0.495 - deliveryVideoWidth * 0.734),
    isCompact ? 46 : isMedium ? 115 : 204
  );

  // Keep latest geometry in a ref for the 60fps video sync loop without restarting playback on resize
  const geomRef = useRef({ videoSlide, totalPush });
  useEffect(() => {
    geomRef.current = { videoSlide, totalPush };
  }, [videoSlide, totalPush]);

  // Trigger entrance beat once this slide actually mounts (after previous slide has fully exited)
  useEffect(() => {
    const timer = window.setTimeout(
      () => {
        if (isFirst) {
          setPhase("wicky-push");
        } else {
          setPhase("details");
          // Protocols 02 & 03 wait until WICKY's popup video reaches its disappear beat before advancing
          if (!hasPopupVideo) {
            onReadyToAdvance(slideKey, DETAILS_DWELL_MS);
          }
        }
      },
      isFirst ? 720 : 1150
    );

    return () => window.clearTimeout(timer);
  }, [isFirst, hasPopupVideo, slideKey, onReadyToAdvance]);

  // Protocols 02 & 03: Pop up WICKY with details, hold if paused, and advance at the exact frame WICKY disappears
  useEffect(() => {
    if (!hasPopupVideo || phase !== "details") return;

    const video = popupVideoRef.current;
    let rafId = 0;
    let notified = false;
    let hasStarted = false;

    const triggerDisappearTogether = () => {
      if (notified) return;
      notified = true;
      onReadyToAdvance(slideKey, 0);
    };

    const startTimer = window.setTimeout(() => {
      hasStarted = true;
      setIsPopupVideoActive(true);
      if (video && !isPaused) {
        try {
          if (video.currentTime >= POPUP_DISAPPEAR_SYNC_S) {
            video.currentTime = 0;
          }
        } catch {
          // Ignore seek errors before metadata is loaded
        }
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {});
        }
      }
    }, 40);

    const watch = () => {
      if (video && hasStarted && !isPaused) {
        if (video.ended || video.currentTime >= POPUP_DISAPPEAR_SYNC_S) {
          triggerDisappearTogether();
          return;
        }
      }
      rafId = window.requestAnimationFrame(watch);
    };
    rafId = window.requestAnimationFrame(watch);

    const handleEnded = () => {
      if (!isPaused) triggerDisappearTogether();
    };
    if (video) {
      video.addEventListener("ended", handleEnded);
    }

    // Failsafe if browser throttles video playback while unpaused
    const fallbackTimer = isPaused
      ? null
      : window.setTimeout(triggerDisappearTogether, 5400);

    return () => {
      window.clearTimeout(startTimer);
      window.cancelAnimationFrame(rafId);
      if (fallbackTimer !== null) window.clearTimeout(fallbackTimer);
      if (video) {
        video.removeEventListener("ended", handleEnded);
      }
    };
  }, [hasPopupVideo, phase, isPaused, slideKey, onReadyToAdvance]);

  // Keep Protocol 02 & 03 WICKY videos cleanly paused/resumed when the user toggles Pause/Play
  useEffect(() => {
    if (!hasPopupVideo || !isPopupVideoActive) return;
    const video = popupVideoRef.current;
    if (!video) return;

    if (isPaused) {
      video.pause();
    } else if (video.paused && !video.ended) {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {});
      }
    }
  }, [hasPopupVideo, isPopupVideoActive, isPaused]);

  // Frame-locked WICKY video push + turn-to-viewer sync loop for Protocol 01
  useEffect(() => {
    if (!isFirst) return;

    if (phase === "heading-left") {
      if (headingPushRef.current) {
        headingPushRef.current.style.transform = `translate3d(${-geomRef.current.totalPush}px, 0, 0)`;
      }
      if (videoPushRef.current) {
        videoPushRef.current.style.transform = `translate3d(${-geomRef.current.videoSlide}px, -54%, 0)`;
      }
      if (videoRef.current) {
        videoRef.current.pause();
        try {
          videoRef.current.currentTime = 0;
        } catch {
          // Ignore seek errors before metadata is loaded
        }
      }
      return;
    }

    if (phase !== "wicky-push") return;

    const video = videoRef.current;
    if (video) {
      try {
        video.currentTime = 0;
      } catch {
        // Ignore seek errors before metadata is loaded
      }
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {});
      }
    }

    let rafId = 0;
    let revealed = false;
    const startPerf = performance.now();

    const finishPush = () => {
      if (revealed) return;
      revealed = true;
      if (headingPushRef.current) {
        headingPushRef.current.style.transform = "translate3d(0px, 0, 0)";
      }
      if (videoPushRef.current) {
        videoPushRef.current.style.transform = "translate3d(0px, -54%, 0)";
      }
      setPhase("details");
      onReadyToAdvance(slideKey, DETAILS_DWELL_MS);
    };

    const step = () => {
      const elapsedS = (performance.now() - startPerf) / 1000;
      const vidTime =
        video && !video.paused && video.currentTime > 0
          ? video.currentTime
          : elapsedS;

      const progress = evaluateVideoPushProgress(vidTime);
      const { videoSlide: slide, totalPush: push } = geomRef.current;

      const headingX = -push * (1 - progress);
      const videoX = -slide * (1 - progress);

      if (headingPushRef.current) {
        headingPushRef.current.style.transform = `translate3d(${headingX.toFixed(2)}px, 0, 0)`;
      }
      if (videoPushRef.current) {
        videoPushRef.current.style.transform = `translate3d(${videoX.toFixed(2)}px, -54%, 0)`;
      }

      if (vidTime >= VIDEO_TURN_COMPLETE_S) {
        finishPush();
        return;
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);

    const fallbackTimer = window.setTimeout(finishPush, 3400);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(fallbackTimer);
    };
  }, [isFirst, phase, slideKey, onReadyToAdvance]);

  // Vertical center offset while heading is alone before moving up to reveal details
  const centerStageY = isCompact ? 62 : 76;
  const isDetailsVisible = phase === "details";
  const isWickyVisible =
    isFirst && (phase === "wicky-push" || phase === "details");
  const headingTargetY = isDetailsVisible ? 0 : centerStageY;
  const restHeadingX = !isFirst || phase === "details" ? 0 : -totalPush;
  const restVideoX = phase === "details" ? 0 : -videoSlide;

  return (
    <motion.div
      role="group"
      aria-roledescription="slide"
      aria-label={`${slideIndex + 1} of ${PROTOCOLS.length} — ${protocol.index} ${protocol.protocolName}`}
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        transition: { duration: hasPopupVideo ? 0.42 : 0.24, ease: [0.4, 0, 1, 1] },
      }}
      className="relative z-10 w-full flex flex-col items-center"
    >
      {/* Stage 1: Protocol Heading (+ WICKY transparent WebM pushing 01 from left to center & turning to face viewer) */}
      <motion.div
        initial={{
          opacity: 0,
          y: centerStageY + 18,
          scale: 0.92,
        }}
        animate={{
          opacity: 1,
          y: headingTargetY,
          scale: 1,
        }}
        transition={{
          duration: 0.68,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="relative inline-flex items-center justify-center will-change-transform"
      >
        {/* WICKY Transparent Push & Turn Video (Anchored to the exact centered left edge of 01 heading) */}
        {isFirst && (
          <div
            ref={videoPushRef}
            aria-hidden="true"
            style={{
              width: `${videoWidth}px`,
              right: "100%",
              marginRight: `-${Math.round(videoWidth * VIDEO_RIGHT_TRIM_RATIO)}px`,
              transform: `translate3d(${restVideoX}px, -54%, 0)`,
            }}
            className={`pointer-events-none absolute top-1/2 z-20 will-change-transform transition-opacity duration-300 ${
              isWickyVisible ? "opacity-100" : "opacity-0"
            }`}
          >
            <motion.div
              initial={{ scale: 1, x: 0, y: 0 }}
              animate={
                isDetailsVisible
                  ? {
                      scale: isCompact ? 1.16 : isMedium ? 1.24 : 1.34,
                      x: isCompact ? -8 : isMedium ? -18 : -36,
                      y: isCompact ? 34 : isMedium ? 54 : 80,
                    }
                  : { scale: 1, x: 0, y: 0 }
              }
              transition={{
                duration: 0.72,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ transformOrigin: "78% 26%" }}
              className="w-full will-change-transform"
            >
              <video
                ref={videoRef}
                src={wickyPushVideo}
                muted
                playsInline
                preload="auto"
                className="w-full h-auto block"
              />
            </motion.div>
          </div>
        )}

        {/* Heading Wrapper (Enters from left side, frame-locked to WICKY's hands, then morphs small & light above details) */}
        <div
          ref={headingPushRef}
          style={{
            transform: `translate3d(${restHeadingX}px, 0, 0)`,
          }}
          className="relative z-10 flex items-center justify-center will-change-transform"
        >
          {/* Hero Bold Heading during push / center-pop -> smoothly shrinks away once details appear */}
          <motion.div
            aria-hidden={isDetailsVisible}
            initial={
              isFirst
                ? { opacity: 0, x: -56, scale: 1 }
                : { opacity: 1, x: 0, scale: 1 }
            }
            animate={
              isDetailsVisible
                ? { opacity: 0, x: 0, scale: 0.45 }
                : { opacity: 1, x: 0, scale: 1 }
            }
            transition={{
              duration: isDetailsVisible ? 0.44 : 0.62,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="inline-flex items-baseline gap-2.5 sm:gap-3.5 text-center whitespace-nowrap will-change-transform"
          >
            <span
              className={`font-mono text-lg sm:text-3xl lg:text-[34px] xl:text-[38px] font-extrabold tracking-tight ${protocol.accentText}`}
            >
              {protocol.index}
            </span>
            <span className="font-mono text-base sm:text-2xl lg:text-[28px] xl:text-[32px] font-light text-slate-300">
              /
            </span>
            <span className="font-display text-lg sm:text-3xl lg:text-[34px] xl:text-[38px] font-bold tracking-[-0.03em] text-[#1d1d1f] uppercase">
              {protocol.protocolName}
            </span>
          </motion.div>

          {/* Crisp Small Non-Bold Label once moved up above details */}
          <motion.h4
            initial={{ opacity: 0, scale: 1.35 }}
            animate={
              isDetailsVisible
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 1.35 }
            }
            transition={{
              duration: 0.52,
              delay: isDetailsVisible ? 0.1 : 0,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="pointer-events-none absolute inset-0 flex items-center justify-center whitespace-nowrap will-change-transform"
          >
            <span className="inline-flex items-baseline gap-2 font-mono text-xs sm:text-[13px] lg:text-sm font-normal tracking-[0.18em] uppercase text-[#6e6e73]">
              <span className={protocol.accentText}>{protocol.index}</span>
              <span className="text-slate-300">/</span>
              <span>{protocol.protocolName}</span>
            </span>
          </motion.h4>
        </div>
      </motion.div>

      {/* Stage 2: Cardless Details Reveal Below the Centered Heading */}
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.98 }}
        animate={
          isDetailsVisible
            ? { opacity: 1, y: 0, scale: 1 }
            : { opacity: 0, y: 28, scale: 0.98 }
        }
        transition={{
          duration: 0.65,
          delay: isDetailsVisible ? 0.18 : 0,
          ease: [0.16, 1, 0.3, 1],
        }}
        aria-hidden={!isDetailsVisible}
        className="mt-2 sm:mt-3 w-full max-w-3xl mx-auto px-4 text-center flex flex-col items-center will-change-transform"
      >
        {/* Bold Editorial Subheadline */}
        <h5 className="text-2xl sm:text-4xl lg:text-[42px] font-bold text-[#1d1d1f] tracking-[-0.035em] font-display leading-[1.1]">
          {protocol.title}
        </h5>

        {/* Editorial Description */}
        <p className="mt-3.5 text-[#515154] text-base sm:text-[17px] lg:text-[19px] leading-[1.6] max-w-2xl font-normal">
          {protocol.desc}
        </p>
      </motion.div>

      {/* Protocols 02 & 03: WICKY Popup Video — Pops up with details and disappears cleanly with them */}
      {hasPopupVideo && (
        <div
          aria-hidden="true"
          style={
            isSecond
              ? {
                  width: `${scanVideoWidth}px`,
                  left: "50%",
                  marginLeft: `${scanLeftFromCenter}px`,
                }
              : {
                  width: `${deliveryVideoWidth}px`,
                  right: "50%",
                  marginRight: `${deliveryRightFromCenter}px`,
                }
          }
          className={`pointer-events-none absolute top-1/2 -translate-y-1/2 z-20 transition-opacity duration-200 ${
            isPopupVideoActive ? "opacity-100" : "opacity-0"
          }`}
        >
          <video
            ref={popupVideoRef}
            src={isSecond ? wickyScanVideo : wickyDeliveryVideo}
            muted
            playsInline
            preload="auto"
            className="w-full h-auto block"
          />
        </div>
      )}
    </motion.div>
  );
}

export default function WickGenProtocolShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [runNonce, setRunNonce] = useState(0);
  const [advanceInfo, setAdvanceInfo] = useState({
    key: null,
    dwellMs: DETAILS_DWELL_MS,
  });
  const [isPaused, setIsPaused] = useState(false);
  const [stageWidth, setStageWidth] = useState(1120);

  const stageRef = useRef(null);
  const hasEntered = useInView(stageRef, { amount: 0.25, once: true });
  const isSectionVisible = useInView(stageRef, { amount: 0.08, once: false });

  // Track stage width cleanly for responsive video sizing & push travel
  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect?.width;
      if (width) {
        setStageWidth(width);
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const current = PROTOCOLS[activeIndex];
  const slideKey = `${current.id}-${runNonce}`;

  // Keep latest visibility/pause/slideKey in refs so handleReadyToAdvance stays referentially stable
  const runtimeRef = useRef({ isPaused, isSectionVisible, slideKey });
  useEffect(() => {
    runtimeRef.current = { isPaused, isSectionVisible, slideKey };
  }, [isPaused, isSectionVisible, slideKey]);

  // Warm browser cache for all three WICKY WebM videos once the showcase enters view
  useEffect(() => {
    if (!hasEntered) return;
    const links = [wickyPushVideo, wickyScanVideo, wickyDeliveryVideo].map(
      (href) => {
        const link = document.createElement("link");
        link.rel = "preload";
        link.as = "video";
        link.href = href;
        document.head.appendChild(link);
        return link;
      }
    );
    return () => {
      links.forEach((link) => link.remove());
    };
  }, [hasEntered]);

  const handleReadyToAdvance = useCallback((readyKey, dwellMs) => {
    const { isPaused: paused, isSectionVisible: visible, slideKey: activeKey } =
      runtimeRef.current;
    if (readyKey !== activeKey) return;

    // Immediate synchronized transition (Protocol 02 WICKY disappearing directly into Protocol 03)
    if (dwellMs === 0 && !paused && visible) {
      setActiveIndex((prev) => (prev + 1) % PROTOCOLS.length);
      return;
    }
    setAdvanceInfo({ key: readyKey, dwellMs });
  }, []);

  // Auto-advance to the next protocol after dwelling on details (or after Protocol 02 completes its binocular scan)
  useEffect(() => {
    if (
      !hasEntered ||
      !isSectionVisible ||
      isPaused ||
      advanceInfo.key !== slideKey
    ) {
      return;
    }

    const advanceTimer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % PROTOCOLS.length);
    }, advanceInfo.dwellMs);

    return () => window.clearTimeout(advanceTimer);
  }, [hasEntered, isSectionVisible, isPaused, advanceInfo, slideKey]);

  const selectProtocol = (idx) => {
    setActiveIndex(idx);
    setRunNonce((n) => n + 1);
  };

  return (
    <div
      ref={stageRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="The WickGen Protocol Sequence"
      className="relative w-full mt-8 sm:mt-12 select-none [contain:layout_style]"
    >
      {/* Cardless Full-Width Kinetic Stage — Fixed Minimum Height for Zero Layout Shift */}
      <div className="relative w-full overflow-x-clip min-h-[310px] sm:min-h-[325px] lg:min-h-[340px] pt-8 sm:pt-12 pb-8 flex flex-col items-center justify-start">
        {/* Zero-Cost Pure CSS Radial Ambient Sheen */}
        <div
          aria-hidden="true"
          style={{ background: current.glowBg }}
          className="pointer-events-none absolute inset-0 transition-opacity duration-700"
        />

        <AnimatePresence mode="wait">
          {hasEntered && (
            <ProtocolSlide
              key={slideKey}
              protocol={current}
              slideIndex={activeIndex}
              slideKey={slideKey}
              stageWidth={stageWidth}
              isPaused={isPaused}
              onReadyToAdvance={handleReadyToAdvance}
            />
          )}
        </AnimatePresence>
      </div>

      {/* Minimal Interactive Protocol Switcher + Pause/Play Control */}
      <div className="mt-2 flex items-center justify-center gap-2.5 px-4">
        <nav
          aria-label="Choose a WickGen Protocol"
          className="inline-flex items-center gap-1 sm:gap-1.5 p-1.5 rounded-full bg-[#f5f5f7] border border-slate-200/90 shadow-[0_8px_24px_rgba(15,23,42,0.06)]"
        >
          {PROTOCOLS.map((protocol, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={protocol.id}
                type="button"
                onClick={() => selectProtocol(idx)}
                aria-current={isActive ? "true" : undefined}
                aria-label={`Show ${protocol.protocolName}`}
                className={`touch-manipulation min-h-[36px] px-3 sm:px-4 py-1.5 rounded-full inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${
                  isActive
                    ? "bg-[#1d1d1f] text-white shadow-[0_4px_14px_rgba(15,23,42,0.2)]"
                    : "text-slate-600 hover:text-[#1d1d1f] hover:bg-black/[0.04]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`rounded-full transition-all duration-300 ${
                    isActive
                      ? "w-4 h-1.5 bg-white"
                      : "w-1.5 h-1.5 bg-slate-400/70"
                  }`}
                />
                <span>{protocol.shortLabel}</span>
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          aria-label={
            isPaused ? "Play protocol sequence" : "Pause protocol sequence"
          }
          title={isPaused ? "Play" : "Pause"}
          className="touch-manipulation w-10 h-10 rounded-full bg-[#f5f5f7] hover:bg-slate-200/80 border border-slate-200/90 text-[#1d1d1f] inline-flex items-center justify-center shadow-[0_8px_24px_rgba(15,23,42,0.06)] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
        >
          {isPaused ? (
            <Play className="w-3.5 h-3.5 fill-current translate-x-[0.5px]" />
          ) : (
            <Pause className="w-3.5 h-3.5 fill-current" />
          )}
        </button>
      </div>
    </div>
  );
}
