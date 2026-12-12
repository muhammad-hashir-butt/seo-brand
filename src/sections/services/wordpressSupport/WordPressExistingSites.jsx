import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Globe,
  ArrowRight,
  Activity,
  ShieldCheck,
  Search,
} from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const slides = [
  {
    id: 1,
    tag: "SPEED & CORE WEB VITALS",
    title: "Bloated Legacy Site Rescued (4.6s → 0.8s)",
    summary:
      "Cleaned unused theme scripts, optimized database queries, and configured page caching without changing the existing website design.",
    domain: "apexcare-client.com",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=85",
    alt: "Analytics dashboard showing website performance metrics and charts",
    icon: Activity,
    category: "WEBSITE PERFORMANCE",
  },
  {
    id: 2,
    tag: "SECURITY & PLUGIN RECOVERY",
    title: "24 Outdated Plugins Safely Updated & Hardened",
    summary:
      "Tested every update in staging, patched security gaps, and enabled automated daily cloud backups to improve website protection.",
    domain: "summithealth-wp.org",
    image:
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1400&q=85",
    alt: "Digital security concept representing website protection and cybersecurity",
    icon: ShieldCheck,
    category: "WEBSITE SECURITY",
  },
  {
    id: 3,
    tag: "TECHNICAL SEO & REDIRECTS",
    title: "180+ Crawl Errors & Broken URLs Repaired",
    summary:
      "Fixed broken permalink redirects, duplicate indexing, and structured schema on an agency-inherited WordPress website.",
    domain: "northstarlaw-wp.com",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=85",
    alt: "Team reviewing website SEO data and technical analysis on a screen",
    icon: Search,
    category: "TECHNICAL SEO",
  },
];

const WordPressExistingSites = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [direction, setDirection] = useState(1);

  const current = slides[activeSlide];
  const CurrentIcon = current.icon;

  const handlePrev = () => {
    setDirection(-1);
    setActiveSlide((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setDirection(1);
    setActiveSlide((prev) =>
      prev === slides.length - 1 ? 0 : prev + 1
    );
  };

  const handleDot = (idx) => {
    if (idx === activeSlide) return;
    setDirection(idx > activeSlide ? 1 : -1);
    setActiveSlide(idx);
  };

  return (
    <section
      id="existing-sites"
      style={{
        paddingTop: "96px",
        paddingBottom: "100px",
      }}
      className="relative overflow-hidden bg-white border-b border-[#e5e5e5]"
    >
      {/* SUBTLE MINT BACKGROUND EFFECT */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-[480px] h-[480px] rounded-full bg-[#A3F7D2]/15 blur-[120px] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* SECTION INTRODUCTION */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: smoothEase }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end mb-12 lg:mb-16"
        >
          {/* LEFT HEADING */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-5">
              <span className="w-9 h-[3px] bg-[#A3F7D2]" />
              <p className="text-sm font-bold uppercase tracking-[0.17em] text-[#287A58]">
                SUPPORT FOR EXISTING WEBSITES
              </p>
            </div>

            <h2 className="font-serif text-[39px] sm:text-[49px] lg:text-[58px] font-medium leading-[1.12] tracking-[-0.035em] text-[#151515]">
              Already Have a WordPress Website?
              <span className="block mt-2 text-[#287A58]">
                We Can Help.
              </span>
            </h2>
          </div>

          {/* RIGHT DESCRIPTION */}
          <div className="lg:col-span-5">
            <p className="text-[17px] sm:text-[18px] text-[#555555] leading-[1.85]">
              You do not need a brand-new website to work with us.
              We step directly into your existing WordPress website,
              resolve technical issues, perform safe updates, and
              help keep everything running smoothly.
            </p>

            <p className="mt-3 text-[15px] sm:text-[16px] text-[#777777] leading-[1.8]">
              Whether your website was built by another agency,
              freelancer, or internal team, we begin by identifying
              the technical and SEO improvements it needs.
            </p>
          </div>
        </motion.div>

        {/* CASE STUDY SHOWCASE */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: smoothEase }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center"
        >
          {/* LEFT: PROJECT IMAGE */}
          <div className="lg:col-span-7">
            <div className="relative group overflow-hidden rounded-2xl bg-[#F0FAF5] h-[300px] sm:h-[390px] lg:h-[465px] shadow-[0_15px_45px_rgba(0,0,0,0.08)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{
                    opacity: 0,
                    x: direction > 0 ? 55 : -55,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                  }}
                  exit={{
                    opacity: 0,
                    x: direction > 0 ? -55 : 55,
                  }}
                  transition={{
                    duration: 0.45,
                    ease: smoothEase,
                  }}
                  className="absolute inset-0"
                >
                  {/* PROJECT IMAGE */}
                  <img
                    src={current.image}
                    alt={current.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* IMAGE OVERLAY */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101814]/75 via-transparent to-[#101814]/10" />

                  {/* TOP CATEGORY */}
                  <div className="absolute top-5 left-5 right-5 flex items-center justify-between gap-3">
                    <span className="px-4 py-2.5 rounded-lg bg-white/95 backdrop-blur-sm text-[#151515] text-[10px] sm:text-xs font-bold tracking-wider">
                      {current.category}
                    </span>

                    <span className="w-12 h-12 rounded-full bg-[#A3F7D2] flex items-center justify-center shadow-lg">
                      <CurrentIcon className="w-5 h-5 text-[#151515]" />
                    </span>
                  </div>

                  {/* BOTTOM IMAGE LABEL */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                    <p className="text-[#A3F7D2] text-xs sm:text-sm font-bold tracking-[0.18em]">
                      WORDPRESS PROJECT / 0{current.id}
                    </p>

                    <h3 className="mt-2 text-2xl sm:text-3xl lg:text-[36px] font-semibold text-white leading-tight">
                      {current.category === "WEBSITE PERFORMANCE"
                        ? "Faster Website Performance"
                        : current.category === "WEBSITE SECURITY"
                        ? "Stronger Website Protection"
                        : "Better Technical SEO Health"}
                    </h3>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* RIGHT: PROJECT DETAILS */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{
                  opacity: 0,
                  x: direction > 0 ? 35 : -35,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                exit={{
                  opacity: 0,
                  x: direction > 0 ? -35 : 35,
                }}
                transition={{
                  duration: 0.4,
                  ease: smoothEase,
                }}
                className="w-full"
              >
                {/* PROJECT NUMBER AND TAG */}
                <div className="flex items-center justify-between gap-4 mb-7">
                  <span className="inline-flex items-center px-4 py-2 rounded-full bg-[#EAFBF3] text-[#287A58] text-xs sm:text-sm font-bold tracking-wider">
                    {current.tag}
                  </span>

                  <span className="text-3xl font-serif text-[#C7E9D9] font-semibold">
                    0{current.id}/03
                  </span>
                </div>

                {/* PROJECT TITLE */}
                <h3 className="font-serif text-[32px] sm:text-[40px] lg:text-[43px] font-medium text-[#151515] leading-[1.2] tracking-[-0.025em]">
                  {current.title}
                </h3>

                {/* MINT ACCENT */}
                <div className="w-16 h-[3px] bg-[#A3F7D2] mt-6 mb-6" />

                {/* PROJECT DESCRIPTION */}
                <p className="text-[16px] sm:text-[18px] text-[#666666] leading-[1.85]">
                  {current.summary}
                </p>

                {/* WEBSITE DOMAIN */}
                <div className="mt-8 p-4 sm:p-5 rounded-xl bg-[#F5FBF8] border border-[#E0F0E7]">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-lg bg-[#A3F7D2] flex items-center justify-center shrink-0">
                      <Globe className="w-5 h-5 text-[#151515]" />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#287A58]">
                        PROJECT WEBSITE
                      </p>

                      <p className="mt-1 text-sm sm:text-base font-semibold text-[#252525] break-all">
                        {current.domain}
                      </p>
                    </div>
                  </div>
                </div>

                {/* SLIDER NAVIGATION */}
                <div className="flex items-center justify-between mt-8 gap-4">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous project"
                      className="w-12 h-12 rounded-full border border-[#DCE9E1] bg-white hover:bg-[#A3F7D2] hover:border-[#A3F7D2] text-[#151515] flex items-center justify-center transition-all duration-300 cursor-pointer active:scale-95"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>

                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next project"
                      className="w-12 h-12 rounded-full bg-[#A3F7D2] hover:bg-[#82E8BC] text-[#151515] flex items-center justify-center transition-all duration-300 cursor-pointer active:scale-95"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>

                  {/* PAGINATION */}
                  <div className="flex items-center gap-2.5">
                    {slides.map((slide, idx) => (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => handleDot(idx)}
                        aria-label={`View project ${idx + 1}`}
                        aria-current={idx === activeSlide ? "true" : undefined}
                        className={`
                          h-2.5 rounded-full cursor-pointer
                          transition-all duration-300
                          ${
                            idx === activeSlide
                              ? "w-9 bg-[#65C99F]"
                              : "w-2.5 bg-[#D9E5DE] hover:bg-[#A3F7D2]"
                          }
                        `}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* BOTTOM CTA */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: smoothEase }}
          className="mt-14 lg:mt-16 pt-8 border-t border-[#E5E5E5] flex flex-col sm:flex-row sm:items-center justify-between gap-5"
        >
          <div>
            <h3 className="font-serif text-[25px] sm:text-[30px] font-medium text-[#151515]">
              Your Existing Website Deserves Better Care.
            </h3>

            <p className="mt-2 text-[15px] sm:text-[17px] text-[#666666] leading-relaxed">
              Let's identify what needs fixing and make a plan for improvement.
            </p>
          </div>

          <a
            href="#contact"
            className="shrink-0 inline-flex items-center justify-center gap-3 px-7 py-4 rounded-lg bg-[#A3F7D2] hover:bg-[#82E8BC] text-[#151515] text-sm sm:text-base font-semibold transition-colors duration-200 group"
          >
            Request an Existing Site Audit

            <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default WordPressExistingSites;