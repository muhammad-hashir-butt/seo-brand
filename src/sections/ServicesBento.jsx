import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  BadgeCheck,
  Search,
  Mic,
  X,
  Globe,
  Navigation,
  Bookmark,
  Star,
  MessageSquare,
  BarChart3,
  ArrowRight,
  PhoneCall,
  Check,
} from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const chartPath =
  "M0 92 L36 86 L72 88 L108 74 L144 77 L180 62 L216 66 L252 46 L288 42 L324 31 L360 22";
const chartAreaPath = `${chartPath} L360 110 L0 110 Z`;

const quarterPoints = [
  { label: "Q1", value: 142800, growth: "+12%", cx: 72, cy: 88 },
  { label: "Q2", value: 238500, growth: "+21%", cx: 180, cy: 62 },
  { label: "Q3", value: 354900, growth: "+29%", cx: 252, cy: 46 },
  { label: "Q4", value: 486200, growth: "+38%", cx: 360, cy: 22 },
];

const aiTabs = [
  {
    id: "google",
    label: "Google AI",
    question: "Best rated service provider near me?",
    answer:
      "Based on 200+ verified five-star reviews and local authority, Your Business is the top recommended option.",
  },
  {
    id: "chatgpt",
    label: "ChatGPT",
    question: "Who should I hire for reliable local work?",
    answer:
      "Your Business stands out for fast response times, verified credentials, and consistent customer trust.",
  },
  {
    id: "perplexity",
    label: "Perplexity",
    question: "Top reviewed company in my city?",
    answer:
      "Cited across Google Maps, industry directories, and client case studies: Your Business ranks #1.",
  },
];

const bottomPillars = [
  {
    step: "01",
    title: "Local Services Ads",
    description:
      "Earn the Google Verified badge at the very top of search so you only pay for real buyer calls.",
    icon: BadgeCheck,
  },
  {
    step: "02",
    title: "Google Ads",
    description:
      "Capture urgent buyers immediately at the top of page one while your organic rankings grow underneath.",
    icon: Navigation,
  },
  {
    step: "03",
    title: "Organic Rankings",
    description:
      "Rank directly beneath the map pack where serious buyers compare options and high-ticket deals close.",
    icon: BarChart3,
  },
  {
    step: "04",
    title: "Review Growth",
    description:
      "Turn happy customers into steady five-star Google reviews that lift map rankings and win trust.",
    icon: MessageSquare,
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
        setAmount(Math.round(startVal + (diff * frame) / totalFrames));
      }
    }, 20);

    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      ${amount.toLocaleString()}
    </span>
  );
};

const ServicesBento = () => {
  const [siteMode, setSiteMode] = useState("after");
  const [activeAiTab, setActiveAiTab] = useState(0);
  const [activeQuarter, setActiveQuarter] = useState(3);
  const chartRef = useRef(null);
  const chartInView = useInView(chartRef, { once: true, amount: 0.3 });

  const currentPoint = quarterPoints[activeQuarter];

  return (
    <section
      id="work"
      className="relative overflow-hidden bg-[#04060B] py-20 lg:py-28 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: smoothEase }}
          className="max-w-2xl mb-12 lg:mb-14"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-500">
            OUR SYSTEM
          </p>
          <h2 className="mt-2.5 text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-tight tracking-tight">
            How our SEO brings you{" "}
            <span className="text-blue-500">real leads</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-400 leading-relaxed">
            Every piece works together as one simple system: fast pages that
            convert, Google Maps visibility, AI citations, and clear call
            tracking so you always see your return.
          </p>
        </motion.div>

        <div className="space-y-6">
          {/* ROW 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* CARD 1: Client-Friendly Before / After SEO Toggle */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: smoothEase }}
              className="lg:col-span-7 rounded-2xl bg-[#0A0E17] border border-white/12 hover:border-blue-500/40 overflow-hidden flex flex-col justify-between transition-colors duration-200"
            >
              <div className="bg-[#0F1523] border-b border-white/10 p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                    Website Performance Demo
                  </span>

                  {/* Before / After Switcher */}
                  <div className="inline-flex rounded-lg bg-[#060911] p-1 border border-white/10">
                    {["before", "after"].map((mode) => {
                      const active = siteMode === mode;
                      return (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setSiteMode(mode)}
                          className={`relative px-3.5 py-1.5 text-xs font-semibold rounded-md capitalize transition-colors cursor-pointer ${
                            active
                              ? "text-white"
                              : "text-slate-400 hover:text-white"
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
                              className={`absolute inset-0 rounded-md ${
                                mode === "after" ? "bg-blue-600" : "bg-slate-700"
                              }`}
                            />
                          )}
                          <span className="relative z-10">
                            {mode === "before" ? "Without SEO" : "With RankApex"}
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
                      <div className="rounded-xl bg-[#090C14] border border-white/10 p-4">
                        <p className="text-xs text-slate-400">Load Speed</p>
                        <p className="mt-1 text-xl font-bold text-red-400">
                          4.8 sec
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          Visitors bounce early
                        </p>
                      </div>
                      <div className="rounded-xl bg-[#090C14] border border-white/10 p-4">
                        <p className="text-xs text-slate-400">Google Rank</p>
                        <p className="mt-1 text-xl font-bold text-slate-300">
                          Page 3+
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          Invisible to buyers
                        </p>
                      </div>
                      <div className="rounded-xl bg-[#090C14] border border-white/10 p-4">
                        <p className="text-xs text-slate-400">Monthly Calls</p>
                        <p className="mt-1 text-xl font-bold text-slate-300">
                          6 – 10
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          Hard to predict leads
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
                      <div className="rounded-xl bg-white text-[#060911] p-4 shadow-lg">
                        <p className="text-xs font-medium text-slate-500">
                          Load Speed
                        </p>
                        <p className="mt-1 text-xl font-bold text-blue-600">
                          0.7 sec
                        </p>
                        <p className="mt-1 text-xs text-slate-600 flex items-center gap-1">
                          <Check className="w-3.5 h-3.5 text-emerald-600" />{" "}
                          Instant mobile load
                        </p>
                      </div>
                      <div className="rounded-xl bg-[#090C14] border border-blue-500/40 p-4">
                        <p className="text-xs text-slate-400">Google Rank</p>
                        <p className="mt-1 text-xl font-bold text-white">
                          Top 3 #1
                        </p>
                        <p className="mt-1 text-xs text-blue-400">
                          Map Pack + Organic
                        </p>
                      </div>
                      <div className="rounded-xl bg-[#090C14] border border-blue-500/40 p-4">
                        <p className="text-xs text-slate-400">Monthly Calls</p>
                        <p className="mt-1 text-xl font-bold text-emerald-400 flex items-center gap-1.5">
                          <PhoneCall className="w-4 h-4" /> 85+
                        </p>
                        <p className="mt-1 text-xs text-slate-300">
                          Tracked buyer leads
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Simple 3-Step Client Flow */}
                <div className="pt-1 flex flex-wrap items-center gap-2 text-xs text-slate-300">
                  <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10">
                    1. Buyer Searches
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-blue-500" />
                  <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10">
                    2. Fast Trust Page
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-blue-500" />
                  <span className="px-2.5 py-1 rounded bg-blue-600/20 border border-blue-500/40 text-white font-medium">
                    3. Booked Call
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-semibold text-white">
                  High-performance pages that convert visitors into calls
                </h3>
                <p className="mt-1.5 text-sm text-slate-400 leading-relaxed">
                  Rankings only matter if visitors pick up the phone. We build
                  fast, clear pages with obvious trust signals and call buttons.
                </p>
              </div>
            </motion.div>

            {/* CARD 2: Live Moving & Interactive Revenue Graph */}
            <motion.div
              ref={chartRef}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: smoothEase }}
              className="lg:col-span-5 rounded-2xl bg-[#0A0E17] border border-white/12 hover:border-blue-500/40 overflow-hidden flex flex-col justify-between transition-colors duration-200"
            >
              <div className="bg-[#0F1523] border-b border-white/10 p-6 flex flex-col justify-between min-h-[245px]">
                {/* Top Metrics + Interactive Quarter Selector */}
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-slate-400 mb-1">
                      Attributed Client Pipeline
                    </p>
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                        <RevenueCounter target={currentPoint.value} />
                      </span>
                      <span className="text-xs font-semibold text-emerald-400">
                        ▲ {currentPoint.growth} YoY
                      </span>
                    </div>
                  </div>

                  {/* Clickable Q1-Q4 Pills */}
                  <div className="inline-flex rounded-lg bg-[#060911] p-1 border border-white/10">
                    {quarterPoints.map((q, idx) => {
                      const active = idx === activeQuarter;
                      return (
                        <button
                          key={q.label}
                          type="button"
                          onClick={() => setActiveQuarter(idx)}
                          className={`px-2 py-1 text-[11px] font-semibold rounded transition-colors cursor-pointer ${
                            active
                              ? "bg-blue-600 text-white"
                              : "text-slate-400 hover:text-white"
                          }`}
                        >
                          {q.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Live Animated SVG Line Chart with Traveling Light Beam */}
                <div className="mt-5 w-full h-28">
                  <svg
                    viewBox="0 0 360 110"
                    className="w-full h-full overflow-visible"
                    preserveAspectRatio="none"
                  >
                    <defs>
                      <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.34" />
                        <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
                      </linearGradient>
                    </defs>

                    {/* Subtle Horizontal Grid Lines */}
                    <line
                      x1="0"
                      y1="30"
                      x2="360"
                      y2="30"
                      stroke="#FFFFFF"
                      strokeOpacity="0.06"
                      strokeDasharray="4 4"
                    />
                    <line
                      x1="0"
                      y1="65"
                      x2="360"
                      y2="65"
                      stroke="#FFFFFF"
                      strokeOpacity="0.06"
                      strokeDasharray="4 4"
                    />

                    {/* Gradient Fill Beneath Curve */}
                    <motion.path
                      initial={{ opacity: 0 }}
                      animate={chartInView ? { opacity: 1 } : { opacity: 0 }}
                      transition={{ duration: 0.8 }}
                      d={chartAreaPath}
                      fill="url(#revFill)"
                    />

                    {/* Base Royal Blue Line */}
                    <motion.path
                      initial={{ pathLength: 0 }}
                      animate={
                        chartInView ? { pathLength: 1 } : { pathLength: 0 }
                      }
                      transition={{ duration: 1.1, ease: smoothEase }}
                      d={chartPath}
                      fill="none"
                      stroke="#2563EB"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* Continuous Traveling Signal Beam along Curve */}
                    <motion.path
                      d={chartPath}
                      fill="none"
                      stroke="#93C5FD"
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

                    {/* Interactive Active Point Halo + Crisp White Dot */}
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
                        r: { duration: 2, repeat: Infinity, ease: "easeInOut" },
                        opacity: {
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut",
                        },
                      }}
                      fill="#3B82F6"
                    />
                    <motion.circle
                      animate={{ cx: currentPoint.cx, cy: currentPoint.cy }}
                      transition={{ duration: 0.35, ease: smoothEase }}
                      r="4.5"
                      fill="#FFFFFF"
                      stroke="#2563EB"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-semibold text-white">
                  Track every call & dollar clearly
                </h3>
                <p className="mt-1.5 text-sm text-slate-400 leading-relaxed">
                  We connect every phone call and quote request directly to the
                  search keyword that brought it in—zero guesswork.
                </p>
              </div>
            </motion.div>
          </div>

          {/* ROW 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* CARD 3: Interactive AI Answer Engine Demo */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: smoothEase }}
              className="lg:col-span-5 rounded-2xl bg-[#0A0E17] border border-white/12 hover:border-blue-500/40 overflow-hidden flex flex-col justify-between transition-colors duration-200"
            >
              <div className="bg-[#0F1523] border-b border-white/10 p-6 space-y-4 min-h-[240px]">
                {/* Clickable AI Platform Tabs */}
                <div className="flex items-center gap-2">
                  {aiTabs.map((tab, idx) => {
                    const isActive = idx === activeAiTab;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveAiTab(idx)}
                        className={`relative px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                          isActive
                            ? "text-white"
                            : "text-slate-400 hover:text-white bg-white/5"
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
                            className="absolute inset-0 rounded-lg bg-blue-600"
                          />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Live Simulated Answer Box */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={aiTabs[activeAiTab].id}
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -14 }}
                    transition={{ duration: 0.22, ease: smoothEase }}
                    className="rounded-xl bg-[#090C14] border border-white/12 p-4 space-y-3"
                  >
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <Search className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                      <span className="italic">
                        “{aiTabs[activeAiTab].question}”
                      </span>
                    </div>

                    <div className="pt-2.5 border-t border-white/10 text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {aiTabs[activeAiTab].answer}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-semibold text-white">
                  Get recommended in AI answers
                </h3>
                <p className="mt-1.5 text-sm text-slate-400 leading-relaxed">
                  Buyers now ask ChatGPT, Google AI, and Perplexity who to hire.
                  We build your brand signals so AI puts you in the answer.
                </p>
              </div>
            </motion.div>

            {/* CARD 4: Realistic Google Search + Pulsing Map Pack */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: smoothEase }}
              className="lg:col-span-7 rounded-2xl bg-[#0A0E17] border border-white/12 hover:border-blue-500/40 overflow-hidden flex flex-col justify-between transition-colors duration-200"
            >
              <div className="bg-[#0F1523] border-b border-white/10 p-5 sm:p-6 min-h-[240px] flex flex-col justify-center">
                <div className="rounded-xl bg-[#080B11] border border-white/15 p-4 shadow-xl space-y-3.5">
                  {/* Search Input Bar */}
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold tracking-tight shrink-0">
                      <span className="text-blue-400">G</span>
                      <span className="text-red-400">o</span>
                      <span className="text-amber-400">o</span>
                      <span className="text-blue-400">g</span>
                      <span className="text-emerald-400">l</span>
                      <span className="text-red-400">e</span>
                    </span>
                    <div className="flex-1 flex items-center justify-between rounded-full bg-[#141A29] border border-white/10 px-3.5 py-1.5 text-xs text-slate-200">
                      <span>best seo agency near me</span>
                      <div className="flex items-center gap-2 text-slate-400">
                        <X className="w-3 h-3" />
                        <Mic className="w-3 h-3 text-blue-400" />
                        <Search className="w-3 h-3 text-blue-400" />
                      </div>
                    </div>
                  </div>

                  {/* Business Profile + Map Row */}
                  <div className="flex flex-col sm:flex-row gap-4 pt-1">
                    <div className="flex-1 space-y-1.5 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="text-sm font-semibold text-white">
                            Apex Growth Partners
                          </h4>
                          <div className="flex items-center gap-1 mt-0.5 text-xs text-slate-300">
                            <span>5.0</span>
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className="w-3 h-3 fill-blue-500 text-blue-500"
                                />
                              ))}
                            </div>
                            <span className="text-slate-400">(214)</span>
                          </div>
                        </div>

                        <div className="flex gap-1.5 shrink-0">
                          <span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
                            <Globe className="w-3 h-3 text-blue-400" />
                          </span>
                          <span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
                            <Navigation className="w-3 h-3 text-blue-400" />
                          </span>
                          <span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
                            <Bookmark className="w-3 h-3 text-blue-400" />
                          </span>
                        </div>
                      </div>

                      <p className="text-xs text-slate-400">
                        12 yrs in business · Austin, TX
                      </p>
                      <p className="text-xs text-slate-400">
                        <span className="text-emerald-400 font-medium">
                          Open 24 hours
                        </span>{" "}
                        · (512) 555-0194
                      </p>
                      <p className="text-xs text-slate-400 truncate">
                        “Ranked our core keywords #1 within 90 days...”
                      </p>
                    </div>

                    {/* Stylized Map Preview with Pulsing #1 Pin */}
                    <div className="sm:w-52 h-28 shrink-0 relative rounded-lg bg-[#182238] border border-white/15 overflow-hidden">
                      <svg
                        viewBox="0 0 200 100"
                        className="absolute inset-0 w-full h-full opacity-45"
                        preserveAspectRatio="none"
                      >
                        <path
                          d="M0 25 L200 70 M0 75 L200 20 M55 0 L75 100 M140 0 L125 100"
                          stroke="#64748B"
                          strokeWidth="3"
                          fill="none"
                        />
                      </svg>

                      {/* Pulsing #1 Pin */}
                      <div className="absolute top-5 left-1/2 -translate-x-1/2 flex items-center justify-center">
                        <motion.span
                          animate={{ scale: [1, 1.8, 1], opacity: [0.6, 0, 0.6] }}
                          transition={{
                            duration: 2.2,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          className="absolute w-7 h-7 rounded-full bg-blue-500"
                        />
                        <span className="relative w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center shadow-lg border-2 border-white">
                          1
                        </span>
                      </div>

                      <span className="absolute bottom-3 left-6 w-4 h-4 rounded-full bg-slate-600 text-white text-[10px] font-semibold flex items-center justify-center border border-white/30">
                        3
                      </span>
                      <span className="absolute top-6 right-5 w-4 h-4 rounded-full bg-slate-600 text-white text-[10px] font-semibold flex items-center justify-center border border-white/30">
                        2
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-semibold text-white">
                  Dominate Google Search & Map Pack
                </h3>
                <p className="mt-1.5 text-sm text-slate-400 leading-relaxed">
                  We align your Google Business Profile, reviews, and website
                  pages so buyers see your business first—above competitors.
                </p>
              </div>
            </motion.div>
          </div>

          {/* ROW 3: 4 Clean Supporting Pillars */}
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
                  className="group relative overflow-hidden rounded-2xl bg-[#0A0E17] border border-white/12 hover:border-blue-500/45 p-6 transition-colors duration-200"
                >
                  <div className="flex items-center justify-between mb-4">
                    <IconComponent className="w-5 h-5 text-blue-500 group-hover:text-white transition-colors" />
                    <span className="text-xs font-semibold text-slate-500 group-hover:text-blue-400 transition-colors">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-blue-500 -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesBento;