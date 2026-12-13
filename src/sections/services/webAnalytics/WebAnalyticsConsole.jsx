
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Search,
  MousePointerClick,
  CheckCircle2,
  BarChart3,
  ArrowRight,
  Check,
} from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const analyticsJourney = [
  {
    number: "01",
    stage: "DISCOVERY",
    title: "Where Do Your Visitors Come From?",
    service: "Analytics Setup & Configuration",
    description:
      "Understand how people discover your business. We configure your analytics to identify whether visitors arrive through Google Search, paid advertisements, social media, or other marketing channels.",
    points: [
      "Google Analytics 4 & Tag Manager",
      "Traffic source and campaign tracking",
      "Cross-domain tracking and data filtering",
    ],
    icon: Search,
  },
  {
    number: "02",
    stage: "ENGAGEMENT",
    title: "What Do Visitors Do on Your Website?",
    service: "Visitor Behavior & Journey Analysis",
    description:
      "Discover which pages attract attention, how visitors interact with your content, and where they leave your website. We identify opportunities to improve engagement and simplify the customer journey.",
    points: [
      "Page engagement and visitor behavior",
      "Scroll depth and button click tracking",
      "Mobile and desktop journey analysis",
    ],
    icon: MousePointerClick,
  },
  {
    number: "03",
    stage: "CONVERSION",
    title: "Are Visitors Turning Into Customers?",
    service: "Event & Conversion Tracking",
    description:
      "Website traffic is valuable when it supports your business goals. We track meaningful customer actions, including phone calls, enquiry forms, appointment bookings, and online purchases.",
    points: [
      "Phone call and form submission tracking",
      "Appointment and purchase measurement",
      "Lead source and conversion attribution",
    ],
    icon: CheckCircle2,
  },
  {
    number: "04",
    stage: "REPORTING",
    title: "Which Marketing Channels Work Best?",
    service: "Reporting & Marketing Insights",
    description:
      "We turn your website data into clear, actionable reports. Understand which marketing channels contribute to leads and revenue, where improvements are needed, and how to prioritize your marketing investment.",
    points: [
      "Custom Looker Studio dashboards",
      "Channel performance and ROI reporting",
      "Data-driven optimization recommendations",
    ],
    icon: BarChart3,
  },
];

const headingFont = {
  fontFamily: '"Playfair Display", Georgia, serif',
};

const WebAnalyticsConsole = () => {
  const reducedMotion = useReducedMotion();

  const reveal = {
    hidden: {
      opacity: reducedMotion ? 1 : 0,
      y: reducedMotion ? 0 : 22,
    },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  const getTransition = (delay = 0) => ({
    duration: reducedMotion ? 0 : 0.7,
    delay: reducedMotion ? 0 : delay,
    ease: smoothEase,
  });

  return (
    <section
      id="web-analytics-services"
      style={{
        fontFamily: '"Inter", sans-serif',
      }}
      className="
        relative overflow-hidden
        bg-white
        py-20 sm:py-24 lg:py-28
        border-b border-[#E5E5E5]
      "
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* SECTION HEADER */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={getTransition()}
          className="max-w-[900px] mx-auto text-center"
        >

          {/* SECTION LABEL */}
          <div className="flex items-center justify-center gap-3 mb-5">

            <span className="w-9 h-[3px] bg-[#A3F7D2] shrink-0" />

            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.17em] text-[#287A58]">
              OUR WEB ANALYTICS SERVICES
            </p>

            <span className="w-9 h-[3px] bg-[#A3F7D2] shrink-0" />

          </div>

          {/* MAIN HEADING */}
          <h2
            style={headingFont}
            className="
              font-medium
              text-[38px]
              sm:text-[48px]
              lg:text-[58px]
              leading-[1.15]
              tracking-[-0.035em]
              text-[#151515]
            "
          >

            From the First Click

            <span className="block mt-1 text-[#287A58]">

              to the Final Conversion.

            </span>

          </h2>

          {/* SECTION DESCRIPTION */}
          <p
            className="
              mt-6 max-w-[820px] mx-auto
              text-[17px] sm:text-[18px] lg:text-[19px]
              text-[#555555] leading-[1.85]
            "
          >

            Every customer follows a journey before making
            a purchase or contacting your business. Our web
            analytics services help you understand that journey,
            measure important customer actions, and make
            better marketing decisions based on meaningful data.

          </p>

        </motion.div>

        {/* =====================================
            FOUR-STAGE CUSTOMER JOURNEY
        ===================================== */}

        <div className="mt-12 sm:mt-16 lg:mt-20">

          {/* JOURNEY INTRODUCTION */}
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={getTransition()}
            className="flex items-center gap-4 mb-9"
          >

            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] text-[#287A58] shrink-0">

              UNDERSTANDING THE CUSTOMER JOURNEY

            </p>

            <span className="flex-1 h-px bg-[#E5E5E5]" />

          </motion.div>

          {/* OPEN FOUR-COLUMN LAYOUT */}
          <div
            className="
              grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4
              gap-x-8 gap-y-12
              items-stretch
            "
          >

            {analyticsJourney.map((item, idx) => {
              const IconComponent = item.icon;

              return (
                <motion.article
                  key={item.number}
                  variants={reveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  transition={getTransition(idx * 0.08)}
                  className="
                    group relative min-w-0
                    flex flex-col
                    border-b border-[#E5E5E5]
                    pb-7
                  "
                >

                  {/* =====================================
                      JOURNEY ICON & CONNECTING LINE
                  ===================================== */}

                  <div className="relative flex items-center gap-4 mb-6">

                    {/* STAGE ICON */}
                    <div
                      className="
                        relative z-10
                        w-[76px] h-[76px]
                        rounded-full
                        bg-[#E9FBF3]
                        flex items-center justify-center
                        shrink-0
                        transition-colors duration-300
                        group-hover:bg-[#A3F7D2]
                      "
                    >

                      <IconComponent
                        aria-hidden="true"
                        strokeWidth={1.5}
                        className="
                          w-9 h-9
                          text-[#287A58]
                          transition-transform duration-300
                          group-hover:scale-110
                          motion-reduce:transform-none
                        "
                      />

                    </div>

                    {/* DESKTOP CONNECTING LINE */}
                    {idx !== analyticsJourney.length - 1 && (

                      <div
                        aria-hidden="true"
                        className="
                          hidden lg:flex
                          absolute left-[92px] right-[-16px]
                          items-center
                        "
                      >

                        <motion.span
                          initial={{
                            scaleX: reducedMotion ? 1 : 0,
                          }}
                          whileInView={{
                            scaleX: 1,
                          }}
                          viewport={{ once: true }}
                          transition={getTransition(0.2 + idx * 0.1)}
                          className="
                            flex-1
                            border-t-2 border-dashed
                            border-[#A3F7D2]
                            origin-left
                          "
                        />

                        <ArrowRight
                          strokeWidth={1.5}
                          className="w-5 h-5 text-[#287A58] shrink-0"
                        />

                      </div>

                    )}

                  </div>

                  {/* STAGE NUMBER & LABEL */}
                  <div className="flex items-center gap-3 mb-4">

                    <span
                      style={headingFont}
                      className="
                        text-[27px]
                        font-medium
                        text-[#287A58]
                        leading-none
                        tabular-nums
                      "
                    >

                      {item.number}

                    </span>

                    <span
                      className="
                        text-xs sm:text-[13px]
                        font-semibold
                        uppercase tracking-[0.13em]
                        text-[#287A58]
                      "
                    >

                      {item.stage}

                    </span>

                  </div>

                  {/* CLIENT-FRIENDLY QUESTION */}
                  <h3
                    style={headingFont}
                    className="
                      text-[27px]
                      sm:text-[29px]
                      lg:text-[28px]
                      xl:text-[30px]
                      font-medium
                      text-[#151515]
                      leading-[1.3]
                      tracking-tight
                      lg:min-h-[120px]
                    "
                  >

                    {item.title}

                  </h3>

                  {/* EXPLANATION */}
                  <p
                    className="
                      mt-4
                      text-[16px]
                      sm:text-[17px]
                      text-[#666666]
                      leading-[1.8]
                      flex-1
                    "
                  >

                    {item.description}

                  </p>

                  {/* =====================================
                      ACTUAL SERVICE DELIVERABLES
                  ===================================== */}

                  <div className="mt-7 pt-6 border-t border-[#E5E5E5]">

                    <p
                      className="
                        text-[13px]
                        sm:text-[14px]
                        font-semibold
                        text-[#287A58]
                        leading-[1.5]
                        lg:min-h-[42px]
                      "
                    >

                      {item.service}

                    </p>

                    <ul className="mt-4 space-y-3.5">

                      {item.points.map((point) => (

                        <li
                          key={point}
                          className="flex items-start gap-2.5"
                        >

                          <Check
                            aria-hidden="true"
                            strokeWidth={2}
                            className="
                              w-[18px] h-[18px]
                              mt-0.5 shrink-0
                              text-[#287A58]
                            "
                          />

                          <span
                            className="
                              text-[14px]
                              sm:text-[15px]
                              text-[#444444]
                              leading-[1.65]
                            "
                          >

                            {point}

                          </span>

                        </li>

                      ))}

                    </ul>

                  </div>

                  {/* SIMPLE HOVER ACCENT */}
                  <span
                    aria-hidden="true"
                    className="
                      absolute bottom-[-1px] left-0
                      w-full h-[2px]
                      bg-[#A3F7D2]
                      scale-x-0 origin-left
                      group-hover:scale-x-100
                      transition-transform duration-500
                      motion-reduce:transition-none
                    "
                  />

                </motion.article>
              );
            })}

          </div>

        </div>

        {/* =====================================
            REAL CUSTOMER JOURNEY EXAMPLE
        ===================================== */}

        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={getTransition()}
          className="mt-10 sm:mt-12 lg:mt-14"
        >

          <p
            className="
              text-center
              text-xs sm:text-sm
              font-semibold uppercase tracking-[0.15em]
              text-[#287A58]
            "
          >

            A SIMPLE EXAMPLE OF WHAT WE TRACK

          </p>

          {/* SIMPLE CONNECTED CUSTOMER ACTIONS */}
          <div
            className="
              mt-6
              flex flex-col sm:flex-row
              flex-wrap
              items-center justify-center
              gap-3 sm:gap-5 lg:gap-7
            "
          >

            {[
              "Google Search",
              "Website Visit",
              "Enquiry Form",
              "Lead Report",
            ].map((step, idx, steps) => (

              <React.Fragment key={step}>

                <span
                  style={headingFont}
                  className="
                    text-[22px]
                    sm:text-[24px]
                    lg:text-[27px]
                    font-medium
                    leading-relaxed
                    text-[#151515]
                  "
                >

                  {step}

                </span>

                {idx !== steps.length - 1 && (

                  <ArrowRight
                    aria-hidden="true"
                    strokeWidth={1.6}
                    className="
                      w-5 h-5
                      text-[#287A58]
                      rotate-90 sm:rotate-0
                    "
                  />

                )}

              </React.Fragment>

            ))}

          </div>

          <p
            className="
              mt-5
              max-w-[750px] mx-auto
              text-center
              text-[16px] sm:text-[17px]
              text-[#666666]
              leading-[1.8]
            "
          >

            Connect customer actions with their marketing
            sources to understand which campaigns contribute
            to meaningful business opportunities.

          </p>

        </motion.div>

      </div>
    </section>
  );
};

export default WebAnalyticsConsole;
