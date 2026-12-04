import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const aiFaqs = [
  {
    id: 1,
    num: "01",
    question:
      "How can AI SEO help customers find my business on ChatGPT and Google?",
    answer:
      "AI search engines pull answers from trusted, well-structured websites and third-party citations. By clarifying your service entities, schema markup, and topical authority, we make your business far more likely to be cited when buyers ask who to hire.",
  },
  {
    id: 2,
    num: "02",
    question: "Can you optimize my existing website for Google AI Overviews?",
    answer:
      "Yes. In most cases we optimize your existing service pages, add clear question-and-answer structures, fix technical crawlability, and strengthen schema markup without needing a full website rebuild.",
  },
  {
    id: 3,
    num: "03",
    question:
      "What is the difference between AI SEO and traditional Google SEO?",
    answer:
      "Traditional SEO focuses on ranking pages for specific keywords in search results, while AI SEO (GEO) optimizes how language models understand, trust, and summarize your brand inside conversational answers. Both reinforce each other.",
  },
  {
    id: 4,
    num: "04",
    question: "How do I know if my business appears in AI-generated answers?",
    answer:
      "We run structured prompt tracking across Google AI Overviews, ChatGPT Search, Perplexity, and Gemini for your high-intent commercial queries—and report monthly on brand mentions, citations, and referral traffic.",
  },
  {
    id: 5,
    num: "05",
    question: "Do I need to create new pages to improve my AI search visibility?",
    answer:
      "Often upgrading existing core pages is the fastest first step, followed by adding targeted comparison guides, deep FAQs, and niche authority resources where AI engines look for clear answers.",
  },
  {
    id: 6,
    num: "06",
    question: "Can AI SEO help my local service business win nearby customers?",
    answer:
      "Yes. AI platforms heavily reference verified Google Business Profiles, five-star reviews, local directories, and city-specific service pages when recommending nearby providers.",
  },
  {
    id: 7,
    num: "07",
    question: "How much does AI SEO cost for a small or growing business?",
    answer:
      "Investment depends on your industry competition, current site health, and how many markets you want to dominate. After a pre-call audit, we provide a transparent monthly plan with zero long-term lock-ins.",
  },
  {
    id: 8,
    num: "08",
    question: "How long does it take to see results from AI SEO?",
    answer:
      "Schema and structured content updates can influence AI Overviews and Perplexity citations within 30 to 60 days, while deeper topical authority and competitive market mentions build steadily over 3 to 6 months.",
  },
  {
    id: 9,
    num: "09",
    question:
      "Can AI SEO improve visibility for B2B and technical companies?",
    answer:
      "Absolutely. B2B and technical buyers frequently use ChatGPT, Claude, and Perplexity to compare vendors and specifications—making clear documentation and authoritative citations a major advantage.",
  },
  {
    id: 10,
    num: "10",
    question: "How do I choose the right AI SEO agency for my business?",
    answer:
      "Look for an agency that combines rock-solid technical SEO with real entity optimization, avoids spammy AI-generated filler content, and tracks real leads and citations rather than empty impressions.",
  },
];

const AiSeoFaq = () => {
  const [openId, setOpenId] = useState(1);

  return (
    <section
      style={{ paddingTop: "92px", paddingBottom: "96px" }}
      className="relative overflow-hidden bg-[#02040A] border-b border-white/10"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Centered Header matching Screenshot */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: smoothEase }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5285F5]">
            AI SEO QUESTIONS
          </p>

          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[46px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#F5F7FA]">
            Frequently Asked <span className="text-[#5285F5]">Questions</span>{" "}
            <br className="hidden sm:block" />
            About AI SEO & GEO
          </h2>

          <p className="mt-4 text-[14.5px] sm:text-[16px] font-normal text-[#A5ADBC] leading-[1.72]">
            Learn more about AI search visibility, Generative Engine
            Optimization (GEO), timelines, and what to expect when working with
            RankApex.
          </p>
        </motion.div>

        {/* Box-Free Zig-Zag Alternating Questions */}
        <div style={{ marginTop: "56px" }} className="space-y-3">
          {aiFaqs.map((faq, idx) => {
            const isLeft = idx % 2 === 0;
            const isOpen = openId === faq.id;

            return (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.04,
                  ease: smoothEase,
                }}
                className={`w-full md:w-5/6 ${
                  isLeft ? "md:mr-auto" : "md:ml-auto"
                } border-b ${
                  isOpen ? "border-blue-500/70" : "border-white/12"
                } transition-colors duration-200`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  style={{ paddingTop: "18px", paddingBottom: "18px" }}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span
                      className={`text-xs font-bold tabular-nums shrink-0 transition-colors ${
                        isOpen ? "text-[#5285F5]" : "text-slate-500"
                      }`}
                    >
                      {faq.num}
                    </span>
                    <span
                      className={`text-sm sm:text-base font-medium leading-snug transition-all duration-200 group-hover:translate-x-1 ${
                        isOpen
                          ? "text-white"
                          : "text-slate-200 group-hover:text-white"
                      }`}
                    >
                      {faq.question}
                    </span>
                  </div>

                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.22, ease: smoothEase }}
                    className={`shrink-0 transition-colors ${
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
                        style={{ paddingBottom: "20px", paddingLeft: "36px" }}
                        className="text-xs sm:text-sm text-[#A5ADBC] leading-relaxed"
                      >
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AiSeoFaq;