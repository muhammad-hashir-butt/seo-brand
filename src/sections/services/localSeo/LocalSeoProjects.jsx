
import React from "react";
import { motion, useReducedMotion } from "framer-motion";

const smoothEase = [0.22, 1, 0.36, 1];

const localCases = [
  {
    client: "ClearPath Dental Care",
    niche: "Dental Clinic · Multi-Location",
    summary:
      "Optimized Google Business Profiles, improved local directory listings, and developed city-specific treatment pages to help nearby patients discover dental services.",
    image:
      "https://images.pexels.com/photos/3845810/pexels-photo-3845810.jpeg?auto=compress&cs=tinysrgb&w=900",
    statOneLabel: "Monthly Calls",
    statOneValue: "+215%",
    statTwoLabel: "Map Actions",
    statTwoValue: "+180%",
    initial: { opacity: 0, x: -45, y: 0 },
  },
  {
    client: "Atlas HVAC & Plumbing",
    niche: "Home Services · Regional",
    summary:
      "Strengthened local search visibility through dedicated service-area pages, relevant keyword optimization, and authentic customer review strategies.",
    image:
      "https://images.pexels.com/photos/8961065/pexels-photo-8961065.jpeg?auto=compress&cs=tinysrgb&w=900",
    statOneLabel: "Inbound Calls / Month",
    statOneValue: "320+",
    statTwoLabel: "Cities Served",
    statTwoValue: "12",
    initial: { opacity: 0, x: 0, y: 35 },
  },
  {
    client: "Kowalski Family Law",
    niche: "Law Firm · Local Search",
    summary:
      "Improved legal practice pages, implemented structured data, and strengthened local business listings to reach potential clients searching for legal services.",
    image:
      "https://images.pexels.com/photos/5668858/pexels-photo-5668858.jpeg?auto=compress&cs=tinysrgb&w=900",
    statOneLabel: "Consultations",
    statOneValue: "+185%",
    statTwoLabel: "Top-3 Keywords",
    statTwoValue: "22",
    initial: { opacity: 0, x: 45, y: 0 },
  },
];

const LocalSeoProjects = () => {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="local-seo-projects"
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28 border-b border-[#E5E5E5]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* SECTION HEADER */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 lg:gap-12 items-end mb-12 lg:mb-14">

          {/* LEFT HEADING */}
          <motion.div
            initial={{
              opacity: reducedMotion ? 1 : 0,
              x: reducedMotion ? 0 : -40,
            }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: reducedMotion ? 0 : 0.7,
              ease: smoothEase,
            }}
          >

            <div className="flex items-center gap-3 mb-5">

              <span className="w-9 h-[3px] bg-[#A3F7D2]" />

              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.17em] text-[#287A58]">
                FEATURED LOCAL PROJECTS
              </p>

            </div>

            <h2 className="font-serif font-medium text-[38px] sm:text-[48px] lg:text-[54px] leading-[1.15] tracking-[-0.035em] text-[#151515]">

              Local SEO Projects Built for

              <span className="block mt-1 text-[#287A58]">
                Business Growth.
              </span>

            </h2>

          </motion.div>

          {/* RIGHT DESCRIPTION */}
          <motion.p
            initial={{
              opacity: reducedMotion ? 1 : 0,
              x: reducedMotion ? 0 : 40,
            }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: reducedMotion ? 0 : 0.7,
              delay: reducedMotion ? 0 : 0.1,
              ease: smoothEase,
            }}
            className="text-[17px] sm:text-[18px] text-[#555555] leading-[1.85]"
          >

            Explore how targeted Local SEO strategies help
            businesses across different industries improve
            their Google Maps visibility, reach nearby
            customers, and create more opportunities for
            enquiries, appointments, and visits.

          </motion.p>

        </div>

        {/* THREE EQUAL-HEIGHT PROJECTS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12 items-stretch">

          {localCases.map((item, idx) => (

            <motion.article
              key={item.client}
              initial={
                reducedMotion
                  ? { opacity: 1, x: 0, y: 0 }
                  : item.initial
              }
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: reducedMotion ? 0 : 0.7,
                delay: reducedMotion ? 0 : idx * 0.1,
                ease: smoothEase,
              }}
              className="group relative flex flex-col h-full min-w-0"
            >

              {/* PROJECT IMAGE */}
              <div className="relative w-full h-[240px] sm:h-[260px] lg:h-[275px] rounded-[18px] overflow-hidden bg-[#F3F5F4] shrink-0">

                <img
                  src={item.image}
                  alt={`${item.niche} project illustration`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none"
                />

              </div>

              {/* PROJECT CONTENT */}
              <div className="pt-6 pb-6 flex-1">

                {/* CATEGORY */}
                <p className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.12em] text-[#287A58]">

                  {item.niche}

                </p>

                {/* CLIENT NAME */}
                <h3 className="mt-3 font-serif font-medium text-[27px] sm:text-[29px] lg:text-[30px] leading-[1.25] tracking-tight text-[#151515] group-hover:text-[#287A58] transition-colors duration-300">

                  {item.client}

                </h3>

                {/* DESCRIPTION */}
                <p className="mt-4 text-[16px] sm:text-[17px] text-[#666666] leading-[1.8]">

                  {item.summary}

                </p>

              </div>

              {/* ALIGNED PROJECT STATISTICS */}
              <div className="mt-auto pt-6 border-t border-[#E5E5E5] shrink-0">

                {/* RESULTS LABEL */}
                <p className="mb-5 text-[11px] font-semibold uppercase tracking-wider text-[#777777] leading-4">

                  Illustrative Results

                </p>

                {/* EQUAL STATISTIC COLUMNS */}
                <div className="grid grid-cols-2 gap-4 items-stretch">

                  {/* FIRST STATISTIC */}
                  <div className="min-w-0 flex flex-col">

                    <div
                      className="
                        font-serif font-medium
                        text-[28px] sm:text-[32px] xl:text-[34px]
                        text-[#287A58]
                        leading-none
                        tracking-tight
                        tabular-nums
                        whitespace-nowrap
                        h-[42px]
                        flex items-center
                      "
                    >

                      {item.statOneValue}

                    </div>

                    <p
                      className="
                        mt-2
                        text-[14px] sm:text-[15px]
                        text-[#555555]
                        leading-6
                        h-[48px]
                      "
                    >

                      {item.statOneLabel}

                    </p>

                  </div>

                  {/* SECOND STATISTIC */}
                  <div className="min-w-0 flex flex-col border-l border-[#E5E5E5] pl-4">

                    <div
                      className="
                        font-serif font-medium
                        text-[28px] sm:text-[32px] xl:text-[34px]
                        text-[#287A58]
                        leading-none
                        tracking-tight
                        tabular-nums
                        whitespace-nowrap
                        h-[42px]
                        flex items-center
                      "
                    >

                      {item.statTwoValue}

                    </div>

                    <p
                      className="
                        mt-2
                        text-[14px] sm:text-[15px]
                        text-[#555555]
                        leading-6
                        h-[48px]
                      "
                    >

                      {item.statTwoLabel}

                    </p>

                  </div>

                </div>

              </div>

              {/* ALIGNED BOTTOM ACCENT LINE */}
              <div className="mt-5 w-full h-[2px] bg-[#E5E5E5] overflow-hidden shrink-0">

                <span className="block w-full h-full bg-[#A3F7D2] scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 motion-reduce:transition-none" />

              </div>

            </motion.article>

          ))}

        </div>

      </div>
    </section>
  );
};

export default LocalSeoProjects;
