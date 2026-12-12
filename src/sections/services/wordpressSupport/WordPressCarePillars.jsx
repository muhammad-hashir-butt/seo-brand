
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  RefreshCw,
  CloudUpload,
  ShieldAlert,
  Wrench,
  Check,
} from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const carePillars = [
  {
    number: "01",
    title: "WordPress Updates",
    description:
      "Keep WordPress core, themes, and plugins current while testing compatibility before any live push.",
    points: ["Staging compatibility checks", "Zero broken layouts"],
    icon: RefreshCw,
    enterX: -45,
    staggerOffset: false,
  },
  {
    number: "02",
    title: "Website Backups",
    description:
      "Maintain encrypted off-site copies of your database, media, and settings for reliable recovery whenever needed.",
    points: ["Automated daily snapshots", "Fast website restoration"],
    icon: CloudUpload,
    enterX: -20,
    staggerOffset: true,
  },
  {
    number: "03",
    title: "Security Monitoring",
    description:
      "Monitor vulnerabilities, malware, and suspicious login attempts to help keep your website and business protected.",
    points: ["Uptime and threat alerts", "Firewall protection"],
    icon: ShieldAlert,
    enterX: 20,
    staggerOffset: false,
  },
  {
    number: "04",
    title: "Technical Support",
    description:
      "Get assistance with plugin errors, broken features, content updates, and redirect issues that can affect website performance and SEO.",
    points: ["Developer assistance", "Broken URL and 404 fixes"],
    icon: Wrench,
    enterX: 45,
    staggerOffset: true,
  },
];

const WordPressCarePillars = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="wp-details"
      style={{
        paddingTop: "92px",
        paddingBottom: "96px",
      }}
      className="relative overflow-hidden bg-white border-b border-[#e5e5e5]"
    >

      {/* SUBTLE MINT BACKGROUND EFFECT */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-[480px] h-[480px] rounded-full bg-[#A3F7D2]/15 blur-[120px] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* SECTION INTRODUCTION */}
        <div className="mb-12 lg:mb-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">

          {/* LEFT HEADING */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: smoothEase }}
            className="lg:col-span-7"
          >

            <div className="flex items-center gap-3 mb-5">

              <span className="w-9 h-[3px] bg-[#A3F7D2]" />

              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#287A58]">
                OUR WORDPRESS SUPPORT SERVICES
              </p>

            </div>

            <h2 className="font-serif text-[39px] sm:text-[49px] lg:text-[58px] font-medium leading-[1.12] tracking-[-0.035em] text-[#151515]">

              Keep Your WordPress Website

              <span className="block mt-2 text-[#287A58]">
                Healthy & Up to Date
              </span>

            </h2>

          </motion.div>

          {/* RIGHT DESCRIPTION */}
          <motion.p
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.7,
              delay: 0.1,
              ease: smoothEase,
            }}
            className="lg:col-span-5 text-[17px] sm:text-[18px] text-[#555555] leading-[1.85]"
          >
            Regular website care keeps your pages, media, and SEO
            structure working reliably. We handle essential updates,
            backups, security monitoring, and technical fixes so your
            team can spend more time focusing on business growth.
          </motion.p>

        </div>

        {/* FOUR INTERACTIVE SERVICE CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 items-start">

          {carePillars.map((item, idx) => {
            const IconComponent = item.icon;
            const isActive = idx === activeIndex;

            return (
              <motion.article
                key={item.number}
                initial={{
                  opacity: 0,
                  x: item.enterX,
                  y: 15,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.2,
                }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.08,
                  ease: smoothEase,
                }}
                whileHover={{
                  y: -6,
                }}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                tabIndex={0}
                style={{
                  padding: "28px",
                  marginTop: item.staggerOffset ? "24px" : "0px",
                }}
                className={`
                  relative rounded-2xl
                  border cursor-pointer overflow-hidden
                  transition-all duration-300
                  shadow-[0_8px_28px_rgba(0,0,0,0.045)]
                  hover:shadow-[0_16px_35px_rgba(0,0,0,0.08)]
                  focus:outline-none focus:ring-2 focus:ring-[#A3F7D2]
                  ${
                    isActive
                      ? "bg-[#F2FCF7] border-[#A3F7D2]"
                      : "bg-white border-[#E5E5E5] hover:border-[#A3F7D2]"
                  }
                `}
              >

                {/* TOP ICON AND NUMBER */}
                <div className="flex items-start justify-between mb-7">

                  <div
                    className={`
                      w-14 h-14 rounded-xl
                      flex items-center justify-center
                      transition-all duration-300
                      ${
                        isActive
                          ? "bg-[#A3F7D2] text-[#151515]"
                          : "bg-[#F0FAF5] text-[#287A58] group-hover:bg-[#A3F7D2]"
                      }
                    `}
                  >

                    <IconComponent
                      className="w-6 h-6 transition-transform duration-300"
                      strokeWidth={1.8}
                    />

                  </div>

                  <span
                    className={`
                      text-[27px] font-bold tracking-tight
                      transition-colors duration-300
                      ${
                        isActive
                          ? "text-[#287A58]"
                          : "text-[#D8E4DE]"
                      }
                    `}
                  >
                    {item.number}
                  </span>

                </div>

                {/* SERVICE TITLE */}
                <h3 className="text-[21px] sm:text-[22px] font-semibold text-[#151515] tracking-tight leading-snug mb-3">
                  {item.title}
                </h3>

                {/* SERVICE DESCRIPTION */}
                <p className="text-[15px] sm:text-[16px] text-[#666666] leading-[1.8] mb-7">
                  {item.description}
                </p>

                {/* DIVIDER AND CHECKPOINTS */}
                <div className="pt-5 border-t border-[#E2ECE6] space-y-4">

                  {item.points.map((point) => (

                    <div
                      key={point}
                      className="flex items-start gap-3 text-[14px] sm:text-[15px] font-medium text-[#444444]"
                    >

                      <span className="w-5 h-5 rounded-full bg-[#A3F7D2]/60 flex items-center justify-center shrink-0 mt-0.5">

                        <Check
                          className="w-3.5 h-3.5 text-[#287A58]"
                          strokeWidth={2.5}
                        />

                      </span>

                      <span>{point}</span>

                    </div>

                  ))}

                </div>

                {/* MINT BOTTOM ACCENT */}
                <div
                  className={`
                    absolute bottom-0 left-0 h-[3px]
                    bg-[#A3F7D2]
                    transition-all duration-500
                    ${isActive ? "w-full" : "w-0"}
                  `}
                />

              </motion.article>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default WordPressCarePillars;
