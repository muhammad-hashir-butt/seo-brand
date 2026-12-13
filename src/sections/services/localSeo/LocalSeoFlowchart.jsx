
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Search,
  MapPin,
  FileCheck2,
  Star,
  PhoneCall,
  ArrowDown,
  ArrowRight,
  Check,
  Globe,
  Navigation,
  CalendarCheck,
} from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const localDrivers = [
  {
    step: "01",
    title: "Google Business Profile Optimization",
    description:
      "Your Google Business Profile is often the first impression potential customers have of your business. We optimize your listing to help customers find accurate information, understand your services, and confidently contact your business.",
    points: [
      "Business categories and service optimization",
      "Accurate contact details and opening hours",
      "Business photos, descriptions, and updates",
      "Google Maps and local search visibility",
    ],
    icon: MapPin,
  },
  {
    step: "02",
    title: "Local Website Content & Citations",
    description:
      "We strengthen your website's connection with the locations you serve. Through relevant service pages and consistent business information across trusted directories, we help search engines understand where your business operates.",
    points: [
      "Location-specific keyword research",
      "Optimized city and service-area pages",
      "Consistent business directory listings",
      "Local website content and structured data",
    ],
    icon: FileCheck2,
  },
  {
    step: "03",
    title: "Customer Reviews & Online Reputation",
    description:
      "Customers want to feel confident before choosing a local business. We help you develop a responsible review strategy, encourage genuine customer feedback, and strengthen your online reputation to support better customer decisions.",
    points: [
      "Authentic customer review strategies",
      "Professional review response guidance",
      "Online reputation monitoring",
      "Stronger customer confidence and trust",
    ],
    icon: Star,
  },
];

const customerActions = [
  {
    title: "More Phone Enquiries",
    description:
      "Make it easier for interested customers to contact your business directly.",
    icon: PhoneCall,
  },
  {
    title: "More Website Visits",
    description:
      "Attract relevant visitors who want to learn more about your services.",
    icon: Globe,
  },
  {
    title: "More Direction Requests",
    description:
      "Help nearby customers locate and visit your physical business.",
    icon: Navigation,
  },
  {
    title: "More Booking Opportunities",
    description:
      "Create more opportunities for appointments, enquiries, and sales.",
    icon: CalendarCheck,
  },
];

const LocalSeoFlowchart = () => {
  const reducedMotion = useReducedMotion();

  const reveal = {
    hidden: {
      opacity: reducedMotion ? 1 : 0,
      y: reducedMotion ? 0 : 25,
    },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  const transition = (delay = 0) => ({
    duration: reducedMotion ? 0 : 0.7,
    delay: reducedMotion ? 0 : delay,
    ease: smoothEase,
  });

  return (
    <section
      id="local-seo-flowchart"
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28 border-b border-[#E5E5E5]"
    >
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* =====================================
            SECTION HEADER
        ===================================== */}

        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={transition()}
          className="max-w-[950px] mx-auto text-center"
        >

          {/* SECTION LABEL */}
          <div className="flex items-center justify-center gap-3 mb-6">

            <span className="w-9 h-[3px] bg-[#A3F7D2]" />

            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.17em] text-[#287A58]">
              HOW LOCAL SEO WORKS
            </p>

            <span className="w-9 h-[3px] bg-[#A3F7D2]" />

          </div>

          {/* MAIN HEADING */}
          <h2
            className="
              font-serif font-medium
              text-[38px]
              sm:text-[49px]
              lg:text-[60px]
              leading-[1.13]
              tracking-[-0.035em]
              text-[#151515]
            "
          >

            Connecting Local Customers

            <span className="block mt-2 text-[#287A58]">
              With Your Business.
            </span>

          </h2>

          {/* INTRODUCTION */}
          <p className="mt-7 max-w-[850px] mx-auto text-[17px] sm:text-[18px] lg:text-[19px] text-[#555555] leading-[1.9]">

            Local SEO is about making your business visible to people
            who are already searching for the products and services
            you offer. By improving your Google Business Profile,
            website, local search presence, and online reputation,
            we help customers discover your business at the right
            moment and give them more reasons to choose you.

          </p>

        </motion.div>

        {/* =====================================
            CUSTOMER SEARCH JOURNEY
        ===================================== */}

        <div className="mt-16 sm:mt-20 lg:mt-24">

          {/* STAGE 01 — CUSTOMER SEARCH */}
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={transition()}
            className="max-w-[780px] mx-auto flex flex-col items-center text-center"
          >

            <Search
              aria-hidden="true"
              className="w-12 h-12 sm:w-14 sm:h-14 text-[#287A58]"
              strokeWidth={1.5}
            />

            <p className="mt-6 text-xs sm:text-sm font-semibold uppercase tracking-[0.17em] text-[#287A58]">
              WHERE THE CUSTOMER JOURNEY BEGINS
            </p>

            <h3
              className="
                mt-4 font-serif font-medium
                text-[29px]
                sm:text-[36px]
                lg:text-[44px]
                text-[#151515]
                leading-[1.2]
                tracking-tight
              "
            >
              Your Customers Are Already Searching.
            </h3>

            <p className="mt-5 text-[17px] sm:text-[18px] text-[#666666] leading-[1.85]">

              Imagine someone nearby needs a dentist, a plumber,
              a restaurant, or another local service. Their first
              step is often to search on Google or Google Maps.
              Your business needs to be discoverable when those
              potential customers are comparing their options.

            </p>

            {/* REAL SEARCH EXAMPLES — NO BOXES */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">

              <span className="text-[16px] sm:text-[18px] italic font-medium text-[#287A58]">
                “Best dentist near me”
              </span>

              <span
                aria-hidden="true"
                className="hidden sm:block w-1.5 h-1.5 rounded-full bg-[#65C99F]"
              />

              <span className="text-[16px] sm:text-[18px] italic font-medium text-[#287A58]">
                “Local plumber in my area”
              </span>

            </div>

          </motion.div>

          {/* =====================================
              DESKTOP BRANCHING CONNECTIONS
          ===================================== */}

          <div
            aria-hidden="true"
            className="hidden lg:block w-full h-[100px] mt-9"
          >

            <svg
              viewBox="0 0 1200 100"
              preserveAspectRatio="none"
              className="w-full h-full"
            >

              {[
                "M 600 0 V 38 H 200 V 94",
                "M 600 0 V 94",
                "M 600 38 H 1000 V 94",
              ].map((path, idx) => (

                <motion.path
                  key={idx}
                  d={path}
                  fill="none"
                  stroke="#83D9B2"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                  initial={{
                    pathLength: reducedMotion ? 1 : 0,
                  }}
                  whileInView={{
                    pathLength: 1,
                  }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: reducedMotion ? 0 : 1,
                    ease: smoothEase,
                  }}
                />

              ))}

              {[200, 600, 1000].map((x) => (

                <path
                  key={x}
                  d={`M ${x - 6} 87 L ${x} 95 L ${x + 6} 87`}
                  fill="none"
                  stroke="#287A58"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                />

              ))}

            </svg>

          </div>

          {/* MOBILE CONNECTOR */}
          <div
            aria-hidden="true"
            className="lg:hidden flex flex-col items-center py-9"
          >

            <span className="h-10 w-[2px] bg-[#83D9B2]" />

            <ArrowDown
              className="w-5 h-5 text-[#287A58] -mt-2"
              strokeWidth={1.6}
            />

          </div>

          {/* =====================================
              THREE LOCAL SEO AREAS
          ===================================== */}

          <div className="relative">

            {/* SUBSECTION TITLE */}
            <motion.div
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={transition()}
              className="text-center max-w-[800px] mx-auto mb-12"
            >

              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.17em] text-[#287A58]">
                WHAT WE OPTIMIZE FOR YOUR BUSINESS
              </p>

              <h3 className="mt-4 font-serif font-medium text-[30px] sm:text-[38px] lg:text-[44px] text-[#151515] leading-[1.2] tracking-tight">

                Three Essential Areas of Local SEO.

              </h3>

              <p className="mt-4 text-[17px] sm:text-[18px] text-[#666666] leading-[1.85]">

                These three areas work together to improve how
                customers discover, evaluate, and connect with
                your business across local search results.

              </p>

            </motion.div>

            {/* OPEN CONTENT GRID — NO CARDS */}
            <div className="grid grid-cols-1 lg:grid-cols-3">

              {localDrivers.map((item, idx) => {
                const IconComponent = item.icon;

                return (
                  <motion.article
                    key={item.step}
                    variants={reveal}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    transition={transition(idx * 0.1)}
                    className={`
                      group relative
                      flex flex-col
                      min-w-0
                      py-8 lg:py-0
                      border-b border-[#E5E5E5]
                      last:border-b-0
                      lg:border-b-0
                      ${
                        idx === 0
                          ? "lg:pr-8"
                          : idx === 1
                          ? "lg:px-8 lg:border-l"
                          : "lg:pl-8 lg:border-l"
                      }
                    `}
                  >

                    {/* ICON AND NUMBER */}
                    <div className="flex items-center justify-between gap-5 mb-7">

                      <IconComponent
                        aria-hidden="true"
                        className="
                          w-12 h-12
                          sm:w-14 sm:h-14
                          text-[#287A58]
                          transition-transform duration-300
                          group-hover:-translate-y-1
                          motion-reduce:transform-none
                        "
                        strokeWidth={1.5}
                      />

                      <span className="font-serif text-[42px] sm:text-[50px] font-medium text-[#BBD9CA] group-hover:text-[#287A58] transition-colors duration-300">

                        {item.step}

                      </span>

                    </div>

                    {/* PILLAR TITLE */}
                    <h3
                      className="
                        font-serif font-medium
                        text-[27px]
                        sm:text-[30px]
                        lg:text-[32px]
                        leading-[1.25]
                        tracking-tight
                        text-[#151515]
                      "
                    >

                      {item.title}

                    </h3>

                    {/* PILLAR DESCRIPTION */}
                    <p className="mt-5 text-[16px] sm:text-[17px] lg:text-[18px] text-[#666666] leading-[1.85] mb-8">

                      {item.description}

                    </p>

                    {/* SERVICE DETAILS */}
                    <div className="mt-auto">

                      <p className="mb-5 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#287A58]">

                        WHAT WE DO

                      </p>

                      <ul className="space-y-4">

                        {item.points.map((point) => (

                          <li
                            key={point}
                            className="flex items-start gap-3"
                          >

                            <Check
                              aria-hidden="true"
                              className="w-5 h-5 shrink-0 mt-1 text-[#287A58]"
                              strokeWidth={2}
                            />

                            <span className="text-[15px] sm:text-[16px] lg:text-[17px] text-[#444444] leading-[1.7]">

                              {point}

                            </span>

                          </li>

                        ))}

                      </ul>

                    </div>

                    {/* SIMPLE ACCENT LINE */}
                    <div
                      aria-hidden="true"
                      className="mt-8 w-12 h-[3px] bg-[#A3F7D2] group-hover:w-20 transition-all duration-300 motion-reduce:transition-none"
                    />

                  </motion.article>
                );
              })}

            </div>

          </div>

          {/* =====================================
              CONNECTING LINES TO BUSINESS OUTCOME
          ===================================== */}

          <div
            aria-hidden="true"
            className="hidden lg:block w-full h-[110px] mt-12"
          >

            <svg
              viewBox="0 0 1200 110"
              preserveAspectRatio="none"
              className="w-full h-full"
            >

              {[
                "M 200 0 V 42 H 600",
                "M 600 0 V 103",
                "M 1000 0 V 42 H 600",
              ].map((path, idx) => (

                <motion.path
                  key={idx}
                  d={path}
                  fill="none"
                  stroke="#83D9B2"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                  initial={{
                    pathLength: reducedMotion ? 1 : 0,
                  }}
                  whileInView={{
                    pathLength: 1,
                  }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: reducedMotion ? 0 : 1,
                    ease: smoothEase,
                  }}
                />

              ))}

              <path
                d="M 593 94 L 600 104 L 607 94"
                fill="none"
                stroke="#287A58"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />

            </svg>

          </div>

          {/* MOBILE CONNECTION */}
          <div
            aria-hidden="true"
            className="lg:hidden flex flex-col items-center py-10"
          >

            <span className="h-10 w-[2px] bg-[#83D9B2]" />

            <ArrowDown
              className="w-5 h-5 text-[#287A58] -mt-2"
              strokeWidth={1.6}
            />

          </div>

          {/* =====================================
              BUSINESS OUTCOME
          ===================================== */}

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={transition()}
            className="max-w-[900px] mx-auto text-center"
          >

            <PhoneCall
              aria-hidden="true"
              className="w-12 h-12 sm:w-14 sm:h-14 mx-auto text-[#287A58]"
              strokeWidth={1.5}
            />

            <p className="mt-6 text-xs sm:text-sm font-semibold uppercase tracking-[0.17em] text-[#287A58]">

              WHAT THIS MEANS FOR YOUR BUSINESS

            </p>

            <h3
              className="
                mt-4 font-serif font-medium
                text-[34px]
                sm:text-[44px]
                lg:text-[54px]
                leading-[1.18]
                tracking-[-0.03em]
                text-[#151515]
              "
            >

              From Being Discovered

              <span className="block mt-1 text-[#287A58]">

                to Being Chosen.

              </span>

            </h3>

            <p className="mt-6 max-w-[800px] mx-auto text-[17px] sm:text-[18px] lg:text-[19px] text-[#555555] leading-[1.9]">

              The purpose of Local SEO goes beyond improving search
              rankings. It is about helping your business connect
              with relevant customers, establishing trust before
              they contact you, and creating more opportunities
              for meaningful business growth.

            </p>

          </motion.div>

          {/* =====================================
              FOUR CUSTOMER ACTIONS
              WITHOUT ANY BOXES
          ===================================== */}

          <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 border-t border-[#E5E5E5] pt-10">

            {customerActions.map((item, idx) => {
              const IconComponent = item.icon;

              return (
                <motion.div
                  key={item.title}
                  variants={reveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  transition={transition(idx * 0.08)}
                  className="group text-center"
                >

                  <IconComponent
                    aria-hidden="true"
                    className="
                      w-9 h-9 sm:w-10 sm:h-10
                      mx-auto
                      text-[#287A58]
                      transition-transform duration-300
                      group-hover:-translate-y-1
                      motion-reduce:transform-none
                    "
                    strokeWidth={1.6}
                  />

                  <h4 className="mt-5 font-serif font-medium text-[23px] sm:text-[25px] text-[#151515] leading-[1.3]">

                    {item.title}

                  </h4>

                  <p className="mt-3 text-[16px] sm:text-[17px] text-[#666666] leading-[1.8]">

                    {item.description}

                  </p>

                </motion.div>
              );
            })}

          </div>

          {/* =====================================
              FINAL CTA — CLEAN AND SIMPLE
          ===================================== */}

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={transition()}
            className="mt-14 sm:mt-16 lg:mt-20 text-center"
          >

            <p className="max-w-[700px] mx-auto font-serif text-[25px] sm:text-[29px] lg:text-[32px] font-medium text-[#151515] leading-[1.4]">

              Make it easier for nearby customers to
              discover your business.

            </p>

            <motion.a
              href="#contact"
              whileHover={{
                y: reducedMotion ? 0 : -3,
              }}
              whileTap={{
                scale: reducedMotion ? 1 : 0.98,
              }}
              className="
                group inline-flex
                items-center justify-center gap-3
                mt-7 px-7 py-4
                rounded-xl
                bg-[#A3F7D2]
                hover:bg-[#82E8BC]
                text-[#151515]
                text-sm sm:text-base
                font-semibold
                transition-colors duration-300
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-[#287A58]
                focus-visible:ring-offset-4
              "
            >

              <span>Start Your Local SEO Strategy</span>

              <ArrowRight className="w-5 h-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />

            </motion.a>

          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default LocalSeoFlowchart;
