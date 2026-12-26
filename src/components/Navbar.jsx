import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight, ChevronDown, Mail, Phone } from "lucide-react";
import whiteLogo from "../assets/whitea.webp";

const navItems = [
  { name: "About", path: "/about" },
  { name: "Careers", path: "/careers" },
  { name: "Contact", path: "/contact" },
];

const serviceItems = [
  { name: "Web Development", path: "/services/web-development" },
  { name: "Mobile App Development", path: "/services/mobile-development" },
  { name: "Business Management Systems", path: "/services/admin-dashboards" },
  { name: "SaaS Product Development", path: "/services/saas-development" },
];

const socialLinks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/share/1CWTkMqjUi/?mibextid=wwXIfr",
    icon: (
      <svg className="h-[18px] w-[18px] fill-current" viewBox="0 0 24 24">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/wickgenco?igshid=OGQ5ZDc2ODk2ZA%3D%3D",
    icon: (
      <svg className="h-[18px] w-[18px] fill-current" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.13-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.449-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    name: "Twitter",
    href: "https://x.com/teamwickgen",
    icon: (
      <svg className="h-[18px] w-[18px] fill-current" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/wickgen-cooperation/?viewAsMember=true",
    icon: (
      <svg className="h-[18px] w-[18px] fill-current" viewBox="0 0 24 24">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1-2 2 2 2 0 0 1 2-2z" />
      </svg>
    ),
  },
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

  // Dismiss desktop Services flyout and mobile drawer on Escape key
  useEffect(() => {
    if (!servicesOpen && !mobileMenuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [servicesOpen, mobileMenuOpen]);

  // Lock page scroll while mobile drawer is open
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileMenuOpen]);

  // Close menus cleanly when navigating or resizing to desktop
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const handleMediaChange = (e) => {
      if (e.matches) {
        setMobileMenuOpen(false);
        setMobileServicesOpen(false);
      }
    };
    mediaQuery.addEventListener("change", handleMediaChange);
    return () => mediaQuery.removeEventListener("change", handleMediaChange);
  }, []);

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
  const isDarkHeroRoute =
    location.pathname === "/" ||
    location.pathname === "/about" ||
    location.pathname === "/careers" ||
    location.pathname === "/privacy" ||
    location.pathname === "/fitgencore" ||
    location.pathname === "/services/fitgencore";
  const isLightHeroRoute = !isDarkHeroRoute;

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
          style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
          className={`w-full transition-[background-color,box-shadow] duration-300 ${
            scrolled || servicesOpen || mobileMenuOpen || isLightHeroRoute
              ? "glass-nav-translucent shadow-[0_8px_24px_rgba(15,23,42,0.16)]"
              : "bg-gradient-to-b from-[#020617]/50 to-transparent"
          }`}
        >
          <div
            className={`w-full max-w-[1400px] md:max-w-[980px] lg:max-w-[1040px] xl:max-w-[1080px] mx-auto pl-[max(1rem,env(safe-area-inset-left,0px))] pr-[max(1rem,env(safe-area-inset-right,0px))] sm:px-6 md:px-8 flex items-center justify-between gap-4 transition-[padding] duration-300 ${
              scrolled || servicesOpen || mobileMenuOpen || isLightHeroRoute
                ? "py-2.5 sm:py-3"
                : "py-3.5 sm:py-5"
            }`}
          >
          {/* Logo */}
          <Link
            to="/"
            onClick={() => {
              closeServicesNow();
              setMobileMenuOpen(false);
            }}
            onPointerEnter={closeServicesNow}
            className="flex items-center gap-2 group shrink-0"
          >
            <img
              src={whiteLogo}
              alt="Wickgen"
              className="h-6 sm:h-7 w-auto object-contain opacity-95 group-hover:opacity-100 transition-opacity duration-300"
            />
          </Link>

          {/* Desktop Nav Items - Apple Global Nav Precision */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-6 lg:gap-9"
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
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            className="md:hidden min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center text-slate-200 hover:text-white rounded-lg focus-visible:outline-2 focus-visible:outline-blue-400 shrink-0 cursor-pointer"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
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
              <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 pt-7 pb-10">
                <div className="max-w-[960px] mx-auto grid grid-cols-[minmax(0,1.5fr)_minmax(0,0.85fr)_minmax(0,1.15fr)] gap-6 md:gap-8 lg:gap-12 items-start">
                  {/* Column 1: Services */}
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/75 [text-shadow:0_1px_10px_rgba(2,6,23,0.45)] mb-3.5">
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
                              className={`block lg:whitespace-nowrap text-[17px] lg:text-[20px] xl:text-[22px] tracking-[-0.02em] leading-[1.35] [text-shadow:0_2px_14px_rgba(2,6,23,0.45)] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 rounded-sm ${
                                isActive
                                  ? "font-bold text-white"
                                  : "font-medium text-white/80 hover:text-white"
                              }`}
                            >
                              {item.name}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {/* Column 2: Quick Links (Social Icons Only) */}
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/75 [text-shadow:0_1px_10px_rgba(2,6,23,0.45)] mb-4">
                      Quick Links
                    </p>
                    <div className="flex flex-wrap items-center gap-3.5 lg:gap-4">
                      {socialLinks.map((platform) => (
                        <a
                          key={platform.name}
                          href={platform.href}
                          aria-label={platform.name}
                          target={platform.href !== "#" ? "_blank" : undefined}
                          rel={
                            platform.href !== "#"
                              ? "noopener noreferrer"
                              : undefined
                          }
                          onClick={closeServicesNow}
                          className="text-white/85 hover:text-white transition-all duration-200 hover:-translate-y-0.5 drop-shadow-[0_1px_8px_rgba(2,6,23,0.45)]"
                        >
                          {platform.icon}
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Column 3: Get In Touch (Email & Direct Numbers) */}
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/75 [text-shadow:0_1px_10px_rgba(2,6,23,0.45)] mb-3.5">
                      Get In Touch
                    </p>
                    <div className="space-y-3.5 text-[13px] lg:text-[14px] [text-shadow:0_1px_12px_rgba(2,6,23,0.45)]">
                      <a
                        href="mailto:wickgeninfo@gmail.com"
                        onClick={closeServicesNow}
                        className="flex items-center gap-2.5 text-white/90 hover:text-white font-medium transition-colors"
                      >
                        <Mail className="w-4 h-4 text-white/70 shrink-0" />
                        <span>wickgeninfo@gmail.com</span>
                      </a>

                      <div className="flex items-start gap-2.5">
                        <Phone className="w-4 h-4 text-white/70 shrink-0 mt-0.5" />
                        <div className="flex flex-col gap-1.5 tabular-nums tracking-[0.01em]">
                          <a
                            href="tel:+94777344299"
                            onClick={closeServicesNow}
                            className="text-white/90 hover:text-white font-medium transition-colors"
                          >
                            +94 77 734 4299
                          </a>
                          <a
                            href="tel:+94767676693"
                            onClick={closeServicesNow}
                            className="text-white/90 hover:text-white font-medium transition-colors"
                          >
                            +94 76 767 6693
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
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
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            style={{
              background: "rgba(15, 23, 42, 0.38)",
              backdropFilter: "blur(18px) saturate(140%)",
              WebkitBackdropFilter: "blur(18px) saturate(140%)",
              paddingTop: "calc(5.25rem + env(safe-area-inset-top, 0px))",
              paddingBottom: "calc(2rem + env(safe-area-inset-bottom, 0px))",
            }}
            className="fixed inset-0 z-[65] md:hidden min-h-[100dvh] flex flex-col justify-between px-6 sm:px-8 overflow-y-auto text-white"
          >
            <div className="flex flex-col gap-2 text-center my-auto w-full max-w-sm mx-auto py-4">
              <div>
                <button
                  type="button"
                  aria-expanded={mobileServicesOpen}
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  className="w-full min-h-[48px] flex items-center justify-center gap-1.5 text-xl font-semibold tracking-wide text-white/95 hover:text-white [text-shadow:0_2px_14px_rgba(2,6,23,0.45)] cursor-pointer"
                >
                  <span>Services</span>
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
                      className="overflow-hidden flex flex-col gap-1 py-1.5"
                    >
                      {serviceItems.map((item) => {
                        const isActive = location.pathname === item.path;
                        return (
                          <Link
                            key={item.name}
                            to={item.path}
                            onClick={() => {
                              setMobileMenuOpen(false);
                              setMobileServicesOpen(false);
                            }}
                            className={`min-h-[44px] flex items-center justify-center text-[15px] [text-shadow:0_2px_12px_rgba(2,6,23,0.45)] transition-colors ${
                              isActive
                                ? "font-bold text-white"
                                : "font-medium text-white/80 hover:text-white"
                            }`}
                          >
                            {item.name}
                          </Link>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`min-h-[48px] flex items-center justify-center text-xl font-semibold [text-shadow:0_2px_14px_rgba(2,6,23,0.45)] transition-colors ${
                      isActive ? "text-white" : "text-white/90 hover:text-white"
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}

              <div className="mt-5 flex flex-col gap-3 w-full">
                <Link
                  to="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full"
                >
                  <button className="w-full min-h-[48px] bg-white text-slate-950 font-semibold text-base py-3 px-6 rounded-full transition-all shadow-lg active:scale-95 inline-flex items-center justify-center gap-2 cursor-pointer">
                    <span>Start a Project</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </Link>
              </div>
            </div>

            {/* Mobile Quick Contact & Social Strip */}
            <div className="w-full max-w-sm mx-auto pt-6 border-t border-white/20 flex flex-col items-center gap-4 text-center [text-shadow:0_1px_10px_rgba(2,6,23,0.45)]">
              <div className="flex flex-col items-center gap-1.5 text-xs text-white/90 tabular-nums">
                <a
                  href="mailto:wickgeninfo@gmail.com"
                  className="hover:text-white transition-colors py-1"
                >
                  wickgeninfo@gmail.com
                </a>
                <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
                  <a
                    href="tel:+94777344299"
                    className="hover:text-white transition-colors py-1"
                  >
                    +94 77 734 4299
                  </a>
                  <a
                    href="tel:+94767676693"
                    className="hover:text-white transition-colors py-1"
                  >
                    +94 76 767 6693
                  </a>
                </div>
              </div>
              <div className="flex items-center justify-center gap-5">
                {socialLinks.map((platform) => (
                  <a
                    key={platform.name}
                    href={platform.href}
                    aria-label={platform.name}
                    target={platform.href !== "#" ? "_blank" : undefined}
                    rel={
                      platform.href !== "#"
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="min-w-[40px] min-h-[40px] flex items-center justify-center text-white/75 hover:text-white transition-colors"
                  >
                    {platform.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
