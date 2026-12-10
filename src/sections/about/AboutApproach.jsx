import React from "react";
import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const keyPoints = [
  "Strategy That Aligns With Your Goals",
  "Search Systems Built Around Your Market",
  "Solutions Designed to Compound & Scale",
];

const AboutApproach = () => {
  return (
    <section
      style={{ paddingTop: "96px", paddingBottom: "96px" }}
      className="relative overflow-hidden bg-[#02040A]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* PART 1: Editorial Approach Statement */}
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-start gap-8 md:gap-16">
          {/* Left Vertical Label with Animated Line */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: smoothEase }}
            className="shrink-0 flex md:flex-col items-center gap-3 pt-2"
          >
            <motion.span
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: smoothEase }}
              style={{ transformOrigin: "top" }}
              className="hidden md:block w-[2px] h-10 bg-blue-500"
            />
            <span className="inline-block md:-rotate-90 md:mt-8 md:whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.26em] text-[#5285F5]">
              OUR APPROACH / 01
            </span>
          </motion.div>

          {/* Right Typographic Statements sliding from Opposite Sides */}
          <div className="space-y-6">
            <motion.h2
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, ease: smoothEase }}
              className="text-3xl sm:text-4xl lg:text-[46px] font-semibold leading-[1.16] tracking-[-0.03em] text-[#F5F7FA]"
            >
              Search marketing shouldn’t make growing your business more
              complicated.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, delay: 0.12, ease: smoothEase }}
              className="text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.16] tracking-[-0.03em] text-[#5285F5]"
            >
              It should make every channel work better.
            </motion.p>
          </div>
        </div>

        {/* Clean Open Vertical Breathing Space (No Divider Line) */}
        <div style={{ height: "96px" }} />

        {/* PART 2: Asymmetric 2-Column Value Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column sliding from Left */}
          <motion.div
            initial={{ opacity: 0, x: -55 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: smoothEase }}
            className="w-full"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5285F5]">
              WHY WORK WITH US
            </p>

            <h3 className="mt-3 text-3xl sm:text-4xl lg:text-[48px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#F5F7FA]">
              Built to <span className="text-[#5285F5]">Bridge</span> <br />
              Business and <br />
              Search Growth.
            </h3>
          </motion.div>

          {/* Right Column sliding from Right */}
          <motion.div
            initial={{ opacity: 0, x: 55 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.1, ease: smoothEase }}
            className="w-full space-y-6"
          >
            <p className="text-[15px] sm:text-[16.5px] font-normal text-[#A5ADBC] leading-[1.75]">
              We bring together search strategy, clean technical execution, and
              clear analytics to create systems that drive visibility, buyer
              trust, and consistent lead growth.
            </p>

            {/* Staggered Checkmark List */}
            <ul className="space-y-3.5">
              {keyPoints.map((point, idx) => (
                <motion.li
                  key={point}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.2 + idx * 0.08,
                    ease: smoothEase,
                  }}
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-3 text-sm sm:text-base font-medium text-slate-200 transition-transform duration-150"
                >
                  <Check className="w-4 h-4 text-blue-500 shrink-0" />
                  <span>{point}</span>
                </motion.li>
              ))}
            </ul>

            {/* Crisp CTA Button */}
            <div style={{ paddingTop: "8px" }}>
              <motion.a
                href="#contact"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="group relative overflow-hidden inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-blue-600 text-white text-xs sm:text-sm font-semibold uppercase tracking-wider"
              >
                <span className="absolute inset-0 bg-blue-500 -translate-x-full group-hover:translate-x-0 transition-transform duration-250 ease-out z-0" />
                <span className="relative z-10">Start a Project</span>
                <ArrowRight className="relative z-10 w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutApproach;