
import React, { useState, useId } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
  {
    question: "How do I know if Google Analytics is tracking my website correctly?",
    answer:
      "We conduct a detailed analytics audit to check your tracking configuration, event accuracy, duplicate tags, and conversion measurements. This helps identify tracking issues and ensures that your business decisions are based on reliable data.",
  },
  {
    question: "Can you set up Google Analytics 4 for my business?",
    answer:
      "Yes. We provide Google Analytics 4 setup and configuration, including Google Tag Manager integration, custom events, key events, and conversion tracking tailored to your website and business objectives.",
  },
  {
    question: "What should my business track besides website visitors?",
    answer:
      "Beyond website traffic, we recommend tracking user engagement, form submissions, phone clicks, purchases, customer journeys, traffic sources, and conversion rates. These metrics provide a clearer understanding of your website's actual performance.",
  },
  {
    question: "Can Google Analytics show which marketing campaigns generate leads?",
    answer:
      "Yes. With proper campaign tagging, event tracking, and attribution reporting, Google Analytics can help identify which marketing channels and campaigns contribute to enquiries, conversions, and customer acquisition.",
  },
  {
    question: "How can website tracking help improve my Google Ads results?",
    answer:
      "Accurate conversion tracking helps you understand which campaigns, keywords, and landing pages generate valuable customer actions. These insights support better campaign optimization, budget allocation, and advertising decisions.",
  },
  {
    question: "Can analytics help me understand why visitors leave without contacting my business?",
    answer:
      "By analyzing engagement metrics, navigation patterns, conversion funnels, and behavioral data, we can identify potential friction points and recommend improvements to your website's user experience and conversion journey.",
  },
  {
    question: "Do you provide custom Google Analytics dashboards and monthly reports?",
    answer:
      "Yes. We create customized dashboards and performance reports using tools such as Looker Studio. Our reports focus on meaningful business metrics and provide clear insights into traffic, engagement, conversions, and marketing performance.",
  },
  {
    question: "Can Google Analytics track sales and customer journeys on my online store?",
    answer:
      "Yes. We implement eCommerce tracking to measure product views, add-to-cart actions, checkout activity, purchases, and revenue. This helps you better understand customer behavior and identify opportunities to improve your online store.",
  },
  {
    question: "How much does Google Analytics setup and consulting cost?",
    answer:
      "Pricing depends on the complexity of your website, existing analytics configuration, tracking requirements, and reporting needs. We assess your requirements before recommending a solution and providing a customized proposal.",
  },
  {
    question: "How long does Google Analytics setup take, and can you provide ongoing support?",
    answer:
      "The timeline depends on the scope and complexity of your implementation. Standard setups may take several business days, while advanced tracking requires additional testing. We can also provide ongoing monitoring, reporting, and analytics maintenance.",
  },
  {
    question: "Can Google Analytics help improve my SEO and organic traffic?",
    answer:
      "Google Analytics helps measure organic traffic, landing page performance, user engagement, and conversions. Combined with Google Search Console, these insights can help identify content opportunities and guide your SEO strategy.",
  },
];

const WebAnalyticsFaq = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const faqId = useId();
  const reduceMotion = useReducedMotion();

  const handleToggle = (index) => {
    setActiveIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="web-analytics-faq"
      className="bg-[#02040A] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">

        {/* Section heading */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="mx-auto mb-12 max-w-3xl text-center"
        >
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-blue-400 sm:text-xs">
            Website Analytics Questions
          </span>

          <h2 className="mt-4 text-[30px] font-semibold leading-[1.15] tracking-tight text-white sm:text-[42px] lg:text-[46px]">
            Frequently Asked{" "}
            <span className="text-blue-500">Questions</span>

            <span className="mt-1 block">
              About Web Analytics Services
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-[650px] text-sm leading-relaxed text-slate-400 sm:text-[15px] sm:leading-[1.8]">
            Learn how accurate measurement, useful reporting, and data
            analysis can help you understand your audience, evaluate
            marketing results, and improve your website.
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
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: reduceMotion ? 0 : Math.min(index * 0.04, 0.2),
                }}
                className={`overflow-hidden rounded-md border transition-colors duration-300 ${
                  isOpen
                    ? "border-blue-500/40 bg-[#0A101C]"
                    : "border-white/10 bg-[#080C14] hover:border-white/25 hover:bg-[#0B101A]"
                }`}
              >
                <h3>
                  <button
                    type="button"
                    id={questionId}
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
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.25,
                        ease: "easeInOut",
                      }}
                      className={`flex shrink-0 items-center justify-center ${
                        isOpen
                          ? "text-blue-400"
                          : "text-slate-500 group-hover:text-white"
                      }`}
                    >
                      <Plus size={19} strokeWidth={1.7} />
                    </motion.span>
                  </button>
                </h3>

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
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-5 sm:px-6 sm:pb-6">
                          <div className="mb-4 h-px bg-white/10" />

                          <p className="max-w-[780px] text-[13.5px] leading-[1.85] text-slate-400 sm:text-[14px]">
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

export default WebAnalyticsFaq;
