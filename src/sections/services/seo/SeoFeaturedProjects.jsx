import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, TrendingUp, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

const smoothEase = [0.22, 1, 0.36, 1];

const featuredProjects = [
  {
    number: "01",
    client: "Delmar CPA & Tax Advisory",
    category: "Commercial & Local SEO",
    headline: "+310% Organic Consultation Leads",
    summary:
      "Restructured commercial tax-planning pages, added JSON-LD FAQ schema, and ranked #1 across Chicago local search.",
    image:
      "https://images.pexels.com/photos/7681091/pexels-photo-7681091.jpeg?auto=compress&cs=tinysrgb&w=950",
    metrics: [
      { label: "Organic Traffic", value: "+310%" },
      { label: "Top-3 Keywords", value: "24 Terms" },
      { label: "Map Pack Rank", value: "#1 Local" },
    ],
  },
  {
    number: "02",
    client: "MedCore Specialty Clinics",
    category: "Multi-Location & Technical SEO",
    headline: "#1 Map Pack Across 6 Regional Cities",
    summary:
      "Fixed Core Web Vitals bottlenecks, launched dedicated city clinic hubs, and accelerated five-star patient review velocity.",
    image:
      "https://images.pexels.com/photos/7579831/pexels-photo-7579831.jpeg?auto=compress&cs=tinysrgb&w=950",
    metrics: [
      { label: "Patient Bookings", value: "+190%" },
      { label: "Page Speed", value: "98 / 100" },
      { label: "Cities Ranked #1", value: "6 Markets" },
    ],
  },
  {
    number: "03",
    client: "Northstar Cloud SaaS",
    category: "B2B Content & AI Visibility",
    headline: "+410% Organic Demo Requests",
    summary:
      "Built buyer-intent software comparison pages and earned high-DR editorial links that put Northstar inside ChatGPT and Google page one.",
    image:
      "https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=950",
    metrics: [
      { label: "Demo Signups", value: "+410%" },
      { label: "Page-1 Keywords", value: "65+ Terms" },
      { label: "Search ROI", value: "4.8x" },
    ],
  },
];

const SeoFeaturedProjects = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const navigate = useNavigate();
  const activeProject = featuredProjects[activeIdx];

  return (
    <section
      style={{ paddingTop: "92px", paddingBottom: "96px" }}
      className="relative overflow-hidden bg-[#02040A] border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Top Asymmetric Header */}
        <div
          style={{ marginBottom: "52px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end"
        >
          <motion.div
            initial={{ opacity: 0, x: -45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: smoothEase }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5285F5]">
              FEATURED SEO PROJECTS
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[46px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#F5F7FA]">
              Explore Recent{" "}
              <span className="text-[#5285F5]">SEO Projects</span> and Their
              Search Results
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.1, ease: smoothEase }}
            className="space-y-4"
          >
            <p className="text-[15px] sm:text-[16px] font-normal text-[#A5ADBC] leading-[1.72]">
              See how our SEO campaigns help businesses strengthen visibility,
              attract qualified buyers, and convert organic traffic into booked
              pipeline.
            </p>
            <button
              type="button"
              onClick={() => {
                navigate("/our-work");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#5285F5] transition-colors cursor-pointer group"
            >
              <span>View All Case Studies</span>
              <ArrowUpRight className="w-4 h-4 text-blue-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </motion.div>
        </div>

        {/* 2-Column Interactive Project Switcher (50% / 50%) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          {/* LEFT COLUMN: 3 Interactive White-Flip Project Tabs */}
          <div className="w-full space-y-4">
            {featuredProjects.map((project, idx) => {
              const isSelected = idx === activeIdx;

              return (
                <motion.div
                  key={project.number}
                  initial={{ opacity: 0, x: -45 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.09,
                    ease: smoothEase,
                  }}
                  whileHover={{ x: 6 }}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  style={{ padding: "24px 26px" }}
                  className={`relative rounded-2xl border cursor-pointer overflow-hidden transition-colors duration-250 ${
                    isSelected
                      ? "bg-white text-[#04070F] border-white shadow-[0_20px_50px_rgba(37,99,235,0.2)]"
                      : "bg-[#070B16] text-white border-white/12 hover:border-blue-500/50"
                  }`}
                >
                  {/* Animated Blue Left Indicator */}
                  {isSelected && (
                    <motion.span
                      layoutId="seo-featured-indicator"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute left-0 top-0 bottom-0 w-1.5 bg-blue-600"
                    />
                  )}

                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`text-xs font-bold tracking-widest ${
                            isSelected ? "text-blue-600" : "text-blue-400"
                          }`}
                        >
                          {project.number}
                        </span>
                        <span
                          className={`text-xs font-medium ${
                            isSelected ? "text-slate-500" : "text-slate-400"
                          }`}
                        >
                          {project.category}
                        </span>
                      </div>

                      <h3
                        className={`text-lg sm:text-xl font-semibold tracking-tight ${
                          isSelected ? "text-[#04070F]" : "text-white"
                        }`}
                      >
                        {project.client}
                      </h3>

                      <p
                        className={`text-sm font-semibold ${
                          isSelected ? "text-blue-600" : "text-blue-400"
                        }`}
                      >
                        {project.headline}
                      </p>
                    </div>

                    <ArrowUpRight
                      className={`w-5 h-5 shrink-0 mt-1 transition-transform ${
                        isSelected
                          ? "text-blue-600 translate-x-0.5 -translate-y-0.5"
                          : "text-slate-500"
                      }`}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* RIGHT COLUMN: Live Synchronized Showcase Card */}
          <motion.div
            initial={{ opacity: 0, x: 45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: smoothEase }}
            className="w-full"
          >
            <div className="rounded-2xl bg-[#070B16] border border-white/15 overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.8)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.number}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28, ease: smoothEase }}
                >
                  {/* Modern Photo Header */}
                  <div
                    style={{ height: "250px" }}
                    className="relative w-full overflow-hidden bg-[#0A1124]"
                  >
                    <img
                      src={activeProject.image}
                      alt={activeProject.client}
                      referrerPolicy="no-referrer"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#070B16] via-[#070B16]/20 to-transparent"
                    />

                    {/* Floating Top-Left Result Pill */}
                    <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#04070F]/85 border border-white/15 backdrop-blur-md text-xs font-semibold text-white">
                      <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{activeProject.headline}</span>
                    </div>
                  </div>

                  {/* Details & 3 Verified Metrics */}
                  <div style={{ padding: "26px" }} className="space-y-5">
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0 mt-1" />
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {activeProject.summary}
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/10">
                      {activeProject.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          style={{ padding: "12px" }}
                          className="rounded-xl bg-[#04070F] border border-white/10 text-center"
                        >
                          <div className="text-base sm:text-lg font-bold text-white tracking-tight">
                            {metric.value}
                          </div>
                          <p className="mt-0.5 text-[11px] text-slate-400">
                            {metric.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SeoFeaturedProjects;