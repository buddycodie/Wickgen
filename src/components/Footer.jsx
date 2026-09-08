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
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.13-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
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
    <footer className="relative bg-dark-bg border-t border-dark-border overflow-hidden">
      {/* Background Subtle Radial Gradient */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          {/* Brand Info (5 cols) */}
          <div className="md:col-span-5 space-y-6">
            <Link to="/" className="flex items-center gap-2 group w-max">
              <img
                src={whiteLogo}
                alt="WickGen"
                className="h-8 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              We create modern software solutions that help businesses grow,
              scale, and thrive in the digital era. Combining innovative
              technology with clean design, WickGen delivers powerful digital
              experiences built for the future.
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map((platform) => (
                <a
                  key={platform.name}
                  href={platform.link}
                  aria-label={platform.name}
                  target={platform.link !== "#" ? "_blank" : undefined}
                  rel={platform.link !== "#" ? "noopener noreferrer" : undefined}
                  className="text-white/80 hover:text-white transition-all duration-200 hover:scale-110 hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.6)]"
                >
                  {platform.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nested container for Sitemap and Get in Touch columns */}
          <div className="md:col-span-7 grid grid-cols-2 md:grid-cols-7 gap-8 md:gap-12">
            {/* Quick Links (3 cols on md) */}
            <div className="col-span-1 md:col-span-3 space-y-4">
              <h4 className="text-sm font-semibold tracking-wider text-white uppercase">
                Sitemap
              </h4>
              <ul className="space-y-3">
                {[
                  { name: "Services", path: "/services/web-development" },
                  { name: "About Us", path: "/about" },
                  { name: "Careers", path: "/careers" },
                  { name: "Contact", path: "/contact" },
                ].map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Details (4 cols on md) */}
            <div className="col-span-1 md:col-span-4 space-y-4">
              <h4 className="text-sm font-semibold tracking-wider text-white uppercase">
                Get In Touch
              </h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-white shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-400">
                    100 Tech Venture Way, Suite 400, San Francisco, CA 94107
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-white shrink-0" />
                  <a
                    href="mailto:hello@wickgen.com"
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    hello@wickgen.com
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-white shrink-0" />
                  <a
                    href="tel:+14155552671"
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    +1 (415) 555-2671
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="border-t border-dark-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} WickGen. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
