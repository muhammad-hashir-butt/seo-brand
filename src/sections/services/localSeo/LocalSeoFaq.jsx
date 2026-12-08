import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const localFaqs = [
  {
    id: 1,
    num: "01",
    question: "How long does it take to rank in the Google Map Pack?",
    answer:
      "Google Business Profile optimizations, category fixes, and citation cleanups often produce ranking and call movement within 30 to 60 days. Competitive city-wide keywords compound over 3 to 6 months.",
  },
  {
    id: 2,
    num: "02",
    question: "Does Local SEO work for service-area businesses without a storefront?",
    answer:
      "Yes. Contractors, plumbers, HVAC teams, and mobile providers can rank across their target cities using verified service-area settings, localized landing pages, and regional authority signals.",
  },
  {
    id: 3,
    num: "03",
    question: "How much do Google reviews impact local search rankings?",
    answer:
      "Review count, star rating, and consistent review velocity are major Google Map Pack ranking signals—and they directly increase the percentage of searchers who choose to call you over competitors.",
  },
  {
    id: 4,
    num: "04",
    question: "Can you optimize my existing Google Business Profile?",
    answer:
      "Yes. We work directly inside your existing verified listing—updating primary and secondary categories, services, Q&A, geo-relevant photos, and weekly posts without risking suspension.",
  },
  {
    id: 5,
    num: "05",
    question: "What is the difference between Local SEO and standard organic SEO?",
    answer:
      "Local SEO targets the Google Map Pack and geo-modified searches ('near me' or city names), while standard organic SEO ranks your website pages below the map. Together they help you own page one.",
  },
  {
    id: 6,
    num: "06",
    question: "How do you track calls and leads from Local SEO?",
    answer:
      "We track Google Business Profile phone calls, direction clicks, website visits, and tracked form enquiries—giving you clear monthly proof of how many leads Local SEO generated.",
  },
];

const LocalSeoFaq = () => {
  const [openId, setOpenId] = useState(1);

  const leftCol = localFaqs.slice(0, 3);
  const rightCol = localFaqs.slice(3, 6);

  const renderItem = (faq, fromX, idx) => {
    const isOpen = openId === faq.id;

    return (
      <motion.div
        key={faq.id}
        initial={{ opacity: 0, x: fromX }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, delay: idx * 0.08, ease: smoothEase }}
        className={`border-b ${
          isOpen ? "border-blue-500/70" : "border-white/12"
        } transition-colors duration-200`}
      >
        <button
          type="button"
          onClick={() => setOpenId(isOpen ? null : faq.id)}
          style={{ paddingTop: "20px", paddingBottom: "20px" }}
          className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
        >
          <div className="flex items-baseline gap-3.5 min-w-0">
            <span
              className={`text-xs font-bold tabular-nums shrink-0 ${
                isOpen ? "text-[#5285F5]" : "text-slate-500"
              }`}
            >
              {faq.num}
            </span>
            <span
              className={`text-sm sm:text-base font-medium leading-snug transition-all duration-200 group-hover:translate-x-1 ${
                isOpen ? "text-white" : "text-slate-200 group-hover:text-white"
              }`}
            >
              {faq.question}
            </span>
          </div>

          <motion.span
            animate={{ rotate: isOpen ? 45 : 0 }}
            transition={{ duration: 0.22, ease: smoothEase }}
            className={`shrink-0 ${
              isOpen
                ? "text-[#5285F5]"
                : "text-slate-400 group-hover:text-white"
            }`}
          >
            <Plus className="w-4 h-4" />
          </motion.span>
        </button>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: smoothEase }}
              className="overflow-hidden"
            >
              <div
                style={{ paddingBottom: "20px", paddingLeft: "32px" }}
                className="text-xs sm:text-sm text-[#A5ADBC] leading-relaxed"
              >
                {faq.answer}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    );
  };

  return (
    <section
      style={{ paddingTop: "92px", paddingBottom: "96px" }}
      className="relative overflow-hidden bg-[#02040A] border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: smoothEase }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5285F5]">
            LOCAL SEO QUESTIONS
          </p>

          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[46px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#F5F7FA]">
            Frequently Asked <span className="text-[#5285F5]">Questions</span>{" "}
            About Local SEO
          </h2>

          <p className="mt-4 text-[14.5px] sm:text-[16px] font-normal text-[#A5ADBC] leading-[1.72]">
            Clear answers on Google Map Pack timelines, review growth,
            service-area targeting, and how we measure inbound local calls.
          </p>
        </motion.div>

        {/* Box-Free 2-Column Editorial Questions */}
        <div
          style={{ marginTop: "52px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-start"
        >
          <div className="w-full border-t border-white/12">
            {leftCol.map((faq, idx) => renderItem(faq, -45, idx))}
          </div>

          <div className="w-full border-t border-white/12">
            {rightCol.map((faq, idx) => renderItem(faq, 45, idx))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocalSeoFaq;