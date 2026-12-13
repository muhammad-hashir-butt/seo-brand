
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
    question: "What is web analytics, and why does my business need it?",
    answer:
      "Web analytics helps you understand where your visitors come from, how they interact with your website, and which actions contribute to your business goals. It allows you to evaluate marketing performance, identify improvement opportunities, and make better decisions using meaningful data.",
  },
  {
    id: 2,
    num: "02",
    question: "Can you set up or fix my existing Google Analytics 4 tracking?",
    answer:
      "Yes. We provide complete Google Analytics 4 setup, Google Tag Manager integration, and analytics audits. We identify missing events, duplicate tags, and tracking errors to improve data reliability and configure measurement around your business objectives.",
  },
  {
    id: 3,
    num: "03",
    question: "Can you track phone calls, enquiries, and online purchases?",
    answer:
      "Yes. We configure conversion tracking for phone calls, contact forms, appointment bookings, and eCommerce purchases. This helps you understand which marketing channels contribute to valuable customer actions and recorded revenue.",
  },
  {
    id: 4,
    num: "04",
    question: "How does web analytics help improve SEO and paid advertising?",
    answer:
      "Web analytics helps identify which traffic sources, campaigns, and landing pages contribute to conversions. Combined with Google Search Console and advertising data, these insights support better SEO strategies, campaign optimization, and marketing budget allocation.",
  },
  {
    id: 5,
    num: "05",
    question: "Do you provide custom dashboards and ongoing performance reports?",
    answer:
      "Yes. We create customized dashboards using tools such as Looker Studio, bringing your important website and marketing metrics into one place. We also offer ongoing monitoring, monthly reporting, and recommendations based on your website's performance.",
  },
  {
    id: 6,
    num: "06",
    question: "How much does web analytics setup cost, and how long does it take?",
    answer:
      "Pricing and timelines depend on your website's complexity, existing tracking configuration, and reporting requirements. Standard implementations may take several business days, while advanced tracking requires additional configuration and testing. We assess your requirements before providing a customized proposal.",
  },
];

const WebAnalyticsFaq = () => {
  const [activeIndex, setActiveIndex] = useState(1);

  const faqId = useId();
  const reduceMotion = useReducedMotion();

  const leftCol = faqs.slice(0, 3);
  const rightCol = faqs.slice(3, 6);

  const handleToggle = (id) => {
    setActiveIndex((prev) => (prev === id ? null : id));
  };

  const renderItem = (faq, idx, fromX) => {
    const isOpen = activeIndex === faq.id;

    const questionId = `${faqId}-question-${faq.id}`;
    const answerId = `${faqId}-answer-${faq.id}`;

    return (
      <motion.article
        key={faq.id}
        initial={
          reduceMotion
            ? false
            : { opacity: 0, x: fromX }
        }
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: reduceMotion ? 0 : 0.6,
          delay: reduceMotion ? 0 : idx * 0.08,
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
                    opacity: reduceMotion ? 1 : 0,
                    rotate: reduceMotion ? 0 : -90,
                  }}
                  animate={{
                    opacity: 1,
                    rotate: 0,
                  }}
                  exit={{
                    opacity: 0,
                    rotate: reduceMotion ? 0 : 90,
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.15,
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
                  duration: reduceMotion ? 0 : 0.3,
                  ease: smoothEase,
                }}
                className="overflow-hidden"
              >

                <div className="pl-[44px] sm:pl-[48px] pr-4 sm:pr-8 pb-7">

                  <p
                    className="
                      text-[16px] sm:text-[17px]
                      text-[#666666]
                      leading-[1.85]
                    "
                  >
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
            duration: reduceMotion ? 0 : 0.4,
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
      id="web-analytics-faq"
      style={{
        fontFamily: '"Inter", sans-serif',
      }}
      className="
        relative overflow-hidden
        bg-white
        py-20 sm:py-24 lg:py-28
        border-b border-[#E5E5E5]
      "
    >

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* CENTERED SECTION HEADER */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: reduceMotion ? 0 : 0.7,
            ease: smoothEase,
          }}
          className="mx-auto max-w-[950px] text-center"
        >

          {/* SECTION LABEL */}

          <div className="flex items-center justify-center gap-3 mb-5">

            <span className="w-9 h-[3px] bg-[#A3F7D2] shrink-0" />

            <p
              className="
                text-xs sm:text-sm
                font-semibold uppercase
                tracking-[0.17em]
                text-[#287A58]
              "
            >
              WEB ANALYTICS QUESTIONS
            </p>

            <span className="w-9 h-[3px] bg-[#A3F7D2] shrink-0" />

          </div>

          {/* MAIN HEADING */}

          <h2
            style={headingFont}
            className="
              font-medium
              text-[38px]
              sm:text-[48px]
              lg:text-[58px]
              leading-[1.15]
              tracking-[-0.035em]
              text-[#151515]
            "
          >
            Frequently Asked Questions

            <span className="block mt-1 text-[#287A58]">
              About Web Analytics.
            </span>

          </h2>

          {/* SECTION DESCRIPTION */}

          <p
            className="
              mt-6
              max-w-[780px] mx-auto
              text-[17px]
              sm:text-[18px]
              lg:text-[19px]
              text-[#555555]
              leading-[1.85]
            "
          >
            Understand how website analytics, conversion
            tracking, and performance reporting can help
            you measure your marketing efforts and make
            better decisions for your business.
          </p>

        </motion.div>

        {/* TWO-COLUMN FAQ LAYOUT */}

        <div
          className="
            mt-12 sm:mt-14 lg:mt-16
            grid grid-cols-1 lg:grid-cols-2
            gap-0 lg:gap-14
            items-start
          "
        >

          {/* LEFT COLUMN */}

          <div className="w-full min-w-0 border-t border-[#E5E5E5]">

            {leftCol.map((faq, idx) =>
              renderItem(faq, idx, -30)
            )}

          </div>

          {/* RIGHT COLUMN */}

          <div className="w-full min-w-0 lg:border-t border-[#E5E5E5]">

            {rightCol.map((faq, idx) =>
              renderItem(faq, idx, 30)
            )}

          </div>

        </div>

      </div>

    </section>
  );
};

export default WebAnalyticsFaq;
