
import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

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
  return (
    <section className="w-full bg-black py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-16">

        {/* Section Introduction */}
        <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="h-2 w-2 bg-blue-500" />

              <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-neutral-400">
                Traeksys in numbers
              </span>
            </div>

            <h2 className="text-[36px] font-medium leading-[1.1] tracking-[-0.04em] text-white sm:text-[44px] lg:text-[56px]">
              Good work.
              <br />
              Better results.
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="max-w-[390px] text-[15px] leading-[1.8] text-neutral-400"
          >
            We measure our success by the progress our
            clients make. From improving search visibility
            to building stronger digital experiences,
            our work is focused on what matters to your
            business.
          </motion.p>

        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 border-y border-neutral-800 sm:grid-cols-2 lg:grid-cols-4">

          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              className={`group relative py-9 lg:py-12
                ${index > 0 ? "border-t border-neutral-800 sm:border-t-0" : ""}
                ${index === 1 || index === 3 ? "sm:border-l sm:pl-8" : ""}
                ${index >= 2 ? "sm:border-t lg:border-t-0" : ""}
                ${index > 0 ? "lg:border-l lg:pl-8" : ""}
                lg:pr-6
              `}
            >
              {/* Number */}
              <span className="block text-[52px] font-medium leading-none tracking-[-0.055em] text-white transition-colors duration-300 group-hover:text-blue-400 sm:text-[60px] lg:text-[68px]">
                {stat.value}
              </span>

              {/* Title */}
              <h3 className="mt-6 text-[16px] font-medium text-neutral-200">
                {stat.title}
              </h3>

              {/* Description */}
              <p className="mt-2 max-w-[210px] text-[13px] leading-relaxed text-neutral-500">
                {stat.description}
              </p>

            </motion.div>
          ))}

        </div>

        {/* Section Footer */}
        <div className="mt-6 flex items-center justify-between gap-4">

          <p className="text-xs leading-relaxed text-neutral-500">
            Independent thinking. Long-term partnerships.
          </p>

          <a
            href="/our-work"
            className="group flex shrink-0 items-center gap-2 text-sm text-neutral-300 transition-colors duration-300 hover:text-white"
          >
            Explore our work

            <ArrowUpRight
              size={17}
              strokeWidth={1.5}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>

        </div>

      </div>
    </section>
  );
};

export default AboutStats;
