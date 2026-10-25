import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import laptopImg from "../assets/laptop.webp";
import wickyImg from "../assets/wicky.webp";
import phoneImg from "../assets/mobile.webp";

const DEVICES = {
  wicky: {
    id: "wicky",
    title: "WICKY AI",
    desc: "Your AI companion to simplify operations, answer faster and help you grow.",
  },
  laptop: {
    id: "laptop",
    title: "FITGENCORE DASHBOARD",
    desc: "Manage your gym, operations, finances and growth – all in one powerful platform.",
  },
  phone: {
    id: "phone",
    title: "FITGENCORE APP",
    desc: "Train smarter, track your progress, connect with trainers and gyms, take on challenges, and engage with your fitness community.",
  },
};

export default function FitGenCoreInteractiveShowcase() {
  const [hoveredDevice, setHoveredDevice] = useState(null);

  return (
    <div className="w-full relative flex items-center justify-center select-none pt-24 sm:pt-28 pb-12 sm:pb-16">
      {/* Main 3D Devices Centered in the Entire Area (NO card behind those) */}
      <div className="relative w-full flex items-end justify-center my-auto">
        {/* Soft Pedestal Ambient Glow directly on black background */}
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[90%] max-w-[720px] h-20 bg-radial from-blue-500/25 via-cyan-400/15 to-transparent rounded-[100%] blur-3xl pointer-events-none" />

        {/* 1. LEFT SIDE: WICKY AI (close to laptop) */}
        <div className="relative z-20 flex flex-col items-center -mr-2 sm:-mr-5 md:-mr-7 lg:-mr-9 xl:-mr-11 pointer-events-none">
          {/* Hover Description Card & Direct Connecting Link to Wicky (Positioned safely to the LEFT, away from laptop) */}
          <AnimatePresence>
            {hoveredDevice === "wicky" && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -top-[160px] sm:-top-[175px] -right-2 sm:right-2 w-[215px] sm:w-[250px] pointer-events-auto z-40 text-left"
                onMouseEnter={() => setHoveredDevice("wicky")}
                onMouseLeave={() => setHoveredDevice(null)}
              >
                <div className="glass-card-white-translucent p-3.5 sm:p-4 rounded-2xl border border-cyan-400/50 shadow-2xl shadow-cyan-500/20">
                  <span className="text-[10px] font-bold text-cyan-400 tracking-wider uppercase block mb-1">
                    {DEVICES.wicky.title}
                  </span>
                  <p className="text-[11px] sm:text-xs text-slate-300 leading-snug font-medium">
                    {DEVICES.wicky.desc}
                  </p>
                  <Link
                    to="/fitgencore"
                    className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-cyan-400 hover:text-cyan-300 mt-2.5 transition-colors group/link"
                  >
                    <span>Discover WICKY AI</span>
                    <ArrowRight className="w-3 h-3 transition-transform group-hover/link:translate-x-0.5" />
                  </Link>
                </div>

                {/* Visible Connecting Link Line between Wicky and Description Card */}
                <div className="absolute -bottom-10 right-8 sm:right-12 pointer-events-none">
                  <svg
                    className="w-8 h-10 overflow-visible text-cyan-400"
                    viewBox="0 0 32 40"
                    fill="none"
                  >
                    <circle cx="16" cy="2" r="2.5" fill="#22d3ee" />
                    <path
                      d="M 16 2 L 16 36"
                      stroke="#22d3ee"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <circle cx="16" cy="36" r="3.5" fill="#22d3ee" />
                  </svg>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Wicky Interactive Hit Target & Animated Body */}
          <motion.div
            className="relative cursor-pointer pointer-events-auto"
            onMouseEnter={() => setHoveredDevice("wicky")}
            onMouseLeave={() => setHoveredDevice(null)}
            onClick={() => setHoveredDevice(hoveredDevice === "wicky" ? null : "wicky")}
            animate={{
              y: hoveredDevice === "wicky" ? -10 : 0,
              scale: hoveredDevice === "wicky" ? 1.08 : 1,
            }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <div className="relative w-[85px] sm:w-[110px] md:w-[125px] lg:w-[135px] xl:w-[150px]">
              {/* Glowing Aura on Hover */}
              {hoveredDevice === "wicky" && (
                <div className="absolute inset-0 bg-cyan-400/25 rounded-full blur-2xl pointer-events-none" />
              )}

              <img
                src={wickyImg}
                alt="Wicky AI Companion"
                className="w-full h-auto object-contain filter drop-shadow-[0_16px_32px_rgba(6,182,212,0.35)] transition-all duration-300"
              />
            </div>
          </motion.div>
        </div>

        {/* 2. CENTER: THE LAPTOP (Hero & Bigger) */}
        <div className="relative z-10 flex flex-col items-center pointer-events-none">
          {/* Hover Description Card & Direct Connecting Link to Laptop */}
          <AnimatePresence>
            {hoveredDevice === "laptop" && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -top-[145px] sm:-top-[155px] left-1/2 -translate-x-1/2 w-[240px] sm:w-[290px] pointer-events-auto z-40 text-center sm:text-left"
                onMouseEnter={() => setHoveredDevice("laptop")}
                onMouseLeave={() => setHoveredDevice(null)}
              >
                <div className="glass-card-white-translucent p-3.5 sm:p-4 rounded-2xl border border-blue-400/50 shadow-2xl shadow-blue-500/20">
                  <span className="text-[10px] font-bold text-blue-400 tracking-wider uppercase block mb-1">
                    {DEVICES.laptop.title}
                  </span>
                  <p className="text-[11px] sm:text-xs text-slate-300 leading-snug font-medium">
                    {DEVICES.laptop.desc}
                  </p>
                  <Link
                    to="/fitgencore"
                    className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-blue-400 hover:text-blue-300 mt-2.5 transition-colors group/link"
                  >
                    <span>View Dashboard</span>
                    <ArrowRight className="w-3 h-3 transition-transform group-hover/link:translate-x-0.5" />
                  </Link>
                </div>

                {/* Visible Connecting Link Line */}
                <div className="w-full flex justify-center -mt-0.5 pointer-events-none">
                  <svg
                    className="w-8 h-10 overflow-visible text-blue-400"
                    viewBox="0 0 32 40"
                    fill="none"
                  >
                    <circle cx="16" cy="2" r="2.5" fill="#60a5fa" />
                    <path
                      d="M 16 2 L 16 36"
                      stroke="#60a5fa"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <circle cx="16" cy="36" r="3.5" fill="#60a5fa" />
                  </svg>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Laptop Interactive Hit Target & Animated Body */}
          <motion.div
            className="relative cursor-pointer pointer-events-auto"
            onMouseEnter={() => setHoveredDevice("laptop")}
            onMouseLeave={() => setHoveredDevice(null)}
            onClick={() => setHoveredDevice(hoveredDevice === "laptop" ? null : "laptop")}
            animate={{
              y: hoveredDevice === "laptop" ? -8 : 0,
              scale: hoveredDevice === "laptop" ? 1.04 : 1,
            }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <div className="relative w-[340px] sm:w-[440px] md:w-[500px] lg:w-[560px] xl:w-[620px]">
              {/* Glowing Aura on Hover */}
              {hoveredDevice === "laptop" && (
                <div className="absolute inset-0 bg-blue-500/25 rounded-2xl blur-3xl pointer-events-none" />
              )}

              <img
                src={laptopImg}
                alt="FitGenCore Analytics Dashboard on Laptop"
                className="w-full h-auto object-contain filter drop-shadow-[0_24px_48px_rgba(15,23,42,0.7)] transition-all duration-300"
              />
            </div>
          </motion.div>
        </div>

        {/* 3. RIGHT SIDE: THE MOBILE PHONE (Bigger & close to laptop) */}
        <div className="relative z-20 flex flex-col items-center -ml-3 sm:-ml-6 md:-ml-9 lg:-ml-12 xl:-ml-14 pointer-events-none">
          {/* Hover Description Card & Direct Connecting Link to Phone (Safely to the RIGHT) */}
          <AnimatePresence>
            {hoveredDevice === "phone" && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -top-[165px] sm:-top-[180px] -left-2 sm:left-2 w-[215px] sm:w-[255px] pointer-events-auto z-40 text-left"
                onMouseEnter={() => setHoveredDevice("phone")}
                onMouseLeave={() => setHoveredDevice(null)}
              >
                <div className="glass-card-white-translucent p-3.5 sm:p-4 rounded-2xl border border-blue-400/50 shadow-2xl shadow-blue-500/20">
                  <span className="text-[10px] font-bold text-blue-400 tracking-wider uppercase block mb-1">
                    {DEVICES.phone.title}
                  </span>
                  <p className="text-[11px] sm:text-xs text-slate-300 leading-snug font-medium">
                    {DEVICES.phone.desc}
                  </p>
                  <Link
                    to="/fitgencore"
                    className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-blue-400 hover:text-blue-300 mt-2.5 transition-colors group/link"
                  >
                    <span>Explore App</span>
                    <ArrowRight className="w-3 h-3 transition-transform group-hover/link:translate-x-0.5" />
                  </Link>
                </div>

                {/* Visible Connecting Link Line */}
                <div className="absolute -bottom-10 left-8 sm:left-12 pointer-events-none">
                  <svg
                    className="w-8 h-10 overflow-visible text-blue-400"
                    viewBox="0 0 32 40"
                    fill="none"
                  >
                    <circle cx="16" cy="2" r="2.5" fill="#60a5fa" />
                    <path
                      d="M 16 2 L 16 36"
                      stroke="#60a5fa"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <circle cx="16" cy="36" r="3.5" fill="#60a5fa" />
                  </svg>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Phone Interactive Hit Target & Animated Body */}
          <motion.div
            className="relative cursor-pointer pointer-events-auto"
            onMouseEnter={() => setHoveredDevice("phone")}
            onMouseLeave={() => setHoveredDevice(null)}
            onClick={() => setHoveredDevice(hoveredDevice === "phone" ? null : "phone")}
            animate={{
              y: hoveredDevice === "phone" ? -10 : 0,
              scale: hoveredDevice === "phone" ? 1.08 : 1,
            }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <div className="relative w-[110px] sm:w-[140px] md:w-[160px] lg:w-[180px] xl:w-[195px]">
              {/* Glowing Aura on Hover */}
              {hoveredDevice === "phone" && (
                <div className="absolute inset-0 bg-blue-500/25 rounded-2xl blur-2xl pointer-events-none" />
              )}

              <img
                src={phoneImg}
                alt="FitGenCore Mobile App on Smartphone"
                className="w-full h-auto object-contain filter drop-shadow-[0_18px_36px_rgba(15,23,42,0.7)] transition-all duration-300"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}