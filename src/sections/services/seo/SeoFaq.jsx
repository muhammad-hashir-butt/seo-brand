
import React, { useState, useId } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import {
  Plus,
  ArrowRight,
  MessageCircle,
} from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const seoFaqs = [
  {
    id: 1,
    question: "How long does it take for SEO to improve my Google rankings?",
    answer:
      "SEO is a long-term strategy. Initial improvements may become noticeable within 30 to 60 days, while more meaningful progress often takes several months. Results depend on your website's current condition, industry competition, and the scope of optimization.",
  },
  {
    id: 2,
    question: "What is included in your full-service SEO programs?",
    answer:
      "Our SEO services include technical website audits, keyword research, on-page optimization, local SEO, content improvements, ethical link building, and ongoing performance reporting. We customize the strategy according to your business requirements.",
  },
  {
    id: 3,
    question: "Can you improve SEO on my existing website without redesigning it?",
    answer:
      "Yes. In most cases, we can optimize your existing website by improving page structure, addressing technical issues, updating content, adding structured data, and strengthening internal links without requiring a complete redesign.",
  },
  {
    id: 4,
    question:
      "Can SEO help attract customers across multiple cities or service areas?",
    answer:
      "Absolutely. We develop relevant location-specific service pages, optimize your local business information, and implement targeted keyword strategies to improve your visibility across the cities and communities you serve.",
  },
  {
    id: 5,
    question: "How is monthly SEO pricing structured?",
    answer:
      "The investment depends on your website's current condition, industry competition, target locations, and the level of optimization required. After reviewing your business, we recommend a customized SEO plan with clear deliverables and transparent pricing.",
  },
  {
    id: 6,
    question: "Can SEO help my website generate more qualified leads and sales?",
    answer:
      "Yes. By targeting relevant, high-intent search terms and improving your website's content and user experience, SEO can help attract potential customers who are actively looking for your products or services.",
  },
  {
    id: 7,
    question:
      "Can SEO help my business appear in Google AI Overviews and ChatGPT?",
    answer:
      "A strong SEO foundation can support visibility across AI-powered search experiences. Clear content, accurate business information, structured data, and credible third-party references help search platforms better understand your brand and services.",
  },
  {
    id: 8,
    question: "How does Local SEO work alongside organic search rankings?",
    answer:
      "Local SEO focuses on improving your visibility in location-based searches and Google Maps, while organic SEO strengthens your website's visibility in traditional search results. Together, they help potential customers discover your business through different search experiences.",
  },
];

const SeoFaq = () => {
  const [openId, setOpenId] = useState(1);
  const reducedMotion = useReducedMotion();
  const faqId = useId();

  const leftFaqs = seoFaqs.slice(0, 4);
  const rightFaqs = seoFaqs.slice(4, 8);

  const toggleFaq = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const renderCard = (faq, enterFromX, delayIdx) => {
    const isOpen = openId === faq.id;

    const questionId = `${faqId}-question-${faq.id}`;
    const answerId = `${faqId}-answer-${faq.id}`;

    return (
      <motion.article
        key={faq.id}
        initial={{
          opacity: reducedMotion ? 1 : 0,
          x: reducedMotion ? 0 : enterFromX,
        }}
        whileInView={{
          opacity: 1,
          x: 0,
        }}
        viewport={{
          once: true,
          amount: 0.15,
        }}
        transition={{
          duration: reducedMotion ? 0 : 0.6,
          delay: reducedMotion ? 0 : delayIdx * 0.08,
          ease: smoothEase,
        }}
        className={`
          relative overflow-hidden
          rounded-2xl border
          transition-colors duration-300
          ${
            isOpen
              ? "bg-[#F0FBF5] border-[#A3F7D2] shadow-[0_8px_25px_rgba(40,122,88,0.05)]"
              : "bg-white border-[#E5E5E5] hover:border-[#A3F7D2]"
          }
        `}
      >

        {/* ACTIVE LEFT ACCENT */}
        {isOpen && (
          <motion.span
            initial={{
              scaleY: reducedMotion ? 1 : 0,
            }}
            animate={{
              scaleY: 1,
            }}
            transition={{
              duration: reducedMotion ? 0 : 0.3,
              ease: smoothEase,
            }}
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-0 w-[4px] bg-[#287A58] origin-top"
          />
        )}

        {/* FAQ QUESTION */}
        <h3>
          <button
            id={questionId}
            type="button"
            onClick={() => toggleFaq(faq.id)}
            aria-expanded={isOpen}
            aria-controls={answerId}
            className="
              group w-full
              flex items-center justify-between
              gap-4 sm:gap-5
              px-5 py-6
              sm:px-7 sm:py-7
              text-left cursor-pointer
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-inset
              focus-visible:ring-[#287A58]
            "
          >

            {/* NUMBER AND QUESTION */}
            <div className="flex items-start gap-3 sm:gap-4 min-w-0">

              <span
                className={`
                  mt-1 shrink-0
                  text-xs sm:text-sm
                  font-semibold tabular-nums
                  transition-colors duration-300
                  ${
                    isOpen
                      ? "text-[#287A58]"
                      : "text-[#999999]"
                  }
                `}
              >
                {String(faq.id).padStart(2, "0")}
              </span>

              <span
                className={`
                  text-[16px] sm:text-[18px] lg:text-[19px]
                  font-semibold leading-[1.55]
                  transition-colors duration-300
                  ${
                    isOpen
                      ? "text-[#287A58]"
                      : "text-[#151515] group-hover:text-[#287A58]"
                  }
                `}
              >
                {faq.question}
              </span>

            </div>

            {/* PLUS / MINUS ICON */}
            <span
              className={`
                w-10 h-10
                sm:w-11 sm:h-11
                rounded-full shrink-0
                flex items-center justify-center
                transition-colors duration-300
                ${
                  isOpen
                    ? "bg-[#A3F7D2] text-[#151515]"
                    : "bg-[#F4F4F4] text-[#555555] group-hover:bg-[#A3F7D2] group-hover:text-[#151515]"
                }
              `}
            >

              <motion.span
                animate={{
                  rotate: isOpen ? 180 : 0,
                }}
                transition={{
                  duration: reducedMotion ? 0 : 0.25,
                  ease: smoothEase,
                }}
                className="relative flex items-center justify-center"
              >

                <Plus
                  aria-hidden="true"
                  className="w-5 h-5"
                  strokeWidth={1.8}
                />

                {/* MASK VERTICAL LINE WHEN OPEN */}
                <motion.span
                  aria-hidden="true"
                  animate={{
                    opacity: isOpen ? 1 : 0,
                  }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.15,
                  }}
                  className="absolute left-1/2 top-0 bottom-0 w-[3px] -translate-x-1/2 bg-[#A3F7D2]"
                />

                {isOpen && (
                  <span
                    aria-hidden="true"
                    className="absolute w-[13px] h-[1.8px] bg-[#151515] rounded-full"
                  />
                )}

              </motion.span>

            </span>

          </button>
        </h3>

        {/* FAQ ANSWER */}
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
                  duration: reducedMotion ? 0 : 0.3,
                  ease: smoothEase,
                }}
                className="overflow-hidden"
              >

                <div className="px-5 sm:px-7 pb-6 sm:pb-7">

                  <div className="pt-5 border-t border-[#D5EDE0]">

                    <p className="text-[15px] sm:text-[16px] lg:text-[17px] text-[#555555] leading-[1.85]">
                      {faq.answer}
                    </p>

                  </div>

                </div>

              </motion.div>
            )}

          </AnimatePresence>

        </div>

      </motion.article>
    );
  };

  return (
    <section
      id="seo-faq"
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28 border-b border-[#E5E5E5]"
      style={{
        fontFamily: '"Inter", sans-serif',
      }}
    >

      {/* SUBTLE MINT BACKGROUND ACCENTS */}
      <div
        aria-hidden="true"
        className="absolute -top-32 -right-24 w-[450px] h-[450px] rounded-full bg-[#A3F7D2]/15 blur-[130px] pointer-events-none"
      />

      <div
        aria-hidden="true"
        className="absolute bottom-0 -left-24 w-[350px] h-[350px] rounded-full bg-[#A3F7D2]/10 blur-[110px] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* CENTERED SECTION HEADER */}
        <motion.div
          initial={{
            opacity: reducedMotion ? 1 : 0,
            y: reducedMotion ? 0 : 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.25,
          }}
          transition={{
            duration: reducedMotion ? 0 : 0.7,
            ease: smoothEase,
          }}
          className="text-center max-w-[850px] mx-auto"
        >

          {/* SECTION LABEL */}
          <div className="flex items-center justify-center gap-3 mb-5">

            <span className="w-8 h-[3px] bg-[#A3F7D2]" />

            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.17em] text-[#287A58]">
              FREQUENTLY ASKED QUESTIONS
            </p>

            <span className="w-8 h-[3px] bg-[#A3F7D2]" />

          </div>

          {/* MAIN HEADING */}
          <h2
            style={{
              fontFamily: '"Playfair Display", Georgia, serif',
            }}
            className="text-[38px] sm:text-[48px] lg:text-[58px] font-medium leading-[1.15] tracking-[-0.035em] text-[#151515]"
          >
            Everything You Need

            <span className="block mt-1 text-[#287A58]">
              to Know About SEO.
            </span>

          </h2>

          {/* DESCRIPTION */}
          <p className="mt-6 max-w-[720px] mx-auto text-[16px] sm:text-[18px] lg:text-[19px] text-[#555555] leading-[1.85]">
            From search rankings and keyword strategies to local
            visibility, pricing, and long-term results, find clear
            answers to the most common questions about our
            professional SEO services.
          </p>

        </motion.div>

        {/* TWO COLUMN FAQ ACCORDION */}
        <div className="mt-12 sm:mt-14 lg:mt-16 grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 items-start">

          {/* LEFT FAQ COLUMN */}
          <div className="w-full min-w-0 space-y-4">

            {leftFaqs.map((faq, idx) =>
              renderCard(faq, -30, idx)
            )}

          </div>

          {/* RIGHT FAQ COLUMN */}
          <div className="w-full min-w-0 space-y-4">

            {rightFaqs.map((faq, idx) =>
              renderCard(faq, 30, idx)
            )}

          </div>

        </div>

        {/* BOTTOM CONSULTATION CALLOUT */}
        <motion.div
          initial={{
            opacity: reducedMotion ? 1 : 0,
            y: reducedMotion ? 0 : 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: reducedMotion ? 0 : 0.7,
            ease: smoothEase,
          }}
          className="
            relative overflow-hidden
            mt-12 sm:mt-14 lg:mt-16
            rounded-[24px]
            bg-[#EAFBF3]
            border border-[#D5F2E2]
            px-6 py-8
            sm:px-9 sm:py-10
          "
        >

          {/* DECORATIVE MINT CIRCLE */}
          <div
            aria-hidden="true"
            className="absolute -top-32 -right-20 w-[300px] h-[300px] rounded-full border-[45px] border-[#A3F7D2]/35 pointer-events-none"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-7">

            {/* LEFT CONTENT */}
            <div className="flex items-start sm:items-center gap-4 sm:gap-6">

              {/* MESSAGE ICON */}
              <div className="w-14 h-14 sm:w-[68px] sm:h-[68px] rounded-2xl bg-[#A3F7D2] flex items-center justify-center shrink-0">

                <MessageCircle
                  className="w-7 h-7 sm:w-8 sm:h-8 text-[#151515]"
                  strokeWidth={1.7}
                />

              </div>

              <div>

                <h3
                  style={{
                    fontFamily: '"Playfair Display", Georgia, serif',
                  }}
                  className="text-[26px] sm:text-[31px] lg:text-[34px] font-medium leading-[1.25] text-[#151515]"
                >
                  Still Have Questions About SEO?
                </h3>

                <p className="mt-3 text-[15px] sm:text-[17px] text-[#555555] leading-[1.75] max-w-xl">
                  Let's discuss your website, understand your
                  business goals, and identify the right SEO
                  opportunities for you.
                </p>

              </div>

            </div>

            {/* CTA BUTTON */}
            <motion.a
              href="#contact"
              whileHover={{
                y: reducedMotion ? 0 : -3,
              }}
              whileTap={{
                scale: reducedMotion ? 1 : 0.98,
              }}
              className="
                group shrink-0
                inline-flex items-center justify-center
                gap-3 px-7 py-4
                rounded-xl
                bg-[#A3F7D2]
                hover:bg-[#82E8BC]
                text-[#151515]
                text-sm sm:text-base
                font-semibold
                transition-colors duration-300
              "
            >

              <span>Request Your Free SEO Review</span>

              <ArrowRight className="w-5 h-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />

            </motion.a>

          </div>

        </motion.div>

      </div>

    </section>
  );
};

export default SeoFaq;
