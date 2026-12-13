
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const coreSignals = [
  "Google Business Profile categories, services & photos",
  "Consistent business name, address & phone number",
  "Dedicated city and service-area landing pages",
  "LocalBusiness & GeoCoordinates structured data",
  "Authentic customer reviews and professional responses",
  "Local backlinks and monthly performance tracking",
];

const infoBlocks = [
  {
    num: "01",
    heading: "What Is Local SEO & How Does It Work?",
    body: "Local SEO helps your business become more visible when nearby customers search for your products or services on Google Search and Google Maps. Google considers three main factors: relevance, distance, and prominence. By improving your business information, website content, and online reputation, we help strengthen your visibility in relevant local searches.",
  },
  {
    num: "02",
    heading: "Google Business Profile Optimization",
    body: "Your Google Business Profile is often the first impression customers have of your business. We optimize your business categories, service descriptions, contact information, opening hours, photos, and regular updates. This helps potential customers understand what you offer and makes it easier for them to contact or visit your business.",
  },
  {
    num: "03",
    heading: "Localized Service Pages & Website Optimization",
    body: "We develop relevant, location-specific website pages that reflect the services you provide and the areas you serve. Each page is optimized with local keywords, helpful information, clear calls to action, and appropriate structured data to help search engines understand your business and connect you with relevant customers.",
  },
  {
    num: "04",
    heading: "Business Citations, Reviews & Performance Tracking",
    body: "Consistent business information across platforms such as Apple Maps, Bing, Yelp, and industry directories helps maintain a credible online presence. We improve directory listings, encourage genuine customer reviews, and monitor measurable actions such as phone calls, website visits, and direction requests to evaluate your Local SEO performance.",
  },
];

const LocalSeoGuide = () => {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="local-seo-guide"
      className="
        relative overflow-hidden
        bg-white
        py-20 sm:py-24 lg:py-28
        border-b border-[#E5E5E5]
      "
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* =====================================
              LEFT COLUMN: SERVICE OVERVIEW
          ===================================== */}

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
              amount: 0.15,
            }}
            transition={{
              duration: reducedMotion ? 0 : 0.7,
              ease: smoothEase,
            }}
            className="lg:col-span-5 w-full min-w-0"
          >

            {/* SECTION LABEL */}
            <div className="flex items-center gap-3 mb-6">

              <span className="w-9 h-[3px] bg-[#A3F7D2] shrink-0" />

              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.17em] text-[#287A58]">

                COMPLETE SERVICE OVERVIEW

              </p>

            </div>

            {/* MAIN HEADING */}
            <h2
              className="
                font-serif font-medium
                text-[38px]
                sm:text-[48px]
                lg:text-[54px]
                xl:text-[58px]
                leading-[1.15]
                tracking-[-0.035em]
                text-[#151515]
              "
            >

              Everything Included in Our

              <span className="block mt-1 text-[#287A58]">

                Local SEO Service.

              </span>

            </h2>

            {/* INTRODUCTION */}
            <p className="mt-6 text-[17px] sm:text-[18px] text-[#555555] leading-[1.85]">

              Building a strong local presence requires more than
              creating a Google Business Profile. It involves
              optimizing your website, maintaining accurate business
              information, and establishing trust with customers
              across the locations you serve.

            </p>

            <p className="mt-4 text-[16px] sm:text-[17px] text-[#666666] leading-[1.85]">

              Our Local SEO services bring these elements together
              through a coordinated strategy focused on improving
              discoverability, customer engagement, and meaningful
              business opportunities.

            </p>

            {/* =====================================
                LOCAL SEO CHECKLIST
                OPEN LAYOUT — NO BOX
            ===================================== */}

            <div className="mt-9 pt-8 border-t border-[#E5E5E5]">

              <h3
                className="
                  font-serif font-medium
                  text-[26px]
                  sm:text-[30px]
                  lg:text-[32px]
                  text-[#151515]
                  leading-[1.3]
                "
              >

                What We Manage for You.

              </h3>

              <p className="mt-3 text-[15px] sm:text-[16px] text-[#666666] leading-[1.75]">

                Essential areas we focus on to strengthen
                your business across local search results.

              </p>

              {/* SERVICE CHECKLIST */}
              <ul className="mt-6 space-y-5">

                {coreSignals.map((signal, idx) => (

                  <motion.li
                    key={signal}
                    initial={{
                      opacity: reducedMotion ? 1 : 0,
                      x: reducedMotion ? 0 : -15,
                    }}
                    whileInView={{
                      opacity: 1,
                      x: 0,
                    }}
                    viewport={{
                      once: true,
                      amount: 0.2,
                    }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.5,
                      delay: reducedMotion ? 0 : idx * 0.06,
                      ease: smoothEase,
                    }}
                    className="flex items-start gap-3"
                  >

                    <Check
                      aria-hidden="true"
                      className="
                        w-5 h-5
                        mt-1
                        shrink-0
                        text-[#287A58]
                      "
                      strokeWidth={2.2}
                    />

                    <span
                      className="
                        text-[15px]
                        sm:text-[16px]
                        lg:text-[17px]
                        font-medium
                        text-[#444444]
                        leading-[1.7]
                      "
                    >

                      {signal}

                    </span>

                  </motion.li>

                ))}

              </ul>

              {/* SIMPLE MINT ACCENT */}
              <div
                aria-hidden="true"
                className="mt-8 w-14 h-[3px] bg-[#A3F7D2]"
              />

            </div>

          </motion.div>

          {/* =====================================
              RIGHT COLUMN: DETAILED SERVICE GUIDE
          ===================================== */}

          <div className="lg:col-span-7 w-full min-w-0 border-t border-[#E5E5E5]">

            {infoBlocks.map((block, idx) => (

              <motion.article
                key={block.num}
                initial={{
                  opacity: reducedMotion ? 1 : 0,
                  x: reducedMotion ? 0 : 35,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.15,
                }}
                transition={{
                  duration: reducedMotion ? 0 : 0.65,
                  delay: reducedMotion ? 0 : idx * 0.08,
                  ease: smoothEase,
                }}
                className="
                  group relative
                  grid grid-cols-[38px_minmax(0,1fr)]
                  sm:grid-cols-[52px_minmax(0,1fr)]
                  gap-3 sm:gap-5
                  py-7 sm:py-8
                  border-b border-[#E5E5E5]
                "
              >

                {/* NUMBER COLUMN */}
                <div className="pt-0.5">

                  <span
                    className="
                      font-serif font-medium
                      text-[27px]
                      sm:text-[34px]
                      leading-none
                      tracking-tight
                      text-[#287A58]
                    "
                  >

                    {block.num}

                  </span>

                </div>

                {/* INFORMATION CONTENT */}
                <div className="min-w-0">

                  {/* SERVICE HEADING */}
                  <h3
                    className="
                      font-serif font-medium
                      text-[24px]
                      sm:text-[27px]
                      lg:text-[29px]
                      leading-[1.3]
                      tracking-tight
                      text-[#151515]
                      group-hover:text-[#287A58]
                      transition-colors duration-300
                    "
                  >

                    {block.heading}

                  </h3>

                  {/* SERVICE DESCRIPTION */}
                  <p
                    className="
                      mt-4
                      text-[16px]
                      sm:text-[17px]
                      text-[#666666]
                      leading-[1.85]
                    "
                  >

                    {block.body}

                  </p>

                </div>

                {/* SUBTLE HOVER ACCENT */}
                <span
                  aria-hidden="true"
                  className="
                    absolute bottom-[-1px] left-0
                    w-full h-[2px]
                    bg-[#A3F7D2]
                    scale-x-0 origin-left
                    group-hover:scale-x-100
                    transition-transform duration-500
                    motion-reduce:transition-none
                  "
                />

              </motion.article>

            ))}

          </div>

        </div>

      </div>
    </section>
  );
};

export default LocalSeoGuide;
