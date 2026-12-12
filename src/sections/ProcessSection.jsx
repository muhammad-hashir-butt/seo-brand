
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  TrendingUp,
  Target,
  ArrowRight,
  SearchCheck,
} from "lucide-react";

const processSteps = [
  {
    id: "01",
    title: "We Review Your Website and Current SEO",
    description:
      "First, we take a closer look at your website to understand how it currently performs on search engines. We check your website speed, mobile experience, page structure, Google indexing, existing keywords, and current search visibility. We also review your competitors to identify what they are doing well and where your business has opportunities to improve. This gives us a clear picture of what is working, what needs attention, and where we should begin.",
    result:
      "What you get: A clear overview of your website's SEO health, existing problems, and the most important opportunities for improvement.",
  },
  {
    id: "02",
    title: "We Create an SEO Strategy for Your Business",
    description:
      "Once we understand your website and business goals, we build a strategy around your industry, target audience, services, and competition. We research the keywords your potential customers use when searching for products or services like yours. We also identify competitor gaps, valuable content opportunities, and the website pages that need improvement. Every recommendation is based on your business needs rather than a recycled SEO template.",
    result:
      "What you get: A practical SEO roadmap showing which keywords to target, which pages to improve, and what actions should be prioritized.",
  },
  {
    id: "03",
    title: "We Implement the SEO Improvements",
    description:
      "After the strategy is approved, our team starts working on your website. We improve technical SEO, optimize page titles and descriptions, update website content, organize internal links, and work on relevant backlink opportunities. We also improve local search visibility when your business serves specific locations. Our focus is to make your website more useful for visitors while helping search engines understand your services and content.",
    result:
      "What you get: Practical improvements across your website, better organized content, stronger technical foundations, and a consistent SEO implementation process.",
  },
  {
    id: "04",
    title: "We Monitor Progress and Keep Improving",
    description:
      "SEO is an ongoing process, so our work does not stop after the initial improvements. We monitor keyword positions, organic search traffic, Google Search Console data, website performance, and customer enquiries. We review which pages are performing well and which areas need more attention. Based on the results, we adjust the strategy, improve existing content, and identify new opportunities to help your business continue growing through organic search.",
    result:
      "What you get: Regular performance reports, clear progress updates, and an evolving SEO strategy based on actual website data.",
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
          stroke="#454545"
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

      <span className="absolute font-serif text-3xl font-normal text-white tracking-tight tabular-nums">
        {displayScore}
      </span>
    </div>
  );
};

const ProcessSection = () => {
  const [activeStep, setActiveStep] = useState("01");

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white py-20 lg:py-28 border-t border-[#e5e5e5]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: smoothEase }}
          className="max-w-2xl mb-12 lg:mb-14"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-[#555555]">
            HOW WE WORK
          </p>

          <h2 className="mt-3 font-serif text-[40px] sm:text-[50px] lg:text-[62px] font-normal text-[#151515] leading-[1.12] tracking-[-0.035em]">
            A Simple SEO Process Designed to Help Your Business Grow
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#555555] leading-relaxed max-w-xl">
            Good SEO takes the right strategy, consistent work, and regular
            improvements. We follow a clear step-by-step process to help
            your business improve its search visibility, attract relevant
            visitors, and generate more opportunities online.
          </p>
        </motion.div>

        {/* Two-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">

          {/* Left Column: Interactive 4-Step Accordion */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: smoothEase }}
            className="lg:col-span-7 border-t border-b border-[#e5e5e5] divide-y divide-[#e5e5e5]"
          >
            {processSteps.map((step) => {
              const isOpen = activeStep === step.id;

              return (
                <div key={step.id} className="relative py-5 sm:py-6">

                  {/* Active Mint Green Indicator */}
                  {isOpen && (
                    <motion.span
                      layoutId="process-active-line"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute left-0 top-3 bottom-3 w-[3px] bg-[#A3F7D2] rounded-full"
                    />
                  )}

                  <button
                    type="button"
                    onClick={() => setActiveStep(step.id)}
                    aria-expanded={isOpen}
                    className={`w-full flex items-center justify-between gap-4 text-left group cursor-pointer transition-all duration-200 ${
                      isOpen ? "pl-4" : "pl-0 hover:pl-2"
                    }`}
                  >
                    <span
                      className={`font-serif text-[22px] sm:text-[25px] lg:text-[27px] font-medium leading-[1.25] tracking-[-0.02em] transition-colors duration-200 ${
                        isOpen
                          ? "text-[#151515]"
                          : "text-[#777777] group-hover:text-[#151515]"
                      }`}
                    >
                      {step.title}
                    </span>

                    <span
                      className={`text-lg sm:text-xl font-medium tabular-nums transition-colors duration-200 ${
                        isOpen
                          ? "text-[#151515] bg-[#A3F7D2] px-2 py-1 rounded-md"
                          : "text-[#999999] group-hover:text-[#151515]"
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
                        <div className="pt-4 pl-4 pr-4 sm:pr-8">

                          <p className="text-base sm:text-lg text-[#555555] leading-relaxed">
                            {step.description}
                          </p>

                          <div className="mt-4 p-4 rounded-xl bg-[#f5fdf9] border border-[#d9f5e8]">
                            <p className="text-base text-[#333333] leading-relaxed">
                              <span className="font-bold text-[#151515]">
                                {step.result.split(":")[0]}:
                              </span>{" "}
                              {step.result.split(":").slice(1).join(":").trim()}
                            </p>
                          </div>

                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>
              );
            })}
          </motion.div>

          {/* Right Column: SEO Process Dashboard */}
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
                  "linear-gradient(145deg, #151515 0%, #222222 55%, #101010 100%)",
              }}
              className="relative rounded-2xl p-6 sm:p-8 overflow-hidden border border-[#333333] shadow-2xl"
            >

              {/* Step 01: Website Audit */}
              <AnimatePresence mode="wait">

                {activeStep === "01" && (
                  <motion.div
                    key="step-01"
                    className="relative z-10 space-y-6"
                  >

                    {/* Top Card */}
                    <motion.div
                      initial={{ opacity: 0, x: 28 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.35, ease: smoothEase }}
                      whileHover={{ y: -3 }}
                      className="ml-auto w-full max-w-[330px] rounded-xl bg-[#202020] border border-white/10 shadow-[0_20px_45px_rgba(0,0,0,0.4)] overflow-hidden"
                    >
                      <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
                        <span className="text-sm font-semibold text-white flex items-center gap-2">
                          <SearchCheck className="w-4 h-4 text-[#A3F7D2]" />
                          Website SEO Audit
                        </span>

                        <span className="text-xs font-medium text-[#A3F7D2]">
                          Step 01
                        </span>
                      </div>

                      <div className="p-4 space-y-3 text-sm">

                        <div className="flex items-center justify-between text-[#cccccc]">
                          <span className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#A3F7D2] shrink-0" />
                            Website Structure
                          </span>

                          <span className="text-white font-semibold">
                            Reviewed
                          </span>
                        </div>

                        <div className="flex items-center justify-between text-[#cccccc]">
                          <span className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#A3F7D2] shrink-0" />
                            Keyword Visibility
                          </span>

                          <span className="text-white font-semibold">
                            Checked
                          </span>
                        </div>

                        <div className="flex items-center justify-between text-[#cccccc]">
                          <span className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#A3F7D2] shrink-0" />
                            Technical Issues
                          </span>

                          <span className="text-[#A3F7D2] font-semibold">
                            Identified
                          </span>
                        </div>

                      </div>
                    </motion.div>

                    {/* Bottom Card: Website Audit Snapshot */}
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
                      className="mr-auto w-full max-w-[330px] rounded-xl bg-[#202020] border border-white/10 shadow-[0_20px_45px_rgba(0,0,0,0.4)] overflow-hidden"
                    >
                      <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
                        <span className="text-sm font-semibold text-white">
                          Sample audit snapshot
                        </span>

                        <span className="text-xs text-[#A3F7D2]">
                          Example only
                        </span>
                      </div>

                      <div className="p-4 flex items-center gap-6">

                        <AuditDonut
                          score="49"
                          segments={[
                            { percent: 45, color: "#A3F7D2" },
                            { percent: 35, color: "#999999" },
                            { percent: 20, color: "#FFFFFF" },
                          ]}
                        />

                        <div className="flex-1 space-y-2.5 text-sm">

                          <div className="flex items-center justify-between">
                            <span className="flex items-center gap-2 text-[#cccccc]">
                              <span className="w-2 h-2 rounded-full bg-[#A3F7D2]" />
                              Technical Checks
                            </span>
                          </div>

                          <div className="flex items-center justify-between">
                            <span className="flex items-center gap-2 text-[#cccccc]">
                              <span className="w-2 h-2 rounded-full bg-[#999999]" />
                              Content Review
                            </span>
                          </div>

                          <div className="flex items-center justify-between">
                            <span className="flex items-center gap-2 text-[#cccccc]">
                              <span className="w-2 h-2 rounded-full bg-white" />
                              Other Checks
                            </span>
                          </div>

                          <p className="text-xs text-[#999999] pt-1">
                            Illustrative sample score
                          </p>

                        </div>
                      </div>
                    </motion.div>

                  </motion.div>
                )}

                {/* Step 02: SEO Strategy */}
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
                      className="ml-auto w-full max-w-[330px] rounded-xl bg-[#202020] border border-white/10 shadow-[0_20px_45px_rgba(0,0,0,0.4)] overflow-hidden"
                    >
                      <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
                        <span className="text-sm font-semibold text-white">
                          Keyword Research
                        </span>

                        <Target className="w-4 h-4 text-[#A3F7D2]" />
                      </div>

                      <div className="p-4 space-y-3 text-sm">

                        <div className="flex justify-between text-[#cccccc]">
                          <span>Buyer-intent keywords</span>
                          <span className="text-[#A3F7D2] font-semibold">
                            Identify
                          </span>
                        </div>

                        <div className="flex justify-between text-[#cccccc]">
                          <span>Competitor opportunities</span>
                          <span className="text-white font-semibold">
                            Analyze
                          </span>
                        </div>

                        <div className="flex justify-between text-[#cccccc]">
                          <span>Target audience searches</span>
                          <span className="text-white font-semibold">
                            Research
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
                      className="mr-auto w-full max-w-[330px] rounded-xl bg-[#202020] border border-white/10 shadow-[0_20px_45px_rgba(0,0,0,0.4)] overflow-hidden"
                    >
                      <div className="px-4 py-3 border-b border-white/10">
                        <span className="text-sm font-semibold text-white">
                          Your SEO Roadmap
                        </span>
                      </div>

                      <div className="p-4 space-y-3 text-sm text-[#cccccc]">

                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#A3F7D2] shrink-0" />
                          <span>Important service pages</span>
                        </div>

                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#A3F7D2] shrink-0" />
                          <span>Relevant content opportunities</span>
                        </div>

                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#A3F7D2] shrink-0" />
                          <span>Priority SEO improvements</span>
                        </div>

                      </div>
                    </motion.div>

                  </motion.div>
                )}

                {/* Step 03: SEO Implementation */}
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
                      className="ml-auto w-full max-w-[330px] rounded-xl bg-[#202020] border border-white/10 shadow-[0_20px_45px_rgba(0,0,0,0.4)] overflow-hidden"
                    >
                      <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
                        <span className="text-sm font-semibold text-white">
                          SEO Implementation
                        </span>

                        <span className="text-sm text-[#A3F7D2] font-medium">
                          Workflow
                        </span>
                      </div>

                      <div className="p-4 space-y-3 text-sm text-[#cccccc]">

                        <div className="flex items-center justify-between">
                          <span>Technical SEO improvements</span>

                          <span className="text-[#A3F7D2] font-medium">
                            Priority
                          </span>
                        </div>

                        <div className="flex items-center justify-between">
                          <span>Website content updates</span>

                          <span className="text-white font-medium">
                            Planned
                          </span>
                        </div>

                        <div className="flex items-center justify-between">
                          <span>Internal link optimization</span>

                          <span className="text-white font-medium">
                            Planned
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
                      className="mr-auto w-full max-w-[330px] rounded-xl bg-[#202020] border border-white/10 shadow-[0_20px_45px_rgba(0,0,0,0.4)] overflow-hidden"
                    >
                      <div className="px-4 py-3 border-b border-white/10">
                        <span className="text-sm font-semibold text-white">
                          Example Website Health
                        </span>
                      </div>

                      <div className="p-4 flex items-center gap-6">

                        <AuditDonut
                          score="98"
                          segments={[
                            { percent: 94, color: "#A3F7D2" },
                            { percent: 6, color: "#999999" },
                          ]}
                        />

                        <div className="flex-1 space-y-2 text-sm">

                          <div className="flex justify-between text-[#cccccc]">
                            <span>Technical Review</span>
                            <span className="text-white font-medium">
                              Checked
                            </span>
                          </div>

                          <div className="flex justify-between text-[#cccccc]">
                            <span>Mobile Experience</span>
                            <span className="text-white font-medium">
                              Reviewed
                            </span>
                          </div>

                          <div className="flex justify-between text-[#cccccc]">
                            <span>Page Optimization</span>
                            <span className="text-[#A3F7D2] font-medium">
                              Improved
                            </span>
                          </div>

                        </div>
                      </div>
                    </motion.div>

                  </motion.div>
                )}

                {/* Step 04: SEO Monitoring & Growth */}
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
                      className="ml-auto w-full max-w-[330px] rounded-xl bg-[#202020] border border-white/10 shadow-[0_20px_45px_rgba(0,0,0,0.4)] overflow-hidden"
                    >
                      <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">

                        <span className="text-sm font-semibold text-white">
                          SEO Performance Tracking
                        </span>

                        <TrendingUp className="w-4 h-4 text-[#A3F7D2]" />

                      </div>

                      <div className="p-4 space-y-3 text-sm">

                        <div className="flex justify-between text-[#cccccc]">
                          <span>Organic website traffic</span>
                          <span className="text-[#A3F7D2] font-semibold">
                            Monitored
                          </span>
                        </div>

                        <div className="flex justify-between text-[#cccccc]">
                          <span>Customer enquiries</span>
                          <span className="text-white font-semibold">
                            Tracked
                          </span>
                        </div>

                        <div className="flex justify-between text-[#cccccc]">
                          <span>Keyword visibility</span>
                          <span className="text-white font-semibold">
                            Reviewed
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
                      className="mr-auto w-full max-w-[330px] rounded-xl bg-[#202020] border border-white/10 shadow-[0_20px_45px_rgba(0,0,0,0.4)] overflow-hidden"
                    >

                      <div className="px-4 py-3 border-b border-white/10">
                        <span className="text-sm font-semibold text-white">
                          Continuous SEO Improvements
                        </span>
                      </div>

                      <div className="p-4 text-sm text-[#cccccc] leading-relaxed">
                        Every month, we review your website's performance,
                        identify new keyword opportunities, improve pages
                        that need attention, and adjust the SEO strategy
                        based on real search data.
                      </div>

                      <div className="px-4 pb-4">

                        <a
                          href="#contact"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A3F7D2] hover:text-white transition-colors group"
                        >
                          <span>Discuss Your SEO Goals</span>

                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                        </a>

                      </div>
                    </motion.div>

                  </motion.div>
                )}

              </AnimatePresence>

              {/* Dashboard Disclaimer */}
              <p className="relative z-10 mt-6 pt-4 border-t border-white/10 text-xs text-[#999999] leading-relaxed">
                Dashboard visuals are illustrative examples of the SEO
                review and reporting process, not actual client performance
                results.
              </p>

            </div>
          </motion.div>

        </div>

        {/* Bottom Supporting Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: smoothEase }}
          className="mt-12 p-6 sm:p-8 rounded-2xl bg-[#f7f7f7] border border-[#e5e5e5] flex flex-col md:flex-row items-start md:items-center justify-between gap-5"
        >

          <div className="max-w-2xl">

            <h3 className="font-serif text-[29px] sm:text-[34px] lg:text-[36px] font-medium text-[#151515] leading-tight tracking-[-0.025em]">
              Ready to Improve Your Website's Search Visibility?
            </h3>

            <p className="mt-2 text-base text-[#555555] leading-relaxed">
              Every business has different SEO needs. Let's understand
              your goals, review your current website, and identify
              opportunities that can help you attract more relevant
              visitors and potential customers through organic search.
            </p>

          </div>

          <a
            href="#contact"
            className="shrink-0 inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-[#A3F7D2] text-[#151515] hover:bg-[#82E8BC] font-mono font-semibold uppercase text-sm sm:text-base transition-colors duration-200"
          >
            Start Your SEO Journey

            <ArrowRight className="w-4 h-4" />
          </a>

        </motion.div>

      </div>
    </section>
  );
};

export default ProcessSection;
