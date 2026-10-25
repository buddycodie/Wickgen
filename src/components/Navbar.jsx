import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";
import whiteLogo from "../assets/whitea.png";

const navItems = [
  { name: "About Us", path: "/about" },
  { name: "Careers", path: "/careers" },
  { name: "Contact", path: "/contact" },
];

const serviceItems = [
  { name: "Web Development", path: "/services/web-development" },
  { name: "Mobile App Development", path: "/services/mobile-development" },
  { name: "Management Systems", path: "/services/admin-dashboards" },
  { name: "SaaS Product Development", path: "/services/saas-development" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "glass-nav-translucent py-3.5 shadow-lg shadow-black/20"
            : "bg-transparent py-5"
        }`}
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group shrink-0">
            <img
              src={whiteLogo}
              alt="WickGen"
              className="h-7 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-8">
            {/* Services Dropdown */}
            <div className="relative group">
              <button
                className={`flex items-center gap-1.5 text-xs font-semibold tracking-wide uppercase transition-colors duration-200 hover:text-white ${
                  location.pathname.startsWith("/services")
                    ? "text-white"
                    : "text-slate-300"
                }`}
              >
                Services
                <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180" />
              </button>

              <div className="absolute left-0 top-full pt-3 w-64 z-50 opacity-0 scale-95 invisible group-hover:opacity-100 group-hover:scale-100 group-hover:visible transition-all duration-150 origin-top-left pointer-events-none group-hover:pointer-events-auto">
                <div className="rounded-2xl border border-white/10 bg-slate-950/90 p-2 shadow-2xl backdrop-blur-2xl">
                  {serviceItems.map((item) => (
                    <Link
                      key={item.name}
                      to={item.path}
                      className={`block rounded-xl px-4 py-2.5 text-xs font-medium transition-colors ${
                        location.pathname === item.path
                          ? "text-blue-400 bg-white/5"
                          : "text-slate-300 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Ecosystem / Flagship */}
            <Link
              to="/services/fitgencore"
              className={`text-xs font-semibold tracking-wide uppercase transition-colors duration-200 hover:text-white ${
                location.pathname === "/services/fitgencore"
                  ? "text-white"
                  : "text-slate-300"
              }`}
            >
              Ecosystem
            </Link>

            {/* Other static links */}
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`text-xs font-semibold tracking-wide uppercase transition-colors duration-200 hover:text-white ${
                    isActive ? "text-white" : "text-slate-300"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center gap-5 shrink-0">
            <Link
              to="/contact"
              className="text-xs font-medium text-slate-300 hover:text-white transition-colors"
            >
              Client Login
            </Link>

            <Link to="/contact">
              <button className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-white text-slate-950 hover:bg-slate-100 transition-all duration-200 shadow-md active:scale-95 hover:scale-105">
                <span>Start Project</span>
                <ArrowUpRight className="h-3 w-3" />
              </button>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 text-slate-300 hover:text-white rounded-lg focus:outline-none shrink-0"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 md:hidden bg-slate-950/95 backdrop-blur-2xl flex flex-col justify-center px-8 pt-20 overflow-y-auto text-white"
          >
            <div className="flex flex-col gap-5 text-center my-auto">
              <div>
                <button
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  className="w-full flex items-center justify-center gap-1.5 text-xl font-semibold tracking-wide text-slate-300 hover:text-white"
                >
                  Services
                  <ChevronDown
                    className={`h-5 w-5 transition-transform duration-200 ${
                      mobileServicesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {mobileServicesOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden flex flex-col gap-3 mt-3"
                    >
                      {serviceItems.map((item) => (
                        <Link
                          key={item.name}
                          to={item.path}
                          onClick={() => {
                            setMobileMenuOpen(false);
                            setMobileServicesOpen(false);
                          }}
                          className="text-sm font-medium text-slate-400 hover:text-white"
                        >
                          {item.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                to="/services/fitgencore"
                onClick={() => setMobileMenuOpen(false)}
                className="text-xl font-semibold text-slate-300 hover:text-white"
              >
                Ecosystem
              </Link>

              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-xl font-semibold text-slate-300 hover:text-white"
                >
                  {item.name}
                </Link>
              ))}

              <div className="mt-6 flex flex-col gap-3 w-full">
                <Link
                  to="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full"
                >
                  <button className="w-full bg-white text-slate-950 font-semibold text-base py-3 rounded-full transition-all shadow-lg active:scale-95">
                    Start Project
                  </button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
