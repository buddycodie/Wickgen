import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Globe,
  ShieldCheck,
  Zap,
  Laptop,
  Database,
  Server,
  Key,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const frontendFeatures = [
  {
    icon: <Zap className="h-6 w-6 text-blue-600" />,
    title: "Core Web Vitals Optimization",
    desc: "We optimize First Input Delay (FID), Largest Contentful Paint (LCP), and Cumulative Layout Shift (CLS) for a lightning-fast user experience.",
  },
  {
    icon: <Globe className="h-6 w-6 text-cyan-600" />,
    title: "Headless CMS Configurations",
    desc: "Modern decoupled content architectures built for maximum editorial agility, lightning delivery, and omnichannel scaling.",
  },
  {
    icon: <ShieldCheck className="h-6 w-6 text-indigo-600" />,
    title: "Strict Security Guidelines",
    desc: "Protected by modern web standards, content security policies (CSP), and automated vulnerability testing suites.",
  },
];

const backendFeatures = [
  {
    icon: <Server className="h-6 w-6 text-emerald-600" />,
    title: "API Engineering & Integrations",
    desc: "Developing scalable REST and GraphQL interfaces that enable seamless communication, low-latency responses, and reliable data flow.",
  },
  {
    icon: <Database className="h-6 w-6 text-teal-600" />,
    title: "Optimized Database Schemas",
    desc: "Designing ACID-compliant relational schemas and high-throughput caching tiers to handle high-concurrency traffic bursts.",
  },
  {
    icon: <Key className="h-6 w-6 text-indigo-600" />,
    title: "Authentication & Access Control",
    desc: "Implementing secure multi-tenant authentication, OAuth2/OIDC protocols, and granular role-based access controls (RBAC).",
  },
];

const frontendTechnologies = [
  { name: "React", desc: "Modern component-based user interface development" },
  { name: "Next.js", desc: "High-performance framework for server-rendered web applications" },
  { name: "Vite", desc: "Ultra-fast bundling and modern frontend build tooling" },
  { name: "TypeScript", desc: "Type-safe development for enterprise-grade frontend applications" },
  { name: "Tailwind CSS", desc: "Utility-first design systems and custom aesthetic workflows" },
  { name: "Framer Motion", desc: "Fluid 60fps animations and gesture-driven user experiences" },
];

const backendTechnologies = [
  { name: "Node.js", desc: "Event-driven asynchronous backend runtime" },
  { name: "NestJS", desc: "Enterprise modular backend framework for TypeScript" },
  { name: "PostgreSQL", desc: "High-reliability relational database management system" },
  { name: "Redis", desc: "Sub-millisecond in-memory caching and message brokerage" },
  { name: "Docker", desc: "Standardized containerization for reproducible deployments" },
  { name: "Express.js", desc: "Minimalist, high-speed microservices and API gateways" },
];

export default function WebDev() {
  return (
    <div className="w-full min-h-screen bg-[#020617] text-slate-900 font-sans selection:bg-blue-600 selection:text-white pt-32 sm:pt-40 relative overflow-hidden">
      {/* Decorative Ambient Lighting */}
      <div className="absolute top-20 left-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-96 right-1/4 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Hero Header */}
      <section className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 pb-16 sm:pb-24 relative z-10">
        <span className="glass-pill px-4 py-1.5 rounded-full text-xs font-medium text-slate-200 inline-flex items-center gap-2 mb-6">
          <Sparkles className="w-3.5 h-3.5 text-blue-400" />
          <span>Core Capability</span>
        </span>

        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-[-0.04em] text-white leading-[1.08] max-w-5xl font-display">
          Full-Stack Web{" "}
          <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-300 bg-clip-text text-transparent">
            Development
          </span>
        </h1>

        <p className="text-slate-300 text-base sm:text-lg md:text-xl max-w-2xl font-light leading-relaxed mt-6">
          Building resilient web applications with modular architecture, seamless client interfaces,
          and secure high-concurrency cloud backends.
        </p>

        <div className="mt-8 flex items-center gap-4">
          <Link to="/contact">
            <button className="px-7 py-3 rounded-full text-xs sm:text-sm font-semibold bg-white text-slate-950 hover:bg-slate-100 transition-all duration-200 shadow-xl active:scale-95 hover:scale-105 inline-flex items-center gap-2">
              <span>Start Web Project</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </Link>
        </div>
      </section>

      {/* Overlapping White Curved Sheet */}
      <div className="w-full bg-white text-slate-900 rounded-t-[40px] sm:rounded-t-[56px] shadow-[0_-25px_60px_rgba(0,0,0,0.35)] relative z-20 pt-16 sm:pt-24 pb-24 sm:pb-32 px-4 sm:px-6 md:px-8 lg:px-12 overflow-hidden">
        {/* Frontend Architecture */}
        <section className="w-full max-w-[1400px] mx-auto relative z-10 pb-16 sm:pb-24 border-b border-slate-100">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="bg-blue-50 w-max p-3.5 rounded-2xl border border-blue-100 text-blue-600 shadow-sm">
                <Laptop className="h-8 w-8 text-blue-600" />
              </div>

              <span className="text-xs font-semibold tracking-widest uppercase text-blue-600">
                Client Layer
              </span>

              <h2 className="text-2xl sm:text-4xl font-bold text-slate-950 tracking-tight font-display">
                Modern Client Interfaces Designed for High Speed & Engagement.
              </h2>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                We craft fluid, responsive frontend systems with modular component architecture.
                Every interaction is calibrated for accessibility, rapid rendering, and smooth state transitions.
              </p>
            </div>

            <div className="lg:col-span-6 space-y-4">
              {frontendFeatures.map((f, i) => (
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

          {/* Frontend Tech Stack */}
          <div className="mt-14 pt-12 border-t border-slate-100">
            <h3 className="text-base font-bold text-slate-950 mb-6 font-display">
              Frontend Technologies
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {frontendTechnologies.map((t) => (
                <div key={t.name} className="p-4 rounded-xl bg-slate-50/90 border border-slate-200/80 shadow-sm">
                  <p className="font-bold text-slate-950 text-xs font-display">{t.name}</p>
                  <p className="text-[10px] text-slate-500 mt-1 leading-normal">{t.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Backend Architecture */}
        <section className="w-full max-w-[1400px] mx-auto relative z-10 pt-16 sm:pt-24 pb-16 sm:pb-24 border-b border-slate-100">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="bg-emerald-50 w-max p-3.5 rounded-2xl border border-emerald-100 text-emerald-600 shadow-sm">
                <Server className="h-8 w-8 text-emerald-600" />
              </div>

              <span className="text-xs font-semibold tracking-widest uppercase text-emerald-600">
                Server Layer
              </span>

              <h2 className="text-2xl sm:text-4xl font-bold text-slate-950 tracking-tight font-display">
                Resilient Server Architecture & Scalable Microservices.
              </h2>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Our backend solutions are built for durability and uptime. We design data layers
                with caching protocols, relational integrity, and containerized pipelines.
              </p>
            </div>

            <div className="lg:col-span-6 space-y-4">
              {backendFeatures.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="p-6 rounded-2xl bg-slate-50/90 border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-start gap-4"
                >
                  <div className="mt-1 bg-white p-3 rounded-xl shrink-0 text-emerald-600 border border-slate-200/80 shadow-sm">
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

          {/* Backend Tech Stack */}
          <div className="mt-14 pt-12 border-t border-slate-100">
            <h3 className="text-base font-bold text-slate-950 mb-6 font-display">
              Backend Technologies
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {backendTechnologies.map((t) => (
                <div key={t.name} className="p-4 rounded-xl bg-slate-50/90 border border-slate-200/80 shadow-sm">
                  <p className="font-bold text-slate-950 text-xs font-display">{t.name}</p>
                  <p className="text-[10px] text-slate-500 mt-1 leading-normal">{t.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Banner inside sheet */}
        <div className="mt-16 sm:mt-20 rounded-3xl p-8 sm:p-12 lg:p-14 bg-[#020617] text-white border border-white/10 relative overflow-hidden shadow-2xl w-full flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/15 rounded-full blur-[100px] pointer-events-none" />

          <div className="max-w-2xl space-y-4 relative z-10 text-left">
            <h3 className="text-2xl sm:text-4xl font-bold text-white tracking-tight font-display">
              Ready to Build Your Web Platform?
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Consult with our engineering team to design, architect, and deliver your next digital product.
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
