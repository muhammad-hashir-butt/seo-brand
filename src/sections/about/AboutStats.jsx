
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const headingFont = {
  fontFamily: '"Playfair Display", Georgia, serif',
};

const stats = [
  {
    value: "150+",
    title: "Projects completed",
    description: "Across industries and markets.",
  },
  {
    value: "100+",
    title: "Businesses supported",
    description: "From startups to established brands.",
  },
  {
    value: "98%",
    title: "Client satisfaction",
    description: "Built on consistent performance.",
  },
  {
    value: "360°",
    title: "Digital expertise",
    description: "Search, strategy and development.",
  },
];

const AboutStats = () => {
  const reducedMotion = useReducedMotion();

  const getTransition = (delay = 0, duration = 0.65) => ({
    duration: reducedMotion ? 0 : duration,
    delay: reducedMotion ? 0 : delay,
    ease: smoothEase,
  });

  return (
    <section
      id="about-stats"
      style={{ fontFamily: '"Inter", sans-serif' }}
      className="relative w-full overflow-hidden bg-white py-14 sm:py-20 lg:py-24 border-b border-[#E5E5E5]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* TOP TWO-COLUMN SECTION */}
        <div className="mb-10 sm:mb-12 lg:mb-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">

          {/* LEFT SIDE — CONTENT */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={getTransition()}
            className="lg:col-span-6 min-w-0"
          >
            {/* SECTION LABEL */}
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[3px] w-9 shrink-0 bg-[#A3F7D2]" />

              <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#287A58]">
                Traeksys in numbers
              </span>
            </div>

            {/* MAIN HEADING */}
            <h2
              style={headingFont}
              className="text-[36px] sm:text-[46px] lg:text-[56px] xl:text-[60px] font-medium leading-[1.13] tracking-[-0.035em] text-[#151515]"
            >
              Good work.

              <span className="block mt-1 text-[#287A58]">
                Better results.
              </span>
            </h2>

            {/* DESCRIPTION */}
            <p className="mt-5 sm:mt-6 max-w-[500px] text-[17px] sm:text-[18px] lg:text-[19px] font-normal leading-[1.8] text-[#555555]">
              We measure our success by the progress our
              clients make. From improving search visibility
              to building stronger digital experiences,
              our work is focused on what matters to your
              business.
            </p>
          </motion.div>

          {/* RIGHT SIDE — SEO IMAGE */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={getTransition(0.1, 0.8)}
            className="lg:col-span-6 min-w-0"
          >
            <div className="group relative w-full h-[240px] sm:h-[300px] lg:h-[340px] overflow-hidden rounded-[20px] bg-[#E9FBF3]">

              {/* SEO & DIGITAL MARKETING IMAGE */}
              <img
                src="https://images.pexels.com/photos/6476258/pexels-photo-6476258.jpeg?auto=compress&cs=tinysrgb&w=1400"
                alt="Digital marketing team analyzing performance charts and developing search marketing strategies"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={(event) => {
                  const image = event.currentTarget;

                  if (image.dataset.fallback) return;

                  image.dataset.fallback = "true";
                  image.src =
                    "https://images.pexels.com/photos/3861957/pexels-photo-3861957.jpeg?auto=compress&cs=tinysrgb&w=1400";

                  image.alt =
                    "Laptop displaying performance analytics and growth charts";
                }}
                className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
              />

              {/* SUBTLE IMAGE SHADE */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-black/[0.04] pointer-events-none"
              />

            </div>
          </motion.div>

        </div>

        {/* ORIGINAL FOUR-COLUMN STATISTICS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-[#E5E5E5]">

          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={reducedMotion ? false : { opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={getTransition(index * 0.1)}
              className={`group relative min-w-0 py-8 sm:py-10 lg:py-12 border-[#E5E5E5]
                ${index > 0 ? "border-t sm:border-t-0" : ""}
                ${index % 2 === 1 ? "sm:border-l sm:pl-8" : ""}
                ${index >= 2 ? "sm:border-t lg:border-t-0" : ""}
                ${index > 0 ? "lg:border-l lg:pl-7 xl:pl-8" : ""}
                sm:pr-5 lg:pr-6
              `}
            >
              {/* STATISTIC NUMBER */}
              <motion.span
                style={headingFont}
                whileHover={{ y: reducedMotion ? 0 : -4 }}
                transition={getTransition(0, 0.3)}
                className="block text-[56px] sm:text-[64px] lg:text-[70px] xl:text-[76px] font-medium leading-none tracking-[-0.045em] tabular-nums text-[#151515] transition-colors duration-300 group-hover:text-[#287A58]"
              >
                {stat.value}
              </motion.span>

              {/* MINT ACCENT */}
              <div
                aria-hidden="true"
                className="mt-5 h-[3px] w-10 bg-[#A3F7D2] transition-all duration-500 group-hover:w-16 motion-reduce:transition-none"
              />

              {/* STATISTIC TITLE */}
              <h3
                style={headingFont}
                className="mt-5 text-[23px] sm:text-[25px] lg:text-[26px] font-medium leading-[1.3] tracking-tight text-[#151515]"
              >
                {stat.title}
              </h3>

              {/* STATISTIC DESCRIPTION */}
              <p className="mt-3 max-w-[240px] text-[15px] sm:text-[16px] leading-[1.75] text-[#666666]">
                {stat.description}
              </p>

              {/* HOVER UNDERLINE */}
              <span
                aria-hidden="true"
                className="absolute bottom-[-1px] left-0 h-[2px] w-full origin-left scale-x-0 bg-[#A3F7D2] transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none"
              />

            </motion.div>
          ))}

        </div>

        {/* SECTION FOOTER */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={getTransition(0.1)}
          className="mt-6 sm:mt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#777777]">
            Independent thinking. Long-term partnerships.
          </p>

          <a
            href="/our-work"
            className="group inline-flex shrink-0 items-center gap-2.5 text-[15px] sm:text-[16px] font-semibold text-[#287A58] hover:text-[#151515] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#287A58] focus-visible:ring-offset-4"
          >
            Explore our work

            <ArrowUpRight
              aria-hidden="true"
              size={20}
              strokeWidth={1.7}
              className="transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
            />
          </a>

        </motion.div>
      </div>
    </section>
  );
};

export default AboutStats;
