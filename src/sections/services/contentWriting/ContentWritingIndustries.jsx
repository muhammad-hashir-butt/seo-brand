
import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Cpu,
  HeartPulse,
  ShoppingBag,
  Scale,
  Building2,
  Landmark,
  GraduationCap,
  Wrench,
  BriefcaseBusiness,
  Plane,
  Pause,
  Play,
} from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const headingFont = {
  fontFamily: '"Playfair Display", Georgia, serif',
};

const industries = [
  {
    icon: Cpu,
    name: "Technology",
    category: "SaaS & Software",
  },
  {
    icon: HeartPulse,
    name: "Healthcare",
    category: "Medical & Wellness",
  },
  {
    icon: ShoppingBag,
    name: "eCommerce",
    category: "Retail & Products",
  },
  {
    icon: Scale,
    name: "Legal",
    category: "Law & Consulting",
  },
  {
    icon: Building2,
    name: "Real Estate",
    category: "Property & Housing",
  },
  {
    icon: Landmark,
    name: "Finance",
    category: "Banking & Accounting",
  },
  {
    icon: GraduationCap,
    name: "Education",
    category: "Learning & Training",
  },
  {
    icon: Wrench,
    name: "Home Services",
    category: "Local Businesses",
  },
  {
    icon: BriefcaseBusiness,
    name: "B2B Services",
    category: "Business & Enterprise",
  },
  {
    icon: Plane,
    name: "Travel",
    category: "Tourism & Hospitality",
  },
];

const ContentWritingIndustries = () => {
  const reducedMotion = useReducedMotion();
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section
      id="content-writing-industries"
      style={{ fontFamily: '"Inter", sans-serif' }}
      className="
        relative overflow-hidden
        bg-white
        py-14 sm:py-16 lg:py-20
        border-b border-[#E5E5E5]
      "
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* =====================================
            CENTERED SECTION HEADER
        ===================================== */}

        <motion.div
          initial={
            reducedMotion
              ? false
              : { opacity: 0, y: 22 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: reducedMotion ? 0 : 0.7,
            ease: smoothEase,
          }}
          className="mx-auto max-w-[850px] text-center"
        >

          {/* SECTION LABEL */}

          <div className="flex items-center justify-center gap-3 mb-5">

            <span className="w-9 h-[3px] bg-[#A3F7D2] shrink-0" />

            <p className="
              text-xs sm:text-sm
              font-semibold uppercase
              tracking-[0.16em]
              text-[#287A58]
            ">
              INDUSTRIES WE WRITE FOR
            </p>

            <span className="w-9 h-[3px] bg-[#A3F7D2] shrink-0" />

          </div>

          {/* MAIN HEADING */}

          <h2
            style={headingFont}
            className="
              font-medium
              text-[36px]
              sm:text-[46px]
              lg:text-[54px]
              leading-[1.15]
              tracking-[-0.035em]
              text-[#151515]
            "
          >
            Expertly Written Content

            <span className="block mt-1 text-[#287A58]">
              For Your Industry.
            </span>
          </h2>

          {/* COMPACT DESCRIPTION */}

          <p className="
            mx-auto mt-5 max-w-[740px]
            text-[16px]
            sm:text-[17px]
            lg:text-[18px]
            text-[#666666]
            leading-[1.8]
          ">
            Every industry has its own audience, language,
            and challenges. We combine industry-specific
            research with purposeful writing to communicate
            your expertise, answer customer questions, and
            create content that resonates with your audience.
          </p>

        </motion.div>

        {/* =====================================
            INFINITE INDUSTRIES SLIDER
        ===================================== */}

        <motion.div
          initial={
            reducedMotion
              ? false
              : { opacity: 0, y: 20 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: reducedMotion ? 0 : 0.7,
            delay: reducedMotion ? 0 : 0.15,
            ease: smoothEase,
          }}
          className="mt-9 sm:mt-11 lg:mt-12"
        >

          <div className="
            relative
            border-y border-[#E5E5E5]
            py-5 sm:py-7
          ">

            {/* SLIDER VIEWPORT */}

            <div
              className="cw-industry-slider overflow-hidden"
              aria-label="Industries we serve"
              tabIndex={0}
            >

              {/* CONTINUOUS ANIMATED TRACK */}

              <div
                className="cw-industry-track flex w-max"
                style={{
                  animationPlayState: isPaused
                    ? "paused"
                    : undefined,
                }}
              >

                {[0, 1].map((copy) => (

                  <div
                    key={copy}
                    className="cw-industry-group flex shrink-0"
                    aria-hidden={copy === 1 ? true : undefined}
                  >

                    {industries.map((industry) => {
                      const Icon = industry.icon;

                      return (
                        <article
                          key={industry.name}
                          className="
                            group relative
                            flex flex-col items-center
                            justify-center
                            shrink-0
                            w-[175px]
                            sm:w-[200px]
                            lg:w-[225px]
                            px-5 py-5
                            text-center
                          "
                        >

                          {/* INDUSTRY ICON */}

                          <div className="
                            flex items-center justify-center
                            w-[76px] h-[76px]
                            sm:w-[84px] sm:h-[84px]
                            rounded-full
                            bg-[#F0FAF5]
                            transition-colors duration-300
                            group-hover:bg-[#A3F7D2]
                          ">

                            <Icon
                              aria-hidden="true"
                              strokeWidth={1.4}
                              className="
                                w-9 h-9
                                sm:w-10 sm:h-10
                                text-[#287A58]
                                transition-transform duration-300
                                group-hover:-translate-y-1
                                motion-reduce:transform-none
                              "
                            />

                          </div>

                          {/* INDUSTRY NAME */}

                          <h3
                            style={headingFont}
                            className="
                              mt-5
                              font-medium
                              text-[22px]
                              sm:text-[24px]
                              leading-[1.3]
                              tracking-tight
                              text-[#151515]
                              transition-colors duration-300
                              group-hover:text-[#287A58]
                            "
                          >
                            {industry.name}
                          </h3>

                          {/* INDUSTRY CATEGORY */}

                          <p className="
                            mt-2
                            text-[13px]
                            sm:text-[14px]
                            text-[#666666]
                            leading-relaxed
                          ">
                            {industry.category}
                          </p>

                          {/* SUBTLE VERTICAL SEPARATOR */}

                          <span
                            aria-hidden="true"
                            className="
                              absolute right-0
                              top-[20%] bottom-[20%]
                              w-px bg-[#E5E5E5]
                            "
                          />

                        </article>
                      );
                    })}

                  </div>

                ))}

              </div>

            </div>

            {/* =====================================
                SOFT WHITE SLIDER EDGES
            ===================================== */}

            <div
              aria-hidden="true"
              className="
                cw-industry-edge
                pointer-events-none
                absolute inset-y-0 left-0 z-10
                w-6 sm:w-12 lg:w-16
                bg-gradient-to-r
                from-white to-transparent
              "
            />

            <div
              aria-hidden="true"
              className="
                cw-industry-edge
                pointer-events-none
                absolute inset-y-0 right-0 z-10
                w-6 sm:w-12 lg:w-16
                bg-gradient-to-l
                from-white to-transparent
              "
            />

          </div>

          {/* =====================================
              BOTTOM CAPTION & SLIDER CONTROL
          ===================================== */}

          <div className="
            mt-5
            flex flex-col sm:flex-row
            items-center justify-between
            gap-4
          ">

            <p className="
              text-center sm:text-left
              text-[14px] sm:text-[15px]
              font-medium
              text-[#287A58]
              leading-relaxed
            ">
              Different Industries. Different Audiences.
              The Same Commitment to Quality.
            </p>

            {/* PLAY / PAUSE BUTTON */}

            {!reducedMotion && (
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={
                  isPaused
                    ? "Play industry slider"
                    : "Pause industry slider"
                }
                className="
                  inline-flex items-center justify-center
                  gap-2
                  text-[13px] font-medium
                  text-[#666666]
                  hover:text-[#287A58]
                  transition-colors duration-300
                  cursor-pointer
                  rounded-md
                  px-2 py-1
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[#287A58]
                "
              >

                <span className="
                  flex items-center justify-center
                  w-9 h-9
                  rounded-full
                  border border-[#E5E5E5]
                  text-[#287A58]
                  bg-white
                ">

                  {isPaused ? (
                    <Play size={15} strokeWidth={1.8} />
                  ) : (
                    <Pause size={15} strokeWidth={1.8} />
                  )}

                </span>

                {isPaused ? "Play" : "Pause"}

              </button>
            )}

          </div>

        </motion.div>

      </div>

      {/* =====================================
          SCOPED SLIDER ANIMATIONS
      ===================================== */}

      <style>{`
        @keyframes cwIndustryScroll {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }

        #content-writing-industries .cw-industry-track {
          animation: cwIndustryScroll 40s linear infinite;
          will-change: transform;
        }

        #content-writing-industries
          .cw-industry-slider:hover
          .cw-industry-track,
        #content-writing-industries
          .cw-industry-slider:focus-within
          .cw-industry-track {
          animation-play-state: paused;
        }

        #content-writing-industries
          .cw-industry-slider:focus-visible {
          outline: 2px solid #287A58;
          outline-offset: -2px;
        }

        @media (prefers-reduced-motion: reduce) {
          #content-writing-industries .cw-industry-track {
            animation: none;
            transform: none;
            will-change: auto;
          }

          #content-writing-industries .cw-industry-slider {
            overflow-x: auto;
          }

          #content-writing-industries
            .cw-industry-group[aria-hidden="true"],
          #content-writing-industries .cw-industry-edge {
            display: none;
          }
        }
      `}</style>

    </section>
  );
};

export default ContentWritingIndustries;
