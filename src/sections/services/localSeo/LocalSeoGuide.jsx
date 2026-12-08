import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const coreSignals = [
  "Google Business Profile categories, services & media",
  "Consistent NAP (Name, Address, Phone) citations",
  "Dedicated city & neighborhood service landing pages",
  "LocalBusiness & GeoCoordinates JSON-LD schema",
  "Five-star customer review velocity & responses",
  "Local authority backlinks & monthly call tracking",
];

const infoBlocks = [
  {
    num: "01",
    heading: "What Is Local SEO & How Does Google Rank Local Businesses?",
    body: "Local SEO optimizes your online presence so nearby customers find you when searching on Google Search and Google Maps. Google evaluates three core pillars—Relevance (how well your profile and pages match the query), Distance (how close you are to the searcher), and Prominence (your reviews, citations, and website authority). Aligning all three puts your business in the top three Map Pack positions.",
  },
  {
    num: "02",
    heading: "Google Business Profile Optimization",
    body: "Your Google Business Profile (GBP) is often the very first thing local buyers see before they ever visit your website. We audit and configure your primary and secondary categories, build out detailed service menus, optimize business descriptions, publish regular updates, seed helpful Q&A, and upload geo-relevant photos so your listing outperforms nearby competitors.",
  },
  {
    num: "03",
    heading: "Localized Service Pages & On-Page Signals",
    body: "Ranking in multiple cities or neighborhoods requires dedicated, genuinely helpful location and service pages—not thin copy-pasted templates. We structure each page around local buyer intent, embed clear trust proof and calls to action, and add structured LocalBusiness schema so search engines connect your site directly to your service areas.",
  },
  {
    num: "04",
    heading: "Directory Citations, Reviews & Call Attribution",
    body: "Conflicting phone numbers or old addresses across Apple Maps, Bing, Yelp, and industry directories weaken Google's trust in your business. We clean and standardize your citations, implement a steady five-star review system, and track every phone call, direction click, and website enquiry back to your Local SEO campaign.",
  },
];

const LocalSeoGuide = () => {
  return (
    <section
      style={{ paddingTop: "92px", paddingBottom: "96px" }}
      className="relative overflow-hidden bg-[#02040A] border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* LEFT COLUMN: Editorial Intro + Crisp White Signals Summary */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: smoothEase }}
            className="w-full space-y-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5285F5]">
              COMPLETE SERVICE OVERVIEW
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#F5F7FA]">
              Everything Included in Our{" "}
              <span className="text-[#5285F5]">Local SEO</span> Service
            </h2>

            <p className="text-[15px] sm:text-[16px] font-normal text-[#A5ADBC] leading-[1.75]">
              Winning local search takes more than verifying a listing once and
              forgetting it. Here is a clear breakdown of the technical,
              on-page, and off-page signals our team manages every month to grow
              your local visibility and inbound calls.
            </p>

            {/* Crisp White Touch Checklist Card */}
            <div
              style={{ marginTop: "24px", padding: "28px" }}
              className="rounded-2xl bg-white text-[#04070F] shadow-2xl space-y-4"
            >
              <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
                LOCAL RANKING SIGNALS WE MANAGE
              </p>

              <ul className="space-y-3">
                {coreSignals.map((signal) => (
                  <li
                    key={signal}
                    className="flex items-start gap-2.5 text-sm font-medium text-slate-800"
                  >
                    <Check className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>{signal}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: 4 Detailed Informational Content Blocks */}
          <div className="w-full min-w-0 border-t border-b border-white/12 divide-y divide-white/12">
            {infoBlocks.map((block, idx) => (
              <motion.div
                key={block.num}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.08,
                  ease: smoothEase,
                }}
                style={{ paddingTop: "26px", paddingBottom: "26px" }}
                className="space-y-2.5"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold tracking-widest text-[#5285F5]">
                    {block.num}
                  </span>
                  <h3 className="text-lg sm:text-xl font-semibold text-white tracking-tight">
                    {block.heading}
                  </h3>
                </div>

                <p className="text-sm text-[#A5ADBC] leading-[1.75] pl-7">
                  {block.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocalSeoGuide;