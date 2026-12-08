import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ClipboardCheck, Compass, Gauge, Layers } from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const techPillars = [
  {
    num: "01",
    title: "Technical SEO Audits",
    description:
      "We inspect your entire website for hidden technical issues affecting organic visibility—turning findings into a prioritized action roadmap.",
    icon: ClipboardCheck,
    chartTitle: "Overall Site Health Score",
    beforeScore: 48,
    afterScore: 98,
    metrics: [
      { label: "Error-Free Pages", before: 52, after: 99 },
      { label: "Redirect Cleanliness", before: 44, after: 97 },
      { label: "Meta & Tag Health", before: 58, after: 100 },
    ],
  },
  {
    num: "02",
    title: "Crawlability & Indexing",
    description:
      "We refine XML sitemaps, robots.txt, canonical tags, and indexing rules so Google discovers priority pages without duplicate waste.",
    icon: Compass,
    chartTitle: "Crawl & Index Efficiency",
    beforeScore: 54,
    afterScore: 99,
    metrics: [
      { label: "Priority Pages Indexed", before: 61, after: 100 },
      { label: "Canonical Accuracy", before: 49, after: 98 },
      { label: "Crawl Budget Efficiency", before: 52, after: 96 },
    ],
  },
  {
    num: "03",
    title: "Website Speed & Performance",
    description:
      "We diagnose Core Web Vitals bottlenecks, oversized scripts, and mobile layout shifts to make pages load fast and stay stable.",
    icon: Gauge,
    chartTitle: "Core Web Vitals Benchmark",
    beforeScore: 42,
    afterScore: 97,
    metrics: [
      { label: "Mobile Speed Score", before: 39, after: 96 },
      { label: "Visual Stability (CLS)", before: 48, after: 99 },
      { label: "Server Response (TTFB)", before: 45, after: 97 },
    ],
  },
  {
    num: "04",
    title: "Site Architecture & Structured Data",
    description:
      "We strengthen internal linking, URL hierarchy, and JSON-LD schema markup so search engines and AI clearly interpret your content.",
    icon: Layers,
    chartTitle: "Architecture & Schema Coverage",
    beforeScore: 50,
    afterScore: 98,
    metrics: [
      { label: "Internal Link Depth", before: 55, after: 98 },
      { label: "Valid Schema Markup", before: 32, after: 100 },
      { label: "Topical Hub Structure", before: 58, after: 97 },
    ],
  },
];

const TechnicalSeoChart = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = techPillars[activeIdx];

  return (
    <section
      style={{ paddingTop: "92px", paddingBottom: "96px" }}
      className="relative overflow-hidden bg-[#02040A] border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: smoothEase }}
          className="text-center max-w-3xl mx-auto"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5285F5]">
            OUR TECHNICAL SEO SERVICES
          </p>

          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[46px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#F5F7FA]">
            Improve the <span className="text-[#5285F5]">Technical Foundations</span>{" "}
            Behind Your Search Performance
          </h2>

          <p className="mt-4 text-[14.5px] sm:text-[16px] font-normal text-[#A5ADBC] leading-[1.72]">
            Search engines must crawl and understand your website before your
            content can compete. Our technical SEO fixes speed, indexing, and
            site architecture so priority pages rank cleanly.
          </p>
        </motion.div>

        {/* 2-Column Interactive Chart + 4-Layer List */}
        <div
          style={{ marginTop: "56px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-14 items-center"
        >
          {/* LEFT COLUMN: Live Animated Technical Benchmark Chart */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: smoothEase }}
            className="w-full"
          >
            <div className="rounded-2xl bg-[#070B16] border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.8)] overflow-hidden">
              {/* Chart Header */}
              <div
                style={{ padding: "22px 26px" }}
                className="bg-[#0B1224] border-b border-white/10 flex items-center justify-between gap-4"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-blue-400">
                    {current.num} · Diagnostic Benchmark
                  </span>
                  <h3 className="mt-1 text-lg font-semibold text-white">
                    {current.chartTitle}
                  </h3>
                </div>

                {/* Legend */}
                <div className="flex items-center gap-4 text-[11px] font-medium shrink-0">
                  <span className="flex items-center gap-1.5 text-slate-400">
                    <span className="w-2.5 h-2.5 rounded-sm bg-slate-600 inline-block" />
                    Before
                  </span>
                  <span className="flex items-center gap-1.5 text-white">
                    <span className="w-2.5 h-2.5 rounded-sm bg-blue-500 inline-block" />
                    After Fix
                  </span>
                </div>
              </div>

              {/* Animated Bar Chart Rows */}
              <div style={{ padding: "26px" }} className="space-y-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.num}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-5"
                  >
                    {current.metrics.map((m, idx) => (
                      <div key={m.label} className="space-y-2">
                        <div className="flex items-center justify-between text-xs sm:text-sm">
                          <span className="font-medium text-slate-200">
                            {m.label}
                          </span>
                          <span className="font-semibold tabular-nums">
                            <span className="text-slate-500">{m.before}%</span>
                            <span className="text-slate-600 mx-1.5">→</span>
                            <span className="text-blue-400">{m.after}%</span>
                          </span>
                        </div>

                        {/* Track with Before & After Animated Bars */}
                        <div className="space-y-1.5">
                          {/* Before Bar */}
                          <div className="h-2 w-full rounded-full bg-white/5 overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${m.before}%` }}
                              transition={{
                                duration: 0.55,
                                delay: idx * 0.08,
                                ease: smoothEase,
                              }}
                              className="h-full rounded-full bg-slate-600"
                            />
                          </div>

                          {/* After Bar */}
                          <div className="h-2.5 w-full rounded-full bg-white/5 overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${m.after}%` }}
                              transition={{
                                duration: 0.75,
                                delay: 0.1 + idx * 0.08,
                                ease: smoothEase,
                              }}
                              className="h-full rounded-full bg-gradient-to-r from-blue-600 to-blue-400"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>

                {/* Crisp White Bottom Score Comparison Strip */}
                <div
                  style={{ padding: "16px 20px", marginTop: "24px" }}
                  className="rounded-xl bg-white text-[#04070F] flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Average Audit Lift
                    </p>
                    <p className="text-sm font-bold text-[#04070F]">
                      {current.title}
                    </p>
                  </div>

                  <div className="flex items-baseline gap-2 shrink-0">
                    <span className="text-sm font-semibold text-slate-400 line-through tabular-nums">
                      {current.beforeScore}/100
                    </span>
                    <span className="text-2xl font-bold text-blue-600 tabular-nums">
                      {current.afterScore}/100
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: 4 Interactive Technical Layers (Box-Free Hairline List) */}
          <div className="w-full min-w-0 border-t border-b border-white/12 divide-y divide-white/12">
            {techPillars.map((pillar, idx) => {
              const IconComponent = pillar.icon;
              const isSelected = idx === activeIdx;

              return (
                <motion.div
                  key={pillar.num}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.08,
                    ease: smoothEase,
                  }}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  style={{ padding: "22px 18px" }}
                  className={`relative cursor-pointer transition-colors duration-200 ${
                    isSelected ? "bg-[#070E1F]" : "hover:bg-white/[0.02]"
                  }`}
                >
                  {/* Gliding Left Blue Indicator */}
                  {isSelected && (
                    <motion.span
                      layoutId="tech-chart-active-bar"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500"
                    />
                  )}

                  <div className="flex items-start gap-4">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? "bg-blue-600 text-white"
                          : "bg-white/5 border border-white/10 text-blue-400"
                      }`}
                    >
                      <IconComponent className="w-5 h-5" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3
                          className={`text-base sm:text-lg font-semibold tracking-tight ${
                            isSelected ? "text-white" : "text-slate-200"
                          }`}
                        >
                          {pillar.title}
                        </h3>
                        <span
                          className={`text-xs font-bold tracking-widest ${
                            isSelected ? "text-blue-400" : "text-slate-500"
                          }`}
                        >
                          {pillar.num}
                        </span>
                      </div>

                      <p className="mt-1.5 text-xs sm:text-sm text-[#A5ADBC] leading-relaxed">
                        {pillar.description}
                      </p>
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

export default TechnicalSeoChart;