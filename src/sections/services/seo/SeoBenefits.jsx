
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Compass,
  TrendingUp,
  Target,
  Sprout,
  ArrowRight,
} from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const seoBenefits = [
  {
    title: "Reach the Right Audience",
    description:
      "Connect with potential customers who are actively searching for your products or services through targeted keywords and relevant website content.",
    icon: Compass,
    railStyle: "bg-[#A3F7D2] text-[#151515]",
  },
  {
    title: "Increase Organic Traffic",
    description:
      "Improve your visibility in Google search results and attract more relevant visitors without relying entirely on paid advertising.",
    icon: TrendingUp,
    railStyle: "bg-[#EAFBF3] text-[#287A58]",
  },
  {
    title: "Generate More Qualified Leads",
    description:
      "Turn interested website visitors into potential customers through optimized service pages, helpful content, and clear contact options.",
    icon: Target,
    railStyle: "bg-[#A3F7D2] text-[#151515]",
  },
  {
    title: "Support Long-Term Business Growth",
    description:
      "Build a stronger online presence with an ongoing SEO strategy that adapts to your business goals, competition, and changing customer needs.",
    icon: Sprout,
    railStyle: "bg-[#EAFBF3] text-[#287A58]",
  },
];

const SeoBenefits = () => {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="seo-benefits"
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28 border-b border-[#E5E5E5]"
      style={{
        fontFamily: '"Inter", sans-serif',
      }}
    >

      {/* SUBTLE MINT BACKGROUND ACCENT */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-[450px] h-[450px] rounded-full bg-[#A3F7D2]/15 blur-[130px] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* LEFT COLUMN: SEO BENEFIT ROWS */}
          <div className="w-full space-y-4 order-2 lg:order-1">

            {seoBenefits.map((item, idx) => {
              const IconComponent = item.icon;

              return (
                <motion.article
                  key={item.title}
                  initial={{
                    opacity: reducedMotion ? 1 : 0,
                    x: reducedMotion ? 0 : -45,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.25,
                  }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.6,
                    delay: reducedMotion ? 0 : idx * 0.09,
                    ease: smoothEase,
                  }}
                  whileHover={{
                    x: reducedMotion ? 0 : 5,
                  }}
                  className="
                    group relative flex w-full items-stretch
                    rounded-2xl
                    bg-white
                    border border-[#E5E5E5]
                    hover:border-[#A3F7D2]
                    hover:bg-[#FAFFFC]
                    overflow-hidden
                    shadow-[0_5px_20px_rgba(0,0,0,0.035)]
                    hover:shadow-[0_12px_30px_rgba(40,122,88,0.07)]
                    transition-colors duration-300
                  "
                >

                  {/* LEFT ICON RAIL */}
                  <div
                    className={`
                      w-[65px] sm:w-[85px]
                      min-w-[65px] sm:min-w-[85px]
                      shrink-0 flex items-center justify-center
                      ${item.railStyle}
                      transition-colors duration-300
                      group-hover:bg-[#A3F7D2]
                    `}
                  >

                    <IconComponent
                      className="w-7 h-7 sm:w-8 sm:h-8 transition-transform duration-300 group-hover:scale-110"
                      strokeWidth={1.8}
                    />

                  </div>

                  {/* BENEFIT CONTENT */}
                  <div className="flex-1 min-w-0 px-5 sm:px-6 py-5 sm:py-6">

                    <h3
                      style={{
                        fontFamily: '"Playfair Display", Georgia, serif',
                      }}
                      className="text-[20px] sm:text-[23px] font-medium text-[#151515] leading-[1.3] tracking-tight group-hover:text-[#287A58] transition-colors duration-300"
                    >
                      {item.title}
                    </h3>

                    <p className="mt-2.5 text-[15px] sm:text-[16px] lg:text-[17px] text-[#666666] leading-[1.75]">
                      {item.description}
                    </p>

                  </div>

                  {/* BOTTOM HOVER ACCENT */}
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#A3F7D2] scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500" />

                </motion.article>
              );
            })}

          </div>

          {/* RIGHT COLUMN: MAIN EDITORIAL CONTENT */}
          <motion.div
            initial={{
              opacity: reducedMotion ? 1 : 0,
              x: reducedMotion ? 0 : 45,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.25,
            }}
            transition={{
              duration: reducedMotion ? 0 : 0.75,
              ease: smoothEase,
            }}
            className="w-full space-y-6 order-1 lg:order-2"
          >

            {/* SECTION LABEL */}
            <div className="flex items-center gap-3">

              <span className="w-9 h-[3px] bg-[#A3F7D2]" />

              <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.17em] text-[#287A58]">
                THE BENEFITS OF PROFESSIONAL SEO
              </p>

            </div>

            {/* MAIN HEADING */}
            <h2
              style={{
                fontFamily: '"Playfair Display", Georgia, serif',
              }}
              className="text-[38px] sm:text-[48px] lg:text-[56px] font-medium leading-[1.12] tracking-[-0.035em] text-[#151515]"
            >

              Better Visibility.

              <span className="block mt-1">
                More Opportunities.
              </span>

              <span className="block mt-1 text-[#287A58]">
                Stronger Business Growth.
              </span>

            </h2>

            {/* MAIN DESCRIPTION */}
            <p className="max-w-xl text-[17px] sm:text-[18px] lg:text-[19px] font-normal text-[#555555] leading-[1.85]">
              Professional SEO helps your business become more
              visible when potential customers search for the
              products or services you offer. It connects your
              website with people who are already interested
              in what your business provides.
            </p>

            {/* SUPPORTING DESCRIPTION */}
            <p className="max-w-xl text-[16px] sm:text-[17px] text-[#666666] leading-[1.8]">
              By improving your website structure, targeting
              relevant keywords, and creating useful content,
              we help you attract qualified traffic, build
              customer trust, and create more opportunities
              for enquiries and sales over time.
            </p>

            {/* SUPPORTING STATEMENT */}
            <div className="border-l-[3px] border-[#A3F7D2] pl-5 py-2">

              <p className="text-[17px] sm:text-[19px] font-medium text-[#287A58] leading-relaxed">
                SEO is not just about getting more visitors.
                It's about reaching the right people.
              </p>

            </div>

            {/* CTA BUTTON */}
            <div className="pt-3">

              <motion.a
                href="#contact"
                whileHover={{
                  y: reducedMotion ? 0 : -3,
                }}
                whileTap={{
                  scale: 0.98,
                }}
                className="
                  group inline-flex items-center justify-center gap-3
                  px-7 py-4 rounded-xl
                  bg-[#A3F7D2]
                  hover:bg-[#82E8BC]
                  text-[#151515]
                  text-sm sm:text-base
                  font-semibold
                  transition-colors duration-300
                "
              >

                <span>Start Your SEO Campaign</span>

                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />

              </motion.a>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default SeoBenefits;
