import React from "react";
import { motion } from "framer-motion";

const smoothEase = [0.22, 1, 0.36, 1];

const aiBenefits = [
  {
    number: "01",
    title: "Reach Customers in More Search Experiences",
    description:
      "Improve your chances of being discovered across traditional Google rankings, AI Overviews, ChatGPT, and conversational research tools.",
  },
  {
    number: "02",
    title: "Make Your Expertise Easier to Understand",
    description:
      "Clear, well-structured content and entity schema help both Google and AI search platforms accurately understand your services and authority.",
  },
  {
    number: "03",
    title: "Build Long-Term Search Authority",
    description:
      "Strengthen your topical foundation with focused service pages, verified case studies, structured FAQs, and credible third-party citations.",
  },
  {
    number: "04",
    title: "Generate More Qualified Opportunities",
    description:
      "Reach buyers right as they compare providers, ask specific follow-up questions, and move closer to booking a call.",
  },
];

const AiSeoBenefits = () => {
  return (
    <section
      style={{ paddingTop: "96px", paddingBottom: "96px" }}
      className="relative overflow-hidden bg-[#02040A] border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* LEFT COLUMN: Editorial Copy + Search Analytics Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: smoothEase }}
            className="w-full space-y-5"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5285F5]">
              KEY BENEFITS
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#F5F7FA]">
              Why <span className="text-[#5285F5]">AI SEO & GEO</span> Matter
              for Your Business
            </h2>

            <p className="text-[15px] sm:text-[16px] font-normal text-[#A5ADBC] max-w-lg leading-[1.75]">
              Search behavior is expanding far beyond ten blue links. Today’s
              buyers discover and vet companies through AI-generated answers,
              comparison summaries, and conversational assistants.
            </p>

            {/* Search Marketing & Analytics Screen Image */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: 0.15, ease: smoothEase }}
              style={{ marginTop: "24px" }}
              className="rounded-2xl overflow-hidden border border-white/15 bg-[#070B16] shadow-[0_20px_50px_rgba(0,0,0,0.75)] group max-w-lg"
            >
              <img
                src="https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=900"
                alt="Search Analytics and AI SEO Performance"
                referrerPolicy="no-referrer"
                style={{ width: "100%", height: "235px", objectFit: "cover" }}
                className="transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </motion.div>
          </motion.div>

          {/* RIGHT COLUMN: Pure Content List (Zero Boxes, Clean Wrapping) */}
          <div className="w-full min-w-0 border-t border-b border-white/12 divide-y divide-white/12">
            {aiBenefits.map((item, idx) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, x: 45 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.1,
                  ease: smoothEase,
                }}
                whileHover={{ x: 6 }}
                style={{ paddingTop: "24px", paddingBottom: "24px" }}
                className="group flex items-start gap-5 transition-transform duration-200"
              >
                <span className="text-xs font-bold tracking-widest text-[#5285F5] pt-1.5 shrink-0">
                  {item.number}
                </span>

                <div className="space-y-1.5 min-w-0 flex-1">
                  <h3 className="text-lg sm:text-xl font-semibold text-white group-hover:text-[#5285F5] tracking-tight transition-colors duration-200">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#A5ADBC] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AiSeoBenefits;