
import React, { useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const techSlides = [
  {
    id: 1,
    tag: "CRAWLABILITY & STRUCTURED DATA",
    title: "Make Your Website Easier to Discover.",
    description:
      "We improve XML sitemaps, resolve duplicate URLs, correct canonical tags, and implement structured data to help search engines discover and understand your important website pages.",
    image:
      "https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 2,
    tag: "SPEED & CORE WEB VITALS",
    title: "Create a Faster Browsing Experience.",
    description:
      "We optimize images, reduce unnecessary scripts, improve loading times, and address layout stability issues to deliver a smoother experience across mobile and desktop devices.",
    image:
      "https://images.pexels.com/photos/3861972/pexels-photo-3861972.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 3,
    tag: "WEBSITE ARCHITECTURE",
    title: "Build a Clearer Website Structure.",
    description:
      "We strengthen internal linking, improve URL structures, and resolve unnecessary redirect chains to make your website easier to navigate for visitors and search engines.",
    image:
      "https://images.pexels.com/photos/1181271/pexels-photo-1181271.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
];

const TechnicalSeoFoundation = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [direction, setDirection] = useState(1);

  const reducedMotion = useReducedMotion();

  const handlePrev = () => {
    setDirection(-1);

    setActiveSlide((prev) =>
      prev === 0 ? techSlides.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setDirection(1);

    setActiveSlide((prev) =>
      prev === techSlides.length - 1 ? 0 : prev + 1
    );
  };

  const handleDot = (idx) => {
    if (idx === activeSlide) return;

    setDirection(idx > activeSlide ? 1 : -1);
    setActiveSlide(idx);
  };

  const current = techSlides[activeSlide];

  return (
    <section
      id="technical-seo-foundation"
      className="
        relative overflow-hidden
        bg-white
        py-20 sm:py-24 lg:py-28
        border-b border-[#E5E5E5]
      "
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* =====================================
              LEFT COLUMN: EDITORIAL CONTENT
          ===================================== */}

          <motion.div
            initial={{
              opacity: reducedMotion ? 1 : 0,
              x: reducedMotion ? 0 : -40,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: reducedMotion ? 0 : 0.7,
              ease: smoothEase,
            }}
            className="lg:col-span-5 w-full min-w-0"
          >

            {/* SECTION LABEL */}
            <div className="flex items-center gap-3 mb-6">

              <span className="w-9 h-[3px] bg-[#A3F7D2] shrink-0" />

              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.17em] text-[#287A58]">

                TECHNICAL SEO SERVICES

              </p>

            </div>

            {/* MAIN HEADING */}
            <h2
              className="
                font-serif font-medium
                text-[38px]
                sm:text-[48px]
                lg:text-[52px]
                xl:text-[56px]
                leading-[1.15]
                tracking-[-0.035em]
                text-[#151515]
              "
            >

              Give Your Website a

              <span className="block mt-1 text-[#287A58]">

                Stronger Technical Foundation.

              </span>

            </h2>

            {/* PRIMARY DESCRIPTION */}
            <p
              className="
                mt-6
                text-[17px]
                sm:text-[18px]
                lg:text-[19px]
                text-[#555555]
                leading-[1.85]
              "
            >

              A well-designed website can still struggle to
              perform in search results when technical issues
              exist. Slow loading pages, broken links, indexing
              errors, and poor website structure can make it
              difficult for both customers and search engines
              to access your content.

            </p>

            {/* SECONDARY DESCRIPTION */}
            <p
              className="
                mt-5
                text-[16px]
                sm:text-[17px]
                lg:text-[18px]
                text-[#666666]
                leading-[1.85]
              "
            >

              Our technical SEO services identify these
              underlying problems and prioritize improvements
              according to your website's condition and
              business goals. We focus on creating a faster,
              healthier, and more accessible website that
              supports long-term search performance.

            </p>

            {/* SIMPLE EDITORIAL HIGHLIGHT */}
            <div className="mt-7 pl-5 border-l-[3px] border-[#A3F7D2]">

              <p className="font-serif font-medium text-[22px] sm:text-[25px] text-[#151515] leading-[1.4]">

                Better for search engines.

                <span className="block text-[#287A58]">

                  Better for your customers.

                </span>

              </p>

            </div>

          </motion.div>

          {/* =====================================
              RIGHT COLUMN: TECHNICAL SEO SLIDER
          ===================================== */}

          <motion.div
            initial={{
              opacity: reducedMotion ? 1 : 0,
              x: reducedMotion ? 0 : 40,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.15,
            }}
            transition={{
              duration: reducedMotion ? 0 : 0.75,
              ease: smoothEase,
            }}
            className="lg:col-span-7 w-full min-w-0"
          >

            {/* SLIDER HEADER */}
            <div className="flex items-center justify-between gap-4 mb-5">

              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] text-[#287A58]">

                EXPLORE OUR APPROACH

              </p>

              <span className="text-sm font-medium text-[#777777] tabular-nums shrink-0">

                {String(activeSlide + 1).padStart(2, "0")}
                {" / "}
                {String(techSlides.length).padStart(2, "0")}

              </span>

            </div>

            {/* =====================================
                IMAGE AND CONTENT SHOWCASE
            ===================================== */}

            <div className="relative overflow-hidden">

              <AnimatePresence
                mode="wait"
                initial={false}
                custom={direction}
              >

                <motion.div
                  key={current.id}
                  custom={direction}
                  variants={{
                    enter: (dir) => ({
                      opacity: reducedMotion ? 1 : 0,
                      x: reducedMotion ? 0 : dir * 35,
                    }),
                    center: {
                      opacity: 1,
                      x: 0,
                    },
                    exit: (dir) => ({
                      opacity: 0,
                      x: reducedMotion ? 0 : dir * -35,
                    }),
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    duration: reducedMotion ? 0 : 0.35,
                    ease: smoothEase,
                  }}
                >

                  {/* CLEAN IMAGE — NO FLOATING BADGES */}
                  <div
                    className="
                      group relative
                      w-full
                      h-[260px]
                      sm:h-[340px]
                      lg:h-[380px]
                      xl:h-[400px]
                      rounded-[20px]
                      overflow-hidden
                      bg-[#F2F5F3]
                    "
                  >

                    <img
                      src={current.image}
                      alt={current.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="
                        w-full h-full
                        object-cover object-center
                        transition-transform duration-700
                        ease-out
                        group-hover:scale-105
                        motion-reduce:transform-none
                        motion-reduce:transition-none
                      "
                    />

                  </div>

                  {/* =====================================
                      SLIDE CONTENT
                      DIRECTLY ON WHITE BACKGROUND
                  ===================================== */}

                  <div
                    className="
                      pt-6 sm:pt-7
                      min-h-[210px]
                      sm:min-h-[190px]
                      lg:min-h-[230px]
                      xl:min-h-[200px]
                    "
                  >

                    {/* CATEGORY */}
                    <div className="flex items-center gap-3">

                      <span className="w-7 h-[2px] bg-[#A3F7D2] shrink-0" />

                      <p
                        className="
                          text-xs sm:text-sm
                          font-semibold uppercase
                          tracking-[0.13em]
                          text-[#287A58]
                        "
                      >

                        {current.tag}

                      </p>

                    </div>

                    {/* SLIDE HEADING */}
                    <h3
                      className="
                        mt-3
                        font-serif font-medium
                        text-[27px]
                        sm:text-[32px]
                        lg:text-[34px]
                        xl:text-[36px]
                        text-[#151515]
                        leading-[1.25]
                        tracking-tight
                      "
                    >

                      {current.title}

                    </h3>

                    {/* SLIDE DESCRIPTION */}
                    <p
                      className="
                        mt-4
                        text-[16px]
                        sm:text-[17px]
                        text-[#666666]
                        leading-[1.85]
                      "
                    >

                      {current.description}

                    </p>

                  </div>

                </motion.div>

              </AnimatePresence>

            </div>

            {/* =====================================
                SLIDER NAVIGATION
            ===================================== */}

            <div
              className="
                mt-5 pt-5
                border-t border-[#E5E5E5]
                flex items-center
                justify-between gap-4
              "
            >

              {/* PAGINATION DOTS */}
              <div className="flex items-center gap-2">

                {techSlides.map((slide, idx) => {

                  const isActive = idx === activeSlide;

                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => handleDot(idx)}
                      aria-label={`View slide ${idx + 1}`}
                      aria-current={
                        isActive ? "true" : undefined
                      }
                      className="
                        h-8 px-1
                        flex items-center justify-center
                        cursor-pointer
                        focus-visible:outline-none
                        focus-visible:ring-2
                        focus-visible:ring-[#287A58]
                        rounded
                      "
                    >

                      <span
                        className={`
                          block h-2 rounded-full
                          transition-all duration-300
                          ${
                            isActive
                              ? "w-9 bg-[#287A58]"
                              : "w-2 bg-[#D5D5D5] hover:bg-[#A3F7D2]"
                          }
                        `}
                      />

                    </button>
                  );
                })}

              </div>

              {/* PREVIOUS / NEXT ARROWS */}
              <div className="flex items-center gap-3">

                {/* PREVIOUS BUTTON */}
                <motion.button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous technical slide"
                  whileTap={{
                    scale: reducedMotion ? 1 : 0.95,
                  }}
                  className="
                    w-12 h-12
                    rounded-full
                    border border-[#E5E5E5]
                    bg-white
                    text-[#287A58]
                    hover:bg-[#E9FBF3]
                    hover:border-[#A3F7D2]
                    flex items-center justify-center
                    transition-colors duration-300
                    cursor-pointer
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-[#287A58]
                  "
                >

                  <ChevronLeft
                    className="w-5 h-5"
                    strokeWidth={1.8}
                  />

                </motion.button>

                {/* NEXT BUTTON */}
                <motion.button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next technical slide"
                  whileTap={{
                    scale: reducedMotion ? 1 : 0.95,
                  }}
                  className="
                    w-12 h-12
                    rounded-full
                    border border-[#A3F7D2]
                    bg-[#A3F7D2]
                    text-[#151515]
                    hover:bg-[#82E8BC]
                    hover:border-[#82E8BC]
                    flex items-center justify-center
                    transition-colors duration-300
                    cursor-pointer
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-[#287A58]
                  "
                >

                  <ChevronRight
                    className="w-5 h-5"
                    strokeWidth={1.8}
                  />

                </motion.button>

              </div>

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default TechnicalSeoFoundation;
