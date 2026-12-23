import { FileText, Shield, Sparkles } from "lucide-react";

export default function PrivacyPolicy() {
  return (
    <div className="w-full min-h-screen bg-[#020617] text-slate-900 font-sans selection:bg-blue-600 selection:text-white pt-28 sm:pt-36 lg:pt-40 relative overflow-x-clip">
      {/* Decorative Ambient Lighting */}
      <div className="absolute top-20 left-1/4 w-[600px] max-w-full h-[600px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-96 right-1/4 w-[400px] max-w-full h-[400px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Hero Header */}
      <section className="w-full max-w-[1400px] mx-auto px-5 sm:px-6 md:px-8 lg:px-12 pb-14 sm:pb-24 relative z-10">
        <span className="glass-pill px-4 py-1.5 rounded-full text-xs font-medium text-slate-200 inline-flex items-center gap-2 mb-6">
          <Sparkles className="w-3.5 h-3.5 text-blue-400" />
          <span>Legal & Compliance</span>
        </span>

        <h1 className="text-[clamp(2.25rem,1.25rem+4.2vw,5.25rem)] font-bold tracking-[-0.04em] text-white leading-[1.06] max-w-5xl font-display">
          Terms &{" "}
          <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-300 bg-clip-text text-transparent">
            Privacy
          </span>
        </h1>

        <p className="text-slate-300 text-sm sm:text-base font-medium tracking-wide mt-4">
          Effective Date: October 2026
        </p>
      </section>

      {/* Overlapping White Curved Sheet */}
      <div className="w-full bg-white text-slate-900 rounded-t-[32px] sm:rounded-t-[56px] shadow-[0_-25px_60px_rgba(0,0,0,0.35)] relative z-20 pt-14 sm:pt-24 pb-20 sm:pb-32 px-5 sm:px-6 md:px-8 lg:px-12 overflow-x-clip">
        <div className="w-full max-w-[1400px] mx-auto space-y-16">
          {/* Terms Section */}
          <section className="space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
              <div className="bg-blue-50 p-2.5 rounded-xl border border-blue-100 text-blue-600 shadow-sm">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight font-display">
                Terms of Service
              </h2>
            </div>

            <div className="space-y-6 text-slate-600 text-sm leading-relaxed">
              <div className="space-y-2">
                <h3 className="text-base font-bold text-slate-950 font-display">1. Introduction</h3>
                <p>
                  Welcome to WickGen. These Terms of Service ("Terms") govern your access to and use
                  of our website, applications, APIs, and client services provided by WickGen.
                </p>
                <p>
                  By accessing or utilizing our digital infrastructure, you confirm your acceptance of these Terms.
                  If you disagree with any portion of these provisions, you should refrain from accessing our services.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-base font-bold text-slate-950 font-display">2. Intellectual Property Rights</h3>
                <p>
                  Unless explicitly designated otherwise in client agreements, all visual layouts, trademarks, logos,
                  engineering frameworks, and proprietary software materials remain the exclusive intellectual property
                  of WickGen or its licensors.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-base font-bold text-slate-950 font-display">3. Client Engagements & Scope</h3>
                <p>
                  Formal design, software development, cloud deployments, and consultations are governed by distinct
                  Master Service Agreements (MSAs) and Statements of Work (SOWs) executed directly between WickGen and clients.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-base font-bold text-slate-950 font-display">4. Limitation of Liability</h3>
                <p>
                  To the maximum extent permitted by applicable law, WickGen shall not be liable for incidental, indirect,
                  or consequential damages arising out of your utilization of our digital properties.
                </p>
              </div>
            </div>
          </section>

          {/* Privacy Section */}
          <section className="space-y-6 pt-10 border-t border-slate-100">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
              <div className="bg-emerald-50 p-2.5 rounded-xl border border-emerald-100 text-emerald-600 shadow-sm">
                <Shield className="h-6 w-6 text-emerald-600" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight font-display">
                Privacy Policy
              </h2>
            </div>

            <div className="space-y-6 text-slate-600 text-sm leading-relaxed">
              <div className="space-y-2">
                <h3 className="text-base font-bold text-slate-950 font-display">1. Information We Collect</h3>
                <p>
                  We collect personal contact information (such as name, email address, company details, and project briefs)
                  strictly when you choose to submit inquiries, schedule architecture consultations, or apply for open roles.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-base font-bold text-slate-950 font-display">2. How We Utilize Your Data</h3>
                <p>
                  Collected data is used solely to respond to inquiries, evaluate candidate applications, manage business
                  correspondence, and maintain security protocols across our platforms. We never sell or lease user data to third parties.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-base font-bold text-slate-950 font-display">3. Data Retention & Security</h3>
                <p>
                  We implement industry-standard encryption protocols, strict access boundaries, and periodic security
                  audits to ensure the confidentiality and integrity of your information.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-base font-bold text-slate-950 font-display">4. Contact Our Legal Officer</h3>
                <p>
                  For any privacy questions or data requests, please contact{" "}
                  <a href="mailto:hello@wickgen.com" className="text-blue-600 hover:underline font-semibold">
                    hello@wickgen.com
                  </a>
                  .
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
