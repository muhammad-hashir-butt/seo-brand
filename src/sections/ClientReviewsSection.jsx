import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const clientStories = [
  {
    id: 1,
    quote:
      "BrightPath partnered with RankApex to overhaul our search engine optimization and drive qualified organic leads to our site. Prior to working together, we were not ranked on page one for any of our core commercial keywords. Within just a few months, we secured top positions across 25+ high-intent terms on Google and grew our inbound consultations dramatically.",
    author: "Daniel Brooks – President – BrightPath Education",
  },
  {
    id: 2,
    quote:
      "Competing in a crowded legal market through paid ads alone was draining our budget. RankApex restructured our practice-area pages, fixed years of technical SEO bloat, and built strong local authority. Today, organic search is our highest-converting source of retained clients.",
    author: "Samantha Hayes – Managing Partner – Hayes Legal Group",
  },
  {
    id: 3,
    quote:
      "Our B2B catalog had thousands of pages struggling to get indexed properly. Their technical SEO roadmap resolved crawl waste, improved Core Web Vitals, and grew our non-branded organic traffic by 210% year-over-year without relying on short-term tricks.",
    author: "Omar Khalid – Founder – Apex Industrial Supply",
  },
  {
    id: 4,
    quote:
      "RankApex brought structure and clarity to our multi-location SEO. From Google Maps optimization to AI search visibility, every clinic location now consistently appears in the top three local results and books steady new patient appointments.",
    author: "Claire Bennett – VP of Growth – MedCore Clinics",
  },
  {
    id: 5,
    quote:
      "What sets RankApex apart is complete transparency. Every monthly report connects keyword movement directly to phone calls and booked estimates. Their SEO work turned search into our most reliable long-term growth channel.",
    author: "Jason Miller – CEO – Precision Home Services",
  },
];

const ClientReviewsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) =>
      prev === 0 ? clientStories.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) =>
      prev === clientStories.length - 1 ? 0 : prev + 1
    );
  };

  const handleDotClick = (idx) => {
    setDirection(idx > activeIndex ? 1 : -1);
    setActiveIndex(idx);
  };

  const currentStory = clientStories[activeIndex];

  return (
    <section
      id="client-reviews"
      className="relative overflow-hidden bg-[#050811] py-20 lg:py-28 border-t border-white/10"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Top-Left Header Block */}
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: smoothEase }}
          className="max-w-xl"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">
            CLIENT REVIEWS
          </p>

          <h2 className="mt-2.5 text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight tracking-tight">
            What Our <span className="text-blue-500">Clients</span> Say
          </h2>

          <p
            style={{ marginTop: "16px" }}
            className="text-sm sm:text-base text-slate-300 leading-relaxed"
          >
            See what clients say about working with RankApex and our focus on
            clear communication, technical precision, and long-term organic
            results.
          </p>

          <div style={{ marginTop: "24px" }}>
            <a
              href="#testimonials"
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold uppercase tracking-wider transition-colors duration-200 group"
            >
              <span>Read More Reviews</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>
        </motion.div>

        {/* Featured Quote Card Slider with Generous Top Gap */}
        <motion.div
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: smoothEase }}
          style={{ marginTop: "48px" }}
          className="flex items-center gap-3 sm:gap-6"
        >
          {/* Left Arrow */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous client review"
            className="w-10 h-10 rounded-full flex items-center justify-center text-blue-400 hover:text-white hover:bg-blue-600/25 transition-colors shrink-0 cursor-pointer active:scale-95"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Crisp White Quote Card */}
          <div
            style={{ padding: "36px 40px" }}
            className="flex-1 rounded-3xl bg-white text-slate-800 shadow-2xl border border-white/20 overflow-hidden"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStory.id}
                initial={{ opacity: 0, x: direction > 0 ? 30 : -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction > 0 ? -30 : 30 }}
                transition={{ duration: 0.28, ease: smoothEase }}
              >
                <p className="text-sm sm:text-base italic text-slate-600 leading-relaxed">
                  {currentStory.quote}
                </p>
                <p
                  style={{ marginTop: "20px" }}
                  className="text-sm sm:text-base font-semibold text-blue-600"
                >
                  {currentStory.author}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next client review"
            className="w-10 h-10 rounded-full flex items-center justify-center text-blue-400 hover:text-white hover:bg-blue-600/25 transition-colors shrink-0 cursor-pointer active:scale-95"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </motion.div>

        {/* Pagination Dots with Clear Top Gap */}
        <div
          style={{ marginTop: "28px" }}
          className="flex items-center justify-center gap-2.5"
        >
          {clientStories.map((story, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={story.id}
                type="button"
                onClick={() => handleDotClick(idx)}
                aria-label={`View review ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "w-5 bg-blue-500"
                    : "w-2 bg-slate-600 hover:bg-slate-400"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ClientReviewsSection;