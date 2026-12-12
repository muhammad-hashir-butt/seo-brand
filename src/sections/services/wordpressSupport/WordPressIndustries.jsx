
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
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
    focus:
      "Technical maintenance, staging workflows, website speed, and Core Web Vitals optimization.",
    icon: Cpu,
  },
  {
    name: "eCommerce Stores",
    focus:
      "WooCommerce maintenance, secure updates, checkout reliability, and product page performance.",
    icon: ShoppingBag,
  },
  {
    name: "Healthcare & Clinics",
    focus:
      "Secure website backups, reliable appointment forms, and consistent website maintenance.",
    icon: HeartPulse,
  },
  {
    name: "Law Firms & Legal",
    focus:
      "Website security, technical maintenance, and reliable service pages for legal practices.",
    icon: Scale,
  },
  {
    name: "Real Estate Agencies",
    focus:
      "Property listing maintenance, IDX/MLS integration support, and media optimization.",
    icon: Building2,
  },
  {
    name: "Home Services",
    focus:
      "Reliable contact forms, location pages, website speed, and local SEO maintenance.",
    icon: Wrench,
  },
  {
    name: "Finance & Accounting",
    focus:
      "Security updates, protected backups, plugin compatibility, and technical website support.",
    icon: Landmark,
  },
  {
    name: "B2B & Enterprise",
    focus:
      "Multi-site WordPress maintenance, technical SEO, performance monitoring, and priority support.",
    icon: Briefcase,
  },
];

const WordPressIndustries = () => {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="industries"
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28 border-b border-[#e5e5e5]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* SECTION INTRODUCTION */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: smoothEase }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-end"
        >
          {/* LEFT HEADING */}
          <div className="lg:col-span-7">

            <div className="flex items-center gap-3 mb-5">
              <span className="w-9 h-[3px] bg-[#A3F7D2]" />

              <p className="text-sm font-bold uppercase tracking-[0.17em] text-[#287A58]">
                INDUSTRIES WE SERVE
              </p>
            </div>

            <h2 className="font-serif text-[39px] sm:text-[49px] lg:text-[58px] font-medium text-[#151515] leading-[1.12] tracking-[-0.035em]">
              WordPress Support
              <span className="block mt-2 text-[#287A58]">
                Built Around Your Industry.
              </span>
            </h2>

          </div>

          {/* RIGHT DESCRIPTION */}
          <div className="lg:col-span-5">

            <p className="text-[17px] sm:text-[18px] text-[#555555] leading-[1.85]">
              Every industry has different website requirements. From
              online stores and healthcare practices to professional
              services and growing enterprises, we tailor WordPress
              maintenance to the way your business operates.
            </p>

            <p className="mt-3 text-[15px] sm:text-[16px] text-[#777777] leading-[1.8]">
              Our focus is simple: keep your website secure, updated,
              technically healthy, and ready to support your business
              as it grows.
            </p>

          </div>
        </motion.div>

        {/* INDUSTRY SLIDER */}
        <div className="mt-14 lg:mt-16">

          {/* SLIDER TOP LABEL */}
          <div className="flex items-center justify-between gap-4 mb-6">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#555555]">
              INDUSTRIES & THEIR SEO NEEDS
            </p>

            <span className="hidden sm:block text-sm text-[#888888]">
              Explore the industries we support
            </span>
          </div>

          {/* SLIDER TRACK */}
          <div
            className="relative overflow-hidden"
            style={{
              maskImage:
                "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)",
            }}
          >

            <motion.div
              animate={
                reducedMotion
                  ? { x: 0 }
                  : { x: ["0%", "-50%"] }
              }
              transition={{
                duration: 38,
                ease: "linear",
                repeat: reducedMotion ? 0 : Infinity,
              }}
              className="flex w-max gap-5 py-3"
            >

              {[...industries, ...industries].map((item, idx) => {
                const IconComponent = item.icon;

                return (
                  <motion.article
                    key={`${item.name}-${idx}`}
                    whileHover={{
                      y: -7,
                      transition: { duration: 0.25 },
                    }}
                    className="group relative flex flex-col flex-shrink-0 w-[285px] sm:w-[320px] min-h-[245px] p-6 sm:p-7 rounded-2xl bg-white border border-[#e5e5e5] hover:border-[#A3F7D2] hover:shadow-[0_16px_40px_rgba(0,0,0,0.07)] transition-all duration-300"
                  >

                    {/* CARD TOP */}
                    <div className="flex items-center justify-between mb-7">

                      <div className="w-12 h-12 rounded-xl bg-[#E9FBF3] border border-[#D4F5E5] flex items-center justify-center text-[#287A58] group-hover:bg-[#A3F7D2] group-hover:border-[#A3F7D2] transition-colors duration-300">

                        <IconComponent className="w-6 h-6" strokeWidth={1.8} />

                      </div>

                      <span className="text-3xl font-serif font-medium text-[#DCEFE5] group-hover:text-[#A3F7D2] transition-colors duration-300">
                        {String((idx % industries.length) + 1).padStart(2, "0")}
                      </span>

                    </div>

                    {/* CARD CONTENT */}
                    <div className="mt-auto">

                      <h3 className="text-[20px] sm:text-[22px] font-semibold text-[#151515] leading-snug tracking-tight">
                        {item.name}
                      </h3>

                      <p className="mt-3 text-[15px] sm:text-[16px] text-[#666666] leading-[1.75]">
                        {item.focus}
                      </p>

                    </div>

                    {/* BOTTOM ACCENT */}
                    <div className="absolute bottom-0 left-6 right-6 h-[2px] bg-[#A3F7D2] scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300" />

                  </motion.article>
                );
              })}

            </motion.div>

          </div>
        </div>

        {/* BOTTOM SUPPORTING MESSAGE */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: smoothEase }}
          className="mt-12 lg:mt-14 pt-7 border-t border-[#e5e5e5] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >

          <p className="text-[17px] sm:text-[19px] font-medium text-[#333333]">
            Whatever your industry, your website deserves reliable care.
          </p>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#287A58] hover:text-[#151515] transition-colors group"
          >
            Discuss Your Website Needs

            <span className="text-lg transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </a>

        </motion.div>

      </div>
    </section>
  );
};

export default WordPressIndustries;
