
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, ArrowRight } from "lucide-react";

const smoothEase = [0.22, 1, 1, 1];

const categories = ["All", "Strategy", "Technical"];

const faqs = [
  {
    id: 1,
    number: "01",
    category: "Strategy",
    question: "What SEO services do you provide?",
    answer:
      "We provide complete SEO solutions—including Technical SEO audits, on-page optimization, Local SEO & Google Maps, white-hat link building, AI Search Visibility, and conversion-focused SEO content. Our strategies are designed around your business goals, target audience, and industry.",
  },
  {
    id: 2,
    number: "02",
    category: "Strategy",
    question: "How long does it take to rank higher on Google?",
    answer:
      "Technical fixes and Google Business Profile optimizations can show measurable improvements within 30 to 60 days. Competitive keywords generally require more time, with meaningful progress often developing over 3 to 6 months. Results depend on your website's current condition, competition, and SEO strategy.",
  },
  {
    id: 3,
    number: "03",
    category: "Technical",
    question: "Do you optimize for AI search like ChatGPT and Perplexity?",
    answer:
      "Yes. Alongside Google organic search optimization, we improve your website structure, structured data, content quality, and brand information to help AI-powered search platforms better understand your business. This supports AI search visibility, although specific recommendations or placements cannot be guaranteed.",
  },
  {
    id: 4,
    number: "04",
    category: "Strategy",
    question: "Do you offer Local SEO for service-area businesses?",
    answer:
      "Absolutely. We optimize your Google Business Profile, develop relevant city and service landing pages, improve business directory listings, and help you build a genuine customer review strategy. These improvements help nearby customers discover your services through local search and Google Maps.",
  },
  {
    id: 5,
    number: "05",
    category: "Technical",
    question: "Can you fix technical SEO issues on an existing website?",
    answer:
      "Yes. We begin with a detailed website crawl and technical SEO audit. We identify and address indexing errors, slow page speeds, broken redirects, Core Web Vitals issues, and missing structured data while carefully implementing improvements to your existing website.",
  },
  {
    id: 6,
    number: "06",
    category: "Strategy",
    question: "How do I get started with your SEO services?",
    answer:
      "Getting started is simple. Contact our team and share your website URL, business type, and target market. We will review your website and identify potential SEO opportunities. From there, we can discuss your business goals, recommended improvements, and a suitable strategy for your website.",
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
      cat === "All"
        ? faqs
        : faqs.filter((item) => item.category === cat);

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
      className="relative overflow-hidden bg-white py-20 lg:py-28 border-t border-[#e5e5e5]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* LEFT COLUMN: Title, Filters & Contact */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: smoothEase }}
            className="lg:col-span-5 space-y-6"
          >

            <div>
              <p className="text-sm sm:text-base font-semibold uppercase tracking-[0.16em] text-[#555555]">
                QUESTIONS & ANSWERS
              </p>

              <h2 className="mt-3 font-serif text-[40px] sm:text-[48px] lg:text-[58px] font-normal text-[#151515] leading-[1.12] tracking-[-0.035em]">
                Clear answers before we start
              </h2>

              <p className="mt-5 text-[16px] sm:text-[17px] text-[#666666] leading-[1.8]">
                Straightforward details on SEO services, timelines,
                technical improvements, local search visibility,
                and what working with our team actually looks like.
              </p>
            </div>

            {/* Interactive Category Filter */}
            <div className="pt-2">

              <p className="text-sm font-medium text-[#777777] uppercase tracking-wider mb-3">
                Filter by topic
              </p>

              <div className="inline-flex flex-wrap gap-2 p-1 rounded-xl bg-[#f5f5f5] border border-[#e5e5e5]">

                {categories.map((cat) => {
                  const isActive = activeCategory === cat;

                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleCategoryChange(cat)}
                      className={`relative px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                        isActive
                          ? "text-[#151515]"
                          : "text-[#666666] hover:text-[#151515]"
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
                          className="absolute inset-0 rounded-lg bg-[#A3F7D2]"
                        />
                      )}

                      <span className="relative z-10">
                        {cat}
                      </span>

                    </button>
                  );
                })}

              </div>
            </div>

            {/* Contact Callout */}
            <div className="pt-4">

              <div className="rounded-xl bg-[#f7f7f7] border border-[#e5e5e5] p-6 sm:p-7 space-y-4">

                <h3 className="font-serif text-[23px] sm:text-[26px] font-medium text-[#151515] leading-tight">
                  Still have a specific question?
                </h3>

                <p className="text-[15px] sm:text-base text-[#666666] leading-[1.8]">
                  Tell us your website URL and target market. Our team
                  can review your current search visibility and identify
                  areas where your website can improve.
                </p>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 pt-1 text-[15px] font-semibold text-[#151515] hover:text-[#287A58] transition-colors group"
                >
                  <span>Speak with an SEO strategist</span>

                  <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
                </a>

              </div>
            </div>

          </motion.div>

          {/* RIGHT COLUMN: FAQ Accordion */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: smoothEase }}
            className="lg:col-span-7 border-t border-b border-[#e5e5e5] divide-y divide-[#e5e5e5]"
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
                      isOpen
                        ? "bg-[#f5fdf9]"
                        : "bg-transparent hover:bg-[#fafafa]"
                    }`}
                  >

                    {/* Active Mint Green Indicator */}
                    {isOpen && (
                      <motion.span
                        layoutId="faq-active-bar"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#A3F7D2]"
                      />
                    )}

                    <button
                      type="button"
                      onClick={() => toggleFaq(faq.id)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-6 text-left cursor-pointer group"
                    >

                      <div className="flex items-baseline gap-4 min-w-0">

                        <span
                          className={`text-sm font-semibold tabular-nums shrink-0 transition-colors ${
                            isOpen
                              ? "text-[#287A58]"
                              : "text-[#999999]"
                          }`}
                        >
                          {faq.number}
                        </span>

                        <span
                          className={`font-serif text-[19px] sm:text-[21px] lg:text-[22px] font-medium leading-[1.4] transition-colors ${
                            isOpen
                              ? "text-[#151515]"
                              : "text-[#444444] group-hover:text-[#287A58]"
                          }`}
                        >
                          {faq.question}
                        </span>

                      </div>

                      {/* Rotating Plus Icon */}
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.22, ease: smoothEase }}
                        className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? "bg-[#A3F7D2] border-[#A3F7D2] text-[#151515]"
                            : "bg-white border-[#e5e5e5] text-[#777777] group-hover:border-[#A3F7D2] group-hover:text-[#151515]"
                        }`}
                      >
                        <Plus className="w-5 h-5" />
                      </motion.span>

                    </button>

                    {/* Expandable Answer */}
                    <AnimatePresence initial={false}>

                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.3,
                            ease: smoothEase,
                          }}
                          className="overflow-hidden"
                        >

                          <div className="px-5 sm:px-6 pb-7 pl-12 sm:pl-14 pr-10 text-[15px] sm:text-[16px] lg:text-[17px] text-[#666666] leading-[1.85]">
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
