
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  CheckCircle2,
  Search,
  BrainCircuit,
  TrendingUp,
  Target,
  ArrowUpRight,
} from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const aiBenefits = [
  {
    number: "01",
    title: "Reach Customers Across More Search Platforms",
    description:
      "Improve your chances of being discovered through Google rankings, AI Overviews, ChatGPT, and conversational search tools.",
    icon: Search,
  },
  {
    number: "02",
    title: "Make Your Expertise Easier to Understand",
    description:
      "Clear content, structured information, and entity schema help search engines and AI platforms understand your services and expertise.",
    icon: BrainCircuit,
  },
  {
    number: "03",
    title: "Build Long-Term Search Authority",
    description:
      "Develop a stronger topical foundation through focused service pages, useful FAQs, credible case studies, and relevant citations.",
    icon: TrendingUp,
  },
  {
    number: "04",
    title: "Attract More Qualified Opportunities",
    description:
      "Connect with potential customers while they compare providers, research solutions, and decide which business to contact.",
    icon: Target,
  },
];

const AiSeoBenefits = () => {
  const reducedMotion = useReducedMotion();

  return (
    <section
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28 border-b border-[#E5E5E5]"
      style={{ fontFamily: '"Inter", sans-serif' }}
    >

      {/* BACKGROUND MINT ACCENTS */}
      <div
        aria-hidden="true"
        className="absolute -top-32 right-0 w-[450px] h-[450px] rounded-full bg-[#A3F7D2]/15 blur-[130px] pointer-events-none"
      />

      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 w-[350px] h-[350px] rounded-full bg-[#A3F7D2]/10 blur-[110px] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* SECTION HEADER */}
        <motion.div
          initial={{
            opacity: 0,
            y: reducedMotion ? 0 : 25,
          }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: smoothEase }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-14 items-end mb-12 lg:mb-16"
        >

          <div className="lg:col-span-7">

            <div className="flex items-center gap-3 mb-5">
              <span className="w-9 h-[3px] bg-[#A3F7D2]" />

              <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.17em] text-[#287A58]">
                THE VALUE OF AI SEO
              </p>
            </div>

            <h2
              style={{
                fontFamily: '"Playfair Display", Georgia, serif',
              }}
              className="text-[36px] sm:text-[46px] lg:text-[55px] font-medium leading-[1.15] tracking-[-0.035em] text-[#151515]"
            >
              Why AI SEO & GEO Matter
              <span className="block text-[#287A58]">
                for Your Business.
              </span>
            </h2>

          </div>

          <div className="lg:col-span-5">

            <p className="text-[15px] sm:text-[17px] text-[#555555] leading-[1.85]">
              Customers are no longer relying on traditional search
              results alone. They are exploring AI-generated answers,
              comparing recommendations, and researching businesses
              before making decisions.
            </p>

            <p className="mt-3 text-[14px] sm:text-[15px] text-[#777777] leading-[1.8]">
              A well-planned SEO strategy helps your business remain
              discoverable throughout these changing search experiences.
            </p>

          </div>

        </motion.div>

        {/* MAIN CONTENT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-stretch">

          {/* LEFT: BENEFIT CONTENT */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-7">

            {aiBenefits.map((item, idx) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.number}
                  initial={{
                    opacity: 0,
                    y: reducedMotion ? 0 : 25,
                  }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.6,
                    delay: reducedMotion ? 0 : idx * 0.09,
                    ease: smoothEase,
                  }}
                  className="group py-7 border-t border-[#E5E5E5]"
                >

                  {/* ICON AND NUMBER */}
                  <div className="flex items-center justify-between mb-6">

                    <div className="w-11 h-11 rounded-xl bg-[#E9FBF3] text-[#287A58] flex items-center justify-center group-hover:bg-[#A3F7D2] transition-colors duration-300">
                      <Icon className="w-5 h-5" strokeWidth={1.8} />
                    </div>

                    <span className="text-xs font-bold tracking-[0.15em] text-[#A5A5A5]">
                      {item.number}
                    </span>

                  </div>

                  {/* BENEFIT TITLE */}
                  <h3
                    style={{
                      fontFamily: '"Playfair Display", Georgia, serif',
                    }}
                    className="text-[21px] sm:text-[23px] font-medium leading-[1.3] text-[#151515] group-hover:text-[#287A58] transition-colors duration-300"
                  >
                    {item.title}
                  </h3>

                  {/* BENEFIT DESCRIPTION */}
                  <p className="mt-3 text-[14px] sm:text-[15px] text-[#666666] leading-[1.85]">
                    {item.description}
                  </p>

                  {/* MINT ACCENT */}
                  <div className="mt-5 w-9 h-[2px] bg-[#A3F7D2] group-hover:w-16 transition-all duration-500" />

                </motion.article>
              );
            })}

          </div>

          {/* RIGHT: SEARCH ANALYTICS IMAGE */}
          <motion.div
            initial={{
              opacity: 0,
              x: reducedMotion ? 0 : 40,
            }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.8,
              ease: smoothEase,
            }}
            className="lg:col-span-5 relative"
          >

            <div className="relative h-full min-h-[390px] sm:min-h-[470px] lg:min-h-full rounded-2xl overflow-hidden border border-[#E5E5E5] group bg-[#E9FBF3]">

              {/* IMAGE */}
              <img
                src="https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Digital search analytics and website performance monitoring"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* IMAGE OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#101814]/90 via-[#101814]/15 to-transparent" />

              {/* IMAGE CONTENT */}
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 lg:p-9">

                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#A3F7D2] mb-4">
                  SEARCH IN A NEW ERA
                </p>

                <h3
                  style={{
                    fontFamily: '"Playfair Display", Georgia, serif',
                  }}
                  className="text-[29px] sm:text-[35px] lg:text-[38px] font-medium leading-[1.2] text-white max-w-sm"
                >
                  Be Present Where Your Customers Discover.
                </h3>

                <p className="mt-4 text-[14px] sm:text-[15px] text-white/80 leading-[1.8] max-w-sm">
                  Build a stronger digital presence across traditional
                  search and emerging AI-powered experiences.
                </p>

                <div className="mt-6 w-14 h-[3px] bg-[#A3F7D2]" />

              </div>

            </div>

          </motion.div>

        </div>

        {/* BOTTOM SUPPORTING STATEMENT */}
        <motion.div
          initial={{
            opacity: 0,
            y: reducedMotion ? 0 : 20,
          }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: smoothEase }}
          className="mt-12 sm:mt-16 pt-7 border-t border-[#E5E5E5] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        >

          <p
            style={{
              fontFamily: '"Playfair Display", Georgia, serif',
            }}
            className="text-[21px] sm:text-[25px] text-[#151515] font-medium"
          >
            Better discovery starts with a stronger strategy.
          </p>

          <div className="flex items-center gap-2 text-sm font-semibold text-[#287A58]">
            <CheckCircle2 className="w-5 h-5" />
            <span>Built Around Your Business Goals</span>
          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default AiSeoBenefits;
