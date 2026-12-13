
import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Search,
  Target,
  Link2,
  CheckCircle2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const smoothEase = [0.22, 1, 0.36, 1];

const seoHighlights = [
  "Technical SEO",
  "Keyword Research",
  "Content Optimization",
];

const SeoHero = () => {
  const navigate = useNavigate();

  return (
    <section
      className="relative overflow-hidden bg-white border-b border-[#EAEAEA]"
      style={{
        paddingTop: "136px",
        paddingBottom: "88px",
      }}
    >
      {/* SUBTLE BACKGROUND ACCENT */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-[#A3F7D2]/15 blur-[120px] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">

          {/* LEFT CONTENT */}
          <div className="lg:col-span-7 space-y-6">

            <motion.div
              initial={{ opacity: 0, x: -35 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: smoothEase }}
              className="flex items-center gap-3"
            >
              <span className="w-9 h-[3px] bg-[#A3F7D2]" />

              <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.17em] text-[#287A58]">
                SEARCH ENGINE OPTIMIZATION
              </p>
            </motion.div>

            {/* MAIN HEADING */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: smoothEase }}
              style={{
                fontFamily: '"Playfair Display", Georgia, serif',
              }}
              className="text-[42px] sm:text-[52px] lg:text-[62px] font-medium text-[#151515] leading-[1.13] tracking-[-0.035em]"
            >
              Rank Higher.

              <span className="block text-[#287A58] mt-1">
                Capture Buyer Demand.
              </span>
            </motion.h1>

            {/* DESCRIPTION */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.15,
                ease: smoothEase,
              }}
              className="max-w-[590px] text-[16px] sm:text-[18px] text-[#626262] leading-[1.85]"
            >
              Help potential customers find your business when they search
              for the products and services you offer. We combine technical
              improvements, targeted keyword research, relevant content,
              and website authority to strengthen your organic search
              visibility and attract qualified visitors.
            </motion.p>

            {/* SEO HIGHLIGHTS */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.25,
                ease: smoothEase,
              }}
              className="flex flex-wrap gap-x-6 gap-y-3 py-5 border-y border-[#EAEAEA]"
            >
              {seoHighlights.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2"
                >
                  <CheckCircle2 className="w-[17px] h-[17px] text-[#287A58]" />

                  <span className="text-sm font-medium text-[#444444]">
                    {item}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* BUTTONS */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.35,
                ease: smoothEase,
              }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <motion.a
                href="#contact"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-3 px-7 py-4 rounded-xl bg-[#A3F7D2] hover:bg-[#82E8BC] text-[#151515] text-sm font-bold transition-colors duration-200 group"
              >
                Request Free SEO Audit

                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </motion.a>

              <motion.button
                type="button"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  navigate("/our-work");
                  window.scrollTo({
                    top: 0,
                    behavior: "smooth",
                  });
                }}
                className="inline-flex items-center gap-2 px-6 py-4 rounded-xl border border-[#DCDCDC] bg-white hover:bg-[#F3FCF7] hover:border-[#A3F7D2] text-[#252525] text-sm font-semibold transition-all duration-200 cursor-pointer"
              >
                View Our Work

                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </motion.div>

          </div>

          {/* RIGHT IMAGE SHOWCASE */}
          <motion.div
            initial={{ opacity: 0, x: 55 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.85,
              delay: 0.15,
              ease: smoothEase,
            }}
            className="lg:col-span-5 w-full"
          >

            <div className="relative max-w-[500px] mx-auto">

              {/* DECORATIVE MINT BACKGROUND */}
              <div
                aria-hidden="true"
                className="absolute -top-4 -right-4 w-36 h-36 rounded-full bg-[#A3F7D2]/60 blur-[1px]"
              />

              {/* MAIN IMAGE CARD */}
              <div className="relative z-10 group isolate overflow-hidden rounded-[22px] h-[390px] sm:h-[460px] lg:h-[490px] bg-[#17231D] shadow-[0_18px_50px_rgba(0,0,0,0.12)] cursor-pointer">

                {/* UPDATED SEO IMAGE */}
                <img
                  src="https://images.pexels.com/photos/6476589/pexels-photo-6476589.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="SEO performance analysis and digital marketing strategy"
                  loading="eager"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />

                {/* IMAGE OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#101914]/90 via-[#101914]/10 to-[#101914]/10 group-hover:from-[#101914]/95 group-hover:via-[#101914]/30 transition-all duration-500" />

                {/* TOP CATEGORY */}
                <div className="absolute top-5 left-5 right-5 z-10 flex items-center justify-between gap-3">

                  <span className="inline-flex items-center px-4 py-2.5 rounded-lg bg-white/95 backdrop-blur-sm text-[#222222] text-[10px] sm:text-xs font-bold tracking-wider">
                    SEO STRATEGY
                  </span>

                  <span className="w-12 h-12 rounded-full bg-[#A3F7D2] flex items-center justify-center shrink-0 shadow-lg transition-transform duration-300 group-hover:rotate-12">
                    <Search className="w-5 h-5 text-[#151515]" />
                  </span>

                </div>

                {/* BOTTOM CONTENT REVEAL */}
                <div
                  className="
                    absolute bottom-0 left-0 right-0 z-10
                    p-5 sm:p-7
                    bg-gradient-to-t from-[#101914] via-[#101914]/95 to-[#101914]/60
                    max-h-[150px] md:max-h-[155px]
                    group-hover:max-h-[290px]
                    transition-[max-height] duration-500 ease-out
                    overflow-hidden
                  "
                >

                  <p className="text-[#A3F7D2] text-xs sm:text-sm font-bold tracking-[0.16em] mb-2">
                    01 / ORGANIC SEARCH
                  </p>

                  {/* TITLE ALWAYS VISIBLE */}
                  <h2
                    style={{
                      fontFamily: '"Playfair Display", Georgia, serif',
                    }}
                    className="text-[26px] sm:text-[32px] lg:text-[34px] font-medium text-white leading-[1.2]"
                  >
                    Visibility That Matters.
                  </h2>

                  {/* DESCRIPTION REVEALS ON HOVER */}
                  <div
                    className="
                      opacity-100 max-h-24 translate-y-0 mt-3
                      md:opacity-0 md:max-h-0 md:translate-y-5 md:mt-0
                      md:group-hover:opacity-100
                      md:group-hover:max-h-24
                      md:group-hover:translate-y-0
                      md:group-hover:mt-3
                      transition-all duration-500 ease-out
                    "
                  >
                    <p className="text-[13px] sm:text-[15px] text-white/85 leading-[1.7] max-w-[400px]">
                      Discover how targeted keywords, relevant content,
                      technical SEO, and website authority help your
                      business reach the right audience.
                    </p>

                    <div className="mt-4 h-[2px] w-12 bg-[#A3F7D2] transition-all duration-500 md:group-hover:w-20" />
                  </div>

                </div>

              </div>

              {/* NO FLOATING CARD */}

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default SeoHero;
