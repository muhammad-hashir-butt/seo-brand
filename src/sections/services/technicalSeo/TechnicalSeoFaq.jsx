
import React, { useState, useId } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import { Plus, Minus } from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const techFaqs = [
  {
    id: 1,
    num: "01",
    question:
      "How do I know if technical SEO issues are affecting my website?",
    answer:
      "Common warning signs include slow-loading pages, important pages missing from Google search results, broken links, duplicate content, and poor mobile performance. A comprehensive technical SEO audit helps identify these underlying issues and determines which improvements should be prioritized.",
  },
  {
    id: 2,
    num: "02",
    question:
      "What is included in your Technical SEO audit?",
    answer:
      "Our technical SEO audit covers website crawlability, indexing status, XML sitemaps, robots.txt files, Core Web Vitals, broken links, redirect chains, canonical tags, mobile usability, internal linking, and structured data. We organize our findings into a clear action plan based on your website's requirements.",
  },
  {
    id: 3,
    num: "03",
    question:
      "Can you improve website speed without redesigning my website?",
    answer:
      "Yes. Many website performance issues can be addressed without changing your existing design. We optimize images, unnecessary scripts, caching, plugins, and other technical resources to improve loading speed and responsiveness while preserving your website's appearance wherever possible.",
  },
  {
    id: 4,
    num: "04",
    question:
      "What is crawl budget and why is it important?",
    answer:
      "Crawl budget refers to the resources search engines allocate to discovering and crawling your website. For larger websites, unnecessary URLs, duplicate pages, and redirect chains can reduce crawling efficiency. We improve your website structure to help search engines focus on important content.",
  },
  {
    id: 5,
    num: "05",
    question:
      "How does structured data help Google and AI search engines?",
    answer:
      "Structured data provides machine-readable information about your website, including your services, products, organization, and business locations. It helps search engines interpret your content more accurately and can make eligible pages qualify for enhanced search results. It does not guarantee visibility in AI-generated answers.",
  },
  {
    id: 6,
    num: "06",
    question:
      "How soon can I see improvements after technical SEO fixes?",
    answer:
      "Some technical improvements, such as faster loading times, can become noticeable shortly after implementation. Search visibility and indexing changes may take several weeks or longer as search engines recrawl your website. Results depend on your existing website condition, competition, and the improvements implemented.",
  },
];

const TechnicalSeoFaq = () => {
  const [openId, setOpenId] = useState(1);

  const reducedMotion = useReducedMotion();
  const faqId = useId();

  const leftCol = techFaqs.slice(0, 3);
  const rightCol = techFaqs.slice(3, 6);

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

            {/* QUESTION NUMBER AND TEXT */}
            <span className="flex items-start gap-4 sm:gap-5 min-w-0">

              <span
                style={{
                  fontFamily: '"Playfair Display", Georgia, serif',
                }}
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

            {/* PLUS / MINUS ICON */}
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
                    <Minus
                      className="w-5 h-5"
                      strokeWidth={1.8}
                    />
                  ) : (
                    <Plus
                      className="w-5 h-5"
                      strokeWidth={1.8}
                    />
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

                <div className="pl-[44px] sm:pl-[48px] pr-5 sm:pr-9 pb-7">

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
      id="technical-seo-faq"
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
          className="text-center max-w-[950px] mx-auto"
        >

          {/* SECTION LABEL */}
          <div className="flex items-center justify-center gap-3 mb-6">

            <span className="w-9 h-[3px] bg-[#A3F7D2] shrink-0" />

            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.17em] text-[#287A58]">

              TECHNICAL SEO QUESTIONS

            </p>

            <span className="w-9 h-[3px] bg-[#A3F7D2] shrink-0" />

          </div>

          {/* MAIN HEADING */}
          <h2
            style={{
              fontFamily: '"Playfair Display", Georgia, serif',
            }}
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

              About Technical SEO.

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

            Get a clearer understanding of technical SEO,
            website audits, crawling and indexing, Core Web
            Vitals, and how technical improvements help
            create a healthier website for search engines
            and your customers.

          </p>

        </motion.div>

        {/* =====================================
            TWO-COLUMN FAQ LAYOUT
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

export default TechnicalSeoFaq;
