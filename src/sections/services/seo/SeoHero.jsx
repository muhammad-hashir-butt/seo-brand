import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, TrendingUp, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";

const smoothEase = [0.22, 1, 0.36, 1];

const seoStats = [
  { value: "+285%", label: "Avg. Organic Lift" },
  { value: "Top 3", label: "Commercial Focus" },
  { value: "100%", label: "White-Hat SEO" },
];

const SeoHero = () => {
  const navigate = useNavigate();

  return (
    <section
      style={{
        paddingTop: "136px",
        paddingBottom: "88px",
        minHeight: "88vh",
      }}
      className="relative flex items-center overflow-hidden bg-[#02040A] border-b border-white/10"
    >
      {/* Subtle Bottom Dark-Blue Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[50%] bg-[radial-gradient(ellipse_70%_60%_at_70%_100%,rgba(22,78,196,0.24),rgba(10,32,90,0.08)_55%,transparent_80%)]"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* LEFT COLUMN: Clean SEO Editorial Block */}
          <div className="w-full space-y-6">
            <motion.p
              initial={{ opacity: 0, x: -35 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, ease: smoothEase }}
              className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5285F5]"
            >
              SEARCH ENGINE OPTIMIZATION
            </motion.p>

            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-semibold leading-[1.1] tracking-[-0.03em]">
              <motion.span
                initial={{ opacity: 0, x: -70 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: smoothEase }}
                className="block text-[#F5F7FA]"
              >
                Rank Higher.
              </motion.span>
              <motion.span
                initial={{ opacity: 0, x: 70 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease: smoothEase }}
                className="block text-[#5285F5] mt-1.5"
              >
                Capture Buyer Demand.
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, x: -45 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.75, delay: 0.18, ease: smoothEase }}
              className="text-[15px] sm:text-[16.5px] font-normal text-[#A5ADBC] max-w-xl leading-[1.72]"
            >
              We turn Google search into a predictable lead channel—combining
              clean technical architecture, commercial keyword targeting, and
              white-hat authority links that outrank entrenched competitors.
            </motion.p>

            {/* 3 Unboxed SEO Proof Metrics */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28, ease: smoothEase }}
              style={{ paddingTop: "12px", paddingBottom: "4px" }}
              className="grid grid-cols-3 gap-4 border-y border-white/10 py-5 max-w-lg"
            >
              {seoStats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    {stat.value}
                  </div>
                  <p className="mt-1 text-xs text-slate-400">{stat.label}</p>
                </div>
              ))}
            </motion.div>

            {/* Clean Action Buttons */}
            <div
              style={{ paddingTop: "8px" }}
              className="flex flex-wrap items-center gap-4"
            >
              <motion.a
                href="#contact"
                initial={{ opacity: 0, x: -35 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.65, delay: 0.36, ease: smoothEase }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold uppercase tracking-wider transition-colors duration-200 group"
              >
                <span>Request Free SEO Audit</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </motion.a>

              <motion.button
                type="button"
                initial={{ opacity: 0, x: 35 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.65, delay: 0.4, ease: smoothEase }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  navigate("/our-work");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="px-6 py-3 rounded-lg border border-white/25 text-white hover:bg-white hover:text-[#04070F] text-xs sm:text-sm font-semibold uppercase tracking-wider transition-colors duration-200 cursor-pointer"
              >
                View SEO Case Studies
              </motion.button>
            </div>
          </div>

          {/* RIGHT COLUMN: Distinct Corner-Offset SEO Visual + White Touch Card */}
          <div className="w-full relative flex items-center justify-center">
            <div
              className="relative w-full"
              style={{ maxWidth: "480px", paddingBottom: "28px" }}
            >
              {/* Subtle Royal-Blue Offset Backplate */}
              <motion.div
                initial={{ opacity: 0, x: 40, y: -20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.85, delay: 0.15, ease: smoothEase }}
                style={{
                  position: "absolute",
                  top: "14px",
                  right: "-14px",
                  bottom: "14px",
                  left: "18px",
                  borderRadius: "18px",
                  border: "1px solid rgba(59, 130, 246, 0.4)",
                  backgroundColor: "rgba(11, 23, 54, 0.45)",
                }}
              />

              {/* Main Modern Dark Analytics Laptop Image sliding from Right */}
              <motion.div
                initial={{ opacity: 0, x: 80 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.85, delay: 0.1, ease: smoothEase }}
                className="relative z-10 rounded-2xl overflow-hidden border border-white/15 bg-[#080E1D] shadow-[0_25px_60px_rgba(0,0,0,0.8)] group"
              >
                <img
                  src="https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=950"
                  alt="Modern Dark Mode SEO Analytics Dashboard"
                  referrerPolicy="no-referrer"
                  style={{ width: "100%", height: "330px", objectFit: "cover" }}
                  className="transition-transform duration-500 ease-out group-hover:scale-105"
                />

                {/* Top-Right Clean Search Tag */}
                <div className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#04070F]/85 border border-white/15 backdrop-blur-md text-xs font-semibold text-white">
                  <Search className="w-3.5 h-3.5 text-blue-400" />
                  <span>Organic Search Engine</span>
                </div>
              </motion.div>

              {/* Floating Crisp White Proof Card overlapping Bottom-Left */}
              <motion.div
                initial={{ opacity: 0, x: -45, y: 20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease: smoothEase }}
                whileHover={{ y: -4 }}
                style={{
                  position: "relative",
                  zIndex: 20,
                  marginTop: "-44px",
                  marginLeft: "-12px",
                  maxWidth: "300px",
                  padding: "16px 20px",
                }}
                className="rounded-xl bg-white text-[#04070F] shadow-2xl border border-slate-200 flex items-center gap-3.5"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-600 text-white flex items-center justify-center shrink-0">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                    Page #1 Visibility
                  </p>
                  <p className="text-sm font-bold text-[#04070F]">
                    +310% Organic Lead Growth
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SeoHero;