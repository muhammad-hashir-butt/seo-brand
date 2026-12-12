
import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const smoothEase = [0.22, 1, 0.36, 1];

const stats = [
  { target: 100, suffix: "+", label: "Years Combined SEO Experience" },
  { target: 150, suffix: "+", label: "Search Campaigns Launched" },
  { target: 20, suffix: "+", label: "Competitive Markets Served" },
  { target: 100, suffix: "%", label: "Custom White-Hat Execution" },
];

// Smooth count-up number when scrolled into view
const AnimatedCounter = ({ target, suffix }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 1100;
    const stepTime = 20;
    const totalSteps = duration / stepTime;
    const increment = target / totalSteps;

    const timer = setInterval(() => {
      start += increment;

      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count}
      <span className="text-[#287A58]">{suffix}</span>
    </span>
  );
};

const VisionSection = () => {
  return (
    <section
      id="vision"
      className="relative overflow-hidden bg-white py-20 lg:py-28 border-t border-[#e5e5e5]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* PART 1: Animated Count-Up Stats Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: smoothEase }}
          className="border-y border-[#e5e5e5]"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#e5e5e5]">

            {stats.map((item) => (
              <div
                key={item.label}
                className="group relative px-6 py-8 sm:py-9 text-center lg:text-left overflow-hidden hover:bg-[#f5f5f5] transition-colors duration-200"
              >

                {/* Serif Animated Numbers */}
                <div className="font-serif text-5xl sm:text-[54px] font-normal text-[#151515] tracking-tight tabular-nums">
                  <AnimatedCounter
                    target={item.target}
                    suffix={item.suffix}
                  />
                </div>

                {/* Stat Label */}
                <p className="mt-3 text-[15px] sm:text-base text-[#555555] group-hover:text-[#151515] transition-colors">
                  {item.label}
                </p>

                {/* Bottom Hover Accent Line */}
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#A3F7D2] -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />

              </div>
            ))}

          </div>
        </motion.div>

        {/* PART 2: Editorial Vision Split */}
        <div
          style={{ marginTop: "80px" }}
          className="max-w-5xl mx-auto flex flex-col md:flex-row items-start gap-6 md:gap-16"
        >

          {/* Left Animated Line + Label */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.6, ease: smoothEase }}
            className="shrink-0 pt-2 flex items-center gap-3"
          >

            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: smoothEase }}
              style={{ transformOrigin: "left" }}
              className="w-7 h-[2px] bg-[#A3F7D2] inline-block"
            />

            <span className="text-sm font-semibold uppercase tracking-widest text-[#555555] whitespace-nowrap">
              OUR VISION / 01
            </span>

          </motion.div>

          {/* Right Vision Statements */}
          <div className="space-y-6">

            <motion.h2
              initial={{ opacity: 0, x: 45 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.65, ease: smoothEase }}
              className="font-serif font-normal text-[38px] sm:text-[48px] lg:text-[60px] text-[#151515] leading-[1.12] tracking-[-0.035em]"
            >
              Your digital presence should do more than simply exist.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, x: -45 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.65, delay: 0.1, ease: smoothEase }}
              className="font-serif font-normal text-[38px] sm:text-[48px] lg:text-[60px] text-[#287A58] leading-[1.12] tracking-[-0.035em]"
            >
              It should rank where buyers search and move your revenue forward.
            </motion.p>

          </div>
        </div>

      </div>
    </section>
  );
};

export default VisionSection;
