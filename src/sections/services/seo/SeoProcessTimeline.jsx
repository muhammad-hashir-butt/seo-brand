
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Search,
  Target,
  SlidersHorizontal,
  TrendingUp,
} from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const processSteps = [
  {
    step: "01",
    title: "Research & Analyze",
    description:
      "We review your website, analyze your competitors, and research the keywords your potential customers use to discover businesses like yours.",
    icon: Search,
    enterX: -45,
  },
  {
    step: "02",
    title: "Plan & Prioritize",
    description:
      "We develop a customized SEO strategy based on your business goals, target audience, and the most valuable opportunities for organic growth.",
    icon: Target,
    enterX: -20,
  },
  {
    step: "03",
    title: "Optimize & Implement",
    description:
      "We improve your website speed, technical structure, service pages, internal links, and content to strengthen your search visibility.",
    icon: SlidersHorizontal,
    enterX: 20,
  },
  {
    step: "04",
    title: "Measure & Improve",
    description:
      "We monitor keyword rankings, organic traffic, and qualified enquiries to measure progress and continuously improve your SEO strategy.",
    icon: TrendingUp,
    enterX: 45,
  },
];

const SeoProcessTimeline = () => {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="seo-process"
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28 border-b border-[#E5E5E5]"
      style={{
        fontFamily: '"Inter", sans-serif',
      }}
    >

      {/* SUBTLE MINT BACKGROUND ACCENT */}
      <div
        aria-hidden="true"
        className="absolute -top-32 right-0 w-[450px] h-[450px] rounded-full bg-[#A3F7D2]/15 blur-[130px] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* CENTERED SECTION HEADER */}
        <motion.div
          initial={{
            opacity: reducedMotion ? 1 : 0,
            y: reducedMotion ? 0 : 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.25,
          }}
          transition={{
            duration: reducedMotion ? 0 : 0.7,
            ease: smoothEase,
          }}
          className="text-center max-w-[850px] mx-auto"
        >

          {/* SECTION LABEL */}
          <div className="flex items-center justify-center gap-3 mb-5">

            <span className="w-8 h-[3px] bg-[#A3F7D2]" />

            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.17em] text-[#287A58]">
              OUR SEO PROCESS
            </p>

            <span className="w-8 h-[3px] bg-[#A3F7D2]" />

          </div>

          {/* MAIN HEADING */}
          <h2
            style={{
              fontFamily: '"Playfair Display", Georgia, serif',
            }}
            className="text-[38px] sm:text-[48px] lg:text-[58px] font-medium leading-[1.15] tracking-[-0.035em] text-[#151515]"
          >

            A Clear SEO Process

            <span className="block mt-1 text-[#287A58]">
              Built Around Your Growth.
            </span>

          </h2>

          {/* SECTION DESCRIPTION */}
          <p className="mt-6 max-w-[750px] mx-auto text-[16px] sm:text-[18px] lg:text-[19px] text-[#555555] leading-[1.85]">
            Successful SEO starts with understanding your business.
            From website research and keyword planning to technical
            improvements and performance tracking, we follow a clear
            process designed to improve your search visibility and
            support long-term business growth.
          </p>

        </motion.div>

        {/* FOUR STEP CONNECTED TIMELINE */}
        <div className="relative mt-14 sm:mt-16 lg:mt-20">

          {/* DESKTOP CONNECTING LINE */}
          <motion.div
            initial={{
              scaleX: reducedMotion ? 1 : 0,
            }}
            whileInView={{
              scaleX: 1,
            }}
            viewport={{
              once: true,
              amount: 0.25,
            }}
            transition={{
              duration: reducedMotion ? 0 : 1,
              delay: reducedMotion ? 0 : 0.15,
              ease: smoothEase,
            }}
            className="
              hidden lg:block
              absolute
              top-[46px]
              left-[12.5%]
              right-[12.5%]
              h-[2px]
              bg-[#A3F7D2]
              origin-left
              z-0
            "
          />

          {/* PROCESS STEPS GRID */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-12 lg:gap-8">

            {processSteps.map((item, idx) => {
              const IconComponent = item.icon;

              return (
                <motion.article
                  key={item.step}
                  initial={{
                    opacity: reducedMotion ? 1 : 0,
                    x: reducedMotion ? 0 : item.enterX,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.25,
                  }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.65,
                    delay: reducedMotion ? 0 : idx * 0.1,
                    ease: smoothEase,
                  }}
                  className="group flex flex-col items-center text-center"
                >

                  {/* CIRCULAR ICON SHOWCASE */}
                  <div className="relative mb-7">

                    {/* MAIN ICON CIRCLE */}
                    <div
                      className="
                        w-[84px] h-[84px]
                        sm:w-[92px] sm:h-[92px]
                        rounded-full
                        bg-[#EAFBF3]
                        border-[5px] border-white
                        ring-1 ring-[#C9F0DC]
                        text-[#287A58]
                        flex items-center justify-center
                        shadow-[0_10px_30px_rgba(40,122,88,0.07)]
                        group-hover:bg-[#A3F7D2]
                        group-hover:text-[#151515]
                        group-hover:ring-[#A3F7D2]
                        transition-colors duration-300
                      "
                    >

                      <IconComponent
                        className="w-8 h-8 sm:w-9 sm:h-9 transition-transform duration-300 group-hover:scale-110"
                        strokeWidth={1.7}
                      />

                    </div>

                    {/* STEP NUMBER BADGE */}
                    <span
                      className="
                        absolute -top-1 -right-1
                        w-8 h-8
                        rounded-full
                        bg-[#151515]
                        text-[#A3F7D2]
                        text-xs font-bold
                        flex items-center justify-center
                        border-[3px] border-white
                        shadow-sm
                      "
                    >
                      {item.step}
                    </span>

                  </div>

                  {/* STEP LABEL */}
                  <p className="mb-3 text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#287A58]">
                    STEP {item.step}
                  </p>

                  {/* STEP TITLE */}
                  <h3
                    style={{
                      fontFamily: '"Playfair Display", Georgia, serif',
                    }}
                    className="
                      text-[22px]
                      sm:text-[24px]
                      font-medium
                      text-[#151515]
                      leading-[1.3]
                      tracking-tight
                      group-hover:text-[#287A58]
                      transition-colors duration-300
                    "
                  >
                    {item.title}
                  </h3>

                  {/* STEP DESCRIPTION */}
                  <p className="mt-4 text-[15px] sm:text-[16px] lg:text-[17px] text-[#666666] leading-[1.8] max-w-[290px]">
                    {item.description}
                  </p>

                  {/* BOTTOM MINT ACCENT */}
                  <div
                    className="
                      mt-6
                      w-10 h-[2px]
                      bg-[#A3F7D2]
                      group-hover:w-20
                      transition-all duration-500
                    "
                  />

                </motion.article>
              );
            })}

          </div>

        </div>

      </div>
    </section>
  );
};

export default SeoProcessTimeline;
