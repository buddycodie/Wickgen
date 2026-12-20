import { Link } from "react-router-dom";
import {
  Cpu,
  Zap,
  HeartHandshake,
  ArrowRight,
  Globe,
  Mail,
  Sparkles,
} from "lucide-react";

const coreValues = [
  {
    icon: <Cpu className="h-6 w-6 text-blue-600" />,
    title: "Engineering Excellence",
    desc: "We are committed to delivering reliable, scalable, and high-quality software solutions. Through modern development practices, thoughtful design, and attention to detail, we create digital products that perform efficiently and adapt to growth.",
  },
  {
    icon: <Zap className="h-6 w-6 text-cyan-600" />,
    title: "Wisdom & Innovation",
    desc: "We combine deep technical knowledge with creative experimentation to build future-ready digital solutions that drive progress, streamline systems, and empower modern businesses through technology.",
  },
  {
    icon: <HeartHandshake className="h-6 w-6 text-indigo-600" />,
    title: "Unyielding Partnership",
    desc: "Great technology is built through trust, collaboration, and shared goals. By maintaining clear communication, transparency, and a commitment to excellence, we work closely with our partners to ensure long-term success.",
  },
];

const team = [
  {
    name: "Anjula Wickramaarachchi",
    role: "Founder & CEO",
    bio: "Systems architect with a focus on high-throughput database structures, distributed cloud systems, and scalable digital platforms.",
    avatar: "AW",
    links: { website: "#", email: "mailto:alex@wickgen.com" },
  },
  {
    name: "Nirmal Ranasinghe",
    role: "Co-Founder",
    bio: "Specializing in fluid user experiences and clean architectural design systems, bridging complex technical capability with intuitive human workflows.",
    avatar: "NR",
    links: { website: "#", email: "mailto:sarah@wickgen.com" },
  },
];

export default function AboutUs() {
  return (
    <div className="w-full min-h-screen bg-[#020617] text-slate-900 font-sans selection:bg-blue-600 selection:text-white pt-32 sm:pt-40 relative overflow-hidden">
      {/* Decorative Ambient Glows */}
      <div className="absolute top-20 left-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-96 right-1/4 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Hero Header */}
      <section className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 pb-16 sm:pb-24 relative z-10">
        <span className="glass-pill px-4 py-1.5 rounded-full text-xs font-medium text-slate-200 inline-flex items-center gap-2 mb-6">
          <Sparkles className="w-3.5 h-3.5 text-blue-400" />
          <span>About WickGen</span>
        </span>

        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-[-0.04em] text-white leading-[1.08] max-w-5xl font-display">
          Where Wisdom Meets{" "}
          <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-300 bg-clip-text text-transparent">
            Innovation.
          </span>
        </h1>

        <p className="text-slate-300 text-base sm:text-lg md:text-xl max-w-2xl font-light leading-relaxed mt-6">
          WickGen is an engineering and digital product studio dedicated to crafting
          resilient software, scalable architectures, and memorable interactive experiences.
        </p>
      </section>

      {/* Overlapping White Curved Sheet */}
      <div className="w-full bg-white text-slate-900 rounded-t-[40px] sm:rounded-t-[56px] shadow-[0_-25px_60px_rgba(0,0,0,0.35)] relative z-20 pt-16 sm:pt-24 pb-24 sm:pb-32 px-4 sm:px-6 md:px-8 lg:px-12 overflow-hidden">
        {/* Narrative Section */}
        <section className="w-full max-w-[1400px] mx-auto relative z-10 pb-16 sm:pb-24 border-b border-slate-100">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-14 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-semibold tracking-widest uppercase text-blue-600">
                Our Purpose
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-950 tracking-tight leading-snug font-display">
                Powering the next generation of digital innovation.
              </h2>
              <div className="h-1 w-12 bg-blue-600 rounded-full" />
            </div>

            <div className="lg:col-span-7 space-y-5 text-slate-600 text-sm md:text-base leading-relaxed">
              <p>
                WickGen was founded with a vision to empower modern enterprises through
                rigorous engineering and forward-thinking design. We believe software should
                not merely solve immediate tasks, but unlock new operational agility and create
                sustainable momentum.
              </p>
              <p>
                Driven by curiosity, engineering discipline, and a passion for craft, we build
                scalable web ecosystems, high-performance mobile applications, and resilient cloud
                platforms tailored for teams that expect the highest quality.
              </p>
            </div>
          </div>
        </section>

        {/* Core Values Section */}
        <section className="w-full max-w-[1400px] mx-auto relative z-10 pt-16 sm:pt-24 pb-16 sm:pb-24 border-b border-slate-100">
          <div className="max-w-3xl mb-14 space-y-3">
            <span className="text-xs font-semibold tracking-widest uppercase text-blue-600">
              Pillars of Craft
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-950 tracking-tight font-display">
              Our Core Values
            </h2>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              The foundational principles that guide every architecture and deployment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
            {coreValues.map((val) => (
              <div
                key={val.title}
                className="p-8 rounded-2xl bg-slate-50/90 border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-start space-y-4"
              >
                <div className="bg-white p-3.5 rounded-xl border border-slate-200/80 shadow-sm text-blue-600">
                  {val.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-950 font-display">
                  {val.title}
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Team Section */}
        <section className="w-full max-w-[1400px] mx-auto relative z-10 pt-16 sm:pt-24">
          <div className="max-w-3xl mb-14 space-y-3">
            <span className="text-xs font-semibold tracking-widest uppercase text-blue-600">
              Leadership
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-950 tracking-tight font-display">
              Meet the Architects
            </h2>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              A dedicated team of developers, architects, and strategists.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {team.map((member) => (
              <div
                key={member.name}
                className="p-8 rounded-2xl bg-slate-50/90 border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="h-16 w-16 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex items-center justify-center text-lg font-bold text-blue-600 mb-6">
                    {member.avatar}
                  </div>
                  <h3 className="text-xl font-bold text-slate-950 mb-1 font-display">
                    {member.name}
                  </h3>
                  <p className="text-blue-600 text-xs font-semibold uppercase tracking-wider mb-4">
                    {member.role}
                  </p>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6">
                    {member.bio}
                  </p>
                </div>

                <div className="flex gap-4 pt-4 border-t border-slate-200/60 mt-auto">
                  <a
                    href={member.links.website}
                    className="text-slate-400 hover:text-blue-600 transition-colors"
                    aria-label="Website"
                  >
                    <Globe className="h-4 w-4" />
                  </a>
                  <a
                    href={member.links.email}
                    className="text-slate-400 hover:text-blue-600 transition-colors"
                    aria-label="Email"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Banner inside sheet */}
        <div className="mt-16 sm:mt-20 rounded-3xl p-8 sm:p-12 lg:p-14 bg-[#020617] text-white border border-white/10 relative overflow-hidden shadow-2xl w-full flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/15 rounded-full blur-[100px] pointer-events-none" />

          <div className="max-w-2xl space-y-4 relative z-10 text-left">
            <h3 className="text-2xl sm:text-4xl font-bold text-white tracking-tight font-display">
              Empower Your Future With Technology.
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Let's discuss your ideas and engineer modern digital solutions designed for lasting impact.
            </p>
          </div>

          <div className="shrink-0 relative z-10">
            <Link to="/contact">
              <button className="bg-white hover:bg-slate-100 text-slate-950 font-semibold px-8 py-3.5 rounded-full text-xs sm:text-sm transition-all shadow-xl hover:scale-105 active:scale-95 inline-flex items-center gap-2">
                <span>Get in Touch</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
