import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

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
    <section className="relative overflow-hidden bg-[#02040A] py-20 lg:py-28 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: smoothEase }}
          className="max-w-2xl mb-12"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-500">
            HOW WE MEASURE RESULTS
          </p>
          <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold text-white leading-tight tracking-tight">
            Built around outcomes you can{" "}
            <span className="text-blue-500">actually verify</span>
          </h2>
        </motion.div>

        {/* 3 Clean Hairline-Divided Content Pillars */}
        <div className="border-y border-white/12">
          <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-white/12">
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
                className="group relative hover:bg-[#060B16] transition-colors duration-200"
              >
                <span className="text-xs font-bold tracking-widest text-blue-500">
                  {item.number}
                </span>
                <h3 className="mt-4 text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                  {item.description}
                </p>

                {/* Subtle Bottom Blue Hover Line */}
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Crisp White CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: smoothEase }}
          style={{ marginTop: "64px", padding: "40px" }}
          className="rounded-2xl bg-white text-[#04070F] flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-2xl"
        >
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
              START YOUR CAMPAIGN
            </p>
            <h3 className="mt-2 text-2xl sm:text-3xl font-bold text-[#04070F] leading-snug tracking-tight">
              Ready to become our next SEO success story?
            </h3>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              Share your website URL and target market—we run a full technical
              and competitor audit before we ever get on a call.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#050811] hover:bg-blue-600 text-white text-sm font-semibold transition-colors duration-200"
            >
              <span>Book a Free Audit Call</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <a
              href="tel:+17737898636"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-slate-300 hover:border-blue-600 text-[#04070F] hover:text-blue-600 text-sm font-semibold transition-colors duration-200"
            >
              <Phone className="w-4 h-4 text-blue-600" />
              <span>(773) 789-8636</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default OurWorkImpact;