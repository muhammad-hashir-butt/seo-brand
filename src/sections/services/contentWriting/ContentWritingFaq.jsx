
import React, { useState, useId } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import { Plus, Minus } from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const headingFont = {
  fontFamily: '"Playfair Display", Georgia, serif',
};

const faqs = [
  {
    id: 1,
    num: "01",
    question:
      "What types of content writing services do you offer?",
    answer:
      "We provide professional SEO content writing, website copywriting, blog articles, landing page copy, product descriptions, and existing content optimization. Every piece of content is developed around your business objectives, target audience, and industry requirements.",
  },
  {
    id: 2,
    num: "02",
    question:
      "How do you create content for Google and AI search?",
    answer:
      "Our process combines keyword research, search intent analysis, industry research, and clear content structure. We incorporate relevant keywords naturally and provide meaningful answers to help search engines and AI-powered platforms understand your content without compromising readability.",
  },
  {
    id: 3,
    num: "03",
    question:
      "Can you match my brand voice and industry requirements?",
    answer:
      "Yes. Before writing, we review your brand guidelines, existing website, target audience, competitors, and industry information. Whether your preferred tone is professional, conversational, technical, or educational, we adapt our writing to reflect your brand identity.",
  },
  {
    id: 4,
    num: "04",
    question:
      "Can you rewrite and improve my existing website content?",
    answer:
      "Absolutely. We review your existing content to identify outdated information, unclear messaging, weak structure, and missed SEO opportunities. Our content refresh services improve readability, relevance, and messaging while keeping your current business objectives in focus.",
  },
  {
    id: 5,
    num: "05",
    question:
      "Is your content original, professionally edited, and revised?",
    answer:
      "Our writing process focuses on original, audience-specific content. Each piece undergoes editorial review and proofreading to improve accuracy, clarity, grammar, and consistency. We also provide revisions within the agreed project scope to ensure the content aligns with your requirements.",
  },
  {
    id: 6,
    num: "06",
    question:
      "How much does content writing cost, and how long does it take?",
    answer:
      "Pricing and delivery timelines depend on the content type, word count, research complexity, and project volume. Individual articles or website pages may take several business days, while larger projects follow a structured delivery schedule. We provide a customized proposal based on your requirements.",
  },
];

const ContentWritingFaq = () => {
  const [activeIndex, setActiveIndex] = useState(1);

  const faqId = useId();
  const reducedMotion = useReducedMotion();

  const leftCol = faqs.slice(0, 3);
  const rightCol = faqs.slice(3, 6);

  const handleToggle = (id) => {
    setActiveIndex((prev) => (prev === id ? null : id));
  };

  const renderItem = (faq, index, fromX) => {
    const isOpen = activeIndex === faq.id;

    const questionId = `${faqId}-question-${faq.id}`;
    const answerId = `${faqId}-answer-${faq.id}`;

    return (
      <motion.article
        key={faq.id}
        initial={
          reducedMotion
            ? false
            : { opacity: 0, x: fromX }
        }
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: reducedMotion ? 0 : 0.6,
          delay: reducedMotion ? 0 : index * 0.08,
          ease: smoothEase,
        }}
        className={`
          relative border-b
          transition-colors duration-300
          ${
            isOpen
              ? "border-[#A3F7D2]"
              : "border-[#E5E5E5]"
          }
        `}
      >

        {/* FAQ QUESTION */}

        <h3>
          <button
            type="button"
            id={questionId}
            aria-expanded={isOpen}
            aria-controls={answerId}
            onClick={() => handleToggle(faq.id)}
            className="
              group w-full
              flex items-center justify-between
              gap-4 sm:gap-5
              py-6 sm:py-7
              text-left cursor-pointer
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-inset
              focus-visible:ring-[#287A58]
            "
          >

            {/* QUESTION NUMBER & TEXT */}

            <span className="flex items-start gap-4 sm:gap-5 min-w-0">

              <span
                style={headingFont}
                className={`
                  w-7 shrink-0
                  text-[20px] sm:text-[23px]
                  font-medium
                  leading-[1.4]
                  tabular-nums
                  transition-colors duration-300
                  ${
                    isOpen
                      ? "text-[#287A58]"
                      : "text-[#929292] group-hover:text-[#287A58]"
                  }
                `}
              >
                {faq.num}
              </span>

              <span
                className={`
                  text-[17px]
                  sm:text-[19px]
                  lg:text-[20px]
                  font-medium
                  leading-[1.5]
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

            </span>

            {/* PLUS / MINUS ICON */}

            <span
              aria-hidden="true"
              className={`
                relative w-6 h-6 shrink-0
                flex items-center justify-center
                transition-colors duration-300
                ${
                  isOpen
                    ? "text-[#287A58]"
                    : "text-[#555555] group-hover:text-[#287A58]"
                }
              `}
            >

              <AnimatePresence mode="wait" initial={false}>

                <motion.span
                  key={isOpen ? "minus" : "plus"}
                  initial={{
                    opacity: reducedMotion ? 1 : 0,
                    rotate: reducedMotion ? 0 : -90,
                  }}
                  animate={{
                    opacity: 1,
                    rotate: 0,
                  }}
                  exit={{
                    opacity: 0,
                    rotate: reducedMotion ? 0 : 90,
                  }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.15,
                    ease: smoothEase,
                  }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  {isOpen ? (
                    <Minus size={20} strokeWidth={1.8} />
                  ) : (
                    <Plus size={20} strokeWidth={1.8} />
                  )}
                </motion.span>

              </AnimatePresence>

            </span>

          </button>
        </h3>

        {/* EXPANDABLE FAQ ANSWER */}

        <div
          id={answerId}
          aria-labelledby={questionId}
          aria-hidden={!isOpen}
        >

          <AnimatePresence initial={false}>

            {isOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.3,
                  ease: smoothEase,
                }}
                className="overflow-hidden"
              >

                <div className="pl-[44px] sm:pl-[48px] pr-4 sm:pr-8 pb-7">

                  <p className="
                    text-[16px] sm:text-[17px]
                    text-[#666666]
                    leading-[1.85]
                  ">
                    {faq.answer}
                  </p>

                </div>

              </motion.div>
            )}

          </AnimatePresence>

        </div>

        {/* ACTIVE MINT ACCENT LINE */}

        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{
            scaleX: isOpen ? 1 : 0,
          }}
          transition={{
            duration: reducedMotion ? 0 : 0.4,
            ease: smoothEase,
          }}
          className="
            absolute bottom-[-1px] left-0
            w-full h-[2px]
            bg-[#A3F7D2]
            origin-left
            pointer-events-none
          "
        />

      </motion.article>
    );
  };

  return (
    <section
      id="content-writing-faq"
      style={{ fontFamily: '"Inter", sans-serif' }}
      className="
        relative overflow-hidden
        bg-white
        py-14 sm:py-16 lg:py-20
        border-b border-[#E5E5E5]
      "
    >

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* =====================================
            CENTERED SECTION HEADER
        ===================================== */}

        <motion.div
          initial={
            reducedMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: reducedMotion ? 0 : 0.7,
            ease: smoothEase,
          }}
          className="mx-auto max-w-[950px] text-center"
        >

          {/* SECTION LABEL */}

          <div className="flex items-center justify-center gap-3 mb-5">

            <span className="w-9 h-[3px] bg-[#A3F7D2] shrink-0" />

            <p className="
              text-xs sm:text-sm
              font-semibold uppercase
              tracking-[0.17em]
              text-[#287A58]
            ">
              CONTENT WRITING QUESTIONS
            </p>

            <span className="w-9 h-[3px] bg-[#A3F7D2] shrink-0" />

          </div>

          {/* MAIN HEADING */}

          <h2
            style={headingFont}
            className="
              font-medium
              text-[36px]
              sm:text-[46px]
              lg:text-[54px]
              leading-[1.15]
              tracking-[-0.035em]
              text-[#151515]
            "
          >
            Frequently Asked Questions

            <span className="block mt-1 text-[#287A58]">
              About Content Writing.
            </span>
          </h2>

          {/* SHORT SECTION DESCRIPTION */}

          <p className="
            mt-5
            max-w-[750px] mx-auto
            text-[16px]
            sm:text-[17px]
            lg:text-[18px]
            text-[#555555]
            leading-[1.8]
          ">
            Learn more about our writing process, SEO strategy,
            editorial standards, and how professionally written
            content can support your business goals.
          </p>

        </motion.div>

        {/* =====================================
            TWO-COLUMN FAQ ACCORDION
        ===================================== */}

        <div className="
          mt-10 sm:mt-12 lg:mt-14
          grid grid-cols-1 lg:grid-cols-2
          gap-0 lg:gap-14
          items-start
        ">

          {/* LEFT COLUMN */}

          <div className="w-full min-w-0 border-t border-[#E5E5E5]">

            {leftCol.map((faq, index) =>
              renderItem(faq, index, -30)
            )}

          </div>

          {/* RIGHT COLUMN */}

          <div className="w-full min-w-0 lg:border-t border-[#E5E5E5]">

            {rightCol.map((faq, index) =>
              renderItem(faq, index, 30)
            )}

          </div>

        </div>

      </div>

    </section>
  );
};

export default ContentWritingFaq;
