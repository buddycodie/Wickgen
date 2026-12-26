import { useState, useRef } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Laptop,
  Sparkles,
  Heart,
  GraduationCap,
  Send,
  AlertCircle,
} from "lucide-react";

import careersHeroBg from "../assets/careers_hero_bg.webp";

const benefits = [
  {
    icon: Laptop,
    title: "Remote-First Setup",
    desc: "Work from wherever you are most productive in an autonomous remote culture built on trust, clarity, and high-impact outcomes.",
  },
  {
    icon: GraduationCap,
    title: "Learning & Development",
    desc: "Sharpen your craft through real-world architectures, close mentorship, and continuous exposure to modern technologies.",
  },
  {
    icon: Sparkles,
    title: "Technology-Driven Culture",
    desc: "Collaborate in an environment focused on clean engineering, thoughtful design, and resilient products built to scale.",
  },
  {
    icon: Heart,
    title: "Work-Life Balance",
    desc: "Peak creativity requires personal well-being, sustainable hours, and genuine respect for your time outside work.",
  },
];

const openRoles = [
  {
    value: "Front End Developer",
    title: "Front End Developer",
    focus: "React / Next.js",
    meta: "Remote · Full-Time",
  },
  {
    value: "Full Stack Engineer",
    title: "Full Stack Engineer",
    focus: "Node.js / React / PostgreSQL",
    meta: "Remote · Full-Time",
  },
  {
    value: "Mobile Application Developer",
    title: "Mobile Application Developer",
    focus: "Flutter / React Native",
    meta: "Remote · Full-Time",
  },
  {
    value: "UI/UX Product Designer",
    title: "UI/UX Product Designer",
    focus: "Figma / Design Systems",
    meta: "Remote · Full-Time",
  },
  {
    value: "DevOps & Cloud Specialist",
    title: "DevOps & Cloud Specialist",
    focus: "AWS / Docker / CI/CD",
    meta: "Remote · Full-Time",
  },
];

const hiringSteps = [
  {
    step: "01",
    title: "Submit Your Application",
    desc: "Share your details and statement of interest for the role that fits you best.",
  },
  {
    step: "02",
    title: "Craft & Technical Review",
    desc: "Our engineering team reviews your work carefully within 3 business days.",
  },
  {
    step: "03",
    title: "Studio Conversation",
    desc: "Meet our founder to explore your ambitions, craft, and future projects at WICKGEN.",
  },
];

const SUBMIT_COOLDOWN_MS = 15000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ALLOWED_ROLE_VALUES = new Set(openRoles.map((r) => r.value));

export default function Careers() {
  const lastSubmitRef = useRef(0);

  const [honeypot, setHoneypot] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    position: "Front End Developer",
    coverLetter: "",
  });
  const [formErrors, setFormErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const errors = {};
    const name = formData.name.trim();
    const email = formData.email.trim();
    const coverLetter = formData.coverLetter.trim();

    if (!name) {
      errors.name = "Full name is required";
    } else if (name.length > 120) {
      errors.name = "Full name must be 120 characters or fewer";
    }
    if (!email) {
      errors.email = "Email address is required";
    } else if (!EMAIL_PATTERN.test(email) || email.length > 254) {
      errors.email = "Please enter a valid email address";
    }
    if (!ALLOWED_ROLE_VALUES.has(formData.position)) {
      errors.position = "Please select a valid target position";
    }
    if (!coverLetter) {
      errors.coverLetter = "Brief statement of interest is required";
    } else if (coverLetter.length > 3000) {
      errors.coverLetter = "Statement of interest must be 3000 characters or fewer";
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    // Silent honeypot drop for automated spam bots
    if (honeypot.trim() !== "") {
      setIsSuccess(true);
      return;
    }

    const now = Date.now();
    if (now - lastSubmitRef.current < SUBMIT_COOLDOWN_MS) {
      setSubmitError("Please wait a few seconds before submitting again.");
      return;
    }

    if (!validate()) return;

    setSubmitError("");
    setIsSubmitting(true);
    lastSubmitRef.current = now;

    fetch("https://formsubmit.co/ajax/wickgeninfo@gmail.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name: formData.name.trim(),
        email: formData.email.trim(),
        position: formData.position,
        coverLetter: formData.coverLetter.trim(),
        _subject: `New Career Application: ${formData.position} - ${formData.name.trim()}`,
        _honey: "",
      }),
    })
      .then(async (res) => {
        if (!res.ok) throw new Error("Submission failed");
        const data = await res.json();
        if (data?.success === "false" || data?.success === false) {
          throw new Error("Submission rejected");
        }
        setIsSubmitting(false);
        setIsSuccess(true);
        setFormData({
          name: "",
          email: "",
          position: "Front End Developer",
          coverLetter: "",
        });
        setTimeout(() => setIsSuccess(false), 6000);
      })
      .catch(() => {
        setIsSubmitting(false);
        setSubmitError(
          "We could not submit your application right now. Please try again shortly or email wickgeninfo@gmail.com directly."
        );
      });
  };

  return (
    <div className="w-full min-h-screen bg-white text-[#1d1d1f] font-sans selection:bg-[#0071e3] selection:text-white">
      {/* =========================================================================
          SECTION 1: CINEMATIC OBSIDIAN STUDIO HERO (WITH ORBITING APPLE AURORA)
          ========================================================================= */}
      <section className="relative min-h-[70svh] sm:min-h-[78svh] lg:min-h-[min(86svh,880px)] w-full bg-[#020617] flex flex-col items-center justify-center pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 lg:pb-28 px-5 sm:px-8 lg:px-12 overflow-hidden">
        {/* Background Studio Artwork (Home/About-Style Transparency Vignette) */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden"
        >
          <img
            src={careersHeroBg}
            alt=""
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-center opacity-90"
          />
          {/* Subtle Top & Bottom Transparency Vignette Matching Home & About Hero */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/75 via-transparent to-[#020617]/85" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-[1040px] mx-auto text-center flex flex-col items-center"
        >
          <p className="text-xs sm:text-[13px] font-semibold tracking-[0.18em] uppercase text-slate-300/90 mb-5">
            Careers at WICKGEN
          </p>

          <h1 className="text-[clamp(2.25rem,1.25rem+4.2vw,5.25rem)] font-bold tracking-[-0.045em] text-white leading-[1.03] font-display">
            <span className="block">Build what comes</span>
            <span className="inline-block bg-gradient-to-r from-blue-400 via-cyan-200 to-indigo-300 bg-clip-text text-transparent pb-1">
              next with us.
            </span>
          </h1>

          <p className="mt-6 sm:mt-7 text-slate-300 text-[15px] sm:text-lg md:text-xl leading-relaxed max-w-2xl mx-auto font-normal">
            Be part of a studio shaping modern software craft. At WICKGEN, you
            will innovate, grow, and build websites, mobile apps, and cloud
            platforms for ambitious brands.
          </p>
        </motion.div>
      </section>

      {/* =========================================================================
          SECTION 2: OUR WORK CULTURE (LIGHT APPLE STUDIO STAGE)
          ========================================================================= */}
      <section className="w-full bg-[#f5f5f7] py-16 sm:py-24 lg:py-32 px-5 sm:px-8 lg:px-12 overflow-x-clip">
        <div className="w-full max-w-[1280px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl space-y-4 mb-14 sm:mb-16"
          >
            <p className="text-xs sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-[#6e6e73]">
              Why WICKGEN
            </p>
            <h2 className="text-[clamp(1.85rem,1.1rem+2.8vw,3.375rem)] font-bold tracking-[-0.04em] text-[#1d1d1f] font-display leading-[1.06]">
              Designed for craft.{" "}
              <span className="text-[#86868b]">Built on trust.</span>
            </h2>
            <p className="text-[#6e6e73] text-base sm:text-lg leading-relaxed max-w-2xl">
              A supportive, engineering-driven studio built for autonomy,
              mastery, and meaningful work.
            </p>
          </motion.div>

          <div className="pt-12 border-t border-slate-300/60 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
            {benefits.map((item, i) => {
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
                  className="space-y-3.5"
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
          SECTION 3: APPLICATION PORTAL (APPLE STUDIO SPLIT FORM)
          ========================================================================= */}
      <section
        id="apply"
        className="w-full bg-[#f5f5f7] border-t border-slate-300/50 py-16 sm:py-24 lg:py-32 px-5 sm:px-8 lg:px-12 overflow-x-clip scroll-mt-20"
      >
        <div className="w-full max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left: Editorial Intro & Process Steps */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 space-y-10"
            >
              <div className="space-y-4">
                <p className="text-xs sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-[#6e6e73]">
                  Application Portal
                </p>
                <h2 className="text-[clamp(1.85rem,1.1rem+2.8vw,3.125rem)] font-bold tracking-[-0.04em] text-[#1d1d1f] font-display leading-[1.06]">
                  Start your{" "}
                  <span className="text-[#86868b]">journey here.</span>
                </h2>
                <p className="text-[#6e6e73] text-base sm:text-lg leading-relaxed">
                  Select your target role and share your credentials. Every
                  application is reviewed directly by our engineering team.
                </p>
              </div>

              <div className="pt-8 border-t border-slate-300/60 space-y-6">
                {hiringSteps.map((item) => (
                  <div key={item.step} className="flex items-start gap-4">
                    <span className="text-xs font-semibold tracking-[0.16em] text-[#86868b] mt-1 shrink-0">
                      {item.step}
                    </span>
                    <div className="space-y-1">
                      <h3 className="text-sm sm:text-base font-bold text-[#1d1d1f] tracking-[-0.015em] font-display">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#6e6e73] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right: Clean White Studio Application Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.8,
                delay: 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="lg:col-span-7 rounded-[24px] sm:rounded-[32px] bg-white p-5 sm:p-10 lg:p-12 shadow-[0_18px_50px_rgba(15,23,42,0.06)]"
            >
              {isSuccess ? (
                <div className="py-16 flex flex-col items-center justify-center text-center space-y-4">
                  <div className="h-16 w-16 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
                    <Check className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#1d1d1f] tracking-[-0.03em] font-display">
                    Application Received
                  </h3>
                  <p className="text-[#6e6e73] text-sm sm:text-base max-w-sm leading-relaxed">
                    Thank you for applying. We have received your submission and
                    our engineering team will review it within 3 business days.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-5"
                  noValidate
                >
                  {/* Anti-spam honeypot field (hidden from real visitors) */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="careers-website">Website</label>
                    <input
                      id="careers-website"
                      name="_honey"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm font-medium flex items-center gap-3"
                    >
                      <AlertCircle className="h-5 w-5 text-red-600 shrink-0" />
                      <span>{submitError}</span>
                    </div>
                  )}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="position"
                      className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6e6e73]"
                    >
                      Target Role *
                    </label>
                    <select
                      id="position"
                      value={formData.position}
                      onChange={(e) =>
                        setFormData({ ...formData, position: e.target.value })
                      }
                      className="w-full bg-[#f5f5f7] border border-transparent focus:bg-white focus:border-[#1d1d1f] text-[#1d1d1f] rounded-2xl px-4 py-3.5 text-base sm:text-sm focus:outline-none transition-all"
                    >
                      {openRoles.map((role) => (
                        <option key={role.value} value={role.value}>
                          {role.title} ({role.focus})
                        </option>
                      ))}
                    </select>
                    {formErrors.position && (
                      <p className="text-xs text-red-500 mt-1">
                        {formErrors.position}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="name"
                        className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6e6e73]"
                      >
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        maxLength={120}
                        autoComplete="name"
                        aria-invalid={Boolean(formErrors.name)}
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (formErrors.name) {
                            setFormErrors((prev) => ({ ...prev, name: "" }));
                          }
                        }}
                        className="w-full bg-[#f5f5f7] border border-transparent focus:bg-white focus:border-[#1d1d1f] text-[#1d1d1f] rounded-2xl px-4 py-3.5 text-base sm:text-sm placeholder:text-[#86868b] focus:outline-none transition-all"
                      />
                      {formErrors.name && (
                        <p className="text-xs text-red-500 mt-1">
                          {formErrors.name}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="email"
                        className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6e6e73]"
                      >
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        maxLength={254}
                        autoComplete="email"
                        aria-invalid={Boolean(formErrors.email)}
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (formErrors.email) {
                            setFormErrors((prev) => ({ ...prev, email: "" }));
                          }
                        }}
                        className="w-full bg-[#f5f5f7] border border-transparent focus:bg-white focus:border-[#1d1d1f] text-[#1d1d1f] rounded-2xl px-4 py-3.5 text-base sm:text-sm placeholder:text-[#86868b] focus:outline-none transition-all"
                      />
                      {formErrors.email && (
                        <p className="text-xs text-red-500 mt-1">
                          {formErrors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="coverLetter"
                      className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6e6e73]"
                    >
                      Statement of Interest *
                    </label>
                    <textarea
                      id="coverLetter"
                      required
                      maxLength={3000}
                      aria-invalid={Boolean(formErrors.coverLetter)}
                      rows="4"
                      placeholder="Tell us what excites you about software craft and building with WICKGEN..."
                      value={formData.coverLetter}
                      onChange={(e) => {
                        setFormData({
                          ...formData,
                          coverLetter: e.target.value,
                        });
                        if (formErrors.coverLetter) {
                          setFormErrors((prev) => ({
                            ...prev,
                            coverLetter: "",
                          }));
                        }
                      }}
                      className="w-full bg-[#f5f5f7] border border-transparent focus:bg-white focus:border-[#1d1d1f] text-[#1d1d1f] rounded-2xl px-4 py-3.5 text-base sm:text-sm placeholder:text-[#86868b] focus:outline-none transition-all resize-none"
                    />
                    {formErrors.coverLetter && (
                      <p className="text-xs text-red-500 mt-1">
                        {formErrors.coverLetter}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full px-7 py-4 rounded-full text-xs sm:text-sm font-semibold tracking-[-0.01em] bg-black hover:bg-white text-white hover:text-black border border-black hover:border-slate-300 transition-all duration-300 shadow-[0_8px_24px_rgba(0,0,0,0.16)] hover:shadow-[0_6px_20px_rgba(15,23,42,0.1)] active:scale-95 disabled:opacity-50 inline-flex items-center justify-center gap-2 group cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span>Submitting Application...</span>
                    ) : (
                      <>
                        <span>Submit Application</span>
                        <Send className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
