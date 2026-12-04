import React from "react";
import { motion } from "framer-motion";
import {
  Cpu,
  ShoppingBag,
  HeartPulse,
  Scale,
  Building2,
  Wrench,
  Landmark,
  Briefcase,
} from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const industries = [
  {
    name: "SaaS & Tech Startups",
    focus: "Staging workflows & 99+ Core Web Vitals speed.",
    icon: Cpu,
  },
  {
    name: "eCommerce Stores",
    focus: "Zero-downtime updates & fast WooCommerce checkout.",
    icon: ShoppingBag,
  },
  {
    name: "Healthcare & Clinics",
    focus: "Encrypted backups & hardened patient forms.",
    icon: HeartPulse,
  },
  {
    name: "Law Firms & Legal",
    focus: "Malware firewall protection & fast bio pages.",
    icon: Scale,
  },
  {
    name: "Real Estate Agencies",
    focus: "MLS/IDX stability & heavy media optimization.",
    icon: Building2,
  },
  {
    name: "Home Services",
    focus: "Lead-form reliability & local landing speed.",
    icon: Wrench,
  },
  {
    name: "Finance & Accounting",
    focus: "Strict security patching & safe plugin updates.",
    icon: Landmark,
  },
  {
    name: "B2B & Enterprise",
    focus: "Multi-site care, technical SEO & priority support.",
    icon: Briefcase,
  },
];

const WordPressIndustries = () => {
  return (
    <section
      style={{ paddingTop: "92px", paddingBottom: "96px" }}
      className="relative overflow-hidden bg-[#02040A] border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Framed Dark-Blue & Black Editorial Container */}
        <div
          style={{
            paddingTop: "56px",
            paddingBottom: "56px",
            background:
              "linear-gradient(180deg, #070E20 0%, #050914 60%, #03060E 100%)",
          }}
          className="rounded-3xl border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.65)] overflow-hidden"
        >
          {/* Centered Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: smoothEase }}
            className="text-center max-w-2xl mx-auto px-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5285F5]">
              INDUSTRIES WE SERVE
            </p>

            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.12] tracking-[-0.03em]">
              <span className="block text-[#F5F7FA]">
                Reliable Website Support
              </span>
              <span className="block text-[#5285F5] mt-1">
                Across Industries
              </span>
            </h2>

            <p className="mt-4 text-[14.5px] sm:text-[15.5px] font-normal text-[#A5ADBC] leading-[1.7]">
              Every business relies on its WordPress website differently. We
              tailor ongoing updates, speed optimization, and security care
              around your exact plugins, traffic, and growth goals.
            </p>
          </motion.div>

          {/* Continuous Moving Horizontal Slider */}
          <div
            style={{
              marginTop: "48px",
              overflow: "hidden",
              maskImage:
                "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
            }}
            className="w-full"
          >
            <motion.div
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                duration: 28,
                ease: "linear",
                repeat: Infinity,
              }}
              style={{ display: "flex", gap: "18px", width: "max-content" }}
            >
              {[...industries, ...industries].map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={`${item.name}-${idx}`}
                    style={{ flex: "0 0 270px", padding: "22px" }}
                    className="group rounded-2xl bg-[#060A15] hover:bg-[#0B1736] border border-white/12 hover:border-blue-500 transition-colors duration-250"
                  >
                    <div className="flex items-center gap-3.5 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-600/15 border border-blue-500/30 text-blue-400 group-hover:bg-white group-hover:text-blue-600 group-hover:border-white flex items-center justify-center shrink-0 transition-colors duration-200">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <h3 className="text-sm sm:text-base font-semibold text-white tracking-tight">
                        {item.name}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-[13px] text-slate-400 leading-relaxed whitespace-normal">
                      {item.focus}
                    </p>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WordPressIndustries;