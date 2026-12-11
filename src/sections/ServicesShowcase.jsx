import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
    shortDesc:
      "We improve your website's technical health, loading speed, mobile experience, and structure so search engines can easily find and understand your important pages.",
    headline: "Build a Website That Google Can Easily Understand",
    detailDesc:
      "Your website needs more than attractive design. Search engines must be able to access, crawl, and index its pages correctly. We identify technical problems that may affect your visibility and work to fix them. We also improve loading speed, mobile usability, and website structure to create a better experience for visitors.",
    businessBenefit:
      "A technically healthy website makes it easier for Google to discover your important pages and helps visitors navigate your website without unnecessary problems.",
    metricValue: "WEBSITE HEALTH",
    deliverables: [
      "Complete website audit to identify technical SEO problems",
      "Fix broken links, redirect errors, and indexing issues",
      "Improve website loading speed and Core Web Vitals",
      "Optimize mobile usability and website navigation",
      "Implement relevant schema markup and structured data",
      "Improve internal links, URLs, and website architecture",
    ],
    icon: Settings,
    enterX: -40,
  },
  {
    index: "02",
    tag: "ORGANIC SEARCH GROWTH",
    title: "Search Engine Optimization",
    shortDesc:
      "We research what your potential customers search for and optimize your website pages to attract relevant visitors who are interested in your products or services.",
    headline: "Help the Right Customers Find Your Business on Google",
    detailDesc:
      "Getting website traffic is not enough. You need visitors who are genuinely interested in what your business offers. We research relevant keywords, understand what people are looking for, and improve your website content so your pages match those searches. Our goal is to attract relevant organic traffic and encourage visitors to take the next step.",
    businessBenefit:
      "Your website can become a valuable source of relevant visitors, helping potential customers discover your services, understand your offer, and contact your business.",
    metricValue: "ORGANIC VISIBILITY",
    deliverables: [
      "Keyword research based on your products and services",
      "Identify search terms your potential customers use",
      "Optimize page titles, meta descriptions, and headings",
      "Improve website content to answer customer questions",
      "Create and optimize service pages and landing pages",
      "Develop internal linking and content improvement strategies",
    ],
    icon: Search,
    enterX: 40,
  },
  {
    index: "03",
    tag: "LOCAL BUSINESS GROWTH",
    title: "Local SEO & Maps",
    shortDesc:
      "We help local businesses become easier to discover through Google Maps, Google Business Profile optimization, location-based pages, and accurate business information.",
    headline: "Make It Easier for Nearby Customers to Find You",
    detailDesc:
      "When people search for a service near their location, they often look at Google Maps and local search results. We improve your business information, optimize your Google Business Profile, and strengthen your local website presence. This helps potential customers understand where you operate, what you offer, and how they can contact you.",
    businessBenefit:
      "A stronger local search presence helps people in your service areas discover your business, find useful information, and get in touch when they need your services.",
    metricValue: "LOCAL DISCOVERY",
    deliverables: [
      "Google Business Profile setup and optimization",
      "Improve business categories, services, and descriptions",
      "Optimize location pages and service-area content",
      "Maintain consistent business name, address, and phone details",
      "Improve local directory listings and business citations",
      "Develop a genuine customer review and response strategy",
    ],
    icon: MapPin,
    enterX: -40,
  },
  {
    index: "04",
    tag: "ONLINE AUTHORITY",
    title: "Authority & Link Building",
    shortDesc:
      "We help strengthen your website's reputation through relevant backlinks, industry outreach, digital PR opportunities, and valuable online brand mentions.",
    headline: "Build Trust and Authority Across Your Industry",
    detailDesc:
      "Search engines consider more than just the content on your website. Relevant links and mentions from other trusted websites can help establish your website's credibility. We research industry opportunities, identify relevant publications, and develop ethical outreach strategies to help your business build a stronger online presence.",
    businessBenefit:
      "Relevant backlinks and genuine industry mentions can strengthen your website's reputation, support organic visibility, and help establish your business as a credible resource.",
    metricValue: "DOMAIN AUTHORITY",
    deliverables: [
      "Analyze your existing backlinks and competitor profiles",
      "Identify relevant industry websites and publications",
      "Conduct personalized white-hat editorial outreach",
      "Develop digital PR and brand mention opportunities",
      "Find relevant websites for quality link placements",
      "Monitor backlink quality and maintain a natural link profile",
    ],
    icon: Link2,
    enterX: 40,
  },
];

const ServicesShowcase = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = serviceCards[activeIndex];

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-white py-20 lg:py-28 border-t border-[#e5e5e5]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Top Section Title */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">

          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: smoothEase }}
            className="max-w-2xl"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-[#151515]">
              OUR SEO SERVICES
            </p>

            <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold text-[#151515] leading-tight tracking-tight">
              SEO Services That Help Your Business Get Found
              <span className="bg-[#A3F7D2] px-2 ml-1">
                and Grow
              </span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: smoothEase }}
            className="text-sm text-[#555555] max-w-sm leading-relaxed"
          >
            From fixing technical website problems to improving Google
            rankings, local visibility, and online authority, we provide
            practical SEO solutions designed around your business goals.
            Select any service to explore what we do and how it can help
            your business.
          </motion.p>

        </div>

        {/* Interactive 12-Col Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">

          {/* LEFT (5 Cols): Dynamic Service Detail Panel */}
          <motion.div
            initial={{ opacity: 0, x: -45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: smoothEase }}
            style={{ padding: "36px" }}
            className="lg:col-span-5 rounded-2xl bg-white text-[#151515] flex flex-col justify-between shadow-[0_12px_40px_rgba(0,0,0,0.06)] border border-[#e5e5e5] overflow-hidden"
          >

            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.index}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25, ease: smoothEase }}
                className="flex flex-col justify-between h-full"
              >

                <div>

                  {/* Top Tag & Index */}
                  <div className="flex items-center justify-between pb-4 border-b border-[#e5e5e5] gap-3">

                    <span className="text-xs font-bold uppercase tracking-widest text-[#555555]">
                      {activeService.index} / {activeService.tag}
                    </span>

                    <span className="text-[10px] sm:text-xs font-semibold text-[#151515] bg-[#A3F7D2] px-2.5 py-1 rounded-md whitespace-nowrap">
                      {activeService.metricValue}
                    </span>

                  </div>

                  {/* Service Headline */}
                  <h3 className="mt-6 text-2xl sm:text-3xl font-bold text-[#151515] leading-snug tracking-tight">
                    {activeService.headline}
                  </h3>

                  {/* Service Description */}
                  <p className="mt-3 text-sm text-[#555555] leading-relaxed">
                    {activeService.detailDesc}
                  </p>

                  {/* Business Benefit */}
                  <div className="mt-5 p-4 rounded-xl bg-[#f5fdf9] border border-[#d9f5e8]">

                    <h4 className="text-sm font-bold text-[#151515] mb-2">
                      Why This Matters for Your Business
                    </h4>

                    <p className="text-sm text-[#555555] leading-relaxed">
                      {activeService.businessBenefit}
                    </p>

                  </div>

                  {/* Deliverables */}
                  <div className="mt-6">

                    <h4 className="text-sm font-bold text-[#151515] mb-4">
                      What We Include
                    </h4>

                    <ul className="space-y-3">

                      {activeService.deliverables.map((point, i) => (
                        <motion.li
                          key={point}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.22,
                            delay: i * 0.04,
                            ease: smoothEase,
                          }}
                          className="flex items-start gap-2.5 text-sm font-medium text-[#444444]"
                        >

                          <span className="w-5 h-5 shrink-0 rounded-full bg-[#A3F7D2] flex items-center justify-center mt-0.5">
                            <Check className="w-3 h-3 text-[#151515]" />
                          </span>

                          <span>{point}</span>

                        </motion.li>
                      ))}

                    </ul>
                  </div>

                </div>

                {/* Bottom CTA Button */}
                <div className="mt-8 pt-6 border-t border-[#e5e5e5]">

                  <a
                    href="#contact"
                    className="group relative overflow-hidden inline-flex items-center justify-between w-full px-5 py-3.5 rounded-lg bg-[#151515] text-white text-sm font-semibold transition-colors duration-200"
                  >

                    <span className="absolute inset-0 bg-[#A3F7D2] -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out z-0" />

                    <span className="relative z-10 group-hover:text-[#151515] transition-colors duration-200">
                      Request {activeService.title} Audit
                    </span>

                    <ArrowRight className="relative z-10 w-4 h-4 transition-all duration-200 group-hover:translate-x-1 group-hover:text-[#151515]" />

                  </a>

                </div>

              </motion.div>
            </AnimatePresence>

          </motion.div>

          {/* RIGHT (7 Cols): Interactive Service Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">

            {serviceCards.map((card, idx) => {
              const IconComponent = card.icon;
              const isSelected = idx === activeIndex;

              return (
                <motion.div
                  key={card.index}
                  initial={{ opacity: 0, x: card.enterX }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: smoothEase,
                  }}
                  whileHover={{ y: -6 }}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  style={{ padding: "28px" }}
                  className={`relative rounded-2xl cursor-pointer overflow-hidden flex flex-col justify-between border transition-all duration-250 ${
                    isSelected
                      ? "bg-[#f0fff8] border-[#A3F7D2] shadow-[0_14px_35px_rgba(0,0,0,0.07)]"
                      : "bg-white border-[#e5e5e5] hover:border-[#A3F7D2]"
                  }`}
                >

                  {/* Animated Shared Top Accent Bar */}
                  {isSelected && (
                    <motion.span
                      layoutId="active-service-bar"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute top-0 left-0 right-0 h-[3px] bg-[#A3F7D2]"
                    />
                  )}

                  <div>

                    {/* Card Top Row: Number & Icon */}
                    <div className="flex items-center justify-between mb-6">

                      <span
                        className={`text-xs font-bold tracking-widest px-2.5 py-1 rounded-md border ${
                          isSelected
                            ? "bg-[#A3F7D2] text-[#151515] border-[#A3F7D2]"
                            : "bg-[#f5f5f5] text-[#555555] border-[#e5e5e5]"
                        }`}
                      >
                        {card.index}
                      </span>

                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors duration-200 ${
                          isSelected
                            ? "bg-[#A3F7D2] text-[#151515]"
                            : "bg-[#f5f5f5] text-[#555555]"
                        }`}
                      >
                        <IconComponent className="w-5 h-5" />
                      </div>

                    </div>

                    {/* Card Title */}
                    <h3 className="text-lg font-bold text-[#151515] mb-2">
                      {card.title}
                    </h3>

                    {/* Card Description */}
                    <p className="text-sm text-[#555555] leading-relaxed">
                      {card.shortDesc}
                    </p>

                  </div>

                  {/* Card Bottom Link Row */}
                  <div className="mt-6 pt-4 border-t border-[#e5e5e5] flex items-center justify-between">

                    <span
                      className={`text-xs font-semibold transition-colors ${
                        isSelected
                          ? "text-[#151515]"
                          : "text-[#777777]"
                      }`}
                    >
                      {isSelected
                        ? "Currently Viewing"
                        : "Explore This Service"}
                    </span>

                    <ArrowUpRight
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isSelected
                          ? "text-[#151515] translate-x-0.5 -translate-y-0.5"
                          : "text-[#777777]"
                      }`}
                    />

                  </div>

                </motion.div>
              );
            })}

          </div>
        </div>

        {/* Bottom Supporting Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: smoothEase }}
          className="mt-12 p-6 sm:p-8 rounded-2xl bg-[#f7f7f7] border border-[#e5e5e5] flex flex-col md:flex-row items-start md:items-center justify-between gap-5"
        >

          <div className="max-w-2xl">

            <h3 className="text-xl sm:text-2xl font-bold text-[#151515]">
              Not Sure Which SEO Service Your Business Needs?
            </h3>

            <p className="mt-2 text-sm text-[#555555] leading-relaxed">
              Every website has different goals and challenges. Let's
              understand your business, review your current search
              visibility, and identify the areas where SEO can make
              the biggest difference.
            </p>

          </div>

          <a
            href="#contact"
            className="shrink-0 inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-[#A3F7D2] text-[#151515] hover:bg-[#82E8BC] font-mono font-semibold uppercase text-xs sm:text-sm transition-colors duration-200"
          >
            Discuss Your SEO Goals
            <ArrowRight className="w-4 h-4" />
          </a>

        </motion.div>

      </div>
    </section>
  );
};

export default ServicesShowcase;