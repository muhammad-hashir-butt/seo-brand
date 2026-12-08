
import React, { useState, useId } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
  {
    question: "What types of content writing services do you offer?",
    answer:
      "RankApex provides a range of professional content writing services, including SEO articles, website copywriting, blog posts, landing page copy, product descriptions, and existing content optimization. We develop content around your business objectives, target audience, and industry requirements.",
  },
  {
    question: "How do you create SEO-friendly content?",
    answer:
      "Our process begins with keyword research, search intent analysis, and an understanding of your target audience. We incorporate relevant keywords naturally, develop clear headings, and organize information logically. The goal is to create useful content that supports organic search visibility without compromising readability.",
  },
  {
    question: "Can you match my brand's tone of voice?",
    answer:
      "Yes. Before writing, we review your existing website, brand guidelines, audience expectations, and preferred communication style. Whether your brand requires a professional, conversational, technical, or educational tone, we adapt the content to maintain a consistent brand identity.",
  },
  {
    question: "Do you research my industry before writing?",
    answer:
      "Industry research is an essential part of our content development process. We study your services, competitors, customer questions, and relevant industry information to develop content that is informative, accurate, and appropriate for your audience. For specialized topics, we can also work with information supplied by your subject matter experts.",
  },
  {
    question: "Can you improve my existing website content?",
    answer:
      "Absolutely. We review existing website pages to identify outdated information, unclear messaging, weak content structure, and missed search opportunities. Our content optimization services help improve readability, topical relevance, and the overall quality of your existing website content.",
  },
  {
    question: "Is your content original and professionally edited?",
    answer:
      "Our content development process focuses on original, audience-specific writing. Before delivery, content goes through editorial review and proofreading to identify grammatical errors, improve clarity, maintain consistency, and address potential originality concerns.",
  },
  {
    question: "How often should my business publish new content?",
    answer:
      "The ideal publishing frequency depends on your industry, audience demand, competition, and marketing objectives. Rather than publishing content simply to maintain volume, we recommend a consistent content schedule built around relevant topics, useful information, and sustainable quality.",
  },
  {
    question: "Can your content support Google and AI search visibility?",
    answer:
      "We develop content with clear answers, descriptive headings, relevant terminology, and meaningful topic coverage. This structure helps traditional search engines and AI-powered discovery platforms interpret your content. While specific rankings or AI citations cannot be guaranteed, well-written content provides a stronger foundation for online discovery.",
  },
  {
    question: "Do you offer revisions after content delivery?",
    answer:
      "We understand that content may require adjustments to align with your expectations. Revision requirements are agreed upon during project planning, allowing us to refine messaging, tone, structure, or specific information within the agreed scope.",
  },
  {
    question: "How much do professional content writing services cost?",
    answer:
      "Content writing costs depend on the type of content, word count, research complexity, technical requirements, and project volume. We review your requirements before providing a customized proposal so that the scope and pricing are clearly defined.",
  },
  {
    question: "How long does it take to deliver content?",
    answer:
      "Delivery timelines vary depending on the amount of content, research requirements, industry complexity, and editorial review. Individual website pages or articles may take several business days, while larger content projects require a structured delivery schedule agreed upon before work begins.",
  },
];

const ContentWritingFaq = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const faqId = useId();
  const reduceMotion = useReducedMotion();

  const handleToggle = (index) => {
    setActiveIndex((current) =>
      current === index ? null : index
    );
  };

  return (
    <section
      id="content-writing-faq"
      className="bg-[#02040A] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">

        {/* Section heading */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 20 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.65,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mx-auto mb-10 max-w-3xl text-center sm:mb-12"
        >
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-400 sm:text-xs">
            Content Writing Questions
          </span>

          <h2 className="mt-4 text-[30px] font-semibold leading-[1.15] tracking-tight text-white sm:text-[42px] lg:text-[46px]">
            Frequently Asked{" "}

            <span className="text-blue-500">
              Questions
            </span>

            <span className="mt-1 block">
              About Content Writing Services
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-[680px] text-[14px] leading-[1.85] text-slate-400 sm:text-[15px]">
            Find out how our research, writing, and editorial
            process helps your business communicate clearly,
            connect with the right audience, and build a
            stronger online presence.
          </p>
        </motion.div>

        {/* FAQ accordion */}
        <div className="mx-auto max-w-[900px] space-y-2.5">

          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            const questionId = `${faqId}-question-${index}`;
            const answerId = `${faqId}-answer-${index}`;

            return (
              <motion.div
                key={faq.question}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 12 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{
                  once: true,
                  amount: 0.15,
                }}
                transition={{
                  duration: 0.45,
                  delay: reduceMotion
                    ? 0
                    : Math.min(index * 0.035, 0.18),
                }}
                className={`overflow-hidden rounded-md border transition-colors duration-300 ${
                  isOpen
                    ? "border-blue-500/35 bg-[#0A101C]"
                    : "border-white/10 bg-[#080C14] hover:border-white/20 hover:bg-[#0B101A]"
                }`}
              >

                {/* Question */}
                <h3>
                  <button
                    id={questionId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => handleToggle(index)}
                    className="group flex w-full items-center justify-between gap-5 px-4 py-[18px] text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 sm:px-6 sm:py-5"
                  >
                    <span
                      className={`text-[14px] font-medium leading-relaxed transition-colors duration-200 sm:text-[15px] ${
                        isOpen
                          ? "text-blue-400"
                          : "text-slate-200 group-hover:text-white"
                      }`}
                    >
                      {faq.question}
                    </span>

                    <motion.span
                      animate={{
                        rotate: isOpen ? 45 : 0,
                      }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.25,
                        ease: "easeInOut",
                      }}
                      className={`flex shrink-0 items-center justify-center transition-colors ${
                        isOpen
                          ? "text-blue-400"
                          : "text-slate-500 group-hover:text-white"
                      }`}
                    >
                      <Plus
                        size={19}
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </motion.span>

                  </button>
                </h3>

                {/* Answer */}
                <div
                  id={answerId}
                  aria-labelledby={questionId}
                  aria-hidden={!isOpen}
                >
                  <AnimatePresence initial={false}>

                    {isOpen && (
                      <motion.div
                        initial={{
                          height: 0,
                          opacity: 0,
                        }}
                        animate={{
                          height: "auto",
                          opacity: 1,
                        }}
                        exit={{
                          height: 0,
                          opacity: 0,
                        }}
                        transition={{
                          duration: reduceMotion ? 0 : 0.3,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-5 sm:px-6 sm:pb-6">

                          <div className="mb-4 h-px bg-white/10" />

                          <p className="max-w-[790px] text-[13.5px] leading-[1.85] text-slate-400 sm:text-[14px]">
                            {faq.answer}
                          </p>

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
    </section>
  );
};

export default ContentWritingFaq;
