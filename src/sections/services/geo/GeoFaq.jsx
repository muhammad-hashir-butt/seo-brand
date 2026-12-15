import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "What is Generative Engine Optimization (GEO)?",
    answer:
      "GEO focuses on improving the discoverability, relevance and accessibility of business information within generative AI search experiences.",
  },
  {
    question: "What is the difference between GEO and traditional SEO?",
    answer:
      "Traditional SEO focuses on organic search visibility, while GEO emphasizes discoverability and potential references within AI-generated search responses. Both strategies share important technical and content foundations.",
  },
  {
    question: "Which platforms can GEO target?",
    answer:
      "A GEO strategy can consider ChatGPT Search, Google AI Overviews, Google AI Mode, Gemini, Perplexity and Microsoft Copilot, depending on your business objectives and available data.",
  },
  {
    question: "Does GEO replace existing SEO services?",
    answer:
      "No. GEO complements traditional SEO. Website accessibility, useful content, internal linking and credible brand information remain important.",
  },
  {
    question: "Can GEO guarantee AI recommendations?",
    answer:
      "No. Generative search platforms independently determine their responses. We focus on improving content quality, accessibility and brand visibility without guaranteeing specific mentions or citations.",
  },
  {
    question: "How do you measure GEO performance?",
    answer:
      "We evaluate representative search queries, observable brand mentions, citations, available referral traffic and relevant organic search indicators.",
  },
];

const GeoFaq = () => {
  const [active, setActive] = useState(null);

  return (
    <section className="bg-white text-[#151515]">

      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-10 py-16 lg:py-24">

        <div className="text-center max-w-3xl mx-auto">

          <p className="font-mono text-xs uppercase tracking-widest text-[#555555]">
            Frequently Asked Questions
          </p>

          <h2 className="mt-4 text-3xl sm:text-5xl tracking-tight">
            Everything You Need to Know About GEO
          </h2>

          <p className="mt-5 text-lg leading-relaxed text-[#454545]">
            Explore how generative search optimization can
            complement your digital growth strategy.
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
                  aria-controls={`geo-faq-answer-${index}`}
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
                      id={`geo-faq-answer-${index}`}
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

export default GeoFaq;