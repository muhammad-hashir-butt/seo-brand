import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const smoothEase = [0.22, 1, 0.36, 1];

const agencyStats = [
  { value: "100+", label: "Years Combined SEO Mastery" },
  { value: "150+", label: "Campaigns Ranked #1" },
  { value: "96%", label: "Client Retention Rate" },
];

const AboutHero = () => {
  const navigate = useNavigate();

  return (
    <section
      style={{
        paddingTop: "140px",
        paddingBottom: "72px",
        minHeight: "92vh",
      }}
      className="relative flex flex-col justify-between overflow-hidden bg-[#02040A] border-b border-white/10"
    >
      {/* Background HD Video from public/aboutseo */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center"
      >
        <source
          src="/aboutseo/4549682-hd_1920_1080_30fps.mp4"
          type="video/mp4"
        />
      </video>

      {/* Dark Black & Deep Royal-Blue Cinematic Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(2,4,10,0.78) 0%, rgba(4,10,28,0.68) 50%, rgba(2,4,10,0.96) 100%)",
        }}
      />

      {/* Subtle Bottom Blue Horizon Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%] bg-[radial-gradient(ellipse_75%_65%_at_50%_100%,rgba(22,78,196,0.34),transparent_75%)]"
      />

      {/* Centered Foreground Content */}
      <div className="relative z-10 flex-1 flex items-center justify-center w-full max-w-5xl mx-auto px-5 sm:px-8 lg:px-10 text-center">
        <div className="w-full space-y-6">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: smoothEase }}
            className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5285F5]"
          >
            ABOUT
          </motion.p>

          <h1 className="text-4xl sm:text-5xl lg:text-[62px] font-semibold leading-[1.1] tracking-[-0.03em]">
            <motion.span
              initial={{ opacity: 0, x: -70 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.85, ease: smoothEase }}
              className="block text-[#F5F7FA]"
            >
              Search Strategists Built
            </motion.span>
            <motion.span
              initial={{ opacity: 0, x: 70 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.85, delay: 0.1, ease: smoothEase }}
              className="block mt-1.5 text-[#F5F7FA]"
            >
              For <span className="text-[#5285F5]">Measurable Growth</span>
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.22, ease: smoothEase }}
            className="mx-auto text-[15px] sm:text-[17px] font-normal text-slate-200 max-w-2xl leading-[1.72]"
          >
            We built our team around one clear standard: SEO should never be a
            black box of vanity impressions. We blend technical engineering,
            commercial search strategy, and honest call attribution to help
            ambitious businesses lead page one and AI search.
          </motion.p>

          {/* Action Buttons */}
          <div
            style={{ paddingTop: "10px" }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <motion.a
              href="#contact"
              initial={{ opacity: 0, x: -35 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.34, ease: smoothEase }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold uppercase tracking-wider transition-colors duration-200 group"
            >
              <span>Book a Strategy Call</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </motion.a>

            <motion.button
              type="button"
              initial={{ opacity: 0, x: 35 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.38, ease: smoothEase }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                navigate("/our-work");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="px-6 py-3.5 rounded-lg border border-white/30 bg-white/10 backdrop-blur-sm text-white hover:bg-white hover:text-[#04070F] text-xs sm:text-sm font-semibold uppercase tracking-wider transition-colors duration-200 cursor-pointer"
            >
              Explore Our Work
            </motion.button>
          </div>
        </div>
      </div>

      {/* Bottom Clean Unboxed Metrics Strip */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.44, ease: smoothEase }}
        style={{ marginTop: "48px" }}
        className="relative z-10 w-full max-w-5xl mx-auto px-5 sm:px-8"
      >
        <div className="pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0 sm:divide-x sm:divide-white/15 text-center">
          {agencyStats.map((stat) => (
            <div key={stat.label} className="px-4">
              <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {stat.value}
              </div>
              <p className="mt-1 text-xs sm:text-sm text-slate-300">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default AboutHero;