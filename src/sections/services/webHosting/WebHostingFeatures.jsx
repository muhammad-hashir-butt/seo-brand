
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Server,
  ShieldCheck,
  Zap,
  RefreshCw,
  Headphones,
  HardDrive,
  Network,
} from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const headingFont = {
  fontFamily: '"Playfair Display", Georgia, serif',
};

const branches = [
  {
    id: "01",
    title: "Performance & Reliability",
    features: [
      {
        icon: Zap,
        title: "NVMe SSD Storage",
        description:
          "High-speed storage designed to improve data retrieval, website responsiveness, and overall loading performance.",
      },
      {
        icon: Server,
        title: "Reliable Hosting Infrastructure",
        description:
          "Proactive infrastructure monitoring and efficient resource management to support website availability.",
      },
    ],
  },
  {
    id: "02",
    title: "Security & Data Protection",
    features: [
      {
        icon: ShieldCheck,
        title: "Advanced Firewall Protection",
        description:
          "Proactive security measures that help protect your website against malicious traffic and common online threats.",
      },
      {
        icon: RefreshCw,
        title: "Automated Website Backups",
        description:
          "Scheduled file and database backups with recovery assistance to help protect your valuable business data.",
      },
    ],
  },
  {
    id: "03",
    title: "Support & Migration",
    features: [
      {
        icon: Headphones,
        title: "Expert Technical Support",
        description:
          "Professional hosting assistance to help resolve technical issues and maintain your website environment.",
      },
      {
        icon: HardDrive,
        title: "Seamless Website Migration",
        description:
          "Carefully managed website transfers with testing and configuration to minimize disruption to your business.",
      },
    ],
  },
];

const WebHostingFeatures = () => {
  const reducedMotion = useReducedMotion();

  const getTransition = (delay = 0, duration = 0.65) => ({
    duration: reducedMotion ? 0 : duration,
    delay: reducedMotion ? 0 : delay,
    ease: smoothEase,
  });

  return (
    <section
      id="web-hosting-features"
      style={{ fontFamily: '"Inter", sans-serif' }}
      className="relative overflow-hidden bg-white py-14 sm:py-16 lg:py-20 border-b border-[#E5E5E5]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* SECTION HEADER */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={getTransition()}
          className="mx-auto max-w-[850px] text-center"
        >
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-[3px] w-9 shrink-0 bg-[#A3F7D2]" />

            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#287A58]">
              OUR HOSTING INFRASTRUCTURE
            </p>

            <span className="h-[3px] w-9 shrink-0 bg-[#A3F7D2]" />
          </div>

          <h2
            style={headingFont}
            className="text-[36px] sm:text-[46px] lg:text-[54px] font-medium leading-[1.15] tracking-[-0.035em] text-[#151515]"
          >
            Everything Your Website Needs.

            <span className="mt-1 block text-[#287A58]">
              Connected by Design.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-[740px] text-[16px] sm:text-[17px] lg:text-[18px] leading-[1.8] text-[#666666]">
            Our managed hosting environment brings together
            performance, security, data protection, and technical
            support to create a reliable foundation for your
            business website.
          </p>
        </motion.div>

        {/* CENTRAL HOSTING CORE */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={getTransition(0.1)}
          className="relative mt-9 sm:mt-11 flex flex-col items-center"
        >
          <div className="flex h-[82px] w-[82px] sm:h-[92px] sm:w-[92px] items-center justify-center rounded-full bg-[#A3F7D2]">

            <Network
              aria-hidden="true"
              strokeWidth={1.4}
              className="h-10 w-10 sm:h-12 sm:w-12 text-[#287A58]"
            />

          </div>

          <h3
            style={headingFont}
            className="mt-4 text-[28px] sm:text-[34px] font-medium leading-[1.3] text-[#151515]"
          >
            Managed Hosting Core
          </h3>

          <p className="mt-2 text-center text-[14px] sm:text-[15px] text-[#666666]">
            One connected infrastructure. Three essential layers.
          </p>

          {/* ROOT CONNECTOR */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: reducedMotion ? 1 : 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={getTransition(0.2, 0.6)}
            className="mt-5 hidden h-8 w-px origin-top bg-[#8DD3B3] lg:block"
          />

        </motion.div>

        {/* INFRASTRUCTURE TREE */}
        <div className="relative mt-8 lg:mt-0">

          {/* HORIZONTAL BRANCH CONNECTOR */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: reducedMotion ? 1 : 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={getTransition(0.35, 0.8)}
            className="absolute left-[16.6667%] right-[16.6667%] top-0 hidden h-px origin-center bg-[#8DD3B3] lg:block"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 items-stretch gap-y-8">

            {branches.map((branch, branchIndex) => (
              <motion.article
                key={branch.id}
                initial={
                  reducedMotion
                    ? false
                    : { opacity: 0, y: 20 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={getTransition(branchIndex * 0.12)}
                className="relative min-w-0 flex flex-col"
              >

                {/* VERTICAL BRANCH CONNECTOR */}
                <div
                  aria-hidden="true"
                  className="hidden lg:flex flex-col items-center"
                >
                  <div className="h-8 w-px bg-[#8DD3B3]" />

                  <div className="h-3 w-3 rounded-full border-[3px] border-[#A3F7D2] bg-[#287A58]" />
                </div>

                {/* BRANCH CONTENT */}
                <div
                  className={`flex-1 min-w-0 lg:mt-5 lg:px-6 xl:px-8 ${
                    branchIndex !== 0
                      ? "lg:border-l lg:border-[#E5E5E5]"
                      : ""
                  }`}
                >

                  {/* BRANCH HEADING */}
                  <div className="flex items-center gap-3 border-b border-[#E5E5E5] pb-4">

                    <span
                      style={headingFont}
                      className="shrink-0 text-[25px] font-medium tabular-nums text-[#287A58]"
                    >
                      {branch.id}
                    </span>

                    <h3
                      style={headingFont}
                      className="text-[23px] sm:text-[26px] lg:text-[24px] xl:text-[27px] font-medium leading-[1.3] tracking-tight text-[#151515] lg:min-h-[2.6em] flex items-center"
                    >
                      {branch.title}
                    </h3>

                  </div>

                  {/* BRANCH FEATURES */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-x-6">

                    {branch.features.map((feature) => {
                      const Icon = feature.icon;

                      return (
                        <div
                          key={feature.title}
                          className="group relative flex items-start gap-4 py-6 border-b border-[#E5E5E5]"
                        >

                          {/* FEATURE ICON */}
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E9FBF3] transition-colors duration-300 group-hover:bg-[#A3F7D2]">

                            <Icon
                              aria-hidden="true"
                              strokeWidth={1.6}
                              className="h-6 w-6 text-[#287A58] transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5"
                            />

                          </div>

                          {/* FEATURE INFORMATION */}
                          <div className="min-w-0 flex-1">

                            <h4
                              style={headingFont}
                              className="text-[22px] sm:text-[23px] font-medium leading-[1.3] tracking-tight text-[#151515] transition-colors duration-300 group-hover:text-[#287A58]"
                            >
                              {feature.title}
                            </h4>

                            <p className="mt-2 text-[15px] sm:text-[16px] leading-[1.75] text-[#666666]">
                              {feature.description}
                            </p>

                          </div>

                          {/* HOVER ACCENT LINE */}
                          <span
                            aria-hidden="true"
                            className="absolute bottom-[-1px] left-0 h-[2px] w-full origin-left scale-x-0 bg-[#A3F7D2] transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none"
                          />

                        </div>
                      );
                    })}

                  </div>
                </div>

              </motion.article>
            ))}

          </div>
        </div>

        {/* BOTTOM INFRASTRUCTURE SUMMARY */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={getTransition()}
          className="mt-8 sm:mt-10 text-center"
        >
          <p
            style={headingFont}
            className="text-[22px] sm:text-[26px] font-medium leading-relaxed text-[#287A58]"
          >
            Better Performance. Stronger Protection. Reliable Support.
          </p>

          <p className="mt-3 text-[13px] leading-relaxed text-[#777777]">
            Infrastructure specifications and features may vary
            depending on your hosting plan.
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default WebHostingFeatures;
