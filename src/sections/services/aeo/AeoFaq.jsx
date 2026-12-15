import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "What is Answer Engine Optimization (AEO)?",
    answer:
      "Answer Engine Optimization focuses on creating clear, accurate and well-structured answers to questions people ask through search engines and conversational search platforms.",
  },
  {
    question: "How is AEO different from traditional SEO?",
    answer:
      "Traditional SEO focuses broadly on organic search visibility. AEO specifically emphasizes direct answers, question-based searches and relevant search features.",
  },
  {
    question: "What is the difference between GEO and AEO?",
    answer:
      "GEO emphasizes discoverability and potential references within AI-generated responses. AEO emphasizes question-led discovery and direct answers. Both strategies can complement each other.",
  },
  {
    question: "Does AEO help with voice search?",
    answer:
      "AEO can help align your website content with natural-language questions and conversational search intent, which are relevant to voice-based search experiences.",
  },
  {
    question: "Can AEO guarantee Google featured snippets?",
    answer:
      "No. Search engines independently determine which content appears in their search features. Our focus is on improving answer relevance, structure and content quality.",
  },
  {
    question: "Does structured data guarantee rich search results?",
    answer:
      "No. Structured data helps search systems understand website information, but eligibility and display depend on the platform, markup type and website.",
  },
  {
    question: "How do you measure AEO performance?",
    answer:
      "We monitor relevant organic search impressions, clicks, observed search feature visibility and website engagement using available performance data.",
  },
];

const AeoFaq = () => {
  const [active, setActive] = useState(null);

  return (
    <section className="bg-white text-[#151515]">

      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-10 py-16 lg:py-24">

        <div className="text-center max-w-3xl mx-auto">

          <p className="font-mono text-xs uppercase tracking-widest text-[#555555]">
            Frequently Asked Questions
          </p>

          <h2 className="mt-4 text-3xl sm:text-5xl tracking-tight">
            Everything You Need to Know About AEO
          </h2>

          <p className="mt-5 text-lg leading-relaxed text-[#454545]">
            Understand how answer engine optimization can
            support your search visibility and digital
            growth strategy.
          </p>

        </div>

        <div className="mt-12 space-y-3">

          {faqs.map(({ question, answer }, index) => {
            const isOpen = active === index;

            return (
              <article
                key={question}
                className={`rounded-xl border overflow-hidden transition-colors ${
                  isOpen
                    ? "border-[#82E8BC] bg-[#F2FBF6]"
                    : "border-black/10 bg-white"
                }`}
              >

                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`aeo-faq-answer-${index}`}
                  onClick={() =>
                    setActive(isOpen ? null : index)
                  }
                  className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left"
                >

                  <span className="text-lg sm:text-xl">
                    {question}
                  </span>

                  <span className="bg-[#A3F7D2] p-2 rounded-lg shrink-0">

                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}

                  </span>

                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      id={`aeo-faq-answer-${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >

                      <p className="px-5 sm:px-6 pb-6 text-[#454545] leading-relaxed">
                        {answer}
                      </p>

                    </motion.div>
                  )}
                </AnimatePresence>

              </article>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default AeoFaq;