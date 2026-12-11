
import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Search,
  Settings,
  MapPin,
  Link2,
} from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const serviceCards = [
  {
    index: "01",
    tag: "WEBSITE FOUNDATION",
    title: "Technical SEO",
    headline: "Build a Website That Google Can Easily Understand",
    shortDesc:
      "We improve your website's technical health, loading speed, mobile experience, and structure so search engines can easily find and understand your important pages.",
    detailDesc:
      "Your website needs more than attractive design. Search engines must be able to access, crawl, and index its pages correctly. We identify technical problems that may affect your visibility and work to fix them. We also improve loading speed, mobile usability, and website structure to create a better experience for visitors.",
    businessBenefit:
      "A technically healthy website makes it easier for Google to discover your important pages and helps visitors navigate your website without unnecessary problems.",
    deliverables: [
      "Complete website audit to identify technical SEO problems",
      "Fix broken links, redirect errors, and indexing issues",
      "Improve website loading speed and Core Web Vitals",
      "Optimize mobile usability and website navigation",
      "Implement relevant schema markup and structured data",
      "Improve internal links, URLs, and website architecture",
    ],
    icon: Settings,
  },
  {
    index: "02",
    tag: "ORGANIC SEARCH GROWTH",
    title: "Search Engine Optimization",
    headline: "Help the Right Customers Find Your Business on Google",
    shortDesc:
      "We research what your potential customers search for and optimize your website pages to attract relevant visitors who are interested in your products or services.",
    detailDesc:
      "Getting website traffic is not enough. You need visitors who are genuinely interested in what your business offers. We research relevant keywords, understand what people are looking for, and improve your website content so your pages match those searches. Our goal is to attract relevant organic traffic and encourage visitors to take the next step.",
    businessBenefit:
      "Your website can become a valuable source of relevant visitors, helping potential customers discover your services, understand your offer, and contact your business.",
    deliverables: [
      "Keyword research based on your products and services",
      "Identify search terms your potential customers use",
      "Optimize page titles, meta descriptions, and headings",
      "Improve website content to answer customer questions",
      "Create and optimize service pages and landing pages",
      "Develop internal linking and content improvement strategies",
    ],
    icon: Search,
  },
  {
    index: "03",
    tag: "LOCAL BUSINESS GROWTH",
    title: "Local SEO & Maps",
    headline: "Make It Easier for Nearby Customers to Find You",
    shortDesc:
      "We help local businesses become easier to discover through Google Maps, Google Business Profile optimization, location-based pages, and accurate business information.",
    detailDesc:
      "When people search for a service near their location, they often look at Google Maps and local search results. We improve your business information, optimize your Google Business Profile, and strengthen your local website presence. This helps potential customers understand where you operate, what you offer, and how they can contact you.",
    businessBenefit:
      "A stronger local search presence helps people in your service areas discover your business, find useful information, and get in touch when they need your services.",
    deliverables: [
      "Google Business Profile setup and optimization",
      "Improve business categories, services, and descriptions",
      "Optimize location pages and service-area content",
      "Maintain consistent business name, address, and phone details",
      "Improve local directory listings and business citations",
      "Develop a genuine customer review and response strategy",
    ],
    icon: MapPin,
  },
  {
    index: "04",
    tag: "ONLINE AUTHORITY",
    title: "Authority & Link Building",
    headline: "Build Trust and Authority Across Your Industry",
    shortDesc:
      "We help strengthen your website's reputation through relevant backlinks, industry outreach, digital PR opportunities, and valuable online brand mentions.",
    detailDesc:
      "Search engines consider more than just the content on your website. Relevant links and mentions from other trusted websites can help establish your website's credibility. We research industry opportunities, identify relevant publications, and develop ethical outreach strategies to help your business build a stronger online presence.",
    businessBenefit:
      "Relevant backlinks and genuine industry mentions can strengthen your website's reputation, support organic visibility, and help establish your business as a credible resource.",
    deliverables: [
      "Analyze your existing backlinks and competitor profiles",
      "Identify relevant industry websites and publications",
      "Conduct personalized white-hat editorial outreach",
      "Develop digital PR and brand mention opportunities",
      "Find relevant websites for quality link placements",
      "Monitor backlink quality and maintain a natural link profile",
    ],
    icon: Link2,
  },
];

const ServicesShowcase = () => {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-white py-24 lg:py-32 border-t border-[#e5e5e5]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* SECTION INTRODUCTION */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: smoothEase }}
          className="max-w-4xl mb-16 lg:mb-20"
        >
          <div className="flex items-center gap-3 mb-5">

            <span className="w-9 h-[3px] bg-[#A3F7D2]" />

            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#555555]">
              OUR SEO SERVICES
            </p>

          </div>

          <h2 className="text-[38px] sm:text-[48px] lg:text-[60px] font-semibold text-[#151515] leading-[1.12] tracking-[-0.035em]">
            Everything Your Website Needs to{" "}
            <span className="relative inline-block">
              Grow Organically
              <span className="absolute left-0 bottom-1 w-full h-[9px] bg-[#A3F7D2]/70 -z-0" />
              <span className="relative z-10">
                .
              </span>
            </span>
          </h2>

          <p className="mt-7 text-[17px] sm:text-[18px] text-[#555555] leading-[1.85] max-w-3xl">
            Getting found online takes more than simply having a website.
            Your business needs a strong technical foundation, relevant
            content, better local visibility, and credibility across the
            web. Our SEO services bring these essential elements together
            to help the right customers discover your business.
          </p>

        </motion.div>

        {/* SERVICES: CLEAN EDITORIAL LAYOUT */}
        <div className="border-t border-[#dedede]">

          {serviceCards.map((service, index) => {
            const IconComponent = service.icon;

            return (
              <motion.article
                key={service.index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: 0.05,
                  ease: smoothEase,
                }}
                className="py-12 sm:py-16 lg:py-20 border-b border-[#dedede]"
              >

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-14">

                  {/* LEFT: SERVICE HEADING & DESCRIPTION */}
                  <div className="lg:col-span-5">

                    {/* Number and Category */}
                    <div className="flex items-center gap-3 mb-6">

                      <span className="text-sm font-bold text-[#151515] tabular-nums">
                        {service.index}
                      </span>

                      <span className="w-7 h-[2px] bg-[#A3F7D2]" />

                      <span className="text-xs sm:text-sm font-semibold tracking-[0.12em] text-[#666666] uppercase">
                        {service.tag}
                      </span>

                    </div>

                    {/* Service Icon */}
                    <div className="mb-5">
                      <IconComponent
                        className="w-8 h-8 text-[#65C99F]"
                        strokeWidth={1.7}
                      />
                    </div>

                    {/* Main Service Heading */}
                    <h3 className="text-[30px] sm:text-[36px] lg:text-[40px] font-semibold text-[#151515] leading-[1.18] tracking-[-0.025em]">
                      {service.title}
                    </h3>

                    {/* Secondary Heading */}
                    <h4 className="mt-5 text-xl sm:text-[23px] font-medium text-[#333333] leading-[1.45]">
                      {service.headline}
                    </h4>

                    {/* Short Introduction */}
                    <p className="mt-5 text-[16px] sm:text-[17px] text-[#555555] leading-[1.85]">
                      {service.shortDesc}
                    </p>

                    {/* Detailed Explanation */}
                    <p className="mt-4 text-[16px] sm:text-[17px] text-[#666666] leading-[1.85]">
                      {service.detailDesc}
                    </p>

                    {/* Service CTA */}
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-3 mt-7 text-[15px] font-semibold text-[#151515] group"
                    >
                      <span className="border-b border-[#A3F7D2] pb-1 group-hover:border-[#151515] transition-colors">
                        Discuss {service.title}
                      </span>

                      <ArrowRight className="w-4 h-4 text-[#65C99F] transition-transform duration-200 group-hover:translate-x-1" />
                    </a>

                  </div>

                  {/* RIGHT: BUSINESS BENEFIT & DELIVERABLES */}
                  <div className="lg:col-span-7 lg:pt-10">

                    {/* WHY IT MATTERS */}
                    <div className="border-l-[4px] border-[#A3F7D2] pl-5 sm:pl-7 py-2 mb-10">

                      <h4 className="text-lg sm:text-xl font-bold text-[#151515] mb-3">
                        Why This Matters for Your Business
                      </h4>

                      <p className="text-[16px] sm:text-[17px] text-[#555555] leading-[1.85]">
                        {service.businessBenefit}
                      </p>

                    </div>

                    {/* DELIVERABLES */}
                    <div>

                      <div className="flex items-center gap-3 mb-7">

                        <h4 className="text-xl sm:text-2xl font-semibold text-[#151515]">
                          What We Include
                        </h4>

                        <span className="flex-1 h-[1px] bg-[#e5e5e5]" />

                      </div>

                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">

                        {service.deliverables.map((point, i) => (
                          <motion.li
                            key={point}
                            initial={{ opacity: 0, x: 12 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{
                              duration: 0.4,
                              delay: i * 0.04,
                              ease: smoothEase,
                            }}
                            className="flex items-start gap-3"
                          >

                            <span className="w-6 h-6 shrink-0 rounded-full bg-[#A3F7D2] flex items-center justify-center mt-0.5">

                              <Check
                                className="w-3.5 h-3.5 text-[#151515]"
                                strokeWidth={2.5}
                              />

                            </span>

                            <span className="text-[15px] sm:text-[16px] text-[#444444] leading-[1.75]">
                              {point}
                            </span>

                          </motion.li>
                        ))}

                      </ul>

                    </div>

                  </div>

                </div>

              </motion.article>
            );
          })}

        </div>

        {/* FINAL CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: smoothEase }}
          className="mt-16 lg:mt-20 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
        >

          <div className="max-w-3xl">

            <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#666666] mb-4">
              LET'S BUILD YOUR SEARCH PRESENCE
            </p>

            <h3 className="text-[30px] sm:text-[38px] lg:text-[44px] font-semibold text-[#151515] leading-tight tracking-tight">
              Not Sure Where Your Website Needs Improvement?
            </h3>

            <p className="mt-4 text-[16px] sm:text-[18px] text-[#666666] leading-[1.8]">
              Every business has different goals. Let's review your website,
              understand your market, and identify the SEO opportunities
              that matter most to your growth.
            </p>

          </div>

          <a
            href="#contact"
            className="shrink-0 inline-flex items-center justify-center gap-4 px-7 py-4 rounded-xl bg-[#A3F7D2] text-[#151515] hover:bg-[#82E8BC] font-mono font-semibold uppercase text-sm transition-colors duration-200 group"
          >

            Discuss Your SEO Goals

            <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />

          </a>

        </motion.div>

      </div>
    </section>
  );
};

export default ServicesShowcase;
