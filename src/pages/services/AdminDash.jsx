import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { LayoutGrid, BarChart3, Lock, Zap, RefreshCw, ArrowRight, Sparkles } from "lucide-react";

const features = [
  {
    icon: <BarChart3 className="h-6 w-6 text-blue-600" />,
    title: "Real-Time Telemetry & Dashboards",
    desc: "Dynamic charts, metric indicators, and WebSocket-driven event updates that give operators an instant pulse of mission-critical systems.",
  },
  {
    icon: <Lock className="h-6 w-6 text-indigo-600" />,
    title: "Granular Role-Based Permissions",
    desc: "Enterprise access control allowing administrative tiers, team scoping, audit logs, and compliance monitoring.",
  },
  {
    icon: <Zap className="h-6 w-6 text-cyan-600" />,
    title: "Workflow Automation & Action Queues",
    desc: "Streamlined operational flows, bulk processing tools, and background task dispatchers to eliminate manual data entry.",
  },
  {
    icon: <RefreshCw className="h-6 w-6 text-teal-600" />,
    title: "API & ERP Integrations",
    desc: "Connecting third-party accounting, CRM, and cloud infrastructure pipelines into one centralized management interface.",
  },
];

const technologies = [
  { name: "React", desc: "Component architecture for modular dashboard layouts" },
  { name: "Recharts / D3.js", desc: "SVG data visualization and real-time streaming charts" },
  { name: "Tailwind CSS", desc: "Clean responsive dashboards and dark/light themes" },
  { name: "PostgreSQL", desc: "Structured relational database queries and analytical rollups" },
  { name: "WebSockets", desc: "Bidirectional real-time event streaming for live metrics" },
  { name: "Redis", desc: "High-speed caching for instant dashboard load times" },
];

export default function AdminDash() {
  return (
    <div className="w-full min-h-screen bg-[#020617] text-slate-900 font-sans selection:bg-blue-600 selection:text-white pt-32 sm:pt-40 relative overflow-hidden">
      {/* Decorative Ambient Lighting */}
      <div className="absolute top-20 left-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-96 right-1/4 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Hero Header */}
      <section className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 pb-16 sm:pb-24 relative z-10">
        <span className="glass-pill px-4 py-1.5 rounded-full text-xs font-medium text-slate-200 inline-flex items-center gap-2 mb-6">
          <Sparkles className="w-3.5 h-3.5 text-blue-400" />
          <span>Internal Tooling</span>
        </span>

        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-[-0.04em] text-white leading-[1.08] max-w-5xl font-display">
          Business Management{" "}
          <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-300 bg-clip-text text-transparent">
            Systems
          </span>
        </h1>

        <p className="text-slate-300 text-base sm:text-lg md:text-xl max-w-2xl font-light leading-relaxed mt-6">
          Building bespoke internal operational tools, real-time control panels,
          and analytics engines that streamline enterprise workflows.
        </p>

        <div className="mt-8 flex items-center gap-4">
          <Link to="/contact">
            <button className="px-7 py-3 rounded-full text-xs sm:text-sm font-semibold bg-white text-slate-950 hover:bg-slate-100 transition-all duration-200 shadow-xl active:scale-95 hover:scale-105 inline-flex items-center gap-2">
              <span>Build Internal Tool</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </Link>
        </div>
      </section>

      {/* Overlapping White Curved Sheet */}
      <div className="w-full bg-white text-slate-900 rounded-t-[40px] sm:rounded-t-[56px] shadow-[0_-25px_60px_rgba(0,0,0,0.35)] relative z-20 pt-16 sm:pt-24 pb-24 sm:pb-32 px-4 sm:px-6 md:px-8 lg:px-12 overflow-hidden">
        {/* Core Architecture */}
        <section className="w-full max-w-[1400px] mx-auto relative z-10 pb-16 sm:pb-24 border-b border-slate-100">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="bg-blue-50 w-max p-3.5 rounded-2xl border border-blue-100 text-blue-600 shadow-sm">
                <LayoutGrid className="h-8 w-8 text-blue-600" />
              </div>

              <span className="text-xs font-semibold tracking-widest uppercase text-blue-600">
                Operations & Telemetry
              </span>

              <h2 className="text-2xl sm:text-4xl font-bold text-slate-950 tracking-tight font-display">
                Transform Complex Operations into Clean, Actionable Workflows.
              </h2>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                We engineer internal tools that reduce human friction and automate repetitive steps.
                Our dashboards deliver instant visibility across customer lifecycles, inventory, and system telemetry.
              </p>
            </div>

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
          </div>
        </section>

        {/* Technologies Grid */}
        <section className="w-full max-w-[1400px] mx-auto relative z-10 pt-16 sm:pt-24 pb-16 sm:pb-24 border-b border-slate-100">
          <div className="max-w-3xl mb-14 space-y-3">
            <span className="text-xs font-semibold tracking-widest uppercase text-blue-600">
              Dashboard Tech Stack
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-950 tracking-tight font-display">
              Business Management Systems Architecture
            </h2>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              Optimized query layers, streaming transports, and responsive UI components.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
            {technologies.map((t) => (
              <div
                key={t.name}
                className="p-6 rounded-2xl bg-slate-50/90 border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <p className="font-bold text-slate-950 text-base font-display">
                  {t.name}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                  {t.desc}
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
              Ready to Upgrade Your Internal Systems?
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Let's build a customized dashboard that simplifies your operations and scales with your team.
            </p>
          </div>

          <div className="shrink-0 relative z-10">
            <Link to="/contact">
              <button className="bg-white hover:bg-slate-100 text-slate-950 font-semibold px-8 py-3.5 rounded-full text-xs sm:text-sm transition-all shadow-xl hover:scale-105 active:scale-95 inline-flex items-center gap-2">
                <span>Schedule Consultation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
