
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ShieldCheck,
  Zap,
  Database,
  CheckCircle2,
  Server,
  ArrowRight,
} from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const headingFont = {
  fontFamily: '"Playfair Display", Georgia, serif',
};

const hostingFeatures = [
  {
    number: "01",
    icon: Zap,
    label: "SPEED & PERFORMANCE",
    title: "Built for a Faster Website Experience.",
    description:
      "A faster website creates a better experience for your visitors. Our managed hosting approach focuses on efficient storage, server-side caching, resource management, and optimized content delivery to reduce loading delays.",
    technologies: [
      "NVMe SSD Storage",
      "Server-Side Caching",
      "CDN Integration",
    ],
  },
  {
    number: "02",
    icon: ShieldCheck,
    label: "SECURITY & PROTECTION",
    title: "Protect Your Website. Protect Your Business.",
    description:
      "Keep your website better protected through proactive security monitoring, encrypted connections, firewall configurations, and isolated hosting environments where supported. We focus on reducing vulnerabilities without compromising the browsing experience.",
    technologies: [
      "SSL & TLS Encryption",
      "Firewall Protection",
      "Security Monitoring",
    ],
  },
  {
    number: "03",
    icon: Database,
    label: "BACKUP & RECOVERY",
    title: "Stay Prepared for the Unexpected.",
    description:
      "Regular website backups and recovery procedures help protect your business against accidental changes, unsuccessful updates, and unexpected technical issues. We manage your hosting environment with business continuity in mind.",
    technologies: [
      "Automated Backups",
      "Recovery Assistance",
      "Infrastructure Monitoring",
    ],
  },
];

const infrastructureFeatures = [
  "Efficient CPU and RAM resource management",
  "Global content delivery network integration",
  "Staging environments for safer website updates",
  "Ongoing technical assistance and hosting support",
];

const WebHostingDetails = () => {
  const reducedMotion = useReducedMotion();

  const getTransition = (delay = 0) => ({
    duration: reducedMotion ? 0 : 0.65,
    delay: reducedMotion ? 0 : delay,
    ease: smoothEase,
  });

  return (
    <section
      id="web-hosting-details"
      style={{ fontFamily: '"Inter", sans-serif' }}
      className="relative overflow-hidden bg-white py-14 sm:py-16 lg:py-20 border-b border-[#E5E5E5]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-16 items-start">

          {/* LEFT SIDE — INTRODUCTION */}

          <motion.div
            initial={
              reducedMotion ? false : { opacity: 0, x: -25 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={getTransition()}
            className="lg:col-span-5 min-w-0"
          >
            {/* Section Label */}
            <div className="flex items-center gap-3 mb-5">
              <span className="w-9 h-[3px] shrink-0 bg-[#A3F7D2]" />

              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#287A58]">
                ENGINEERED FOR YOUR BUSINESS
              </p>
            </div>

            {/* Main Heading */}
            <h2
              style={headingFont}
              className="text-[36px] sm:text-[46px] lg:text-[50px] xl:text-[56px] font-medium leading-[1.15] tracking-[-0.035em] text-[#151515]"
            >
              The Engineering Behind

              <span className="block mt-1 text-[#287A58]">
                Better Web Hosting.
              </span>
            </h2>

            {/* Introduction */}
            <p className="mt-5 text-[17px] sm:text-[18px] leading-[1.8] text-[#555555]">
              Your website deserves more than just a place to
              live online. It needs a reliable technical
              foundation that supports performance, security,
              and the everyday demands of your business.
            </p>

            <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.8] text-[#666666]">
              We take care of the underlying hosting environment
              so you can focus on your customers, your website,
              and growing your business.
            </p>

            {/* Infrastructure Highlights */}

            <div className="mt-7 pt-6 border-t border-[#E5E5E5]">

              <div className="flex items-center gap-3">
                <Server
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="w-7 h-7 shrink-0 text-[#287A58]"
                />

                <h3
                  style={headingFont}
                  className="text-[25px] sm:text-[28px] font-medium leading-[1.3] text-[#151515]"
                >
                  Your Hosting Essentials.
                </h3>
              </div>

              <ul className="mt-5 space-y-4">
                {infrastructureFeatures.map((feature, index) => (
                  <motion.li
                    key={feature}
                    initial={
                      reducedMotion
                        ? false
                        : { opacity: 0, x: -12 }
                    }
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={getTransition(index * 0.07)}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2
                      aria-hidden="true"
                      strokeWidth={1.8}
                      className="w-5 h-5 mt-0.5 shrink-0 text-[#287A58]"
                    />

                    <span className="text-[15px] sm:text-[16px] leading-[1.7] text-[#444444]">
                      {feature}
                    </span>
                  </motion.li>
                ))}
              </ul>

              <p className="mt-4 text-[13px] leading-relaxed text-[#777777]">
                Infrastructure features may vary by hosting
                configuration and service plan.
              </p>
            </div>

            {/* Contact Button */}

            <motion.a
              href="#contact"
              whileHover={{ y: reducedMotion ? 0 : -3 }}
              whileTap={{ scale: reducedMotion ? 1 : 0.98 }}
              className="group mt-7 inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl bg-[#A3F7D2] hover:bg-[#82E8BC] text-[#151515] text-sm sm:text-base font-semibold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#287A58] focus-visible:ring-offset-4"
            >
              Discuss Your Hosting Needs

              <ArrowRight
                aria-hidden="true"
                strokeWidth={1.8}
                className="w-5 h-5 shrink-0 transition-transform duration-300 motion-safe:group-hover:translate-x-1"
              />
            </motion.a>

          </motion.div>

          {/* RIGHT SIDE — HOSTING TECHNOLOGY */}

          <div className="lg:col-span-7 min-w-0">

            {/* Right Section Header */}

            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E5E5E5]">

              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] text-[#287A58]">
                WHAT POWERS YOUR WEBSITE
              </p>

              <span className="text-[13px] font-medium text-[#777777] tabular-nums">
                01 — 03
              </span>

            </div>

            {/* Three Infrastructure Rows */}

            {hostingFeatures.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <motion.article
                  key={feature.number}
                  initial={
                    reducedMotion
                      ? false
                      : { opacity: 0, x: 25 }
                  }
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={getTransition(index * 0.1)}
                  className="group relative grid grid-cols-[48px_minmax(0,1fr)] sm:grid-cols-[68px_minmax(0,1fr)] gap-4 sm:gap-5 py-6 sm:py-7 border-b border-[#E5E5E5]"
                >

                  {/* Icon Column */}

                  <div className="flex flex-col items-center gap-3">

                    <motion.div
                      whileHover={{
                        scale: reducedMotion ? 1 : 1.06,
                      }}
                      className="w-12 h-12 sm:w-[64px] sm:h-[64px] rounded-2xl flex items-center justify-center bg-[#E9FBF3] group-hover:bg-[#A3F7D2] transition-colors duration-300"
                    >
                      <Icon
                        aria-hidden="true"
                        strokeWidth={1.5}
                        className="w-6 h-6 sm:w-8 sm:h-8 text-[#287A58]"
                      />
                    </motion.div>

                    <span
                      style={headingFont}
                      className="text-[21px] sm:text-[24px] font-medium text-[#287A58] tabular-nums"
                    >
                      {feature.number}
                    </span>

                  </div>

                  {/* Technical Content */}

                  <div className="min-w-0">

                    <p className="text-[11px] sm:text-xs font-semibold tracking-[0.12em] text-[#287A58]">
                      {feature.label}
                    </p>

                    <h3
                      style={headingFont}
                      className="mt-2 text-[24px] sm:text-[28px] xl:text-[30px] font-medium leading-[1.3] tracking-tight text-[#151515] transition-colors duration-300 group-hover:text-[#287A58]"
                    >
                      {feature.title}
                    </h3>

                    <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.8] text-[#666666]">
                      {feature.description}
                    </p>

                    {/* Relevant Technologies — No Extra Boxes */}

                    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">

                      {feature.technologies.map((technology) => (
                        <div
                          key={technology}
                          className="flex items-center gap-2"
                        >
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 shrink-0 rounded-full bg-[#65C99F]"
                          />

                          <span className="text-[12px] sm:text-[13px] font-medium leading-relaxed text-[#287A58]">
                            {technology}
                          </span>
                        </div>
                      ))}

                    </div>

                  </div>

                  {/* Smooth Hover Underline */}

                  <span
                    aria-hidden="true"
                    className="absolute bottom-[-1px] left-0 w-full h-[2px] bg-[#A3F7D2] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 motion-reduce:transition-none"
                  />

                </motion.article>
              );
            })}

          </div>

        </div>

      </div>
    </section>
  );
};

export default WebHostingDetails;
