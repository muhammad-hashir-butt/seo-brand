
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
      className="relative overflow-hidden bg-white py-20 lg:py-28 border-t border-[#e5e5e5]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 text-center">

        {/* Eyebrow & Heading */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: smoothEase }}
        >
          <p className="text-sm sm:text-base font-semibold uppercase tracking-[0.18em] text-[#555555]">
            OUR APPROACH TO ORGANIC GROWTH
          </p>

          <h2 className="mt-4 font-serif font-normal text-[40px] sm:text-[50px] lg:text-[64px] text-[#151515] leading-[1.12] tracking-[-0.035em]">
            Strategy, Technology & Growth
            <br className="hidden sm:block" />
            <span className="bg-[#A3F7D2] px-2">
              - Working Together
            </span>
          </h2>
        </motion.div>

        {/* Supporting Text */}
        <motion.p
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, delay: 0.1, ease: smoothEase }}
          className="mt-6 max-w-2xl mx-auto text-[17px] sm:text-[18px] text-[#555555] leading-relaxed"
        >
          Your online presence should be more than just a static listing. We
          bring technical SEO, search strategy, high-intent content, and ongoing
          optimization together to build organic growth that supports your
          business goals.
        </motion.p>

        {/* About Page CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, delay: 0.18, ease: smoothEase }}
          className="mt-8"
        >
          <a
            href="/about"
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[#A3F7D2] hover:bg-[#82E8BC] text-[#151515] text-sm sm:text-[15px] font-semibold uppercase tracking-wider transition-colors duration-200 group"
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
            className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-[2px] bg-[#A3F7D2] origin-center"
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

                  {/* Mint Circular Icon Badge with Step Number */}
                  <div className="relative mb-5">

                    <div className="w-20 h-20 rounded-full bg-[#A3F7D2] text-[#151515] flex items-center justify-center shadow-[0_8px_25px_rgba(0,0,0,0.08)] border-4 border-white group-hover:scale-105 group-hover:shadow-[0_10px_30px_rgba(163,247,210,0.45)] transition-all duration-200">

                      <IconComponent className="w-7 h-7 stroke-[2]" />

                    </div>

                    {/* Small Number Pill on Top-Left */}
                    <span className="absolute -top-1 -left-1 w-7 h-7 rounded-full bg-[#151515] text-[#A3F7D2] text-sm font-bold flex items-center justify-center border-2 border-white shadow">
                      {step.number}
                    </span>

                  </div>

                  {/* Step Title & Description */}
                  <h3 className="font-serif text-[23px] sm:text-[25px] font-medium text-[#151515] mb-2">
                    {step.title}
                  </h3>

                  <p className="text-[16px] sm:text-[17px] text-[#666666] leading-relaxed max-w-[250px]">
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
