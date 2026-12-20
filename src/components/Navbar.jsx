import { useState, useEffect, useRef } from "react";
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
  { name: "Business Management Systems", path: "/services/admin-dashboards" },
  { name: "SaaS Product Development", path: "/services/saas-development" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const closeTimerRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 20;
      setScrolled((prev) => (prev === next ? prev : next));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Dismiss desktop Services flyout on Escape key
  useEffect(() => {
    if (!servicesOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [servicesOpen]);

  // Clean up any pending hover-close timer on unmount
  useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const cancelCloseTimer = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openServices = () => {
    cancelCloseTimer();
    setServicesOpen(true);
  };

  const scheduleCloseServices = () => {
    cancelCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setServicesOpen(false);
    }, 110);
  };

  const closeServicesNow = () => {
    cancelCloseTimer();
    setServicesOpen(false);
  };

  const isServiceActive =
    location.pathname.startsWith("/services") &&
    location.pathname !== "/services/fitgencore";

  return (
    <>
      {/* Subtle Transparent Frosted Backdrop Over the Rest of the Website */}
      <AnimatePresence>
        {servicesOpen && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onPointerEnter={closeServicesNow}
            onClick={closeServicesNow}
            style={{
              background: "rgba(15, 23, 42, 0.38)",
              backdropFilter: "blur(18px) saturate(140%)",
              WebkitBackdropFilter: "blur(18px) saturate(140%)",
            }}
            className="hidden md:block fixed inset-0 z-[60]"
          />
        )}
      </AnimatePresence>

      <header
        onPointerEnter={cancelCloseTimer}
        onPointerLeave={scheduleCloseServices}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) {
            closeServicesNow();
          }
        }}
        className="fixed top-0 left-0 w-full z-[70] transform-gpu"
      >
        {/* Top Global Navigation Row (Keeps Exact Navbar Color & Transparency Only on Top Bar) */}
        <div
          className={`w-full transition-[background-color,box-shadow] duration-300 ${
            scrolled || servicesOpen
              ? "glass-nav-translucent shadow-[0_8px_24px_rgba(15,23,42,0.16)]"
              : "bg-gradient-to-b from-[#020617]/50 to-transparent"
          }`}
        >
          <div
            className={`w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 flex items-center justify-between transition-[padding] duration-300 ${
              scrolled || servicesOpen ? "py-3" : "py-4 sm:py-5"
            }`}
          >
          {/* Logo */}
          <Link
            to="/"
            onClick={closeServicesNow}
            onPointerEnter={closeServicesNow}
            className="flex items-center gap-2 group shrink-0"
          >
            <img
              src={whiteLogo}
              alt="WickGen"
              className="h-6 sm:h-7 w-auto object-contain opacity-95 group-hover:opacity-100 transition-opacity duration-300"
            />
          </Link>

          {/* Desktop Nav Items - Apple Global Nav Precision */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-8 lg:gap-9"
          >
            {/* Services Dropdown Trigger */}
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-controls="services-mega-flyout"
              onPointerEnter={(e) => {
                if (e.pointerType !== "touch") openServices();
              }}
              onClick={() =>
                servicesOpen ? closeServicesNow() : openServices()
              }
              className={`flex items-center gap-1 text-[12px] font-medium tracking-[-0.01em] transition-colors duration-200 hover:text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 rounded-sm ${
                servicesOpen || isServiceActive ? "text-white" : "text-white/90"
              }`}
            >
              Services
              <ChevronDown
                className={`h-3 w-3 opacity-70 transition-transform duration-300 ${
                  servicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Other static links */}
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  aria-current={isActive ? "page" : undefined}
                  onClick={closeServicesNow}
                  onPointerEnter={closeServicesNow}
                  className={`text-[12px] font-medium tracking-[-0.01em] transition-colors duration-200 hover:text-white ${
                    isActive ? "text-white" : "text-white/90"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Button */}
          <div
            onPointerEnter={closeServicesNow}
            className="hidden md:flex items-center shrink-0"
          >
            <Link to="/contact" onClick={closeServicesNow}>
              <button className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[12px] font-semibold tracking-[-0.01em] bg-white text-[#1d1d1f] hover:bg-white/90 transition-all duration-300 shadow-[0_2px_12px_rgba(255,255,255,0.18)] active:scale-95 cursor-pointer">
                <span>Start a Project</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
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
        </div>

        {/* Seamless Transparent Services Shelf (Floats Directly Over the Frosted Backdrop — No Dark Navbar Band) */}
        <AnimatePresence>
          {servicesOpen && (
            <motion.div
              id="services-mega-flyout"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="hidden md:block w-full bg-transparent"
            >
              <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 pt-6 pb-8">
                <div className="max-w-md mx-auto">
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/75 [text-shadow:0_1px_10px_rgba(2,6,23,0.45)] mb-3">
                    Services
                  </p>
                  <ul className="space-y-1.5">
                    {serviceItems.map((item) => {
                      const isActive = location.pathname === item.path;
                      return (
                        <li key={item.name}>
                          <Link
                            to={item.path}
                            aria-current={isActive ? "page" : undefined}
                            onClick={closeServicesNow}
                            className={`block whitespace-nowrap text-[19px] lg:text-[22px] font-semibold tracking-[-0.02em] leading-[1.35] [text-shadow:0_2px_14px_rgba(2,6,23,0.45)] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 rounded-sm ${
                              isActive
                                ? "text-blue-300"
                                : "text-white/95 hover:text-white"
                            }`}
                          >
                            {item.name}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[65] md:hidden bg-slate-950/95 backdrop-blur-2xl flex flex-col justify-center px-8 pt-20 overflow-y-auto text-white"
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
