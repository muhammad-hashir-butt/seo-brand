import React, { useState } from "react";
import { motion } from "framer-motion";
import { Search, Settings, Link2, Check } from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const seoPillars = [
  {
    number: "01",
    title: "Keyword & On-Page Strategy",
    description:
      "We target commercial keywords with real buyer intent—restructuring your service pages, headings, and copy to convert searchers into calls.",
    items: [
      "Competitor keyword gap mapping",
      "Buyer-intent landing page optimization",
      "Meta titles, schema & internal linking",
    ],
    icon: Search,
    enterX: -40,
  },
  {
    number: "02",
    title: "Technical SEO Foundation",
    description:
      "Clean site architecture and sub-second page speeds ensure Google crawls, indexes, and rewards your highest-margin pages effortlessly.",
    items: [
      "Crawl errors & redirect cleanup",
      "Core Web Vitals speed optimization",
      "Structured JSON-LD schema markup",
    ],
    icon: Settings,
    enterX: 0,
  },
  {
    number: "03",
    title: "Authority & Link Building",
    description:
      "Competitive keywords require real domain trust. We earn white-hat editorial backlinks and brand citations competitors cannot easily copy.",
    items: [
      "Editorial outreach & niche placements",
      "Digital PR & local authority citations",
      "Backlink profile & anchor monitoring",
    ],
    icon: Link2,
    enterX: 40,
  },
];

const roadmap = [
  {
    phase: "MONTH 01",
    title: "Audit & Quick Wins",
    detail:
      "Deep technical crawl, analytics/call tracking setup, and fixing immediate ranking blockers.",
  },
  {
    phase: "MONTH 02",
    title: "Pages & Content Build",
    detail:
      "Rebuilding commercial service pages, local landing hubs, and high-intent search copy.",
  },
  {
    phase: "MONTH 03+",
    title: "Authority & Compounding ROI",
    detail:
      "Consistent editorial backlinks, AI search visibility, and conversion tuning for steady leads.",
  },
];

const SeoMethodology = () => {
  const [activePillar, setActivePillar] = useState(0);

  return (
    <section
      style={{ paddingTop: "92px", paddingBottom: "96px" }}
      className="relative overflow-hidden bg-[#02040A] border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Top Asymmetric Header */}
        <div
          style={{ marginBottom: "52px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end"
        >
          <motion.div
            initial={{ opacity: 0, x: -45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: smoothEase }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5285F5]">
              HOW OUR SEO WORKS
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[46px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#F5F7FA]">
              A Complete SEO System Built to{" "}
              <span className="text-[#5285F5]">Outrank Competitors</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, x: 45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.1, ease: smoothEase }}
            className="text-[15px] sm:text-[16px] font-normal text-[#A5ADBC] leading-[1.75]"
          >
            Ranking on page one requires more than publishing blog posts. We
            align on-page relevance, technical speed, and domain authority so
            your business wins sustainable traffic and booked revenue.
          </motion.p>
        </div>

        {/* 3 Interactive SEO Pillar Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {seoPillars.map((pillar, idx) => {
            const IconComponent = pillar.icon;
            const isActive = idx === activePillar;

            return (
              <motion.div
                key={pillar.number}
                initial={{ opacity: 0, x: pillar.enterX, y: idx === 1 ? 24 : 0 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.08,
                  ease: smoothEase,
                }}
                whileHover={{ y: -6 }}
                onMouseEnter={() => setActivePillar(idx)}
                onClick={() => setActivePillar(idx)}
                style={{ padding: "32px" }}
                className={`rounded-2xl border cursor-pointer transition-colors duration-300 flex flex-col justify-between ${
                  isActive
                    ? "bg-white text-[#04070F] border-white shadow-[0_20px_50px_rgba(37,99,235,0.2)]"
                    : "bg-[#070B16] text-white border-white/12 hover:border-blue-500/50"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors ${
                        isActive
                          ? "bg-blue-600 text-white"
                          : "bg-[#0F182E] border border-blue-500/30 text-blue-400"
                      }`}
                    >
                      <IconComponent className="w-5 h-5" />
                    </div>

                    <span
                      className={`text-2xl font-bold tracking-tight ${
                        isActive ? "text-slate-200" : "text-white/15"
                      }`}
                    >
                      {pillar.number}
                    </span>
                  </div>

                  <h3
                    className={`text-xl font-semibold tracking-tight mb-3 ${
                      isActive ? "text-[#04070F]" : "text-white"
                    }`}
                  >
                    {pillar.title}
                  </h3>

                  <p
                    className={`text-sm leading-relaxed mb-6 ${
                      isActive ? "text-slate-600" : "text-slate-400"
                    }`}
                  >
                    {pillar.description}
                  </p>
                </div>

                <ul
                  className={`pt-5 border-t space-y-2.5 ${
                    isActive ? "border-slate-200" : "border-white/10"
                  }`}
                >
                  {pillar.items.map((point) => (
                    <li
                      key={point}
                      className={`flex items-start gap-2.5 text-xs sm:text-sm font-medium ${
                        isActive ? "text-slate-800" : "text-slate-300"
                      }`}
                    >
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          isActive ? "text-blue-600" : "text-blue-400"
                        }`}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        {/* 90-Day Execution Roadmap Bar */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: smoothEase }}
          style={{ marginTop: "56px", padding: "32px" }}
          className="rounded-2xl bg-[#060A15] border border-white/12"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-6 border-b border-white/10">
            <h3 className="text-base sm:text-lg font-semibold text-white">
              What Happens in Your First 90 Days
            </h3>
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">
              Transparent Monthly Execution
            </span>
          </div>

          <div className="relative pt-6">
            {/* Animated Blue Timeline Line */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, ease: smoothEase }}
              style={{ transformOrigin: "left" }}
              className="hidden lg:block h-[2px] w-full bg-gradient-to-r from-blue-600 via-blue-400 to-white/30 mb-6"
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {roadmap.map((step, idx) => (
                <motion.div
                  key={step.phase}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.12,
                    ease: smoothEase,
                  }}
                >
                  <span className="text-xs font-bold tracking-widest text-blue-500">
                    {step.phase}
                  </span>
                  <h4 className="mt-1.5 text-base font-semibold text-white">
                    {step.title}
                  </h4>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {step.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SeoMethodology;