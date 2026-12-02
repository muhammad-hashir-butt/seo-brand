import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const faqs = [
  {
    id: 1,
    question: "What SEO services does RankApex provide?",
    answer:
      "We manage full-stack organic growth—including Technical SEO audits, on-page optimization, Local SEO & Google Maps, white-hat link building, AI Search Visibility (GEO), and conversion-focused SEO content.",
    align: "left",
  },
  {
    id: 2,
    question: "How long does it take to rank higher on Google?",
    answer:
      "Technical fixes and Google Business Profile optimizations often show measurable movement within 30 to 60 days. Competitive buyer keywords typically compound into top-three rankings and consistent lead flow over 3 to 6 months.",
    align: "right",
  },
  {
    id: 3,
    question: "Do you optimize for AI search like ChatGPT and Perplexity?",
    answer:
      "Yes. Alongside Google organic rankings, we strengthen your structured data, entity authority, and brand citations so Google AI Overviews, ChatGPT, Claude, and Perplexity recommend your business.",
    align: "left",
  },
  {
    id: 4,
    question: "Do you offer Local SEO for service-area businesses?",
    answer:
      "Absolutely. We optimize your Google Business Profile, build dedicated city and service landing pages, clean up directory citations, and implement review growth systems to win the local map pack.",
    align: "right",
  },
  {
    id: 5,
    question: "Can you fix technical SEO issues on an existing website?",
    answer:
      "Yes. Every engagement begins with a deep crawl and Core Web Vitals audit. We resolve indexing errors, slow page speeds, broken redirects, and missing schema without disrupting your live site.",
    align: "left",
  },
  {
    id: 6,
    question: "How do I get started with RankApex?",
    answer:
      "Book a 30-minute strategy call with our search team. We run a full audit of your site and top competitors before the call, then walk you through exact growth opportunities and clear monthly deliverables.",
    align: "right",
  },
];

const FaqSection = () => {
  const [openId, setOpenId] = useState(1);

  const toggleFaq = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-[#04060B] py-20 lg:py-28 border-t border-white/10"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: smoothEase }}
          className="text-center max-w-2xl mx-auto mb-12 lg:mb-14"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-500">
            FREQUENTLY ASKED SEO QUESTIONS
          </p>

          <h2 className="mt-2.5 text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-tight tracking-tight">
            Answers to <br />
            <span className="text-blue-500">Common Questions</span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-slate-400 leading-relaxed">
            Learn more about our technical SEO, AI search visibility, local
            rankings, and ongoing growth programs. These answers cover what you
            can expect when partnering with RankApex.
          </p>
        </motion.div>

        {/* Rounded Blue-Black Backdrop Container with Subtle White Curves */}
        <div
          className="relative rounded-3xl border border-white/15 p-5 sm:p-8 lg:p-12 overflow-hidden shadow-2xl"
          style={{
            background:
              "linear-gradient(135deg, #070E20 0%, #0E2457 52%, #060913 100%)",
          }}
        >
          {/* Minimalist White Arc Lines matching Screenshot */}
          <svg
            aria-hidden="true"
            viewBox="0 0 800 500"
            className="pointer-events-none absolute inset-0 w-full h-full opacity-20"
            preserveAspectRatio="none"
          >
            <path
              d="M-50 420 Q 280 280 860 360"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1"
            />
            <path
              d="M360 -40 Q 480 250 180 540"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1"
            />
          </svg>

          {/* Staggered Zig-Zag Accordion List */}
          <div className="relative z-10 space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openId === faq.id;
              const isLeft = faq.align === "left";

              return (
                <motion.div
                  key={faq.id}
                  initial={{ opacity: 0, x: isLeft ? -45 : 45 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.06,
                    ease: smoothEase,
                  }}
                  className={`w-full md:w-4/5 ${
                    isLeft ? "md:mr-auto" : "md:ml-auto"
                  }`}
                >
                  <div
                    className={`rounded-2xl border backdrop-blur-md transition-colors duration-200 ${
                      isOpen
                        ? "bg-[#060B17]/95 border-blue-400/60 shadow-lg"
                        : "bg-[#080F21]/85 border-white/15 hover:border-white/30"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(faq.id)}
                      className="w-full flex items-center gap-3.5 px-5 py-4 text-left cursor-pointer"
                    >
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                          isOpen
                            ? "rotate-180 text-blue-400"
                            : "text-slate-300"
                        }`}
                      />
                      <span className="text-sm sm:text-base font-medium text-white">
                        {faq.question}
                      </span>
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
                          <div className="px-5 pb-4 pl-12 text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-3">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;