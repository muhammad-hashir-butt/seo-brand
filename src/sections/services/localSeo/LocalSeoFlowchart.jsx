import React, { useState } from "react";
import { motion } from "framer-motion";
import { Search, MapPin, FileCheck2, Star, PhoneCall } from "lucide-react";

const smoothEase = [0.22, 1, 0.36, 1];

const localDrivers = [
  {
    id: 0,
    step: "01",
    title: "Google Business Profile",
    description:
      "Optimize categories, service lists, geo-tagged photos, posts, and Q&A so Google trusts your listing.",
    icon: MapPin,
    xPos: 165,
  },
  {
    id: 1,
    step: "02",
    title: "Citations & City Pages",
    description:
      "Keep Name, Address & Phone consistent across directories while building dedicated local landing pages.",
    icon: FileCheck2,
    xPos: 500,
  },
  {
    id: 2,
    step: "03",
    title: "Five-Star Review Growth",
    description:
      "Generate steady authentic reviews from happy customers that lift map rankings and win buyer trust.",
    icon: Star,
    xPos: 835,
  },
];

const LocalSeoFlowchart = () => {
  const [activeNode, setActiveNode] = useState(0);

  return (
    <section
      style={{ paddingTop: "92px", paddingBottom: "96px" }}
      className="relative overflow-hidden bg-[#02040A] border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: smoothEase }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5285F5]">
            LOCAL SEO FLOWCHART
          </p>

          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[46px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#F5F7FA]">
            How <span className="text-[#5285F5]">Nearby Searches</span> Turn{" "}
            <br className="hidden sm:block" />
            Into Booked Calls
          </h2>

          <p className="mt-4 text-[14.5px] sm:text-[16px] font-normal text-[#A5ADBC] leading-[1.72]">
            Local SEO works as one connected pipeline—aligning your Google
            profile, local citations, and customer reviews to win the top three
            Map Pack spots.
          </p>
        </motion.div>

        {/* INTERACTIVE FLOWCHART DIAGRAM */}
        <div style={{ marginTop: "56px" }} className="max-w-5xl mx-auto">
          {/* LEVEL 1: Top Trigger Node */}
          <motion.div
            initial={{ opacity: 0, y: -18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: smoothEase }}
            className="max-w-md mx-auto rounded-2xl bg-[#070D1D] border border-blue-500/50 shadow-[0_12px_35px_rgba(37,99,235,0.18)] text-center"
            style={{ padding: "22px 26px" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600/20 text-blue-400 text-[11px] font-semibold uppercase tracking-wider mb-2">
              <Search className="w-3.5 h-3.5" />
              <span>Step 1 · Buyer Intent</span>
            </div>
            <h3 className="text-lg font-semibold text-white">
              Local Customer Searches on Google & Maps
            </h3>
            <p className="mt-1 text-xs text-slate-400">
              “Best service near me” · “Top rated provider in my city”
            </p>
          </motion.div>

          {/* TOP BRANCHING SVG CONNECTORS (Desktop) */}
          <div className="hidden lg:block relative h-20 w-full">
            <svg
              viewBox="0 0 1000 80"
              className="w-full h-full"
              preserveAspectRatio="none"
            >
              {localDrivers.map((node, idx) => {
                const isSelected = activeNode === idx;
                const d = `M 500 0 L 500 36 L ${node.xPos} 36 L ${node.xPos} 80`;
                return (
                  <g key={node.id}>
                    <motion.path
                      d={d}
                      fill="none"
                      stroke={
                        isSelected ? "#3B82F6" : "rgba(255,255,255,0.16)"
                      }
                      strokeWidth={isSelected ? "2.4" : "1.5"}
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.75, ease: smoothEase }}
                    />
                    {isSelected && (
                      <motion.path
                        d={d}
                        fill="none"
                        stroke="#93C5FD"
                        strokeWidth="2.8"
                        strokeDasharray="18 220"
                        initial={{ strokeDashoffset: 18 }}
                        animate={{ strokeDashoffset: -240 }}
                        transition={{
                          duration: 1.6,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      />
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Mobile Vertical Arrow Divider */}
          <div className="lg:hidden flex justify-center py-3">
            <span className="w-[2px] h-8 bg-blue-500/50" />
          </div>

          {/* LEVEL 2: 3 Core Local SEO Pillar Nodes */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {localDrivers.map((node, idx) => {
              const IconComponent = node.icon;
              const isSelected = activeNode === idx;

              return (
                <motion.div
                  key={node.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.1,
                    ease: smoothEase,
                  }}
                  whileHover={{ y: -4 }}
                  onMouseEnter={() => setActiveNode(idx)}
                  onClick={() => setActiveNode(idx)}
                  style={{ padding: "26px" }}
                  className={`rounded-2xl border cursor-pointer transition-colors duration-250 ${
                    isSelected
                      ? "bg-[#0A1633] border-blue-500 shadow-[0_14px_40px_rgba(37,99,235,0.22)]"
                      : "bg-[#060A15] border-white/12 hover:border-blue-500/45"
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                        isSelected
                          ? "bg-blue-600 text-white"
                          : "bg-white/5 border border-white/10 text-blue-400"
                      }`}
                    >
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span
                      className={`text-xs font-bold tracking-widest ${
                        isSelected ? "text-blue-400" : "text-slate-500"
                      }`}
                    >
                      {node.step}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-white tracking-tight">
                    {node.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {node.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* BOTTOM CONVERGING SVG CONNECTORS (Desktop) */}
          <div className="hidden lg:block relative h-20 w-full">
            <svg
              viewBox="0 0 1000 80"
              className="w-full h-full"
              preserveAspectRatio="none"
            >
              {localDrivers.map((node, idx) => {
                const isSelected = activeNode === idx;
                const d = `M ${node.xPos} 0 L ${node.xPos} 44 L 500 44 L 500 80`;
                return (
                  <g key={node.id}>
                    <motion.path
                      d={d}
                      fill="none"
                      stroke={
                        isSelected ? "#3B82F6" : "rgba(255,255,255,0.16)"
                      }
                      strokeWidth={isSelected ? "2.4" : "1.5"}
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{
                        duration: 0.75,
                        delay: 0.15,
                        ease: smoothEase,
                      }}
                    />
                    {isSelected && (
                      <motion.path
                        d={d}
                        fill="none"
                        stroke="#93C5FD"
                        strokeWidth="2.8"
                        strokeDasharray="18 220"
                        initial={{ strokeDashoffset: 18 }}
                        animate={{ strokeDashoffset: -240 }}
                        transition={{
                          duration: 1.6,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      />
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Mobile Vertical Arrow Divider */}
          <div className="lg:hidden flex justify-center py-3">
            <span className="w-[2px] h-8 bg-blue-500/50" />
          </div>

          {/* LEVEL 3: Final Crisp White Conversion Outcome Node */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: smoothEase }}
            style={{ padding: "28px 32px" }}
            className="max-w-2xl mx-auto rounded-2xl bg-white text-[#04070F] shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-6"
          >
            <div className="flex items-center gap-4 text-center sm:text-left">
              <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 mx-auto sm:mx-0">
                <PhoneCall className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
                  Final Outcome
                </p>
                <h3 className="text-lg sm:text-xl font-bold text-[#04070F]">
                  #1 Map Pack Visibility & Qualified Calls
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                  More phone enquiries, direction clicks, and booked local jobs.
                </p>
              </div>
            </div>

            <a
              href="#contact"
              className="shrink-0 px-5 py-3 rounded-lg bg-[#050811] hover:bg-blue-600 text-white text-xs font-semibold uppercase tracking-wider transition-colors duration-200"
            >
              Get Started
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LocalSeoFlowchart;