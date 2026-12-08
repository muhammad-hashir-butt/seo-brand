import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sliders,
  MousePointerClick,
  GitBranch,
  BarChart2,
  Check,
} from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const analyticsTabs = [
  {
    id: "setup",
    num: "01",
    tabLabel: "Analytics Setup",
    title: "Analytics Setup & Configuration",
    description:
      "We configure Google Analytics 4 and Google Tag Manager cleanly around your business goals—fixing duplicate firing, filtering internal traffic, and ensuring accurate baseline reporting.",
    deliverables: [
      "Clean GA4 & Google Tag Manager architecture",
      "Cross-domain & subdomain session stitching",
      "Bot filtering & internal IP exclusions",
    ],
    icon: Sliders,
    panelTag: "GA4 DIAGNOSTIC STATUS",
    panelTitle: "Tracking Infrastructure Health",
    rows: [
      { label: "GA4 Property & Data Stream", status: "Verified", percent: 100 },
      { label: "Google Tag Manager Container", status: "Active", percent: 100 },
      { label: "Google Search Console Sync", status: "Connected", percent: 100 },
    ],
  },
  {
    id: "events",
    num: "02",
    tabLabel: "Event Tracking",
    title: "Event & Conversion Tracking",
    description:
      "We track the exact actions that generate revenue—including phone call clicks, consultation form submissions, calendar bookings, and eCommerce purchases.",
    deliverables: [
      "Click-to-call & lead form conversion events",
      "Call tracking integration with keyword source",
      "Qualified lead value & goal attribution",
    ],
    icon: MousePointerClick,
    panelTag: "CONVERSION FUNNEL",
    panelTitle: "Monthly Organic Funnel Flow",
    rows: [
      { label: "Organic Search Visits", status: "14,200", percent: 100 },
      { label: "High-Intent Service Views", status: "4,850", percent: 68 },
      { label: "Booked Calls & Forms", status: "312 Leads", percent: 38 },
    ],
  },
  {
    id: "journey",
    num: "03",
    tabLabel: "Visitor Journey",
    title: "Visitor Behavior & Journey Analysis",
    description:
      "We analyze landing page engagement, scroll depth, and drop-off points so you know which pages convert visitors and where friction is costing you enquiries.",
    deliverables: [
      "Landing page engagement & exit diagnostics",
      "Scroll depth & CTA click heat insights",
      "Mobile vs desktop conversion gap review",
    ],
    icon: GitBranch,
    panelTag: "PAGE ENGAGEMENT",
    panelTitle: "Top Converting Landing Paths",
    rows: [
      { label: "/services/seo (Avg. 4m 12s)", status: "5.8% Conv.", percent: 88 },
      { label: "/services/local-seo (Avg. 3m 48s)", status: "6.4% Conv.", percent: 94 },
      { label: "/our-work (Avg. 3m 15s)", status: "4.2% Conv.", percent: 72 },
    ],
  },
  {
    id: "reporting",
    num: "04",
    tabLabel: "ROI Reporting",
    title: "Reporting & Marketing Insights",
    description:
      "We turn scattered analytics metrics into clear executive dashboards—connecting SEO, AI Search, and PPC directly to pipeline growth so decisions are backed by data.",
    deliverables: [
      "Channel-by-channel ROI & pipeline breakdown",
      "Automated monthly live Looker Studio reports",
      "Clear next-month optimization priorities",
    ],
    icon: BarChart2,
    panelTag: "CHANNEL ATTRIBUTION",
    panelTitle: "Attributed Qualified Lead Share",
    rows: [
      { label: "Organic Search & SEO", status: "62% Leads", percent: 62 },
      { label: "Google Maps & Local SEO", status: "24% Leads", percent: 24 },
      { label: "Google Ads & Direct", status: "14% Leads", percent: 14 },
    ],
  },
];

const WebAnalyticsConsole = () => {
  const [activeTab, setActiveTab] = useState(0);
  const current = analyticsTabs[activeTab];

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
            OUR WEB ANALYTICS SERVICES
          </p>

          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[46px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#F5F7FA]">
            Understand <span className="text-[#5285F5]">Your Visitors</span> and{" "}
            <br className="hidden sm:block" />
            Measure What Matters
          </h2>

          <p className="mt-4 text-[14.5px] sm:text-[16px] font-normal text-[#A5ADBC] leading-[1.72]">
            Website data becomes valuable when it answers real business
            questions. Our analytics specialists track traffic, behavior, and
            conversions—turning raw numbers into clear decisions.
          </p>
        </motion.div>

        {/* 4 Interactive Horizontal Selector Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: smoothEase }}
          style={{ marginTop: "48px" }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 max-w-4xl mx-auto"
        >
          {analyticsTabs.map((tab, idx) => {
            const IconComponent = tab.icon;
            const isActive = idx === activeTab;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(idx)}
                style={{ padding: "14px 16px" }}
                className={`relative rounded-xl border text-left transition-colors cursor-pointer flex items-center gap-3 overflow-hidden ${
                  isActive
                    ? "border-blue-500 text-white"
                    : "bg-[#070B16] border-white/12 text-slate-400 hover:text-white hover:border-white/25"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="analytics-console-tab"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-blue-600 z-0"
                  />
                )}
                <IconComponent className="relative z-10 w-4 h-4 shrink-0" />
                <div className="relative z-10 min-w-0">
                  <span className="block text-[10px] font-bold opacity-75">
                    {tab.num}
                  </span>
                  <span className="block text-xs sm:text-sm font-semibold truncate">
                    {tab.tabLabel}
                  </span>
                </div>
              </button>
            );
          })}
        </motion.div>

        {/* Unified Interactive Dual-Panel Console */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: smoothEase }}
          style={{ marginTop: "28px", padding: "32px" }}
          className="rounded-3xl bg-[#070B16] border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.75)]"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: smoothEase }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center"
            >
              {/* LEFT SIDE: Detailed Explanation & Deliverables */}
              <div className="space-y-5">
                <span className="text-xs font-bold uppercase tracking-widest text-[#5285F5]">
                  Stage {current.num}
                </span>

                <h3 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                  {current.title}
                </h3>

                <p className="text-sm sm:text-base text-[#A5ADBC] leading-relaxed">
                  {current.description}
                </p>

                <ul className="pt-2 space-y-3">
                  {current.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm font-medium text-slate-200"
                    >
                      <Check className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* RIGHT SIDE: Crisp White Live Metrics View */}
              <div
                style={{ padding: "28px" }}
                className="rounded-2xl bg-white text-[#04070F] shadow-xl space-y-5"
              >
                <div className="border-b border-slate-200 pb-3.5">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-blue-600">
                    {current.panelTag}
                  </p>
                  <h4 className="mt-1 text-lg font-bold text-[#04070F]">
                    {current.panelTitle}
                  </h4>
                </div>

                <div className="space-y-4">
                  {current.rows.map((row, rIdx) => (
                    <div key={row.label} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs sm:text-sm font-semibold">
                        <span className="text-slate-700">{row.label}</span>
                        <span className="text-blue-600 tabular-nums">
                          {row.status}
                        </span>
                      </div>

                      <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${row.percent}%` }}
                          transition={{
                            duration: 0.7,
                            delay: rIdx * 0.08,
                            ease: smoothEase,
                          }}
                          className="h-full rounded-full bg-blue-600"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default WebAnalyticsConsole;