import React from "react";
import { motion } from "framer-motion";
import { Search, PenTool, LineChart, Rocket, ArrowRight } from "lucide-react";

const approachSteps = [
  {
    number: "1",
    title: "Strategy",
    description:
      "We research your market, buyer keywords, and competitor gaps.",
    icon: Search,
    enterFrom: -45,
  },
  {
    number: "2",
    title: "Build",
    description:
      "We fix technical SEO and craft high-converting landing pages.",
    icon: PenTool,
    enterFrom: -30,
  },
  {
    number: "3",
    title: "Optimize",
    description:
      "We refine on-page signals, speed, and search visibility.",
    icon: LineChart,
    enterFrom: 30,
  },
  {
    number: "4",
    title: "Grow",
    description:
      "We scale authority backlinks and compound your organic ROI.",
    icon: Rocket,
    enterFrom: 45,
  },
];

const smoothEase = [0.22, 1, 0.36, 1];

const ApproachSection = () => {
  return (
    <section
      id="approach"
      className="relative overflow-hidden bg-[#060913] py-20 lg:py-28 border-t border-white/10"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 text-center">
        {/* Eyebrow & Heading sliding from Left */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: smoothEase }}
        >
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-blue-400">
            OUR APPROACH TO ORGANIC GROWTH
          </p>

          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[42px] font-bold text-white leading-[1.18] tracking-[-0.02em]">
            Strategy, Technology & Growth <br className="hidden sm:block" />
            <span className="text-blue-500">- Working Together</span>
          </h2>
        </motion.div>

        {/* Supporting Text sliding from Right */}
        <motion.p
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, delay: 0.1, ease: smoothEase }}
          className="mt-5 max-w-2xl mx-auto text-[15px] sm:text-[15.5px] text-slate-300 leading-relaxed"
        >
          Your online presence should be more than just a static listing. We
          bring technical SEO, search strategy, high-intent content, and ongoing
          optimization together to build organic growth that supports your
          business goals.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, delay: 0.18, ease: smoothEase }}
          className="mt-8"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-[13px] font-semibold uppercase tracking-wider transition-colors duration-200 group"
          >
            <span>Learn More About Us</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </motion.div>

        {/* 4-Step Connected Timeline */}
        <div className="relative mt-16 lg:mt-20">
          {/* Horizontal Connecting Line (Desktop Only) */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, delay: 0.15, ease: smoothEase }}
            className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-[1px] bg-blue-500/35 origin-center"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 relative z-10">
            {approachSteps.map((step, index) => {
              const IconComponent = step.icon;

              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, x: step.enterFrom }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.08,
                    ease: smoothEase,
                  }}
                  className="flex flex-col items-center text-center group"
                >
                  {/* White Circular Icon Badge with Step Number */}
                  <div className="relative mb-5">
                    <div className="w-20 h-20 rounded-full bg-white text-blue-600 flex items-center justify-center shadow-[0_12px_30px_rgba(0,0,0,0.45)] border-4 border-[#0D162B] group-hover:scale-105 transition-transform duration-200">
                      <IconComponent className="w-7 h-7 stroke-[2]" />
                    </div>

                    {/* Small Number Pill on Top-Left */}
                    <span className="absolute -top-1 -left-1 w-7 h-7 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center border-2 border-[#060913] shadow">
                      {step.number}
                    </span>
                  </div>

                  {/* Step Title & Description */}
                  <h3 className="text-[17px] font-bold text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-[13.5px] text-slate-400 leading-relaxed max-w-[220px]">
                    {step.description}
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

export default ApproachSection;