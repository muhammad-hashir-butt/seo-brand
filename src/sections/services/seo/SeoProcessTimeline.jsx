import React from "react";
import { motion } from "framer-motion";
import { Search, Target, SlidersHorizontal, TrendingUp } from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const processSteps = [
  {
    step: "01",
    title: "Research & Analyze",
    description:
      "We audit your website, competitors, and current search rankings to build a clear, data-driven baseline.",
    icon: Search,
    enterX: -45,
  },
  {
    step: "02",
    title: "Plan & Prioritize",
    description:
      "Our SEO strategists map custom roadmaps around your core services—prioritizing the fixes that move revenue fastest.",
    icon: Target,
    enterX: -20,
  },
  {
    step: "03",
    title: "Optimize & Implement",
    description:
      "We upgrade on-page copy, internal links, schema markup, indexing, and Core Web Vitals speed across key pages.",
    icon: SlidersHorizontal,
    enterX: 20,
  },
  {
    step: "04",
    title: "Measure & Improve",
    description:
      "We track organic traffic, calls, and qualified enquiries every month—continuously refining what delivers ROI.",
    icon: TrendingUp,
    enterX: 45,
  },
];

const SeoProcessTimeline = () => {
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
          className="text-center max-w-2xl mx-auto"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5285F5]">
            OUR SEO PROCESS
          </p>

          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[46px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#F5F7FA]">
            A Clear <span className="text-[#5285F5]">SEO Process</span> Built{" "}
            <br className="hidden sm:block" />
            Around Measurable Growth
          </h2>

          <p className="mt-4 text-[14.5px] sm:text-[16px] font-normal text-[#A5ADBC] leading-[1.72]">
            We combine research, technical SEO, content improvements, and
            ongoing analysis. Each stage has one clear purpose: find your
            baseline, prioritize winning opportunities, execute cleanly, and
            measure real business impact.
          </p>
        </motion.div>

        {/* 4-Step Connected Process Grid */}
        <div style={{ marginTop: "64px" }} className="relative">
          {/* Animated Connecting Horizontal Line (Desktop) */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: 0.15, ease: smoothEase }}
            style={{
              top: "36px",
              left: "12%",
              right: "12%",
              height: "1px",
              transformOrigin: "left",
            }}
            className="hidden lg:block absolute bg-gradient-to-r from-blue-600/30 via-blue-500/70 to-blue-600/30 z-0"
          />

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((item, idx) => {
              const IconComponent = item.icon;

              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, x: item.enterX }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.08,
                    ease: smoothEase,
                  }}
                  className="group flex flex-col items-center text-center"
                >
                  {/* Circular Icon Badge with Step Number */}
                  <div className="relative mb-6">
                    <div
                      style={{ width: "72px", height: "72px" }}
                      className="rounded-full bg-[#081022] group-hover:bg-white border-2 border-blue-500/60 group-hover:border-white text-blue-400 group-hover:text-blue-600 flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.65)] transition-all duration-300 group-hover:scale-105"
                    >
                      <IconComponent className="w-6 h-6" />
                    </div>

                    <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-blue-600 text-white text-[11px] font-bold flex items-center justify-center border-2 border-[#02040A]">
                      {item.step}
                    </span>
                  </div>

                  {/* Step Title & Copy */}
                  <h3 className="text-lg font-semibold text-white tracking-tight group-hover:text-[#5285F5] transition-colors">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-xs sm:text-sm text-[#A5ADBC] leading-relaxed max-w-[260px]">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SeoProcessTimeline;