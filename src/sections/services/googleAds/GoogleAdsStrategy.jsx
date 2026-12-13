
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Search,
  Target,
  FilePenLine,
  Wallet,
  ChartNoAxesCombined,
  Settings2,
  ArrowRight,
} from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const headingFont = {
  fontFamily: '"Playfair Display", Georgia, serif',
};

const managementServices = [
  {
    number: "01",
    icon: Search,
    title: "Campaign Research & Planning",
    description:
      "We analyze your business, competitors, target audience, and advertising goals to develop a campaign strategy aligned with your budget.",
  },
  {
    number: "02",
    icon: Target,
    title: "Keyword & Audience Strategy",
    description:
      "Identify commercially relevant keywords, refine audience targeting, and manage negative keywords to reach potential customers.",
  },
  {
    number: "03",
    icon: FilePenLine,
    title: "Ad Copy & Landing Pages",
    description:
      "Create compelling advertisements and align landing page messaging to deliver a consistent, relevant customer experience.",
  },
  {
    number: "04",
    icon: Wallet,
    title: "Budget & Bid Management",
    description:
      "Allocate advertising budgets strategically and refine bidding decisions to prioritize valuable traffic and reduce unnecessary spending.",
  },
  {
    number: "05",
    icon: ChartNoAxesCombined,
    title: "Conversion Tracking & Reporting",
    description:
      "Measure enquiries, phone calls, bookings, and purchases through meaningful conversion tracking and transparent performance reports.",
  },
  {
    number: "06",
    icon: Settings2,
    title: "Continuous Campaign Optimization",
    description:
      "Regularly review campaign performance, search terms, and conversion data to identify opportunities for further improvement.",
  },
];

const performanceMetrics = [
  {
    name: "CPC",
    title: "Cost Per Click",
    description:
      "Understand the average amount you spend for each advertisement click.",
  },
  {
    name: "CTR",
    title: "Click-Through Rate",
    description:
      "Measure how often people click your ads after seeing them.",
  },
  {
    name: "CPA",
    title: "Cost Per Acquisition",
    description:
      "Evaluate the average advertising cost of generating a defined conversion.",
  },
  {
    name: "ROAS",
    title: "Return on Ad Spend",
    description:
      "Compare revenue attributed to your advertising with campaign spending.",
  },
];

const GoogleAdsStrategy = () => {
  const reducedMotion = useReducedMotion();

  const getTransition = (delay = 0, duration = 0.65) => ({
    duration: reducedMotion ? 0 : duration,
    delay: reducedMotion ? 0 : delay,
    ease: smoothEase,
  });

  return (
    <section
      id="google-ads-strategy"
      style={{ fontFamily: '"Inter", sans-serif' }}
      className="relative overflow-hidden bg-white py-14 sm:py-16 lg:py-20 border-b border-[#E5E5E5]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* MAIN STRATEGY LAYOUT */}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-14 items-center">

          {/* LEFT SIDE — STRATEGY INTRODUCTION */}

          <motion.div
            initial={
              reducedMotion
                ? false
                : { opacity: 0, x: -30 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={getTransition()}
            className="lg:col-span-4 min-w-0"
          >
            {/* SECTION LABEL */}

            <div className="flex items-center gap-3 mb-5">
              <span className="w-9 h-[3px] bg-[#A3F7D2] shrink-0" />

              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#287A58]">
                OUR APPROACH TO PPC
              </p>
            </div>

            {/* MAIN HEADING */}

            <h2
              style={headingFont}
              className="font-medium text-[36px] sm:text-[46px] lg:text-[46px] xl:text-[52px] leading-[1.15] tracking-[-0.035em] text-[#151515]"
            >
              More Than Just Managing Ads.

              <span className="block mt-2 text-[#287A58]">
                Managing Your Growth.
              </span>
            </h2>

            {/* INTRODUCTION */}

            <p className="mt-5 text-[17px] sm:text-[18px] text-[#555555] leading-[1.8]">
              Successful advertising is about reaching the
              right people, understanding customer intent,
              and connecting your advertising investment
              with meaningful business objectives.
            </p>

            <p className="mt-4 text-[16px] sm:text-[17px] text-[#666666] leading-[1.8]">
              From campaign planning and keyword research
              to budget management and conversion tracking,
              we manage the important elements of your
              Google Ads campaigns with a focus on efficiency
              and measurable performance.
            </p>

            {/* EDITORIAL HIGHLIGHT */}

            <div className="mt-6 border-l-[3px] border-[#A3F7D2] pl-5 py-1">

              <h3
                style={headingFont}
                className="text-[23px] sm:text-[25px] font-medium text-[#287A58] leading-[1.35]"
              >
                Better Decisions Begin With Better Data.
              </h3>

              <p className="mt-2 text-[15px] sm:text-[16px] text-[#666666] leading-[1.75]">
                Understand where your budget goes and which
                campaigns contribute to your business goals.
              </p>

            </div>

            {/* CONTACT BUTTON */}

            <motion.a
              href="/#contact"
              whileHover={{ y: reducedMotion ? 0 : -3 }}
              whileTap={{ scale: reducedMotion ? 1 : 0.98 }}
              className="group mt-7 inline-flex items-center justify-center gap-3 rounded-xl bg-[#A3F7D2] hover:bg-[#82E8BC] px-6 py-3.5 text-sm sm:text-base font-semibold text-[#151515] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#287A58] focus-visible:ring-offset-4"
            >
              Discuss Your Advertising Goals

              <ArrowRight
                aria-hidden="true"
                strokeWidth={1.8}
                className="w-5 h-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none"
              />
            </motion.a>

          </motion.div>

          {/* RIGHT SIDE — SIX MANAGEMENT SERVICES */}

          <div className="lg:col-span-8 min-w-0">

            {/* SERVICE GRID HEADER */}

            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E5E5E5]">

              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] text-[#287A58]">
                WHAT WE MANAGE
              </p>

              <span className="text-[13px] font-medium tabular-nums text-[#777777]">
                01 — 06
              </span>

            </div>

            {/* COMPACT 2 × 3 GRID */}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 lg:gap-x-9 items-stretch">

              {managementServices.map((service, index) => {
                const Icon = service.icon;

                return (
                  <motion.article
                    key={service.number}
                    initial={
                      reducedMotion
                        ? false
                        : { opacity: 0, y: 18 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={getTransition(index * 0.07)}
                    className="group relative min-w-0 h-full flex flex-col py-5 sm:py-6 border-b border-[#E5E5E5]"
                  >

                    {/* ICON & NUMBER */}

                    <div className="flex items-center justify-between gap-4 mb-4">

                      <div className="w-12 h-12 rounded-xl bg-[#E9FBF3] flex items-center justify-center transition-colors duration-300 group-hover:bg-[#A3F7D2]">

                        <Icon
                          aria-hidden="true"
                          strokeWidth={1.6}
                          className="w-6 h-6 text-[#287A58]"
                        />

                      </div>

                      <span
                        style={headingFont}
                        className="text-[25px] font-medium tabular-nums text-[#287A58]"
                      >
                        {service.number}
                      </span>

                    </div>

                    {/* SERVICE HEADING */}

                    <h3
                      style={headingFont}
                      className="font-medium text-[23px] sm:text-[24px] xl:text-[26px] leading-[1.3] tracking-tight text-[#151515] sm:min-h-[2.6em] transition-colors duration-300 group-hover:text-[#287A58]"
                    >
                      {service.title}
                    </h3>

                    {/* SERVICE DESCRIPTION */}

                    <p className="mt-2 text-[15px] sm:text-[16px] text-[#666666] leading-[1.75]">
                      {service.description}
                    </p>

                    {/* HOVER ACCENT LINE */}

                    <span
                      aria-hidden="true"
                      className="absolute bottom-[-1px] left-0 w-full h-[2px] bg-[#A3F7D2] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 motion-reduce:transition-none"
                    />

                  </motion.article>
                );
              })}

            </div>

          </div>

        </div>

        {/* PERFORMANCE MEASUREMENT STRIP */}

        <motion.div
          initial={
            reducedMotion
              ? false
              : { opacity: 0, y: 20 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={getTransition()}
          className="mt-10 sm:mt-12 rounded-[18px] bg-[#E9FBF3] px-5 py-7 sm:px-8 sm:py-8 lg:px-10 lg:py-9"
        >

          {/* METRICS HEADER */}

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 pb-6 border-b border-[#C6E7D7]">

            <div className="min-w-0">

              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#287A58]">
                PERFORMANCE MEASUREMENT
              </p>

              <h3
                style={headingFont}
                className="mt-2 text-[28px] sm:text-[34px] lg:text-[38px] font-medium leading-[1.25] tracking-tight text-[#151515]"
              >
                Understanding the Metrics That Matter.
              </h3>

            </div>

            <p className="lg:max-w-[330px] text-[15px] sm:text-[16px] text-[#555555] leading-[1.75]">
              Clear measurement helps us evaluate campaign
              performance and make informed advertising decisions.
            </p>

          </div>

          {/* FOUR KEY PERFORMANCE METRICS */}

          <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-y-7">

            {performanceMetrics.map((metric, index) => (
              <motion.article
                key={metric.name}
                initial={
                  reducedMotion
                    ? false
                    : { opacity: 0, y: 12 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={getTransition(index * 0.08, 0.5)}
                className={`
                  group min-w-0
                  ${
                    index % 2 === 0
                      ? "pr-4 sm:pr-6"
                      : "pl-4 sm:pl-6 border-l border-[#C6E7D7]"
                  }
                  ${
                    index === 2
                      ? "lg:border-l lg:border-[#C6E7D7] lg:pl-6"
                      : ""
                  }
                  ${index !== 3 ? "lg:pr-6" : ""}
                `}
              >

                {/* METRIC ABBREVIATION */}

                <span
                  style={headingFont}
                  className="block text-[36px] sm:text-[42px] lg:text-[46px] font-medium leading-none tracking-tight text-[#287A58] transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transform-none"
                >
                  {metric.name}
                </span>

                {/* METRIC FULL NAME */}

                <h4
                  style={headingFont}
                  className="mt-3 text-[19px] sm:text-[21px] lg:text-[23px] font-medium text-[#151515] leading-[1.35]"
                >
                  {metric.title}
                </h4>

                {/* METRIC DESCRIPTION */}

                <p className="mt-2 text-[14px] sm:text-[15px] text-[#555555] leading-[1.7]">
                  {metric.description}
                </p>

              </motion.article>
            ))}

          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default GoogleAdsStrategy;
