import React, { useState } from "react";
import { motion } from "framer-motion";
import { Target, Monitor, TrendingUp, ArrowRight } from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const flowCircles = [
  {
    num: "01",
    title: "Strategy",
    description:
      "Search and keyword decisions aligned directly with your margins and commercial goals.",
    icon: Target,
    initial: { opacity: 0, x: -55, y: 0 },
  },
  {
    num: "02",
    title: "Technology",
    description:
      "Clean technical SEO, Core Web Vitals speed, and structured data engineered for reliable growth.",
    icon: Monitor,
    initial: { opacity: 0, x: 0, y: 40 },
  },
  {
    num: "03",
    title: "Growth",
    description:
      "Compounding organic traffic, AI visibility, and conversion tracking that scale with your business.",
    icon: TrendingUp,
    initial: { opacity: 0, x: 55, y: 0 },
  },
];

const AboutWhoWeAre = () => {
  const [activeCircle, setActiveCircle] = useState(1);

  return (
    <section
      style={{ paddingTop: "92px", paddingBottom: "96px" }}
      className="relative overflow-hidden bg-[#02040A] border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* TOP 2-COLUMN EDITORIAL SPLIT */}
        <div
          style={{ marginBottom: "72px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start"
        >
          {/* Top-Left Heading sliding from Left */}
          <motion.div
            initial={{ opacity: 0, x: -55 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: smoothEase }}
            className="w-full"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5285F5]">
              WHO WE ARE
            </p>

            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[48px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#F5F7FA]">
              We Make <br className="hidden sm:block" />
              Search Work <br className="hidden sm:block" />
              <span className="text-[#5285F5]">for Business.</span>
            </h2>
          </motion.div>

          {/* Top-Right Copy sliding from Right */}
          <motion.div
            initial={{ opacity: 0, x: 55 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.1, ease: smoothEase }}
            className="w-full space-y-5 text-[15px] sm:text-[16.5px] font-normal text-[#A5ADBC] leading-[1.78]"
          >
            <p>
              Our team was built around a simple belief: search visibility
              should move your business forward, not hold you back in guesswork.
            </p>
            <p>
              We partner with ambitious companies to solve ranking bottlenecks,
              strengthen technical authority, and create organic experiences
              that drive measurable revenue. Everything we do is grounded in
              strategy, built with precision, and designed to grow with you.
            </p>
          </motion.div>
        </div>

        {/* BOTTOM CONNECTED CIRCULAR FLOWCHART */}
        <div className="relative max-w-5xl mx-auto">
          {/* Animated Horizontal Flowchart Connectors (Desktop Only) */}
          <div
            aria-hidden="true"
            style={{ top: "88px", left: "16%", right: "16%" }}
            className="hidden lg:block absolute z-0 pointer-events-none"
          >
            <div className="relative w-full h-[2px] bg-white/10 overflow-hidden">
              {/* Drawing Blue Line */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.9, ease: smoothEase }}
                style={{ transformOrigin: "left" }}
                className="w-full h-full bg-gradient-to-r from-blue-600/40 via-blue-500 to-blue-600/40"
              />

              {/* Continuous Traveling Light Pulse Across Flowchart */}
              <motion.div
                animate={{ x: ["-20%", "120%"] }}
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  ease: "linear",
                }}
                style={{ width: "110px" }}
                className="absolute top-0 bottom-0 left-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-85"
              />
            </div>

            {/* Flow Direction Arrows Between Circles */}
            <div className="absolute -top-2.5 left-[31%] w-5 h-5 rounded-full bg-[#02040A] border border-blue-500/60 flex items-center justify-center text-blue-400">
              <ArrowRight className="w-3 h-3" />
            </div>
            <div className="absolute -top-2.5 right-[31%] w-5 h-5 rounded-full bg-[#02040A] border border-blue-500/60 flex items-center justify-center text-blue-400">
              <ArrowRight className="w-3 h-3" />
            </div>
          </div>

          {/* 3 Circular Flowchart Nodes */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
            {flowCircles.map((node, idx) => {
              const IconComponent = node.icon;
              const isSelected = activeCircle === idx;

              return (
                <motion.div
                  key={node.num}
                  initial={node.initial}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.7,
                    delay: idx * 0.1,
                    ease: smoothEase,
                  }}
                  onMouseEnter={() => setActiveCircle(idx)}
                  onClick={() => setActiveCircle(idx)}
                  className="flex flex-col items-center text-center cursor-pointer group"
                >
                  {/* Circular Flowchart Node */}
                  <motion.div
                    whileHover={{ scale: 1.06 }}
                    transition={{ duration: 0.25, ease: smoothEase }}
                    style={{ width: "176px", height: "176px" }}
                    className={`relative rounded-full border-2 flex flex-col items-center justify-center p-5 transition-colors duration-300 shadow-[0_18px_45px_rgba(0,0,0,0.7)] ${
                      isSelected
                        ? "bg-white text-[#04070F] border-white shadow-[0_0_45px_rgba(59,130,246,0.35)]"
                        : "bg-[#060C1B] text-white border-blue-500/45 hover:border-blue-400"
                    }`}
                  >
                    {/* Step Number Pill on Top Edge */}
                    <span
                      className={`absolute -top-3 px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-widest border ${
                        isSelected
                          ? "bg-blue-600 text-white border-blue-500"
                          : "bg-[#02040A] text-blue-400 border-blue-500/50"
                      }`}
                    >
                      {node.num}
                    </span>

                    <div
                      className={`w-11 h-11 rounded-full flex items-center justify-center mb-3 transition-colors ${
                        isSelected
                          ? "bg-blue-600 text-white"
                          : "bg-blue-600/20 text-blue-400"
                      }`}
                    >
                      <IconComponent className="w-5 h-5" />
                    </div>

                    <h3
                      className={`text-lg font-bold tracking-tight ${
                        isSelected ? "text-[#04070F]" : "text-white"
                      }`}
                    >
                      {node.title}
                    </h3>
                  </motion.div>

                  {/* Clean Supporting Text Below Circle */}
                  <p className="mt-5 text-sm text-[#A5ADBC] leading-relaxed max-w-[250px]">
                    {node.description}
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

export default AboutWhoWeAre;