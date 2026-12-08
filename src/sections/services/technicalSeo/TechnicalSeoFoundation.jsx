import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Code2 } from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const techSlides = [
  {
    id: 1,
    tag: "Crawlability & Schema",
    title: "Clean Code, XML Sitemaps & JSON-LD",
    description:
      "Eliminated duplicate URLs, fixed broken canonicals, and structured schema markup so search bots index priority pages cleanly.",
    image:
      "https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?auto=compress&cs=tinysrgb&w=950",
  },
  {
    id: 2,
    tag: "Core Web Vitals",
    title: "Sub-Second Mobile & Desktop Performance",
    description:
      "Removed render-blocking scripts, optimized image delivery, and stabilized layout shifts to hit 98+ PageSpeed scores.",
    image:
      "https://images.pexels.com/photos/3861972/pexels-photo-3861972.jpeg?auto=compress&cs=tinysrgb&w=950",
  },
  {
    id: 3,
    tag: "Site Architecture",
    title: "Flat URL Structure & Redirect Hygiene",
    description:
      "Streamlined internal linking depth and cleared 301 redirect chains so link authority flows directly to commercial pages.",
    image:
      "https://images.pexels.com/photos/1181271/pexels-photo-1181271.jpeg?auto=compress&cs=tinysrgb&w=950",
  },
];

const TechnicalSeoFoundation = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [direction, setDirection] = useState(1);

  const handlePrev = () => {
    setDirection(-1);
    setActiveSlide((prev) => (prev === 0 ? techSlides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setActiveSlide((prev) => (prev === techSlides.length - 1 ? 0 : prev + 1));
  };

  const handleDot = (idx) => {
    setDirection(idx > activeSlide ? 1 : -1);
    setActiveSlide(idx);
  };

  const current = techSlides[activeSlide];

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
              TECHNICAL SEO SERVICES
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-semibold leading-[1.12] tracking-[-0.03em]">
              <span className="block text-[#F5F7FA]">
                Give Your Website a
              </span>
              <span className="block text-[#5285F5] mt-1">
                Stronger Technical Foundation
              </span>
            </h2>

            <p className="text-[15px] sm:text-[16px] font-normal text-[#A5ADBC] leading-[1.75]">
              Make your website easier to crawl, navigate, and use. RankApex
              resolves technical SEO issues that limit how search engines
              discover and index your content. We review page speed, mobile
              performance, internal links, redirects, and site structure to
              identify where improvements are needed—prioritized around your
              website’s condition and business goals so your organic rankings
              scale smoothly.
            </p>
          </motion.div>

          {/* RIGHT COLUMN: 3-Slide Technical Showcase sliding from Right */}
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
                aria-label="Previous technical slide"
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
                      style={{ height: "245px" }}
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
                        <Code2 className="w-3 h-3" />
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
                aria-label="Next technical slide"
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
              {techSlides.map((slide, idx) => {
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

export default TechnicalSeoFoundation;