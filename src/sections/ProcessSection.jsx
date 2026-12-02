import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, TrendingUp, Target, ArrowRight } from "lucide-react";

const processSteps = [
  {
    id: "01",
    title: "Audit your site and search visibility",
    description:
      "We run the audit before the call, so the first twenty minutes don't go to questions we can answer ourselves. On the call, we'll tell you what we found, what we'd do about it, and whether there's a real opportunity. If you aren't the right fit for us, we'll say so.",
  },
  {
    id: "02",
    title: "A strategy built around your market",
    description:
      "No recycled templates. We map high-intent buyer keywords, competitor backlink gaps, and search demand around your exact profit margins and target regions.",
  },
  {
    id: "03",
    title: "Execute across technical, pages, and authority",
    description:
      "Our team handles implementation end-to-end—fixing crawl bottlenecks, optimizing service pages for conversion, and earning trusted industry links.",
  },
  {
    id: "04",
    title: "Measure against leads and adapt",
    description:
      "Traffic means nothing without pipeline. We track rankings, qualified organic calls, and form submissions every month so your ROI keeps compounding.",
  },
];

const smoothEase = [0.22, 1, 0.36, 1];

// Animated multi-segment donut ring with smooth score count-up
const AuditDonut = ({ score, segments }) => {
  const numericTarget = Number(score);
  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    let current = 0;
    const step = Math.max(1, Math.ceil(numericTarget / 24));
    const timer = setInterval(() => {
      current += step;
      if (current >= numericTarget) {
        setDisplayScore(numericTarget);
        clearInterval(timer);
      } else {
        setDisplayScore(current);
      }
    }, 24);
    return () => clearInterval(timer);
  }, [numericTarget]);

  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  let cumulativePercent = 0;

  return (
    <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
      <svg className="w-24 h-24 -rotate-90" viewBox="0 0 84 84">
        <circle
          cx="42"
          cy="42"
          r={radius}
          fill="transparent"
          stroke="#1E2430"
          strokeWidth="8"
        />
        {segments.map((seg, idx) => {
          const segmentLength = (seg.percent / 100) * circumference;
          const targetOffset = -((cumulativePercent / 100) * circumference);
          cumulativePercent += seg.percent;

          return (
            <motion.circle
              key={idx}
              cx="42"
              cy="42"
              r={radius}
              fill="transparent"
              stroke={seg.color}
              strokeWidth="8"
              strokeDasharray={`${segmentLength} ${circumference}`}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: targetOffset }}
              transition={{
                duration: 0.75,
                delay: idx * 0.1,
                ease: smoothEase,
              }}
              strokeLinecap="butt"
            />
          );
        })}
      </svg>
      <span className="absolute text-2xl font-bold text-white tracking-tight tabular-nums">
        {displayScore}
      </span>
    </div>
  );
};

// Built-in vector portrait fallback if offline or external image is blocked
const SpecialistAvatarFallback = () => (
  <svg viewBox="0 0 120 120" className="w-full h-full bg-[#DCE4F0]">
    <rect width="120" height="120" fill="#E2E8F0" />
    <path d="M22 120 C22 88, 98 88, 98 120 Z" fill="#1E293B" />
    <path d="M46 88 L60 110 L74 88 Z" fill="#FFFFFF" />
    <path d="M56 92 L60 112 L64 92 Z" fill="#2563EB" />
    <circle cx="60" cy="50" r="21" fill="#F1C2A5" />
    <path
      d="M39 48 C39 30, 81 30, 81 48 C78 38, 68 35, 58 37 C48 39, 42 42, 39 48 Z"
      fill="#1E293B"
    />
  </svg>
);

const ProcessSection = () => {
  const [activeStep, setActiveStep] = useState("01");
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#04060B] py-20 lg:py-28 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: smoothEase }}
          className="max-w-xl mb-12 lg:mb-14"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-500">
            GETTING STARTED
          </p>
          <h2 className="mt-2.5 text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-tight tracking-tight">
            Our process, from audit to leads
          </h2>
        </motion.div>

        {/* Two-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Smooth Interactive 4-Step Accordion */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: smoothEase }}
            className="lg:col-span-7 border-t border-b border-white/12 divide-y divide-white/12"
          >
            {processSteps.map((step) => {
              const isOpen = activeStep === step.id;

              return (
                <div key={step.id} className="relative py-5 sm:py-6">
                  {/* Gliding Active Blue Indicator on Left Edge */}
                  {isOpen && (
                    <motion.span
                      layoutId="process-active-line"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute left-0 top-3 bottom-3 w-[3px] bg-blue-500 rounded-full"
                    />
                  )}

                  <button
                    type="button"
                    onClick={() => setActiveStep(step.id)}
                    className={`w-full flex items-center justify-between gap-4 text-left group cursor-pointer transition-all duration-200 ${
                      isOpen ? "pl-4" : "pl-0 hover:pl-2"
                    }`}
                  >
                    <span
                      className={`text-lg sm:text-xl font-semibold tracking-tight transition-colors duration-200 ${
                        isOpen
                          ? "text-white"
                          : "text-neutral-500 group-hover:text-neutral-300"
                      }`}
                    >
                      {step.title}
                    </span>

                    <span
                      className={`text-base sm:text-lg font-medium tabular-nums transition-colors duration-200 ${
                        isOpen
                          ? "text-blue-400"
                          : "text-neutral-500 group-hover:text-neutral-300"
                      }`}
                    >
                      {step.id}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: smoothEase }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3.5 pl-4 pr-8 text-sm sm:text-base text-slate-400 leading-relaxed max-w-xl">
                          {step.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>

          {/* Right Column: Royal Blue Editorial Panel with Opposite-Slide Cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: smoothEase }}
            className="lg:col-span-5"
          >
            <div
              style={{
                background:
                  "linear-gradient(145deg, #0E2356 0%, #154ED6 55%, #091229 100%)",
              }}
              className="relative rounded-2xl p-6 sm:p-8 overflow-hidden border border-white/15 shadow-2xl"
            >
              <AnimatePresence mode="wait">
                {activeStep === "01" && (
                  <motion.div
                    key="step-01"
                    className="relative z-10 space-y-6"
                  >
                    {/* Top Card sliding from Right */}
                    <motion.div
                      initial={{ opacity: 0, x: 28 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.35, ease: smoothEase }}
                      whileHover={{ y: -3 }}
                      className="ml-auto w-full max-w-[330px] rounded-xl bg-[#0D1017] border border-white/12 shadow-[0_20px_45px_rgba(0,0,0,0.6)] overflow-hidden"
                    >
                      <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
                        <span className="text-xs font-semibold text-white">
                          Speak with a specialist
                        </span>
                        <span className="text-xs text-slate-400">30 min</span>
                      </div>

                      <div className="p-4 flex items-start gap-4">
                        <div className="w-20 h-20 rounded-md overflow-hidden bg-slate-800 shrink-0 border border-white/10">
                          {!imgError ? (
                            <img
                              src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300"
                              alt="Daniel Mercer - Head of Search"
                              referrerPolicy="no-referrer"
                              onError={() => setImgError(true)}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <SpecialistAvatarFallback />
                          )}
                        </div>

                        <div className="min-w-0">
                          <h4 className="text-sm font-semibold text-white">
                            Daniel Mercer
                          </h4>
                          <p className="text-xs text-blue-400 font-medium">
                            Head of Search
                          </p>
                          <p className="mt-2 text-xs text-slate-400 leading-snug">
                            SEO strategist with 15+ years driving organic revenue.
                          </p>
                        </div>
                      </div>
                    </motion.div>

                    {/* Bottom Card sliding from Left */}
                    <motion.div
                      initial={{ opacity: 0, x: -28 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{
                        duration: 0.35,
                        delay: 0.06,
                        ease: smoothEase,
                      }}
                      whileHover={{ y: -3 }}
                      className="mr-auto w-full max-w-[330px] rounded-xl bg-[#0D1017] border border-white/12 shadow-[0_20px_45px_rgba(0,0,0,0.6)] overflow-hidden"
                    >
                      <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
                        <span className="text-xs font-semibold text-white">
                          Site performance
                        </span>
                        <span className="text-[11px] text-slate-400">
                          Pre-call audit
                        </span>
                      </div>

                      <div className="p-4 flex items-center gap-6">
                        <AuditDonut
                          score="49"
                          segments={[
                            { percent: 45, color: "#EF4444" },
                            { percent: 35, color: "#F59E0B" },
                            { percent: 20, color: "#3B82F6" },
                          ]}
                        />

                        <div className="flex-1 space-y-2.5 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="flex items-center gap-2 text-slate-300">
                              <span className="w-2 h-2 rounded-full bg-red-500" />
                              Errors
                            </span>
                            <span className="font-medium text-white tabular-nums">
                              29
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="flex items-center gap-2 text-slate-300">
                              <span className="w-2 h-2 rounded-full bg-amber-500" />
                              Warnings
                            </span>
                            <span className="font-medium text-white tabular-nums">
                              14
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="flex items-center gap-2 text-slate-300">
                              <span className="w-2 h-2 rounded-full bg-blue-500" />
                              Notices
                            </span>
                            <span className="font-medium text-white tabular-nums">
                              6
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                )}

                {activeStep === "02" && (
                  <motion.div
                    key="step-02"
                    className="relative z-10 space-y-6"
                  >
                    <motion.div
                      initial={{ opacity: 0, x: 28 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.35, ease: smoothEase }}
                      className="ml-auto w-full max-w-[330px] rounded-xl bg-[#0D1017] border border-white/12 shadow-[0_20px_45px_rgba(0,0,0,0.6)] overflow-hidden"
                    >
                      <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
                        <span className="text-xs font-semibold text-white">
                          Keyword opportunity map
                        </span>
                        <Target className="w-4 h-4 text-blue-400" />
                      </div>
                      <div className="p-4 space-y-3 text-xs">
                        <div className="flex justify-between text-slate-300">
                          <span>High-intent buyer terms</span>
                          <span className="text-white font-semibold">140+</span>
                        </div>
                        <div className="flex justify-between text-slate-300">
                          <span>Competitor gap pages</span>
                          <span className="text-white font-semibold">38</span>
                        </div>
                        <div className="flex justify-between text-slate-300">
                          <span>Est. monthly traffic value</span>
                          <span className="text-blue-400 font-semibold">
                            $42k/mo
                          </span>
                        </div>
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, x: -28 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{
                        duration: 0.35,
                        delay: 0.06,
                        ease: smoothEase,
                      }}
                      className="mr-auto w-full max-w-[330px] rounded-xl bg-[#0D1017] border border-white/12 shadow-[0_20px_45px_rgba(0,0,0,0.6)] overflow-hidden"
                    >
                      <div className="px-4 py-3 border-b border-white/10">
                        <span className="text-xs font-semibold text-white">
                          90-day roadmap focus
                        </span>
                      </div>
                      <div className="p-4 space-y-2.5 text-xs text-slate-300">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0" />
                          <span>Service & commercial landing pages</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0" />
                          <span>Topic clusters for AI & organic search</span>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                )}

                {activeStep === "03" && (
                  <motion.div
                    key="step-03"
                    className="relative z-10 space-y-6"
                  >
                    <motion.div
                      initial={{ opacity: 0, x: 28 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.35, ease: smoothEase }}
                      className="ml-auto w-full max-w-[330px] rounded-xl bg-[#0D1017] border border-white/12 shadow-[0_20px_45px_rgba(0,0,0,0.6)] overflow-hidden"
                    >
                      <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
                        <span className="text-xs font-semibold text-white">
                          Execution sprint
                        </span>
                        <span className="text-xs text-emerald-400 font-medium">
                          Active
                        </span>
                      </div>
                      <div className="p-4 space-y-2.5 text-xs text-slate-300">
                        <div className="flex items-center justify-between">
                          <span>Schema & Core Web Vitals</span>
                          <span className="text-emerald-400 font-medium">
                            Done
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>On-page copy & internal links</span>
                          <span className="text-emerald-400 font-medium">
                            Done
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>Editorial backlink outreach</span>
                          <span className="text-blue-400 font-medium">
                            In progress
                          </span>
                        </div>
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, x: -28 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{
                        duration: 0.35,
                        delay: 0.06,
                        ease: smoothEase,
                      }}
                      className="mr-auto w-full max-w-[330px] rounded-xl bg-[#0D1017] border border-white/12 shadow-[0_20px_45px_rgba(0,0,0,0.6)] overflow-hidden"
                    >
                      <div className="px-4 py-3 border-b border-white/10">
                        <span className="text-xs font-semibold text-white">
                          Updated site health
                        </span>
                      </div>
                      <div className="p-4 flex items-center gap-6">
                        <AuditDonut
                          score="98"
                          segments={[
                            { percent: 94, color: "#10B981" },
                            { percent: 6, color: "#3B82F6" },
                          ]}
                        />
                        <div className="flex-1 space-y-2 text-xs">
                          <div className="flex justify-between text-slate-300">
                            <span>Errors</span>
                            <span className="text-white font-medium">0</span>
                          </div>
                          <div className="flex justify-between text-slate-300">
                            <span>Warnings</span>
                            <span className="text-white font-medium">2</span>
                          </div>
                          <div className="flex justify-between text-slate-300">
                            <span>Pass Rate</span>
                            <span className="text-emerald-400 font-medium">
                              98%
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                )}

                {activeStep === "04" && (
                  <motion.div
                    key="step-04"
                    className="relative z-10 space-y-6"
                  >
                    <motion.div
                      initial={{ opacity: 0, x: 28 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.35, ease: smoothEase }}
                      className="ml-auto w-full max-w-[330px] rounded-xl bg-[#0D1017] border border-white/12 shadow-[0_20px_45px_rgba(0,0,0,0.6)] overflow-hidden"
                    >
                      <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
                        <span className="text-xs font-semibold text-white">
                          Monthly lead attribution
                        </span>
                        <TrendingUp className="w-4 h-4 text-emerald-400" />
                      </div>
                      <div className="p-4 space-y-3 text-xs">
                        <div className="flex justify-between text-slate-300">
                          <span>Qualified organic calls</span>
                          <span className="text-white font-semibold">186</span>
                        </div>
                        <div className="flex justify-between text-slate-300">
                          <span>Consultation form leads</span>
                          <span className="text-white font-semibold">94</span>
                        </div>
                        <div className="flex justify-between text-slate-300">
                          <span>Top 3 keyword rankings</span>
                          <span className="text-emerald-400 font-semibold">
                            +64%
                          </span>
                        </div>
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, x: -28 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{
                        duration: 0.35,
                        delay: 0.06,
                        ease: smoothEase,
                      }}
                      className="mr-auto w-full max-w-[330px] rounded-xl bg-[#0D1017] border border-white/12 shadow-[0_20px_45px_rgba(0,0,0,0.6)] overflow-hidden"
                    >
                      <div className="px-4 py-3 border-b border-white/10">
                        <span className="text-xs font-semibold text-white">
                          Continuous optimization
                        </span>
                      </div>
                      <div className="p-4 text-xs text-slate-300 leading-relaxed">
                        Every month we prune underperforming pages, expand
                        winning clusters, and report directly on booked pipeline
                        revenue.
                      </div>

                      <div className="px-4 pb-4">
                        <a
                          href="#contact"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-white transition-colors group"
                        >
                          <span>Book your audit call</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                        </a>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;