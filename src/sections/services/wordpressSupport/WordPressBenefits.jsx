
import React from "react";
import { motion } from "framer-motion";
import {
  Laptop,
  Clock,
  ShieldCheck,
  Headphones,
  ArrowRight,
} from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const benefits = [
  {
    title: "Stay Up to Date",
    description:
      "Keep your WordPress core, plugins, and themes updated so every feature continues working smoothly and your website remains compatible with the latest improvements.",
    icon: Laptop,
    railStyle: "bg-[#A3F7D2] text-[#151515]",
  },
  {
    title: "Reduce Downtime",
    description:
      "Identify technical issues and plugin conflicts early to minimize interruptions, maintain customer access, and protect your website's search performance.",
    icon: Clock,
    railStyle: "bg-[#EAFBF3] text-[#287A58]",
  },
  {
    title: "Protect Your Website",
    description:
      "Combine regular backups, security checks, and ongoing monitoring to safeguard your website content, business information, and customer trust.",
    icon: ShieldCheck,
    railStyle: "bg-[#A3F7D2] text-[#151515]",
  },
  {
    title: "Get Help When Needed",
    description:
      "Get technical assistance from WordPress specialists who can investigate errors, resolve website issues, adjust layouts, and help your website evolve.",
    icon: Headphones,
    railStyle: "bg-[#EAFBF3] text-[#287A58]",
  },
];

const WordPressBenefits = () => {
  return (
    <section
      style={{
        paddingTop: "92px",
        paddingBottom: "96px",
      }}
      className="relative overflow-hidden bg-white border-b border-[#e5e5e5]"
    >

      {/* SUBTLE BACKGROUND EFFECTS */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-[420px] h-[420px] rounded-full bg-[#A3F7D2]/15 blur-[110px] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* LEFT COLUMN: BENEFIT ROWS */}
          <div className="w-full space-y-4">

            {benefits.map((item, idx) => {
              const IconComponent = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{
                    opacity: 0,
                    x: -45,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.25,
                  }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.09,
                    ease: smoothEase,
                  }}
                  whileHover={{
                    x: 5,
                  }}
                  className="
                    group flex w-full items-stretch
                    rounded-2xl
                    bg-white
                    border border-[#e5e5e5]
                    hover:border-[#A3F7D2]
                    hover:bg-[#FAFFFC]
                    overflow-hidden
                    transition-all duration-300
                    shadow-[0_5px_20px_rgba(0,0,0,0.035)]
                    hover:shadow-[0_10px_30px_rgba(163,247,210,0.18)]
                  "
                >

                  {/* ICON RAIL */}
                  <div
                    className={`
                      w-[72px] sm:w-[84px]
                      min-w-[72px] sm:min-w-[84px]
                      shrink-0
                      flex items-center justify-center
                      ${item.railStyle}
                    `}
                  >
                    <IconComponent
                      className="w-7 h-7 sm:w-8 sm:h-8 transition-transform duration-300 group-hover:scale-110"
                      strokeWidth={1.8}
                    />
                  </div>

                  {/* BENEFIT CONTENT */}
                  <div className="flex-1 min-w-0 px-5 sm:px-7 py-6 sm:py-7">

                    <h3 className="text-[19px] sm:text-[21px] lg:text-[22px] font-semibold text-[#151515] tracking-tight">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-[15px] sm:text-[16px] text-[#666666] leading-[1.8]">
                      {item.description}
                    </p>

                  </div>

                </motion.div>
              );
            })}

          </div>

          {/* RIGHT COLUMN: EDITORIAL CONTENT */}
          <motion.div
            initial={{
              opacity: 0,
              x: 45,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.3,
            }}
            transition={{
              duration: 0.7,
              ease: smoothEase,
            }}
            className="w-full space-y-6"
          >

            {/* SECTION LABEL */}
            <div className="flex items-center gap-3">

              <span className="w-9 h-[3px] bg-[#A3F7D2]" />

              <p className="text-sm font-bold uppercase tracking-[0.17em] text-[#287A58]">
                KEY BENEFITS
              </p>

            </div>

            {/* MAIN HEADING */}
            <h2 className="font-serif text-[39px] sm:text-[48px] lg:text-[56px] font-medium leading-[1.12] tracking-[-0.035em] text-[#151515]">

              Less Website Stress.

              <span className="block mt-2 text-[#287A58]">
                More Time for Your Business.
              </span>

            </h2>

            {/* DESCRIPTION */}
            <p className="text-[17px] sm:text-[18px] lg:text-[19px] font-normal text-[#555555] max-w-xl leading-[1.85]">
              Managing a WordPress website takes time, attention, and
              technical knowledge. Our ongoing maintenance services
              take care of essential website tasks, from security
              updates and backups to performance monitoring and
              technical support.
            </p>

            <p className="text-[16px] sm:text-[17px] text-[#666666] max-w-xl leading-[1.8]">
              Instead of worrying about unexpected errors or outdated
              plugins, you can focus on your customers, daily operations,
              and growing your business while we help keep your website
              running reliably.
            </p>

            {/* CTA BUTTON */}
            <div className="pt-3">

              <a
                href="#contact"
                className="
                  inline-flex items-center justify-center gap-3
                  px-7 py-4
                  rounded-lg
                  bg-[#A3F7D2]
                  hover:bg-[#82E8BC]
                  text-[#151515]
                  text-sm sm:text-base
                  font-semibold
                  uppercase tracking-wide
                  transition-all duration-300
                  group
                "
              >

                <span>Get Reliable WordPress Care</span>

                <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />

              </a>

            </div>

            {/* SUPPORTING TRUST LINE */}
            <div className="flex items-center gap-3 pt-3">

              <ShieldCheck className="w-5 h-5 text-[#287A58]" />

              <span className="text-sm sm:text-base text-[#666666] font-medium">
                Reliable Maintenance. Better Website Performance.
              </span>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default WordPressBenefits;
