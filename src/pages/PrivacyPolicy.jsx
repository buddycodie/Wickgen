import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Lock,
  FileCheck2,
  ArrowRight,
  Mail,
  MapPin,
} from "lucide-react";

const corePromises = [
  {
    icon: ShieldCheck,
    title: "Zero Data Selling",
    desc: "We never sell, rent, or trade your personal information to third-party advertisers or data brokers.",
  },
  {
    icon: Lock,
    title: "Protected by Default",
    desc: "Strict HTTPS transport, scoped access controls, and modern security headers protect every visit and submission.",
  },
  {
    icon: FileCheck2,
    title: "Transparent Agreements",
    desc: "Every project engagement, deliverable, and privacy obligation is documented clearly before work begins.",
  },
];

const privacySections = [
  {
    id: "privacy-collection",
    num: "01",
    title: "Information We Collect",
    body: [
      "We collect personal contact details—such as your full name, email address, phone number, company name, and project or career inquiry details—only when you voluntarily submit them through our Contact or Careers forms, or when you reach out to us directly by email.",
      "Like most modern websites, our hosting infrastructure may automatically process limited technical metadata (such as browser type, device category, referring page, and anonymized request timestamps) solely to ensure uptime, performance, and abuse protection.",
    ],
  },
  {
    id: "privacy-use",
    num: "02",
    title: "How We Use Your Information",
    body: [
      "Information you share with WICKGEN is used exclusively to respond to project inquiries, prepare proposals and consultations, review career applications, maintain ongoing client communications, and protect our platforms from spam or unauthorized activity.",
      "We do not use inquiry submissions for unsolicited mass marketing, automated profiling, or resale to third parties.",
    ],
  },
  {
    id: "privacy-security",
    num: "03",
    title: "Security & Data Protection",
    body: [
      "We safeguard personal information using encrypted TLS/HTTPS transmission, strict Content Security Policy (CSP) controls, hardened HTTP security headers, form validation and rate limiting, and least-privilege internal access.",
      "While no digital system can guarantee absolute immunity against every emerging threat, we continuously review and strengthen our engineering practices to protect the confidentiality and integrity of your data.",
    ],
  },
  {
    id: "privacy-cookies",
    num: "04",
    title: "Cookies & Third-Party Services",
    body: [
      "Our website prioritizes minimal tracking and avoids intrusive advertising cookies. Form submissions are processed through FormSubmit, and our Contact page embeds an interactive Google Maps location preview, which may apply Google's standard privacy terms when loaded.",
      "You can control or restrict cookies and third-party embeds at any time through your browser settings.",
    ],
  },
  {
    id: "privacy-rights",
    num: "05",
    title: "Data Retention & Your Rights",
    body: [
      "We retain inquiry and application records only for as long as reasonably necessary to fulfill the purpose for which they were submitted, comply with legal obligations, or maintain active business relationships.",
      "You may request access to, correction of, or deletion of your personal contact information at any time by contacting our team directly via email.",
    ],
  },
  {
    id: "privacy-updates",
    num: "06",
    title: "Policy Updates & Inquiries",
    body: [
      "We may update this Privacy Policy periodically as our products, services, or applicable regulations evolve. The effective date at the top of this page always reflects the latest revision.",
      "For privacy questions or data removal requests, email us at wickgeninfo@gmail.com.",
    ],
  },
];

const termsSections = [
  {
    id: "terms-acceptance",
    num: "01",
    title: "Acceptance of Terms",
    body: [
      "Welcome to WICKGEN. These Terms of Service govern your access to and use of our website, interactive demonstrations, and digital properties operated by WICKGEN (Pvt).",
      "By browsing or using this site, you agree to these Terms. If you do not agree with any provision, please discontinue use of the website.",
    ],
  },
  {
    id: "terms-ip",
    num: "02",
    title: "Intellectual Property Rights",
    body: [
      "Unless otherwise stated in a signed client agreement, all branding, trademarks, WICKGEN and WICKY visuals, interface designs, copy, motion assets, and underlying software remain the exclusive intellectual property of WICKGEN or its licensors.",
      "You may not reproduce, redistribute, modify, or commercially exploit any portion of this website without prior written permission.",
    ],
  },
  {
    id: "terms-engagements",
    num: "03",
    title: "Client Engagements & Scope",
    body: [
      "Information on this website is provided for general overview purposes and does not constitute a binding commercial offer. Custom software engineering, web and mobile development, management systems, and SaaS engagements are governed by separate Master Service Agreements (MSAs) and Statements of Work (SOWs) executed between WICKGEN and the client.",
    ],
  },
  {
    id: "terms-conduct",
    num: "04",
    title: "Acceptable Use",
    body: [
      "You agree not to misuse our forms or infrastructure, attempt unauthorized access to servers or networks, introduce malicious payloads, scrape content excessively, or impersonate another individual or organization when submitting inquiries.",
    ],
  },
  {
    id: "terms-liability",
    num: "05",
    title: "Limitation of Liability",
    body: [
      "This website is provided on an “as is” and “as available” basis. To the fullest extent permitted by applicable law, WICKGEN shall not be liable for any indirect, incidental, consequential, or punitive damages arising from your access to or reliance on this site or linked third-party services.",
    ],
  },
];

const tocItems = [
  { id: "privacy-policy", label: "Privacy Policy" },
  ...privacySections.map((s) => ({
    id: s.id,
    label: `${s.num}. ${s.title}`,
    sub: true,
  })),
  { id: "terms-of-service", label: "Terms of Service" },
  ...termsSections.map((s) => ({
    id: s.id,
    label: `${s.num}. ${s.title}`,
    sub: true,
  })),
];

export default function PrivacyPolicy() {
  return (
    <div className="w-full min-h-screen bg-white text-[#1d1d1f] font-sans selection:bg-[#0071e3] selection:text-white">
      {/* =========================================================================
          SECTION 1: CINEMATIC OBSIDIAN LEGAL HERO
          ========================================================================= */}
      <section className="relative min-h-[54svh] sm:min-h-[58svh] lg:min-h-[min(62svh,640px)] w-full bg-[#020617] flex flex-col items-center justify-center pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-20 px-5 sm:px-8 lg:px-12 overflow-hidden">
        {/* Seamless Ambient Glow (Zero Box Edges) */}
        <div
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse 46% 52% at 50% 48%, rgba(37, 99, 235, 0.24) 0%, rgba(56, 189, 248, 0.12) 38%, rgba(56, 189, 248, 0.02) 68%, rgba(2, 6, 23, 0) 100%)",
          }}
          className="absolute inset-0 pointer-events-none"
        />

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-[920px] mx-auto text-center flex flex-col items-center"
        >
          <p className="text-xs sm:text-[13px] font-semibold tracking-[0.18em] uppercase text-slate-300/90 mb-5">
            Legal &amp; Compliance
          </p>

          <h1 className="text-[clamp(2.25rem,1.25rem+4.2vw,5rem)] font-bold tracking-[-0.045em] text-white leading-[1.04] font-display">
            <span className="block sm:inline">Terms &amp; </span>
            <span className="inline-block bg-gradient-to-r from-blue-400 via-cyan-200 to-indigo-300 bg-clip-text text-transparent pb-1">
              privacy.
            </span>
          </h1>

          <p className="mt-5 sm:mt-6 text-slate-300 text-[15px] sm:text-lg leading-relaxed max-w-2xl mx-auto">
            Clear, plain-language standards covering how WICKGEN protects your
            information and governs the use of our digital platforms.
          </p>

          <div className="mt-7 flex items-center justify-center text-xs sm:text-[13px] text-slate-400 font-medium tracking-wide">
            <span>Effective Date: December 2026</span>
          </div>
        </motion.div>
      </section>

      {/* =========================================================================
          SECTION 2: THREE CARDLESS PRIVACY PROMISES
          ========================================================================= */}
      <section className="w-full bg-[#f5f5f7] py-14 sm:py-20 px-5 sm:px-8 lg:px-12 border-b border-slate-200/70">
        <div className="w-full max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
          {corePromises.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.65,
                  delay: i * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="space-y-3"
              >
                <Icon className="w-6 h-6 text-[#1d1d1f]" strokeWidth={1.75} />
                <h2 className="text-lg sm:text-xl font-bold text-[#1d1d1f] tracking-[-0.02em] font-display">
                  {item.title}
                </h2>
                <p className="text-[#6e6e73] text-sm sm:text-[15px] leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: STICKY INDEX + EDITORIAL LEGAL DOCUMENT
          ========================================================================= */}
      <section className="w-full bg-white py-16 sm:py-24 lg:py-28 px-5 sm:px-8 lg:px-12">
        <div className="w-full max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Table of Contents */}
          <aside className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-28 space-y-6">
            <div className="space-y-3">
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#6e6e73]">
                On this page
              </p>
              <nav aria-label="Legal document sections" className="space-y-1.5">
                {tocItems.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`block transition-colors duration-200 leading-snug ${
                      item.sub
                        ? "pl-3 py-1 text-[13px] text-[#6e6e73] hover:text-[#1d1d1f]"
                        : "pt-3 first:pt-1 pb-1 text-xs font-bold uppercase tracking-[0.1em] text-[#1d1d1f] hover:text-[#0071e3]"
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="pt-6 border-t border-slate-200/80 space-y-3 text-[13px] text-[#6e6e73]">
              <p className="font-semibold text-[#1d1d1f]">Direct Inquiries</p>
              <a
                href="mailto:wickgeninfo@gmail.com"
                className="flex items-center gap-2 hover:text-[#1d1d1f] transition-colors"
              >
                <Mail className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                <span>wickgeninfo@gmail.com</span>
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.75} />
                <span>63/A Devi Road, Kandy, Sri Lanka</span>
              </div>
            </div>
          </aside>

          {/* Right Editorial Legal Clauses */}
          <div className="lg:col-span-8 xl:col-span-9 max-w-3xl space-y-20 sm:space-y-24">
            {/* Privacy Policy */}
            <div id="privacy-policy" className="scroll-mt-28 space-y-10">
              <div className="space-y-3 pb-6 border-b border-slate-200/90">
                <p className="text-xs sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-[#6e6e73]">
                  Part 01
                </p>
                <h2 className="text-[clamp(1.85rem,1.2rem+2.2vw,2.75rem)] font-bold tracking-[-0.035em] text-[#1d1d1f] font-display leading-[1.08]">
                  Privacy Policy
                </h2>
                <p className="text-[#6e6e73] text-sm sm:text-base leading-relaxed">
                  How we collect, protect, and respect the personal details you
                  share when connecting with WICKGEN.
                </p>
              </div>

              <div className="divide-y divide-slate-200/75">
                {privacySections.map((section) => (
                  <article
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-28 py-8 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-[52px_minmax(0,1fr)] gap-3 sm:gap-5"
                  >
                    <span className="text-xs font-semibold tracking-[0.14em] text-[#86868b] font-display sm:pt-1.5">
                      {section.num}
                    </span>
                    <div className="space-y-3">
                      <h3 className="text-lg sm:text-xl font-bold text-[#1d1d1f] tracking-[-0.02em] font-display">
                        {section.title}
                      </h3>
                      {section.body.map((paragraph, idx) => (
                        <p
                          key={idx}
                          className="text-[#6e6e73] text-sm sm:text-[15px] leading-[1.75]"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Terms of Service */}
            <div
              id="terms-of-service"
              className="scroll-mt-28 pt-6 border-t border-slate-300/70 space-y-10"
            >
              <div className="space-y-3 pb-6 border-b border-slate-200/90 pt-8">
                <p className="text-xs sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-[#6e6e73]">
                  Part 02
                </p>
                <h2 className="text-[clamp(1.85rem,1.2rem+2.2vw,2.75rem)] font-bold tracking-[-0.035em] text-[#1d1d1f] font-display leading-[1.08]">
                  Terms of Service
                </h2>
                <p className="text-[#6e6e73] text-sm sm:text-base leading-relaxed">
                  The ground rules governing access to our website, brand
                  materials, and client project engagements.
                </p>
              </div>

              <div className="divide-y divide-slate-200/75">
                {termsSections.map((section) => (
                  <article
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-28 py-8 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-[52px_minmax(0,1fr)] gap-3 sm:gap-5"
                  >
                    <span className="text-xs font-semibold tracking-[0.14em] text-[#86868b] font-display sm:pt-1.5">
                      {section.num}
                    </span>
                    <div className="space-y-3">
                      <h3 className="text-lg sm:text-xl font-bold text-[#1d1d1f] tracking-[-0.02em] font-display">
                        {section.title}
                      </h3>
                      {section.body.map((paragraph, idx) => (
                        <p
                          key={idx}
                          className="text-[#6e6e73] text-sm sm:text-[15px] leading-[1.75]"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: CARDLESS APPLE CTA
          ========================================================================= */}
      <section className="w-full bg-[#f5f5f7] py-16 sm:py-24 px-5 sm:px-8 lg:px-12 border-t border-slate-200/70">
        <div className="w-full max-w-[960px] mx-auto text-center flex flex-col items-center gap-6 sm:gap-7">
          <div className="space-y-3 max-w-xl">
            <h2 className="text-[clamp(1.75rem,1.2rem+2vw,2.65rem)] font-bold text-[#1d1d1f] tracking-[-0.035em] font-display leading-[1.1]">
              Have a question about your data?
            </h2>
            <p className="text-[#6e6e73] text-sm sm:text-base leading-relaxed">
              Reach out directly if you need clarification on these terms, want
              to request data removal, or have a security inquiry.
            </p>
          </div>

          <Link to="/contact">
            <button className="px-8 py-3.5 rounded-full text-xs sm:text-sm font-semibold tracking-[-0.01em] bg-black hover:bg-white text-white hover:text-black border border-black hover:border-slate-300 transition-all duration-300 shadow-[0_8px_24px_rgba(0,0,0,0.16)] hover:shadow-[0_6px_20px_rgba(15,23,42,0.1)] active:scale-95 inline-flex items-center gap-2 group cursor-pointer">
              <span>CONTACT US</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
