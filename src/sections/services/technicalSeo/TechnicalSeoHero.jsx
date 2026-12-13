
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const smoothEase = [0.22, 1, 0.36, 1];

const techHighlights = [
  {
    label: "Resolve Crawl and Indexing Issues",
    fromX: -36,
  },
  {
    label: "Strengthen Internal Linking",
    fromX: 36,
  },
  {
    label: "Improve Website Speed",
    fromX: -36,
  },
  {
    label: "Enhance Mobile Performance",
    fromX: 36,
  },
];

const TechnicalSeoHero = () => {
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();

  return (
    <section
      style={{
        paddingTop: "144px",
        paddingBottom: "88px",
        minHeight: "86vh",
      }}
      className="
        relative flex items-center overflow-hidden
        bg-white border-b border-[#E5E5E5]
      "
    >

      {/* SUBTLE MINT BACKGROUND ACCENT */}
      <div
        aria-hidden="true"
        className="
          absolute top-0 right-0
          w-[450px] h-[450px]
          rounded-full
          bg-[#A3F7D2]/15
          blur-[130px]
          pointer-events-none
        "
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">

          {/* =====================================
              LEFT COLUMN: HERO CONTENT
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

              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.17em] text-[#287A58]">

                TECHNICAL SEARCH ENGINE OPTIMIZATION

              </p>

            </motion.div>

            {/* MAIN HEADING */}
            <motion.h1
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
                font-serif font-medium
                text-[40px]
                sm:text-[52px]
                lg:text-[60px]
                xl:text-[62px]
                leading-[1.13]
                tracking-[-0.035em]
                text-[#151515]
              "
            >

              Technical SEO Services

              <span className="block mt-1 text-[#287A58]">

                & Website Audits.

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
                max-w-[610px]
                text-[16px]
                sm:text-[18px]
                lg:text-[19px]
                font-normal
                text-[#626262]
                leading-[1.85]
              "
            >

              Build a stronger technical foundation for your
              website. Our technical SEO services identify and
              resolve issues related to crawlability, indexing,
              page speed, Core Web Vitals, and website
              architecture, helping search engines discover
              your content and providing a better experience
              for your visitors.

            </motion.p>

            {/* =====================================
                TECHNICAL SEO HIGHLIGHTS
            ===================================== */}

            <div
              className="
                grid grid-cols-1 sm:grid-cols-2
                gap-x-6 gap-y-4
                py-6
                border-y border-[#E5E5E5]
                max-w-[610px]
              "
            >

              {techHighlights.map((item, idx) => (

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
                    delay: reducedMotion ? 0 : 0.25 + idx * 0.07,
                    ease: smoothEase,
                  }}
                  className="flex items-start gap-3"
                >

                  <CheckCircle2
                    aria-hidden="true"
                    className="w-5 h-5 mt-0.5 text-[#287A58] shrink-0"
                    strokeWidth={1.9}
                  />

                  <span
                    className="
                      text-[15px]
                      sm:text-[16px]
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

              {/* PRIMARY CTA */}
              <motion.a
                href="#contact"
                whileHover={{
                  y: reducedMotion ? 0 : -3,
                }}
                whileTap={{
                  scale: reducedMotion ? 1 : 0.98,
                }}
                className="
                  group inline-flex items-center justify-center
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
                  className="w-5 h-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                />

              </motion.a>

              {/* SECONDARY CTA */}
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
                    behavior: reducedMotion ? "auto" : "smooth",
                  });
                }}
                className="
                  group inline-flex items-center justify-center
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
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                />

              </motion.button>

            </motion.div>

          </div>

          {/* =====================================
              RIGHT COLUMN: TECHNICAL SEO SHOWCASE
          ===================================== */}

          <motion.div
            initial={{
              opacity: reducedMotion ? 1 : 0,
              x: reducedMotion ? 0 : 55,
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

            <div className="relative max-w-[500px] mx-auto">

              {/* DECORATIVE MINT ACCENT */}
              <div
                aria-hidden="true"
                className="
                  absolute -top-4 -right-4
                  w-36 h-36
                  sm:w-44 sm:h-44
                  rounded-full
                  bg-[#A3F7D2]/60
                  pointer-events-none
                "
              />

              {/* =====================================
                  MAIN IMAGE SHOWCASE
              ===================================== */}

              <div
                tabIndex={0}
                className="
                  group relative z-10 isolate
                  overflow-hidden
                  rounded-[22px]
                  h-[430px]
                  sm:h-[470px]
                  lg:h-[510px]
                  bg-[#17231D]
                  shadow-[0_18px_50px_rgba(0,0,0,0.12)]
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[#287A58]
                  focus-visible:ring-offset-4
                "
              >

                {/* NEW TECHNICAL SEO IMAGE */}
                <img
                  src="https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Developer working on programming code using a laptop and multiple computer monitors"
                  loading="eager"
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

                {/* SOFT GRADIENT FOR TEXT READABILITY */}
                <div
                  aria-hidden="true"
                  className="
                    absolute inset-0
                    bg-gradient-to-t
                    from-[#101914]/90
                    via-[#101914]/10
                    to-transparent
                    pointer-events-none
                  "
                />

                {/* =====================================
                    BOTTOM CONTENT REVEAL
                ===================================== */}

                <div
                  className="
                    absolute bottom-0 left-0 right-0 z-10
                    px-6 pt-12 pb-6
                    sm:px-8 sm:pt-16 sm:pb-8
                    bg-gradient-to-t
                    from-[#101914]/95
                    via-[#101914]/80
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

                    TECHNICAL SEO / 01

                  </p>

                  {/* TITLE — ALWAYS VISIBLE */}
                  <h2
                    className="
                      font-serif font-medium
                      text-[29px]
                      sm:text-[34px]
                      lg:text-[38px]
                      text-white
                      leading-[1.2]
                      tracking-tight
                    "
                  >

                    A Stronger Foundation for Better Search Performance.

                  </h2>

                  {/* SMOOTH DESCRIPTION REVEAL */}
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

                          Identify hidden technical issues,
                          improve website performance, and
                          create a faster, more accessible
                          experience for both search engines
                          and your customers.

                        </p>

                        {/* MINT ACCENT LINE */}
                        <div
                          aria-hidden="true"
                          className="
                            mt-5 w-12 h-[2px]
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

export default TechnicalSeoHero;
