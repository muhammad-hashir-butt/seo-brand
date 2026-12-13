
import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Target,
  Monitor,
  TrendingUp,
  ArrowRight,
} from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const headingFont = {
  fontFamily: '"Playfair Display", Georgia, serif',
};

const flowCircles = [
  {
    num: "01",
    title: "Strategy",
    description:
      "Search and keyword decisions aligned directly with your margins and commercial goals.",
    icon: Target,
    initial: { opacity: 0, x: -55, y: 0 },
  },
  {
    num: "02",
    title: "Technology",
    description:
      "Clean technical SEO, Core Web Vitals speed, and structured data engineered for reliable growth.",
    icon: Monitor,
    initial: { opacity: 0, x: 0, y: 40 },
  },
  {
    num: "03",
    title: "Growth",
    description:
      "Compounding organic traffic, AI visibility, and conversion tracking that scale with your business.",
    icon: TrendingUp,
    initial: { opacity: 0, x: 55, y: 0 },
  },
];

const AboutWhoWeAre = () => {
  const [activeCircle, setActiveCircle] = useState(1);
  const reducedMotion = useReducedMotion();

  const getTransition = (delay = 0, duration = 0.7) => ({
    duration: reducedMotion ? 0 : duration,
    delay: reducedMotion ? 0 : delay,
    ease: smoothEase,
  });

  return (
    <section
      id="about-who-we-are"
      style={{ fontFamily: '"Inter", sans-serif' }}
      className="relative overflow-hidden bg-white py-14 sm:py-20 lg:pt-[92px] lg:pb-[96px] border-b border-[#E5E5E5]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* TOP TWO-COLUMN EDITORIAL SPLIT */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-9 lg:gap-16 items-start mb-12 sm:mb-16 lg:mb-[72px]">

          {/* LEFT COLUMN — HEADING */}
          <motion.div
            initial={
              reducedMotion ? false : { opacity: 0, x: -55 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={getTransition(0, 0.75)}
            className="w-full min-w-0"
          >
            {/* SECTION LABEL */}
            <div className="flex items-center gap-3">
              <span className="w-9 h-[3px] shrink-0 bg-[#A3F7D2]" />

              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#287A58]">
                WHO WE ARE
              </p>
            </div>

            {/* MAIN HEADING */}
            <h2
              style={headingFont}
              className="mt-5 text-[36px] sm:text-[46px] lg:text-[54px] xl:text-[60px] font-medium leading-[1.13] tracking-[-0.035em] text-[#151515]"
            >
              We Make <br className="hidden sm:block" />
              Search Work <br className="hidden sm:block" />

              <span className="text-[#287A58]">
                for Business.
              </span>
            </h2>
          </motion.div>

          {/* RIGHT COLUMN — ABOUT DESCRIPTION */}
          <motion.div
            initial={
              reducedMotion ? false : { opacity: 0, x: 55 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={getTransition(0.1, 0.75)}
            className="w-full min-w-0 space-y-5 text-[17px] sm:text-[18px] lg:text-[19px] font-normal leading-[1.8] text-[#555555]"
          >
            <p>
              Our team was built around a simple belief: search visibility
              should move your business forward, not hold you back in guesswork.
            </p>

            <p>
              We partner with ambitious companies to solve ranking bottlenecks,
              strengthen technical authority, and create organic experiences
              that drive measurable revenue. Everything we do is grounded in
              strategy, built with precision, and designed to grow with you.
            </p>
          </motion.div>

        </div>

        {/* CONNECTED CIRCULAR FLOWCHART */}
        <div className="relative max-w-5xl mx-auto">

          {/* DESKTOP CONNECTING LINE */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[100px] left-[16.6667%] right-[16.6667%] z-0 pointer-events-none"
          >
            <div className="relative w-full h-[2px] bg-[#DCEAE2] overflow-hidden">

              {/* ANIMATED MINT CONNECTOR */}
              <motion.div
                initial={{ scaleX: reducedMotion ? 1 : 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={getTransition(0, 0.9)}
                className="w-full h-full origin-left bg-gradient-to-r from-[#A3F7D2] via-[#65C99F] to-[#A3F7D2]"
              />

              {/* CONTINUOUS TRAVELING PULSE */}
              {!reducedMotion && (
                <motion.div
                  initial={{ left: "-20%" }}
                  animate={{ left: "120%" }}
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute top-0 bottom-0 w-[110px] bg-gradient-to-r from-transparent via-white to-transparent"
                />
              )}
            </div>

            {/* FIRST DIRECTION ARROW */}
            <div className="absolute top-1/2 left-[25%] -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white border border-[#A3DCC0] flex items-center justify-center text-[#287A58]">
              <ArrowRight size={16} strokeWidth={1.8} />
            </div>

            {/* SECOND DIRECTION ARROW */}
            <div className="absolute top-1/2 left-[75%] -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white border border-[#A3DCC0] flex items-center justify-center text-[#287A58]">
              <ArrowRight size={16} strokeWidth={1.8} />
            </div>

          </div>

          {/* THREE CIRCULAR FLOWCHART NODES */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-8">

            {flowCircles.map((node, idx) => {
              const IconComponent = node.icon;
              const isSelected = activeCircle === idx;

              return (
                <motion.div
                  key={node.num}
                  initial={reducedMotion ? false : node.initial}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={getTransition(idx * 0.1)}
                  className="flex flex-col items-center text-center"
                >

                  {/* INTERACTIVE CIRCULAR NODE */}
                  <motion.button
                    type="button"
                    aria-label={`Select ${node.title}`}
                    aria-pressed={isSelected}
                    onMouseEnter={() => setActiveCircle(idx)}
                    onFocus={() => setActiveCircle(idx)}
                    onClick={() => setActiveCircle(idx)}
                    whileHover={{
                      scale: reducedMotion ? 1 : 1.045,
                    }}
                    whileTap={{
                      scale: reducedMotion ? 1 : 0.98,
                    }}
                    transition={getTransition(0, 0.25)}
                    className={`group relative w-[176px] h-[176px] lg:w-[200px] lg:h-[200px] rounded-full border-2 flex flex-col items-center justify-center p-5 cursor-pointer transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#287A58] focus-visible:ring-offset-4 ${
                      isSelected
                        ? "bg-[#A3F7D2] border-[#A3F7D2] text-[#151515]"
                        : "bg-white border-[#B9DFCB] text-[#151515] hover:border-[#287A58]"
                    }`}
                  >

                    {/* STEP NUMBER */}
                    <span
                      style={headingFont}
                      className={`absolute -top-[15px] left-1/2 -translate-x-1/2 flex items-center justify-center w-10 h-8 rounded-full border text-[15px] font-medium tabular-nums transition-colors duration-300 ${
                        isSelected
                          ? "bg-[#287A58] border-[#287A58] text-white"
                          : "bg-white border-[#B9DFCB] text-[#287A58]"
                      }`}
                    >
                      {node.num}
                    </span>

                    {/* NODE ICON */}
                    <div
                      className={`w-14 h-14 lg:w-16 lg:h-16 rounded-full flex items-center justify-center mb-3 transition-colors duration-300 ${
                        isSelected
                          ? "bg-white/80 text-[#287A58]"
                          : "bg-[#E9FBF3] text-[#287A58]"
                      }`}
                    >
                      <IconComponent
                        aria-hidden="true"
                        strokeWidth={1.6}
                        className="w-7 h-7 lg:w-8 lg:h-8"
                      />
                    </div>

                    {/* NODE TITLE */}
                    <h3
                      style={headingFont}
                      className="text-[25px] lg:text-[29px] font-medium leading-tight tracking-tight text-[#151515]"
                    >
                      {node.title}
                    </h3>

                  </motion.button>

                  {/* SUPPORTING DESCRIPTION */}
                  <p
                    className={`mt-6 text-[16px] sm:text-[17px] leading-[1.75] max-w-[280px] transition-colors duration-300 ${
                      isSelected
                        ? "text-[#333333]"
                        : "text-[#666666]"
                    }`}
                  >
                    {node.description}
                  </p>

                  {/* MOBILE FLOW CONNECTOR */}
                  {idx !== flowCircles.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="lg:hidden flex flex-col items-center mt-6"
                    >
                      <div className="w-px h-6 bg-[#A3DCC0]" />

                      <div className="w-7 h-7 rounded-full border border-[#A3DCC0] bg-white flex items-center justify-center">
                        <ArrowRight
                          size={14}
                          strokeWidth={1.8}
                          className="rotate-90 text-[#287A58]"
                        />
                      </div>
                    </div>
                  )}

                </motion.div>
              );
            })}

          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutWhoWeAre;
