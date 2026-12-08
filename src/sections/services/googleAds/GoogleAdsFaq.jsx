
import React, { useState, useId } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import { Plus, ArrowUpRight } from "lucide-react";

const faqs = [
  {
    question:
      "What is Google Ads and how does PPC advertising work?",
    answer:
      "Google Ads is an online advertising platform that allows businesses to promote their products and services across Google Search and other eligible advertising channels. Pay-per-click (PPC) advertising typically involves paying when someone clicks your advertisement. Campaigns can also use other bidding and billing models depending on their objectives. At RankApex, we develop campaigns around relevant audiences, business goals, and measurable customer actions.",
  },
  {
    question:
      "How much should my business spend on Google Ads?",
    answer:
      "Your advertising budget depends on your industry, competition, target location, keyword costs, and business objectives. We evaluate these factors before recommending a suitable starting budget. As performance data becomes available, we can refine budget allocation and prioritize campaigns that demonstrate stronger business value.",
  },
  {
    question:
      "What is included in your Google Ads management services?",
    answer:
      "Our PPC management services cover campaign research, account configuration, keyword planning, audience targeting, ad copywriting, bidding strategy, negative keyword management, conversion tracking, and ongoing optimization. We also evaluate campaign performance and provide reporting based on the agreed scope of your advertising project.",
  },
  {
    question:
      "How long does it take to see results from Google Ads?",
    answer:
      "Google Ads campaigns can begin generating traffic once they are approved and launched. However, achieving consistent and meaningful performance requires sufficient campaign data, testing, and optimization. Results depend on your industry, advertising budget, competition, landing page quality, and customer demand. We focus on ongoing improvement rather than promising immediate or guaranteed results.",
  },
  {
    question:
      "Can you manage and improve my existing Google Ads account?",
    answer:
      "Yes. If you already have an active Google Ads account, we can review its campaign structure, keyword targeting, bidding strategies, conversion tracking, and historical performance. This helps us identify inefficient spending, tracking issues, and opportunities to improve campaign relevance and budget allocation.",
  },
  {
    question:
      "How do you reduce wasted advertising spend?",
    answer:
      "We regularly analyze search terms, identify irrelevant traffic, manage negative keywords, review audience targeting, and evaluate campaign performance. By refining bids, placements, and budget distribution, we aim to reduce inefficient spending and focus your advertising investment on more relevant customer opportunities.",
  },
  {
    question:
      "Do you set up conversion tracking for Google Ads campaigns?",
    answer:
      "Yes. Accurate conversion tracking is an important part of PPC management. Depending on your business requirements and technical setup, we can configure tracking for contact form submissions, phone calls, appointment bookings, online purchases, and other valuable website interactions using Google Ads, Google Analytics 4, and Google Tag Manager.",
  },
  {
    question:
      "Which types of Google Ads campaigns do you manage?",
    answer:
      "Our advertising services include Google Search Ads, Display Ads, Shopping Ads, YouTube advertising, Performance Max campaigns, and remarketing where eligible. We recommend campaign types based on your target audience, products or services, advertising objectives, available creative assets, and budget.",
  },
  {
    question:
      "Can Google Ads help my local business generate more leads?",
    answer:
      "Google Ads can help local businesses reach potential customers actively searching for services within specific geographic areas. Through location targeting, relevant local keywords, compelling advertisements, and conversion tracking, we develop campaigns designed to attract enquiries from customers within your service area.",
  },
  {
    question:
      "Will I retain ownership of my Google Ads account?",
    answer:
      "Our recommended approach is to manage advertising campaigns through an account owned by your business. This helps you maintain access to campaign settings, billing information, historical performance data, and advertising assets. Account access and management responsibilities are established during project onboarding.",
  },
  {
    question:
      "How much do Google Ads management services cost?",
    answer:
      "PPC management pricing depends on the number of campaigns, advertising budget, targeting requirements, industry competition, and the level of ongoing management required. Advertising spend and management fees are separate costs. We review your business objectives and campaign requirements before providing a customized service proposal.",
  },
  {
    question:
      "Do you provide ongoing campaign performance reports?",
    answer:
      "Performance reporting helps you understand how your advertising investment is being used. Depending on the agreed reporting scope, we review metrics such as impressions, clicks, click-through rate, cost per click, conversions, cost per acquisition, and return on ad spend where revenue tracking is available. These insights help guide future campaign improvements.",
  },
];

const ease = [0.22, 1, 0.36, 1];

const GoogleAdsFaq = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const reducedMotion = useReducedMotion();
  const faqId = useId();

  const handleToggle = (index) => {
    setActiveIndex((current) =>
      current === index ? null : index
    );
  };

  return (
    <section
      id="google-ads-faq"
      className="ppc-faq-section"
    >
      <div className="ppc-faq-container">

        {/* Section heading */}
        <motion.div
          initial={
            reducedMotion
              ? false
              : { opacity: 0, y: 22 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease }}
          className="ppc-faq-heading"
        >
          <span className="ppc-faq-eyebrow">
            Google Ads & PPC Questions
          </span>

          <h2>
            Frequently Asked{" "}
            <span>Questions</span>

            <strong>
              About Google Ads Management
            </strong>
          </h2>

          <p>
            Everything you need to know about paid
            advertising, campaign management, advertising
            budgets, and measuring your marketing
            performance. Discover how our PPC services
            can support your business objectives.
          </p>
        </motion.div>

        {/* FAQ accordion */}
        <div className="ppc-faq-list">

          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            const questionId =
              `${faqId}-question-${index}`;

            const answerId =
              `${faqId}-answer-${index}`;

            return (
              <motion.article
                key={faq.question}
                initial={
                  reducedMotion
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
                  delay: reducedMotion
                    ? 0
                    : Math.min(index * 0.04, 0.2),
                  ease,
                }}
                className={`ppc-faq-item ${
                  isOpen ? "is-open" : ""
                }`}
              >

                {/* Question */}
                <h3 className="ppc-faq-question-heading">
                  <button
                    id={questionId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => handleToggle(index)}
                    className="ppc-faq-question"
                  >
                    <span>
                      {faq.question}
                    </span>

                    <motion.span
                      animate={{
                        rotate: isOpen ? 45 : 0,
                      }}
                      transition={{
                        duration: reducedMotion
                          ? 0
                          : 0.25,
                        ease: "easeInOut",
                      }}
                      className="ppc-faq-icon"
                    >
                      <Plus
                        size={19}
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </motion.span>
                  </button>
                </h3>

                {/* Expandable answer */}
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
                          duration: reducedMotion
                            ? 0
                            : 0.32,
                          ease,
                        }}
                        className="ppc-faq-answer-wrapper"
                      >
                        <div className="ppc-faq-answer">

                          <div className="ppc-faq-answer-line" />

                          <p>{faq.answer}</p>

                        </div>
                      </motion.div>
                    )}

                  </AnimatePresence>
                </div>

              </motion.article>
            );
          })}

        </div>

        {/* Bottom contact information */}
        <motion.div
          initial={
            reducedMotion
              ? false
              : { opacity: 0, y: 15 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease }}
          className="ppc-faq-contact"
        >
          <p>
            Have more questions about your
            advertising strategy?
          </p>

          <a href="/#contact">
            Let's Talk About Your Campaign

            <ArrowUpRight
              size={16}
              strokeWidth={1.8}
            />
          </a>
        </motion.div>

      </div>

      <style>{`
        .ppc-faq-section {
          position: relative;
          background: #02040A;
          padding: 85px 0 95px;
          color: #FFFFFF;
        }

        .ppc-faq-section * {
          box-sizing: border-box;
        }

        .ppc-faq-container {
          width: 100%;
          max-width: 1050px;
          padding: 0 32px;
          margin: 0 auto;
        }

        /* Section heading */

        .ppc-faq-heading {
          max-width: 850px;
          margin: 0 auto 42px;
          text-align: center;
        }

        .ppc-faq-eyebrow {
          display: inline-block;
          color: #5084E8;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }

        .ppc-faq-heading h2 {
          margin: 17px 0 0;
          color: #FFFFFF;
          font-size: clamp(30px, 3.5vw, 46px);
          line-height: 1.18;
          font-weight: 600;
          letter-spacing: -1.2px;
        }

        .ppc-faq-heading h2 > span {
          color: #5084E8;
        }

        .ppc-faq-heading h2 > strong {
          display: block;
          margin-top: 4px;
          color: #FFFFFF;
          font-weight: 600;
        }

        .ppc-faq-heading > p {
          max-width: 650px;
          margin: 20px auto 0;
          color: #94A3B8;
          font-size: 15px;
          line-height: 1.85;
        }

        /* FAQ list */

        .ppc-faq-list {
          max-width: 920px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 9px;
        }

        .ppc-faq-item {
          overflow: hidden;
          background: #080C14;
          border: 1px solid #232B38;
          border-radius: 6px;
          transition:
            border-color 0.25s ease,
            background-color 0.25s ease;
        }

        .ppc-faq-item:hover {
          border-color: #3A485C;
          background: #0B101A;
        }

        .ppc-faq-item.is-open {
          background: #0D1523;
          border-color: #34578A;
        }

        /* Question */

        .ppc-faq-question-heading {
          margin: 0;
          padding: 0;
        }

        .ppc-faq-question {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          width: 100%;
          min-height: 61px;
          padding: 18px 23px;
          border: 0;
          background: transparent;
          font-family: inherit;
          font-size: 14px;
          font-weight: 500;
          line-height: 1.6;
          color: #E2E8F0;
          text-align: left;
          cursor: pointer;
          transition: color 0.25s ease;
        }

        .ppc-faq-question > span:first-child {
          flex: 1;
          min-width: 0;
        }

        .ppc-faq-question:hover {
          color: #FFFFFF;
        }

        .ppc-faq-item.is-open
        .ppc-faq-question {
          color: #6095F5;
        }

        .ppc-faq-question:focus-visible {
          outline: 2px solid #5084E8;
          outline-offset: -3px;
          border-radius: 5px;
        }

        .ppc-faq-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          width: 22px;
          height: 22px;
          color: #64748B;
          transition: color 0.25s ease;
        }

        .ppc-faq-question:hover
        .ppc-faq-icon {
          color: #E2E8F0;
        }

        .ppc-faq-item.is-open
        .ppc-faq-icon {
          color: #6095F5;
        }

        /* Answer */

        .ppc-faq-answer-wrapper {
          overflow: hidden;
        }

        .ppc-faq-answer {
          padding: 0 23px 22px;
        }

        .ppc-faq-answer-line {
          width: 100%;
          height: 1px;
          background: #273449;
          margin-bottom: 16px;
        }

        .ppc-faq-answer p {
          max-width: 820px;
          margin: 0;
          color: #A1AAB9;
          font-size: 14px;
          font-weight: 400;
          line-height: 1.85;
        }

        /* Bottom contact */

        .ppc-faq-contact {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 10px 15px;
          margin-top: 30px;
          text-align: center;
        }

        .ppc-faq-contact p {
          margin: 0;
          color: #94A3B8;
          font-size: 13px;
          line-height: 1.7;
        }

        .ppc-faq-contact a {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #6095F5;
          font-size: 13px;
          font-weight: 500;
          text-decoration: none;
          transition: color 0.25s ease;
        }

        .ppc-faq-contact a svg {
          flex-shrink: 0;
          transition: transform 0.25s ease;
        }

        .ppc-faq-contact a:hover {
          color: #93B9FF;
        }

        .ppc-faq-contact a:hover svg {
          transform: translate(2px, -2px);
        }

        .ppc-faq-contact a:focus-visible {
          outline: 2px solid #5084E8;
          outline-offset: 4px;
        }

        /* Tablet */

        @media (max-width: 850px) {
          .ppc-faq-section {
            padding: 65px 0;
          }

          .ppc-faq-container {
            padding: 0 24px;
          }

          .ppc-faq-heading {
            margin-bottom: 35px;
          }
        }

        /* Mobile */

        @media (max-width: 520px) {
          .ppc-faq-section {
            padding: 55px 0 65px;
          }

          .ppc-faq-container {
            padding: 0 18px;
          }

          .ppc-faq-heading h2 {
            font-size: 30px;
            letter-spacing: -0.8px;
          }

          .ppc-faq-heading > p {
            font-size: 14px;
            margin-top: 17px;
          }

          .ppc-faq-list {
            gap: 8px;
          }

          .ppc-faq-question {
            min-height: 58px;
            padding: 15px 16px;
            gap: 15px;
            font-size: 13px;
          }

          .ppc-faq-answer {
            padding: 0 16px 18px;
          }

          .ppc-faq-answer p {
            font-size: 13px;
            line-height: 1.8;
          }

          .ppc-faq-contact {
            flex-direction: column;
            gap: 8px;
            margin-top: 24px;
          }
        }

        /* Reduced motion accessibility */

        @media (prefers-reduced-motion: reduce) {
          .ppc-faq-section *,
          .ppc-faq-section *::before,
          .ppc-faq-section *::after {
            transition: none !important;
          }

          .ppc-faq-contact a:hover svg {
            transform: none;
          }
        }
      `}</style>

    </section>
  );
};

export default GoogleAdsFaq;
