
import React, { useState, useId } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import { Plus } from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const localFaqs = [
  {
    id: 1,
    num: "01",
    question: "How long does it take to rank in the Google Map Pack?",
    answer:
      "Local SEO is an ongoing process. Initial improvements may become noticeable within 30 to 60 days, while more competitive locations may require several months of consistent optimization. Results depend on your business location, competition, website condition, and existing online presence.",
  },
  {
    id: 2,
    num: "02",
    question:
      "Does Local SEO work for service-area businesses without a storefront?",
    answer:
      "Yes. Businesses such as plumbers, electricians, contractors, HVAC companies, and mobile service providers can benefit from Local SEO without having a public storefront. We optimize eligible Google Business Profiles, service-area information, and location-specific website pages to help customers discover your services.",
  },
  {
    id: 3,
    num: "03",
    question: "How much do Google reviews impact local search rankings?",
    answer:
      "Customer reviews play an important role in local visibility and customer confidence. Genuine reviews, positive customer experiences, and professional responses can strengthen your online reputation and help potential customers make informed decisions when comparing nearby businesses.",
  },
  {
    id: 4,
    num: "04",
    question: "Can you optimize my existing Google Business Profile?",
    answer:
      "Absolutely. We can work with your existing Google Business Profile to improve business categories, service descriptions, contact information, opening hours, photos, and regular updates. Our approach follows Google's business profile guidelines to support a reliable and accurate online presence.",
  },
  {
    id: 5,
    num: "05",
    question:
      "What is the difference between Local SEO and standard organic SEO?",
    answer:
      "Local SEO focuses on helping customers discover businesses within specific geographic areas through Google Maps and location-based searches. Standard organic SEO focuses on improving website visibility across relevant search results. Both strategies work together to support your business's overall online presence.",
  },
  {
    id: 6,
    num: "06",
    question: "How do you track calls and leads from Local SEO?",
    answer:
      "We monitor available Google Business Profile performance data, phone call tracking, website traffic, direction requests, and form enquiries. Regular reporting helps you understand customer engagement, identify valuable opportunities, and evaluate the progress of your Local SEO campaign.",
  },
];

const LocalSeoFaq = () => {
  const [openId, setOpenId] = useState(1);

  const reducedMotion = useReducedMotion();
  const faqId = useId();

  const leftCol = localFaqs.slice(0, 3);
  const rightCol = localFaqs.slice(3, 6);

  const toggleFaq = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const renderItem = (faq, fromX, idx) => {
    const isOpen = openId === faq.id;

    const questionId = `${faqId}-question-${faq.id}`;
    const answerId = `${faqId}-answer-${faq.id}`;

    return (
      <motion.article
        key={faq.id}
        initial={{
          opacity: reducedMotion ? 1 : 0,
          x: reducedMotion ? 0 : fromX,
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
          delay: reducedMotion ? 0 : idx * 0.08,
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
            id={questionId}
            type="button"
            onClick={() => toggleFaq(faq.id)}
            aria-expanded={isOpen}
            aria-controls={answerId}
            className="
              group w-full
              flex items-center justify-between
              gap-4 sm:gap-5
              py-6 sm:py-7
              text-left cursor-pointer
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-[#287A58]
              focus-visible:ring-offset-4
            "
          >

            {/* NUMBER AND QUESTION */}
            <span className="flex items-start gap-4 sm:gap-5 min-w-0">

              {/* QUESTION NUMBER */}
              <span
                className={`
                  font-serif font-medium
                  text-[20px] sm:text-[23px]
                  leading-[1.4]
                  tabular-nums shrink-0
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

              {/* QUESTION TEXT */}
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

            {/* PLUS / MINUS ICON — NO BOX */}
            <span
              aria-hidden="true"
              className={`
                relative w-6 h-6
                flex items-center justify-center
                shrink-0
                transition-colors duration-300
                ${
                  isOpen
                    ? "text-[#287A58]"
                    : "text-[#555555] group-hover:text-[#287A58]"
                }
              `}
            >

              {/* HORIZONTAL LINE */}
              <span className="absolute w-[18px] h-[2px] rounded-full bg-current" />

              {/* ANIMATED VERTICAL LINE */}
              <motion.span
                initial={false}
                animate={{
                  scaleY: isOpen ? 0 : 1,
                  rotate: isOpen ? 90 : 0,
                }}
                transition={{
                  duration: reducedMotion ? 0 : 0.25,
                  ease: smoothEase,
                }}
                className="absolute w-[2px] h-[18px] rounded-full bg-current"
              />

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

                <div className="pl-[40px] sm:pl-[48px] pr-5 sm:pr-9 pb-7">

                  <p
                    className="
                      text-[16px]
                      sm:text-[17px]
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
      id="local-seo-faq"
      className="
        relative overflow-hidden
        bg-white
        py-20 sm:py-24 lg:py-28
        border-b border-[#E5E5E5]
      "
    >

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* =====================================
            CENTERED SECTION HEADER
        ===================================== */}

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
          className="text-center max-w-[850px] mx-auto"
        >

          {/* SECTION LABEL */}
          <div className="flex items-center justify-center gap-3 mb-6">

            <span className="w-9 h-[3px] bg-[#A3F7D2]" />

            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.17em] text-[#287A58]">

              LOCAL SEO QUESTIONS

            </p>

            <span className="w-9 h-[3px] bg-[#A3F7D2]" />

          </div>

          {/* MAIN HEADING */}
          <h2
            className="
              font-serif font-medium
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

              About Local SEO.

            </span>

          </h2>

          {/* SECTION DESCRIPTION */}
          <p
            className="
              mt-6
              max-w-[750px] mx-auto
              text-[17px]
              sm:text-[18px]
              lg:text-[19px]
              text-[#555555]
              leading-[1.85]
            "
          >

            Understand how Local SEO works, what it takes to
            improve your Google Maps visibility, how customer
            reviews influence your online presence, and how
            we measure your business's progress.

          </p>

        </motion.div>

        {/* =====================================
            TWO-COLUMN EDITORIAL FAQ
            NO CARDS OR BOXES
        ===================================== */}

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
              renderItem(faq, -30, idx)
            )}

          </div>

          {/* RIGHT COLUMN */}
          <div className="w-full min-w-0 lg:border-t border-[#E5E5E5]">

            {rightCol.map((faq, idx) =>
              renderItem(faq, 30, idx)
            )}

          </div>

        </div>

      </div>

    </section>
  );
};

export default LocalSeoFaq;
