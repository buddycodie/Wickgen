import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import whiteLogo from "../assets/whitea.png";

const socialLinks = [
  {
    name: "Facebook",
    link: "#",
    icon: (
      <svg className="h-[18px] w-[18px] fill-current" viewBox="0 0 24 24">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    link: "https://www.instagram.com/wickgenco?igshid=OGQ5ZDc2ODk2ZA%3D%3D",
    icon: (
      <svg className="h-[18px] w-[18px] fill-current" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.13-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.449-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    name: "Twitter",
    link: "https://x.com/teamwickgen",
    icon: (
      <svg className="h-[18px] w-[18px] fill-current" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/company/wickgen-cooperation/?viewAsMember=true",
    icon: (
      <svg className="h-[18px] w-[18px] fill-current" viewBox="0 0 24 24">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1-2 2 2 2 0 0 1 2-2z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="relative bg-white border-t border-slate-200/80 overflow-hidden text-slate-500">
      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 py-16 sm:py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          {/* Brand Info (5 cols) */}
          <div className="md:col-span-5 space-y-5">
            <Link to="/" className="flex items-center gap-2 group w-max">
              <img
                src={whiteLogo}
                alt="WickGen"
                className="h-6 sm:h-7 w-auto object-contain brightness-0 opacity-90 group-hover:opacity-100 transition-opacity duration-300"
              />
            </Link>
            <p className="text-slate-500 text-xs sm:text-[13px] leading-relaxed max-w-sm">
              We engineer modern software ecosystems that empower organizations
              to grow, scale, and lead in the digital era. Designed with
              precision and built for the future.
            </p>
            <div className="flex items-center gap-4 pt-1">
              {socialLinks.map((platform) => (
                <a
                  key={platform.name}
                  href={platform.link}
                  aria-label={platform.name}
                  target={platform.link !== "#" ? "_blank" : undefined}
                  rel={platform.link !== "#" ? "noopener noreferrer" : undefined}
                  className="text-slate-400 hover:text-[#0071e3] transition-colors duration-200"
                >
                  {platform.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nested container for Sitemap and Get in Touch columns */}
          <div className="md:col-span-7 grid grid-cols-2 md:grid-cols-7 gap-8 md:gap-12">
            {/* Quick Links (3 cols on md) */}
            <div className="col-span-1 md:col-span-3 space-y-3.5">
              <h4 className="text-[12px] font-semibold tracking-[-0.01em] text-[#1d1d1f]">
                Explore WickGen
              </h4>
              <ul className="space-y-2.5">
                {[
                  { name: "Web Development", path: "/services/web-development" },
                  { name: "Mobile App Development", path: "/services/mobile-development" },
                  { name: "Business Management Systems", path: "/services/admin-dashboards" },
                  { name: "SaaS Product Development", path: "/services/saas-development" },
                  { name: "FITGENCORE Ecosystem", path: "/services/fitgencore" },
                  { name: "About Us", path: "/about" },
                  { name: "Careers", path: "/careers" },
                  { name: "Contact", path: "/contact" },
                ].map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-[12px] text-slate-500 hover:text-[#0071e3] transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Details (4 cols on md) */}
            <div className="col-span-1 md:col-span-4 space-y-3.5">
              <h4 className="text-[12px] font-semibold tracking-[-0.01em] text-[#1d1d1f]">
                Get In Touch
              </h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-[#0071e3] shrink-0 mt-0.5" />
                  <span className="text-[12px] text-slate-600 leading-relaxed">
                    100 Tech Venture Way, Suite 400, San Francisco, CA 94107
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[#0071e3] shrink-0" />
                  <a
                    href="mailto:hello@wickgen.com"
                    className="text-[12px] text-slate-600 hover:text-[#0071e3] transition-colors"
                  >
                    hello@wickgen.com
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-[#0071e3] shrink-0" />
                  <a
                    href="tel:+14155552671"
                    className="text-[12px] text-slate-600 hover:text-[#0071e3] transition-colors"
                  >
                    +1 (415) 555-2671
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="border-t border-slate-200/80 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-slate-500">
          <p>Copyright © {new Date().getFullYear()} WickGen Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-[#0071e3] transition-colors">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
