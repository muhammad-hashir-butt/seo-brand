import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, ArrowRight } from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const categories = ["All", "Strategy", "Technical"];

const faqs = [
  {
    id: 1,
    number: "01",
    category: "Strategy",
    question: "What SEO services does RankApex provide?",
    answer:
      "We manage full-stack organic growth—including Technical SEO audits, on-page optimization, Local SEO & Google Maps, white-hat link building, AI Search Visibility, and conversion-focused SEO content.",
  },
  {
    id: 2,
    number: "02",
    category: "Strategy",
    question: "How long does it take to rank higher on Google?",
    answer:
      "Technical fixes and Google Business Profile optimizations often show measurable movement within 30 to 60 days. Competitive buyer keywords typically compound into top-three rankings and consistent lead flow over 3 to 6 months.",
  },
  {
    id: 3,
    number: "03",
    category: "Technical",
    question: "Do you optimize for AI search like ChatGPT and Perplexity?",
    answer:
      "Yes. Alongside Google organic rankings, we strengthen your structured data, entity authority, and brand citations so Google AI Overviews, ChatGPT, Claude, and Perplexity recommend your business.",
  },
  {
    id: 4,
    number: "04",
    category: "Strategy",
    question: "Do you offer Local SEO for service-area businesses?",
    answer:
      "Absolutely. We optimize your Google Business Profile, build dedicated city and service landing pages, clean up directory citations, and implement review growth systems to win the local map pack.",
  },
  {
    id: 5,
    number: "05",
    category: "Technical",
    question: "Can you fix technical SEO issues on an existing website?",
    answer:
      "Yes. Every engagement begins with a deep crawl and Core Web Vitals audit. We resolve indexing errors, slow page speeds, broken redirects, and missing schema without disrupting your live site.",
  },
  {
    id: 6,
    number: "06",
    category: "Strategy",
    question: "How do I get started with RankApex?",
    answer:
      "Book a 30-minute strategy call with our search team. We run a full audit of your site and top competitors before the call, then walk you through exact growth opportunities and clear monthly deliverables.",
  },
];

const FaqSection = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [openId, setOpenId] = useState(1);

  const filteredFaqs =
    activeCategory === "All"
      ? faqs
      : faqs.filter((item) => item.category === activeCategory);

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    const nextList =
      cat === "All" ? faqs : faqs.filter((item) => item.category === cat);
    if (nextList.length > 0) {
      setOpenId(nextList[0].id);
    }
  };

  const toggleFaq = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-[#02040A] py-20 lg:py-28 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT COLUMN (5 Cols): Title, Filter Tabs & Direct Callout */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: smoothEase }}
            className="lg:col-span-5 space-y-6"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-500">
                QUESTIONS & ANSWERS
              </p>
              <h2 className="mt-2.5 text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-tight tracking-tight">
                Clear answers before we start
              </h2>
              <p className="mt-4 text-sm sm:text-base text-slate-400 leading-relaxed">
                Straightforward details on timelines, technical fixes, local
                rankings, and what working with our team actually looks like.
              </p>
            </div>

            {/* Interactive Category Filter Tabs */}
            <div className="pt-2">
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-3">
                Filter by topic
              </p>
              <div className="inline-flex flex-wrap gap-2 p-1 rounded-xl bg-[#070B14] border border-white/10">
                {categories.map((cat) => {
                  const isActive = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleCategoryChange(cat)}
                      className={`relative px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        isActive
                          ? "text-white"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="faq-category-pill"
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 30,
                          }}
                          className="absolute inset-0 rounded-lg bg-blue-600"
                        />
                      )}
                      <span className="relative z-10">{cat}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Clean Dark-Blue Direct Callout Box */}
            <div className="pt-4">
              <div className="rounded-xl bg-[#060B16] border border-white/12 p-6 space-y-3">
                <h3 className="text-base font-semibold text-white">
                  Still have a specific question?
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  Tell us your website URL and target market—we will review your
                  rankings before we ever get on a call.
                </p>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 pt-1 text-sm font-semibold text-blue-400 hover:text-white transition-colors group"
                >
                  <span>Speak with an SEO strategist</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN (7 Cols): Clean Numbered Dark-Black Accordion */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: smoothEase }}
            className="lg:col-span-7 border-t border-b border-white/12 divide-y divide-white/10"
          >
            <AnimatePresence mode="popLayout">
              {filteredFaqs.map((faq, idx) => {
                const isOpen = openId === faq.id;

                return (
                  <motion.div
                    key={faq.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{
                      duration: 0.32,
                      delay: idx * 0.04,
                      ease: smoothEase,
                    }}
                    className={`relative transition-colors duration-200 ${
                      isOpen ? "bg-[#060B16]" : "bg-transparent hover:bg-white/[0.02]"
                    }`}
                  >
                    {/* Gliding Left Blue Bar for Open Question */}
                    {isOpen && (
                      <motion.span
                        layoutId="faq-active-bar"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute left-0 top-0 bottom-0 w-[3px] bg-blue-500"
                      />
                    )}

                    <button
                      type="button"
                      onClick={() => toggleFaq(faq.id)}
                      className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-5 text-left cursor-pointer group"
                    >
                      <div className="flex items-baseline gap-4 min-w-0">
                        <span
                          className={`text-xs font-semibold tabular-nums shrink-0 transition-colors ${
                            isOpen ? "text-blue-400" : "text-slate-500"
                          }`}
                        >
                          {faq.number}
                        </span>
                        <span
                          className={`text-base sm:text-lg font-medium transition-colors ${
                            isOpen
                              ? "text-white"
                              : "text-slate-200 group-hover:text-white"
                          }`}
                        >
                          {faq.question}
                        </span>
                      </div>

                      {/* Rotating Plus -> Cross Icon */}
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.22, ease: smoothEase }}
                        className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? "bg-blue-600 border-blue-500 text-white"
                            : "bg-transparent border-white/15 text-slate-400 group-hover:border-white/30 group-hover:text-white"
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
                          transition={{ duration: 0.3, ease: smoothEase }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 sm:px-6 pb-6 pl-12 sm:pl-14 pr-10 text-sm sm:text-base text-slate-400 leading-relaxed">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;