import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="min-h-[82svh] w-full bg-white text-[#1d1d1f] flex flex-col items-center justify-center pt-28 pb-20 px-6 text-center">
      <p className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.18em] text-[#6e6e73] mb-4">
        Error 404
      </p>
      <h1 className="text-[clamp(2.5rem,1.4rem+4vw,4.75rem)] font-bold tracking-[-0.045em] font-display leading-[1.04]">
        Page not found.
      </h1>
      <p className="mt-5 text-[#6e6e73] text-base sm:text-lg max-w-lg leading-relaxed">
        The page you are looking for may have been moved, renamed, or does not
        exist.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="px-7 py-3.5 rounded-full text-xs sm:text-sm font-semibold bg-black hover:bg-white text-white hover:text-black border border-black hover:border-slate-300 transition-all duration-300 shadow-[0_8px_24px_rgba(0,0,0,0.16)] inline-flex items-center gap-2 group"
        >
          <span>Return Home</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
        </Link>
        <Link
          to="/contact"
          className="px-7 py-3.5 rounded-full text-xs sm:text-sm font-semibold border border-slate-300 text-[#1d1d1f] hover:bg-slate-100 transition-colors"
        >
          Contact Us
        </Link>
      </div>
    </section>
  );
}
