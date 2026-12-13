
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Search,
  PenLine,
  TrendingUp,
  BrainCircuit,
} from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const headingFont = {
  fontFamily: '"Playfair Display", Georgia, serif',
};

const benefits = [
  {
    icon: Search,
    title: "Reach the Right Audience.",
    description:
      "We create relevant content around your customers' questions, needs, and search behavior to connect your business with the right audience.",
  },
  {
    icon: PenLine,
    title: "Build Brand Authority.",
    description:
      "Communicate your expertise through engaging, professional writing that reflects your brand voice and strengthens your credibility.",
  },
  {
    icon: TrendingUp,
    title: "Strengthen Organic Visibility.",
    description:
      "Strategic keywords, meaningful headings, and useful information help improve content discoverability across search engines.",
  },
  {
    icon: BrainCircuit,
    title: "Support AI Search Discovery.",
    description:
      "Clear answers and well-structured content help modern search engines and AI-powered platforms understand your business expertise.",
  },
];

const ContentWritingFlowchart = () => {
  const reducedMotion = useReducedMotion();

  const getTransition = (delay = 0) => ({
    duration: reducedMotion ? 0 : 0.65,
    delay: reducedMotion ? 0 : delay,
    ease: smoothEase,
  });

  return (
    <section
      id="content-writing-benefits"
      style={{ fontFamily: '"Inter", sans-serif' }}
      className="
        relative overflow-hidden
        bg-white
        py-14 sm:py-16 lg:py-20
        border-b border-[#E5E5E5]
      "
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        <div className="
          grid grid-cols-1 lg:grid-cols-12
          gap-10 lg:gap-12 xl:gap-14
          items-center
        ">

          {/* LEFT SIDE — HEADING & IMAGE */}

          <motion.div
            initial={
              reducedMotion
                ? false
                : { opacity: 0, x: -30 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={getTransition()}
            className="lg:col-span-5 min-w-0"
          >
            {/* SECTION LABEL */}

            <div className="flex items-center gap-3 mb-5">
              <span className="w-9 h-[3px] bg-[#A3F7D2] shrink-0" />

              <p className="
                text-xs sm:text-sm
                font-semibold uppercase
                tracking-[0.16em]
                text-[#287A58]
              ">
                WHY CONTENT MATTERS
              </p>
            </div>

            {/* MAIN HEADING */}

            <h2
              style={headingFont}
              className="
                font-medium
                text-[36px]
                sm:text-[44px]
                lg:text-[46px]
                xl:text-[50px]
                leading-[1.15]
                tracking-[-0.035em]
                text-[#151515]
              "
            >
              More Than Just Words.

              <span className="block mt-1 text-[#287A58]">
                Content With a Purpose.
              </span>
            </h2>

            {/* SHORT DESCRIPTION */}

            <p className="
              mt-5
              text-[16px] sm:text-[17px]
              text-[#666666]
              leading-[1.8]
            ">
              Connect with your audience, communicate your
              expertise, and build a stronger digital presence
              through purposeful, research-driven content.
            </p>

            {/* COMPACT LANDSCAPE IMAGE */}

            <div className="
              group relative
              mt-6
              w-full
              h-[190px] sm:h-[220px] lg:h-[210px]
              rounded-[16px]
              overflow-hidden
              bg-[#F2F5F3]
            ">
              <img
                src="https://images.pexels.com/photos/733856/pexels-photo-733856.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Creative writing and editorial workspace"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="
                  w-full h-full
                  object-cover object-center
                  transition-transform duration-700
                  ease-out
                  group-hover:scale-105
                  motion-reduce:transform-none
                  motion-reduce:transition-none
                "
              />
            </div>

          </motion.div>

          {/* RIGHT SIDE — FOUR CONTENT BENEFITS */}

          <div className="lg:col-span-7 min-w-0">

            <div className="
              grid grid-cols-1 sm:grid-cols-2
              gap-x-8 gap-y-7
              items-stretch
            ">

              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;

                return (
                  <motion.article
                    key={benefit.title}
                    initial={
                      reducedMotion
                        ? false
                        : { opacity: 0, y: 20 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={getTransition(index * 0.08)}
                    className="
                      group relative
                      min-w-0
                      h-full
                      flex flex-col
                      pb-6
                      border-b border-[#E5E5E5]
                    "
                  >

                    {/* SERVICE ICON */}

                    <Icon
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className="
                        w-9 h-9 sm:w-10 sm:h-10
                        mb-4
                        text-[#287A58]
                        transition-transform duration-300
                        group-hover:-translate-y-1
                        motion-reduce:transform-none
                      "
                    />

                    {/* BENEFIT HEADING */}

                    <h3
                      style={headingFont}
                      className="
                        font-medium
                        text-[24px]
                        sm:text-[26px]
                        lg:text-[27px]
                        leading-[1.3]
                        tracking-tight
                        text-[#151515]
                        transition-colors duration-300
                        group-hover:text-[#287A58]
                      "
                    >
                      {benefit.title}
                    </h3>

                    {/* BENEFIT DESCRIPTION */}

                    <p className="
                      mt-3
                      text-[15px] sm:text-[16px]
                      text-[#666666]
                      leading-[1.75]
                    ">
                      {benefit.description}
                    </p>

                    {/* SMOOTH HOVER ACCENT */}

                    <span
                      aria-hidden="true"
                      className="
                        absolute bottom-[-1px] left-0
                        w-full h-[2px]
                        bg-[#A3F7D2]
                        origin-left scale-x-0
                        group-hover:scale-x-100
                        transition-transform duration-500
                        motion-reduce:transition-none
                      "
                    />

                  </motion.article>
                );
              })}

            </div>

            {/* COMPACT BUSINESS OUTCOME */}

            <motion.div
              initial={
                reducedMotion
                  ? false
                  : { opacity: 0, y: 12 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={getTransition(0.2)}
              className="
                mt-6
                flex flex-wrap items-center
                gap-x-3 gap-y-2
              "
            >

              {[
                "Relevant Traffic",
                "Brand Authority",
                "Customer Trust",
              ].map((item, index) => (
                <React.Fragment key={item}>

                  {index !== 0 && (
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-[#65C99F]"
                    />
                  )}

                  <span className="
                    text-[14px] sm:text-[15px]
                    font-medium text-[#287A58]
                  ">
                    {item}
                  </span>

                </React.Fragment>
              ))}

            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default ContentWritingFlowchart;
