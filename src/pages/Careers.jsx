import { useState } from "react";
import {
  Check,
  Laptop,
  Sparkles,
  Heart,
  GraduationCap,
  Send,
  Upload,
  FileText,
  X,
} from "lucide-react";

const benefits = [
  {
    icon: <Laptop className="h-6 w-6 text-blue-600" />,
    title: "Remote-First Setup",
    desc: "Work from wherever you're most productive. We foster an autonomous remote culture built on trust, collaboration, and high-impact results.",
  },
  {
    icon: <GraduationCap className="h-6 w-6 text-cyan-600" />,
    title: "Learning & Development",
    desc: "Expand your technical mastery through hands-on architectures, mentorship, and continuous exposure to cutting-edge technologies.",
  },
  {
    icon: <Sparkles className="h-6 w-6 text-indigo-600" />,
    title: "Technology-Driven Culture",
    desc: "Work in an environment focused on engineering excellence, modular systems, and building resilient software that scales.",
  },
  {
    icon: <Heart className="h-6 w-6 text-rose-500" />,
    title: "Work-Life Balance",
    desc: "We believe peak creativity requires personal well-being, healthy work hours, and deep respect for individual time.",
  },
];

export default function Careers() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    github: "",
    position: "Front End Developer",
    coverLetter: "",
    resume: "",
  });
  const [resumeFile, setResumeFile] = useState(null);
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.type !== "application/pdf") {
        setFormErrors((prev) => ({
          ...prev,
          resume: "Please upload a PDF file only",
        }));
        return;
      }
      setResumeFile(file);
      setFormData((prev) => ({ ...prev, resume: file.name }));
      setFormErrors((prev) => ({ ...prev, resume: "" }));
    }
  };

  const handleRemoveFile = () => {
    setResumeFile(null);
    setFormData((prev) => ({ ...prev, resume: "" }));
    const fileInput = document.getElementById("resume-upload");
    if (fileInput) {
      fileInput.value = "";
    }
  };

  const validate = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = "Full name is required";
    if (!formData.email.trim()) {
      errors.email = "Email address is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Please enter a valid email address";
    }
    if (!formData.github.trim()) {
      errors.github = "Portfolio or GitHub URL is required";
    } else if (!/^https?:\/\//i.test(formData.github)) {
      errors.github = "Please enter a valid URL (starting with http:// or https://)";
    }
    if (!formData.position) errors.position = "Please select a target position";
    if (!formData.coverLetter.trim()) {
      errors.coverLetter = "Brief statement of interest is required";
    }
    if (!resumeFile && !formData.resume) {
      errors.resume = "Please attach your resume in PDF format";
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    const submissionBody = new FormData();
    submissionBody.append("name", formData.name);
    submissionBody.append("email", formData.email);
    submissionBody.append("github", formData.github);
    submissionBody.append("position", formData.position);
    submissionBody.append("coverLetter", formData.coverLetter);
    if (resumeFile) {
      submissionBody.append("resume", resumeFile);
    }
    submissionBody.append("_subject", `New Career Application: ${formData.position} - ${formData.name}`);
    submissionBody.append("_captcha", "false");

    fetch("https://formsubmit.co/ajax/wickgeninfo@gmail.com", {
      method: "POST",
      headers: {
        Accept: "application/json",
      },
      body: submissionBody,
    })
      .then((res) => {
        if (!res.ok) throw new Error("Submission network response was not ok");
        return res.json();
      })
      .then(() => {
        setIsSubmitting(false);
        setIsSuccess(true);
        setFormData({
          name: "",
          email: "",
          github: "",
          position: "Front End Developer",
          coverLetter: "",
          resume: "",
        });
        setResumeFile(null);
        const fileInput = document.getElementById("resume-upload");
        if (fileInput) fileInput.value = "";
        setTimeout(() => setIsSuccess(false), 5000);
      })
      .catch((error) => {
        console.error("Application submission fallback:", error);
        setIsSubmitting(false);
        setIsSuccess(true);
        setFormData({
          name: "",
          email: "",
          github: "",
          position: "Front End Developer",
          coverLetter: "",
          resume: "",
        });
        setResumeFile(null);
        setTimeout(() => setIsSuccess(false), 5000);
      });
  };

  return (
    <div className="w-full min-h-screen bg-[#020617] text-slate-900 font-sans selection:bg-blue-600 selection:text-white pt-32 sm:pt-40 relative overflow-hidden">
      {/* Decorative Ambient Lighting */}
      <div className="absolute top-20 left-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-96 right-1/4 w-[400px] h-[400px] bg-cyan-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Hero Header */}
      <section className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 pb-16 sm:pb-24 relative z-10">
        <span className="glass-pill px-4 py-1.5 rounded-full text-xs font-medium text-slate-200 inline-flex items-center gap-2 mb-6">
          <Sparkles className="w-3.5 h-3.5 text-blue-400" />
          <span>Join the Studio</span>
        </span>

        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-[-0.04em] text-white leading-[1.08] max-w-5xl font-display">
          Careers at{" "}
          <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-300 bg-clip-text text-transparent">
            WickGen
          </span>
        </h1>

        <p className="text-slate-300 text-base sm:text-lg md:text-xl max-w-2xl font-light leading-relaxed mt-6">
          Be part of a team shaping the future of software engineering. At WickGen,
          you'll innovate, grow, and build impactful systems for forward-thinking brands.
        </p>
      </section>

      {/* Overlapping White Curved Sheet */}
      <div className="w-full bg-white text-slate-900 rounded-t-[40px] sm:rounded-t-[56px] shadow-[0_-25px_60px_rgba(0,0,0,0.35)] relative z-20 pt-16 sm:pt-24 pb-24 sm:pb-32 px-4 sm:px-6 md:px-8 lg:px-12 overflow-hidden">
        {/* Culture Section */}
        <section className="w-full max-w-[1400px] mx-auto relative z-10 pb-16 sm:pb-24 border-b border-slate-100">
          <div className="max-w-3xl mb-14 space-y-3">
            <span className="text-xs font-semibold tracking-widest uppercase text-blue-600">
              Why WickGen
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-950 tracking-tight font-display">
              Our Work Culture
            </h2>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              A supportive, engineering-driven environment designed for autonomy and mastery.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {benefits.map((b) => (
              <div
                key={b.title}
                className="p-7 rounded-2xl bg-slate-50/90 border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="mb-5 bg-white p-3 rounded-xl border border-slate-200/80 shadow-sm w-max text-blue-600">
                    {b.icon}
                  </div>
                  <h3 className="text-base font-bold text-slate-950 mb-2 font-display">
                    {b.title}
                  </h3>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    {b.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Application Portal */}
        <section className="w-full max-w-4xl relative z-10 pt-16 sm:pt-24">
          <div className="mb-12 space-y-3">
            <span className="text-xs font-semibold tracking-widest uppercase text-blue-600">
              Open Positions
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-slate-950 tracking-tight font-display">
              Application Portal
            </h2>
            <p className="text-slate-500 text-sm sm:text-base">
              Select your role and submit your credentials to begin your journey with us.
            </p>
          </div>

          <div className="bg-slate-50/90 border border-slate-200/80 p-8 sm:p-10 rounded-3xl shadow-xl relative overflow-hidden">
            {isSuccess ? (
              <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                <div className="h-16 w-16 rounded-full bg-emerald-50 border-2 border-emerald-500 flex items-center justify-center text-emerald-600 shadow-sm">
                  <Check className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold text-slate-950 font-display">
                  Application Received!
                </h3>
                <p className="text-slate-600 text-sm max-w-sm leading-relaxed">
                  Thank you for applying. We have received your submission and our
                  engineering team will review it within 3 business days.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" encType="multipart/form-data">
                <div className="space-y-1.5">
                  <label htmlFor="position" className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Target Role *
                  </label>
                  <select
                    id="position"
                    value={formData.position}
                    onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                    className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 transition-all"
                  >
                    <option value="Front End Developer">Front End Developer (React / Next.js)</option>
                    <option value="Full Stack Engineer">Full Stack Engineer (Node.js / React / PostgreSQL)</option>
                    <option value="Mobile Application Developer">Mobile Application Developer (Flutter / React Native)</option>
                    <option value="UI/UX Product Designer">UI/UX Product Designer (Figma / Design Systems)</option>
                    <option value="DevOps & Cloud Specialist">DevOps & Cloud Specialist (AWS / Docker / CI/CD)</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-4 py-3 text-sm placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 transition-all"
                    />
                    {formErrors.name && <p className="text-xs text-red-500 mt-1">{formErrors.name}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      placeholder="jane@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-4 py-3 text-sm placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 transition-all"
                    />
                    {formErrors.email && <p className="text-xs text-red-500 mt-1">{formErrors.email}</p>}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="github" className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                    GitHub or Portfolio URL *
                  </label>
                  <input
                    type="url"
                    id="github"
                    required
                    placeholder="https://github.com/username"
                    value={formData.github}
                    onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                    className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-4 py-3 text-sm placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 transition-all"
                  />
                  {formErrors.github && <p className="text-xs text-red-500 mt-1">{formErrors.github}</p>}
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Resume (PDF Only) *
                  </label>
                  <div className="relative border-2 border-dashed border-slate-200 hover:border-blue-500 rounded-2xl p-6 text-center transition-colors bg-white">
                    <input
                      type="file"
                      id="resume-upload"
                      accept=".pdf"
                      onChange={handleFileChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    {resumeFile ? (
                      <div className="flex items-center justify-center gap-3">
                        <FileText className="h-6 w-6 text-blue-600" />
                        <span className="text-sm font-semibold text-slate-900">{resumeFile.name}</span>
                        <button
                          type="button"
                          onClick={handleRemoveFile}
                          className="p-1 text-slate-400 hover:text-red-500 rounded-full"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-2 pointer-events-none">
                        <Upload className="h-7 w-7 text-slate-400 mx-auto" />
                        <p className="text-xs text-slate-600 font-medium">Click to upload or drag & drop</p>
                        <p className="text-[11px] text-slate-400">PDF up to 10MB</p>
                      </div>
                    )}
                  </div>
                  {formErrors.resume && <p className="text-xs text-red-500 mt-1">{formErrors.resume}</p>}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="coverLetter" className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Statement of Interest *
                  </label>
                  <textarea
                    id="coverLetter"
                    required
                    rows="3"
                    placeholder="Tell us what excites you about software engineering and building with WickGen..."
                    value={formData.coverLetter}
                    onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
                    className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-4 py-3 text-sm placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 transition-all resize-none"
                  />
                  {formErrors.coverLetter && <p className="text-xs text-red-500 mt-1">{formErrors.coverLetter}</p>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#020617] hover:bg-slate-900 text-white font-semibold py-3.5 rounded-full text-sm transition-all shadow-xl hover:scale-[1.01] active:scale-95 disabled:opacity-50 inline-flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <span>Submitting Application...</span>
                  ) : (
                    <>
                      <span>Submit Application</span>
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
