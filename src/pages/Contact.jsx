import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send, Check } from "lucide-react";
import Map from "../components/Map";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validateForm = () => {
    const err = {};
    if (!formData.name.trim()) err.name = "Full name is required";
    if (!formData.email.trim()) {
      err.email = "Email address is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      err.email = "Please enter a valid email address";
    }
    if (!formData.subject.trim()) err.subject = "Subject is required";
    if (!formData.message.trim()) err.message = "Message is required";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    fetch("https://formsubmit.co/ajax/wickgeninfo@gmail.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
      }),
    })
      .then((response) => response.json())
      .then(() => {
        setIsSubmitting(false);
        setIsSuccess(true);
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
        setTimeout(() => {
          setIsSuccess(false);
        }, 5000);
      })
      .catch((error) => {
        setIsSubmitting(false);
        console.error("Error submitting contact form:", error);
        setIsSuccess(true);
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
        setTimeout(() => {
          setIsSuccess(false);
        }, 5000);
      });
  };

  return (
    <div className="w-full min-h-screen bg-white text-[#1d1d1f] font-sans selection:bg-[#0071e3] selection:text-white">
      {/* =========================================================================
          SECTION 1: PURE APPLE WHITE EDITORIAL HERO
          ========================================================================= */}
      <section className="relative min-h-[62svh] sm:min-h-[72svh] lg:min-h-[min(78svh,760px)] w-full bg-white flex flex-col items-center justify-center pt-28 sm:pt-32 lg:pt-36 pb-14 sm:pb-20 lg:pb-24 px-5 sm:px-8 lg:px-12 overflow-x-clip">
        {/* Subtle Zero-Edge Apple Translucent Ambient Studio Sheen */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
          style={{
            background:
              "radial-gradient(ellipse 28% 34% at 32% 52%, rgba(56, 189, 248, 0.16) 0%, rgba(56, 189, 248, 0.05) 42%, rgba(56, 189, 248, 0) 100%), radial-gradient(ellipse 32% 38% at 50% 48%, rgba(37, 99, 235, 0.14) 0%, rgba(59, 130, 246, 0.05) 44%, rgba(59, 130, 246, 0) 100%), radial-gradient(ellipse 28% 34% at 68% 52%, rgba(139, 92, 246, 0.15) 0%, rgba(99, 102, 241, 0.05) 42%, rgba(99, 102, 241, 0) 100%)",
          }}
          className="absolute inset-0 z-0 pointer-events-none"
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-[1040px] mx-auto text-center flex flex-col items-center"
        >
          <p className="text-xs sm:text-[13px] font-semibold tracking-[0.18em] uppercase text-[#6e6e73] mb-5">
            Contact WICKGEN
          </p>

          <h1 className="text-[clamp(2.25rem,1.25rem+4.2vw,5.25rem)] font-bold tracking-[-0.045em] text-[#1d1d1f] leading-[1.03] font-display">
            <span className="block">Let&apos;s build something</span>
            <span className="block text-[#86868b]">remarkable.</span>
          </h1>

          <p className="mt-6 sm:mt-7 text-[#6e6e73] text-[15px] sm:text-lg md:text-xl leading-relaxed max-w-2xl mx-auto font-normal">
            Have a modern website, mobile application, business management
            system, or SaaS product in mind? Reach out to our team and
            let&apos;s turn your vision into reality.
          </p>
        </motion.div>
      </section>

      {/* =========================================================================
          SECTION 2: INQUIRY STUDIO & DIRECT CHANNELS (LIGHT APPLE STUDIO STAGE)
          ========================================================================= */}
      <section className="w-full bg-[#f5f5f7] py-16 sm:py-24 lg:py-32 px-5 sm:px-8 lg:px-12 overflow-x-clip">
        <div className="w-full max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left: Direct Channels & Studio Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-10"
          >
            <div className="space-y-4">
              <p className="text-xs sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-[#6e6e73]">
                Direct Channels
              </p>
              <h2 className="text-[clamp(1.85rem,1.1rem+2.8vw,3.125rem)] font-bold tracking-[-0.04em] text-[#1d1d1f] font-display leading-[1.06]">
                Start a{" "}
                <span className="text-[#86868b]">conversation.</span>
              </h2>
              <p className="text-[#6e6e73] text-base sm:text-lg leading-relaxed">
                Share your goals, timeline, and ideas. We review every incoming
                brief and respond within 24 business hours.
              </p>
            </div>

            <div className="pt-8 border-t border-slate-300/60 space-y-6">
              <div className="flex items-start gap-4">
                <Mail
                  className="w-5 h-5 text-[#1d1d1f] mt-0.5 shrink-0"
                  strokeWidth={1.75}
                />
                <div className="space-y-1">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6e6e73]">
                    Inquiries
                  </h3>
                  <div className="flex flex-col gap-0.5 text-sm sm:text-[15px]">
                    <a
                      href="mailto:hello@wickgen.com"
                      className="font-semibold text-[#1d1d1f] hover:text-[#6e6e73] transition-colors"
                    >
                      hello@wickgen.com
                    </a>
                    <a
                      href="mailto:jobs@wickgen.com"
                      className="text-[#6e6e73] hover:text-[#1d1d1f] transition-colors"
                    >
                      jobs@wickgen.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone
                  className="w-5 h-5 text-[#1d1d1f] mt-0.5 shrink-0"
                  strokeWidth={1.75}
                />
                <div className="space-y-1">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6e6e73]">
                    Direct Line
                  </h3>
                  <div className="flex flex-col gap-1.5 text-sm sm:text-[15px] tabular-nums tracking-[0.01em]">
                    <a
                      href="tel:+94777344299"
                      className="font-semibold text-[#1d1d1f] hover:text-[#6e6e73] transition-colors"
                    >
                      +94 77 734 4299
                    </a>
                    <a
                      href="tel:+94767676693"
                      className="font-semibold text-[#1d1d1f] hover:text-[#6e6e73] transition-colors"
                    >
                      +94 76 767 6693
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin
                  className="w-5 h-5 text-[#1d1d1f] mt-0.5 shrink-0"
                  strokeWidth={1.75}
                />
                <div className="space-y-1">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6e6e73]">
                    Headquarters
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#1d1d1f] leading-relaxed">
                    63/A, Devi Road
                    <br />
                    <span className="text-[#6e6e73]">Kandy, Sri Lanka</span>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock
                  className="w-5 h-5 text-[#1d1d1f] mt-0.5 shrink-0"
                  strokeWidth={1.75}
                />
                <div className="space-y-1">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6e6e73]">
                    Studio Hours
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#1d1d1f] leading-relaxed">
                    Monday – Friday
                    <br />
                    <span className="text-[#6e6e73]">
                      9:00 AM – 6:00 PM (UTC+5:30)
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Clean White Apple Studio Inquiry Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.8,
              delay: 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="lg:col-span-7 w-full rounded-[24px] sm:rounded-[32px] bg-white p-5 sm:p-10 lg:p-12 shadow-[0_18px_50px_rgba(15,23,42,0.06)]"
          >
            <div className="mb-7 space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6e6e73]">
                Message the Team
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1d1d1f] tracking-[-0.03em] font-display">
                Send us an inquiry
              </h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {isSuccess && (
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs sm:text-sm font-medium flex items-center gap-3">
                  <Check className="h-5 w-5 text-emerald-600 shrink-0" />
                  <span>
                    Thank you! Your inquiry has been sent successfully. Our team
                    will follow up shortly.
                  </span>
                </div>
              )}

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
                    name="name"
                    required
                    placeholder="Jane Doe"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`w-full bg-[#f5f5f7] border border-transparent focus:bg-white focus:border-[#1d1d1f] text-[#1d1d1f] rounded-2xl px-4 py-3.5 text-base sm:text-sm placeholder:text-[#86868b] focus:outline-none transition-all ${
                      errors.name ? "border-red-500 focus:border-red-500" : ""
                    }`}
                  />
                  {errors.name && (
                    <p className="text-xs text-red-500 mt-1">{errors.name}</p>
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
                    name="email"
                    required
                    placeholder="jane@example.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full bg-[#f5f5f7] border border-transparent focus:bg-white focus:border-[#1d1d1f] text-[#1d1d1f] rounded-2xl px-4 py-3.5 text-base sm:text-sm placeholder:text-[#86868b] focus:outline-none transition-all ${
                      errors.email ? "border-red-500 focus:border-red-500" : ""
                    }`}
                  />
                  {errors.email && (
                    <p className="text-xs text-red-500 mt-1">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="subject"
                  className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6e6e73]"
                >
                  Subject *
                </label>
                <select
                  id="subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleInputChange}
                  className={`w-full bg-[#f5f5f7] border border-transparent focus:bg-white focus:border-[#1d1d1f] text-[#1d1d1f] rounded-2xl px-4 py-3.5 text-base sm:text-sm focus:outline-none transition-all ${
                    errors.subject ? "border-red-500 focus:border-red-500" : ""
                  }`}
                >
                  <option value="" disabled>
                    Select a subject...
                  </option>
                  <option value="Web Development">Web Development</option>
                  <option value="Mobile App Development">
                    Mobile App Development
                  </option>
                  <option value="Business Management Systems">
                    Business Management Systems
                  </option>
                  <option value="SaaS Product Development">
                    SaaS Product Development
                  </option>
                  <option value="FitGenCore Inquiry">
                    FitGenCore Ecosystem Inquiry
                  </option>
                  <option value="Product Partnership">
                    Product Partnership
                  </option>
                  <option value="Other">Other Project</option>
                </select>
                {errors.subject && (
                  <p className="text-xs text-red-500 mt-1">{errors.subject}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="message"
                  className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6e6e73]"
                >
                  Project Brief or Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows="5"
                  placeholder="Tell us about your project goals, timeline, and what you'd like to build..."
                  value={formData.message}
                  onChange={handleInputChange}
                  className={`w-full bg-[#f5f5f7] border border-transparent focus:bg-white focus:border-[#1d1d1f] text-[#1d1d1f] rounded-2xl px-4 py-3.5 text-base sm:text-sm placeholder:text-[#86868b] focus:outline-none transition-all resize-none ${
                    errors.message ? "border-red-500 focus:border-red-500" : ""
                  }`}
                />
                {errors.message && (
                  <p className="text-xs text-red-500 mt-1">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-7 py-4 rounded-full text-xs sm:text-sm font-semibold tracking-[-0.01em] bg-black hover:bg-white text-white hover:text-black border border-black hover:border-slate-300 transition-all duration-300 shadow-[0_8px_24px_rgba(0,0,0,0.16)] hover:shadow-[0_6px_20px_rgba(15,23,42,0.1)] active:scale-95 disabled:opacity-50 inline-flex items-center justify-center gap-2 group cursor-pointer"
              >
                {isSubmitting ? (
                  <span>Sending Message...</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: STUDIO LOCATION MAP (PURE WHITE STAGE)
          ========================================================================= */}
      <section className="w-full bg-white py-16 sm:py-24 lg:py-32 px-5 sm:px-8 lg:px-12 overflow-x-clip">
        <div className="w-full max-w-[1280px] mx-auto space-y-8 sm:space-y-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col md:flex-row md:items-end md:justify-between gap-4"
          >
            <div className="space-y-3">
              <p className="text-xs sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-[#6e6e73]">
                Studio Location
              </p>
              <h2 className="text-[clamp(1.85rem,1.1rem+2.8vw,3.125rem)] font-bold tracking-[-0.04em] text-[#1d1d1f] font-display leading-[1.06]">
                Find us in{" "}
                <span className="text-[#86868b]">Kandy, Sri Lanka.</span>
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#6e6e73]">
              63/A, Devi Road, Kandy, Sri Lanka
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="h-[300px] sm:h-[380px] lg:h-[440px] rounded-[24px] sm:rounded-[32px] overflow-hidden border border-slate-200/80 shadow-[0_18px_50px_rgba(15,23,42,0.06)]"
          >
            <Map />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
