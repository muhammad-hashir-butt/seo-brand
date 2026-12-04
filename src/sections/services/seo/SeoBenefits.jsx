import React from "react";
import { motion } from "framer-motion";
import { Compass, TrendingUp, Target, Sprout, ArrowRight } from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const seoBenefits = [
  {
    title: "Reach the Right Audience",
    description:
      "Connect with buyers actively searching for your services by targeting commercial keywords and answering their exact questions.",
    icon: Compass,
    railStyle: "bg-blue-600 text-white",
  },
  {
    title: "Increase Organic Traffic",
    description:
      "Help more ideal customers discover your business by lifting page-one rankings and driving qualified search traffic to relevant pages.",
    icon: TrendingUp,
    railStyle: "bg-white text-[#04070F]",
  },
  {
    title: "Generate More Leads",
    description:
      "Turn organic clicks into booked calls by giving interested visitors clear trust signals and an effortless way to contact your team.",
    icon: Target,
    railStyle: "bg-blue-600 text-white",
  },
  {
    title: "Support Long-Term Growth",
    description:
      "Build compounding search equity that adapts as your services, target markets, and revenue goals continue to evolve.",
    icon: Sprout,
    railStyle: "bg-white text-[#04070F]",
  },
];

const SeoBenefits = () => {
  return (
    <section
      style={{ paddingTop: "92px", paddingBottom: "96px" }}
      className="relative overflow-hidden bg-[#02040A] border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* LEFT COLUMN: 4 Alternating Icon-Rail Benefit Cards */}
          <div className="w-full space-y-4">
            {seoBenefits.map((item, idx) => {
              const IconComponent = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -55 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.09,
                    ease: smoothEase,
                  }}
                  whileHover={{ x: 6 }}
                  style={{ display: "flex", width: "100%", alignItems: "stretch" }}
                  className="group rounded-2xl bg-[#070B16] border border-white/12 hover:border-blue-500/50 overflow-hidden transition-colors duration-200"
                >
                  {/* Left Colored / White Touch Icon Rail */}
                  <div
                    style={{ width: "80px", minWidth: "80px" }}
                    className={`shrink-0 flex items-center justify-center ${item.railStyle}`}
                  >
                    <IconComponent className="w-6 h-6 transition-transform duration-200 group-hover:scale-110" />
                  </div>

                  {/* Right Text Content */}
                  <div
                    style={{ flex: "1 1 0%", padding: "20px 24px", minWidth: 0 }}
                  >
                    <h3 className="text-base sm:text-lg font-semibold text-white tracking-tight">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* RIGHT COLUMN: Editorial Copy sliding from Right */}
          <motion.div
            initial={{ opacity: 0, x: 55 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: smoothEase }}
            className="w-full space-y-5"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5285F5]">
              KEY BENEFITS
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-semibold leading-[1.12] tracking-[-0.03em]">
              <span className="block text-[#F5F7FA]">
                How Professional SEO Supports{" "}
                <span className="text-[#5285F5]">
                  Visibility, Leads, and Growth
                </span>
              </span>
            </h2>

            <p className="text-[15px] sm:text-[16.5px] font-normal text-[#A5ADBC] max-w-xl leading-[1.75]">
              Effective SEO strategies help your business reach buyers actively
              searching for what you offer. By strengthening your content, local
              presence, and technical foundation, you attract higher-intent
              traffic and build a steady pipeline of leads over time.
            </p>

            <div style={{ paddingTop: "10px" }}>
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold uppercase tracking-wider transition-colors duration-200 group"
              >
                <span>Start Your SEO Campaign</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SeoBenefits;