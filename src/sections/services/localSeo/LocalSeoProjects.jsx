import React from "react";
import { motion } from "framer-motion";

const smoothEase = [0.22, 1, 0.36, 1];

const localCases = [
  {
    client: "ClearPath Dental Care",
    niche: "Dental Clinic · Multi-Location",
    summary:
      "Rebuilt Google Business Profiles, cleaned 60+ local citations, and launched city-specific treatment pages to dominate nearby family dental searches.",
    image:
      "https://images.pexels.com/photos/3845810/pexels-photo-3845810.jpeg?auto=compress&cs=tinysrgb&w=900",
    statOneLabel: "Monthly Calls",
    statOneValue: "+215%",
    statTwoLabel: "Map Actions",
    statTwoValue: "+180%",
    initial: { opacity: 0, x: -65, y: 0 },
  },
  {
    client: "Atlas HVAC & Plumbing",
    niche: "Home Services · Regional",
    summary:
      "Deployed automated five-star review requests and localized service-area landing hubs so urgent homeowners call Atlas first.",
    image:
      "https://images.pexels.com/photos/8961065/pexels-photo-8961065.jpeg?auto=compress&cs=tinysrgb&w=900",
    statOneLabel: "Inbound Calls",
    statOneValue: "320+/mo",
    statTwoLabel: "Service Areas",
    statTwoValue: "12 Cities",
    initial: { opacity: 0, x: 0, y: 50 },
  },
  {
    client: "Kowalski Family Law",
    niche: "Law Firm · Local Search",
    summary:
      "Optimized attorney practice pages with LocalBusiness schema, Q&A updates, and authoritative local directory links.",
    image:
      "https://images.pexels.com/photos/5668858/pexels-photo-5668858.jpeg?auto=compress&cs=tinysrgb&w=900",
    statOneLabel: "Consultations",
    statOneValue: "+185%",
    statTwoLabel: "Top-3 Terms",
    statTwoValue: "22 Keywords",
    initial: { opacity: 0, x: 65, y: 0 },
  },
];

const LocalSeoProjects = () => {
  return (
    <section
      style={{ paddingTop: "92px", paddingBottom: "96px" }}
      className="relative overflow-hidden bg-[#02040A] border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Top Split Header */}
        <div
          style={{ marginBottom: "52px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end"
        >
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: smoothEase }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5285F5]">
              FEATURED LOCAL PROJECTS
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[46px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#F5F7FA]">
              Explore Local SEO Projects Built for{" "}
              <span className="text-[#5285F5]">Business Growth</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease: smoothEase }}
            className="text-[15px] sm:text-[16px] font-normal text-[#A5ADBC] leading-[1.72]"
          >
            See how our Local SEO campaigns lift map pack visibility, capture
            nearby customer searches, and turn local clicks into booked calls
            and visits.
          </motion.p>
        </div>

        {/* 3-Column Local Case Study Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {localCases.map((item, idx) => (
            <motion.div
              key={item.client}
              initial={item.initial}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.7,
                delay: idx * 0.1,
                ease: smoothEase,
              }}
              whileHover={{ y: -6 }}
              className="group relative rounded-2xl bg-[#070B16] border border-white/12 hover:border-blue-500/50 overflow-hidden flex flex-col justify-between transition-colors duration-250"
            >
              <div>
                {/* Clean Local Business Photo Header */}
                <div
                  style={{ height: "215px" }}
                  className="relative w-full overflow-hidden bg-[#0B1224]"
                >
                  <motion.img
                    initial={{ scale: 1.08 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.85,
                      delay: idx * 0.1,
                      ease: smoothEase,
                    }}
                    src={item.image}
                    alt={item.client}
                    referrerPolicy="no-referrer"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                    className="transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#070B16] via-transparent to-transparent"
                  />
                </div>

                {/* Card Body */}
                <div style={{ padding: "24px" }} className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5285F5]">
                    {item.niche}
                  </p>
                  <h3 className="text-xl font-semibold text-white tracking-tight">
                    {item.client}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </div>

              {/* Bottom 2-Stat Split */}
              <div
                style={{ padding: "18px 24px 22px 24px" }}
                className="border-t border-white/10 grid grid-cols-2 gap-4 bg-[#050811]"
              >
                <div>
                  <div className="text-lg font-bold text-white tracking-tight">
                    {item.statOneValue}
                  </div>
                  <p className="text-[11px] text-slate-400">
                    {item.statOneLabel}
                  </p>
                </div>
                <div className="border-l border-white/10 pl-4">
                  <div className="text-lg font-bold text-blue-400 tracking-tight">
                    {item.statTwoValue}
                  </div>
                  <p className="text-[11px] text-slate-400">
                    {item.statTwoLabel}
                  </p>
                </div>
              </div>

              {/* Bottom Sweeping Blue Accent Line */}
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LocalSeoProjects;