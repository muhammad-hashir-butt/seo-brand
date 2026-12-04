import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

const smoothEase = [0.22, 1, 0.36, 1];

const aiHighlights = [
  { label: "Improve Visibility in AI Search", fromX: -36 },
  { label: "Build Topical Authority", fromX: 36 },
  { label: "Strengthen Traditional SEO", fromX: -36 },
  { label: "Create Clear, AI-Friendly Content", fromX: 36 },
];

const AiSeoHero = () => {
  const navigate = useNavigate();

  return (
    <section
      style={{
        paddingTop: "136px",
        paddingBottom: "88px",
        minHeight: "86vh",
      }}
      className="relative flex items-center overflow-hidden bg-[#02040A] border-b border-white/10"
    >
      {/* Subtle Bottom Dark-Blue Ambient Horizon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[50%] bg-[radial-gradient(ellipse_75%_65%_at_65%_100%,rgba(22,78,196,0.24),rgba(10,32,90,0.08)_55%,transparent_80%)]"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-14 items-center">
          {/* LEFT COLUMN: Silky Side-Sliding Cascade */}
          <div className="w-full space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-semibold leading-[1.12] tracking-[-0.03em]">
              <motion.span
                initial={{ opacity: 0, x: -75 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.85, ease: smoothEase }}
                className="block text-[#F5F7FA]"
              >
                AI SEO Agency for{" "}
                <span className="text-[#5285F5]">Search</span>
              </motion.span>
              <motion.span
                initial={{ opacity: 0, x: 75 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.85, delay: 0.1, ease: smoothEase }}
                className="block text-[#5285F5] mt-1.5"
              >
                & Generative Engine Optimization
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, x: -45 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: smoothEase }}
              className="text-[15px] sm:text-[16.5px] font-normal text-[#A5ADBC] max-w-xl leading-[1.72]"
            >
              RankApex is an AI SEO agency combining traditional search
              optimization, authoritative content, and Generative Engine
              Optimization (GEO) to strengthen how Google and AI-powered search
              platforms understand and recommend your business.
            </motion.p>

            {/* 2x2 Blue Checkmarks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-xl pt-1">
              {aiHighlights.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: item.fromX }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.28 + idx * 0.07,
                    ease: smoothEase,
                  }}
                  className="flex items-center gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0" />
                  <span className="text-sm font-medium text-slate-200">
                    {item.label}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Action Buttons */}
            <div
              style={{ paddingTop: "12px" }}
              className="flex flex-wrap items-center gap-4"
            >
              <motion.button
                type="button"
                initial={{ opacity: 0, x: -35 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.48, ease: smoothEase }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  navigate("/services/seo");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold uppercase tracking-wider transition-colors duration-200 cursor-pointer"
              >
                Explore Our SEO Services
              </motion.button>

              <motion.a
                href="#contact"
                initial={{ opacity: 0, x: 35 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.52, ease: smoothEase }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="px-6 py-3 rounded-lg border border-white/30 text-white hover:bg-white hover:text-[#04070F] text-xs sm:text-sm font-semibold uppercase tracking-wider transition-colors duration-200"
              >
                Start Your Project
              </motion.a>
            </div>
          </div>

          {/* RIGHT COLUMN: Layered Modern AI Visual Showcase */}
          <div className="w-full relative flex items-center justify-center">
            <div
              className="relative w-full"
              style={{ maxWidth: "460px", padding: "20px" }}
            >
              {/* Top-Left Blue Circle */}
              <motion.div
                initial={{ opacity: 0, x: -40, y: -30, scale: 0.85 }}
                animate={{
                  opacity: 0.9,
                  x: 0,
                  y: [-5, 5, -5],
                  scale: 1,
                }}
                transition={{
                  opacity: { duration: 0.8, delay: 0.15, ease: smoothEase },
                  x: { duration: 0.85, delay: 0.15, ease: smoothEase },
                  scale: { duration: 0.85, delay: 0.15, ease: smoothEase },
                  y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                }}
                style={{
                  width: "124px",
                  height: "124px",
                  top: "-4px",
                  left: "-4px",
                  background:
                    "linear-gradient(135deg, #60A5FA 0%, #1D4ED8 100%)",
                }}
                className="absolute rounded-full z-0"
              />

              {/* Bottom-Right Blue Circle */}
              <motion.div
                initial={{ opacity: 0, x: 40, y: 30, scale: 0.85 }}
                animate={{
                  opacity: 0.9,
                  x: 0,
                  y: [5, -5, 5],
                  scale: 1,
                }}
                transition={{
                  opacity: { duration: 0.8, delay: 0.2, ease: smoothEase },
                  x: { duration: 0.85, delay: 0.2, ease: smoothEase },
                  scale: { duration: 0.85, delay: 0.2, ease: smoothEase },
                  y: { duration: 7, repeat: Infinity, ease: "easeInOut" },
                }}
                style={{
                  width: "136px",
                  height: "136px",
                  bottom: "-6px",
                  right: "-4px",
                  background:
                    "linear-gradient(315deg, #60A5FA 0%, #1D4ED8 100%)",
                }}
                className="absolute rounded-full z-0"
              />

              {/* Crisp White Outline Frame */}
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.85, delay: 0.18, ease: smoothEase }}
                style={{
                  position: "absolute",
                  inset: "10px 18px",
                  border: "1px solid rgba(255, 255, 255, 0.28)",
                  borderRadius: "16px",
                  zIndex: 10,
                }}
              />

              {/* Modern AI & Search Visual sliding from Right */}
              <motion.div
                initial={{ opacity: 0, x: 90 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9, delay: 0.12, ease: smoothEase }}
                whileHover={{ scale: 1.02 }}
                style={{ position: "relative", zIndex: 20 }}
                className="rounded-xl overflow-hidden shadow-[0_25px_55px_rgba(0,0,0,0.75)] border border-white/15 bg-[#0A101D] group"
              >
                <img
                  src="https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=950"
                  alt="AI SEO and Generative Engine Optimization"
                  referrerPolicy="no-referrer"
                  style={{ width: "100%", height: "295px", objectFit: "cover" }}
                  className="transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AiSeoHero;