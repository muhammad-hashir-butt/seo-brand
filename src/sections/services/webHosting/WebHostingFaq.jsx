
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
    number: "01",
    question: "What is managed web hosting?",
    answer:
      "Managed web hosting means our technical team takes care of your hosting environment, including server maintenance, security updates, website backups, and performance monitoring. This allows you to focus on running your business without managing everyday hosting responsibilities.",
  },
  {
    id: 2,
    number: "02",
    question: "Can you migrate my existing website?",
    answer:
      "Yes. We provide website migration assistance, including transferring website files, databases, and relevant configurations. Our migration process includes careful planning and testing to minimize disruption. Migration costs and requirements are confirmed before the transfer begins.",
  },
  {
    id: 3,
    number: "03",
    question: "How do you ensure website reliability and uptime?",
    answer:
      "Our managed hosting approach combines infrastructure monitoring, server maintenance, and efficient resource management to support website availability. Specific uptime commitments depend on your selected hosting plan and service agreement.",
  },
  {
    id: 4,
    number: "04",
    question: "How often are website backups performed?",
    answer:
      "We provide scheduled backups of website files and databases to help protect your business against accidental changes, technical failures, and unsuccessful updates. Backup frequency, retention periods, and recovery options depend on your hosting plan.",
  },
  {
    id: 5,
    number: "05",
    question: "How do you keep my website secure?",
    answer:
      "Our hosting approach includes security monitoring, software updates, encrypted connections, and firewall configurations where supported. These measures help reduce security risks and maintain a better-protected hosting environment for your business.",
  },
  {
    id: 6,
    number: "06",
    question: "Can my hosting plan grow with my business?",
    answer:
      "Yes. As your website traffic, content, and business requirements grow, we can review your hosting configuration and recommend suitable resource upgrades. Our goal is to help your website maintain reliable performance as your requirements evolve.",
  },
];

const WebHostingFaq = () => {
  const [activeIndex, setActiveIndex] = useState(1);
  const reducedMotion = useReducedMotion();
  const faqId = useId();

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
                className={`w-7 shrink-0 text-[21px] sm:text-[24px] font-medium leading-[1.4] tabular-nums transition-colors duration-300 ${
                  isOpen
                    ? "text-[#287A58]"
                    : "text-[#929292] group-hover:text-[#287A58]"
                }`}
              >
                {faq.number}
              </span>

              {/* QUESTION TEXT */}
              <span
                className={`text-[17px] sm:text-[19px] lg:text-[20px] font-medium leading-[1.5] transition-colors duration-300 ${
                  isOpen
                    ? "text-[#287A58]"
                    : "text-[#151515] group-hover:text-[#287A58]"
                }`}
              >
                {faq.question}
              </span>
            </span>

            {/* PLUS / MINUS ICON */}
            <span
              aria-hidden="true"
              className={`relative flex h-7 w-7 shrink-0 items-center justify-center transition-colors duration-300 ${
                isOpen
                  ? "text-[#287A58]"
                  : "text-[#555555] group-hover:text-[#287A58]"
              }`}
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
                transition={getTransition(0, 0.32)}
                className="overflow-hidden"
              >
                <div className="pl-[44px] sm:pl-[48px] pr-3 sm:pr-7 pb-6 sm:pb-7">
                  <p className="text-[16px] sm:text-[17px] leading-[1.8] text-[#666666]">
                    {faq.answer}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ACTIVE MINT UNDERLINE */}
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
      id="web-hosting-faq"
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
              MANAGED WEB HOSTING QUESTIONS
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
              About Web Hosting.
            </span>
          </h2>

          {/* SECTION DESCRIPTION */}
          <p className="mx-auto mt-5 max-w-[740px] text-[16px] sm:text-[17px] lg:text-[18px] leading-[1.8] text-[#555555]">
            Learn more about our managed hosting services,
            website migration, security, backups, and how we
            support a reliable online experience for your business.
          </p>
        </motion.div>

        {/* TWO-COLUMN FAQ ACCORDION */}
        <div className="mt-9 sm:mt-11 lg:mt-12 grid grid-cols-1 lg:grid-cols-2 items-start gap-0 lg:gap-14">

          {/* LEFT COLUMN */}
          <div className="w-full min-w-0 border-t border-[#E5E5E5]">
            {leftCol.map((faq, index) =>
              renderFaq(faq, index, -25)
            )}
          </div>

          {/* RIGHT COLUMN */}
          <div className="w-full min-w-0 lg:border-t border-[#E5E5E5]">
            {rightCol.map((faq, index) =>
              renderFaq(faq, index, 25)
            )}
          </div>

        </div>
      </div>
    </section>
  );
};

export default WebHostingFaq;
