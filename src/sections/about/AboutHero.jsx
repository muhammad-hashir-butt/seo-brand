
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const smoothEase = [0.22, 1, 0.36, 1];

const headingFont = {
  fontFamily: '"Playfair Display", Georgia, serif',
};

const agencyStats = [
  { value: "100+", label: "Years of Combined SEO Experience" },
  { value: "150+", label: "Campaigns Ranked #1" },
  { value: "96%", label: "Client Retention Rate" },
];

const AboutHero = () => {
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();

  const getTransition = (delay = 0, duration = 0.7) => ({
    duration: reducedMotion ? 0 : duration,
    delay: reducedMotion ? 0 : delay,
    ease: smoothEase,
  });

  return (
    <section
      id="about-hero"
      style={{
        fontFamily: '"Inter", sans-serif',
        paddingTop: "140px",
        paddingBottom: "72px",
        minHeight: "92vh",
      }}
      className="relative flex flex-col justify-between overflow-hidden bg-[#101914] border-b border-[#E5E5E5]"
    >
      {/* FULL BACKGROUND VIDEO */}
      <video
        autoPlay={!reducedMotion}
        loop
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center"
      >
        <source
          src="/aboutseo/4549682-hd_1920_1080_30fps.mp4"
          type="video/mp4"
        />
      </video>

      {/* SUBTLE DARK CINEMATIC OVERLAY */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,18,14,0.38) 0%, rgba(10,18,14,0.48) 50%, rgba(10,18,14,0.78) 100%)",
        }}
      />

      {/* SOFT MINT HORIZON ACCENT */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%]"
        style={{
          background:
            "radial-gradient(ellipse 75% 65% at 50% 100%, rgba(163,247,210,0.09), transparent 75%)",
        }}
      />

      {/* CENTERED FOREGROUND CONTENT */}
      <div className="relative z-10 flex-1 flex items-center justify-center w-full max-w-5xl mx-auto px-5 sm:px-8 lg:px-10 text-center">

        <div className="w-full space-y-6">

          {/* SECTION LABEL */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={getTransition(0, 0.6)}
            className="flex items-center justify-center gap-3"
          >
            <span className="w-9 h-[3px] shrink-0 bg-[#A3F7D2]" />

            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-[#A3F7D2]">
              ABOUT
            </p>

            <span className="w-9 h-[3px] shrink-0 bg-[#A3F7D2]" />
          </motion.div>

          {/* MAIN HEADING */}
          <h1
            style={{
              ...headingFont,
              textShadow: "0 2px 20px rgba(0,0,0,0.18)",
            }}
            className="text-[40px] sm:text-[52px] lg:text-[62px] font-medium leading-[1.13] tracking-[-0.035em]"
          >
            <motion.span
              initial={reducedMotion ? false : { opacity: 0, x: -70 }}
              animate={{ opacity: 1, x: 0 }}
              transition={getTransition(0, 0.85)}
              className="block text-white"
            >
              Search Strategists Built
            </motion.span>

            <motion.span
              initial={reducedMotion ? false : { opacity: 0, x: 70 }}
              animate={{ opacity: 1, x: 0 }}
              transition={getTransition(0.1, 0.85)}
              className="block mt-1.5 text-white"
            >
              For{" "}
              <span className="text-[#A3F7D2]">
                Measurable Growth
              </span>
            </motion.span>
          </h1>

          {/* HERO DESCRIPTION */}
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={getTransition(0.22, 0.75)}
            className="mx-auto max-w-2xl text-[17px] sm:text-[18px] lg:text-[19px] font-normal text-[#EEEEEE] leading-[1.8]"
            style={{
              textShadow: "0 1px 8px rgba(0,0,0,0.3)",
            }}
          >
            We built our team around one clear standard: SEO should never be a
            black box of vanity impressions. We blend technical engineering,
            commercial search strategy, and honest call attribution to help
            ambitious businesses lead page one and AI search.
          </motion.p>

          {/* ACTION BUTTONS */}
          <div
            style={{ paddingTop: "10px" }}
            className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-4"
          >
            {/* PRIMARY BUTTON */}
            <motion.a
              href="#contact"
              initial={reducedMotion ? false : { opacity: 0, x: -35 }}
              animate={{ opacity: 1, x: 0 }}
              transition={getTransition(0.34)}
              whileHover={{ y: reducedMotion ? 0 : -2 }}
              whileTap={{ scale: reducedMotion ? 1 : 0.98 }}
              className="group inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-[#A3F7D2] hover:bg-[#82E8BC] text-[#151515] text-sm sm:text-base font-semibold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3F7D2] focus-visible:ring-offset-4"
            >
              <span>Book a Strategy Call</span>

              <ArrowRight
                aria-hidden="true"
                strokeWidth={1.8}
                className="w-5 h-5 shrink-0 transition-transform duration-300 motion-safe:group-hover:translate-x-1"
              />
            </motion.a>

            {/* SECONDARY BUTTON */}
            <motion.button
              type="button"
              initial={reducedMotion ? false : { opacity: 0, x: 35 }}
              animate={{ opacity: 1, x: 0 }}
              transition={getTransition(0.38)}
              whileHover={{ y: reducedMotion ? 0 : -2 }}
              whileTap={{ scale: reducedMotion ? 1 : 0.98 }}
              onClick={() => {
                navigate("/our-work");

                window.scrollTo({
                  top: 0,
                  behavior: reducedMotion ? "auto" : "smooth",
                });
              }}
              className="group inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl border border-white/50 bg-white/10 backdrop-blur-sm text-white hover:bg-white hover:text-[#151515] hover:border-white text-sm sm:text-base font-semibold transition-colors duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3F7D2] focus-visible:ring-offset-4"
            >
              Explore Our Work

              <ArrowRight
                aria-hidden="true"
                strokeWidth={1.8}
                className="w-4 h-4 shrink-0 transition-transform duration-300 motion-safe:group-hover:translate-x-1"
              />
            </motion.button>

          </div>
        </div>
      </div>

      {/* ORIGINAL BOTTOM STATISTICS STRIP */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={getTransition(0.44, 0.75)}
        style={{ marginTop: "48px" }}
        className="relative z-10 w-full max-w-5xl mx-auto px-5 sm:px-8"
      >
        <div className="pt-8 border-t border-white/25 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0 sm:divide-x sm:divide-white/20 text-center">

          {agencyStats.map((stat) => (
            <div key={stat.label} className="group px-4">

              <div
                style={headingFont}
                className="text-[38px] sm:text-[46px] lg:text-[52px] font-medium leading-none tracking-tight tabular-nums text-[#A3F7D2] transition-transform duration-300 motion-safe:group-hover:-translate-y-1"
              >
                {stat.value}
              </div>

              <p className="mt-3 text-[14px] sm:text-[15px] lg:text-[16px] font-medium leading-relaxed text-[#E5E5E5]">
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
