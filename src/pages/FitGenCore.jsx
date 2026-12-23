import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Heart, Activity, Calendar, Trophy, ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import fitGenCoreLogo from "../assets/fitgencoree.png";

const features = [
  {
    icon: <Activity className="h-6 w-6 text-blue-600" />,
    title: "Activity Telemetry & Sensors",
    desc: "Aggregating high-frequency sensor readings (accelerometer, gyroscope, GPS) to map workouts in real-time with negligible battery consumption.",
  },
  {
    icon: <Heart className="h-6 w-6 text-cyan-600" />,
    title: "Heart Rate Zone Analytics",
    desc: "Dynamic SVG heart rate zone charts integrating with wearable sensor Bluetooth logs (BLE) for real-time athlete feedback.",
  },
  {
    icon: <Calendar className="h-6 w-6 text-indigo-600" />,
    title: "Interactive Workout Builder",
    desc: "Drag-and-drop exercise choreography and calendar schedules. Fully operational offline with automated cloud synchronization.",
  },
];

const technologies = [
  { name: "Flutter & Dart", desc: "Sleek cross-platform client app core" },
  { name: "Node.js / Express", desc: "High-concurrency backend API routing layer" },
  { name: "Firebase Firestore", desc: "Real-time database sync and authentication" },
  { name: "SQLite Caching", desc: "Robust local data offline storage" },
  { name: "BLE Protocol Integrations", desc: "Bluetooth connectivity with wearable fitness straps" },
  { name: "Google Maps SDK", desc: "Route tracking and GPX telemetry imports" },
];

export default function FitGenCore() {
  return (
    <div className="w-full min-h-screen bg-[#020617] text-slate-900 font-sans selection:bg-blue-600 selection:text-white pt-28 sm:pt-36 lg:pt-40 relative overflow-x-clip">
      {/* Decorative Ambient Glows */}
      <div className="absolute top-20 left-1/4 w-[600px] max-w-full h-[600px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-96 right-1/4 w-[400px] max-w-full h-[400px] bg-cyan-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Hero Header */}
      <section className="w-full max-w-[1400px] mx-auto px-5 sm:px-6 md:px-8 lg:px-12 pb-14 sm:pb-24 relative z-10">
        <span className="glass-pill px-4 py-1.5 rounded-full text-xs font-medium text-slate-200 inline-flex items-center gap-2 mb-6">
          <Sparkles className="w-3.5 h-3.5 text-blue-400" />
          <span>Flagship Ecosystem</span>
        </span>

        <h1 className="text-[clamp(2.25rem,1.25rem+4.2vw,5.25rem)] font-bold tracking-[-0.04em] text-white leading-[1.06] max-w-5xl font-display">
          FitGenCore{" "}
          <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-300 bg-clip-text text-transparent">
            Ecosystem
          </span>
        </h1>

        <p className="text-slate-300 text-base sm:text-lg md:text-xl max-w-2xl font-light leading-relaxed mt-6">
          The turn-key gym management suite and athlete application ecosystem.
          Combining sensor telemetry, real-time biometric tracking, and booking automation.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="https://fitgencore.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3 rounded-full text-xs sm:text-sm font-semibold bg-white text-slate-950 hover:bg-slate-100 transition-all duration-200 shadow-xl active:scale-95 hover:scale-105 inline-flex items-center gap-2"
          >
            <span>Visit fitgencore.com</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* Overlapping White Curved Sheet */}
      <div className="w-full bg-white text-slate-900 rounded-t-[32px] sm:rounded-t-[56px] shadow-[0_-25px_60px_rgba(0,0,0,0.35)] relative z-20 pt-14 sm:pt-24 pb-20 sm:pb-32 px-5 sm:px-6 md:px-8 lg:px-12 overflow-x-clip">
        {/* Main Case Study */}
        <section className="w-full max-w-[1400px] mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pb-16 sm:pb-24 border-b border-slate-100">
          <div className="lg:col-span-6 space-y-5">
            <div className="bg-blue-50 w-max p-3.5 rounded-2xl border border-blue-100 text-blue-600 shadow-sm">
              <Trophy className="h-8 w-8 text-blue-600" />
            </div>

            <h2 className="text-2xl sm:text-4xl font-bold text-slate-950 tracking-tight font-display">
              A Case Study in Mobile Telemetry & Edge Performance.
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              WickGen engineered FitGenCore to demonstrate high-performance mobile and backend
              architecture under demanding workloads. We resolved continuous sensor battery draw by
              implementing isolated background worker routines and throttling disk synchronization.
            </p>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Whether synchronizing wearable Bluetooth data, computing biometric zones in real-time, or
              caching schedules offline, FitGenCore stands as a benchmark of modern engineering.
            </p>

            <div className="pt-2">
              <div className="w-full max-w-sm h-36 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-center p-6 shadow-sm">
                <img
                  src={fitGenCoreLogo}
                  alt="FitGenCore Logo"
                  className="max-h-full max-w-full object-contain filter drop-shadow-sm"
                />
              </div>
            </div>
          </div>

          {/* Feature List */}
          <div className="lg:col-span-6 space-y-4">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="p-6 rounded-2xl bg-slate-50/90 border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-start gap-4"
              >
                <div className="mt-1 bg-white p-3 rounded-xl shrink-0 text-blue-600 border border-slate-200/80 shadow-sm">
                  {f.icon}
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-950 mb-1 font-display">
                    {f.title}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Technologies Grid */}
        <section className="w-full max-w-[1400px] mx-auto relative z-10 pt-16 sm:pt-24 pb-16 sm:pb-24 border-b border-slate-100">
          <div className="max-w-3xl mb-14 space-y-3">
            <span className="text-xs font-semibold tracking-widest uppercase text-blue-600">
              Stack Architecture
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-950 tracking-tight font-display">
              FitGenCore Technology Stack
            </h2>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              Engineered with modern frameworks and resilient data layers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
            {technologies.map((tech) => (
              <div
                key={tech.name}
                className="p-6 rounded-2xl bg-slate-50/90 border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <p className="font-bold text-slate-950 text-base font-display">
                  {tech.name}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                  {tech.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Banner inside sheet */}
        <div className="mt-16 sm:mt-20 rounded-3xl p-8 sm:p-12 lg:p-14 bg-[#020617] text-white border border-white/10 relative overflow-hidden shadow-2xl w-full flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/15 rounded-full blur-[100px] pointer-events-none" />

          <div className="max-w-2xl space-y-4 relative z-10 text-left">
            <h3 className="text-2xl sm:text-4xl font-bold text-white tracking-tight font-display">
              Need a High-Throughput Digital Platform?
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Partner with WickGen to design, develop, and deploy scalable systems built for demanding real-time workloads.
            </p>
          </div>

          <div className="shrink-0 relative z-10">
            <Link to="/contact">
              <button className="bg-white hover:bg-slate-100 text-slate-950 font-semibold px-8 py-3.5 rounded-full text-xs sm:text-sm transition-all shadow-xl hover:scale-105 active:scale-95 inline-flex items-center gap-2">
                <span>Schedule Architecture Review</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
