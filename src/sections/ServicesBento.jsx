import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  BadgeCheck,
  Search,
  Mic,
  Globe,
  Navigation,
  Bookmark,
  Star,
  MessageSquare,
  BarChart3,
  ArrowRight,
  PhoneCall,
  Check,
  Settings,
  Target,
  TrendingUp,
} from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const chartPath =
  "M0 92 L36 86 L72 88 L108 74 L144 77 L180 62 L216 66 L252 46 L288 42 L324 31 L360 22";

const chartAreaPath = `${chartPath} L360 110 L0 110 Z`;

const quarterPoints = [
  { label: "Q1", value: 24, growth: "+12%", cx: 72, cy: 88 },
  { label: "Q2", value: 38, growth: "+21%", cx: 180, cy: 62 },
  { label: "Q3", value: 52, growth: "+29%", cx: 252, cy: 46 },
  { label: "Q4", value: 68, growth: "+38%", cx: 360, cy: 22 },
];

const aiTabs = [
  {
    id: "google",
    label: "Google AI",
    question: "What should I look for in a reliable SEO agency?",
    answer:
      "Look for a clear strategy, relevant industry experience, transparent reporting, and realistic expectations. A good SEO partner should explain what they are improving and how progress will be measured.",
  },
  {
    id: "chatgpt",
    label: "ChatGPT",
    question: "How can customers discover my business online?",
    answer:
      "A well-structured website, useful service information, consistent business details, and credible online references can help customers and search systems understand what your business offers.",
  },
  {
    id: "perplexity",
    label: "Perplexity",
    question: "What helps a business appear in AI search answers?",
    answer:
      "Helpful content, clear answers to customer questions, structured website information, and credible references can improve how search systems understand your business. AI visibility is not guaranteed.",
  },
];

const bottomPillars = [
  {
    step: "01",
    title: "Technical SEO",
    description:
      "Improve website speed, mobile usability, indexing, and technical structure so search engines can access your important pages.",
    icon: Settings,
  },
  {
    step: "02",
    title: "Keyword & Content SEO",
    description:
      "Target the search terms your customers actually use and create useful content that answers their questions.",
    icon: Search,
  },
  {
    step: "03",
    title: "Local SEO",
    description:
      "Improve your Google Business Profile, local pages, and business information to help nearby customers find you.",
    icon: Navigation,
  },
  {
    step: "04",
    title: "Authority & Trust",
    description:
      "Build website credibility through relevant backlinks, genuine reviews, useful information, and consistent brand mentions.",
    icon: BadgeCheck,
  },
];

// Smoothly animates towards any selected target amount
const RevenueCounter = ({ target }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [amount, setAmount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let frame = 0;
    const startVal = amount;
    const diff = target - startVal;
    const totalFrames = 24;

    const timer = setInterval(() => {
      frame += 1;

      if (frame >= totalFrames) {
        setAmount(target);
        clearInterval(timer);
      } else {
        setAmount(
          Math.round(startVal + (diff * frame) / totalFrames)
        );
      }
    }, 20);

    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {amount}
    </span>
  );
};

const ServicesBento = () => {
  const [siteMode, setSiteMode] = useState("after");
  const [activeAiTab, setActiveAiTab] = useState(0);
  const [activeQuarter, setActiveQuarter] = useState(3);

  const chartRef = useRef(null);
  const chartInView = useInView(chartRef, {
    once: true,
    amount: 0.3,
  });

  const currentPoint = quarterPoints[activeQuarter];

  return (
    <section
      id="work"
      className="relative overflow-hidden bg-white py-20 lg:py-28 border-t border-[#e5e5e5]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: smoothEase }}
          className="max-w-3xl mb-12 lg:mb-14"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-[#555555]">
            HOW SEO SUPPORTS YOUR BUSINESS
          </p>

          <h2 className="mt-2.5 text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#151515] leading-tight tracking-tight">
            Turn Online Searches Into
            <span className="bg-[#A3F7D2] px-2 ml-2">
              Business Opportunities
            </span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#555555] leading-relaxed max-w-2xl">
            SEO is more than getting your website to appear on Google.
            It is about helping the right people discover your business,
            understand your services, trust your brand, and take action.
            We bring together website optimization, search visibility,
            local SEO, and performance tracking to support that journey.
          </p>
        </motion.div>

        <div className="space-y-6">

          {/* ROW 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

            {/* CARD 1: Before / After SEO Comparison */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: smoothEase }}
              className="lg:col-span-7 rounded-2xl bg-white border border-[#e5e5e5] hover:border-[#A3F7D2] overflow-hidden flex flex-col justify-between transition-colors duration-200 shadow-[0_8px_30px_rgba(0,0,0,0.04)]"
            >

              <div className="bg-[#151515] border-b border-white/10 p-6 space-y-5">

                <div className="flex flex-wrap items-center justify-between gap-3">

                  <span className="text-xs font-semibold uppercase tracking-wider text-white">
                    Website Performance Demo
                  </span>

                  {/* Before / After Switcher */}
                  <div className="inline-flex rounded-lg bg-[#292929] p-1 border border-white/10">

                    {["before", "after"].map((mode) => {
                      const active = siteMode === mode;

                      return (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setSiteMode(mode)}
                          aria-pressed={active}
                          className={`relative px-3.5 py-1.5 text-xs font-semibold rounded-md capitalize transition-colors cursor-pointer ${
                            active
                              ? "text-[#151515]"
                              : "text-[#bbbbbb] hover:text-white"
                          }`}
                        >

                          {active && (
                            <motion.span
                              layoutId="before-after-pill"
                              transition={{
                                type: "spring",
                                stiffness: 400,
                                damping: 30,
                              }}
                              className="absolute inset-0 rounded-md bg-[#A3F7D2]"
                            />
                          )}

                          <span className="relative z-10">
                            {mode === "before"
                              ? "Without SEO"
                              : "With SEO"}
                          </span>

                        </button>
                      );
                    })}

                  </div>
                </div>

                {/* Animated State Content */}
                <AnimatePresence mode="wait">

                  {siteMode === "before" ? (

                    <motion.div
                      key="before"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.24, ease: smoothEase }}
                      className="grid grid-cols-1 sm:grid-cols-3 gap-3.5"
                    >

                      <div className="rounded-xl bg-[#222222] border border-white/10 p-4">

                        <p className="text-xs text-[#aaaaaa]">
                          Website Speed
                        </p>

                        <p className="mt-1 text-xl font-bold text-[#d7d7d7]">
                          Needs Work
                        </p>

                        <p className="mt-1 text-xs text-[#999999]">
                          Slow loading experience
                        </p>

                      </div>

                      <div className="rounded-xl bg-[#222222] border border-white/10 p-4">

                        <p className="text-xs text-[#aaaaaa]">
                          Search Visibility
                        </p>

                        <p className="mt-1 text-xl font-bold text-[#d7d7d7]">
                          Limited
                        </p>

                        <p className="mt-1 text-xs text-[#999999]">
                          Important pages need work
                        </p>

                      </div>

                      <div className="rounded-xl bg-[#222222] border border-white/10 p-4">

                        <p className="text-xs text-[#aaaaaa]">
                          Lead Tracking
                        </p>

                        <p className="mt-1 text-xl font-bold text-[#d7d7d7]">
                          Unclear
                        </p>

                        <p className="mt-1 text-xs text-[#999999]">
                          Enquiries not measured
                        </p>

                      </div>

                    </motion.div>

                  ) : (

                    <motion.div
                      key="after"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.24, ease: smoothEase }}
                      className="grid grid-cols-1 sm:grid-cols-3 gap-3.5"
                    >

                      <div className="rounded-xl bg-[#A3F7D2] text-[#151515] p-4 shadow-lg">

                        <p className="text-xs font-medium text-[#333333]">
                          Website Speed
                        </p>

                        <p className="mt-1 text-xl font-bold">
                          Improved
                        </p>

                        <p className="mt-1 text-xs text-[#333333] flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" />
                          Better user experience
                        </p>

                      </div>

                      <div className="rounded-xl bg-[#222222] border border-[#A3F7D2]/50 p-4">

                        <p className="text-xs text-[#aaaaaa]">
                          Search Visibility
                        </p>

                        <p className="mt-1 text-xl font-bold text-white">
                          Optimized
                        </p>

                        <p className="mt-1 text-xs text-[#A3F7D2]">
                          Relevant keyword targeting
                        </p>

                      </div>

                      <div className="rounded-xl bg-[#222222] border border-[#A3F7D2]/50 p-4">

                        <p className="text-xs text-[#aaaaaa]">
                          Lead Tracking
                        </p>

                        <p className="mt-1 text-xl font-bold text-white">
                          Measurable
                        </p>

                        <p className="mt-1 text-xs text-[#A3F7D2]">
                          Enquiries can be monitored
                        </p>

                      </div>

                    </motion.div>

                  )}

                </AnimatePresence>

                {/* Simple 3-Step Client Flow */}
                <div className="pt-1 flex flex-wrap items-center gap-2 text-xs text-[#cccccc]">

                  <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10">
                    1. Customer Searches
                  </span>

                  <ArrowRight className="w-3.5 h-3.5 text-[#A3F7D2]" />

                  <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10">
                    2. Finds Your Website
                  </span>

                  <ArrowRight className="w-3.5 h-3.5 text-[#A3F7D2]" />

                  <span className="px-2.5 py-1 rounded bg-[#A3F7D2]/15 border border-[#A3F7D2]/40 text-[#A3F7D2] font-medium">
                    3. Takes Action
                  </span>

                </div>

                <p className="text-[10px] text-[#999999]">
                  Illustrative comparison showing common SEO improvement areas.
                  Actual results depend on your website and market.
                </p>

              </div>

              <div className="p-6">

                <h3 className="text-lg font-semibold text-[#151515]">
                  Build a Website That Turns Visitors Into Customers
                </h3>

                <p className="mt-2 text-sm text-[#555555] leading-relaxed">
                  Getting visitors to your website is only the beginning.
                  Your pages also need clear information, easy navigation,
                  helpful content, and visible contact options. We improve
                  these elements so potential customers can understand
                  your services and take the next step.
                </p>

              </div>

            </motion.div>

            {/* CARD 2: Interactive SEO Performance Graph */}
            <motion.div
              ref={chartRef}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: smoothEase }}
              className="lg:col-span-5 rounded-2xl bg-white border border-[#e5e5e5] hover:border-[#A3F7D2] overflow-hidden flex flex-col justify-between transition-colors duration-200 shadow-[0_8px_30px_rgba(0,0,0,0.04)]"
            >

              <div className="bg-[#151515] border-b border-white/10 p-6 flex flex-col justify-between min-h-[245px]">

                {/* Top Metrics + Interactive Quarter Selector */}
                <div className="flex flex-wrap items-start justify-between gap-3">

                  <div>

                    <p className="text-xs font-medium text-[#aaaaaa] mb-1">
                      Illustrative Search Visibility Index
                    </p>

                    <div className="flex items-baseline gap-2.5">

                      <span className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                        <RevenueCounter target={currentPoint.value} />
                      </span>

                      <span className="text-xs font-semibold text-[#A3F7D2]">
                        ▲ {currentPoint.growth} sample change
                      </span>

                    </div>

                  </div>

                  {/* Clickable Q1-Q4 Pills */}
                  <div className="inline-flex rounded-lg bg-[#292929] p-1 border border-white/10">

                    {quarterPoints.map((q, idx) => {
                      const active = idx === activeQuarter;

                      return (
                        <button
                          key={q.label}
                          type="button"
                          onClick={() => setActiveQuarter(idx)}
                          aria-pressed={active}
                          className={`px-2 py-1 text-[11px] font-semibold rounded transition-colors cursor-pointer ${
                            active
                              ? "bg-[#A3F7D2] text-[#151515]"
                              : "text-[#aaaaaa] hover:text-white"
                          }`}
                        >
                          {q.label}
                        </button>
                      );
                    })}

                  </div>

                </div>

                {/* Animated SVG Line Chart */}
                <div className="mt-5 w-full h-28">

                  <svg
                    viewBox="0 0 360 110"
                    className="w-full h-full overflow-visible"
                    preserveAspectRatio="none"
                  >

                    <defs>

                      <linearGradient
                        id="seoChartFill"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#A3F7D2"
                          stopOpacity="0.32"
                        />

                        <stop
                          offset="100%"
                          stopColor="#A3F7D2"
                          stopOpacity="0"
                        />

                      </linearGradient>

                    </defs>

                    {/* Horizontal Grid Lines */}
                    <line
                      x1="0"
                      y1="30"
                      x2="360"
                      y2="30"
                      stroke="#FFFFFF"
                      strokeOpacity="0.12"
                      strokeDasharray="4 4"
                    />

                    <line
                      x1="0"
                      y1="65"
                      x2="360"
                      y2="65"
                      stroke="#FFFFFF"
                      strokeOpacity="0.12"
                      strokeDasharray="4 4"
                    />

                    {/* Gradient Fill */}
                    <motion.path
                      initial={{ opacity: 0 }}
                      animate={
                        chartInView
                          ? { opacity: 1 }
                          : { opacity: 0 }
                      }
                      transition={{ duration: 0.8 }}
                      d={chartAreaPath}
                      fill="url(#seoChartFill)"
                    />

                    {/* Base Mint Green Line */}
                    <motion.path
                      initial={{ pathLength: 0 }}
                      animate={
                        chartInView
                          ? { pathLength: 1 }
                          : { pathLength: 0 }
                      }
                      transition={{
                        duration: 1.1,
                        ease: smoothEase,
                      }}
                      d={chartPath}
                      fill="none"
                      stroke="#A3F7D2"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* Moving Signal Beam */}
                    <motion.path
                      d={chartPath}
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray="70 390"
                      initial={{ strokeDashoffset: 70 }}
                      animate={{ strokeDashoffset: -390 }}
                      transition={{
                        duration: 2.6,
                        ease: "easeInOut",
                        repeat: Infinity,
                        repeatDelay: 0.35,
                      }}
                    />

                    {/* Active Point Halo */}
                    <motion.circle
                      animate={{
                        cx: currentPoint.cx,
                        cy: currentPoint.cy,
                        r: [5, 11, 5],
                        opacity: [0.7, 0.15, 0.7],
                      }}
                      transition={{
                        cx: { duration: 0.35, ease: smoothEase },
                        cy: { duration: 0.35, ease: smoothEase },
                        r: {
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut",
                        },
                        opacity: {
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut",
                        },
                      }}
                      fill="#A3F7D2"
                    />

                    {/* Active Point */}
                    <motion.circle
                      animate={{
                        cx: currentPoint.cx,
                        cy: currentPoint.cy,
                      }}
                      transition={{
                        duration: 0.35,
                        ease: smoothEase,
                      }}
                      r="4.5"
                      fill="#FFFFFF"
                      stroke="#A3F7D2"
                      strokeWidth="2"
                    />

                  </svg>

                </div>

                <p className="text-[10px] text-[#999999] mt-2">
                  Sample visualization only. Not actual client analytics.
                </p>

              </div>

              <div className="p-6">

                <h3 className="text-lg font-semibold text-[#151515]">
                  Understand What Is Working on Your Website
                </h3>

                <p className="mt-2 text-sm text-[#555555] leading-relaxed">
                  We monitor important SEO indicators such as organic
                  traffic, keyword visibility, search impressions, and
                  customer enquiries. This helps us understand which
                  improvements are working and where more attention
                  is needed.
                </p>

              </div>

            </motion.div>

          </div>

          {/* ROW 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

            {/* CARD 3: Interactive AI Search Demo */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: smoothEase }}
              className="lg:col-span-5 rounded-2xl bg-white border border-[#e5e5e5] hover:border-[#A3F7D2] overflow-hidden flex flex-col justify-between transition-colors duration-200 shadow-[0_8px_30px_rgba(0,0,0,0.04)]"
            >

              <div className="bg-[#151515] border-b border-white/10 p-6 space-y-4 min-h-[240px]">

                <div className="flex items-center justify-between gap-2">

                  <span className="text-xs font-semibold uppercase tracking-wider text-white">
                    AI Search Visibility
                  </span>

                  <span className="text-[10px] text-[#A3F7D2]">
                    Example Preview
                  </span>

                </div>

                {/* Clickable AI Platform Tabs */}
                <div className="flex items-center gap-2 flex-wrap">

                  {aiTabs.map((tab, idx) => {
                    const isActive = idx === activeAiTab;

                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveAiTab(idx)}
                        aria-pressed={isActive}
                        className={`relative px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                          isActive
                            ? "text-[#151515]"
                            : "text-[#aaaaaa] hover:text-white bg-white/5"
                        }`}
                      >

                        {isActive && (
                          <motion.span
                            layoutId="ai-tab-pill"
                            transition={{
                              type: "spring",
                              stiffness: 400,
                              damping: 30,
                            }}
                            className="absolute inset-0 rounded-lg bg-[#A3F7D2]"
                          />
                        )}

                        <span className="relative z-10">
                          {tab.label}
                        </span>

                      </button>
                    );
                  })}

                </div>

                {/* Simulated AI Answer Box */}
                <AnimatePresence mode="wait">

                  <motion.div
                    key={aiTabs[activeAiTab].id}
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -14 }}
                    transition={{ duration: 0.22, ease: smoothEase }}
                    className="rounded-xl bg-[#222222] border border-white/10 p-4 space-y-3"
                  >

                    <div className="flex items-center gap-2 text-xs text-[#cccccc]">

                      <Search className="w-3.5 h-3.5 text-[#A3F7D2] shrink-0" />

                      <span className="italic">
                        "{aiTabs[activeAiTab].question}"
                      </span>

                    </div>

                    <div className="pt-3 border-t border-white/10 text-xs sm:text-sm text-[#eeeeee] leading-relaxed">
                      {aiTabs[activeAiTab].answer}
                    </div>

                  </motion.div>

                </AnimatePresence>

                <p className="text-[10px] text-[#999999]">
                  Illustrative examples, not actual AI platform responses.
                </p>

              </div>

              <div className="p-6">

                <h3 className="text-lg font-semibold text-[#151515]">
                  Prepare Your Website for AI-Powered Search
                </h3>

                <p className="mt-2 text-sm text-[#555555] leading-relaxed">
                  People are increasingly using AI tools to research
                  businesses, compare services, and find answers.
                  We improve your website content, structure, and
                  business information to help search systems better
                  understand your brand and what you offer.
                </p>

              </div>

            </motion.div>

            {/* CARD 4: Google Search & Maps Preview */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: smoothEase }}
              className="lg:col-span-7 rounded-2xl bg-white border border-[#e5e5e5] hover:border-[#A3F7D2] overflow-hidden flex flex-col justify-between transition-colors duration-200 shadow-[0_8px_30px_rgba(0,0,0,0.04)]"
            >

              <div className="bg-[#151515] border-b border-white/10 p-5 sm:p-6 min-h-[240px] flex flex-col justify-center">

                <div className="rounded-xl bg-[#222222] border border-white/10 p-4 shadow-xl space-y-3.5">

                  {/* Search Input Bar */}
                  <div className="flex items-center gap-3">

                    <span className="text-sm font-bold tracking-tight shrink-0">

                      <span className="text-[#4285F4]">G</span>
                      <span className="text-[#EA4335]">o</span>
                      <span className="text-[#FBBC05]">o</span>
                      <span className="text-[#4285F4]">g</span>
                      <span className="text-[#34A853]">l</span>
                      <span className="text-[#EA4335]">e</span>

                    </span>

                    <div className="flex-1 flex items-center justify-between rounded-full bg-[#303030] border border-white/10 px-3.5 py-2 text-xs text-[#eeeeee]">

                      <span>seo agency near me</span>

                      <div className="flex items-center gap-2 text-[#aaaaaa]">

                        <Mic className="w-3.5 h-3.5 text-[#A3F7D2]" />

                        <Search className="w-3.5 h-3.5 text-[#A3F7D2]" />

                      </div>

                    </div>

                  </div>

                  {/* Business Profile + Map Row */}
                  <div className="flex flex-col sm:flex-row gap-4 pt-1">

                    <div className="flex-1 space-y-2 min-w-0">

                      <div className="flex items-start justify-between gap-2">

                        <div>

                          <h4 className="text-sm font-semibold text-white">
                            Your Business
                          </h4>

                          <div className="flex items-center gap-1.5 mt-1 text-xs text-[#A3F7D2]">

                            <BadgeCheck className="w-3.5 h-3.5" />

                            <span>Business Profile Preview</span>

                          </div>

                        </div>

                        <div className="flex gap-1.5 shrink-0">

                          <span className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center">
                            <Globe className="w-3.5 h-3.5 text-[#A3F7D2]" />
                          </span>

                          <span className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center">
                            <Navigation className="w-3.5 h-3.5 text-[#A3F7D2]" />
                          </span>

                          <span className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center">
                            <Bookmark className="w-3.5 h-3.5 text-[#A3F7D2]" />
                          </span>

                        </div>

                      </div>

                      <p className="text-xs text-[#aaaaaa]">
                        SEO Services · Your Target Location
                      </p>

                      <p className="text-xs text-[#aaaaaa]">
                        Website · Directions · Contact
                      </p>

                      <p className="text-xs text-[#cccccc] leading-relaxed">
                        Helping businesses improve their search visibility
                        and reach more relevant customers online.
                      </p>

                    </div>

                    {/* Stylized Map Preview */}
                    <div className="sm:w-52 h-28 shrink-0 relative rounded-lg bg-[#303c36] border border-white/10 overflow-hidden">

                      <svg
                        viewBox="0 0 200 100"
                        className="absolute inset-0 w-full h-full opacity-60"
                        preserveAspectRatio="none"
                      >

                        <path
                          d="M0 25 L200 70 M0 75 L200 20 M55 0 L75 100 M140 0 L125 100"
                          stroke="#8da59a"
                          strokeWidth="3"
                          fill="none"
                        />

                        <path
                          d="M0 50 L200 50 M100 0 L100 100"
                          stroke="#d5ded7"
                          strokeWidth="1.5"
                          fill="none"
                        />

                      </svg>

                      {/* Location Pin */}
                      <div className="absolute top-5 left-1/2 -translate-x-1/2 flex items-center justify-center">

                        <motion.span
                          animate={{
                            scale: [1, 1.8, 1],
                            opacity: [0.6, 0, 0.6],
                          }}
                          transition={{
                            duration: 2.2,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          className="absolute w-7 h-7 rounded-full bg-[#A3F7D2]"
                        />

                        <span className="relative w-6 h-6 rounded-full bg-[#A3F7D2] text-[#151515] flex items-center justify-center shadow-lg border-2 border-white">
                          <MapPinIcon />
                        </span>

                      </div>

                      <span className="absolute bottom-3 left-6 w-3 h-3 rounded-full bg-[#d4ded7] border border-white/50" />

                      <span className="absolute top-6 right-5 w-3 h-3 rounded-full bg-[#d4ded7] border border-white/50" />

                    </div>

                  </div>

                </div>

                <p className="text-[10px] text-[#999999] mt-3">
                  Illustrative local search layout, not an actual Google listing or ranking.
                </p>

              </div>

              <div className="p-6">

                <h3 className="text-lg font-semibold text-[#151515]">
                  Help Local Customers Discover Your Business
                </h3>

                <p className="mt-2 text-sm text-[#555555] leading-relaxed">
                  When customers search for nearby services, your
                  business information needs to be accurate and easy
                  to find. We optimize your Google Business Profile,
                  improve local landing pages, and strengthen your
                  online presence to support local discovery.
                </p>

              </div>

            </motion.div>

          </div>

          {/* ROW 3: Four Supporting SEO Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

            {bottomPillars.map((item, idx) => {
              const IconComponent = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: idx < 2 ? -35 : 35 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.06,
                    ease: smoothEase,
                  }}
                  whileHover={{ y: -5 }}
                  className="group relative overflow-hidden rounded-2xl bg-white border border-[#e5e5e5] hover:border-[#A3F7D2] p-6 transition-colors duration-200 shadow-[0_8px_25px_rgba(0,0,0,0.03)]"
                >

                  <div className="flex items-center justify-between mb-4">

                    <span className="w-10 h-10 rounded-xl bg-[#A3F7D2] flex items-center justify-center">

                      <IconComponent className="w-5 h-5 text-[#151515] transition-transform group-hover:scale-110" />

                    </span>

                    <span className="text-xs font-semibold text-[#888888] group-hover:text-[#151515] transition-colors">
                      {item.step}
                    </span>

                  </div>

                  <h3 className="text-base font-semibold text-[#151515] mb-2">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#666666] leading-relaxed">
                    {item.description}
                  </p>

                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#A3F7D2] -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />

                </motion.div>
              );
            })}

          </div>

          {/* Bottom Supporting Message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: smoothEase }}
            className="mt-6 p-6 sm:p-8 rounded-2xl bg-[#f7f7f7] border border-[#e5e5e5] flex flex-col md:flex-row items-start md:items-center justify-between gap-5"
          >

            <div className="max-w-2xl">

              <h3 className="text-xl sm:text-2xl font-bold text-[#151515]">
                Your Business Deserves to Be Found Online
              </h3>

              <p className="mt-2 text-sm text-[#555555] leading-relaxed">
                Whether you want to improve your Google rankings,
                attract local customers, strengthen your website,
                or understand your current SEO performance, we can
                help you identify the right opportunities and build
                a strategy around your business goals.
              </p>

            </div>

            <a
              href="#contact"
              className="shrink-0 inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-[#A3F7D2] text-[#151515] hover:bg-[#82E8BC] font-mono font-semibold uppercase text-xs sm:text-sm transition-colors duration-200"
            >
              Discuss Your SEO Goals

              <ArrowRight className="w-4 h-4" />

            </a>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

// Small map pin icon component
const MapPinIcon = () => (
  <Navigation className="w-3.5 h-3.5 fill-current" />
);

export default ServicesBento;