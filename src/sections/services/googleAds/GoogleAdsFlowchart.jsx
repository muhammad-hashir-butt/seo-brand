
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Search,
  Target,
  Wallet,
  ChartNoAxesCombined,
  TrendingUp,
  ArrowRight,
  ArrowDown,
} from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const headingFont = {
  fontFamily: '"Playfair Display", Georgia, serif',
};

const stages = [
  {
    number: "01",
    label: "SEARCH INTENT",
    icon: Search,
    title: "Capture High-Intent Searches.",
    description:
      "Reach potential customers actively searching for your products or services through relevant keywords and carefully researched search intent.",
    benefit: "Relevant & Qualified Traffic",
  },
  {
    number: "02",
    label: "AD RELEVANCE",
    icon: Target,
    title: "Build Relevant Campaigns.",
    description:
      "Connect carefully selected keywords with compelling ad copy and relevant landing pages to create a consistent advertising experience.",
    benefit: "More Relevant Advertising",
  },
  {
    number: "03",
    label: "BUDGET CONTROL",
    icon: Wallet,
    title: "Make Better Use of Ad Spend.",
    description:
      "Manage your advertising budget through strategic bidding, negative keywords, audience refinement, and continuous campaign optimization.",
    benefit: "Improved Budget Efficiency",
  },
  {
    number: "04",
    label: "CONVERSION TRACKING",
    icon: ChartNoAxesCombined,
    title: "Measure Meaningful Conversions.",
    description:
      "Track enquiries, phone calls, purchases, and other valuable customer actions to evaluate performance and identify growth opportunities.",
    benefit: "Measurable Business Results",
  },
];

const GoogleAdsFlowchart = () => {
  const reducedMotion = useReducedMotion();

  const getTransition = (delay = 0, duration = 0.65) => ({
    duration: reducedMotion ? 0 : duration,
    delay: reducedMotion ? 0 : delay,
    ease: smoothEase,
  });

  return (
    <section
      id="google-ads-flowchart"
      style={{ fontFamily: '"Inter", sans-serif' }}
      className="relative overflow-hidden bg-white py-14 sm:py-16 lg:py-20 border-b border-[#E5E5E5]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* SECTION HEADER */}

        <motion.div
          initial={
            reducedMotion ? false : { opacity: 0, y: 22 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={getTransition()}
          className="max-w-[900px] mx-auto text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="w-9 h-[3px] bg-[#A3F7D2] shrink-0" />

            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#287A58]">
              OUR PAID ADVERTISING APPROACH
            </p>

            <span className="w-9 h-[3px] bg-[#A3F7D2] shrink-0" />
          </div>

          <h2
            style={headingFont}
            className="font-medium text-[36px] sm:text-[46px] lg:text-[54px] leading-[1.15] tracking-[-0.035em] text-[#151515]"
          >
            From Customer Searches

            <span className="block mt-1 text-[#287A58]">
              To Real Business Opportunities.
            </span>
          </h2>

          <p className="max-w-[780px] mx-auto mt-5 text-[16px] sm:text-[17px] lg:text-[18px] text-[#666666] leading-[1.8]">
            Effective paid advertising is about more than
            generating clicks. We build campaigns around
            customer intent, relevant messaging, strategic
            spending, and meaningful conversions to help
            businesses get more value from their advertising.
          </p>
        </motion.div>

        {/* FOUR-STAGE CAMPAIGN FLOW */}

        <div className="mt-10 sm:mt-12 lg:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8 items-stretch">

          {stages.map((stage, index) => {
            const Icon = stage.icon;

            return (
              <motion.article
                key={stage.number}
                initial={
                  reducedMotion
                    ? false
                    : { opacity: 0, y: 22 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={getTransition(index * 0.1)}
                className="group relative min-w-0 flex flex-col h-full"
              >

                {/* CONNECTED ICON AREA */}

                <div className="relative flex items-center h-[82px]">

                  {/* MAIN ICON */}

                  <motion.div
                    whileHover={{
                      scale: reducedMotion ? 1 : 1.05,
                    }}
                    transition={{ duration: 0.25 }}
                    className="relative z-10 w-[76px] h-[76px] lg:w-[82px] lg:h-[82px] shrink-0 rounded-full bg-[#E9FBF3] flex items-center justify-center transition-colors duration-300 group-hover:bg-[#A3F7D2]"
                  >
                    <Icon
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className="w-9 h-9 lg:w-10 lg:h-10 text-[#287A58]"
                    />
                  </motion.div>

                  {/* DESKTOP CONNECTING LINE */}

                  {index !== stages.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="hidden lg:flex absolute left-[94px] right-[-20px] top-1/2 -translate-y-1/2 items-center gap-1"
                    >
                      <motion.div
                        initial={{
                          scaleX: reducedMotion ? 1 : 0,
                        }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={getTransition(
                          0.2 + index * 0.12,
                          0.8
                        )}
                        className="flex-1 border-t-2 border-dashed border-[#9DDDC0] origin-left"
                      />

                      <ArrowRight
                        size={19}
                        strokeWidth={1.6}
                        className="text-[#287A58] shrink-0"
                      />
                    </div>
                  )}

                </div>

                {/* STEP LABEL */}

                <div className="mt-6 flex items-center gap-3">

                  <span
                    style={headingFont}
                    className="text-[23px] font-medium text-[#287A58] tabular-nums"
                  >
                    {stage.number}
                  </span>

                  <span
                    aria-hidden="true"
                    className="w-4 h-px bg-[#A3F7D2]"
                  />

                  <p className="text-[11px] sm:text-xs font-semibold tracking-[0.1em] text-[#287A58]">
                    {stage.label}
                  </p>

                </div>

                {/* STAGE HEADING */}

                <h3
                  style={headingFont}
                  className="mt-3 text-[26px] sm:text-[27px] lg:text-[26px] xl:text-[29px] font-medium leading-[1.3] tracking-tight text-[#151515] lg:min-h-[3.9em] transition-colors duration-300 group-hover:text-[#287A58]"
                >
                  {stage.title}
                </h3>

                {/* STAGE DESCRIPTION */}

                <p className="mt-3 text-[16px] text-[#666666] leading-[1.8] flex-1">
                  {stage.description}
                </p>

                {/* BUSINESS BENEFIT */}

                <div className="relative mt-5 pt-4 border-t border-[#E5E5E5]">

                  <p className="text-[14px] font-medium text-[#287A58] leading-relaxed">
                    {stage.benefit}
                  </p>

                  <span
                    aria-hidden="true"
                    className="absolute top-[-1px] left-0 h-[2px] w-full bg-[#A3F7D2] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 motion-reduce:transition-none"
                  />

                </div>

                {/* MOBILE CONNECTOR */}

                {index !== stages.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="flex sm:hidden items-center justify-center pt-5 text-[#287A58]"
                  >
                    <ArrowDown size={22} strokeWidth={1.5} />
                  </div>
                )}

              </motion.article>
            );
          })}

        </div>

        {/* COMPACT CAMPAIGN OUTCOME */}

        <motion.div
          initial={
            reducedMotion ? false : { opacity: 0, y: 18 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={getTransition()}
          className="mt-10 sm:mt-12 flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-6 border-t border-[#E5E5E5] pt-7 sm:pt-8"
        >

          {/* OUTCOME ICON */}

          <div className="w-14 h-14 sm:w-16 sm:h-16 shrink-0 rounded-full bg-[#E9FBF3] flex items-center justify-center">
            <TrendingUp
              aria-hidden="true"
              strokeWidth={1.5}
              className="w-8 h-8 text-[#287A58]"
            />
          </div>

          {/* OUTCOME CONTENT */}

          <div className="flex-1 min-w-0">

            <h3
              style={headingFont}
              className="text-[26px] sm:text-[29px] lg:text-[30px] font-medium leading-[1.3] tracking-tight text-[#151515]"
            >
              Smarter Advertising. Measurable Performance.
            </h3>

            <p className="mt-2 text-[15px] sm:text-[16px] text-[#666666] leading-[1.75] max-w-[720px]">
              Attract the right audience, improve budget efficiency,
              and turn advertising activity into meaningful
              business opportunities.
            </p>

          </div>

          {/* CONTACT BUTTON */}

          <motion.a
            href="/#contact"
            whileHover={{ y: reducedMotion ? 0 : -3 }}
            whileTap={{ scale: reducedMotion ? 1 : 0.98 }}
            className="group inline-flex items-center justify-center gap-3 shrink-0 px-6 py-4 rounded-xl bg-[#A3F7D2] hover:bg-[#82E8BC] text-[#151515] text-sm sm:text-base font-semibold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#287A58] focus-visible:ring-offset-4"
          >
            Discuss Your Campaign

            <ArrowRight
              aria-hidden="true"
              strokeWidth={1.8}
              className="w-5 h-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none"
            />

          </motion.a>

        </motion.div>

      </div>
    </section>
  );
};

export default GoogleAdsFlowchart;
