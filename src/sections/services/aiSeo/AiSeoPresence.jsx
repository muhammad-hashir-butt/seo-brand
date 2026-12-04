import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight, Sparkles } from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const presenceSlides = [
  {
    id: 1,
    tag: "AI Overviews & Citations",
    title: "Structured for Direct Answer Summaries",
    description:
      "Clear topical hubs and authoritative citations help Google AI Overviews and Perplexity pull your business into featured answers.",
    image:
      "https://images.pexels.com/photos/7947758/pexels-photo-7947758.jpeg?auto=compress&cs=tinysrgb&w=950",
  },
  {
    id: 2,
    tag: "Entity & Schema Signals",
    title: "Machine-Readable Authority Mapping",
    description:
      "Clean JSON-LD schema, service definitions, and brand consistency ensure search and AI engines verify who you serve.",
    image:
      "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=950",
  },
  {
    id: 3,
    tag: "Conversational Discovery",
    title: "Capture High-Intent Prompt Queries",
    description:
      "Optimized comparison pages and buyer FAQs put your company ahead when prospects ask ChatGPT who to hire.",
    image:
      "https://images.pexels.com/photos/4974915/pexels-photo-4974915.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
];

const AiSeoPresence = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [direction, setDirection] = useState(1);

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
    setDirection(idx > activeSlide ? 1 : -1);
    setActiveSlide(idx);
  };

  const current = presenceSlides[activeSlide];

  return (
    <section
      style={{ paddingTop: "92px", paddingBottom: "96px" }}
      className="relative overflow-hidden bg-[#02040A] border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* LEFT COLUMN: Editorial Copy sliding from Left */}
          <motion.div
            initial={{ opacity: 0, x: -55 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: smoothEase }}
            className="w-full space-y-5"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5285F5]">
              AI & SEO SERVICES
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-semibold leading-[1.12] tracking-[-0.03em]">
              <span className="block text-[#F5F7FA]">
                Build a Stronger Presence Across
              </span>
              <span className="block text-[#5285F5] mt-1">Search and AI</span>
            </h2>

            <p className="text-[15px] sm:text-[16px] font-normal text-[#A5ADBC] leading-[1.75]">
              Reach more potential customers through Google search, AI-powered
              answer engines, and the exact questions people ask when
              researching services. We combine technical SEO, entity-focused
              content strategy, clean site structure, and Generative Engine
              Optimization (GEO) best practices so your website becomes easier to
              discover, understand, and trust—creating a clear path from search
              to enquiry.
            </p>

            <div style={{ paddingTop: "10px" }}>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#5285F5] transition-colors group"
              >
                <span>Start Your AI & SEO Strategy</span>
                <ArrowRight className="w-4 h-4 text-blue-500 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: 3-Image Interactive Slider sliding from Right */}
          <motion.div
            initial={{ opacity: 0, x: 55 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: smoothEase }}
            className="w-full"
          >
            <div className="flex items-center gap-2 sm:gap-4">
              {/* Left Arrow */}
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous slide"
                className="w-9 h-9 rounded-full bg-[#0A101E] hover:bg-blue-600 border border-white/15 text-slate-300 hover:text-white flex items-center justify-center shrink-0 transition-colors duration-200 cursor-pointer active:scale-95"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {/* Framed Showcase Card */}
              <div className="flex-1 rounded-2xl bg-[#070B16] border border-white/15 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.75)]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, x: direction > 0 ? 40 : -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction > 0 ? -40 : 40 }}
                    transition={{ duration: 0.3, ease: smoothEase }}
                  >
                    <div
                      style={{ height: "250px" }}
                      className="relative w-full overflow-hidden bg-[#091020]"
                    >
                      <img
                        src={current.image}
                        alt={current.title}
                        referrerPolicy="no-referrer"
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#070B16] via-transparent to-transparent"
                      />

                      <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#04070F]/85 border border-white/15 backdrop-blur-md text-[11px] font-semibold text-blue-400">
                        <Sparkles className="w-3 h-3" />
                        <span>{current.tag}</span>
                      </div>
                    </div>

                    <div
                      style={{ padding: "20px 24px" }}
                      className="border-t border-white/10 bg-[#070B16]"
                    >
                      <h3 className="text-base font-semibold text-white">
                        {current.title}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-slate-400 leading-relaxed">
                        {current.description}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right Arrow */}
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next slide"
                className="w-9 h-9 rounded-full bg-[#0A101E] hover:bg-blue-600 border border-white/15 text-slate-300 hover:text-white flex items-center justify-center shrink-0 transition-colors duration-200 cursor-pointer active:scale-95"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* 3 Pagination Dots */}
            <div
              style={{ marginTop: "20px" }}
              className="flex items-center justify-center gap-2.5"
            >
              {presenceSlides.map((slide, idx) => {
                const active = idx === activeSlide;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => handleDot(idx)}
                    aria-label={`View slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                      active
                        ? "w-6 bg-blue-500"
                        : "w-2 bg-slate-600 hover:bg-slate-400"
                    }`}
                  />
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AiSeoPresence;