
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
      "AI search platforms use information from websites and other sources to generate answers. By improving your website structure, creating authoritative content, and maintaining accurate business information, we help search platforms better understand your services and increase opportunities for your business to appear in relevant searches.",
  },
  {
    id: 2,
    num: "02",
    question: "Can you optimize my existing website for Google AI Overviews?",
    answer:
      "Yes. We can improve your existing service pages, organize question-and-answer content, strengthen technical crawlability, and implement relevant structured data. A complete website rebuild is not always necessary.",
  },
  {
    id: 3,
    num: "03",
    question:
      "What is the difference between AI SEO and traditional Google SEO?",
    answer:
      "Traditional SEO focuses on improving website visibility in search engine results. AI SEO, also known as Generative Engine Optimization (GEO), focuses on making your brand and information easier for AI-powered platforms to understand, reference, and include in generated answers. Both strategies can complement each other.",
  },
  {
    id: 4,
    num: "04",
    question: "How do I know if my business appears in AI-generated answers?",
    answer:
      "We can monitor relevant commercial queries across supported AI search platforms, including ChatGPT Search, Google AI Overviews, Perplexity, and Gemini. Reporting can include brand mentions, citations, visibility changes, and available referral traffic data.",
  },
  {
    id: 5,
    num: "05",
    question: "Do I need to create new pages to improve my AI search visibility?",
    answer:
      "Not necessarily. Improving existing service pages and important website content can be a good starting point. Depending on your industry and website, additional comparison guides, detailed FAQs, and useful industry resources may also help.",
  },
  {
    id: 6,
    num: "06",
    question: "Can AI SEO help my local service business win nearby customers?",
    answer:
      "Yes. Accurate Google Business Profile information, consistent business details, genuine customer reviews, and useful location-specific pages can strengthen your local search presence and help customers discover your services.",
  },
  {
    id: 7,
    num: "07",
    question: "How much does AI SEO cost for a small or growing business?",
    answer:
      "The investment depends on your industry's competition, your website's current condition, the number of services you offer, and your target markets. After reviewing your requirements, we can recommend a suitable strategy and provide a transparent proposal.",
  },
  {
    id: 8,
    num: "08",
    question: "How long does it take to see results from AI SEO?",
    answer:
      "Results depend on your website's existing authority, technical condition, competition, and the scope of optimization. Some improvements may be reflected relatively quickly, while building stronger topical authority and consistent search visibility generally requires ongoing work over several months.",
  },
  {
    id: 9,
    num: "09",
    question:
      "Can AI SEO improve visibility for B2B and technical companies?",
    answer:
      "Absolutely. B2B and technical buyers often research vendors, compare specifications, and explore solutions through search engines and AI-powered platforms. Clear service information, technical documentation, useful resources, and credible industry references can help your business reach these audiences.",
  },
  {
    id: 10,
    num: "10",
    question: "How do I choose the right AI SEO agency for my business?",
    answer:
      "Look for a team that understands technical SEO, structured data, content strategy, and AI search visibility. Ask how they measure progress, evaluate lead quality, and report results. Avoid agencies that promise guaranteed AI recommendations or rely on low-quality automated content.",
  },
];

const AiSeoFaq = () => {
  const [openId, setOpenId] = useState(1);

  return (
    <section
      id="ai-seo-faq"
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28 border-b border-[#E5E5E5]"
      style={{ fontFamily: '"Inter", sans-serif' }}
    >
      {/* SUBTLE MINT BACKGROUND ACCENT */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-[-120px] w-[400px] h-[400px] rounded-full bg-[#A3F7D2]/15 blur-[120px] pointer-events-none"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: smoothEase }}
          className="text-center max-w-3xl mx-auto"
        >

          {/* EYEBROW */}
          <div className="flex items-center justify-center gap-3 mb-5">

            <span className="w-8 h-[3px] bg-[#A3F7D2]" />

            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.17em] text-[#287A58]">
              AI SEO QUESTIONS
            </p>

            <span className="w-8 h-[3px] bg-[#A3F7D2]" />

          </div>

          {/* MAIN HEADING */}
          <h2
            style={{
              fontFamily: '"Playfair Display", Georgia, serif',
            }}
            className="text-[36px] sm:text-[46px] lg:text-[54px] font-medium text-[#151515] leading-[1.16] tracking-[-0.025em]"
          >
            Frequently Asked Questions

            <span className="block text-[#287A58] mt-1">
              About AI SEO & GEO
            </span>
          </h2>

          {/* DESCRIPTION */}
          <p className="mt-5 text-[15px] sm:text-[17px] text-[#666666] leading-[1.85] max-w-2xl mx-auto">
            Have questions about AI search visibility, Generative Engine
            Optimization, or how these strategies can support your business?
            Find answers to the most common questions below.
          </p>

        </motion.div>

        {/* FAQ ACCORDION */}
        <div className="mt-12 sm:mt-16 border-t border-[#E5E5E5]">

          {aiFaqs.map((faq, idx) => {
            const isOpen = openId === faq.id;

            return (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.045,
                  ease: smoothEase,
                }}
                className={`border-b transition-colors duration-300 ${
                  isOpen
                    ? "border-[#A3F7D2]"
                    : "border-[#E5E5E5]"
                }`}
              >

                {/* QUESTION BUTTON */}
                <button
                  type="button"
                  onClick={() =>
                    setOpenId(isOpen ? null : faq.id)
                  }
                  aria-expanded={isOpen}
                  aria-controls={`ai-faq-answer-${faq.id}`}
                  className="w-full flex items-center gap-4 sm:gap-6 py-6 sm:py-7 text-left cursor-pointer group"
                >

                  {/* NUMBER */}
                  <span
                    className={`text-sm sm:text-base font-semibold tabular-nums shrink-0 transition-colors duration-200 ${
                      isOpen
                        ? "text-[#287A58]"
                        : "text-[#A0A0A0] group-hover:text-[#287A58]"
                    }`}
                  >
                    {faq.num}
                  </span>

                  {/* QUESTION */}
                  <span
                    className={`flex-1 min-w-0 text-[16px] sm:text-[18px] lg:text-[19px] font-semibold leading-[1.5] transition-colors duration-200 ${
                      isOpen
                        ? "text-[#287A58]"
                        : "text-[#222222] group-hover:text-[#287A58]"
                    }`}
                  >
                    {faq.question}
                  </span>

                  {/* PLUS ICON */}
                  <span
                    className={`w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isOpen
                        ? "bg-[#A3F7D2] text-[#151515]"
                        : "bg-[#F5F5F5] text-[#555555] group-hover:bg-[#A3F7D2] group-hover:text-[#151515]"
                    }`}
                  >
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.25, ease: smoothEase }}
                      className="flex items-center justify-center"
                    >
                      <Plus className="w-5 h-5" />
                    </motion.span>
                  </span>

                </button>

                {/* ANSWER */}
                <AnimatePresence initial={false}>

                  {isOpen && (
                    <motion.div
                      id={`ai-faq-answer-${faq.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: 0.3,
                        ease: smoothEase,
                      }}
                      className="overflow-hidden"
                    >

                      <div className="pb-7 pl-10 sm:pl-[58px] pr-8 sm:pr-12">

                        <p className="text-[14px] sm:text-[16px] text-[#666666] leading-[1.9] max-w-3xl">
                          {faq.answer}
                        </p>

                      </div>

                    </motion.div>
                  )}

                </AnimatePresence>

              </motion.div>
            );
          })}

        </div>

        {/* BOTTOM SUPPORT TEXT */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: smoothEase }}
          className="mt-12 text-center"
        >

          <p className="text-[15px] sm:text-base text-[#666666]">
            Still have questions about your search strategy?
          </p>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 mt-3 text-[15px] font-semibold text-[#287A58] hover:text-[#151515] transition-colors duration-200"
          >
            Let's Talk About Your Goals
            <span aria-hidden="true">→</span>
          </a>

        </motion.div>

      </div>
    </section>
  );
};

export default AiSeoFaq;
