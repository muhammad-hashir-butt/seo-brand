import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Globe, ArrowRight } from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const slides = [
  {
    id: 1,
    tag: "Speed & Core Web Vitals",
    title: "Bloated Legacy Site Rescued (4.6s → 0.8s)",
    summary:
      "Cleaned unused theme scripts, optimized database queries, and configured page caching without changing the design.",
    domain: "apexcare-client.com",
    image:
      "https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
  {
    id: 2,
    tag: "Security & Plugin Recovery",
    title: "24 Outdated Plugins Safely Updated & Hardened",
    summary:
      "Tested every update in staging, patched security gaps, and enabled automated daily cloud backups.",
    domain: "summithealth-wp.org",
    image:
      "https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
  {
    id: 3,
    tag: "Technical SEO & Redirects",
    title: "180+ Crawl Errors & Broken URLs Repaired",
    summary:
      "Fixed broken permalink redirects, duplicate indexing, and structured schema on an agency-inherited WordPress site.",
    domain: "northstarlaw-wp.com",
    image:
      "https://images.pexels.com/photos/3182773/pexels-photo-3182773.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
];

const WordPressExistingSites = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [direction, setDirection] = useState(1);

  const handlePrev = () => {
    setDirection(-1);
    setActiveSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setActiveSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const handleDot = (idx) => {
    setDirection(idx > activeSlide ? 1 : -1);
    setActiveSlide(idx);
  };

  const current = slides[activeSlide];

  return (
    <section
      style={{ paddingTop: "92px", paddingBottom: "96px" }}
      className="relative overflow-hidden bg-[#02040A] border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* LEFT COLUMN: Slides cleanly from Left */}
          <motion.div
            initial={{ opacity: 0, x: -55 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: smoothEase }}
            className="w-full space-y-5"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5285F5]">
              SUPPORT FOR EXISTING WEBSITES
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-semibold leading-[1.12] tracking-[-0.03em]">
              <span className="block text-[#F5F7FA]">
                Already Have a WordPress Website?
              </span>
              <span className="block text-[#5285F5] mt-1">We Can Help.</span>
            </h2>

            <p className="text-[15px] sm:text-[16px] font-normal text-[#A5ADBC] leading-[1.75]">
              You do not need a brand-new website to work with us. We step
              directly into your existing WordPress site, resolve technical
              issues, run safe updates, and keep everything running smoothly.
            </p>

            <p className="text-[15px] sm:text-[16px] font-normal text-[#A5ADBC] leading-[1.75]">
              Whether your website was built by another agency, freelancer, or
              internal team, we start with a complete technical and SEO health
              review to pinpoint what needs attention first.
            </p>

            <div style={{ paddingTop: "8px" }}>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#5285F5] transition-colors group"
              >
                <span>Request an Existing Site Audit</span>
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
                aria-label="Previous showcase slide"
                className="w-9 h-9 rounded-full bg-[#0A101E] hover:bg-blue-600 border border-white/15 text-slate-300 hover:text-white flex items-center justify-center shrink-0 transition-colors duration-200 cursor-pointer active:scale-95"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {/* Browser-Framed Modern Image Slider */}
              <div className="flex-1 rounded-2xl bg-[#070B16] border border-white/15 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.75)]">
                {/* Browser Top Bar */}
                <div className="flex items-center justify-between px-4 py-2.5 bg-[#0C1222] border-b border-white/10">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-400 bg-[#050811] px-3 py-0.5 rounded border border-white/10">
                    <Globe className="w-3 h-3 text-blue-500" />
                    <span>{current.domain}</span>
                  </div>
                  <span className="text-[11px] font-semibold text-blue-400">
                    0{activeSlide + 1}/03
                  </span>
                </div>

                {/* Animated Slide Image + Caption */}
                <div className="overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current.id}
                      initial={{ opacity: 0, x: direction > 0 ? 40 : -40 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: direction > 0 ? -40 : 40 }}
                      transition={{ duration: 0.3, ease: smoothEase }}
                    >
                      <div style={{ height: "230px" }} className="w-full overflow-hidden bg-[#091020]">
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
                      </div>

                      <div
                        style={{ padding: "20px 24px" }}
                        className="border-t border-white/10 bg-[#070B16]"
                      >
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-400">
                          {current.tag}
                        </span>
                        <h3 className="mt-1 text-base font-semibold text-white">
                          {current.title}
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm text-slate-400 leading-relaxed">
                          {current.summary}
                        </p>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Right Arrow */}
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next showcase slide"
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
              {slides.map((slide, idx) => {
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

export default WordPressExistingSites;