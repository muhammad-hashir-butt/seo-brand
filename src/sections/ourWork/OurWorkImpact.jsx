
import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";

const smoothEase = [0.22, 1, 1, 1];

const impactPillars = [
  {
    number: "01",
    title: "Revenue Over Vanity Metrics",
    description:
      "Impressions do not pay the bills. Every campaign tracks qualified phone calls, consultation forms, and booked deals directly back to the keywords that produced them.",
  },
  {
    number: "02",
    title: "Compounding Search Equity",
    description:
      "Paid ads disappear the moment you pause spend. Strong technical architecture, service pages, and editorial backlinks keep bringing in leads month after month.",
  },
  {
    number: "03",
    title: "Google & AI Search Ready",
    description:
      "Modern buyers search on Google Maps, organic results, and AI tools like ChatGPT and Perplexity. We structure your brand authority to win across all of them.",
  },
];

const OurWorkImpact = () => {
  return (
    <section className="relative overflow-hidden bg-white py-20 lg:py-28 border-t border-[#e5e5e5]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: smoothEase }}
          className="max-w-3xl mb-12 lg:mb-14"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-[3px] bg-[#A3F7D2]" />

            <p className="text-sm font-semibold uppercase tracking-widest text-[#555555]">
              HOW WE MEASURE RESULTS
            </p>
          </div>

          <h2 className="mt-2.5 font-serif text-[40px] sm:text-[50px] lg:text-[62px] font-normal text-[#151515] leading-[1.12] tracking-[-0.035em]">
            Built around outcomes you can{" "}
            <span className="text-[#287A58]">
              actually verify.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-base sm:text-lg text-[#555555] leading-[1.85]">
            We believe successful SEO should deliver more than impressive
            numbers on a report. Our approach focuses on measurable business
            outcomes, sustainable search visibility, and opportunities
            that contribute to your long-term growth.
          </p>
        </motion.div>

        {/* 3 Content Pillars */}
        <div className="border-y border-[#e5e5e5]">
          <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#e5e5e5]">

            {impactPillars.map((item, idx) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.1,
                  ease: smoothEase,
                }}
                style={{ padding: "36px 28px" }}
                className="group relative hover:bg-[#f7fdf9] transition-colors duration-200"
              >

                {/* Pillar Number */}
                <span className="text-sm font-bold tracking-widest text-[#287A58]">
                  {item.number}
                </span>

                {/* Pillar Heading */}
                <h3 className="mt-5 font-serif text-[27px] sm:text-[30px] lg:text-[32px] font-medium text-[#151515] leading-[1.2] tracking-[-0.025em]">
                  {item.title}
                </h3>

                {/* Pillar Description */}
                <p className="mt-4 text-base sm:text-[17px] text-[#555555] leading-[1.85]">
                  {item.description}
                </p>

                {/* Bottom Mint Hover Line */}
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#A3F7D2] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

              </motion.div>
            ))}

          </div>
        </div>

        {/* Bottom CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: smoothEase }}
          style={{ marginTop: "64px", padding: "40px" }}
          className="rounded-2xl bg-[#F2FCF7] border border-[#DDF5E8] text-[#151515] flex flex-col lg:flex-row lg:items-center justify-between gap-8"
        >

          <div className="max-w-xl">

            <p className="text-sm font-bold uppercase tracking-widest text-[#287A58]">
              START YOUR CAMPAIGN
            </p>

            <h3 className="mt-3 font-serif text-[32px] sm:text-[38px] lg:text-[42px] font-medium text-[#151515] leading-[1.15] tracking-[-0.025em]">
              Ready to become our next SEO success story?
            </h3>

            <p className="mt-4 text-base sm:text-lg text-[#555555] leading-[1.8]">
              Share your website URL and target market—we run a full technical
              and competitor audit before we ever get on a call.
            </p>

          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 shrink-0">

            <a
              href="#contact"
              className="group inline-flex items-center gap-2.5 px-6 py-4 rounded-lg bg-[#A3F7D2] hover:bg-[#82E8BC] text-[#151515] text-sm sm:text-base font-semibold transition-colors duration-200"
            >
              <span>Book a Free Audit Call</span>

              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <a
              href="tel:+17737898636"
              className="inline-flex items-center gap-2 px-5 py-4 rounded-lg border border-[#c8e8d8] hover:border-[#82E8BC] hover:bg-white text-[#151515] text-sm sm:text-base font-semibold transition-colors duration-200"
            >
              <Phone className="w-4 h-4 text-[#287A58]" />

              <span>(773) 789-8636</span>
            </a>

          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default OurWorkImpact;
