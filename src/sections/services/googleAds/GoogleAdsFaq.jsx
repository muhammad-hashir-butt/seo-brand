
import React, { useState, useId } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import { Plus, Minus, ArrowUpRight } from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const headingFont = {
  fontFamily: '"Playfair Display", Georgia, serif',
};

const faqs = [
  {
    id: 1,
    number: "01",
    question: "What is Google Ads and how does PPC advertising work?",
    answer:
      "Google Ads allows businesses to advertise across Google Search and other eligible advertising channels. Pay-per-click (PPC) typically means paying when someone clicks your advertisement, although other billing models are available. We develop targeted campaigns around your audience, business objectives, and valuable customer actions.",
  },
  {
    id: 2,
    number: "02",
    question: "How much should I spend on Google Ads?",
    answer:
      "Your advertising budget depends on your industry, competition, target location, keyword costs, and business objectives. We recommend a suitable starting budget based on these factors and refine spending as performance data becomes available. Advertising spend and PPC management fees are separate costs.",
  },
  {
    id: 3,
    number: "03",
    question: "What is included in your Google Ads management services?",
    answer:
      "Our services include campaign research, account setup, keyword planning, audience targeting, ad copywriting, bid management, negative keywords, conversion tracking, and ongoing optimization. We manage Search, Display, Shopping, YouTube, Performance Max, and eligible remarketing campaigns according to your business requirements.",
  },
  {
    id: 4,
    number: "04",
    question: "How long does it take to see results from Google Ads?",
    answer:
      "Campaigns can begin generating traffic once they are approved and launched. However, consistent performance requires sufficient data, testing, and optimization. Results depend on your budget, industry competition, landing page quality, and customer demand. We focus on measurable improvement rather than guaranteed results.",
  },
  {
    id: 5,
    number: "05",
    question: "Can you improve my existing campaigns and reduce wasted spending?",
    answer:
      "Yes. We review your existing campaign structure, keyword targeting, bidding strategies, search terms, and historical performance. Through negative keyword management, audience refinement, budget adjustments, and ongoing optimization, we aim to reduce unnecessary spending and attract more relevant customer opportunities.",
  },
  {
    id: 6,
    number: "06",
    question: "Will I own my account and receive performance reports?",
    answer:
      "Our recommended approach is to manage campaigns through an account owned by your business. This allows you to retain access to billing, campaign settings, and historical data. We configure relevant conversion tracking and provide agreed performance reports covering clicks, CPC, CTR, conversions, CPA, and ROAS where revenue tracking is available.",
  },
];

const GoogleAdsFaq = () => {
  const [activeIndex, setActiveIndex] = useState(1);

  const faqId = useId();
  const reducedMotion = useReducedMotion();

  const leftCol = faqs.slice(0, 3);
  const rightCol = faqs.slice(3, 6);

  const handleToggle = (id) => {
    setActiveIndex((prev) => (prev === id ? null : id));
  };

  const getTransition = (delay = 0, duration = 0.6) => ({
    duration: reducedMotion ? 0 : duration,
    delay: reducedMotion ? 0 : delay,
    ease: smoothEase,
  });

  const renderFaq = (faq, index, direction) => {
    const isOpen = activeIndex === faq.id;

    const questionId = `${faqId}-question-${faq.id}`;
    const answerId = `${faqId}-answer-${faq.id}`;

    return (
      <motion.article
        key={faq.id}
        initial={
          reducedMotion
            ? false
            : { opacity: 0, x: direction }
        }
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={getTransition(index * 0.08)}
        className="relative border-b border-[#E5E5E5]"
      >
        {/* FAQ QUESTION */}
        <h3>
          <button
            id={questionId}
            type="button"
            aria-expanded={isOpen}
            aria-controls={answerId}
            onClick={() => handleToggle(faq.id)}
            className="group flex w-full items-center justify-between gap-4 sm:gap-5 py-5 sm:py-6 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#287A58]"
          >
            <span className="flex min-w-0 items-start gap-4 sm:gap-5">

              {/* QUESTION NUMBER */}
              <span
                style={headingFont}
                className={`
                  w-7 shrink-0 text-[21px] sm:text-[24px]
                  font-medium leading-[1.4] tabular-nums
                  transition-colors duration-300
                  ${
                    isOpen
                      ? "text-[#287A58]"
                      : "text-[#929292] group-hover:text-[#287A58]"
                  }
                `}
              >
                {faq.number}
              </span>

              {/* QUESTION TEXT */}
              <span
                className={`
                  text-[17px] sm:text-[19px] lg:text-[20px]
                  font-medium leading-[1.5]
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
                relative flex h-7 w-7 shrink-0
                items-center justify-center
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
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{
                    opacity: 0,
                    rotate: reducedMotion ? 0 : 90,
                  }}
                  transition={getTransition(0, 0.15)}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  {isOpen ? (
                    <Minus size={21} strokeWidth={1.7} />
                  ) : (
                    <Plus size={21} strokeWidth={1.7} />
                  )}
                </motion.span>
              </AnimatePresence>
            </span>
          </button>
        </h3>

        {/* EXPANDABLE ANSWER */}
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
                transition={getTransition(0, 0.32)}
                className="overflow-hidden"
              >
                <div className="pl-[44px] sm:pl-[48px] pr-3 sm:pr-7 pb-6 sm:pb-7">
                  <p className="text-[16px] sm:text-[17px] text-[#666666] leading-[1.8]">
                    {faq.answer}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ACTIVE MINT ACCENT */}
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{ scaleX: isOpen ? 1 : 0 }}
          transition={getTransition(0, 0.4)}
          className="pointer-events-none absolute bottom-[-1px] left-0 h-[2px] w-full origin-left bg-[#A3F7D2]"
        />
      </motion.article>
    );
  };

  return (
    <section
      id="google-ads-faq"
      style={{ fontFamily: '"Inter", sans-serif' }}
      className="relative overflow-hidden bg-white py-14 sm:py-16 lg:py-20 border-b border-[#E5E5E5]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* SECTION HEADER */}
        <motion.div
          initial={
            reducedMotion
              ? false
              : { opacity: 0, y: 22 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={getTransition()}
          className="mx-auto max-w-[950px] text-center"
        >
          {/* SECTION LABEL */}
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-[3px] w-9 shrink-0 bg-[#A3F7D2]" />

            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#287A58]">
              GOOGLE ADS & PPC QUESTIONS
            </p>

            <span className="h-[3px] w-9 shrink-0 bg-[#A3F7D2]" />
          </div>

          {/* MAIN HEADING */}
          <h2
            style={headingFont}
            className="text-[36px] sm:text-[46px] lg:text-[54px] font-medium leading-[1.15] tracking-[-0.035em] text-[#151515]"
          >
            Frequently Asked Questions

            <span className="mt-1 block text-[#287A58]">
              About Google Ads Management.
            </span>
          </h2>

          {/* SHORT DESCRIPTION */}
          <p className="mx-auto mt-5 max-w-[750px] text-[16px] sm:text-[17px] lg:text-[18px] leading-[1.8] text-[#555555]">
            Learn more about our PPC management services,
            advertising budgets, campaign optimization, and
            how we measure meaningful business results.
          </p>
        </motion.div>

        {/* TWO-COLUMN FAQ ACCORDION */}
        <div className="mt-9 sm:mt-11 lg:mt-12 grid grid-cols-1 lg:grid-cols-2 items-start gap-0 lg:gap-14">

          {/* LEFT COLUMN */}
          <div className="min-w-0 w-full border-t border-[#E5E5E5]">
            {leftCol.map((faq, index) =>
              renderFaq(faq, index, -25)
            )}
          </div>

          {/* RIGHT COLUMN */}
          <div className="min-w-0 w-full lg:border-t border-[#E5E5E5]">
            {rightCol.map((faq, index) =>
              renderFaq(faq, index, 25)
            )}
          </div>

        </div>

        {/* COMPACT CONTACT LINK */}
        <motion.div
          initial={
            reducedMotion
              ? false
              : { opacity: 0, y: 15 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={getTransition(0.1)}
          className="mt-8 sm:mt-10 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-2 sm:gap-4 text-center"
        >
          <p className="text-[15px] sm:text-[16px] text-[#666666] leading-relaxed">
            Have more questions about your advertising strategy?
          </p>

          <a
            href="/#contact"
            className="group inline-flex items-center justify-center gap-2 text-[15px] sm:text-[16px] font-semibold text-[#287A58] transition-colors duration-300 hover:text-[#151515] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#287A58] focus-visible:ring-offset-4"
          >
            Let's Talk About Your Campaign

            <ArrowUpRight
              aria-hidden="true"
              size={19}
              strokeWidth={1.7}
              className="shrink-0 transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
            />
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default GoogleAdsFaq;
