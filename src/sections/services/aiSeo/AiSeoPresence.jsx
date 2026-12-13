
import React, { useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const presenceSlides = [
  {
    id: 1,
    title: "Become More Visible in AI Search Answers",
    description:
      "Clear topical content and credible sources help search platforms understand your business and identify relevant information for AI-generated answers.",
    image:
      "https://images.pexels.com/photos/7947758/pexels-photo-7947758.jpeg?auto=compress&cs=tinysrgb&w=950",
    alt: "Professional digital research and information analysis",
  },
  {
    id: 2,
    title: "Help Search Engines Understand Your Brand",
    description:
      "Structured data, consistent business information, and clearly defined services make it easier for search engines to understand your brand and expertise.",
    image:
      "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=950",
    alt: "Business professionals collaborating on a digital strategy",
  },
  {
    id: 3,
    title: "Reach Customers Through Their Questions",
    description:
      "Useful comparison pages, detailed service information, and buyer-focused FAQs help your business address the questions potential customers ask.",
    image:
      "https://images.pexels.com/photos/4974915/pexels-photo-4974915.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Professional team discussing business and digital strategy",
  },
];

const AiSeoPresence = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [direction, setDirection] = useState(1);
  const reducedMotion = useReducedMotion();

  const handlePrev = () => {
    setDirection(-1);
    setActiveSlide((prev) =>
      prev === 0 ? presenceSlides.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setDirection(1);
    setActiveSlide((prev) =>
      prev === presenceSlides.length - 1 ? 0 : prev + 1
    );
  };

  const handleDot = (idx) => {
    if (idx === activeSlide) return;

    setDirection(idx > activeSlide ? 1 : -1);
    setActiveSlide(idx);
  };

  const current = presenceSlides[activeSlide];

  return (
    <section
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28 border-b border-[#E5E5E5]"
      style={{ fontFamily: '"Inter", sans-serif' }}
    >

      {/* SUBTLE MINT BACKGROUND ACCENTS */}
      <div
        aria-hidden="true"
        className="absolute -top-32 right-[-100px] w-[450px] h-[450px] rounded-full bg-[#A3F7D2]/15 blur-[130px] pointer-events-none"
      />

      <div
        aria-hidden="true"
        className="absolute bottom-0 left-[-100px] w-[350px] h-[350px] rounded-full bg-[#A3F7D2]/10 blur-[110px] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

          {/* LEFT: EDITORIAL CONTENT */}
          <motion.div
            initial={{
              opacity: 0,
              x: reducedMotion ? 0 : -40,
            }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.7,
              ease: smoothEase,
            }}
            className="lg:col-span-5 w-full"
          >

            {/* SECTION LABEL */}
            <div className="flex items-center gap-3 mb-5">

              <span className="w-9 h-[3px] bg-[#A3F7D2]" />

              <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.17em] text-[#287A58]">
                AI & SEO SERVICES
              </p>

            </div>

            {/* MAIN HEADING */}
            <h2
              style={{
                fontFamily: '"Playfair Display", Georgia, serif',
              }}
              className="text-[36px] sm:text-[45px] lg:text-[49px] font-medium leading-[1.16] tracking-[-0.035em] text-[#151515]"
            >
              Build a Stronger Presence Across

              <span className="block text-[#287A58] mt-1">
                Search and AI.
              </span>
            </h2>

            {/* SUPPORTING TEXT */}
            <p className="mt-6 text-[15px] sm:text-[17px] font-normal text-[#555555] leading-[1.9]">
              Your potential customers are searching in more ways
              than ever. They use Google, explore AI-generated
              answers, and ask conversational platforms for
              recommendations before choosing a business.
            </p>

            <p className="mt-4 text-[15px] sm:text-[16px] text-[#666666] leading-[1.85]">
              We combine technical SEO, structured information,
              authoritative content, and Generative Engine
              Optimization to make your website easier to discover,
              understand, and trust.
            </p>

            {/* SUPPORTING HIGHLIGHT */}
            <div className="mt-7 flex items-start gap-3">

              <div className="w-9 h-9 shrink-0 rounded-full bg-[#E9FBF3] flex items-center justify-center">

                <Sparkles className="w-4 h-4 text-[#287A58]" />

              </div>

              <div>

                <h3 className="text-[15px] font-semibold text-[#151515]">
                  Built for the Changing Search Landscape
                </h3>

                <p className="mt-1 text-sm text-[#777777] leading-relaxed">
                  Traditional search visibility and AI-powered discovery,
                  working together.
                </p>

              </div>

            </div>

            {/* CTA BUTTON */}
            <motion.a
              href="#contact"
              whileHover={{
                y: reducedMotion ? 0 : -3,
              }}
              whileTap={{ scale: 0.98 }}
              className="mt-8 inline-flex items-center gap-3 px-6 py-3.5 rounded-lg bg-[#A3F7D2] hover:bg-[#82E8BC] text-[#151515] text-sm font-semibold transition-colors duration-200 group"
            >

              <span>Start Your AI & SEO Strategy</span>

              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />

            </motion.a>

          </motion.div>

          {/* RIGHT: IMAGE SLIDER */}
          <motion.div
            initial={{
              opacity: 0,
              x: reducedMotion ? 0 : 40,
            }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.75,
              ease: smoothEase,
            }}
            className="lg:col-span-7 w-full min-w-0"
          >

            {/* SLIDER HEADER */}
            <div className="flex items-center justify-between gap-4 mb-5">

              <div>

                <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#287A58]">
                  EXPLORE OUR APPROACH
                </p>

                <p className="mt-1 text-sm text-[#777777]">
                  Discover how we strengthen your search presence.
                </p>

              </div>

              <span className="text-sm font-semibold text-[#777777] tabular-nums shrink-0">
                0{activeSlide + 1} / 0{presenceSlides.length}
              </span>

            </div>

            {/* MAIN SLIDER FRAME */}
            <div className="relative rounded-2xl border border-[#E5E5E5] bg-white overflow-hidden shadow-[0_15px_45px_rgba(0,0,0,0.07)]">

              <AnimatePresence mode="wait" initial={false}>

                <motion.div
                  key={current.id}
                  initial={{
                    opacity: reducedMotion ? 1 : 0,
                    x: reducedMotion ? 0 : direction * 35,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                  }}
                  exit={{
                    opacity: 0,
                    x: reducedMotion ? 0 : direction * -25,
                  }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.4,
                    ease: smoothEase,
                  }}
                >

                  {/* CLEAN IMAGE WITHOUT FLOATING LABEL */}
                  <div className="relative h-[250px] sm:h-[340px] lg:h-[390px] overflow-hidden bg-[#F0FBF5] group">

                    <img
                      src={current.image}
                      alt={current.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />

                  </div>

                  {/* SLIDE CONTENT */}
                  <div className="p-6 sm:p-8 lg:p-9">

                    <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#287A58]">
                      SEARCH VISIBILITY / 0{current.id}
                    </p>

                    <h3
                      style={{
                        fontFamily: '"Playfair Display", Georgia, serif',
                      }}
                      className="mt-3 text-[25px] sm:text-[30px] lg:text-[34px] font-medium text-[#151515] leading-[1.25]"
                    >
                      {current.title}
                    </h3>

                    <p className="mt-3 text-[14px] sm:text-[16px] text-[#666666] leading-[1.85] max-w-2xl">
                      {current.description}
                    </p>

                    <div className="mt-6 h-[2px] w-12 bg-[#A3F7D2]" />

                  </div>

                </motion.div>

              </AnimatePresence>

            </div>

            {/* SLIDER CONTROLS */}
            <div className="mt-5 flex items-center justify-between gap-4">

              {/* PAGINATION */}
              <div className="flex items-center gap-2.5">

                {presenceSlides.map((slide, idx) => (

                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => handleDot(idx)}
                    aria-label={`View slide ${idx + 1}`}
                    aria-current={
                      idx === activeSlide ? "true" : undefined
                    }
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === activeSlide
                        ? "w-9 bg-[#287A58]"
                        : "w-2 bg-[#D5D5D5] hover:bg-[#A3F7D2]"
                    }`}
                  />

                ))}

              </div>

              {/* PREVIOUS / NEXT BUTTONS */}
              <div className="flex items-center gap-2">

                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous slide"
                  className="w-11 h-11 rounded-full border border-[#E5E5E5] bg-white text-[#287A58] hover:bg-[#A3F7D2] hover:border-[#A3F7D2] flex items-center justify-center transition-all duration-200 cursor-pointer active:scale-95"
                >

                  <ChevronLeft className="w-5 h-5" />

                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next slide"
                  className="w-11 h-11 rounded-full bg-[#A3F7D2] border border-[#A3F7D2] text-[#151515] hover:bg-[#82E8BC] hover:border-[#82E8BC] flex items-center justify-center transition-all duration-200 cursor-pointer active:scale-95"
                >

                  <ChevronRight className="w-5 h-5" />

                </button>

              </div>

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default AiSeoPresence;
