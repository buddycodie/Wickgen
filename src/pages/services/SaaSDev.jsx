import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Building2,
  UserCheck,
  ShieldCheck,
  CreditCard,
  Sparkles,
  BarChart3,
  Cloud,
  Zap,
  TrendingUp,
  ArrowRight,
} from "lucide-react";

import saasHeroMockup from "../../assets/saas_dev_banner.webp";
import saasMultiTenantWebm from "../../assets/saas_multi_tenant.webm";
import saasMultiTenantMov from "../../assets/saas_multi_tenant.mov";
import saasSubscriptionsWebm from "../../assets/saas_subscriptions_billing.webm";
import saasSubscriptionsMov from "../../assets/saas_subscriptions_billing.mov";
import saasCloudScaleWebm from "../../assets/saas_cloud_scale.webm";
import saasCloudScaleMov from "../../assets/saas_cloud_scale.mov";
import { pickTransparentVideo } from "../../utils/videoFormat";

const saasMultiTenantVideo = pickTransparentVideo(saasMultiTenantWebm, saasMultiTenantMov);
const saasSubscriptionsVideo = pickTransparentVideo(saasSubscriptionsWebm, saasSubscriptionsMov);
const saasCloudScaleVideo = pickTransparentVideo(saasCloudScaleWebm, saasCloudScaleMov);
import wickySaasCtaImg from "../../assets/wicky_saas_cta.webp";

const workspaceHighlights = [
  {
    icon: Building2,
    title: "Dedicated Organization Spaces",
    desc: "Every customer gets a clean, private environment with their own team members, roles, and tailored settings.",
  },
  {
    icon: UserCheck,
    title: "Effortless Self-Serve Onboarding",
    desc: "Fast sign-ups, guided first-time flows, and instant workspace setup so new users get value in minutes.",
  },
  {
    icon: ShieldCheck,
    title: "Strict Workspace Separation",
    desc: "Clear privacy boundaries and role permissions keep every client organization isolated and secure.",
  },
];

const billingHighlights = [
  {
    icon: CreditCard,
    title: "Flexible Plans & Free Trials",
    desc: "Support monthly, annual, seat-based, or tiered subscriptions with smooth, hassle-free plan switching.",
  },
  {
    icon: Sparkles,
    title: "Frictionless Upgrades",
    desc: "Let growing teams add seats, unlock new capabilities, and manage invoices directly inside their workspace.",
  },
  {
    icon: BarChart3,
    title: "Clear Revenue Visibility",
    desc: "Keep a live pulse on active subscriptions, customer conversions, and recurring growth in one place.",
  },
];

const scaleHighlights = [
  {
    icon: Cloud,
    title: "Always-On Cloud Reliability",
    desc: "Resilient cloud foundations engineered to stay smooth and dependable through launches and traffic peaks.",
  },
  {
    icon: Zap,
    title: "Fast Everyday Workflows",
    desc: "Lightweight, modern interfaces crafted so daily tasks feel instant across laptops, tablets, and phones.",
  },
  {
    icon: TrendingUp,
    title: "MVP to Global Scale",
    desc: "Clean, adaptable product architecture that lets you ship new features quickly as your vision expands.",
  },
];

export default function SaaSDev() {
  const workspaceVideoRef = useRef(null);
  const hasPlayedWorkspaceRef = useRef(false);

  const billingVideoRef = useRef(null);
  const hasPlayedBillingRef = useRef(false);

  const cloudScaleVideoRef = useRef(null);
  const hasPlayedCloudScaleRef = useRef(false);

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

    const workspaceObserver = observeShowcaseVideo(
      workspaceVideoRef.current,
      hasPlayedWorkspaceRef
    );
    const billingObserver = observeShowcaseVideo(
      billingVideoRef.current,
      hasPlayedBillingRef
    );
    const cloudScaleObserver = observeShowcaseVideo(
      cloudScaleVideoRef.current,
      hasPlayedCloudScaleRef
    );

    return () => {
      workspaceObserver?.disconnect();
      billingObserver?.disconnect();
      cloudScaleObserver?.disconnect();
    };
  }, []);

  return (
    <div className="w-full min-h-screen bg-white text-[#1d1d1f] font-sans selection:bg-[#0071e3] selection:text-white">
      {/* =========================================================================
          SECTION 1: PURE APPLE WHITE HERO STAGE (Multi-Tenant SaaS Showcase)
          ========================================================================= */}
      <section className="relative min-h-[80svh] sm:min-h-[86svh] lg:min-h-[min(92svh,900px)] w-full bg-white flex flex-col items-center justify-center pt-24 sm:pt-28 lg:pt-32 pb-14 sm:pb-20 lg:pb-24 px-5 sm:px-8 lg:px-10 xl:px-14 overflow-x-clip">
        <div className="w-full max-w-[1440px] mx-auto flex flex-col lg:flex-row items-center justify-center lg:justify-between gap-9 lg:gap-8 xl:gap-10">
          {/* Left: Frameless SaaS Laptop Showcase with Apple Translucent Ambient Gradient */}
          <div className="w-full lg:flex-1 lg:min-w-0 max-w-[660px] sm:max-w-[760px] lg:max-w-[820px] xl:max-w-[900px] flex flex-col items-center justify-center relative lg:-translate-x-2 xl:-translate-x-4 2xl:-translate-x-6">
            {/* Apple-Style Translucent Multi-Tone Ambient Gradient Behind Hero SaaS Platform (Zero-Edge Seamless Radial Bloom) */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
              style={{
                background:
                  "radial-gradient(ellipse 26% 36% at 30% 52%, rgba(56, 189, 248, 0.28) 0%, rgba(56, 189, 248, 0.11) 38%, rgba(56, 189, 248, 0.02) 68%, rgba(56, 189, 248, 0) 100%), radial-gradient(ellipse 32% 40% at 50% 48%, rgba(37, 99, 235, 0.28) 0%, rgba(59, 130, 246, 0.10) 40%, rgba(59, 130, 246, 0.02) 70%, rgba(59, 130, 246, 0) 100%), radial-gradient(ellipse 26% 36% at 70% 52%, rgba(139, 92, 246, 0.28) 0%, rgba(99, 102, 241, 0.10) 38%, rgba(99, 102, 241, 0.02) 68%, rgba(99, 102, 241, 0) 100%)",
              }}
              className="absolute -inset-x-10 -inset-y-10 sm:-inset-x-36 sm:-inset-y-32 z-0 pointer-events-none"
            />

            <motion.div
              initial={{ opacity: 0, y: 26, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full flex flex-col items-center justify-center will-change-transform"
            >
              <img
                src={saasHeroMockup}
                alt="WICKGEN SaaS Product Development Multi-Tenant Cloud Platform Showcase"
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
                className="w-[74%] h-4 -mt-4 sm:-mt-5 lg:-mt-6 pointer-events-none"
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
              SaaS Product Development
            </p>

            <h1 className="text-[clamp(2.35rem,1.4rem+3.2vw,3.875rem)] font-bold tracking-[-0.04em] text-[#1d1d1f] leading-[1.03] font-display">
              <span className="block">Scalable.</span>
              <span className="block">Multi-Tenant.</span>
              <span className="block">Cloud Ready.</span>
            </h1>

            <p className="mt-4 text-xs sm:text-[13px] text-[#6e6e73] leading-relaxed max-w-[300px] lg:max-w-[260px]">
              Modern cloud software products built from first launch to global
              scale—crafted for speed, clarity, and recurring growth.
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
          SECTION 2: MULTI-TENANT WORKSPACES (LEFT CONTENT, RIGHT SHOWCASE)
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
              className="lg:col-span-5 text-center lg:text-left space-y-4"
            >
              <p className="text-xs sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-[#6e6e73]">
                Multi-Tenant Workspaces
              </p>
              <h2 className="text-[clamp(1.85rem,1.1rem+2.8vw,3.375rem)] font-bold tracking-[-0.04em] text-[#1d1d1f] font-display leading-[1.06]">
                Built for every customer.{" "}
                <span className="text-[#86868b]">Isolated by design.</span>
              </h2>
              <p className="text-[#6e6e73] text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
                Give every organization their own dedicated workspace, team
                controls, and smooth onboarding—all powered from one unified
                SaaS product crafted to serve hundreds or thousands of clients
                effortlessly.
              </p>
            </motion.div>

            {/* Right: Frameless Transparent Multi-Tenant Workspaces Transition */}
            <motion.div
              initial={{ opacity: 0, x: 32, scale: 0.96 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 w-full flex flex-col items-center lg:items-end justify-center relative"
            >
              <div className="relative w-full max-w-[780px] flex flex-col items-center">
                {/* Apple-Style Translucent Multi-Tone Ambient Gradient (Zero-Edge Seamless Radial Bloom) */}
                <div
                  aria-hidden="true"
                  style={{
                    background:
                      "radial-gradient(ellipse 28% 36% at 34% 50%, rgba(56, 189, 248, 0.28) 0%, rgba(56, 189, 248, 0.10) 38%, rgba(56, 189, 248, 0.02) 68%, rgba(56, 189, 248, 0) 100%), radial-gradient(ellipse 34% 40% at 50% 48%, rgba(37, 99, 235, 0.24) 0%, rgba(59, 130, 246, 0.09) 40%, rgba(59, 130, 246, 0.02) 70%, rgba(59, 130, 246, 0) 100%), radial-gradient(ellipse 28% 36% at 66% 52%, rgba(129, 140, 248, 0.24) 0%, rgba(99, 102, 241, 0.09) 38%, rgba(99, 102, 241, 0.02) 68%, rgba(99, 102, 241, 0) 100%)",
                  }}
                  className="absolute -inset-x-10 -inset-y-10 sm:-inset-x-28 sm:-inset-y-24 z-0 pointer-events-none"
                />
                <video
                  ref={workspaceVideoRef}
                  src={saasMultiTenantVideo}
                  muted
                  playsInline
                  preload="metadata"
                  onLoadedMetadata={(e) => {
                    if (!hasPlayedWorkspaceRef.current) {
                      e.currentTarget.currentTime = 0.001;
                    }
                  }}
                  aria-label="WICKGEN Multi-Tenant Workspaces Showcase"
                  className="w-full h-auto aspect-[3/2] object-contain select-none relative z-10 pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, rgba(15,23,42,0.16) 0%, transparent 70%)",
                  }}
                  className="w-[74%] h-4 -mt-3 sm:-mt-4 relative z-10 pointer-events-none"
                />
              </div>
            </motion.div>
          </div>

          {/* Cardless 3-Column Editorial Pillars */}
          <div className="mt-12 sm:mt-16 lg:mt-20 pt-10 sm:pt-12 border-t border-slate-300/60 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
            {workspaceHighlights.map((item, i) => {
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
          SECTION 3: SUBSCRIPTIONS & BILLING (LEFT SHOWCASE, RIGHT CONTENT)
          ========================================================================= */}
      <section className="w-full bg-white py-16 sm:py-24 lg:py-32 px-5 sm:px-8 lg:px-12 overflow-x-clip">
        <div className="w-full max-w-[1380px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-10 xl:gap-14">
            {/* Left: Frameless Transparent Subscriptions & Billing Transition */}
            <motion.div
              initial={{ opacity: 0, x: -32, scale: 0.96 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 order-2 lg:order-1 w-full flex flex-col items-center lg:items-start justify-center relative"
            >
              <div className="relative w-full max-w-[780px] flex flex-col items-center">
                {/* Apple-Style Translucent Multi-Tone Ambient Gradient (Zero-Edge Seamless Radial Bloom) */}
                <div
                  aria-hidden="true"
                  style={{
                    background:
                      "radial-gradient(ellipse 28% 36% at 34% 50%, rgba(16, 185, 129, 0.25) 0%, rgba(16, 185, 129, 0.09) 38%, rgba(16, 185, 129, 0.015) 68%, rgba(16, 185, 129, 0) 100%), radial-gradient(ellipse 34% 40% at 50% 48%, rgba(14, 165, 233, 0.25) 0%, rgba(14, 165, 233, 0.09) 40%, rgba(14, 165, 233, 0.02) 70%, rgba(14, 165, 233, 0) 100%), radial-gradient(ellipse 28% 36% at 66% 52%, rgba(139, 92, 246, 0.24) 0%, rgba(139, 92, 246, 0.08) 38%, rgba(139, 92, 246, 0.015) 68%, rgba(139, 92, 246, 0) 100%)",
                  }}
                  className="absolute -inset-x-10 -inset-y-10 sm:-inset-x-28 sm:-inset-y-24 z-0 pointer-events-none"
                />
                <video
                  ref={billingVideoRef}
                  src={saasSubscriptionsVideo}
                  muted
                  playsInline
                  preload="metadata"
                  onLoadedMetadata={(e) => {
                    if (!hasPlayedBillingRef.current) {
                      e.currentTarget.currentTime = 0.001;
                    }
                  }}
                  aria-label="WICKGEN Subscriptions and Billing Showcase"
                  className="w-full h-auto aspect-[3/2] object-contain select-none relative z-10 pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, rgba(15,23,42,0.16) 0%, transparent 70%)",
                  }}
                  className="w-[74%] h-4 -mt-3 sm:-mt-4 relative z-10 pointer-events-none"
                />
              </div>
            </motion.div>

            {/* Right: Editorial Heading & Copy */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 order-1 lg:order-2 text-center lg:text-left space-y-4 max-w-xl mx-auto lg:mx-0"
            >
              <p className="text-xs sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-[#6e6e73]">
                Subscriptions &amp; Billing
              </p>
              <h2 className="text-[clamp(1.85rem,1.1rem+2.8vw,3.375rem)] font-bold tracking-[-0.04em] text-[#1d1d1f] font-display leading-[1.06]">
                Turn users into subscribers.{" "}
                <span className="text-[#86868b]">Automatically.</span>
              </h2>
              <p className="text-[#6e6e73] text-base sm:text-lg leading-relaxed">
                Launch flexible pricing tiers, free trials, instant upgrades,
                and automated invoicing with zero friction—giving customers a
                smooth checkout flow while your recurring revenue scales.
              </p>
            </motion.div>
          </div>

          {/* Cardless 3-Column Editorial Pillars */}
          <div className="mt-12 sm:mt-16 lg:mt-20 pt-10 sm:pt-12 border-t border-slate-200/80 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
            {billingHighlights.map((item, i) => {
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
          SECTION 4: GLOBAL CLOUD SCALE (LEFT CONTENT, RIGHT SHOWCASE)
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
              className="lg:col-span-5 text-center lg:text-left space-y-4 max-w-xl mx-auto lg:mx-0"
            >
              <p className="text-xs sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-[#6e6e73]">
                Global Cloud Scale
              </p>
              <h2 className="text-[clamp(1.85rem,1.1rem+2.8vw,3.375rem)] font-bold tracking-[-0.04em] text-[#1d1d1f] font-display leading-[1.06]">
                Launch fast.{" "}
                <span className="text-[#86868b]">Scale without limits.</span>
              </h2>
              <p className="text-[#6e6e73] text-base sm:text-lg leading-relaxed">
                From your first beta release to global enterprise adoption, we
                craft dependable cloud platforms that stay fast, responsive, and
                ready for continuous product growth across every device.
              </p>
            </motion.div>

            {/* Right: Frameless Transparent Cloud Scale & Reliability Transition */}
            <motion.div
              initial={{ opacity: 0, x: 32, scale: 0.96 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 w-full flex flex-col items-center lg:items-end justify-center relative"
            >
              <div className="relative w-full max-w-[780px] flex flex-col items-center">
                {/* Apple-Style Translucent Multi-Tone Ambient Gradient (Zero-Edge Seamless Radial Bloom) */}
                <div
                  aria-hidden="true"
                  style={{
                    background:
                      "radial-gradient(ellipse 28% 36% at 34% 50%, rgba(251, 146, 60, 0.25) 0%, rgba(251, 146, 60, 0.09) 38%, rgba(251, 146, 60, 0.015) 68%, rgba(251, 146, 60, 0) 100%), radial-gradient(ellipse 34% 40% at 50% 48%, rgba(244, 114, 182, 0.22) 0%, rgba(244, 114, 182, 0.08) 40%, rgba(244, 114, 182, 0.015) 70%, rgba(244, 114, 182, 0) 100%), radial-gradient(ellipse 28% 36% at 66% 52%, rgba(99, 102, 241, 0.24) 0%, rgba(99, 102, 241, 0.09) 38%, rgba(99, 102, 241, 0.015) 68%, rgba(99, 102, 241, 0) 100%)",
                  }}
                  className="absolute -inset-x-10 -inset-y-10 sm:-inset-x-28 sm:-inset-y-24 z-0 pointer-events-none"
                />
                <video
                  ref={cloudScaleVideoRef}
                  src={saasCloudScaleVideo}
                  muted
                  playsInline
                  preload="metadata"
                  onLoadedMetadata={(e) => {
                    if (!hasPlayedCloudScaleRef.current) {
                      e.currentTarget.currentTime = 0.001;
                    }
                  }}
                  aria-label="WICKGEN Global Cloud Scale and Reliability Showcase"
                  className="w-full h-auto aspect-[3/2] object-contain select-none relative z-10 pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, rgba(15,23,42,0.16) 0%, transparent 70%)",
                  }}
                  className="w-[74%] h-4 -mt-3 sm:-mt-4 relative z-10 pointer-events-none"
                />
              </div>
            </motion.div>
          </div>

          {/* Cardless 3-Column Editorial Pillars */}
          <div className="mt-12 sm:mt-16 lg:mt-20 pt-10 sm:pt-12 border-t border-slate-300/60 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
            {scaleHighlights.map((item, i) => {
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
                  Ready to launch your SaaS product?
                </h3>
                <p className="text-[#6e6e73] text-sm sm:text-base md:text-lg leading-relaxed max-w-lg mx-auto lg:mx-0">
                  Partner with WICKGEN to design, build, and scale a modern
                  cloud platform built for lasting recurring growth.
                </p>
              </div>

              <Link to="/contact">
                <button className="px-8 py-4 rounded-full text-xs sm:text-sm font-semibold tracking-[-0.01em] bg-black hover:bg-white text-white hover:text-black border border-black hover:border-slate-300 transition-all duration-300 shadow-[0_8px_24px_rgba(0,0,0,0.18)] hover:shadow-[0_6px_20px_rgba(15,23,42,0.1)] active:scale-95 inline-flex items-center gap-2 group cursor-pointer">
                  <span>LET&apos;S BUILD</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              </Link>
            </div>

            {/* Right: WICKY Launching to the Cloud */}
            <div className="shrink-0 flex flex-col items-center justify-center relative">
              <img
                src={wickySaasCtaImg}
                alt="WICKY deploying a cloud SaaS product from a laptop"
                loading="lazy"
                decoding="async"
                className="w-[245px] sm:w-[305px] lg:w-[330px] xl:w-[380px] max-w-full h-auto object-contain select-none transition-transform duration-500 hover:-translate-y-1"
              />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
