
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Compass,
  Wrench,
  PenTool,
  LineChart,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const reasons = [
  {
    number: "01",
    title: "A Strategy Built for Your Business",
    summary:
      "Every business has different goals, customers, and competitors. We develop a personalized SEO strategy based on your industry, services, and the search terms that matter most to your potential customers.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Strong Technical SEO Expertise",
    summary:
      "We identify and resolve technical issues that can affect your website's search performance, including slow loading speeds, indexing problems, broken links, and poor mobile usability.",
    icon: Wrench,
  },
  {
    number: "03",
    title: "Content That Connects With Customers",
    summary:
      "We create and optimize useful, relevant content that answers customer questions, communicates your expertise, and helps your business become more discoverable across search engines.",
    icon: PenTool,
  },
  {
    number: "04",
    title: "Continuous Improvement & Reporting",
    summary:
      "We monitor your keyword rankings, organic traffic, and customer enquiries. Regular performance reviews help us identify new opportunities and refine your SEO strategy over time.",
    icon: LineChart,
  },
];

const promises = [
  "No rigid long-term lock-in contracts",
  "Ethical, white-hat SEO practices",
  "Full ownership of your content and data",
];

const SeoWhyChooseUs = () => {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="why-choose-us"
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28 border-b border-[#E5E5E5]"
      style={{
        fontFamily: '"Inter", sans-serif',
      }}
    >
      {/* SUBTLE MINT BACKGROUND ACCENT */}
      <div
        aria-hidden="true"
        className="absolute -top-32 -right-24 w-[450px] h-[450px] rounded-full bg-[#A3F7D2]/15 blur-[130px] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* SECTION HEADER */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-14 items-end mb-12 lg:mb-16">

          {/* LEFT HEADING */}
          <motion.div
            initial={{
              opacity: reducedMotion ? 1 : 0,
              x: reducedMotion ? 0 : -40,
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
              duration: reducedMotion ? 0 : 0.7,
              ease: smoothEase,
            }}
            className="lg:col-span-7"
          >

            {/* SECTION LABEL */}
            <div className="flex items-center gap-3 mb-5">

              <span className="w-9 h-[3px] bg-[#A3F7D2]" />

              <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.17em] text-[#287A58]">
                WHY WORK WITH US
              </p>

            </div>

            {/* MAIN HEADING */}
            <h2
              style={{
                fontFamily: '"Playfair Display", Georgia, serif',
              }}
              className="text-[38px] sm:text-[49px] lg:text-[58px] font-medium leading-[1.15] tracking-[-0.035em] text-[#151515]"
            >
              More Than Rankings.

              <span className="block mt-2 text-[#287A58]">
                An SEO Partner for Your Business Growth.
              </span>

            </h2>

          </motion.div>

          {/* RIGHT INTRODUCTION */}
          <motion.div
            initial={{
              opacity: reducedMotion ? 1 : 0,
              x: reducedMotion ? 0 : 40,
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
              duration: reducedMotion ? 0 : 0.7,
              delay: reducedMotion ? 0 : 0.1,
              ease: smoothEase,
            }}
            className="lg:col-span-5"
          >

            <p className="text-[17px] sm:text-[18px] lg:text-[19px] text-[#555555] leading-[1.85]">
              We believe SEO should contribute to meaningful business
              growth, not just higher rankings. Our approach brings
              together technical expertise, relevant content, and
              performance analysis to help your business reach the
              right customers.
            </p>

            <p className="mt-4 text-[16px] sm:text-[17px] text-[#666666] leading-[1.8]">
              Every recommendation has a clear purpose, and every
              improvement is guided by your business objectives.
            </p>

          </motion.div>

        </div>

        {/* FOUR REASONS — CLEAN EDITORIAL GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-[#E5E5E5]">

          {reasons.map((item, idx) => {
            const IconComponent = item.icon;

            return (
              <motion.article
                key={item.number}
                initial={{
                  opacity: reducedMotion ? 1 : 0,
                  y: reducedMotion ? 0 : 25,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.2,
                }}
                transition={{
                  duration: reducedMotion ? 0 : 0.6,
                  delay: reducedMotion ? 0 : idx * 0.08,
                  ease: smoothEase,
                }}
                className={`
                  group relative
                  py-8 sm:py-10 lg:py-12
                  border-b border-[#E5E5E5]
                  hover:bg-[#F8FDF9]
                  transition-colors duration-300
                  ${
                    idx % 2 === 0
                      ? "md:pr-9 lg:pr-12"
                      : "md:border-l md:pl-9 lg:pl-12"
                  }
                `}
              >

                {/* ICON AND STEP NUMBER */}
                <div className="flex items-center justify-between gap-5 mb-6">

                  {/* ICON */}
                  <div
                    className="
                      w-14 h-14 sm:w-16 sm:h-16
                      rounded-2xl
                      bg-[#E9FBF3]
                      text-[#287A58]
                      flex items-center justify-center
                      group-hover:bg-[#A3F7D2]
                      group-hover:text-[#151515]
                      transition-colors duration-300
                    "
                  >

                    <IconComponent
                      className="w-7 h-7 sm:w-8 sm:h-8 transition-transform duration-300 group-hover:scale-110"
                      strokeWidth={1.7}
                    />

                  </div>

                  {/* NUMBER */}
                  <span
                    style={{
                      fontFamily: '"Playfair Display", Georgia, serif',
                    }}
                    className="text-[38px] sm:text-[46px] font-medium text-[#C6DBD0] group-hover:text-[#287A58] transition-colors duration-300"
                  >
                    {item.number}
                  </span>

                </div>

                {/* BENEFIT TITLE */}
                <h3
                  style={{
                    fontFamily: '"Playfair Display", Georgia, serif',
                  }}
                  className="text-[25px] sm:text-[29px] lg:text-[32px] font-medium text-[#151515] leading-[1.25] tracking-tight group-hover:text-[#287A58] transition-colors duration-300"
                >
                  {item.title}
                </h3>

                {/* BENEFIT DESCRIPTION */}
                <p className="mt-4 text-[16px] sm:text-[17px] lg:text-[18px] text-[#666666] leading-[1.85] max-w-[540px]">
                  {item.summary}
                </p>

                {/* MINT HOVER ACCENT */}
                <div
                  className="
                    mt-6 w-10 h-[3px]
                    bg-[#A3F7D2]
                    group-hover:w-20
                    transition-all duration-500
                  "
                />

              </motion.article>
            );
          })}

        </div>

        {/* OUR STANDARD OF WORK */}
        <motion.div
          initial={{
            opacity: reducedMotion ? 1 : 0,
            y: reducedMotion ? 0 : 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: reducedMotion ? 0 : 0.7,
            ease: smoothEase,
          }}
          className="
            relative overflow-hidden
            mt-12 sm:mt-14 lg:mt-16
            rounded-[24px]
            bg-[#EAFBF3]
            border border-[#D5F2E2]
            px-6 py-8
            sm:px-9 sm:py-10
            lg:px-12 lg:py-12
          "
        >

          {/* DECORATIVE BACKGROUND CIRCLE */}
          <div
            aria-hidden="true"
            className="absolute -top-24 -right-20 w-[300px] h-[300px] rounded-full border-[45px] border-[#A3F7D2]/35 pointer-events-none"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

            {/* LEFT BANNER CONTENT */}
            <div className="lg:col-span-6">

              <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.17em] text-[#287A58] mb-4">
                OUR STANDARD OF WORK
              </p>

              <h3
                style={{
                  fontFamily: '"Playfair Display", Georgia, serif',
                }}
                className="text-[29px] sm:text-[36px] lg:text-[42px] font-medium leading-[1.2] text-[#151515] tracking-tight"
              >
                A Partnership Built on

                <span className="block text-[#287A58]">
                  Trust and Transparency.
                </span>

              </h3>

              <p className="mt-4 text-[16px] sm:text-[17px] text-[#555555] leading-[1.8] max-w-lg">
                Clear communication, responsible SEO practices,
                and a strategy that keeps your business goals
                at the center of everything we do.
              </p>

            </div>

            {/* RIGHT BANNER CONTENT */}
            <div className="lg:col-span-6">

              {/* SERVICE COMMITMENTS */}
              <div className="space-y-5">

                {promises.map((point) => (

                  <div
                    key={point}
                    className="flex items-start gap-3"
                  >

                    <span className="w-7 h-7 rounded-full bg-[#A3F7D2] flex items-center justify-center shrink-0">

                      <CheckCircle2
                        className="w-5 h-5 text-[#287A58]"
                        strokeWidth={2}
                      />

                    </span>

                    <span className="text-[16px] sm:text-[17px] font-medium text-[#252525] leading-relaxed">
                      {point}
                    </span>

                  </div>

                ))}

              </div>

              {/* CONSULTATION BUTTON */}
              <motion.a
                href="#contact"
                whileHover={{
                  y: reducedMotion ? 0 : -3,
                }}
                whileTap={{
                  scale: reducedMotion ? 1 : 0.98,
                }}
                className="
                  group inline-flex items-center justify-center gap-3
                  mt-8 px-7 py-4
                  rounded-xl
                  bg-[#A3F7D2]
                  hover:bg-[#82E8BC]
                  text-[#151515]
                  text-sm sm:text-base
                  font-semibold
                  transition-colors duration-300
                "
              >

                <span>Book Your Free SEO Consultation</span>

                <ArrowRight className="w-5 h-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />

              </motion.a>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
};

export default SeoWhyChooseUs;
