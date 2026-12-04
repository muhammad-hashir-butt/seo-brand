import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, ArrowRight } from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const seoFaqs = [
  {
    id: 1,
    question: "How long does it take for SEO to improve my Google rankings?",
    answer:
      "Technical cleanup and Google Business Profile improvements often show early ranking movement within 30 to 60 days. Competitive commercial keywords typically compound into page-one positions and steady lead flow over 3 to 6 months.",
  },
  {
    id: 2,
    question: "What is included in RankApex's full-service SEO programs?",
    answer:
      "Every program covers technical crawl and Core Web Vitals optimization, buyer-intent keyword mapping, on-page service page upgrades, local/map pack optimization, white-hat link building, and monthly lead tracking.",
  },
  {
    id: 3,
    question: "Can you improve SEO on my existing website without redesigning it?",
    answer:
      "Yes. In most cases we work directly inside your existing site—fixing indexing issues, upgrading page structure, adding schema markup, and refining copy without forcing a full rebuild.",
  },
  {
    id: 4,
    question: "Can SEO help attract customers across multiple cities or service areas?",
    answer:
      "Absolutely. We build dedicated, geo-targeted service and location landing pages paired with localized citations so your business ranks across every profitable city and neighborhood you serve.",
  },
  {
    id: 5,
    question: "How is monthly SEO pricing structured?",
    answer:
      "Pricing depends on your market competition, number of target locations, and scope of content and link acquisition required. After a pre-call audit, we provide a transparent monthly plan with clear deliverables and zero long-term lock-ins.",
  },
  {
    id: 6,
    question: "Can SEO help my website generate more qualified leads and sales?",
    answer:
      "Yes. Rather than chasing generic traffic, we focus on high-intent buyer searches and conversion clarity—tracking every phone call and quote submission directly back to organic search.",
  },
  {
    id: 7,
    question: "Can SEO help my business appear in Google AI Overviews and ChatGPT?",
    answer:
      "Yes. Modern search includes AI answers. We strengthen your structured data, topical authority, and trusted third-party mentions so Google AI Overviews, ChatGPT, and Perplexity cite and recommend your brand.",
  },
  {
    id: 8,
    question: "How does Local SEO work alongside organic search rankings?",
    answer:
      "Local SEO focuses on winning the Google Map Pack with your Business Profile, citations, and reviews, while organic SEO ranks your website pages directly below it—doubling your visibility on page one.",
  },
];

const SeoFaq = () => {
  const [openId, setOpenId] = useState(1);

  const leftFaqs = seoFaqs.slice(0, 4);
  const rightFaqs = seoFaqs.slice(4, 8);

  const toggleFaq = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const renderCard = (faq, enterFromX, delayIdx) => {
    const isOpen = openId === faq.id;

    return (
      <motion.div
        key={faq.id}
        initial={{ opacity: 0, x: enterFromX }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.55,
          delay: delayIdx * 0.07,
          ease: smoothEase,
        }}
        className={`rounded-2xl border overflow-hidden transition-colors duration-250 ${
          isOpen
            ? "bg-[#081229] border-blue-500 shadow-[0_12px_35px_rgba(37,99,235,0.18)]"
            : "bg-[#060A15] border-white/12 hover:border-blue-500/45"
        }`}
      >
        <button
          type="button"
          onClick={() => toggleFaq(faq.id)}
          style={{ padding: "20px 22px" }}
          className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
        >
          <span
            className={`text-sm sm:text-[15.5px] font-medium leading-snug transition-colors ${
              isOpen ? "text-white" : "text-slate-200 group-hover:text-white"
            }`}
          >
            {faq.question}
          </span>

          <motion.span
            animate={{ rotate: isOpen ? 45 : 0 }}
            transition={{ duration: 0.22, ease: smoothEase }}
            className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
              isOpen
                ? "bg-white text-[#04070F]"
                : "bg-white/5 border border-white/10 text-blue-400 group-hover:border-blue-500/40"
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
                style={{ padding: "0 22px 20px 22px" }}
                className="text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-3.5"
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
            SEO QUESTIONS
          </p>

          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[46px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#F5F7FA]">
            Frequently Asked <span className="text-[#5285F5]">Questions</span>{" "}
            <br className="hidden sm:block" />
            About SEO
          </h2>

          <p className="mt-4 text-[14.5px] sm:text-[16px] font-normal text-[#A5ADBC] leading-[1.72]">
            Learn more about SEO timelines, keyword strategies, technical fixes,
            local search, and what to expect when working with RankApex.
          </p>
        </motion.div>

        {/* 2-Column Interactive FAQ Matrix */}
        <div
          style={{ marginTop: "52px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start"
        >
          <div className="w-full space-y-4">
            {leftFaqs.map((faq, idx) => renderCard(faq, -45, idx))}
          </div>

          <div className="w-full space-y-4">
            {rightFaqs.map((faq, idx) => renderCard(faq, 45, idx))}
          </div>
        </div>

        {/* Bottom Direct Audit Callout */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: smoothEase }}
          style={{ marginTop: "48px" }}
          className="text-center"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#5285F5] transition-colors group"
          >
            <span>Have a specific question about your site? Request a free SEO review</span>
            <ArrowRight className="w-4 h-4 text-blue-500 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default SeoFaq;