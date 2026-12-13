
import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Search,
  Settings,
  Link2,
  Check,
} from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const seoPillars = [
  {
    number: "01",
    title: "Keyword & On-Page Strategy",
    description:
      "We identify the keywords your potential customers use and optimize your website pages to attract relevant visitors, communicate your services, and encourage more enquiries.",
    items: [
      "Competitor and keyword research",
      "Service and landing page optimization",
      "Meta titles, schema and internal linking",
    ],
    icon: Search,
    enterX: -40,
  },
  {
    number: "02",
    title: "Technical SEO Foundation",
    description:
      "We improve your website's technical structure, loading speed, and mobile experience to help search engines discover, understand, and index your important pages.",
    items: [
      "Crawl errors and redirect fixes",
      "Core Web Vitals optimization",
      "Structured JSON-LD schema markup",
    ],
    icon: Settings,
    enterX: 0,
  },
  {
    number: "03",
    title: "Authority & Link Building",
    description:
      "We strengthen your website's credibility through relevant backlinks, industry mentions, and ethical outreach strategies that support sustainable organic search growth.",
    items: [
      "Editorial outreach and relevant backlinks",
      "Digital PR and local business citations",
      "Backlink quality and profile monitoring",
    ],
    icon: Link2,
    enterX: 40,
  },
];

const roadmap = [
  {
    phase: "MONTH 01",
    number: "01",
    title: "Research, Audit & Initial Improvements",
    detail:
      "We review your website, analyze competitors, set up performance tracking, and address technical issues that may be limiting your search visibility.",
  },
  {
    phase: "MONTH 02",
    number: "02",
    title: "Website & Content Optimization",
    detail:
      "We improve important service pages, develop relevant content, optimize local landing pages, and target keywords aligned with your customers' needs.",
  },
  {
    phase: "MONTH 03+",
    number: "03",
    title: "Build Authority & Continue Growing",
    detail:
      "We strengthen website authority, monitor search performance, refine your content, and identify new opportunities to attract qualified visitors and enquiries.",
  },
];

const SeoMethodology = () => {
  const [activePillar, setActivePillar] = useState(0);
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="seo-methodology"
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28 border-b border-[#E5E5E5]"
      style={{
        fontFamily: '"Inter", sans-serif',
      }}
    >

      {/* SUBTLE MINT BACKGROUND ACCENTS */}
      <div
        aria-hidden="true"
        className="absolute -top-32 -right-24 w-[450px] h-[450px] rounded-full bg-[#A3F7D2]/15 blur-[130px] pointer-events-none"
      />

      <div
        aria-hidden="true"
        className="absolute bottom-0 -left-24 w-[350px] h-[350px] rounded-full bg-[#A3F7D2]/10 blur-[110px] pointer-events-none"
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
                HOW OUR SEO WORKS
              </p>

            </div>

            {/* MAIN HEADING */}
            <h2
              style={{
                fontFamily: '"Playfair Display", Georgia, serif',
              }}
              className="text-[38px] sm:text-[48px] lg:text-[58px] font-medium leading-[1.15] tracking-[-0.035em] text-[#151515]"
            >
              A Complete SEO Strategy.

              <span className="block mt-2 text-[#287A58]">
                Built for Sustainable Growth.
              </span>

            </h2>

          </motion.div>

          {/* RIGHT DESCRIPTION */}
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
              Effective SEO requires more than adding keywords
              to your website. We bring together three essential
              areas of search optimization to help your business
              become more visible, competitive, and accessible
              to potential customers.
            </p>

          </motion.div>

        </div>

        {/* THREE SEO PILLAR CARDS */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6 items-stretch">

          {seoPillars.map((pillar, idx) => {
            const IconComponent = pillar.icon;
            const isActive = idx === activePillar;

            return (
              <motion.article
                key={pillar.number}
                initial={{
                  opacity: reducedMotion ? 1 : 0,
                  x: reducedMotion ? 0 : pillar.enterX,
                  y: reducedMotion ? 0 : 20,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.2,
                }}
                transition={{
                  duration: reducedMotion ? 0 : 0.65,
                  delay: reducedMotion ? 0 : idx * 0.09,
                  ease: smoothEase,
                }}
                whileHover={{
                  y: reducedMotion ? 0 : -6,
                }}
                onMouseEnter={() => setActivePillar(idx)}
                onClick={() => setActivePillar(idx)}
                onFocus={() => setActivePillar(idx)}
                tabIndex={0}
                className={`
                  group relative
                  flex flex-col h-full
                  overflow-hidden
                  rounded-[22px]
                  border
                  p-6 sm:p-8
                  cursor-pointer
                  transition-colors duration-300
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[#287A58]
                  ${
                    isActive
                      ? "bg-[#F0FBF5] border-[#A3F7D2] shadow-[0_12px_35px_rgba(40,122,88,0.07)]"
                      : "bg-white border-[#E5E5E5] hover:border-[#A3F7D2]"
                  }
                `}
              >

                {/* CARD TOP */}
                <div className="flex items-center justify-between gap-4 mb-8">

                  {/* ICON */}
                  <div
                    className={`
                      w-14 h-14 sm:w-16 sm:h-16
                      rounded-2xl
                      flex items-center justify-center
                      transition-colors duration-300
                      ${
                        isActive
                          ? "bg-[#A3F7D2] text-[#151515]"
                          : "bg-[#EAFBF3] text-[#287A58]"
                      }
                    `}
                  >

                    <IconComponent
                      className="w-7 h-7 sm:w-8 sm:h-8 transition-transform duration-300 group-hover:scale-110"
                      strokeWidth={1.8}
                    />

                  </div>

                  {/* PILLAR NUMBER */}
                  <span
                    style={{
                      fontFamily: '"Playfair Display", Georgia, serif',
                    }}
                    className={`
                      text-[36px] sm:text-[44px]
                      font-medium
                      tracking-tight
                      transition-colors duration-300
                      ${
                        isActive
                          ? "text-[#287A58]"
                          : "text-[#CBDDD3]"
                      }
                    `}
                  >
                    {pillar.number}
                  </span>

                </div>

                {/* PILLAR TITLE */}
                <h3
                  style={{
                    fontFamily: '"Playfair Display", Georgia, serif',
                  }}
                  className="text-[25px] sm:text-[28px] font-medium leading-[1.3] tracking-tight text-[#151515] group-hover:text-[#287A58] transition-colors duration-300"
                >
                  {pillar.title}
                </h3>

                {/* PILLAR DESCRIPTION */}
                <p className="mt-4 mb-7 text-[16px] sm:text-[17px] text-[#666666] leading-[1.8]">
                  {pillar.description}
                </p>

                {/* SERVICE CHECKPOINTS */}
                <div className="mt-auto pt-6 border-t border-[#DDE9E2]">

                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#287A58] mb-5">
                    WHAT WE FOCUS ON
                  </p>

                  <ul className="space-y-4">

                    {pillar.items.map((point) => (

                      <li
                        key={point}
                        className="flex items-start gap-3"
                      >

                        <span className="w-6 h-6 rounded-full bg-[#A3F7D2]/60 flex items-center justify-center shrink-0 mt-0.5">

                          <Check
                            className="w-4 h-4 text-[#287A58]"
                            strokeWidth={2.4}
                          />

                        </span>

                        <span className="text-[14px] sm:text-[15px] lg:text-[16px] font-medium text-[#444444] leading-relaxed">
                          {point}
                        </span>

                      </li>

                    ))}

                  </ul>

                </div>

                {/* BOTTOM ACTIVE ACCENT */}
                <div
                  className={`
                    absolute bottom-0 left-0
                    h-[3px] bg-[#A3F7D2]
                    transition-all duration-500
                    ${isActive ? "w-full" : "w-0"}
                  `}
                />

              </motion.article>
            );
          })}

        </div>

        {/* 90-DAY SEO ROADMAP */}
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
            mt-14 sm:mt-16 lg:mt-20
            rounded-[26px]
            bg-[#F1FBF6]
            border border-[#DCEFE4]
            px-6 py-8
            sm:px-9 sm:py-10
            lg:px-12 lg:py-12
          "
        >

          {/* DECORATIVE MINT SHAPE */}
          <div
            aria-hidden="true"
            className="absolute -top-28 -right-20 w-[320px] h-[320px] rounded-full border-[45px] border-[#A3F7D2]/30 pointer-events-none"
          />

          <div className="relative z-10">

            {/* ROADMAP HEADER */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-end pb-8 border-b border-[#D6E9DF]">

              <div className="lg:col-span-7">

                <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.17em] text-[#287A58] mb-4">
                  YOUR SEO GROWTH ROADMAP
                </p>

                <h3
                  style={{
                    fontFamily: '"Playfair Display", Georgia, serif',
                  }}
                  className="text-[30px] sm:text-[38px] lg:text-[44px] font-medium leading-[1.2] tracking-tight text-[#151515]"
                >
                  What Happens in Your

                  <span className="block text-[#287A58]">
                    First 90 Days?
                  </span>

                </h3>

              </div>

              <p className="lg:col-span-5 text-[16px] sm:text-[17px] text-[#555555] leading-[1.8]">
                A clear, month-by-month plan that helps you
                understand what we work on, why it matters,
                and how your SEO strategy develops over time.
              </p>

            </div>

            {/* ROADMAP TIMELINE */}
            <div className="relative mt-10">

              {/* CONNECTING TIMELINE LINE */}
              <motion.div
                aria-hidden="true"
                initial={{
                  scaleX: reducedMotion ? 1 : 0,
                }}
                whileInView={{
                  scaleX: 1,
                }}
                viewport={{
                  once: true,
                  amount: 0.3,
                }}
                transition={{
                  duration: reducedMotion ? 0 : 0.9,
                  ease: smoothEase,
                }}
                className="hidden lg:block absolute top-[26px] left-0 right-0 h-[2px] bg-[#B5E7CE] origin-left"
              />

              <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-9 lg:gap-10">

                {roadmap.map((step, idx) => (

                  <motion.article
                    key={step.phase}
                    initial={{
                      opacity: reducedMotion ? 1 : 0,
                      y: reducedMotion ? 0 : 20,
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
                      delay: reducedMotion ? 0 : idx * 0.12,
                      ease: smoothEase,
                    }}
                    className="group relative"
                  >

                    {/* MONTH NUMBER CIRCLE */}
                    <div className="relative z-10 w-[54px] h-[54px] rounded-full bg-[#A3F7D2] border-4 border-[#F1FBF6] ring-1 ring-[#B5E7CE] flex items-center justify-center mb-6 group-hover:bg-[#82E8BC] transition-colors duration-300">

                      <span className="text-base font-bold text-[#151515]">
                        {step.number}
                      </span>

                    </div>

                    {/* MONTH LABEL */}
                    <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#287A58] mb-3">
                      {step.phase}
                    </p>

                    {/* ROADMAP TITLE */}
                    <h4
                      style={{
                        fontFamily: '"Playfair Display", Georgia, serif',
                      }}
                      className="text-[23px] sm:text-[25px] lg:text-[27px] font-medium leading-[1.3] text-[#151515]"
                    >
                      {step.title}
                    </h4>

                    {/* ROADMAP DESCRIPTION */}
                    <p className="mt-4 text-[15px] sm:text-[16px] text-[#666666] leading-[1.85]">
                      {step.detail}
                    </p>

                    {/* MINT ACCENT */}
                    <div className="mt-5 w-10 h-[2px] bg-[#65C99F] group-hover:w-20 transition-all duration-500" />

                  </motion.article>

                ))}

              </div>

            </div>

            {/* ROADMAP SUPPORTING NOTE */}
            <div className="mt-9 pt-6 border-t border-[#D6E9DF] flex items-start gap-3">

              <Check
                className="w-5 h-5 text-[#287A58] shrink-0 mt-0.5"
                strokeWidth={2.2}
              />

              <p className="text-[14px] sm:text-[15px] text-[#555555] leading-relaxed">
                Every SEO campaign is tailored to your website,
                industry, competition, and business goals.
                Implementation timelines may vary based on
                your website's requirements.
              </p>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
};

export default SeoMethodology;
