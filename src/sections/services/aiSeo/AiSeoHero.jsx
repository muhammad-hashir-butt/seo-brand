
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, ArrowRight, BrainCircuit } from "lucide-react";
import { useNavigate } from "react-router-dom";

const smoothEase = [0.22, 1, 0.36, 1];

const aiHighlights = [
  { label: "Improve Visibility in AI Search", fromX: -36 },
  { label: "Build Topical Authority", fromX: 36 },
  { label: "Strengthen Traditional SEO", fromX: -36 },
  { label: "Create AI-Friendly Content", fromX: 36 },
];

const AiSeoHero = () => {
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();

  return (
    <section
      style={{
        paddingTop: "136px",
        paddingBottom: "100px",
        minHeight: "86vh",
      }}
      className="relative flex items-center overflow-hidden bg-white border-b border-[#e5e5e5]"
    >
      {/* SUBTLE MINT BACKGROUND GLOW */}
      <div
        aria-hidden="true"
        className="absolute -top-20 right-0 w-[550px] h-[550px] rounded-full bg-[#A3F7D2]/20 blur-[130px] pointer-events-none"
      />

      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 w-[400px] h-[350px] rounded-full bg-[#A3F7D2]/10 blur-[110px] pointer-events-none"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">

          {/* LEFT CONTENT */}
          <div className="lg:col-span-7 w-full">

            {/* EYEBROW */}
            <motion.div
              initial={{ opacity: 0, x: -35 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.7,
                ease: smoothEase,
              }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="w-9 h-[3px] bg-[#A3F7D2]" />

              <p className="text-sm font-bold uppercase tracking-[0.17em] text-[#287A58]">
                AI SEARCH & GENERATIVE SEO
              </p>
            </motion.div>

            {/* MAIN HEADING */}
            <h1 className="font-serif text-[40px] sm:text-[52px] lg:text-[61px] xl:text-[67px] font-medium leading-[1.12] tracking-[-0.035em] text-[#151515]">

              <motion.span
                initial={{
                  opacity: reducedMotion ? 1 : 0,
                  x: reducedMotion ? 0 : -65,
                }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.85,
                  ease: smoothEase,
                }}
                className="block"
              >
                AI SEO That Makes
              </motion.span>

              <motion.span
                initial={{
                  opacity: reducedMotion ? 1 : 0,
                  x: reducedMotion ? 0 : 65,
                }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.85,
                  delay: reducedMotion ? 0 : 0.12,
                  ease: smoothEase,
                }}
                className="block mt-1"
              >
                Your Business
                <span className="text-[#287A58]"> Easier to Find.</span>
              </motion.span>

              <motion.span
                initial={{
                  opacity: reducedMotion ? 1 : 0,
                  y: reducedMotion ? 0 : 20,
                }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.8,
                  delay: reducedMotion ? 0 : 0.22,
                  ease: smoothEase,
                }}
                className="block text-[#287A58] mt-1"
              >
                Across Search & AI.
              </motion.span>

            </h1>

            {/* MAIN DESCRIPTION */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.75,
                delay: 0.3,
                ease: smoothEase,
              }}
              className="mt-7 max-w-[660px] text-[17px] sm:text-[18px] text-[#555555] leading-[1.85]"
            >
              Search is evolving beyond traditional Google results.
              Our AI SEO services combine technical SEO, authoritative
              content, entity optimization, and Generative Engine
              Optimization (GEO) to help search engines and AI-powered
              platforms better understand your business, expertise,
              and services.
            </motion.p>

            {/* SUPPORTING DESCRIPTION */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.75,
                delay: 0.4,
                ease: smoothEase,
              }}
              className="mt-4 max-w-[620px] text-[15px] sm:text-[16px] text-[#777777] leading-[1.8]"
            >
              Build a stronger digital presence across organic search,
              Google AI Overviews, and conversational search experiences
              with a strategy designed around your audience.
            </motion.p>

            {/* KEY HIGHLIGHTS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-4 max-w-[620px] mt-8">

              {aiHighlights.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{
                    opacity: 0,
                    x: reducedMotion ? 0 : item.fromX,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                  }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.65,
                    delay: reducedMotion ? 0 : 0.45 + idx * 0.08,
                    ease: smoothEase,
                  }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#287A58] shrink-0" />

                  <span className="text-[15px] sm:text-[16px] font-medium text-[#333333]">
                    {item.label}
                  </span>
                </motion.div>
              ))}

            </div>

            {/* CTA BUTTONS */}
            <div className="flex flex-wrap items-center gap-4 mt-9">

              <motion.button
                type="button"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.65,
                  delay: 0.7,
                  ease: smoothEase,
                }}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  navigate("/services/seo");
                  window.scrollTo({
                    top: 0,
                    behavior: "smooth",
                  });
                }}
                className="inline-flex items-center gap-3 px-7 py-4 rounded-lg bg-[#A3F7D2] hover:bg-[#82E8BC] text-[#151515] text-sm sm:text-[15px] font-bold uppercase tracking-wide transition-colors duration-200 cursor-pointer"
              >
                Explore Our SEO Services

                <ArrowRight className="w-5 h-5" />
              </motion.button>

              <motion.a
                href="#contact"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.65,
                  delay: 0.78,
                  ease: smoothEase,
                }}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-3 px-7 py-4 rounded-lg border border-[#D8E6DE] bg-white hover:bg-[#F0FBF5] text-[#151515] text-sm sm:text-[15px] font-bold uppercase tracking-wide transition-colors duration-200"
              >
                Start Your Project

                <ArrowRight className="w-5 h-5 text-[#287A58]" />
              </motion.a>

            </div>

          </div>

          {/* RIGHT IMAGE SHOWCASE */}
          <div className="lg:col-span-5 relative w-full">

            <motion.div
              initial={{
                opacity: 0,
                x: reducedMotion ? 0 : 55,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                duration: reducedMotion ? 0 : 0.9,
                delay: 0.15,
                ease: smoothEase,
              }}
              className="relative w-full max-w-[510px] mx-auto"
            >

              {/* DECORATIVE MINT SHAPES */}
              <div className="absolute -top-5 -left-5 w-28 h-28 rounded-full bg-[#A3F7D2] opacity-80 z-0" />

              <div className="absolute -bottom-5 -right-5 w-32 h-32 rounded-full bg-[#A3F7D2] opacity-80 z-0" />

              {/* IMAGE CARD */}
              <div
                tabIndex={0}
                className="relative z-10 group overflow-hidden rounded-2xl border border-[#DCEBE2] bg-[#101814] shadow-[0_25px_55px_rgba(0,0,0,0.13)] outline-none"
              >

                {/* AI IMAGE */}
                <img
                  src="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=85"
                  alt="Artificial intelligence and neural network technology representing AI search optimization"
                  loading="eager"
                  referrerPolicy="no-referrer"
                  className="w-full h-[360px] sm:h-[420px] lg:h-[490px] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* IMAGE OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#101814]/90 via-[#101814]/10 to-[#101814]/10 group-hover:from-[#101814]/95 transition-all duration-500" />

                {/* TOP LABEL */}
                <div className="absolute top-5 left-5 right-5 flex items-center justify-between gap-3">

                  <span className="px-4 py-3 rounded-lg bg-white/95 backdrop-blur-sm text-[#151515] text-xs sm:text-sm font-bold tracking-wider">
                    AI SEARCH VISIBILITY
                  </span>

                  <div className="w-12 h-12 rounded-full bg-[#A3F7D2] text-[#151515] flex items-center justify-center shrink-0 shadow-lg">
                    <BrainCircuit className="w-6 h-6" />
                  </div>

                </div>

                {/* BOTTOM CONTENT - TITLE ALWAYS VISIBLE */}
                <div
                  className="
                    absolute bottom-0 left-0 right-0
                    p-6 sm:p-7
                    bg-gradient-to-t from-[#101814] via-[#101814]/95 to-[#101814]/65
                    translate-y-0
                    md:translate-y-[calc(100%-180px)]
                    md:group-hover:translate-y-0
                    md:group-focus-within:translate-y-0
                    transition-transform duration-500 ease-out
                  "
                >

                  <p className="text-[#A3F7D2] text-xs sm:text-sm font-bold tracking-[0.17em] mb-3">
                    INTELLIGENT SEARCH / 01
                  </p>

                  <h3 className="font-serif text-[27px] sm:text-[32px] lg:text-[35px] font-medium text-white leading-tight">
                    Make Your Expertise Visible Across AI Search.
                  </h3>

                  {/* DESCRIPTION - REVEALS ON HOVER */}
                  <div
                    className="
                      overflow-hidden
                      opacity-100 max-h-32 translate-y-0 mt-3
                      md:opacity-0 md:max-h-0 md:translate-y-4 md:mt-0
                      md:group-hover:opacity-100
                      md:group-hover:max-h-32
                      md:group-hover:translate-y-0
                      md:group-hover:mt-3
                      md:group-focus-within:opacity-100
                      md:group-focus-within:max-h-32
                      md:group-focus-within:translate-y-0
                      md:group-focus-within:mt-3
                      transition-all duration-500 ease-out
                    "
                  >
                    <p className="text-[14px] sm:text-[15px] text-white/85 leading-[1.75]">
                      Combine meaningful content, strong website
                      structure, and topical authority to help AI
                      systems better understand your brand and expertise.
                    </p>
                  </div>

                  {/* MINT ACCENT LINE */}
                  <div className="mt-4 w-12 h-[3px] bg-[#A3F7D2] transition-all duration-500 md:group-hover:w-20" />

                </div>

              </div>

            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default AiSeoHero;
