
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const smoothEase = [0.22, 1, 0.36, 1];

const analyticsHighlights = [
  {
    label: "GA4 & Tag Manager Setup",
    fromX: -36,
  },
  {
    label: "Call & Form Attribution",
    fromX: 36,
  },
  {
    label: "Custom ROI Dashboards",
    fromX: -36,
  },
  {
    label: "Conversion Funnel Tracking",
    fromX: 36,
  },
];

const WebAnalyticsHero = () => {
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();

  const headingFont = {
    fontFamily: '"Playfair Display", Georgia, serif',
  };

  return (
    <section
      style={{
        fontFamily: '"Inter", sans-serif',
      }}
      className="
        relative flex items-center overflow-hidden
        bg-white
        pt-[120px] sm:pt-[136px] lg:pt-[144px]
        pb-16 sm:pb-20 lg:pb-[88px]
        lg:min-h-[86vh]
        border-b border-[#E5E5E5]
      "
    >

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">

          {/* =====================================
              LEFT COLUMN — HERO CONTENT
          ===================================== */}

          <div className="lg:col-span-7 w-full min-w-0 space-y-6">

            {/* SECTION LABEL */}
            <motion.div
              initial={{
                opacity: reducedMotion ? 1 : 0,
                x: reducedMotion ? 0 : -35,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                duration: reducedMotion ? 0 : 0.7,
                ease: smoothEase,
              }}
              className="flex items-center gap-3"
            >

              <span className="w-9 h-[3px] bg-[#A3F7D2] shrink-0" />

              <p
                className="
                  text-xs sm:text-sm
                  font-semibold uppercase
                  tracking-[0.17em]
                  text-[#287A58]
                "
              >

                WEB ANALYTICS & PERFORMANCE MEASUREMENT

              </p>

            </motion.div>

            {/* MAIN HEADING */}
            <motion.h1
              style={headingFont}
              initial={{
                opacity: reducedMotion ? 1 : 0,
                y: reducedMotion ? 0 : 25,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: reducedMotion ? 0 : 0.8,
                ease: smoothEase,
              }}
              className="
                font-medium
                text-[40px]
                sm:text-[52px]
                lg:text-[58px]
                xl:text-[62px]
                leading-[1.13]
                tracking-[-0.035em]
                text-[#151515]
              "
            >

              Web Analytics &

              <span className="block mt-1 text-[#287A58]">

                Conversion Tracking.

              </span>

            </motion.h1>

            {/* HERO DESCRIPTION */}
            <motion.p
              initial={{
                opacity: reducedMotion ? 1 : 0,
                y: reducedMotion ? 0 : 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: reducedMotion ? 0 : 0.75,
                delay: reducedMotion ? 0 : 0.15,
                ease: smoothEase,
              }}
              className="
                max-w-[620px]
                text-[17px]
                sm:text-[18px]
                lg:text-[19px]
                font-normal
                text-[#626262]
                leading-[1.85]
              "
            >

              Understand where your customers come from,
              how they interact with your website, and which
              marketing channels generate valuable leads.
              Our web analytics services combine Google
              Analytics 4, conversion tracking, and custom
              performance dashboards to help you make
              informed decisions and measure the impact
              of your marketing investment.

            </motion.p>

            {/* =====================================
                WEB ANALYTICS SERVICE HIGHLIGHTS
            ===================================== */}

            <div
              className="
                grid grid-cols-1 sm:grid-cols-2
                gap-x-6 gap-y-4
                py-6
                border-y border-[#E5E5E5]
                max-w-[620px]
              "
            >

              {analyticsHighlights.map((item, idx) => (

                <motion.div
                  key={item.label}
                  initial={{
                    opacity: reducedMotion ? 1 : 0,
                    x: reducedMotion ? 0 : item.fromX,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                  }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.65,
                    delay: reducedMotion
                      ? 0
                      : 0.25 + idx * 0.07,
                    ease: smoothEase,
                  }}
                  className="flex items-start gap-3"
                >

                  <CheckCircle2
                    aria-hidden="true"
                    className="
                      w-5 h-5
                      mt-0.5 shrink-0
                      text-[#287A58]
                    "
                    strokeWidth={1.9}
                  />

                  <span
                    className="
                      text-[15px] sm:text-[16px]
                      font-medium
                      text-[#444444]
                      leading-relaxed
                    "
                  >

                    {item.label}

                  </span>

                </motion.div>

              ))}

            </div>

            {/* =====================================
                ACTION BUTTONS
            ===================================== */}

            <motion.div
              initial={{
                opacity: reducedMotion ? 1 : 0,
                y: reducedMotion ? 0 : 18,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: reducedMotion ? 0 : 0.7,
                delay: reducedMotion ? 0 : 0.4,
                ease: smoothEase,
              }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >

              {/* PRIMARY BUTTON */}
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
                  items-center justify-center
                  gap-3 px-7 py-4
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

                <span>Start Your Project</span>

                <ArrowRight
                  aria-hidden="true"
                  className="
                    w-5 h-5 shrink-0
                    transition-transform duration-300
                    group-hover:translate-x-1
                    motion-reduce:transform-none
                  "
                />

              </motion.a>

              {/* SECONDARY BUTTON */}
              <motion.button
                type="button"
                whileHover={{
                  y: reducedMotion ? 0 : -3,
                }}
                whileTap={{
                  scale: reducedMotion ? 1 : 0.98,
                }}
                onClick={() => {
                  navigate("/our-work");

                  window.scrollTo({
                    top: 0,
                    behavior: reducedMotion
                      ? "auto"
                      : "smooth",
                  });
                }}
                className="
                  group inline-flex
                  items-center justify-center
                  gap-3 px-7 py-4
                  rounded-xl
                  border border-[#DCDCDC]
                  bg-white
                  hover:bg-[#F3FCF7]
                  hover:border-[#A3F7D2]
                  text-[#252525]
                  text-sm sm:text-base
                  font-semibold
                  transition-colors duration-300
                  cursor-pointer
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[#287A58]
                  focus-visible:ring-offset-4
                "
              >

                <span>View Our Work</span>

                <ArrowRight
                  aria-hidden="true"
                  className="
                    w-4 h-4 shrink-0
                    transition-transform duration-300
                    group-hover:translate-x-1
                    motion-reduce:transform-none
                  "
                />

              </motion.button>

            </motion.div>

          </div>

          {/* =====================================
              RIGHT COLUMN — ANALYTICS IMAGE
          ===================================== */}

          <motion.div
            initial={{
              opacity: reducedMotion ? 1 : 0,
              x: reducedMotion ? 0 : 50,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: reducedMotion ? 0 : 0.85,
              delay: reducedMotion ? 0 : 0.15,
              ease: smoothEase,
            }}
            className="lg:col-span-5 w-full min-w-0"
          >

            <div className="relative max-w-[510px] mx-auto">

              {/* =====================================
                  MAIN IMAGE SHOWCASE
              ===================================== */}

              <div
                tabIndex={0}
                className="
                  group relative isolate
                  w-full
                  min-h-[420px]
                  sm:min-h-[470px]
                  lg:min-h-[510px]
                  flex flex-col justify-end
                  overflow-hidden
                  rounded-[22px]
                  bg-[#17231D]
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[#287A58]
                  focus-visible:ring-offset-4
                "
              >

                {/* NEW WEB ANALYTICS IMAGE */}
                <img
                  src="https://images.pexels.com/photos/12969403/pexels-photo-12969403.jpeg?auto=compress&cs=tinysrgb&w=1400"
                  alt="Laptop displaying website analytics, performance graphs, and real-time data reporting"
                  loading="eager"
                  fetchPriority="high"
                  referrerPolicy="no-referrer"
                  className="
                    absolute inset-0
                    w-full h-full
                    object-cover object-center
                    transition-transform duration-700
                    ease-out
                    group-hover:scale-105
                    motion-reduce:transition-none
                    motion-reduce:transform-none
                  "
                />

                {/* IMAGE GRADIENT */}
                <div
                  aria-hidden="true"
                  className="
                    absolute inset-0
                    bg-gradient-to-t
                    from-[#101914]/90
                    via-[#101914]/5
                    to-transparent
                    pointer-events-none
                  "
                />

                {/* =====================================
                    BOTTOM IMAGE CONTENT
                ===================================== */}

                <div
                  className="
                    relative z-10
                    mt-auto
                    px-6 pt-16 pb-7
                    sm:px-8 sm:pt-20 sm:pb-8
                    bg-gradient-to-t
                    from-[#101914]/95
                    via-[#101914]/75
                    to-transparent
                  "
                >

                  {/* CATEGORY — ALWAYS VISIBLE */}
                  <p
                    className="
                      mb-3
                      text-[#A3F7D2]
                      text-xs sm:text-sm
                      font-semibold uppercase
                      tracking-[0.16em]
                    "
                  >

                    WEB ANALYTICS / 01

                  </p>

                  {/* TITLE — ALWAYS VISIBLE */}
                  <h2
                    style={headingFont}
                    className="
                      font-medium
                      text-[29px]
                      sm:text-[34px]
                      lg:text-[36px]
                      xl:text-[38px]
                      text-white
                      leading-[1.2]
                      tracking-tight
                    "
                  >

                    Turn Website Data Into Better Business Decisions.

                  </h2>

                  {/* =====================================
                      SMOOTH HOVER DESCRIPTION
                  ===================================== */}

                  <div
                    className="
                      grid grid-rows-[1fr]
                      opacity-100

                      lg:[@media(hover:hover)]:grid-rows-[0fr]
                      lg:[@media(hover:hover)]:opacity-0

                      lg:[@media(hover:hover)]:group-hover:grid-rows-[1fr]
                      lg:[@media(hover:hover)]:group-hover:opacity-100

                      lg:group-focus-within:grid-rows-[1fr]
                      lg:group-focus-within:opacity-100

                      transition-[grid-template-rows,opacity]
                      duration-500 ease-out
                      motion-reduce:transition-none
                    "
                  >

                    <div className="min-h-0 overflow-hidden">

                      <div className="pt-4">

                        <p
                          className="
                            text-[15px]
                            sm:text-[16px]
                            text-white/90
                            leading-[1.75]
                          "
                        >

                          Track meaningful customer actions,
                          identify your strongest marketing
                          channels, and understand what drives
                          conversions with clear, actionable
                          performance insights.

                        </p>

                        {/* MINT ACCENT LINE */}
                        <div
                          aria-hidden="true"
                          className="
                            mt-5
                            w-12 h-[2px]
                            bg-[#A3F7D2]
                            group-hover:w-20
                            transition-all duration-500
                            motion-reduce:transition-none
                          "
                        />

                      </div>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default WebAnalyticsHero;
