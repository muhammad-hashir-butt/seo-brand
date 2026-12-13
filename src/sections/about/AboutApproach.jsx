
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const headingFont = {
  fontFamily: '"Playfair Display", Georgia, serif',
};

const keyPoints = [
  "Strategy That Aligns With Your Goals",
  "Search Systems Built Around Your Market",
  "Solutions Designed to Compound & Scale",
];

const AboutApproach = () => {
  const reducedMotion = useReducedMotion();

  const getTransition = (delay = 0, duration = 0.7) => ({
    duration: reducedMotion ? 0 : duration,
    delay: reducedMotion ? 0 : delay,
    ease: smoothEase,
  });

  return (
    <section
      id="about-approach"
      style={{ fontFamily: '"Inter", sans-serif' }}
      className="relative overflow-hidden bg-white py-14 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* PART 1 — EDITORIAL APPROACH STATEMENT */}

        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-start gap-7 md:gap-12 lg:gap-16">

          {/* LEFT VERTICAL LABEL */}

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={getTransition()}
            className="shrink-0 flex md:flex-col items-center gap-3 pt-2"
          >
            <motion.span
              initial={{ scaleY: reducedMotion ? 1 : 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={getTransition(0, 0.6)}
              className="hidden md:block w-[3px] h-12 origin-top bg-[#A3F7D2]"
            />

            <span className="block md:hidden w-9 h-[3px] shrink-0 bg-[#A3F7D2]" />

            <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#287A58] md:[writing-mode:vertical-rl] md:rotate-180">
              OUR APPROACH / 01
            </span>
          </motion.div>

          {/* RIGHT EDITORIAL STATEMENTS */}

          <div className="min-w-0 space-y-5 sm:space-y-6">

            <motion.h2
              style={headingFont}
              initial={reducedMotion ? false : { opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={getTransition(0, 0.75)}
              className="text-[36px] sm:text-[46px] lg:text-[54px] xl:text-[58px] font-medium leading-[1.18] tracking-[-0.035em] text-[#151515]"
            >
              Search marketing shouldn’t make growing your business more
              complicated.
            </motion.h2>

            <motion.p
              style={headingFont}
              initial={reducedMotion ? false : { opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={getTransition(0.12, 0.75)}
              className="text-[34px] sm:text-[44px] lg:text-[50px] xl:text-[54px] font-medium leading-[1.18] tracking-[-0.035em] text-[#287A58]"
            >
              It should make every channel work better.
            </motion.p>

          </div>
        </div>

        {/* CLEAN VERTICAL SPACING */}

        <div
          aria-hidden="true"
          className="h-14 sm:h-20 lg:h-24"
        />

        {/* PART 2 — ORIGINAL TWO-COLUMN VALUE SPLIT */}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-9 lg:gap-16 items-center">

          {/* LEFT COLUMN — MAIN HEADING */}

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: -55 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={getTransition(0, 0.75)}
            className="w-full min-w-0"
          >
            {/* SECTION LABEL */}

            <div className="flex items-center gap-3">

              <span className="w-9 h-[3px] shrink-0 bg-[#A3F7D2]" />

              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#287A58]">
                WHY WORK WITH US
              </p>

            </div>

            {/* MAIN TITLE */}

            <h3
              style={headingFont}
              className="mt-5 text-[36px] sm:text-[46px] lg:text-[54px] xl:text-[60px] font-medium leading-[1.13] tracking-[-0.035em] text-[#151515]"
            >
              Built to{" "}
              <span className="text-[#287A58]">
                Bridge
              </span>

              <span className="block">
                Business and
              </span>

              <span className="block">
                Search Growth.
              </span>
            </h3>

          </motion.div>

          {/* RIGHT COLUMN — DESCRIPTION & KEY POINTS */}

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: 55 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={getTransition(0.1, 0.75)}
            className="w-full min-w-0 space-y-6"
          >
            {/* MAIN DESCRIPTION */}

            <p className="text-[17px] sm:text-[18px] lg:text-[19px] font-normal leading-[1.8] text-[#555555]">
              We bring together search strategy, clean technical execution, and
              clear analytics to create systems that drive visibility, buyer
              trust, and consistent lead growth.
            </p>

            {/* STAGGERED CHECKMARK LIST */}

            <ul className="space-y-4">

              {keyPoints.map((point, idx) => (
                <motion.li
                  key={point}
                  initial={
                    reducedMotion
                      ? false
                      : { opacity: 0, x: 30 }
                  }
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={getTransition(
                    0.2 + idx * 0.08,
                    0.5
                  )}
                  whileHover={{ x: reducedMotion ? 0 : 5 }}
                  className="flex items-start gap-3"
                >
                  <Check
                    aria-hidden="true"
                    strokeWidth={2}
                    className="w-5 h-5 mt-0.5 shrink-0 text-[#287A58]"
                  />

                  <span className="text-[16px] sm:text-[17px] font-medium leading-relaxed text-[#333333]">
                    {point}
                  </span>

                </motion.li>
              ))}

            </ul>

            {/* PRIMARY CTA BUTTON */}

            <div className="pt-2">

              <motion.a
                href="#contact"
                whileHover={{ y: reducedMotion ? 0 : -2 }}
                whileTap={{ scale: reducedMotion ? 1 : 0.98 }}
                className="group relative isolate overflow-hidden inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-[#A3F7D2] text-[#151515] text-sm sm:text-base font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#287A58] focus-visible:ring-offset-4"
              >

                {/* SMOOTH BUTTON HOVER EFFECT */}

                <span
                  aria-hidden="true"
                  className="absolute inset-0 z-0 bg-[#82E8BC] -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out motion-reduce:transition-none"
                />

                <span className="relative z-10">
                  Start a Project
                </span>

                <ArrowRight
                  aria-hidden="true"
                  strokeWidth={1.8}
                  className="relative z-10 w-5 h-5 shrink-0 transition-transform duration-300 motion-safe:group-hover:translate-x-1"
                />

              </motion.a>

            </div>

          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default AboutApproach;
