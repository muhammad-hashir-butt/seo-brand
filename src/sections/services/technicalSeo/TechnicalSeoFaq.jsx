import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const techFaqs = [
  {
    id: 1,
    num: "01",
    question:
      "How do I know if technical SEO issues are hurting my Google rankings?",
    answer:
      "Common warning signs include important pages not getting indexed in Google Search Console, slow mobile load times, sudden drops after site updates, duplicate URLs, or high bounce rates caused by unstable layouts.",
  },
  {
    id: 2,
    num: "02",
    question: "What is included in a Technical SEO audit from RankApex?",
    answer:
      "We run a full site crawl covering indexation status, XML sitemaps, robots.txt, Core Web Vitals speed, broken 404 links, redirect chains, canonical tags, mobile usability, internal link depth, and schema markup.",
  },
  {
    id: 3,
    num: "03",
    question:
      "Can you fix Core Web Vitals and speed without redesigning my website?",
    answer:
      "Yes. Most speed bottlenecks come from unoptimized images, render-blocking scripts, bloated plugins, or weak caching. We resolve those under the hood while keeping your current visual design intact.",
  },
  {
    id: 4,
    num: "04",
    question: "What is crawl budget and why does it matter?",
    answer:
      "Google spends only a limited amount of time crawling any website. If bots waste that budget on broken URLs, duplicate filters, or thin parameter pages, your highest-value service pages get crawled and updated slower.",
  },
  {
    id: 5,
    num: "05",
    question:
      "How does structured JSON-LD schema help both Google and AI search?",
    answer:
      "Schema markup translates your page details—like services, reviews, FAQs, and business locations—into machine-readable facts that both Google rich results and AI engines like ChatGPT rely on.",
  },
  {
    id: 6,
    num: "06",
    question:
      "How soon do rankings improve after fixing technical SEO issues?",
    answer:
      "Once Google recrawls your cleaned sitemaps, redirects, and faster pages, indexing and ranking improvements often begin within 2 to 6 weeks, creating a stronger foundation for all ongoing SEO work.",
  },
];

const TechnicalSeoFaq = () => {
  const [openId, setOpenId] = useState(1);

  const leftCol = techFaqs.slice(0, 3);
  const rightCol = techFaqs.slice(3, 6);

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
            TECHNICAL SEO QUESTIONS
          </p>

          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[46px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#F5F7FA]">
            Frequently Asked <span className="text-[#5285F5]">Questions</span>{" "}
            About Technical SEO
          </h2>

          <p className="mt-4 text-[14.5px] sm:text-[16px] font-normal text-[#A5ADBC] leading-[1.72]">
            Clear answers on crawling, Core Web Vitals speed, structured schema
            markup, and how technical fixes accelerate rankings.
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

export default TechnicalSeoFaq;