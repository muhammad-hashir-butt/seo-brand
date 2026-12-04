import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, Wrench, PenTool, LineChart, CheckCircle2, ArrowRight } from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const reasons = [
  {
    number: "01",
    title: "Strategic SEO Approach",
    summary:
      "Your roadmap reflects your services, margins, and local competition—using real search intent and data to prioritize what drives revenue.",
    deepDetail:
      "Instead of chasing broad, low-converting blog traffic, we map high-intent commercial queries directly to your core service and revenue pages first.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Technical Expertise",
    summary:
      "We pinpoint crawling, indexing, and Core Web Vitals bottlenecks, then deploy clean technical fixes that unlock higher search visibility.",
    deepDetail:
      "From structured JSON-LD schema and canonical tags to mobile load speed under 1 second, search engines crawl and index your site without friction.",
    icon: Wrench,
  },
  {
    number: "03",
    title: "Content-Driven Strategy",
    summary:
      "We strengthen existing pages and uncover content gaps that answer real customer questions, build authority, and win AI citations.",
    deepDetail:
      "Every page is structured to rank in Google organic results while earning brand citations inside ChatGPT, Perplexity, and AI Overviews.",
    icon: PenTool,
  },
  {
    number: "04",
    title: "Ongoing Optimization",
    summary:
      "We track keyword movement, organic traffic, and booked leads every month—refining priorities as algorithms and your market evolve.",
    deepDetail:
      "Clear monthly reporting ties every ranking gain directly to phone calls and form enquiries, with transparent next-step recommendations.",
    icon: LineChart,
  },
];

const promises = [
  "No rigid long-term lock-in contracts",
  "100% white-hat technical & editorial execution",
  "Full ownership of your content, links & data",
];

const SeoWhyChooseUs = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      style={{ paddingTop: "92px", paddingBottom: "96px" }}
      className="relative overflow-hidden bg-[#02040A] border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* LEFT COLUMN: Editorial Copy + Crisp White Promise Card */}
          <motion.div
            initial={{ opacity: 0, x: -55 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: smoothEase }}
            className="w-full space-y-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5285F5]">
              WHY WORK WITH US
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-semibold leading-[1.12] tracking-[-0.03em]">
              <span className="text-[#F5F7FA]">Why Businesses Choose </span>
              <span className="text-[#5285F5]">RankApex</span>
              <span className="text-[#F5F7FA]"> for SEO Services</span>
            </h2>

            <p className="text-[15px] sm:text-[16.5px] font-normal text-[#A5ADBC] leading-[1.75]">
              We bring technical site engineering, commercial content planning,
              and ongoing analytics together in one coordinated system. Our
              off-page SEO focuses on credible editorial mentions and digital PR
              rather than spammy links—building durable rankings that last.
            </p>

            {/* Crisp White Touch Promise Box */}
            <div
              style={{ marginTop: "28px", padding: "28px" }}
              className="rounded-2xl bg-white text-[#04070F] shadow-2xl space-y-4"
            >
              <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
                OUR STANDARD OF WORK
              </p>

              <div className="space-y-3">
                {promises.map((point) => (
                  <div
                    key={point}
                    className="flex items-center gap-2.5 text-sm font-semibold text-slate-800"
                  >
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-slate-200">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#04070F] hover:text-blue-600 transition-colors group"
                >
                  <span>Book Your Free SEO Consultation</span>
                  <ArrowRight className="w-4 h-4 text-blue-600 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: 4 Interactive Expandable Content Pillars */}
          <div className="w-full space-y-4">
            {reasons.map((item, idx) => {
              const IconComponent = item.icon;
              const isActive = idx === activeIndex;

              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, x: 55 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.08,
                    ease: smoothEase,
                  }}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  style={{ padding: "24px 26px" }}
                  className={`relative rounded-2xl border cursor-pointer overflow-hidden transition-colors duration-250 ${
                    isActive
                      ? "bg-[#081229] border-blue-500 shadow-[0_12px_35px_rgba(37,99,235,0.18)]"
                      : "bg-[#060A15] border-white/12 hover:border-blue-500/40"
                  }`}
                >
                  {/* Animated Gliding Left Active Bar */}
                  {isActive && (
                    <motion.span
                      layoutId="why-choose-active-bar"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute left-0 top-0 bottom-0 w-1.5 bg-blue-500"
                    />
                  )}

                  <div className="flex items-start gap-4">
                    {/* Icon Badge */}
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-200 ${
                        isActive
                          ? "bg-blue-600 text-white"
                          : "bg-white/5 border border-white/10 text-blue-400"
                      }`}
                    >
                      <IconComponent className="w-5 h-5" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="text-lg font-semibold text-white tracking-tight">
                          {item.title}
                        </h3>
                        <span
                          className={`text-xs font-bold tracking-widest ${
                            isActive ? "text-blue-400" : "text-slate-500"
                          }`}
                        >
                          {item.number}
                        </span>
                      </div>

                      <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                        {item.summary}
                      </p>

                      {/* Smooth Expanding Deeper SEO Detail */}
                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: smoothEase }}
                            className="overflow-hidden"
                          >
                            <div className="mt-3 pt-3 border-t border-white/10 text-xs sm:text-[13px] text-blue-200 leading-relaxed">
                              {item.deepDetail}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SeoWhyChooseUs;