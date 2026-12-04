import React from "react";
import { motion } from "framer-motion";
import { Laptop, Clock, ShieldCheck, Headphones, ArrowRight } from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const benefits = [
  {
    title: "Stay Up to Date",
    description:
      "Keep your WordPress core, plugins, and theme tools current so every feature continues working together smoothly.",
    icon: Laptop,
    railStyle: "bg-blue-600 text-white",
  },
  {
    title: "Reduce Downtime",
    description:
      "Detect and resolve conflicts early before they interrupt customer access or harm your Google search rankings.",
    icon: Clock,
    railStyle: "bg-white text-[#04070F]",
  },
  {
    title: "Protect Your Website",
    description:
      "Combine automated backups, firewall rules, and 24/7 monitoring to safeguard your content, media, and customer trust.",
    icon: ShieldCheck,
    railStyle: "bg-blue-600 text-white",
  },
  {
    title: "Get Help When Needed",
    description:
      "Have a dedicated WordPress specialist ready to investigate errors, adjust layouts, or update pages as your needs evolve.",
    icon: Headphones,
    railStyle: "bg-white text-[#04070F]",
  },
];

const WordPressBenefits = () => {
  return (
    <section
      style={{ paddingTop: "92px", paddingBottom: "96px" }}
      className="relative overflow-hidden bg-[#02040A] border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* LEFT COLUMN (50% Width): 4 Horizontal Benefit Rows */}
          <div className="w-full space-y-4">
            {benefits.map((item, idx) => {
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

          {/* RIGHT COLUMN (50% Width): Editorial Copy */}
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
              <span className="block text-[#F5F7FA]">Less Website Stress.</span>
              <span className="block text-[#5285F5] mt-1">
                More Time for Your Business.
              </span>
            </h2>

            <p className="text-[15px] sm:text-[16.5px] font-normal text-[#A5ADBC] max-w-xl leading-[1.75]">
              Ongoing WordPress care eliminates unexpected technical headaches
              for your team and your customers. With proactive monitoring and
              fast developer support, you stay focused on serving clients and
              scaling growth.
            </p>

            <div style={{ paddingTop: "10px" }}>
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold uppercase tracking-wider transition-colors duration-200 group"
              >
                <span>Get Reliable WordPress Care</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WordPressBenefits;