
import React from "react";
import { motion } from "framer-motion";
import {
  Search,
  Globe,
  MousePointerClick,
  Settings,
  FileText,
  MapPin,
  Link2,
  ArrowRight,
  Check,
} from "lucide-react";

const smoothEase = [0.22, 1, 1, 1];

const journeySteps = [
  {
    number: "01",
    title: "Customers Search on Google",
    description:
      "People search online when they need a product, service, or solution. We research the keywords and questions your potential customers actually use.",
    icon: Search,
  },
  {
    number: "02",
    title: "Your Website Gets Discovered",
    description:
      "We improve your website structure, content, and search relevance so Google can better understand your business and connect your pages with relevant searches.",
    icon: Globe,
  },
  {
    number: "03",
    title: "Visitors Become Enquiries",
    description:
      "Once visitors reach your website, clear service information, helpful content, and easy contact options encourage them to take the next step.",
    icon: MousePointerClick,
  },
];

const seoFocus = [
  {
    icon: Settings,
    title: "Technical SEO",
    description: "Website speed, indexing, mobile usability, and technical health.",
  },
  {
    icon: FileText,
    title: "Content & Keywords",
    description: "Relevant search terms, useful content, and optimized pages.",
  },
  {
    icon: MapPin,
    title: "Local SEO",
    description: "Google Business Profile and location-based search visibility.",
  },
  {
    icon: Link2,
    title: "Website Authority",
    description: "Relevant backlinks, industry mentions, and online credibility.",
  },
];

const ServicesBento = () => {
  return (
    <section
      id="work"
      className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24 border-t border-[#e5e5e5]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* MAIN INTRODUCTION */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: smoothEase }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-14 items-end mb-12 lg:mb-14"
        >
          <div className="lg:col-span-7">

            <div className="flex items-center gap-3 mb-5">
              <span className="w-8 h-[3px] bg-[#A3F7D2]" />

              <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#555555]">
                HOW SEO WORKS
              </p>
            </div>

            <h2 className="font-serif font-normal text-[42px] sm:text-[52px] lg:text-[64px] text-[#151515] leading-[1.12] tracking-[-0.035em]">
              Get Found Online.
              <br />

              <span className="relative inline-block mt-1">
                <span className="relative z-10 text-[#287A58]">
                  Grow Your Business.
                </span>
                <span className="absolute left-0 bottom-1 w-full h-[9px] bg-[#A3F7D2]/70 -z-0" />
              </span>
            </h2>

          </div>

          <div className="lg:col-span-5">

            <p className="text-[16px] sm:text-[18px] text-[#555555] leading-[1.85]">
              Search Engine Optimization (SEO) helps your business appear
              when potential customers search for the products or services
              you offer. We improve your website's visibility, make your
              content more relevant, and help visitors find the information
              they need to contact you.
            </p>

          </div>
        </motion.div>

        {/* THREE SIMPLE SEO STEPS */}
        <div className="border-y border-[#e5e5e5]">

          <div className="grid grid-cols-1 md:grid-cols-3">

            {journeySteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.1,
                    ease: smoothEase,
                  }}
                  className={`py-8 sm:py-10 lg:py-11 px-1 sm:px-6 lg:px-8 ${
                    index !== 0
                      ? "border-t md:border-t-0 md:border-l border-[#e5e5e5]"
                      : ""
                  }`}
                >

                  <div className="flex items-center justify-between mb-7">

                    <span className="text-[15px] font-bold text-[#65C99F] tracking-wider">
                      STEP {step.number}
                    </span>

                    <Icon
                      className="w-7 h-7 text-[#65C99F]"
                      strokeWidth={1.7}
                    />

                  </div>

                  <h3 className="font-serif font-medium text-[26px] sm:text-[28px] lg:text-[30px] text-[#151515] leading-[1.2] tracking-[-0.025em]">
                    {step.title}
                  </h3>

                  <p className="mt-4 text-[16px] sm:text-[17px] text-[#666666] leading-[1.8]">
                    {step.description}
                  </p>

                </motion.div>
              );
            })}

          </div>
        </div>

        {/* WHAT GOES INTO SEO */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: smoothEase }}
          className="mt-12 lg:mt-14"
        >

          <div className="max-w-3xl mb-8">

            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.15em] text-[#777777] mb-3">
              THE FOUNDATION OF BETTER SEO
            </p>

            <h3 className="font-serif font-normal text-[36px] sm:text-[44px] lg:text-[50px] text-[#151515] leading-[1.15] tracking-[-0.035em]">
              Four Areas That Help Your Website Grow
            </h3>

            <p className="mt-4 text-[16px] sm:text-[17px] text-[#666666] leading-[1.8]">
              Effective SEO brings different parts of your online presence
              together. Each area plays a role in helping search engines
              understand your website and helping customers discover your business.
            </p>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#e5e5e5]">

            {seoFocus.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.07,
                    ease: smoothEase,
                  }}
                  className={`py-7 sm:py-8 pr-5 ${
                    index % 2 !== 0
                      ? "sm:pl-7"
                      : ""
                  } ${
                    index >= 2
                      ? "lg:border-t border-[#e5e5e5]"
                      : ""
                  } ${
                    index % 4 !== 0
                      ? "lg:border-l lg:pl-7"
                      : ""
                  }`}
                >

                  <div className="flex items-center gap-3 mb-4">

                    <Icon
                      className="w-6 h-6 text-[#65C99F]"
                      strokeWidth={1.8}
                    />

                    <span className="text-xs font-bold tracking-widest text-[#999999]">
                      0{index + 1}
                    </span>

                  </div>

                  <h4 className="font-serif font-medium text-[23px] sm:text-[25px] text-[#151515] leading-tight">
                    {item.title}
                  </h4>

                  <p className="mt-2 text-[15px] sm:text-[16px] text-[#666666] leading-[1.75]">
                    {item.description}
                  </p>

                </motion.div>
              );
            })}

          </div>
        </motion.div>

        {/* FINAL CTA */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: smoothEase }}
          className="mt-10 lg:mt-12 pt-8 border-t border-[#e5e5e5] flex flex-col sm:flex-row sm:items-center justify-between gap-6"
        >

          <div className="max-w-2xl">

            <h3 className="font-serif font-medium text-[29px] sm:text-[34px] lg:text-[36px] text-[#151515] leading-tight">
              Ready to Improve Your Search Visibility?
            </h3>

            <p className="mt-3 text-[16px] sm:text-[17px] text-[#666666] leading-[1.75]">
              Let's understand your website, identify opportunities,
              and build an SEO strategy around your business goals.
            </p>

          </div>

          <a
            href="#contact"
            className="shrink-0 inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-[#A3F7D2] hover:bg-[#82E8BC] text-[#151515] text-sm font-semibold uppercase tracking-wide transition-colors duration-200 group"
          >
            Discuss Your SEO Goals

            <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />

          </a>

        </motion.div>

      </div>
    </section>
  );
};

export default ServicesBento;
