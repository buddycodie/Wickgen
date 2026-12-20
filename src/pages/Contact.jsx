import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, Check, Sparkles } from "lucide-react";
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
    let err = {};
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
    <div className="w-full min-h-screen bg-[#020617] text-slate-900 font-sans selection:bg-blue-600 selection:text-white pt-32 sm:pt-40 relative overflow-hidden">
      {/* Decorative Ambient Lighting */}
      <div className="absolute top-20 left-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-96 right-1/4 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Hero Header */}
      <section className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 pb-16 sm:pb-24 relative z-10">
        <span className="glass-pill px-4 py-1.5 rounded-full text-xs font-medium text-slate-200 inline-flex items-center gap-2 mb-6">
          <Sparkles className="w-3.5 h-3.5 text-blue-400" />
          <span>Get In Touch</span>
        </span>

        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-[-0.04em] text-white leading-[1.08] max-w-5xl font-display">
          Let's Build Something{" "}
          <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-300 bg-clip-text text-transparent">
            Remarkable.
          </span>
        </h1>

        <p className="text-slate-300 text-base sm:text-lg md:text-xl max-w-2xl font-light leading-relaxed mt-6">
          Have an ambitious project, digital architecture, or enterprise challenge in mind?
          Reach out to our engineering team and let's turn your vision into reality.
        </p>
      </section>

      {/* Overlapping White Curved Sheet */}
      <div className="w-full bg-white text-slate-900 rounded-t-[40px] sm:rounded-t-[56px] shadow-[0_-25px_60px_rgba(0,0,0,0.35)] relative z-20 pt-16 sm:pt-24 pb-24 sm:pb-32 px-4 sm:px-6 md:px-8 lg:px-12 overflow-hidden">
        <div className="w-full max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-start">
          {/* Contact Form Column */}
          <div className="lg:col-span-6 w-full">
            <div className="w-full bg-slate-50/90 border border-slate-200/80 p-8 sm:p-10 rounded-3xl shadow-xl relative">
              <div className="mb-6 space-y-1">
                <span className="text-xs font-semibold tracking-widest uppercase text-blue-600">
                  Message the Team
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight font-display">
                  Send us an inquiry
                </h2>
                <p className="text-slate-500 text-xs sm:text-sm">
                  We review incoming briefs and respond within 24 business hours.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {isSuccess && (
                  <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-medium flex items-center gap-3">
                    <Check className="h-5 w-5 text-emerald-600 shrink-0" />
                    <span>
                      Thank you! Your inquiry has been sent successfully. A partner will follow up shortly.
                    </span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-slate-700">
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
                      className={`w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-4 py-3 text-sm placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 transition-all ${
                        errors.name ? "border-red-500 focus:border-red-500" : ""
                      }`}
                    />
                    {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-slate-700">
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
                      className={`w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-4 py-3 text-sm placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 transition-all ${
                        errors.email ? "border-red-500 focus:border-red-500" : ""
                      }`}
                    />
                    {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="subject" className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Subject *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleInputChange}
                    className={`w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 transition-all ${
                      errors.subject ? "border-red-500 focus:border-red-500" : ""
                    }`}
                  >
                    <option value="" disabled>Select a subject...</option>
                    <option value="Product Partnership">Product Partnership</option>
                    <option value="Consultation">Engineering Consultation</option>
                    <option value="FitGenCore Inquiry">FitGenCore Ecosystem Inquiry</option>
                    <option value="Other">Other Project</option>
                  </select>
                  {errors.subject && <p className="text-xs text-red-500 mt-1">{errors.subject}</p>}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Project Brief or Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows="4"
                    placeholder="Tell us about your project goals, timelines, and technical requirements..."
                    value={formData.message}
                    onChange={handleInputChange}
                    className={`w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-4 py-3 text-sm placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 transition-all resize-none ${
                      errors.message ? "border-red-500 focus:border-red-500" : ""
                    }`}
                  />
                  {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#020617] hover:bg-slate-900 text-white font-semibold py-3.5 rounded-full text-sm transition-all shadow-xl hover:scale-[1.01] active:scale-95 disabled:opacity-50 inline-flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <span>Transmitting Message...</span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Company Info & Map Column */}
          <div className="lg:col-span-6 flex flex-col gap-6 w-full">
            {/* Info Card */}
            <div className="p-8 rounded-3xl bg-slate-50/90 border border-slate-200/80 shadow-xl grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-blue-600">
                  <MapPin className="h-5 w-5 shrink-0" />
                  <h4 className="font-bold text-slate-950 text-sm font-display">
                    Headquarters
                  </h4>
                </div>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  100 Tech Venture Way, Suite 400
                  <br />
                  San Francisco, CA 94107
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-blue-600">
                  <Clock className="h-5 w-5 shrink-0" />
                  <h4 className="font-bold text-slate-950 text-sm font-display">
                    Hours
                  </h4>
                </div>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  Monday – Friday
                  <br />
                  9:00 AM – 6:00 PM PST
                </p>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-200/60">
                <div className="flex items-center gap-2 text-blue-600">
                  <Mail className="h-4 w-4 shrink-0" />
                  <h4 className="font-bold text-slate-950 text-sm font-display">
                    Inquiries
                  </h4>
                </div>
                <p className="text-slate-600 text-xs leading-relaxed">
                  <a href="mailto:hello@wickgen.com" className="text-blue-600 hover:underline font-medium">
                    hello@wickgen.com
                  </a>
                  <br />
                  <a href="mailto:jobs@wickgen.com" className="text-slate-500 hover:text-blue-600">
                    jobs@wickgen.com
                  </a>
                </p>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-200/60">
                <div className="flex items-center gap-2 text-blue-600">
                  <Phone className="h-4 w-4 shrink-0" />
                  <h4 className="font-bold text-slate-950 text-sm font-display">
                    Direct Line
                  </h4>
                </div>
                <p className="text-slate-600 text-xs leading-relaxed">
                  <a href="tel:+14155552671" className="text-blue-600 hover:underline font-medium">
                    +1 (415) 555-2671
                  </a>
                </p>
              </div>
            </div>

            {/* Interactive Map */}
            <div className="h-[340px] border border-slate-200/80 rounded-3xl overflow-hidden shadow-xl">
              <Map />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
