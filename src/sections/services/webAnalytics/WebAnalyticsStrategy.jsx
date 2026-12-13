
import React, { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Check,
  Pause,
  Play,
} from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const headingFont = {
  fontFamily: '"Playfair Display", Georgia, serif',
};

const slides = [
  {
    image:
      "https://images.pexels.com/photos/7947954/pexels-photo-7947954.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Digital display showing multiple performance graphs and analytics charts",
    label: "PERFORMANCE DASHBOARDS",
    title: "Understand Your Website Performance.",
    description:
      "Monitor important website metrics, traffic patterns, and customer engagement through clear and accessible reporting.",
  },
  {
    image:
      "https://images.pexels.com/photos/6476250/pexels-photo-6476250.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Digital marketing analytics and audience data displayed on a tablet",
    label: "TRAFFIC & CAMPAIGN ATTRIBUTION",
    title: "Discover Where Your Customers Come From.",
    description:
      "Understand which marketing channels contribute to website visits, customer enquiries, and valuable business opportunities.",
  },
  {
    image:
      "https://images.pexels.com/photos/20142114/pexels-photo-20142114.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Business performance analysis using a digital tablet and financial reports",
    label: "CONVERSION & GROWTH REPORTING",
    title: "Measure What Matters to Your Business.",
    description:
      "Connect customer actions with meaningful business goals and identify opportunities to improve your marketing performance.",
  },
];

const analyticsBenefits = [
  "Understand your website traffic and customer behavior",
  "Identify which marketing channels generate leads",
  "Measure conversions and campaign performance",
  "Make informed decisions using reliable analytics",
];

const WebAnalyticsStrategy = () => {
  const [current, setCurrent] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const reducedMotion = useReducedMotion();
  const activeSlide = slides[current];

  const isPlaying =
    autoPlay && !hovered && !focused && !reducedMotion;

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent(
      (prev) => (prev - 1 + slides.length) % slides.length
    );
  };

  useEffect(() => {
    if (!isPlaying) return;

    const timer = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4500);

    return () => clearTimeout(timer);
  }, [current, isPlaying]);

  return (
    <section
      id="web-analytics-strategy"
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
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 xl:gap-16 items-center">

          {/* LEFT SIDE — EDITORIAL CONTENT */}

          <motion.div
            initial={
              reducedMotion
                ? false
                : { opacity: 0, x: -35 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: reducedMotion ? 0 : 0.7,
              ease: smoothEase,
            }}
            className="lg:col-span-5 min-w-0"
          >

            {/* SECTION LABEL */}

            <div className="flex items-center gap-3 mb-6">
              <span className="w-9 h-[3px] bg-[#A3F7D2] shrink-0" />

              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.17em] text-[#287A58]">
                WEB ANALYTICS SERVICES
              </p>
            </div>

            {/* MAIN HEADING */}

            <h2
              style={headingFont}
              className="
                font-medium
                text-[38px]
                sm:text-[48px]
                lg:text-[52px]
                xl:text-[56px]
                leading-[1.15]
                tracking-[-0.035em]
                text-[#151515]
              "
            >
              Turn Website Activity

              <span className="block mt-1 text-[#287A58]">
                Into Meaningful Business Insights.
              </span>
            </h2>

            {/* PRIMARY DESCRIPTION */}

            <p className="mt-6 text-[17px] sm:text-[18px] lg:text-[19px] text-[#555555] leading-[1.85]">
              Understanding your website goes beyond knowing
              how many people visit it. You need to know where
              your visitors come from, what they are looking for,
              how they interact with your content, and which
              actions contribute to your business goals.
            </p>

            {/* SECONDARY DESCRIPTION */}

            <p className="mt-4 text-[16px] sm:text-[17px] text-[#666666] leading-[1.85]">
              Our web analytics specialists use Google Analytics 4,
              Google Tag Manager, and advanced reporting tools
              to transform website activity into meaningful
              insights. We help you identify performance gaps,
              understand customer behavior, and evaluate your
              marketing investment.
            </p>

            {/* BUSINESS BENEFITS */}

            <ul className="mt-7 space-y-4">

              {analyticsBenefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-3"
                >
                  <Check
                    aria-hidden="true"
                    strokeWidth={2}
                    className="w-5 h-5 mt-0.5 shrink-0 text-[#287A58]"
                  />

                  <span className="text-[15px] sm:text-[16px] text-[#444444] leading-[1.7]">
                    {benefit}
                  </span>
                </li>
              ))}

            </ul>

            {/* TOOLS & TECHNOLOGIES */}

            <div className="mt-7 pt-6 border-t border-[#E5E5E5]">

              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#287A58]">
                TOOLS & TECHNOLOGIES
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-3">

                {[
                  "Google Analytics 4",
                  "Tag Manager",
                  "Conversion Tracking",
                ].map((item, index) => (

                  <React.Fragment key={item}>

                    <span className="text-[14px] sm:text-[15px] font-medium text-[#555555]">
                      {item}
                    </span>

                    {index !== 2 && (
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-[#65C99F]"
                      />
                    )}

                  </React.Fragment>

                ))}

              </div>
            </div>

          </motion.div>

          {/* RIGHT SIDE — LAPTOP IMAGE SLIDER */}

          <motion.div
            initial={
              reducedMotion
                ? false
                : { opacity: 0, x: 35 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: reducedMotion ? 0 : 0.8,
              ease: smoothEase,
            }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocusCapture={() => setFocused(true)}
            onBlurCapture={(event) => {
              if (
                !event.currentTarget.contains(
                  event.relatedTarget
                )
              ) {
                setFocused(false);
              }
            }}
            role="region"
            aria-roledescription="carousel"
            aria-label="Web analytics reporting examples"
            className="lg:col-span-7 relative w-full min-w-0"
          >

            {/* SLIDER TOP LABEL */}

            <div className="flex items-center justify-between gap-4 mb-7">

              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] text-[#287A58]">
                ANALYTICS IN ACTION
              </p>

              <span className="text-sm font-medium text-[#777777] tabular-nums shrink-0">
                {String(current + 1).padStart(2, "0")}
                {" / "}
                {String(slides.length).padStart(2, "0")}
              </span>

            </div>

            {/* SILVER LAPTOP MOCKUP */}

            <div className="relative w-full mx-auto max-w-[700px]">

              {/* LAPTOP SCREEN OUTER FRAME */}

              <div
                className="
                  relative mx-auto
                  w-[94%]
                  rounded-t-[15px]
                  sm:rounded-t-[22px]
                  bg-[#202522]
                  border border-[#363C38]
                  px-2 pb-2 pt-3
                  sm:px-3 sm:pb-3 sm:pt-5
                  shadow-[0_12px_35px_rgba(0,0,0,0.10)]
                "
              >

                {/* WEBCAM */}

                <span
                  aria-hidden="true"
                  className="
                    absolute top-1 sm:top-2 left-1/2
                    -translate-x-1/2
                    w-[5px] h-[5px]
                    rounded-full bg-[#626B65]
                  "
                />

                {/* LAPTOP DISPLAY — 16:10 RATIO */}

                <div
                  className="
                    relative
                    w-full aspect-[16/10]
                    overflow-hidden
                    rounded-[4px]
                    bg-[#E9EEEB]
                  "
                >

                  <AnimatePresence initial={false} mode="sync">

                    <motion.img
                      key={activeSlide.image}
                      src={activeSlide.image}
                      alt={activeSlide.alt}
                      initial={{
                        opacity: reducedMotion ? 1 : 0,
                        scale: reducedMotion ? 1 : 1.03,
                      }}
                      animate={{
                        opacity: 1,
                        scale: 1,
                      }}
                      exit={{ opacity: 0 }}
                      transition={{
                        duration: reducedMotion ? 0 : 0.65,
                        ease: smoothEase,
                      }}
                      loading="lazy"
                      draggable={false}
                      referrerPolicy="no-referrer"
                      className="
                        absolute inset-0
                        w-full h-full
                        object-cover object-center
                      "
                    />

                  </AnimatePresence>

                </div>

              </div>

              {/* LAPTOP KEYBOARD EDGE */}

              <div
                aria-hidden="true"
                className="relative w-full h-[10px] sm:h-[13px] rounded-t-sm"
                style={{
                  background:
                    "linear-gradient(180deg, #E5E7E6 0%, #B8BFBB 100%)",
                }}
              >

                <div
                  className="
                    absolute left-1/2 top-0
                    -translate-x-1/2
                    w-[17%]
                    h-[4px] sm:h-[5px]
                    rounded-b-md
                    bg-[#929A95]
                  "
                />

              </div>

              {/* LAPTOP BOTTOM CHASSIS */}

              <div
                aria-hidden="true"
                className="w-full h-[7px] sm:h-[9px] rounded-b-[100%]"
                style={{
                  background:
                    "linear-gradient(180deg, #A1AAA4 0%, #D4D9D6 100%)",
                }}
              />

              {/* SOFT GROUND SHADOW */}

              <div
                aria-hidden="true"
                className="
                  mx-auto mt-2
                  w-[85%] h-[10px]
                  rounded-full
                  bg-black/10 blur-md
                "
              />

            </div>

            {/* SLIDE DESCRIPTION */}

            <div
              aria-live={isPlaying ? "off" : "polite"}
              className="
                mt-8
                min-h-[200px]
                sm:min-h-[175px]
                lg:min-h-[205px]
                xl:min-h-[180px]
              "
            >

              <AnimatePresence mode="wait" initial={false}>

                <motion.div
                  key={activeSlide.label}
                  initial={{
                    opacity: reducedMotion ? 1 : 0,
                    y: reducedMotion ? 0 : 10,
                  }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{
                    opacity: 0,
                    y: reducedMotion ? 0 : -8,
                  }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.25,
                    ease: smoothEase,
                  }}
                >

                  {/* CATEGORY */}

                  <div className="flex items-center gap-3">

                    <span className="w-7 h-[2px] bg-[#A3F7D2] shrink-0" />

                    <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.13em] text-[#287A58]">
                      {activeSlide.label}
                    </p>

                  </div>

                  {/* SLIDE HEADING */}

                  <h3
                    style={headingFont}
                    className="
                      mt-3
                      font-medium
                      text-[27px]
                      sm:text-[32px]
                      lg:text-[34px]
                      leading-[1.25]
                      tracking-tight
                      text-[#151515]
                    "
                  >
                    {activeSlide.title}
                  </h3>

                  {/* SLIDE DESCRIPTION */}

                  <p className="mt-3 text-[16px] sm:text-[17px] text-[#666666] leading-[1.8]">
                    {activeSlide.description}
                  </p>

                </motion.div>

              </AnimatePresence>

            </div>

            {/* SLIDER CONTROLS */}

            <div className="mt-5 pt-5 border-t border-[#E5E5E5] flex items-center justify-between gap-4">

              {/* PAGINATION DOTS */}

              <div className="flex items-center gap-2">

                {slides.map((slide, index) => (

                  <button
                    key={slide.image}
                    type="button"
                    onClick={() => setCurrent(index)}
                    aria-label={`Show slide ${index + 1}`}
                    aria-current={
                      current === index ? "true" : undefined
                    }
                    className="
                      h-8 px-1
                      flex items-center justify-center
                      rounded
                      cursor-pointer
                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-[#287A58]
                    "
                  >

                    <span
                      className={`
                        block h-2 rounded-full
                        transition-all duration-300
                        ${
                          current === index
                            ? "w-9 bg-[#287A58]"
                            : "w-2 bg-[#D5D5D5] hover:bg-[#A3F7D2]"
                        }
                      `}
                    />

                  </button>

                ))}

              </div>

              {/* NAVIGATION BUTTONS */}

              <div className="flex items-center gap-2 sm:gap-3">

                {/* PLAY / PAUSE */}

                {!reducedMotion && (

                  <button
                    type="button"
                    onClick={() => setAutoPlay((prev) => !prev)}
                    aria-label={
                      autoPlay
                        ? "Pause slideshow"
                        : "Enable automatic slideshow"
                    }
                    className="
                      w-10 h-10
                      flex items-center justify-center
                      rounded-full
                      text-[#287A58]
                      hover:bg-[#E9FBF3]
                      transition-colors duration-300
                      cursor-pointer
                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-[#287A58]
                    "
                  >

                    {autoPlay ? (
                      <Pause size={17} strokeWidth={1.8} />
                    ) : (
                      <Play size={17} strokeWidth={1.8} />
                    )}

                  </button>

                )}

                {/* PREVIOUS BUTTON */}

                <motion.button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous analytics slide"
                  whileTap={{
                    scale: reducedMotion ? 1 : 0.95,
                  }}
                  className="
                    w-11 h-11 sm:w-12 sm:h-12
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
                  <ChevronLeft size={20} strokeWidth={1.8} />
                </motion.button>

                {/* NEXT BUTTON */}

                <motion.button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next analytics slide"
                  whileTap={{
                    scale: reducedMotion ? 1 : 0.95,
                  }}
                  className="
                    w-11 h-11 sm:w-12 sm:h-12
                    rounded-full
                    bg-[#A3F7D2]
                    border border-[#A3F7D2]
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
                  <ChevronRight size={20} strokeWidth={1.8} />
                </motion.button>

              </div>

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default WebAnalyticsStrategy;
